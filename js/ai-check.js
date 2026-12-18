// ai-check.js — AI 채점 도우미: 단어장 뜻과 다른 한글 답을 부모님이 정한 중간 서버(server/word_quiz_ai.py)에 물어본다
// 서버는 Gemini에게 "단어장 뜻과 같은 뜻인지" 묻고 yes / no 를 돌려준다. 보내는 것: 영어 단어, 단어장 뜻, 쓴 답 (+ 비밀번호 머리글)
// 주소·비밀번호는 App.data와 따로(localStorage "wordQuizAiHelper") 저장한다 → 백업 파일에 들어가지 않고, 백업을 가져와도 지워지지 않는다
// 무료 한도(429)·서버 일시 오류(503)면 잠깐 기다렸다 한 번 더. 그래도 안 되거나 인터넷이 끊기면 "unavailable" (화면은 오답 + 부모님 확인 필요)

var AiCheck = (function () {
  var KEY = "wordQuizAiHelper";
  var TIMEOUT_MS = 15000;  // 한 번 물을 때 기다리는 최대 시간. 서버가 Gemini를 기다리는 12초보다 길게 (2026-12-18: 8초는 느린 답을 놓쳤다)
  var RETRY_MS = 4000;     // 다시 묻기 전에 기다리는 시간 (서버가 알려 주면 그 시간, 2~8초)
  var MIN_RETRY_MS = 2000;
  var MAX_RETRY_MS = 8000;
  var MAX_LEN = 80;        // 서버가 받는 최대 글자 수
  var HANGUL = /[ᄀ-ᇿ㄰-㆏가-힣]/;
  var SAMPLE = { en: "lend", meanings: ["빌려주다"], answer: "대여하다" }; // [연결 확인]에 쓰는 문제 (yes가 나와야 함)

  function storage() {
    return api.backend;
  }

  // 저장된 설정. 없거나 깨졌으면 null. 예: { url: "https://vm.tail1234.ts.net", password: "…" }
  function load() {
    try {
      var raw = storage().getItem(KEY);
      var cfg = raw ? JSON.parse(raw) : null;
      return cfg && typeof cfg.url === "string" && typeof cfg.password === "string" && cfg.url && cfg.password ? cfg : null;
    } catch (e) {
      return null;
    }
  }

  function save(url, password) {
    try {
      storage().setItem(KEY, JSON.stringify({ url: url, password: password }));
      return true;
    } catch (e) {
      return false;
    }
  }

  function clear() {
    try { storage().removeItem(KEY); } catch (e) { /* 저장소를 못 쓰면 지울 것도 없다 */ }
  }

  function configured() {
    return !!load();
  }

  // 입력한 주소 다듬기: https:// 로 시작해야 한다. 끝의 / 와 /check 는 뗀다. 아니면 null
  // 예: " https://vm.tail1234.ts.net/ " → "https://vm.tail1234.ts.net", "https://a.ts.net/check" → "https://a.ts.net",
  //     "http://a.ts.net" → null, "vm.ts.net" → null
  function normalizeUrl(text) {
    var url = String(text || "").trim().replace(/\/+$/, "").replace(/\/check$/, "").replace(/\/+$/, "");
    return /^https:\/\/[^\s\/?#]+(\/[^\s?#]*)?$/.test(url) ? url : null;
  }

  // 이 답을 AI에게 물을 수 있는지: 설정이 있고, 영→한 문제이고, 한글이 들어 있고, 너무 길지 않을 때
  function canAsk(question, text) {
    var answer = String(text || "").trim();
    return configured() && !!question && question.direction === "en-ko" &&
      HANGUL.test(answer) && answer.length <= MAX_LEN && question.word.en.length <= MAX_LEN;
  }

  // 한 번 묻기 → Promise { status(0 = 닿지 못함), json, retryAfter(초 또는 null) }. 거부(reject)하지 않는다
  function post(cfg, body) {
    return new Promise(function (resolve) {
      var finished = false;
      function done(result) {
        if (finished) return;
        finished = true;
        resolve(result);
      }
      var controller = typeof AbortController !== "undefined" ? new AbortController() : null;
      var timer = api.clock.set(function () {
        if (controller) controller.abort();
        done({ status: 0, json: null, retryAfter: null });
      }, TIMEOUT_MS);
      var options = {
        method: "POST",
        headers: { "Content-Type": "application/json", "Authorization": "Bearer " + cfg.password },
        body: JSON.stringify(body),
        cache: "no-store",
        credentials: "omit"
      };
      if (controller) options.signal = controller.signal;
      var request;
      try {
        request = api.fetch(cfg.url + "/check", options);
      } catch (e) {
        api.clock.clear(timer);
        done({ status: 0, json: null, retryAfter: null });
        return;
      }
      request.then(function (response) {
        var header = response.headers && response.headers.get ? response.headers.get("Retry-After") : null;
        return response.json().catch(function () { return null; }).then(function (json) {
          api.clock.clear(timer);
          var after = json && typeof json.retryAfter === "number" ? json.retryAfter : (header ? Number(header) : null);
          done({ status: response.status, json: json, retryAfter: isFinite(after) ? after : null });
        });
      }).catch(function () {
        api.clock.clear(timer);
        done({ status: 0, json: null, retryAfter: null });
      });
    });
  }

  function wait(ms) {
    return new Promise(function (resolve) { api.clock.set(resolve, ms); });
  }

  function verdictOf(result) {
    if (result.status === 200 && result.json && (result.json.verdict === "yes" || result.json.verdict === "no")) {
      return result.json.verdict;
    }
    return null;
  }

  function busy(result) {
    return (result.status === 429 && !(result.json && result.json.error === "locked")) || result.status === 503;
  }

  // 묻고, 무료 한도면 기다렸다 한 번 더 → Promise 마지막 결과
  function askOnce(cfg, body) {
    return post(cfg, body).then(function (first) {
      if (!busy(first)) return first;
      var ms = first.retryAfter ? first.retryAfter * 1000 : RETRY_MS;
      return wait(Math.min(MAX_RETRY_MS, Math.max(MIN_RETRY_MS, ms))).then(function () { return post(cfg, body); });
    });
  }

  // 단어(word)의 뜻으로 쓴 답(answer)이 맞는지 → Promise "yes" | "no" | "unavailable" | "off"(설정 없음). 거부하지 않는다
  // 예: lend(빌려주다)에 "대여하다" → "yes", 서버가 꺼져 있음 → "unavailable"
  function ask(word, answer) {
    var cfg = load();
    if (!cfg) return Promise.resolve("off");
    if (api.offline()) return Promise.resolve("unavailable");
    var body = { en: word.en, meanings: word.meanings.slice(0, 12), answer: String(answer).trim() };
    return askOnce(cfg, body).then(function (result) {
      return verdictOf(result) || "unavailable";
    });
  }

  // [연결 확인]: 정해 둔 문제(lend / 빌려주다 / 대여하다)로 실제로 물어본다 → Promise { ok, message }
  function test(url, password) {
    if (api.offline()) return Promise.resolve({ ok: false, message: "인터넷이 연결되어 있지 않아요" });
    return askOnce({ url: url, password: password }, SAMPLE).then(function (result) {
      var verdict = verdictOf(result);
      if (verdict === "yes") return { ok: true, message: "연결됐어요. AI가 \"대여하다\"를 lend의 뜻으로 인정했어요" };
      if (verdict === "no") return { ok: true, message: "연결은 됐어요. 다만 AI가 \"대여하다\"를 lend의 뜻으로 보지 않았어요" };
      if (result.status === 401) return { ok: false, message: "비밀번호가 맞지 않아요" };
      if (result.status === 429 && result.json && result.json.error === "locked") {
        return { ok: false, message: "비밀번호가 여러 번 틀려 10분 동안 막혔어요. 잠시 뒤 다시 해 주세요" };
      }
      if (busy(result)) return { ok: false, message: "지금 무료 한도에 걸렸어요. 1~2분 뒤 다시 해 주세요" };
      if (result.status === 0) return { ok: false, message: "서버에 닿지 않아요. 주소와 VM이 켜져 있는지 확인해 주세요" };
      return { ok: false, message: "서버가 답을 주지 못했어요 (" + result.status + "). VM의 기록(journalctl)을 확인해 주세요" };
    });
  }

  var api = {
    KEY: KEY,
    load: load,
    save: save,
    clear: clear,
    configured: configured,
    normalizeUrl: normalizeUrl,
    canAsk: canAsk,
    ask: ask,
    test: test,
    backend: (function () { try { return window.localStorage; } catch (e) { return null; } })(),
    fetch: function (url, options) { return window.fetch(url, options); }, // 테스트에서 바꿔 끼운다
    offline: function () { return typeof navigator !== "undefined" && navigator.onLine === false; },
    clock: {
      set: function (fn, ms) { return setTimeout(fn, ms); },
      clear: function (id) { clearTimeout(id); }
    }
  };
  return api;
})();
