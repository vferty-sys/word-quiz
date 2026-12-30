// science-quiz.js — 과학 레슨 시험 출제·채점 로직 (SC4, docs/science/S4_QUIZ_RULES.md)
// 화면 코드(js/screens/science-test.js·science-result.js)와 나눠 둔다 (CLAUDE.md: 시험 로직은 화면과 분리)
// 저장: AppData.science[학생 id] = { history: { [레슨 id]: { [문제 id]: { lastShown, shownCount } } },
//                                     scores: { [레슨 id]: [{ at, score, attemptId }] }, wrong: { [레슨 id]: [문제 id] },
//                                     cardsSeen: { [레슨 id]: 시각 } }  (S1 5장. SC4에서 history·cardsSeen, SC5에서 scores·wrong)
//   시험 한 번은 기록 목록(AppData.attempts)에 kind "science"로 남긴다 (SC5, S1 4장)
// (SC6) 중단원 시험 (S4 6장): 중단원 레슨이 다 준비되고 모두 ⭐이면 열린다. 레슨 문제은행에서 10문제(5지선다 7·OX 1·단답 2)를
//   레슨마다 고르게 나눠 뽑고, 80점 이상이면 🏆. 점수는 science[학생].chapters[중단원 id]에, 기록은 attempts에 level "chapter"로.
//   낸 문제는 그 레슨 출제 기록에 남기고, 틀린 문제는 그 레슨 오답 목록에 더한다 (2026-12-23 부모님 결정)
// (SC7) 종합 시험 (S4 7장): 🏆를 받은 중단원을 3개 이상 골라 종합 문제은행(science/final)에서 25문제(5지선다 20·단답 5)를
//   중단원마다 고르게 나눠 낸다. 90점(23개) 이상이면 그 시험에 들어간 중단원마다 👑
//   저장: science[학생].final = { history: { [중단원 id]: { [문제 id]: … } }, scores: { [중단원 id]: [{ at, score, attemptId }] },
//         wrong: { [중단원 id]: [문제 id] } } — 레슨·중단원 시험 자료와 섞지 않는다. 처음 쓸 때 만든다 (저장 형식 9 그대로)
//   기록은 attempts에 level "final": 종합 시험은 chapterIds(고른 중단원), 종합 오답 다시 풀기는 chapterId(중단원 하나) + retry

var ScienceQuiz = (function () {
  var PASS_SCORE = 100; // 레슨 시험 통과 점수: 5문제를 다 맞혀야 ⭐ (2026-12-23 부모님 결정, 처음 S4 문서는 80점이었다)
  var RETRY_MAX = 10;   // 오답 다시 풀기 한 번에 내는 문제 수 (S4 5장)
  var TYPES = ["mc", "ox", "short"];
  var TYPE_LABEL = { mc: "5지선다", ox: "OX", short: "단답" };
  var DEFAULT_PLAN = { mc: 3, ox: 1, short: 1 }; // index.json testPlan.lesson이 없을 때
  var CHAPTER_PASS_SCORE = 80; // 중단원 시험 통과 점수 → 🏆 (S4 6장, index.json passRate.chapter 0.8)
  var DEFAULT_CHAPTER_PLAN = { mc: 7, ox: 1, short: 2 }; // index.json testPlan.chapter가 없을 때 (S4 6장)
  var FINAL_PASS_SCORE = 90; // 종합 시험 통과 점수 → 👑 (25문제 중 23개, S4 7장, 2026-12-23 부모님 결정)
  var FINAL_MIN_CHAPTERS = 3; // 종합 시험에 골라야 하는 중단원 수 (S4 7장)
  var DEFAULT_FINAL_PLAN = { mc: 20, ox: 0, short: 5 }; // index.json testPlan.final이 없을 때 (S4 7장)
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
    return planOf(src);
  }

  // 유형별 문제 수 다듬기 (0보다 큰 정수만). 예: { mc: "7", ox: 1, short: -1 } → { mc: 7, ox: 1, short: 0 }
  function planOf(src) {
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

  // 유형 하나에서 n개: 한 번도 안 나온 문제 먼저(무작위) → 모자라면 오래전에 나온 쪽에서 무작위로 (js/random.js pickFresh)
  // 한 바퀴를 다 본 뒤에도 방금 낸 문제는 빼고 새로 섞는다 (2026-12-23 부모님 결정)
  // 예: 문제 [a, b, c, d], 기록 { a: 200, b: 100 }, n 3 → c, d(무작위 순서) 다음 b
  //     5지선다 9문제를 3개씩 3번 다 봤다 → 4번째는 1·2번째 시험에 나온 6문제 중 무작위 3개 (3번째에 나온 3문제는 빠짐)
  function pick(pool, n, history, rng) {
    return Random.pickFresh(pool, n, function (q) { return shownAt(history, q.id); }, rng);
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

  // ===== 중단원 시험 (SC6, S4 6장) =====

  // 중단원 시험 유형별 문제 수: index.json testPlan.chapter → 기본 (5지선다 7, OX 1, 단답 2)
  function chapterPlan() {
    var bank = typeof window !== "undefined" ? window.SCIENCE_BANK : null;
    var idx = bank && bank.index && isObject(bank.index.testPlan) ? bank.index.testPlan.chapter : null;
    return planOf(isObject(idx) ? idx : DEFAULT_CHAPTER_PLAN);
  }

  // 중단원의 레슨 (목차 순서, 준비 중인 레슨도 넣는다). 없는 중단원 → []
  function chapterLessons(chapterId) {
    var f = Science.findChapter(chapterId);
    return f ? Science.lessons(f.chapter) : [];
  }

  // 중단원 시험이 열렸나: 레슨이 하나 이상이고, 모두 준비 완료(열림)이고, 모두 ⭐
  // { total: 레슨 수, ready: 열린 레슨 수, passed: ⭐ 레슨 수, open }
  // 예: 레슨 3개 다 ⭐ → { total: 3, ready: 3, passed: 3, open: true } / ⭐ 1개 → { …, passed: 1, open: false }
  //     레슨 4개 중 1개가 준비 중 → open: false
  function chapterStatus(data, studentId, chapterId) {
    var list = chapterLessons(chapterId);
    var ready = list.filter(function (l) { return Science.isOpen(l); });
    var done = ready.filter(function (l) { return passed(data, studentId, l.id); });
    return { total: list.length, ready: ready.length, passed: done.length,
      open: list.length > 0 && ready.length === list.length && done.length === list.length };
  }

  // 중단원 시험 한 번에 내는 문제 수 (열린 레슨 문제은행이 모자라면 있는 만큼). 예: Ⅰ-1(레슨 3개, 15문제씩) → 10
  function chapterTestSize(chapterId) {
    var p = chapterPlan();
    var lessonsIn = chapterLessons(chapterId).filter(function (l) { return Science.isOpen(l); });
    var all = [];
    lessonsIn.forEach(function (l) { all = all.concat(questions(l.id)); });
    return TYPES.reduce(function (n, t) {
      return n + Math.min(p[t], all.filter(function (q) { return q.type === t; }).length);
    }, 0);
  }

  // 중단원 시험 한 번: 유형마다 plan 개수를 레슨마다 돌아가며 한 자리씩 나눈다 (레슨 순서는 섞고, 유형이 바뀌어도 이어서 돈다)
  // 그 레슨에 그 유형 문제가 모자라면 다음 레슨. 나눈 개수만큼 레슨마다 레슨 시험과 같은 방법(pick)으로 고른다
  // histories = { [레슨 id]: 출제 기록 }. 문제마다 item.lessonId를 붙인다. 5지선다 → OX → 단답 순서, 유형 안에서는 섞는다
  // 예: 레슨 3개(가·나·다 순서로 섞임), 5지선다 7·OX 1·단답 2 → 5지선다 가3·나2·다2, OX 나1, 단답 다1·가1 (레슨마다 4·3·3문제)
  function buildChapterTest(chapterId, histories, rng) {
    var p = chapterPlan();
    var lessonsIn = Random.shuffle(chapterLessons(chapterId).filter(function (l) { return Science.isOpen(l); }), rng);
    var hs = isObject(histories) ? histories : {};
    var shares = lessonsIn.map(function (l) {
      var all = questions(l.id);
      var pools = {};
      var counts = {};
      TYPES.forEach(function (t) {
        pools[t] = all.filter(function (q) { return q.type === t; });
        counts[t] = 0;
      });
      return { lessonId: l.id, pools: pools, counts: counts };
    });
    // 자리 나누기
    var cursor = 0;
    TYPES.forEach(function (t) {
      for (var k = 0; k < p[t]; k++) {
        var placed = false;
        for (var tries = 0; tries < shares.length && !placed; tries++) {
          var j = (cursor + tries) % shares.length;
          if (shares[j].counts[t] < shares[j].pools[t].length) {
            shares[j].counts[t]++;
            cursor = j + 1;
            placed = true;
          }
        }
        if (!placed) break; // 모든 레슨에 이 유형 문제가 모자란다
      }
    });
    var items = [];
    TYPES.forEach(function (t) {
      var chosen = [];
      shares.forEach(function (sh) {
        pick(sh.pools[t], sh.counts[t], isObject(hs[sh.lessonId]) ? hs[sh.lessonId] : {}, rng).forEach(function (q) {
          chosen.push({ q: q, lessonId: sh.lessonId });
        });
      });
      Random.shuffle(chosen, rng).forEach(function (c) {
        var item = itemOf(c.q, rng);
        item.lessonId = c.lessonId;
        items.push(item);
      });
    });
    return items;
  }

  // ===== 종합 시험 (SC7, S4 7장) =====

  // 종합 시험 유형별 문제 수: index.json testPlan.final → 기본 (5지선다 20, 단답 5)
  function finalPlan() {
    var bank = typeof window !== "undefined" ? window.SCIENCE_BANK : null;
    var idx = bank && bank.index && isObject(bank.index.testPlan) ? bank.index.testPlan.final : null;
    return planOf(isObject(idx) ? idx : DEFAULT_FINAL_PLAN);
  }

  // 종합 시험 한 번의 문제 수. 예: → 25
  function finalTotal() {
    var p = finalPlan();
    return TYPES.reduce(function (n, t) { return n + p[t]; }, 0);
  }

  // 통과하려면 맞혀야 하는 개수. 예: 25문제, 90점 → 23 (22개는 88점)
  function finalNeed() {
    return Math.ceil(finalTotal() * FINAL_PASS_SCORE / 100);
  }

  // 중단원의 종합 문제 (모양이 맞는 것만). 종합 문제은행이 없으면 []
  function finalQuestions(chapterId) {
    var d = Science.finalData(chapterId);
    return d && Array.isArray(d.questions) ? d.questions.filter(usable) : [];
  }

  function finalQuestionOf(chapterId, id) {
    var list = finalQuestions(chapterId);
    for (var i = 0; i < list.length; i++) if (list[i].id === id) return list[i];
    return null;
  }

  // 종합 시험에 고를 수 있는 중단원인지: 중단원 시험 🏆 + 종합 문제가 있음
  // 예: 🏆 받은 s2-1-1 → true, 🏆 없는 중단원 → false
  function finalSelectable(data, studentId, chapterId) {
    return finalQuestions(chapterId).length > 0 && chapterPassed(data, studentId, chapterId);
  }

  // 고를 수 있는 중단원 id (목차 순서). 예: Ⅰ-1·Ⅱ-1만 🏆 → ["s2-1-1", "s2-2-1"]
  function finalChapters(data, studentId) {
    return Science.allChapters().map(function (x) { return x.chapter.id; })
      .filter(function (id) { return finalSelectable(data, studentId, id); });
  }

  // 종합 시험이 열렸나 (고를 수 있는 중단원 3개 이상). 예: 🏆 2개 → false, 3개 → true
  function finalOpen(data, studentId) {
    return finalChapters(data, studentId).length >= FINAL_MIN_CHAPTERS;
  }

  // 고른 중단원으로 시험을 볼 수 있나: 3개 이상, 겹치지 않고, 모두 고를 수 있는 중단원
  // 예: ["s2-1-1", "s2-1-2", "s2-2-1"] 모두 🏆 → true, 2개만 → false, 같은 중단원 두 번 → false
  function finalReady(data, studentId, chapterIds) {
    if (!Array.isArray(chapterIds) || chapterIds.length < FINAL_MIN_CHAPTERS) return false;
    return chapterIds.every(function (id, i) {
      return chapterIds.indexOf(id) === i && finalSelectable(data, studentId, id);
    });
  }

  // 목차 순서로 세운 중단원 id. 예: ["s2-2-1", "s2-1-1"] → ["s2-1-1", "s2-2-1"]
  function sortChapters(ids) {
    return Science.allChapters().map(function (x) { return x.chapter.id; })
      .filter(function (id) { return ids.indexOf(id) >= 0; });
  }

  // 종합 시험 문제 나누기 (S4 7장, 문법 finalShares와 같은 방법): 중단원 순서를 섞은 뒤 25문제를 고르게 나누고
  // (남는 문제는 섞은 순서 앞 중단원부터 하나씩 더), 5지선다 → 단답 순서로 중단원을 돌아가며 자리가 남은 곳에 한 문제씩 놓는다
  // 문제가 모자란 중단원은 건너뛴다. 결과 [{ chapterId, pools, counts: { mc, ox, short } }] (섞은 순서)
  // 예: 3개 → 9·8·8문제, 4개 → 7·6·6·6, 19개 → 여섯 곳 2문제·나머지 1문제
  function finalShares(chapterIds, rng) {
    var p = finalPlan();
    var total = finalTotal();
    var order = Random.shuffle(chapterIds, rng);
    var shares = order.map(function (id, i) {
      var all = finalQuestions(id);
      var pools = {};
      var counts = {};
      TYPES.forEach(function (t) {
        pools[t] = all.filter(function (q) { return q.type === t; });
        counts[t] = 0;
      });
      return { chapterId: id, pools: pools, counts: counts, used: 0,
        quota: Math.floor(total / order.length) + (i < total % order.length ? 1 : 0) };
    });
    var cursor = 0;
    TYPES.forEach(function (t) {
      for (var k = 0; k < p[t]; k++) {
        for (var tries = 0; tries < shares.length; tries++) {
          var sh = shares[(cursor + tries) % shares.length];
          if (sh.used < sh.quota && sh.counts[t] < sh.pools[t].length) {
            sh.counts[t]++;
            sh.used++;
            cursor = (cursor + tries + 1) % shares.length;
            break;
          }
        }
      }
    });
    return shares;
  }

  // 종합 시험 한 번: 중단원마다 finalShares 개수만큼 그 중단원 종합 문제에서 고른다 (안 나온 문제 먼저, 3장 규칙)
  // history = { [중단원 id]: 종합 출제 기록 }. 문제마다 item.chapterId. 5지선다 20 → 단답 5 순서, 유형 안에서는 섞는다
  function buildFinalTest(chapterIds, history, rng) {
    var hs = isObject(history) ? history : {};
    var shares = finalShares(chapterIds, rng);
    var items = [];
    TYPES.forEach(function (t) {
      var chosen = [];
      shares.forEach(function (sh) {
        pick(sh.pools[t], sh.counts[t], isObject(hs[sh.chapterId]) ? hs[sh.chapterId] : {}, rng).forEach(function (q) {
          chosen.push({ q: q, chapterId: sh.chapterId });
        });
      });
      Random.shuffle(chosen, rng).forEach(function (c) {
        var item = itemOf(c.q, rng);
        item.chapterId = c.chapterId;
        items.push(item);
      });
    });
    return items;
  }

  // 카드 id의 레슨 ([카드 다시 보기]). 예: "s2-1-1-l2-c3" → "s2-1-1-l2", 모르는 모양 → null
  function lessonOfCard(cardRef) {
    var m = /^(.+-l\d+)-c\d+$/.exec(String(cardRef || ""));
    return m ? m[1] : null;
  }

  // 종합 시험 이름 (결과·기록). 예: 3개 → "과학 종합 시험 (Ⅰ-1 · Ⅰ-2 · Ⅱ-1)", 7개부터 → "과학 종합 시험 (중단원 7개)"
  function finalLabel(chapterIds) {
    var ids = sortChapters(Array.isArray(chapterIds) ? chapterIds : []);
    if (ids.length === 0) return "과학 종합 시험";
    return "과학 종합 시험 (" + (ids.length <= 6 ? ids.map(Science.chapterCode).join(" · ") : "중단원 " + ids.length + "개") + ")";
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

  // 점수: 맞은 개수 ÷ 문제 수 × 100 (반올림), 통과 점수(passScore, 없으면 레슨 100점) 이상이면 통과
  // 예: [맞음 ×5] → { total: 5, correct: 5, score: 100, passed: true }
  //     [맞음, 맞음, 틀림, 맞음, 맞음] → { total: 5, correct: 4, score: 80, passed: false }
  //     중단원 시험 10문제 중 8개, passScore 80 → { score: 80, passed: true }
  function summarize(results, passScore) {
    var need = typeof passScore === "number" ? passScore : PASS_SCORE;
    var total = results.length;
    var correct = results.filter(function (r) { return r.correct === true; }).length;
    var score = total > 0 ? Math.round(correct / total * 100) : 0;
    return { total: total, correct: correct, score: score, passed: total > 0 && score >= need };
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

  var SLOTS = ["history", "scores", "wrong", "cardsSeen", "chapters", "final"]; // chapters: 중단원 시험 점수 (SC6), final: 종합 시험 (SC7)
  var FINAL_SLOTS = ["history", "scores", "wrong"]; // final 안쪽 칸 (모두 중단원별)

  // 학생의 과학 자료. 없거나 모양이 틀린 칸은 빈 칸으로 만든다 (자료를 바꿀 때 쓴다)
  function state(data, studentId) {
    if (!isObject(data.science)) data.science = {};
    if (!isObject(data.science[studentId])) data.science[studentId] = {};
    var s = data.science[studentId];
    SLOTS.forEach(function (k) { if (!isObject(s[k])) s[k] = {}; });
    FINAL_SLOTS.forEach(function (k) { if (!isObject(s.final[k])) s.final[k] = {}; });
    return s;
  }

  // 읽기만 할 때: 학생의 과학 자료 (자료를 바꾸지 않는다)
  function peek(data, studentId) {
    var s = data && isObject(data.science) && isObject(data.science[studentId]) ? data.science[studentId] : {};
    var out = {};
    SLOTS.forEach(function (k) { out[k] = isObject(s[k]) ? s[k] : {}; });
    var fin = {};
    FINAL_SLOTS.forEach(function (k) { fin[k] = isObject(out.final[k]) ? out.final[k] : {}; });
    out.final = fin;
    return out;
  }

  // 레슨의 출제 기록 (읽기만)
  function historyOf(data, studentId, lessonId) {
    var h = peek(data, studentId).history[lessonId];
    return isObject(h) ? h : {};
  }

  // 결과 화면이 나올 때: 낸 문제마다 lastShown = 지금, shownCount + 1 (S4 3장. 중간에 그만두면 부르지 않는다)
  // 예: 처음 본 mc01 → { lastShown: now, shownCount: 1 }, 두 번째 → shownCount 2
  function recordShown(data, studentId, lessonId, questionIds, nowMs) {
    addShown(state(data, studentId).history, lessonId, questionIds, nowMs);
  }

  // history[key]에 낸 문제를 적는다 (key: 레슨 id, 종합 시험은 중단원 id)
  function addShown(history, key, questionIds, nowMs) {
    if (!isObject(history[key])) history[key] = {};
    var h = history[key];
    questionIds.forEach(function (id) {
      var old = isObject(h[id]) ? h[id] : {};
      h[id] = { lastShown: nowMs, shownCount: (typeof old.shownCount === "number" ? old.shownCount : 0) + 1 };
    });
  }

  // ===== 점수·오답·기록 (SC5, S1 4장·5장, S4 5장) =====

  // 시험 결과를 기록(Attempt) 하나로 만든다
  // opts = { studentId, lessonId, retry(오답 다시 풀기), startedAt, endedAt, results: [{ item, given, correct }] }
  // 문제마다 { questionId, type, given(5지선다는 고른 보기 글, OX는 "O"·"X", 단답은 쓴 글), correct }
  // result: 시험은 "pass"·"fail", 오답 다시 풀기는 "done" (점수·⭐에 넣지 않는다)
  // 예: 5문제 다 맞힘 → { kind: "science", lessonId, score: 100, result: "pass", items: [5개] }
  // (SC6) opts.chapterId가 있으면 중단원 시험: { kind: "science", level: "chapter", chapterId, … }, 문제마다 lessonId, 80점 이상 "pass"
  //   예: 10문제 중 8개 → { level: "chapter", chapterId: "s2-1-1", score: 80, result: "pass" }
  // (SC7) opts.level "final"이면 종합 시험: 문제마다 chapterId, 90점 이상 "pass"
  //   종합 시험 → { level: "final", chapterIds: [고른 중단원, 목차 순서], … } / 종합 오답 다시 풀기 → { level: "final", retry: true, chapterId, result: "done" }
  //   예: 25문제 중 23개 → { level: "final", chapterIds: ["s2-1-1", "s2-1-2", "s2-2-1"], score: 92, result: "pass" }
  function toAttempt(opts) {
    var fin = opts.level === "final";
    var chapter = !fin && !opts.retry && typeof opts.chapterId === "string";
    var items = opts.results.map(function (r) {
      var q = r.item.question;
      var given = q.type === "mc" ? (typeof r.given === "number" ? String(r.item.options[r.given]) : "")
        : q.type === "ox" ? (r.given === true ? "O" : r.given === false ? "X" : "")
        : String(r.given === null || r.given === undefined ? "" : r.given).trim();
      var it = { questionId: q.id, type: q.type, given: given, correct: r.correct === true };
      if (chapter) it.lessonId = r.item.lessonId;
      if (fin) it.chapterId = r.item.chapterId;
      return it;
    });
    var sum = summarize(items, fin ? FINAL_PASS_SCORE : chapter ? CHAPTER_PASS_SCORE : PASS_SCORE);
    var a = {
      id: AppStorage.newId(),
      studentId: opts.studentId,
      kind: "science",
      retry: !!opts.retry,
      startedAt: opts.startedAt,
      endedAt: opts.endedAt,
      total: sum.total,
      correct: sum.correct,
      score: sum.score,
      result: opts.retry ? "done" : (sum.passed ? "pass" : "fail"),
      items: items
    };
    if (fin) {
      a.level = "final";
      if (opts.retry) a.chapterId = opts.chapterId;
      else a.chapterIds = sortChapters(opts.chapterIds || []);
    } else if (chapter) {
      a.level = "chapter";
      a.chapterId = opts.chapterId;
    } else {
      a.lessonId = opts.lessonId;
    }
    return a;
  }

  function addWrong(s, lessonId, id) {
    if (!Array.isArray(s.wrong[lessonId])) s.wrong[lessonId] = [];
    if (s.wrong[lessonId].indexOf(id) < 0) s.wrong[lessonId].push(id);
  }

  function removeWrong(s, lessonId, id) {
    if (!Array.isArray(s.wrong[lessonId])) return;
    s.wrong[lessonId] = s.wrong[lessonId].filter(function (x) { return x !== id; });
    if (s.wrong[lessonId].length === 0) delete s.wrong[lessonId];
  }

  // 결과 화면이 나올 때 저장할 것을 자료에 넣는다 (App.changeAndSave 안에서)
  // - 기록(attempts)에 더한다
  // - 시험: 낸 문제마다 출제 기록, 점수 목록에 { at, score, attemptId }, 틀린 문제는 오답 목록에 더한다
  // - 오답 다시 풀기: 출제 기록과 점수는 그대로(S4 5장), 맞힌 문제는 오답 목록에서 뺀다(오답 졸업), 틀린 문제는 남는다
  // 예: 시험에서 mc04 틀림 → wrong["s2-1-1-l1"]에 "s2-1-1-l1-mc04", 오답 다시 풀기에서 mc04 맞힘 → 목록에서 빠짐
  // (SC6) 중단원 시험: 문제마다 그 레슨(it.lessonId) 출제 기록에 남기고, 틀린 문제는 그 레슨 오답 목록에, 점수는 chapters[중단원 id]에
  // (SC7) 종합 시험: 문제마다 그 중단원(it.chapterId)의 final 칸에 출제 기록·오답, 점수는 고른 중단원마다 같은 점수를 하나씩
  //   예: Ⅰ-1·Ⅰ-2·Ⅱ-1 종합 92점 → final.scores의 세 중단원에 각각 92 (세 곳 모두 👑)
  function record(data, attempt, nowMs) {
    var s = state(data, attempt.studentId);
    var lessonId = attempt.lessonId;
    if (!Array.isArray(data.attempts)) data.attempts = [];
    data.attempts.push(attempt);
    if (attempt.level === "final") {
      recordFinal(s.final, attempt, nowMs);
      return;
    }
    if (attempt.level === "chapter") {
      var byLesson = {};
      attempt.items.forEach(function (it) {
        if (typeof it.lessonId !== "string") return;
        (byLesson[it.lessonId] = byLesson[it.lessonId] || []).push(it.questionId);
        if (it.correct === false) addWrong(s, it.lessonId, it.questionId);
      });
      Object.keys(byLesson).forEach(function (id) { recordShown(data, attempt.studentId, id, byLesson[id], nowMs); });
      if (!Array.isArray(s.chapters[attempt.chapterId])) s.chapters[attempt.chapterId] = [];
      s.chapters[attempt.chapterId].push({ at: attempt.endedAt, score: attempt.score, attemptId: attempt.id });
      return;
    }
    if (!attempt.retry) {
      recordShown(data, attempt.studentId, lessonId, attempt.items.map(function (it) { return it.questionId; }), nowMs);
      if (!Array.isArray(s.scores[lessonId])) s.scores[lessonId] = [];
      s.scores[lessonId].push({ at: attempt.endedAt, score: attempt.score, attemptId: attempt.id });
    }
    attempt.items.forEach(function (it) {
      if (it.correct === false) addWrong(s, lessonId, it.questionId);
      else if (it.correct === true && attempt.retry) removeWrong(s, lessonId, it.questionId);
    });
  }

  // 종합 시험 결과를 final 칸(f)에 넣는다 (SC7). 종합 오답 다시 풀기는 맞힌 문제만 오답에서 뺀다 (출제 기록·점수는 그대로)
  function recordFinal(f, attempt, nowMs) {
    attempt.items.forEach(function (it) {
      if (typeof it.chapterId !== "string") return;
      if (it.correct === false) addWrong(f, it.chapterId, it.questionId);
      else if (it.correct === true && attempt.retry) removeWrong(f, it.chapterId, it.questionId);
      if (!attempt.retry) addShown(f.history, it.chapterId, [it.questionId], nowMs);
    });
    if (attempt.retry) return;
    attempt.chapterIds.forEach(function (id) {
      if (!Array.isArray(f.scores[id])) f.scores[id] = [];
      f.scores[id].push({ at: attempt.endedAt, score: attempt.score, attemptId: attempt.id });
    });
  }

  // 오답 id 목록을 문제로 (겹친 id와 지금 문제은행에 없는 id는 뺀다). find(id) → 문제 또는 null
  function questionsFrom(list, find) {
    var seen = {};
    var out = [];
    (Array.isArray(list) ? list : []).forEach(function (id) {
      if (seen[id]) return;
      seen[id] = true;
      var q = find(id);
      if (q) out.push(q);
    });
    return out;
  }

  // 레슨의 오답 목록 (겹친 id와 지금 문제은행에 없는 id는 뺀다). 예: ["…-mc04", "…-mc04", "없는id"] → [mc04 문제]
  function wrongOf(data, studentId, lessonId) {
    return questionsFrom(peek(data, studentId).wrong[lessonId], function (id) { return questionOf(lessonId, id); });
  }

  // 중단원의 종합 오답 목록 (SC7). 예: ["s2-1-1-fmc04"] → [fmc04 문제]
  function finalWrongOf(data, studentId, chapterId) {
    return questionsFrom(peek(data, studentId).final.wrong[chapterId], function (id) { return finalQuestionOf(chapterId, id); });
  }

  // 오답 다시 풀기 문제: 오답 목록에서 최대 10문제 (섞어서)
  // 예: 오답 3개 → 3문제, 오답 14개 → 10문제
  function buildRetry(data, studentId, lessonId, rng) {
    return Random.shuffle(wrongOf(data, studentId, lessonId), rng).slice(0, RETRY_MAX)
      .map(function (q) { return itemOf(q, rng); });
  }

  // 종합 오답 다시 풀기 문제 (SC7): 그 중단원의 종합 오답에서 최대 10문제 (섞어서). 문제마다 item.chapterId
  function buildFinalRetry(data, studentId, chapterId, rng) {
    return Random.shuffle(finalWrongOf(data, studentId, chapterId), rng).slice(0, RETRY_MAX).map(function (q) {
      var item = itemOf(q, rng);
      item.chapterId = chapterId;
      return item;
    });
  }

  // 레슨 점수 목록 (모양이 맞는 것만)
  function scoresOf(data, studentId, lessonId) {
    var list = peek(data, studentId).scores[lessonId];
    return (Array.isArray(list) ? list : []).filter(function (x) { return isObject(x) && typeof x.score === "number"; });
  }

  // 가장 높은 점수 (없으면 null). 예: [60, 80, 40] → 80
  function bestScore(data, studentId, lessonId) {
    var best = null;
    scoresOf(data, studentId, lessonId).forEach(function (x) { if (best === null || x.score > best) best = x.score; });
    return best;
  }

  // 레슨 ⭐ (통과 점수 이상을 한 번이라도 받음). 예: [80, 100] → true, [80] → false
  function passed(data, studentId, lessonId) {
    var best = bestScore(data, studentId, lessonId);
    return best !== null && best >= PASS_SCORE;
  }

  // 중단원 시험 점수 목록 (SC6, 모양이 맞는 것만)
  function chapterScoresOf(data, studentId, chapterId) {
    var list = peek(data, studentId).chapters[chapterId];
    return (Array.isArray(list) ? list : []).filter(function (x) { return isObject(x) && typeof x.score === "number"; });
  }

  // 중단원 시험 가장 높은 점수 (없으면 null)
  function chapterBest(data, studentId, chapterId) {
    var best = null;
    chapterScoresOf(data, studentId, chapterId).forEach(function (x) { if (best === null || x.score > best) best = x.score; });
    return best;
  }

  // 중단원 🏆 (80점 이상을 한 번이라도 받음). 예: [70, 90] → true, [70] → false
  function chapterPassed(data, studentId, chapterId) {
    var best = chapterBest(data, studentId, chapterId);
    return best !== null && best >= CHAPTER_PASS_SCORE;
  }

  // 중단원 👑 (SC7, 이 중단원이 들어간 종합 시험에서 90점 이상을 한 번이라도 받음). 예: [88, 92] → true, [88] → false
  function finalPassed(data, studentId, chapterId) {
    var list = peek(data, studentId).final.scores[chapterId];
    return (Array.isArray(list) ? list : []).some(function (x) {
      return isObject(x) && typeof x.score === "number" && x.score >= FINAL_PASS_SCORE;
    });
  }

  // 종합 시험 출제 기록이 있는 문제 수 (SC7, 설정). 예: 종합 시험 한 번 → 25
  function finalShownCount(data, studentId) {
    var h = peek(data, studentId).final.history;
    return Object.keys(h).reduce(function (n, id) { return n + (isObject(h[id]) ? Object.keys(h[id]).length : 0); }, 0);
  }

  // 종합 시험 출제 기록 지우기 (SC7, 설정). 점수·👑·종합 오답·기록은 그대로
  function resetFinalHistory(data, studentId) {
    state(data, studentId).final.history = {};
  }

  // 출제 기록이 있는 문제 수 (lessonId가 null이면 모든 레슨). 예: 견본 레슨 시험 2번 → 10
  function shownCount(data, studentId, lessonId) {
    var h = peek(data, studentId).history;
    var ids = lessonId ? [lessonId] : Object.keys(h);
    return ids.reduce(function (n, id) { return n + (isObject(h[id]) ? Object.keys(h[id]).length : 0); }, 0);
  }

  // 출제 기록 지우기 (설정, S1 4장): 레슨 하나 또는 모든 레슨(lessonId null). 점수·⭐·오답·기록·카드 본 날은 그대로
  function resetHistory(data, studentId, lessonId) {
    var s = state(data, studentId);
    if (lessonId) delete s.history[lessonId];
    else s.history = {};
  }

  // 기록 하나 (id로). 없으면 null
  function findAttempt(data, attemptId) {
    var list = data && Array.isArray(data.attempts) ? data.attempts : [];
    for (var i = 0; i < list.length; i++) {
      if (isObject(list[i]) && list[i].kind === "science" && list[i].id === attemptId) return list[i];
    }
    return null;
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
    CHAPTER_PASS_SCORE: CHAPTER_PASS_SCORE,
    RETRY_MAX: RETRY_MAX,
    FINAL_PASS_SCORE: FINAL_PASS_SCORE,
    FINAL_MIN_CHAPTERS: FINAL_MIN_CHAPTERS,
    finalPlan: finalPlan,
    finalTotal: finalTotal,
    finalNeed: finalNeed,
    finalQuestions: finalQuestions,
    finalSelectable: finalSelectable,
    finalChapters: finalChapters,
    finalOpen: finalOpen,
    finalReady: finalReady,
    finalShares: finalShares,
    buildFinalTest: buildFinalTest,
    finalWrongOf: finalWrongOf,
    buildFinalRetry: buildFinalRetry,
    finalPassed: finalPassed,
    finalShownCount: finalShownCount,
    resetFinalHistory: resetFinalHistory,
    finalLabel: finalLabel,
    lessonOfCard: lessonOfCard,
    chapterPlan: chapterPlan,
    chapterLessons: chapterLessons,
    chapterStatus: chapterStatus,
    chapterTestSize: chapterTestSize,
    buildChapterTest: buildChapterTest,
    chapterScoresOf: chapterScoresOf,
    chapterBest: chapterBest,
    chapterPassed: chapterPassed,
    toAttempt: toAttempt,
    record: record,
    wrongOf: wrongOf,
    buildRetry: buildRetry,
    scoresOf: scoresOf,
    bestScore: bestScore,
    passed: passed,
    shownCount: shownCount,
    resetHistory: resetHistory,
    findAttempt: findAttempt,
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
