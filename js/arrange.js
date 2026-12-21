// arrange.js — 영작 단어 배열 연습 로직 (U12, docs/09_WRITING_AI_GRADING.md 8장)
// 문법 단원 기본 영작 문제의 대표 모범답안을 단어 카드로 섞고, 놓은 순서를 채점한다. AI는 쓰지 않는다.
// 화면은 js/screens/grammar-arrange.js. 연습은 저장하지 않는다.

var Arrange = (function () {
  var ENDS = ".?!";

  // 문장을 단어와 끝 문장부호로 나눈다. 쉼표는 앞 단어에 붙은 채로 둔다
  // 예: split("Yes, I am happy.") → { words: ["Yes,", "I", "am", "happy"], end: "." }
  //     split("Are you OK?") → { words: ["Are", "you", "OK"], end: "?" }, split("I am happy") → { …, end: "" }
  function split(sentence) {
    var s = String(sentence || "").trim();
    var last = s.slice(-1);
    var end = last !== "" && ENDS.indexOf(last) >= 0 ? last : "";
    var body = end ? s.slice(0, -1) : s;
    return { words: body.split(/\s+/).filter(function (w) { return w !== ""; }), end: end };
  }

  // 단어 비교용: 소문자, 붙은 쉼표는 뗀다. 예: key("Mom,") → "mom", key("I'm") → "i'm"
  function key(word) {
    return String(word).toLowerCase().replace(/,+$/, "");
  }

  // 문제은행 영작 모범답안에서 문장 첫 자리가 아닌 곳에 나온 말 (첫 단어를 소문자로 바꿔도 되는지 볼 때 쓴다)
  // lower: 소문자로 나온 말, cap: 대문자로 나온 말 (이름 등)
  // 예: [{ type: "writing", modelAnswers: ["Minsu plays soccer with Tom."] }]
  //     → { lower: { plays: true, soccer: true, with: true }, cap: { Tom: true } }
  function wordInfo(questions) {
    var info = { lower: {}, cap: {} };
    (questions || []).forEach(function (q) {
      if (!q || q.type !== "writing" || !Array.isArray(q.modelAnswers)) return;
      q.modelAnswers.forEach(function (m) {
        split(m).words.slice(1).forEach(function (w) {
          var bare = w.replace(/,+$/, "");
          if (bare === "") return;
          if (bare === bare.toLowerCase()) info.lower[bare] = true;
          else info.cap[bare] = true;
        });
      });
    });
    return info;
  }

  // 소문자로 쓰는 보통 말인지: 문제은행에 소문자로 나왔거나 내장 단어에 소문자로 있다
  // 예: knownLower("soccer", 빈 info) → true (내장 단어), knownLower("seoul", 빈 info) → false
  function knownLower(k, info) {
    if (info && info.lower && info.lower[k]) return true;
    var known = typeof BuiltinWords !== "undefined" ? BuiltinWords.find(k) : null;
    return !!known && known.en === known.en.toLowerCase();
  }

  // 원래 대문자로 쓰는 말인지
  // I(I'm, I'll 등), 문제은행 문장 가운데에 대문자로 나온 말(Minsu, English), 내장 단어에 대문자로 있는 말(Saturday)은 그대로.
  // 보통 말로 알려진 말, -ing 꼴인데 원형이 보통 말인 것(Speaking → speak, Arriving → arrive, Running → run)은 소문자로.
  // 모르는 말은 이름으로 보고 그대로 (Seoul, Mr.)
  // 예: keepCapital("I'm", 빈 info) → true, keepCapital("The", { lower: { the: true } }) → false, keepCapital("Speaking", 빈 info) → false
  function keepCapital(word, info) {
    var bare = word.replace(/,+$/, "");
    if (bare === "I" || /^I'/.test(bare)) return true;
    if (info && info.cap && info.cap[bare]) return true;
    var k = bare.toLowerCase();
    if (knownLower(k, info)) return false;
    var known = typeof BuiltinWords !== "undefined" ? BuiltinWords.find(k) : null;
    if (known) return true;
    var m = /^(.+)ing$/.exec(k);
    if (m) {
      var stems = [m[1], m[1] + "e", m[1].slice(0, -1)];
      if (stems.some(function (st) { return st.length > 1 && knownLower(st, info); })) return false;
    }
    return true;
  }

  // 카드에 쓸 단어: 첫 단어의 대문자가 답을 알려 주지 않게 소문자로 (원래 대문자로 쓰는 말은 그대로)
  // 예: cardWords(["The", "cat", "is", "cute"], { lower: { the: true } }) → ["the", "cat", "is", "cute"]
  //     cardWords(["Minsu", "plays", "soccer"], 빈 info) → 그대로, cardWords(["Mom,", "I'm", "home"], { lower: { mom: true } }) → ["mom,", "I'm", "home"]
  function cardWords(words, info) {
    return words.map(function (w, i) {
      return i === 0 && !keepCapital(w, info) ? w.toLowerCase() : w;
    });
  }

  function sameList(a, b) {
    if (a.length !== b.length) return false;
    for (var i = 0; i < a.length; i++) if (a[i] !== b[i]) return false;
    return true;
  }

  // 정답으로 칠 순서들: 대표 모범답안과 같은 단어들(개수까지)로 순서만 다르고 끝 문장부호가 같은 모범답안
  // 예: ["I finished the book yesterday.", "Yesterday I finished the book.", "I've finished the book."]
  //     → [{ words: ["i", "finished", "the", "book", "yesterday"], text: 첫 문장 }, { words: ["yesterday", "i", …], text: 둘째 문장 }]
  function answersOf(modelAnswers) {
    var first = split(modelAnswers[0]);
    var base = first.words.map(key).sort();
    var out = [];
    modelAnswers.forEach(function (m) {
      var sp = split(m);
      var words = sp.words.map(key);
      if (sp.end !== first.end || !sameList(words.slice().sort(), base)) return;
      if (out.some(function (a) { return sameList(a.words, words); })) return;
      out.push({ words: words, text: String(m).trim() });
    });
    return out;
  }

  // 영작 문제 하나 → 배열 문제. 카드는 섞고, 섞은 순서가 정답과 같으면 다시 섞는다 (20번까지)
  // q = { id, korean, explanation, modelAnswers }, info = wordInfo(…)
  // 결과 = { id, korean, explanation, model(대표 모범답안), end, cards: [{ id: "c0", text }], answers }
  function question(q, rng, info) {
    var sp = split(q.modelAnswers[0]);
    var texts = cardWords(sp.words, info);
    var cards = texts.map(function (t, i) { return { id: "c" + i, text: t }; });
    var answers = answersOf(q.modelAnswers);
    var mixed = Random.shuffle(cards, rng);
    for (var n = 0; n < 20 && isAnswer(answers, mixed.map(function (c) { return key(c.text); })); n++) {
      mixed = Random.shuffle(cards, rng);
    }
    return {
      id: q.id,
      korean: q.korean,
      explanation: q.explanation || "",
      model: String(q.modelAnswers[0]).trim(),
      end: sp.end,
      cards: mixed,
      answers: answers
    };
  }

  function isAnswer(answers, keys) {
    return answers.some(function (a) { return sameList(a.words, keys); });
  }

  // 놓은 순서 채점 (대소문자·붙은 쉼표 모양은 따지지 않는다)
  // 맞으면 { correct: true, wrong: [], answer: 맞은 모범답안 }
  // 틀리면 같은 자리에 맞은 단어가 가장 많은 정답 순서와 견주어 { correct: false, wrong: 틀린 자리 번호들, answer: 그 문장 }
  // 예: 정답 "I finished the book yesterday." 에 ["I", "the", "finished", "book", "yesterday"] → wrong [1, 2]
  function check(aq, placedTexts) {
    var keys = placedTexts.map(key);
    var best = null;
    var bestHits = -1;
    aq.answers.forEach(function (a) {
      var hits = 0;
      for (var i = 0; i < a.words.length; i++) if (a.words[i] === keys[i]) hits++;
      if (hits > bestHits) { best = a; bestHits = hits; }
    });
    var wrong = [];
    for (var i = 0; i < keys.length; i++) if (!best || best.words[i] !== keys[i]) wrong.push(i);
    return { correct: wrong.length === 0 && !!best && keys.length === best.words.length, wrong: wrong, answer: best ? best.text : aq.model };
  }

  // 단원의 기본 영작 문제 모두를 배열 문제로 (순서 섞음). 영작이 없으면 []
  // info는 wordInfo(문제은행 전체 영작). 없으면 이 단원 영작으로 만든다
  // 예: 중1 1단원 → 10문제
  function build(u, rng, info) {
    var writing = (u && Array.isArray(u.questions) ? u.questions : []).filter(function (q) {
      return q.type === "writing" && Array.isArray(q.modelAnswers) && q.modelAnswers.length > 0 && split(q.modelAnswers[0]).words.length > 0;
    });
    var wi = info || wordInfo(writing);
    return Random.shuffle(writing, rng).map(function (q) { return question(q, rng, wi); });
  }

  return {
    split: split,
    wordInfo: wordInfo,
    cardWords: cardWords,
    question: question,
    check: check,
    build: build
  };
})();
