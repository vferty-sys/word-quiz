// sound.js — 발음(TTS)·칭찬 목소리(한국어)·효과음 (docs/05_DATA_SCREENS.md 5장)
// 영어 음성 가운데 자연스러운 음성(Natural, 인터넷 필요)을 먼저 쓰고,
// 오류가 나면 PC에 설치된 영어 음성으로 한 번만 다시 읽는다.

var Sound = (function () {
  var RATE = 0.9; // 중1 학생용으로 조금 느리게

  // 음성 장치가 준 목록. 장치가 없거나 오류면 빈 목록
  function voices() {
    try {
      return (api.synth && api.synth.getVoices()) || [];
    } catch (e) {
      return [];
    }
  }

  // 음성 목록을 요청한다. 크롬은 처음에 빈 목록을 주고 나중에 voiceschanged로 알려 준다
  // 앱을 열 때 한 번 부른다 (자연스러운 음성 실패 기록도 처음으로)
  function init() {
    api.voicesReceived = false;
    api.naturalFailed = false;
    if (!api.synth) return;
    if (voices().length > 0) api.voicesReceived = true;
    var mark = function () { api.voicesReceived = true; };
    if (api.synth.addEventListener) api.synth.addEventListener("voiceschanged", mark);
    else api.synth.onvoiceschanged = mark;
  }

  function isEnglish(v) {
    return /^en/i.test(v.lang || "");
  }

  // 음성 순위: 0 자연스러운 음성, 1 설치된 음성, 2 그 밖
  function rank(v) {
    if (/Natural/.test(v.name || "")) return 0;
    return v.localService ? 1 : 2;
  }

  // 쓸 영어 음성을 고른다. localOnly면 설치된 음성만
  // 예: [Heami(ko), Zira(en-US, 설치), Aria Natural(en-US)] → Aria
  //     [Heami(ko), David(en-GB, 설치), Zira(en-US, 설치)] → Zira (en-US 먼저)
  //     [Heami(ko)] → null
  function chooseVoice(list, localOnly) {
    var candidates = list.filter(function (v) {
      return isEnglish(v) && (!localOnly || v.localService);
    });
    candidates.sort(function (a, b) {
      var byRank = rank(a) - rank(b);
      if (byRank !== 0) return byRank;
      return (b.lang === "en-US" ? 1 : 0) - (a.lang === "en-US" ? 1 : 0);
    });
    return candidates[0] || null;
  }

  // 발음 켜짐(설정)이고 음성 장치가 있으면 true
  function enabled() {
    var ttsOn = !!(App.data && App.data.settings && App.data.settings.ttsOn);
    return ttsOn && !!api.synth;
  }

  // "ok"(읽을 수 있음) | "off"(설정에서 끔) | "none"(영어 음성 없음) | "unknown"(목록을 아직 못 받음)
  function status() {
    if (!(App.data && App.data.settings && App.data.settings.ttsOn)) return "off";
    if (!api.synth) return "none";
    var list = voices();
    if (chooseVoice(list, false)) return "ok";
    if (list.length === 0 && !api.voicesReceived) return "unknown";
    return "none";
  }

  // 한 번만 불리는 함수로 감싼다 (fn이 없으면 아무것도 안 하는 함수)
  function once(fn) {
    var called = false;
    return function () {
      if (called || !fn) return;
      called = true;
      fn();
    };
  }

  // voice로 text를 읽는다. 오류가 나면 설치 음성으로 한 번만 다시 읽고, 그 뒤로는 설치 음성만 쓴다
  // serial: 이 발음의 번호. 그 사이에 다른 단어를 읽었거나 멈췄으면(번호가 바뀜) 늦게 온 알림은 무시한다
  // done: 다 읽었을 때(또는 더 읽지 않기로 했을 때) 부른다
  function say(text, voice, allowRetry, serial, done) {
    var u = new api.Utterance(text);
    u.voice = voice;
    u.lang = voice.lang;
    u.rate = RATE;
    u.onend = function () {
      if (serial === api.serial) done();
    };
    u.onerror = function (e) {
      var error = e && e.error;
      if (serial !== api.serial) return; // 이미 다음 단어로 넘어감
      if (!allowRetry || voice.localService || error === "interrupted" || error === "canceled") {
        done();
        return;
      }
      api.naturalFailed = true; // 05 문서 5장: 설치된 영어 음성으로 바꾼다
      var local = chooseVoice(voices(), true);
      if (local) say(text, local, false, serial, done);
      else done();
    };
    api.current = u; // 크롬은 붙잡아 두지 않은 발음을 버려서 알림이 오지 않을 수 있다
    try {
      api.synth.speak(u);
    } catch (e) {
      done(); // 읽지 못해도 앱은 계속 쓴다
    }
  }

  // 읽던 발음을 멈춘다. 그 발음에서 늦게 오는 오류로 다시 읽지도 않는다
  function stop() {
    api.serial++;
    if (!api.synth) return;
    try {
      api.synth.cancel();
    } catch (e) {
      // 무시
    }
  }

  // 영어를 읽어 준다. 꺼져 있거나 영어 음성이 없으면 읽지 않는다
  // 자연스러운 음성이 한 번 실패했으면 그 뒤로는 설치 음성을 먼저 쓴다
  // onDone(없어도 됨): 다 읽으면 한 번 부른다. 읽지 않으면 바로 부른다. 그 사이 stop()이나 다른 speak()가 있으면 부르지 않는다
  // 예: speak("apple", next) → "apple"을 다 읽은 뒤 next()
  function speak(text, onDone) {
    var done = once(onDone);
    if (!enabled()) {
      done();
      return;
    }
    var list = voices();
    var voice = (api.naturalFailed && chooseVoice(list, true)) || chooseVoice(list, false);
    if (!voice) {
      done();
      return;
    }
    stop(); // 읽던 것은 멈추고 새로 읽는다
    say(text, voice, true, api.serial, done);
  }

  // ===== 칭찬 목소리 (한국어) =====
  // 결과 화면의 칭찬 말을 한국어로 읽는다. 발음(🔊)이 켜져 있을 때만
  // 부드러운 음성부터 쓴다: Edge의 자연스러운 음성(Natural) → 크롬의 Google 음성 → 그 밖 온라인 음성 → PC에 설치된 음성
  var KO_RATE = 1.0;
  var KO_PITCH = 1.05; // 살짝 밝게

  function isKorean(v) {
    return /^ko/i.test(v.lang || "");
  }

  // 한국어 음성 순위: 0 Natural, 1 Google, 2 그 밖 온라인, 3 설치된 음성
  function koRank(v) {
    var name = v.name || "";
    if (/Natural/.test(name)) return 0;
    if (/Google/.test(name)) return 1;
    return v.localService ? 3 : 2;
  }

  // 쓸 한국어 음성. 가장 좋은 순위의 음성이 여럿이면 친구 번호(who)로 돌아가며 고른다 (친구마다 다른 목소리)
  // localOnly면 설치된 음성만
  // 예: [Heami(설치), SunHi Natural, InJoon Natural] → who 0: SunHi, who 1: InJoon, who 2: SunHi
  //     [Heami(설치)] → Heami, [] → null
  function chooseKoreanVoice(list, who, localOnly) {
    var candidates = list.filter(function (v) { return isKorean(v) && (!localOnly || v.localService); });
    if (candidates.length === 0) return null;
    var best = Math.min.apply(null, candidates.map(koRank));
    var tier = candidates.filter(function (v) { return koRank(v) === best; });
    return tier[(who || 0) % tier.length];
  }

  // 읽기 좋게 다듬는다: 그림 글자(이모지)와 물결(~)은 빼고, 공백을 정리한다
  // 예: "오~ 단어 마스터 인정 🏆" → "오 단어 마스터 인정"
  function speechText(text) {
    return String(text)
      .replace(/[\uD83C-\uDBFF][\uDC00-\uDFFF]|[\u2600-\u27BF]|\uFE0F/g, "")
      .replace(/~/g, "")
      .replace(/\s+/g, " ")
      .trim();
  }

  // 칭찬 말을 읽는다. who: 친구 번호. onDone은 speak와 같다 (읽지 않으면 바로, 멈추면 부르지 않음)
  function cheer(text, who, onDone) {
    var done = once(onDone);
    var line = speechText(text);
    if (!enabled() || !api.Utterance || !line) {
      done();
      return;
    }
    var voice = chooseKoreanVoice(voices(), who, api.koNaturalFailed);
    if (!voice) {
      done();
      return;
    }
    stop();
    var serial = api.serial;
    var sayKo = function (v, allowRetry) {
      var u = new api.Utterance(line);
      u.voice = v;
      u.lang = v.lang;
      u.rate = KO_RATE;
      u.pitch = KO_PITCH;
      u.onend = function () { if (serial === api.serial) done(); };
      u.onerror = function (e) {
        var error = e && e.error;
        if (serial !== api.serial) return;
        if (!allowRetry || v.localService || error === "interrupted" || error === "canceled") {
          done();
          return;
        }
        api.koNaturalFailed = true; // 온라인 음성이 안 되면 그 뒤로는 설치된 음성
        var local = chooseKoreanVoice(voices(), who, true);
        if (local) sayKo(local, false);
        else done();
      };
      api.current = u;
      try {
        api.synth.speak(u);
      } catch (e) {
        done();
      }
    };
    sayKo(voice, true);
  }

  // ===== 효과음 (Web Audio API로 만든다, 음원 파일 없음) =====
  // vol(없으면 0.15): 크기, attack(없으면 바로): 소리가 커지는 데 걸리는 초 — 부드럽게 시작하려고
  var C5 = 523.25, E5 = 659.25, G5 = 783.99, C6 = 1046.5, G4 = 392.0, E6 = 1318.5, G6 = 1568.0;
  function bell(freq, at, dur, vol) {
    // 삼각파 + 한 옥타브 위 사인파를 살짝 섞어 종소리처럼
    return [
      { type: "triangle", freq: freq, at: at, dur: dur, vol: vol, attack: 0.012 },
      { type: "sine", freq: freq * 2, at: at, dur: dur * 0.7, vol: vol * 0.25, attack: 0.012 }
    ];
  }
  var TONES = {
    correct: [{ type: "sine", freq: 660, at: 0, dur: 0.1 }, { type: "sine", freq: 880, at: 0.1, dur: 0.12 }],
    wrong: [{ type: "square", freq: 220, at: 0, dur: 0.25 }],
    // 단계 통과: 도-미-솔-도 (약 0.8초)
    pass: [].concat(bell(C5, 0, 0.22, 0.12), bell(E5, 0.1, 0.22, 0.12), bell(G5, 0.2, 0.24, 0.12), bell(C6, 0.3, 0.55, 0.13)),
    // 시험 완료: 짧은 팡파르 + 화음 + 반짝 (약 1.8초)
    complete: [].concat(
      bell(G4, 0, 0.16, 0.11), bell(C5, 0.12, 0.16, 0.11), bell(E5, 0.24, 0.16, 0.11), bell(G5, 0.36, 0.3, 0.12),
      bell(E5, 0.62, 0.14, 0.1), bell(G5, 0.74, 0.14, 0.1),
      bell(C6, 0.88, 1.0, 0.12), bell(G5, 0.88, 1.0, 0.07), bell(E5, 0.88, 1.0, 0.07),
      bell(E6, 1.05, 0.3, 0.035), bell(G6, 1.17, 0.3, 0.03), bell(C6 * 2, 1.29, 0.4, 0.025)
    )
  };

  // 효과음. 효과음 끄기이거나 소리 장치가 없으면 아무것도 하지 않는다
  // 예: effect("correct") → 높은 음 두 개(660Hz, 880Hz), effect("wrong") → 낮은 음 하나(220Hz)
  //     effect("pass") → 단계 통과 도미솔도, effect("complete") → 시험 완료 팡파르
  function effect(kind) {
    var soundOn = !!(App.data && App.data.settings && App.data.settings.soundOn);
    if (!soundOn || !api.AudioContext || !TONES[kind]) return;
    try {
      // 클릭 안에서 처음 만들어야 브라우저가 소리를 막지 않는다
      if (!api.audioCtx) api.audioCtx = new api.AudioContext();
      var ctx = api.audioCtx;
      if (ctx.state === "suspended" && ctx.resume) ctx.resume();
      TONES[kind].forEach(function (tone) {
        var start = ctx.currentTime + tone.at;
        var osc = ctx.createOscillator();
        var gain = ctx.createGain();
        osc.type = tone.type;
        osc.frequency.setValueAtTime(tone.freq, start);
        var vol = tone.vol || 0.15;
        if (tone.attack) {
          gain.gain.setValueAtTime(0.0001, start);
          gain.gain.linearRampToValueAtTime(vol, start + tone.attack);
        } else {
          gain.gain.setValueAtTime(vol, start);
        }
        gain.gain.exponentialRampToValueAtTime(0.001, start + tone.dur);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(start);
        osc.stop(start + tone.dur);
      });
    } catch (e) {
      // 소리가 안 나도 앱은 계속 쓴다
    }
  }

  var api = {
    synth: (typeof window !== "undefined" && window.speechSynthesis) || null,
    Utterance: (typeof window !== "undefined" && window.SpeechSynthesisUtterance) || null,
    AudioContext: (typeof window !== "undefined" && (window.AudioContext || window.webkitAudioContext)) || null,
    audioCtx: null,       // 처음 효과음을 낼 때 만든다
    voicesReceived: false,
    naturalFailed: false, // 자연스러운 음성이 한 번 실패했으면 true (그 뒤로는 설치 음성)
    koNaturalFailed: false, // 한국어 온라인 음성이 한 번 실패했으면 true
    serial: 0,            // 발음 번호. speak·stop마다 늘어난다
    current: null,        // 마지막 발음 (붙잡아 두기)
    init: init,
    chooseVoice: chooseVoice,
    enabled: enabled,
    status: status,
    speak: speak,
    cheer: cheer,
    chooseKoreanVoice: chooseKoreanVoice,
    speechText: speechText,
    stop: stop,
    effect: effect
  };
  return api;
})();
