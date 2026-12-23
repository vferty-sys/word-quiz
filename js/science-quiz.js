// science-quiz.js — 과학 레슨 시험 출제·채점 로직 (SC4, docs/science/S4_QUIZ_RULES.md)
// 화면 코드(js/screens/science-test.js·science-result.js)와 나눠 둔다 (CLAUDE.md: 시험 로직은 화면과 분리)
// 저장: AppData.science[학생 id] = { history: { [레슨 id]: { [문제 id]: { lastShown, shownCount } } }, cardsSeen: { [레슨 id]: 시각 } }
//   (S1 5장. 점수·오답 목록·기록은 SC5에서 더한다)

var ScienceQuiz = (function () {
  var PASS_SCORE = 80;  // 레슨 시험 통과 점수 (5문제 중 4개, S4 1장 passRate.lesson 0.8)
  var TYPES = ["mc", "ox", "short"];
  var TYPE_LABEL = { mc: "5지선다", ox: "OX", short: "단답" };
  var DEFAULT_PLAN = { mc: 3, ox: 1, short: 1 }; // index.json testPlan.lesson이 없을 때
  var CIRCLED = ["①", "②", "③", "④", "⑤", "⑥", "⑦", "⑧"];

  function isObject(x) {
    return !!x && typeof x === "object" && !Array.isArray(x);
  }

  function isText(x) {
    return typeof x === "string" && x.trim() !== "";
  }

  // 시험에 낼 수 있는 문제인지 (모양이 틀린 문제는 내지 않는다)
  // 예: 5지선다는 보기 2개 이상 + 정답 번호가 보기 안, OX는 answer가 true/false, 단답은 answers에 글이 하나 이상
  function usable(q) {
    if (!isObject(q) || !isText(q.id) || TYPES.indexOf(q.type) < 0) return false;
    if (q.type === "mc") {
      return Array.isArray(q.options) && q.options.length >= 2 && q.options.every(isText) &&
        typeof q.answer === "number" && q.answer >= 0 && q.answer < q.options.length && Math.floor(q.answer) === q.answer;
    }
    if (q.type === "ox") return typeof q.answer === "boolean";
    return Array.isArray(q.answers) && q.answers.some(isText);
  }

  // 레슨의 문제 (모양이 맞는 것만)
  function questions(lessonId) {
    var d = Science.lessonData(lessonId);
    return d && Array.isArray(d.questions) ? d.questions.filter(usable) : [];
  }

  function questionOf(lessonId, id) {
    var list = questions(lessonId);
    for (var i = 0; i < list.length; i++) if (list[i].id === id) return list[i];
    return null;
  }

  // 유형별 문제 수: 레슨 파일의 testPlan → index.json testPlan.lesson → 기본 (5지선다 3, OX 1, 단답 1)
  // 예: plan("s2-1-1-l1") → { mc: 3, ox: 1, short: 1 }
  function plan(lessonId) {
    var d = Science.lessonData(lessonId);
    var bank = typeof window !== "undefined" ? window.SCIENCE_BANK : null;
    var idx = bank && bank.index && isObject(bank.index.testPlan) ? bank.index.testPlan.lesson : null;
    var src = d && isObject(d.testPlan) ? d.testPlan : isObject(idx) ? idx : DEFAULT_PLAN;
    var out = {};
    TYPES.forEach(function (t) {
      var n = Number(src[t]);
      out[t] = isFinite(n) && n > 0 ? Math.floor(n) : 0;
    });
    return out;
  }

  // 한 번에 내는 문제 수 (문제은행이 모자라면 있는 만큼). 예: 견본 레슨 → 5
  function testSize(lessonId) {
    var p = plan(lessonId);
    var all = questions(lessonId);
    return TYPES.reduce(function (n, t) {
      return n + Math.min(p[t], all.filter(function (q) { return q.type === t; }).length);
    }, 0);
  }

  // ===== 출제 (S4 3장: 문법과 같다) =====

  function shownAt(history, id) {
    var h = history && history[id];
    return isObject(h) && typeof h.lastShown === "number" ? h.lastShown : null;
  }

  // 유형 하나에서 n개: 한 번도 안 나온 문제 먼저(무작위) → 모자라면 가장 오래전에 나온 문제부터
  // 예: 문제 [a, b, c, d], 기록 { a: 200, b: 100 }, n 3 → c, d(무작위 순서) 다음 b
  function pick(pool, n, history, rng) {
    var fresh = Random.shuffle(pool.filter(function (q) { return shownAt(history, q.id) === null; }), rng);
    if (fresh.length >= n) return fresh.slice(0, n);
    var seen = Random.shuffle(pool.filter(function (q) { return shownAt(history, q.id) !== null; }), rng)
      .sort(function (a, b) { return shownAt(history, a.id) - shownAt(history, b.id); });
    return fresh.concat(seen.slice(0, n - fresh.length));
  }

  // 시험에 낼 문제 하나. 5지선다는 보기를 섞고 정답 번호를 다시 계산한다. fixedOrder면 섞지 않는다 (S4 2장)
  // 예: options ["공기", "소금물", "산소", "흙탕물", "설탕물"], answer 2, 섞은 순서 [2, 0, 1, 3, 4] → options ["산소", "공기", …], answer 0
  //     fixedOrder true ((가)~(마), ㄱ~ㄷ 조합) → 순서·정답 번호 그대로
  function itemOf(q, rng) {
    var item = { question: q };
    if (q.type === "mc") {
      var order = q.options.map(function (o, i) { return i; });
      if (q.fixedOrder !== true) order = Random.shuffle(order, rng);
      item.options = order.map(function (i) { return q.options[i]; });
      item.answer = order.indexOf(q.answer);
    }
    return item;
  }

  // 레슨 시험 한 번: 유형마다 plan 개수만큼 골라 5지선다 → OX → 단답 순서로, 유형 안에서는 섞는다
  // 예: 견본 레슨(5지선다 9·OX 3·단답 3), 기록을 이어 가면 3번 볼 때까지 같은 문제가 다시 나오지 않는다
  function buildTest(lessonId, history, rng) {
    var p = plan(lessonId);
    var all = questions(lessonId);
    var items = [];
    TYPES.forEach(function (t) {
      var chosen = pick(all.filter(function (q) { return q.type === t; }), p[t], history, rng);
      Random.shuffle(chosen, rng).forEach(function (q) { items.push(itemOf(q, rng)); });
    });
    return items;
  }

  // ===== 채점 (S4 2장) =====

  // 단답 다듬기: 띄어쓰기·마침표 등을 지우고 소문자로
  // 예: "끓는 점" → "끓는점", " 물질의 특성. " → "물질의특성", "Ice!" → "ice"
  function normKo(s) {
    return String(s === null || s === undefined ? "" : s).normalize("NFC")
      .replace(/\s+/g, "").replace(/[.,!?~]/g, "").toLowerCase();
  }

  // 문제 하나를 채점한다. given: 5지선다는 고른 보기 번호(섞은 뒤), OX는 true(⭕)/false(❌), 단답은 쓴 글
  // 예: 5지선다 정답 0(섞은 뒤), given 0 → true / OX answer false, given false → true
  //     단답 answers ["끓는점"], given "끓는 점" → true, given "끓는섬" → false, given "" → false
  function grade(item, given) {
    var q = item.question;
    if (q.type === "mc") return given === item.answer;
    if (q.type === "ox") return given === q.answer;
    var g = normKo(given);
    if (g === "") return false;
    return q.answers.some(function (a) { return isText(a) && normKo(a) === g; });
  }

  // 정답 글. 5지선다는 보여 준 번호와 보기 (예: "③ 산소"), OX는 "O (맞아요)"·"X (틀려요)",
  // 단답은 첫 답 (다른 답이 있으면 "특성 (또는 물질의 특성)")
  function answerText(item) {
    var q = item.question;
    if (q.type === "mc") return CIRCLED[item.answer] + " " + item.options[item.answer];
    if (q.type === "ox") return oxText(q.answer);
    var list = q.answers.filter(isText);
    return list[0] + (list.length > 1 ? " (또는 " + list.slice(1).join(", ") + ")" : "");
  }

  // 고른 답 글. 예: 5지선다 0 → "① 산소", OX true → "O (맞아요)", 단답 → 쓴 글 그대로
  function givenText(item, given) {
    var q = item.question;
    if (q.type === "mc") return typeof given === "number" ? CIRCLED[given] + " " + item.options[given] : "";
    if (q.type === "ox") return typeof given === "boolean" ? oxText(given) : "";
    return String(given === null || given === undefined ? "" : given).trim();
  }

  function oxText(v) {
    return v ? "O (맞아요)" : "X (틀려요)";
  }

  // 점수: 맞은 개수 ÷ 문제 수 × 100 (반올림), 80점 이상이면 통과(⭐)
  // 예: [맞음, 맞음, 틀림, 맞음, 맞음] → { total: 5, correct: 4, score: 80, passed: true }
  function summarize(results) {
    var total = results.length;
    var correct = results.filter(function (r) { return r.correct === true; }).length;
    var score = total > 0 ? Math.round(correct / total * 100) : 0;
    return { total: total, correct: correct, score: score, passed: total > 0 && score >= PASS_SCORE };
  }

  // 결과 화면 순서 (S4 4장): 틀린 단골(star) → 틀린 문제 → 맞힌 문제. 같은 묶음 안에서는 푼 순서
  // 결과 [푼 순서 번호(0부터)]. 예: [맞음, 틀림, 틀림★, 맞음] → [2, 1, 0, 3]
  function reviewOrder(results) {
    function rank(r) {
      if (r.correct) return 2;
      return r.item.question.star === true ? 0 : 1;
    }
    return results.map(function (r, i) { return i; })
      .sort(function (a, b) { return rank(results[a]) - rank(results[b]) || a - b; });
  }

  // ===== 저장 (S1 5장) =====

  // 학생의 과학 자료. 없거나 모양이 틀린 칸은 빈 칸으로 만든다 (자료를 바꿀 때 쓴다)
  function state(data, studentId) {
    if (!isObject(data.science)) data.science = {};
    if (!isObject(data.science[studentId])) data.science[studentId] = {};
    var s = data.science[studentId];
    ["history", "cardsSeen"].forEach(function (k) { if (!isObject(s[k])) s[k] = {}; });
    return s;
  }

  // 읽기만 할 때: 학생의 과학 자료 (자료를 바꾸지 않는다)
  function peek(data, studentId) {
    var s = data && isObject(data.science) && isObject(data.science[studentId]) ? data.science[studentId] : {};
    return {
      history: isObject(s.history) ? s.history : {},
      cardsSeen: isObject(s.cardsSeen) ? s.cardsSeen : {}
    };
  }

  // 레슨의 출제 기록 (읽기만)
  function historyOf(data, studentId, lessonId) {
    var h = peek(data, studentId).history[lessonId];
    return isObject(h) ? h : {};
  }

  // 결과 화면이 나올 때: 낸 문제마다 lastShown = 지금, shownCount + 1 (S4 3장. 중간에 그만두면 부르지 않는다)
  // 예: 처음 본 mc01 → { lastShown: now, shownCount: 1 }, 두 번째 → shownCount 2
  function recordShown(data, studentId, lessonId, questionIds, nowMs) {
    var s = state(data, studentId);
    if (!isObject(s.history[lessonId])) s.history[lessonId] = {};
    var h = s.history[lessonId];
    questionIds.forEach(function (id) {
      var old = isObject(h[id]) ? h[id] : {};
      h[id] = { lastShown: nowMs, shownCount: (typeof old.shownCount === "number" ? old.shownCount : 0) + 1 };
    });
  }

  // 개념카드를 끝까지 봤는지 (S3 5장: 처음 한 번은 카드부터 보게)
  function cardsSeen(data, studentId, lessonId) {
    return typeof peek(data, studentId).cardsSeen[lessonId] === "string";
  }

  // 개념카드를 끝까지 본 날을 적는다 (처음 한 번만. 이미 있으면 그대로)
  function markCardsSeen(data, studentId, lessonId, iso) {
    var s = state(data, studentId);
    if (typeof s.cardsSeen[lessonId] !== "string") s.cardsSeen[lessonId] = iso;
  }

  return {
    PASS_SCORE: PASS_SCORE,
    TYPES: TYPES,
    TYPE_LABEL: TYPE_LABEL,
    CIRCLED: CIRCLED,
    usable: usable,
    questions: questions,
    questionOf: questionOf,
    plan: plan,
    testSize: testSize,
    pick: pick,
    itemOf: itemOf,
    buildTest: buildTest,
    normKo: normKo,
    grade: grade,
    answerText: answerText,
    givenText: givenText,
    summarize: summarize,
    reviewOrder: reviewOrder,
    state: state,
    peek: peek,
    historyOf: historyOf,
    recordShown: recordShown,
    cardsSeen: cardsSeen,
    markCardsSeen: markCardsSeen
  };
})();
