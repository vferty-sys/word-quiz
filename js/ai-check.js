// ai-check.js — AI 채점 도우미: 부모님이 정한 중간 서버(server/word_quiz_ai.py)에 물어본다
// 단어(/check): 단어장 뜻과 다른 한글 답이 같은 뜻인지 → yes / no. 보내는 것: 영어 단어, 단어장 뜻, 쓴 답 (+ 비밀번호 머리글)
// 영작(/grade-writing, U5, docs/09_WRITING_AI_GRADING.md): 모범답안과 다른 영작이 맞는지 → { correct, feedback(한국어 한 줄) }
//   보내는 것: 우리말, 주어진 말, 모범답안, 해설(문법 포인트), 쓴 답. 이름 같은 개인 정보는 보내지 않는다
// 주소·비밀번호는 App.data와 따로(localStorage "wordQuizAiHelper") 저장한다 → 백업 파일에 들어가지 않고, 백업을 가져와도 지워지지 않는다
// 무료 한도(429)·서버 일시 오류(503)면 잠깐 기다렸다 한 번 더. 그래도 안 되거나 인터넷이 끊기면 "unavailable" (화면은 오답 + 부모님 확인 필요)

var AiCheck = (function () {
  var KEY = "wordQuizAiHelper";
  var TIMEOUT_MS = 15000;  // 한 번 물을 때 기다리는 최대 시간. 서버가 Gemini를 기다리는 12초보다 길게 (2026-12-18: 8초는 느린 답을 놓쳤다)
  var RETRY_MS = 4000;     // 다시 묻기 전에 기다리는 시간 (서버가 알려 주면 그 시간, 2~8초)
  var MIN_RETRY_MS = 2000;
  var MAX_RETRY_MS = 8000;
  var MAX_LEN = 80;        // 서버가 받는 최대 글자 수 (단어)
  var WRITING_MAX = 200;   // 영작: 칸마다 서버가 받는 최대 글자 수 (09 문서 3장)
  var WRITING_MODELS = 5;  // 영작: 모범답안은 5개까지
  var HANGUL = /[ᄀ-ᇿ㄰-㆏가-힣]/;
  var SAMPLE = { en: "lend", meanings: ["빌려주다"], answer: "대여하다" }; // [연결 확인]에 쓰는 문제 (yes가 나와야 함)
  // [연결 확인]에 쓰는 영작 문제 (맞음이 나와야 함. 09 문서 6장의 예)
  var WRITING_SAMPLE = {
    korean: "나는 어제 도서관에 갔다.",
    hint: "go, library",
    modelAnswers: ["I went to the library yesterday."],
    grammarPoint: "어제 일이라서 go의 과거형 went를 써요.",
    studentAnswer: "Yesterday I went to the library."
  };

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

  // 입력한 주소 다듬기: https:// 로 시작해야 한다. 끝의 / 와 서버 주소 이름(/check, /grade-writing, /health)은 뗀다. 아니면 null
  // 예: " https://vm.tail1234.ts.net/ " → "https://vm.tail1234.ts.net", "https://a.ts.net/check" → "https://a.ts.net",
  //     "https://a.ts.net/health" → "https://a.ts.net", "http://a.ts.net" → null, "vm.ts.net" → null
  function normalizeUrl(text) {
    var url = String(text || "").trim().replace(/\/+$/, "").replace(/\/(check|grade-writing|health)$/, "").replace(/\/+$/, "");
    return /^https:\/\/[^\s\/?#]+(\/[^\s?#]*)?$/.test(url) ? url : null;
  }

  // 이 답을 AI에게 물을 수 있는지: 설정이 있고, 영→한 문제이고, 한글이 들어 있고, 너무 길지 않을 때
  function canAsk(question, text) {
    var answer = String(text || "").trim();
    return configured() && !!question && question.direction === "en-ko" &&
      HANGUL.test(answer) && answer.length <= MAX_LEN && question.word.en.length <= MAX_LEN;
  }

  // 한 번 묻기 (path: "/check" 또는 "/grade-writing") → Promise { status(0 = 닿지 못함), json, retryAfter(초 또는 null) }. 거부(reject)하지 않는다
  function post(cfg, path, body) {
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
        request = api.fetch(cfg.url + path, options);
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

  // 잠깐 기다렸다 다시 물어 볼 만한 실패: 무료 한도(429, 비밀번호 막힘은 빼고)·서버 일시 오류(503)
  // 영작에서 Gemini 답이 이상해 서버가 이미 한 번 더 물어본 경우(503 "unclear")는 다시 묻지 않는다 (한도 아끼기)
  function busy(result) {
    var error = result.json && result.json.error;
    return (result.status === 429 && error !== "locked") || (result.status === 503 && error !== "unclear");
  }

  // 묻고, 무료 한도면 기다렸다 한 번 더 → Promise 마지막 결과
  function askOnce(cfg, path, body) {
    return post(cfg, path, body).then(function (first) {
      if (!busy(first)) return first;
      var ms = first.retryAfter ? first.retryAfter * 1000 : RETRY_MS;
      return wait(Math.min(MAX_RETRY_MS, Math.max(MIN_RETRY_MS, ms))).then(function () { return post(cfg, path, body); });
    });
  }

  // 단어(word)의 뜻으로 쓴 답(answer)이 맞는지 → Promise "yes" | "no" | "unavailable" | "off"(설정 없음). 거부하지 않는다
  // 예: lend(빌려주다)에 "대여하다" → "yes", 서버가 꺼져 있음 → "unavailable"
  function ask(word, answer) {
    var cfg = load();
    if (!cfg) return Promise.resolve("off");
    if (api.offline()) return Promise.resolve("unavailable");
    var body = { en: word.en, meanings: word.meanings.slice(0, 12), answer: String(answer).trim() };
    return askOnce(cfg, "/check", body).then(function (result) {
      return verdictOf(result) || "unavailable";
    });
  }

  // 영작 문제(q)와 쓴 답으로 서버에 보낼 내용. 서버 글자 수 한도를 넘으면 null (물을 수 없음)
  // 해설(grammarPoint)은 길면 200자로 자르고, 모범답안은 5개·각 200자 안쪽만 보낸다
  // 예: q { korean "그녀는 매일 아침 우유를 마신다.", hint "drink, every morning", modelAnswers ["She drinks milk every morning."],
  //        explanation "주어 She에 맞게 drinks를 써야 해요." }, answer " She drink milk every morning. "
  //     → { korean, hint, modelAnswers ["She drinks milk every morning."], grammarPoint "주어 She에…", studentAnswer "She drink milk every morning." }
  //     answer가 201자 → null
  function writingBody(q, answer) {
    var student = String(answer || "").trim();
    var korean = String(q.korean || "").trim();
    var hint = String(q.hint || "").trim();
    var models = (Array.isArray(q.modelAnswers) ? q.modelAnswers : []).map(function (m) { return String(m).trim(); })
      .filter(function (m) { return m !== "" && m.length <= WRITING_MAX; }).slice(0, WRITING_MODELS);
    if (!student || student.length > WRITING_MAX || !korean || korean.length > WRITING_MAX ||
        hint.length > WRITING_MAX || models.length === 0) return null;
    return {
      korean: korean,
      hint: hint,
      modelAnswers: models,
      grammarPoint: String(q.explanation || "").trim().slice(0, WRITING_MAX),
      studentAnswer: student
    };
  }

  // 서버 답 → { result: "correct" | "wrong", feedback } 또는 null(이상한 답·실패)
  // 예: 200 { correct: false, feedback: "주어가 She라서 drinks로 써야 해요." } → { result: "wrong", feedback: "주어가 She라서…" }
  //     200 { correct: "yes" } → null, 503 { error: "unclear" } → null
  function writingOf(result) {
    var json = result.json;
    if (result.status !== 200 || !json || typeof json.correct !== "boolean") return null;
    var feedback = typeof json.feedback === "string" ? json.feedback.replace(/\s+/g, " ").trim().slice(0, 200) : "";
    return { result: json.correct ? "correct" : "wrong", feedback: feedback };
  }

  // 영작 채점 부탁 (09 문서 2·4장) → Promise { result: "correct" | "wrong" | "unavailable" | "off"(설정 없음), feedback }. 거부하지 않는다
  // 예: "Yesterday I went to the library." (모범답안 "I went to the library yesterday.") → { result: "correct", feedback: "…" }
  //     서버가 꺼져 있음·한도 초과·시간 초과 → { result: "unavailable", feedback: "" } (화면은 채점 보류)
  function gradeWriting(q, answer) {
    var cfg = load();
    if (!cfg) return Promise.resolve({ result: "off", feedback: "" });
    var body = writingBody(q, answer);
    if (!body || api.offline()) return Promise.resolve({ result: "unavailable", feedback: "" });
    return askOnce(cfg, "/grade-writing", body).then(function (result) {
      return writingOf(result) || { result: "unavailable", feedback: "" };
    });
  }

  // [연결 확인]: 정해 둔 문제로 실제로 물어본다 → Promise { ok, message }
  // 단어(lend / 빌려주다 / 대여하다)가 되면 영작(나는 어제 도서관에 갔다)도 묻고, 둘째 줄에 영작 결과를 붙인다
  // 예: 둘 다 됨 → { ok: true, message: "연결됐어요. AI가 …\n영작 채점도 돼요. …" }
  //     VM 서버가 옛 버전(영작 주소 없음, 404) → { ok: false, message: "연결됐어요. …\n영작 채점은 아직 안 돼요. VM 서버를 새 버전으로 …" }
  function test(url, password) {
    if (api.offline()) return Promise.resolve({ ok: false, message: "인터넷이 연결되어 있지 않아요" });
    var cfg = { url: url, password: password };
    return askOnce(cfg, "/check", SAMPLE).then(function (result) {
      var word = wordTestMessage(result);
      if (!word.ok) return word;
      return askOnce(cfg, "/grade-writing", WRITING_SAMPLE).then(function (writing) {
        var w = writingTestMessage(writing);
        return { ok: w.ok, message: word.message + "\n" + w.message };
      });
    });
  }

  function wordTestMessage(result) {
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
  }

  function writingTestMessage(result) {
    var graded = writingOf(result);
    if (graded && graded.result === "correct") return { ok: true, message: "영작 채점도 돼요. AI가 예시 영작을 맞다고 했어요" };
    if (graded) return { ok: true, message: "영작 채점도 연결됐어요. 다만 AI가 예시 영작(맞는 문장)을 틀렸다고 했어요" };
    if (result.status === 404) {
      return { ok: false, message: "영작 채점은 아직 안 돼요. VM 서버를 새 버전으로 바꿔 주세요 (server/README.md의 \"업데이트하기\")" };
    }
    if (busy(result)) return { ok: false, message: "영작 채점은 지금 무료 한도에 걸렸어요. 1~2분 뒤 다시 해 주세요" };
    if (result.status === 0) return { ok: false, message: "영작 채점은 시간 안에 답이 오지 않았어요. 잠시 뒤 다시 해 주세요" };
    return { ok: false, message: "영작 채점은 서버가 답을 주지 못했어요 (" + result.status + "). VM의 기록(journalctl)을 확인해 주세요" };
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
    gradeWriting: gradeWriting,
    writingBody: writingBody,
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
