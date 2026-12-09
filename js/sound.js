// sound.js — 발음(TTS)과 효과음 (docs/05_DATA_SCREENS.md 5장)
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

  // ===== 효과음 (Web Audio API로 만든다, 음원 파일 없음) =====
  var TONES = {
    correct: [{ type: "sine", freq: 660, at: 0, dur: 0.1 }, { type: "sine", freq: 880, at: 0.1, dur: 0.12 }],
    wrong: [{ type: "square", freq: 220, at: 0, dur: 0.25 }]
  };

  // 정답·오답 효과음. 효과음 끄기이거나 소리 장치가 없으면 아무것도 하지 않는다
  // 예: effect("correct") → 높은 음 두 개(660Hz, 880Hz), effect("wrong") → 낮은 음 하나(220Hz)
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
        gain.gain.setValueAtTime(0.15, start);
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
    serial: 0,            // 발음 번호. speak·stop마다 늘어난다
    current: null,        // 마지막 발음 (붙잡아 두기)
    init: init,
    chooseVoice: chooseVoice,
    enabled: enabled,
    status: status,
    speak: speak,
    stop: stop,
    effect: effect
  };
  return api;
})();
