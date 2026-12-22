// grammar.js — 문법 시험 로직 (U4, docs/08_MODE_GRAMMAR.md, grammar/README.md 5·6·7장)
// 화면과 따로 둔다: 문제은행 읽기, 출제(안 나온 문제 먼저 → 가장 오래전에 나온 문제), 보기 섞기, 채점, 점수·통과,
// 저장할 것 계산(AppData.grammar[학생] = { history, scores, wrong }, 시도 기록 attempts의 kind "grammar"), 채점 보류 판정
// 문제은행은 js/grammar-data.js의 window.GRAMMAR_BANK (tools/build_grammar_data.py로 grammar/*.json을 묶은 것)
// 문제 내용(문제·정답·해설)은 읽기만 하고 고치지 않는다
// 영작(U4): 모범답안과 같으면 정답, 다르면 "채점 보류" → 부모님이 [맞음] [틀림]으로 판정 (AI 채점은 U5)
// 고난이도(U6, 08 문서 11장): 단원마다 따로 둔 어려운 문제. 기본 시험 ⭐가 있으면 열리고, 90점 이상이면 통과(🏆)
//   출제 기록·점수·오답 목록은 AppData.grammar[학생].advanced에 기본과 같은 모양으로 따로 둔다. 기록에는 level: "advanced"
//   level 인자: "advanced"면 고난이도, "final"이면 종합, 그 밖(없음·"basic")은 기본
// 종합 시험(U8, 08 문서 13장): 고난이도를 통과(🏆)한 단원을 3단원 이상 골라, 20문제(객관식 12·주관식 4·영작 4)를 단원마다 고르게 나눠 낸다
//   90점 이상이면 통과, 그 시험에 들어간 단원마다 👑. 출제 기록·점수·오답 목록은 AppData.grammar[학생].final에 단원별로 둔다
//   기록에는 level: "final", 고른 단원 unitIds, 문제마다 그 문제의 단원 unitId. 종합 오답 다시 풀기는 단원 하나씩 (고난이도와 같다)

var Grammar = (function () {
  var PASS_SCORE = 80; // 통과 점수 (10문제 중 8개). 사용자가 정한 값은 아니고 기본값 (08 문서 5장)
  var ADVANCED_PASS_SCORE = 90; // 고난이도 통과 점수 (10문제 중 9개, 2026-12-19 사용자 결정, 08 문서 11장)
  var FINAL_PASS_SCORE = 90; // 종합 시험 통과 점수 (20문제 중 18개, 2026-12-20 부모님 결정, 08 문서 13장)
  var FINAL_PLAN = { mc: 12, short: 4, writing: 4 }; // 종합 시험 한 번 (08 문서 13장)
  var FINAL_TOTAL = FINAL_PLAN.mc + FINAL_PLAN.short + FINAL_PLAN.writing; // 20
  var FINAL_MIN_UNITS = 3; // 종합 시험에 골라야 하는 단원 수 (08 문서 13장)
  var RETRY_MAX = 10;  // 오답 다시 풀기 한 번에 내는 문제 수 (08 문서 8장)
  var TYPES = ["mc", "short", "writing"];
  var TYPE_LABEL = { mc: "객관식", short: "주관식", writing: "영작" };

  function isObject(x) {
    return !!x && typeof x === "object" && !Array.isArray(x);
  }

  function isText(x) {
    return typeof x === "string" && x.trim() !== "";
  }

  function isTextList(x) {
    return Array.isArray(x) && x.length > 0 && x.every(isText);
  }

  // ===== 문제은행 =====

  // 지금 문제은행 (테스트에서는 api.source를 바꿔 끼운다)
  function bank() {
    if (api.source) return api.source;
    return typeof window !== "undefined" && window.GRAMMAR_BANK ? window.GRAMMAR_BANK : null;
  }

  // 앱이 쓸 수 있는 문제인지 (모양만 본다. 틀린 모양은 tools/build_grammar_data.py가 먼저 알려 준다)
  // 예: { type: "mc", options: ["a", "b"], answer: 1 } → true, answer 5 → false, { type: "short", answers: [] } → false
  function usable(q) {
    if (!isObject(q) || !isText(q.id)) return false;
    if (q.type === "mc") {
      return isTextList(q.options) && q.options.length >= 2 && typeof q.answer === "number" &&
        q.answer % 1 === 0 && q.answer >= 0 && q.answer < q.options.length;
    }
    if (q.type === "short") return isTextList(q.answers);
    if (q.type === "writing") return isText(q.korean) && isTextList(q.modelAnswers);
    return false;
  }

  // 학년 글("중1")을 학년 id("m1")로. 모르면 null
  function gradeIdOf(label) {
    for (var i = 0; i < Books.GRADES.length; i++) {
      if (Books.GRADES[i].label === label || Books.GRADES[i].id === label) return Books.GRADES[i].id;
    }
    return null;
  }

  // 시험 구성 (index.json의 testPlan). 숫자가 아니면 0
  // 예: { mc: 6, short: 2, writing: 2 } → 그대로, { mc: "6" } → { mc: 0, short: 0, writing: 0 }
  function planOf(plan) {
    var out = {};
    TYPES.forEach(function (t) {
      var n = isObject(plan) ? plan[t] : 0;
      out[t] = typeof n === "number" && n >= 0 && n % 1 === 0 ? n : 0;
    });
    return out;
  }

  // ===== 개념 카드 (U10, docs/08_MODE_GRAMMAR.md 15장) =====
  // 옛 모양(summary · points · examples)과 새 모양(formula · sections · 예문 mark · tag)을 함께 읽는다.
  // 새 모양이 있으면 sections로 그리고, 없으면 옛 points를 그대로 그린다 (화면 js/screens/grammar-unit.js)
  // 예: conceptOf({ summary: "s", formula: ["주어 + am"], sections: [{ title: "모양", points: ["a"] }],
  //                 examples: [{ en: "I am a student.", ko: "나는 학생이다.", mark: "am", tag: "be동사" }] })
  //   → { summary: "s", formula: ["주어 + am"], points: [], tips: [],
  //       sections: [{ title: "모양", points: ["a"], table: null, mistakes: [] }],
  //       examples: [{ en: "I am a student.", ko: "나는 학생이다.", mark: "am", tag: "be동사" }] }
  //   tips(팁 글 목록, U19)가 있으면 그대로: conceptOf({ tips: ["I는 am"] }).tips → ["I는 am"]
  //   conceptOf(null) → { summary: "", formula: [], points: [], tips: [], sections: [], examples: [] }
  function textList(x) {
    return (Array.isArray(x) ? x : []).filter(isText);
  }

  // 표: { head: ["주어", "be동사"], rows: [["I", "am"], ...] } → 그대로 (칸은 글로). 줄이 없으면 null
  // 예: tableOf({ head: ["a"], rows: [["b"], "x"] }) → { head: ["a"], rows: [["b"]] } / tableOf({ rows: [] }) → null
  function tableOf(t) {
    if (!isObject(t)) return null;
    var rows = (Array.isArray(t.rows) ? t.rows : []).filter(Array.isArray).map(function (row) {
      return row.map(function (cell) { return typeof cell === "string" ? cell : String(cell); });
    }).filter(function (row) { return row.length > 0; });
    if (rows.length === 0) return null;
    return { head: textList(t.head), rows: rows };
  }

  // 자주 하는 실수 ○/× 짝: { wrong: "He wills go.", right: "He will go.", why: "will은 모양이 그대로" }
  // 예: mistakesOf([{ wrong: "a", right: "b" }, { wrong: "c" }]) → [{ wrong: "a", right: "b", why: "" }]
  function mistakesOf(list) {
    return (Array.isArray(list) ? list : []).filter(function (m) {
      return isObject(m) && isText(m.wrong) && isText(m.right);
    }).map(function (m) {
      return { wrong: m.wrong, right: m.right, why: isText(m.why) ? m.why : "" };
    });
  }

  function sectionOf(sec) {
    return {
      title: isText(sec.title) ? sec.title : "",
      points: textList(sec.points),
      table: tableOf(sec.table),
      mistakes: mistakesOf(sec.mistakes)
    };
  }

  // 예문: mark(밑줄 칠 말)는 예문 안에 그대로 있을 때만, tag(꼬리표)는 짧은 글
  // 예: exampleOf({ en: "I am a student.", mark: "is" }) → { en: "I am a student.", ko: "", mark: "", tag: "" }
  function exampleOf(e) {
    return {
      en: e.en,
      ko: isText(e.ko) ? e.ko : "",
      mark: isText(e.mark) && e.en.indexOf(e.mark) !== -1 ? e.mark : "",
      tag: isText(e.tag) ? e.tag : ""
    };
  }

  // 예문에서 밑줄 칠 곳 나누기: [앞, 밑줄 칠 말, 뒤]. 단어 가운데(This의 is)보다 따로 떨어진 말을 먼저 찾는다
  // 예: markParts("This is my bag.", "is") → ["This ", "is", " my bag."]
  //     markParts("I am a student.", "") → ["I am a student.", "", ""]
  function markParts(en, mark) {
    if (!mark) return [en, "", ""];
    var letter = /[A-Za-z]/;
    var at = -1;
    var from = en.indexOf(mark);
    var first = from;
    while (from !== -1) {
      var before = from > 0 ? en.charAt(from - 1) : "";
      var after = en.charAt(from + mark.length);
      if (!letter.test(before) && !letter.test(after)) { at = from; break; }
      from = en.indexOf(mark, from + 1);
    }
    if (at === -1) at = first;
    if (at === -1) return [en, "", ""];
    return [en.slice(0, at), mark, en.slice(at + mark.length)];
  }

  function conceptOf(c) {
    c = isObject(c) ? c : {};
    return {
      summary: typeof c.summary === "string" ? c.summary : "",
      formula: textList(c.formula),
      points: textList(c.points),
      tips: textList(c.tips),
      sections: (Array.isArray(c.sections) ? c.sections : []).filter(isObject).map(sectionOf).filter(function (sec) {
        return sec.title || sec.points.length > 0 || sec.table || sec.mistakes.length > 0;
      }),
      examples: (Array.isArray(c.examples) ? c.examples : []).filter(function (e) {
        return isObject(e) && isText(e.en);
      }).map(exampleOf)
    };
  }

  var cache = { bank: undefined, units: [] };

  // 문제은행의 모든 단원 (학년 순서 → 단원 순서). 같은 문제은행이면 한 번만 만든다
  // unit = { id, grade(학년 id), order, title, topics, testPlan, concept(conceptOf 모양), questions,
  //          advanced(고난이도 문제 목록, 없으면 빈 목록 — 문제은행의 advanced[단원 id].questions, U6),
  //          final(종합 시험 문제 목록, 없으면 빈 목록 — 문제은행의 final[단원 id].questions, U8) }
  function allUnits() {
    var b = bank();
    if (cache.bank === b) return cache.units;
    var out = [];
    if (b && Array.isArray(b.indexes) && isObject(b.units)) {
      b.indexes.forEach(function (index) {
        if (!isObject(index) || !Array.isArray(index.units)) return;
        var grade = gradeIdOf(index.grade);
        if (!grade) return;
        var plan = planOf(index.testPlan);
        index.units.forEach(function (entry) {
          var file = isObject(entry) ? b.units[entry.id] : null;
          if (!isObject(file) || !Array.isArray(file.questions)) return;
          var adv = isObject(b.advanced) && isObject(b.advanced[entry.id]) ? b.advanced[entry.id] : null;
          var fin = isObject(b.final) && isObject(b.final[entry.id]) ? b.final[entry.id] : null;
          out.push({
            id: entry.id,
            grade: grade,
            order: typeof entry.order === "number" ? entry.order : out.length + 1,
            title: String(entry.title || file.title || ""),
            topics: (Array.isArray(entry.topics) ? entry.topics : Array.isArray(file.topics) ? file.topics : []).filter(isText),
            testPlan: plan,
            concept: conceptOf(file.concept),
            questions: file.questions.filter(usable),
            advanced: adv && Array.isArray(adv.questions) ? adv.questions.filter(usable) : [],
            final: fin && Array.isArray(fin.questions) ? fin.questions.filter(usable) : []
          });
        });
      });
    }
    var gradeIndex = {};
    Books.GRADES.forEach(function (g, i) { gradeIndex[g.id] = i; });
    out.sort(function (a, b) { return gradeIndex[a.grade] - gradeIndex[b.grade] || a.order - b.order; });
    cache = { bank: b, units: out };
    return out;
  }

  // 그 학년의 단원 목록 (단원 순서)
  function units(grade) {
    return allUnits().filter(function (u) { return u.grade === grade; });
  }

  // 단원 하나. 없으면 null
  function unit(id) {
    var list = allUnits();
    for (var i = 0; i < list.length; i++) if (list[i].id === id) return list[i];
    return null;
  }

  // 문제은행이 있는 학년인지. 예: hasGrade("m1") → true, hasGrade("m2") → false (중2 문제은행이 아직 없음)
  function hasGrade(grade) {
    return units(grade).length > 0;
  }

  // 단원 제목: "1. be동사"
  function unitTitle(u) {
    return u ? u.order + ". " + u.title : "";
  }

  // 기록에 보일 단원 이름: "중1 문법 1. be동사". 문제은행에 없는 단원이면 id 그대로
  function unitLabel(unitId) {
    var u = unit(unitId);
    return u ? Books.gradeLabel(u.grade) + " 문법 " + unitTitle(u) : "문법 " + unitId;
  }

  // 단원의 문제 하나 (id로, 기본·고난이도·종합 문제 모두에서 찾는다. id가 겹치지 않는다). 없으면 null
  // 예: questionOf(be동사, "m1-g01-mc03") → 기본 문제, questionOf(be동사, "m1-g01-amc01") → 고난이도 문제
  //     questionOf(be동사, "m1-g01-fmc01") → 종합 문제
  function questionOf(u, id) {
    if (!u) return null;
    var lists = [u.questions, u.advanced || [], u.final || []];
    for (var k = 0; k < lists.length; k++) {
      for (var i = 0; i < lists[k].length; i++) if (lists[k][i].id === id) return lists[k][i];
    }
    return null;
  }

  // ===== 고난이도 (U6, 08 문서 11장) =====

  // "advanced"만 고난이도, 그 밖은 기본. 예: isAdvanced("advanced") → true, isAdvanced(undefined) → false
  function isAdvanced(level) {
    return level === "advanced";
  }

  // "final"만 종합 (U8). 예: isFinal("final") → true, isFinal("advanced") → false
  function isFinal(level) {
    return level === "final";
  }

  // 수준 이름을 셋 중 하나로. 예: "advanced" → "advanced", "final" → "final", undefined·"basic"·"이상한 값" → "basic"
  function levelName(level) {
    return isAdvanced(level) ? "advanced" : isFinal(level) ? "final" : "basic";
  }

  // 기록 하나의 수준. 예: { level: "advanced" } → "advanced", { level: "final" } → "final", {} → "basic"
  function levelOf(attempt) {
    return isObject(attempt) ? levelName(attempt.level) : "basic";
  }

  // 수준에 맞는 통과 점수. 예: passScoreOf("advanced") → 90, passScoreOf("final") → 90, passScoreOf() → 80
  function passScoreOf(level) {
    return isAdvanced(level) ? ADVANCED_PASS_SCORE : isFinal(level) ? FINAL_PASS_SCORE : PASS_SCORE;
  }

  // 수준에 맞는 문제 목록 (고난이도는 u.advanced, 종합은 u.final)
  function questionsOf(u, level) {
    return isAdvanced(level) ? (u.advanced || []) : isFinal(level) ? (u.final || []) : u.questions;
  }

  // 고난이도 문제가 있는 단원인지. 예: 중1 1단원 → true (grammar/advanced/m1-g01.json)
  function hasAdvanced(u) {
    return !!u && Array.isArray(u.advanced) && u.advanced.length > 0;
  }

  // 종합 시험 문제가 있는 단원인지 (U8). 예: 중1 1단원 → true (grammar/final/m1-g01.json)
  function hasFinal(u) {
    return !!u && Array.isArray(u.final) && u.final.length > 0;
  }

  // 수준에 맞는 기록 이름: "중1 문법 1. be동사" / "중1 문법 1. be동사 · 고난이도" / "중1 문법 1. be동사 · 종합"
  function levelLabel(unitId, level) {
    return unitLabel(unitId) + (isAdvanced(level) ? " · 고난이도" : isFinal(level) ? " · 종합" : "");
  }

  // 기록이 다룬 단원 id 목록: 종합 시험은 고른 단원(unitIds), 그 밖은 단원 하나
  // 예: { unitIds: ["m1-g01", "m1-g03"] } → ["m1-g01", "m1-g03"], { unitId: "m1-g02" } → ["m1-g02"]
  function unitsOf(attempt) {
    if (isObject(attempt) && Array.isArray(attempt.unitIds)) return attempt.unitIds.filter(isText);
    return isObject(attempt) && isText(attempt.unitId) ? [attempt.unitId] : [];
  }

  // 기록의 문제 하나가 속한 단원: 종합 시험은 문제마다 unitId, 그 밖은 기록의 단원
  // 예: (종합 기록, { unitId: "m1-g03", … }) → "m1-g03", ({ unitId: "m1-g02" }, { … }) → "m1-g02"
  function itemUnitOf(attempt, it) {
    return isObject(it) && isText(it.unitId) ? it.unitId : attempt.unitId;
  }

  // 종합 시험 이름: "중1 문법 종합 시험 (1·3·4단원)". 단원은 단원 순서로
  function finalTestLabel(attempt) {
    var list = unitsOf(attempt).map(unit).filter(function (u) { return !!u; });
    list.sort(function (a, b) { return a.order - b.order; });
    var grade = list.length > 0 ? list[0].grade : attempt.grade;
    var head = (Books.isGrade(grade) ? Books.gradeLabel(grade) + " " : "") + "문법 종합 시험";
    return list.length > 0 ? head + " (" + list.map(function (u) { return u.order; }).join("·") + "단원)" : head;
  }

  // 기록 하나의 이름 (결과·기록 화면). 여러 단원을 고른 종합 시험이면 finalTestLabel, 그 밖은 levelLabel
  // 예: 고난이도 시험 → "중1 문법 1. be동사 · 고난이도", 종합 시험(1·3·4단원) → "중1 문법 종합 시험 (1·3·4단원)"
  //     종합 오답 다시 풀기(2단원) → "중1 문법 2. 일반동사 현재형 · 종합"
  function attemptLabel(attempt) {
    if (isObject(attempt) && Array.isArray(attempt.unitIds)) return finalTestLabel(attempt);
    return levelLabel(attempt.unitId, levelOf(attempt));
  }

  // 그 수준의 문제 하나 (id로). 기본 오답 목록에 고난이도 id가 있어도(생기면 안 됨) 기본 문제로 치지 않는다
  function questionIn(u, id, level) {
    if (!u) return null;
    var list = questionsOf(u, level);
    for (var i = 0; i < list.length; i++) if (list[i].id === id) return list[i];
    return null;
  }

  // ===== 출제 (설명서 5장, 08 문서 4장) =====

  function shownAt(unitHistory, id) {
    var h = unitHistory && unitHistory[id];
    return isObject(h) && typeof h.lastShown === "number" ? h.lastShown : null;
  }

  // 유형 하나에서 n개를 고른다 (설명서 5-2)
  // 1) 한 번도 안 나온 문제를 먼저, 그중에서 무작위 2) 모자라면 가장 오래전에 나온 문제부터(lastShown이 작은 순), 같으면 무작위
  // 예: 문제 [a, b, c, d], 기록 { a: 200, b: 100 }, n 3 → c, d(무작위 순서) 다음 b (a보다 오래전에 나옴)
  //     문제 [a, b], 기록 없음, n 5 → a, b (있는 만큼만)
  function pick(pool, n, unitHistory, rng) {
    var fresh = Random.shuffle(pool.filter(function (q) { return shownAt(unitHistory, q.id) === null; }), rng);
    if (fresh.length >= n) return fresh.slice(0, n);
    // 섞은 뒤 정렬: 정렬이 안정 정렬이라 같은 시각끼리는 섞인 순서가 남는다
    var seen = Random.shuffle(pool.filter(function (q) { return shownAt(unitHistory, q.id) !== null; }), rng)
      .sort(function (a, b) { return shownAt(unitHistory, a.id) - shownAt(unitHistory, b.id); });
    return fresh.concat(seen.slice(0, n - fresh.length));
  }

  // 객관식 보기 순서를 섞는다 (설명서 5-3). 섞은 보기와 섞인 뒤의 정답 번호
  // 예: options ["a", "b", "c", "d"], answer 3, 섞은 순서 [3, 0, 1, 2] → { options: ["d", "a", "b", "c"], answer: 0 }
  function shuffleOptions(q, rng) {
    var order = Random.shuffle(q.options.map(function (o, i) { return i; }), rng);
    return {
      options: order.map(function (i) { return q.options[i]; }),
      answer: order.indexOf(q.answer)
    };
  }

  // 시험에 낼 문제 하나. 객관식은 보여 줄 때마다 보기를 새로 섞는다
  function itemOf(q, rng) {
    var item = { question: q };
    if (q.type === "mc") {
      var shown = shuffleOptions(q, rng);
      item.options = shown.options;
      item.answer = shown.answer;
    }
    return item;
  }

  // 객관식 → 주관식 → 영작으로 묶어 묶음 안에서 섞는다
  function grouped(questions, rng) {
    var items = [];
    TYPES.forEach(function (t) {
      Random.shuffle(questions.filter(function (q) { return q.type === t; }), rng)
        .forEach(function (q) { items.push(itemOf(q, rng)); });
    });
    return items;
  }

  // 시험 한 번 (08 문서 1·4장): 유형마다 testPlan 개수만큼 고른다
  // 예: testPlan { mc: 6, short: 2, writing: 2 }, 중1 단원(30·10·10) → 10문제 [객관식 6, 주관식 2, 영작 2]
  //     기록을 이어 가면 한 단원을 5번 볼 때까지 같은 문제가 다시 나오지 않는다
  //     level "advanced"(U6): 고난이도 문제(12·4·4)에서 같은 개수로 고른다 → 2번 볼 때까지 같은 문제가 안 나온다
  //     unitHistory는 그 수준의 출제 기록 (고난이도는 advanced.history)
  function buildTest(u, unitHistory, rng, level) {
    var chosen = [];
    var all = questionsOf(u, level);
    TYPES.forEach(function (t) {
      var pool = all.filter(function (q) { return q.type === t; });
      chosen = chosen.concat(pick(pool, u.testPlan[t], unitHistory, rng));
    });
    return grouped(chosen, rng);
  }

  // 종합 시험 문제 나누기 (08 문서 13장): 단원마다 유형별로 몇 문제를 낼지
  // 단원 순서를 섞은 뒤 20문제를 단원 수로 고르게 나누고(남는 문제는 섞은 순서 앞 단원부터 1개씩 더),
  // 객관식 → 주관식 → 영작 순서로 단원을 돌아가며 자리가 남은 단원에 한 문제씩 놓는다
  // 결과 [{ unit, counts: { mc, short, writing } }] (섞은 순서)
  // 예: 4단원 → 단원마다 5문제 [객관식 3, 주관식 1, 영작 1]
  //     3단원 → 7·7·6문제. 객관식은 4개씩, 주관식·영작은 [2·1] [1·2] [1·1]처럼 나뉜다
  //     10단원 → 단원마다 2문제 (두 단원은 객관식 2, 나머지는 객관식 1 + 주관식이나 영작 1)
  function finalShares(unitList, rng) {
    var order = Random.shuffle(unitList, rng);
    var total = FINAL_TOTAL;
    var shares = order.map(function (u, i) {
      var quota = Math.floor(total / order.length) + (i < total % order.length ? 1 : 0);
      return { unit: u, quota: quota, used: 0, counts: { mc: 0, short: 0, writing: 0 } };
    });
    if (shares.length === 0) return [];
    var p = 0;
    TYPES.forEach(function (t) {
      for (var k = 0; k < FINAL_PLAN[t]; k++) {
        var tries = 0;
        while (shares[p].used >= shares[p].quota && tries < shares.length) {
          p = (p + 1) % shares.length;
          tries++;
        }
        shares[p].counts[t]++;
        shares[p].used++;
        p = (p + 1) % shares.length;
      }
    });
    return shares.map(function (sh) { return { unit: sh.unit, counts: sh.counts }; });
  }

  // 종합 시험 한 번 (08 문서 13장): 고른 단원마다 finalShares 개수만큼 그 단원의 종합 문제에서 고른다 (안 나온 문제 먼저, 5-2)
  // history: 종합 출제 기록 (final.history: { 단원 id: { 문제 id: { lastShown, shownCount } } })
  // 객관식 → 주관식 → 영작으로 묶어 섞고, 문제마다 item.unitId에 그 문제의 단원 id를 둔다
  // 예: 4단원 → 20문제 [객관식 12, 주관식 4, 영작 4], 단원마다 5문제
  function buildFinalTest(unitList, history, rng) {
    var chosen = [];
    var unitOfQuestion = {};
    finalShares(unitList, rng).forEach(function (share) {
      var u = share.unit;
      TYPES.forEach(function (t) {
        var pool = (u.final || []).filter(function (q) { return q.type === t; });
        pick(pool, share.counts[t], isObject(history) ? history[u.id] : null, rng).forEach(function (q) {
          unitOfQuestion[q.id] = u.id;
          chosen.push(q);
        });
      });
    });
    var items = grouped(chosen, rng);
    items.forEach(function (item) { item.unitId = unitOfQuestion[item.question.id]; });
    return items;
  }

  // 오답 다시 풀기 (08 문서 8장): 그 단원 오답 목록에서만, 무작위로 최대 10문제. 문제은행에 없는 id는 건너뛴다
  // 예: 오답 [mc05, sa02, mc09] → 3문제 [객관식 2, 주관식 1]
  //     level "advanced"(U6): 고난이도 오답 목록에서 고난이도 문제만, level "final"(U8): 그 단원의 종합 오답 목록에서 종합 문제만
  function buildRetry(u, wrongIds, rng, level) {
    var seen = {};
    var list = [];
    (wrongIds || []).forEach(function (id) {
      var q = questionIn(u, id, level);
      if (q && !seen[id]) {
        seen[id] = true;
        list.push(q);
      }
    });
    var items = grouped(Random.shuffle(list, rng).slice(0, RETRY_MAX), rng);
    if (isFinal(level)) items.forEach(function (item) { item.unitId = u.id; });
    return items;
  }

  // ===== 채점 (08 문서 5장, 설명서 6장) =====

  // 다듬기 (설명서 6-1): 앞뒤 빈칸을 지우고 여러 칸은 한 칸, 소문자로, 굽은 따옴표는 곧은 따옴표로, 끝의 마침표 하나만 지운다
  // (물음표·느낌표는 남긴다). 마침표를 지운 뒤 끝에 남은 빈칸도 지운다
  // 예: "  She  doesn’t like it. " → "she doesn't like it", "Are you OK?" → "are you ok?", "Wait.." → "wait."
  //     "I am fine ." → "i am fine"
  function norm(s) {
    return String(s).trim().replace(/\s+/g, " ").toLowerCase()
      .replace(/[’‘]/g, "'").replace(/[“”]/g, '"').replace(/\.$/, "").trim();
  }

  // 다듬은 답이 정답 목록 가운데 하나와 같은지
  // 예: matches("Does not like.", ["doesn't like", "does not like"]) → true
  function matches(given, answers) {
    var g = norm(given);
    return answers.some(function (a) { return norm(a) === g; });
  }

  // 문제 하나를 채점한다. given: 객관식은 고른 보기 번호(섞은 뒤), 주관식·영작은 쓴 글
  // 결과 { correct: true | false | null(채점 보류), ai: null | "pending" } (영작 "pending"은 화면이 AI에게 물어 aiOutcome으로 바꾼다)
  // 예: 객관식 정답 2(섞은 뒤), given 2 → { correct: true, ai: null }, given 0 → { correct: false, ai: null }
  //     주관식 answers ["doesn't like", "does not like"], given "does not like" → { correct: true, ai: null }
  //     주관식 answers ["goes"], given "gos" → { correct: false, ai: null } (철자가 틀리면 오답, AI 안 씀)
  //     영작 modelAnswers ["She drinks milk every morning."], given "she drinks milk every morning" → { correct: true, ai: null }
  //     영작 given "She drinks milk each morning." → { correct: null, ai: "pending" } (모범답안과 달라서 채점 보류)
  function grade(item, given) {
    var q = item.question;
    if (q.type === "mc") return { correct: given === item.answer, ai: null };
    if (q.type === "short") return { correct: matches(given, q.answers), ai: null };
    if (matches(given, q.modelAnswers)) return { correct: true, ai: null };
    return { correct: null, ai: "pending" };
  }

  // 영작 AI 채점 결과(AiCheck.gradeWriting) → 채점 결과 (U5, 09 문서 2장)
  // 결과 { correct, ai: "accepted"(AI 인정) | "rejected"(AI 오답) | "pending"(채점 보류), feedback(AI 한 줄 의견, 없으면 "") }
  // 예: { result: "correct", feedback: "뜻과 시제가 맞아요." } → { correct: true, ai: "accepted", feedback: "뜻과 시제가 맞아요." }
  //     { result: "wrong", feedback: "어제 일이라 went로 써야 해요." } → { correct: false, ai: "rejected", feedback: "어제 일이라…" }
  //     { result: "unavailable" } 또는 { result: "off" } → { correct: null, ai: "pending", feedback: "" }
  function aiOutcome(res) {
    var feedback = res && typeof res.feedback === "string" ? res.feedback : "";
    if (res && res.result === "correct") return { correct: true, ai: "accepted", feedback: feedback };
    if (res && res.result === "wrong") return { correct: false, ai: "rejected", feedback: feedback };
    return { correct: null, ai: "pending", feedback: "" };
  }

  // 쓴 답에 한글이 있는지 (주관식·영작 답은 모두 영어라서, 한/영 키를 안 바꾼 것으로 보고 채점하지 않는다)
  // 예: "ㅎㅐ" → true, "goes" → false
  function hasHangul(text) {
    return /[\u3131-\u318e\uac00-\ud7a3]/.test(String(text));
  }

  // 화면에 보일 정답: 객관식은 정답 보기, 주관식은 정답 모두("doesn't like / does not like"), 영작은 대표 모범답안(첫 번째)
  function answerText(q) {
    if (q.type === "mc") return q.options[q.answer];
    if (q.type === "short") return q.answers.join(" / ");
    return q.modelAnswers[0];
  }

  // 점수 (08 문서 5장): 맞은 개수 × (100 ÷ 문제 수), 반올림. 10문제면 맞은 개수 × 10
  // 채점 보류는 판정 전까지 맞은 개수에 넣지 않는다 (0점). 통과: 80점 이상 (level "advanced"는 90점 이상 U6, "final"도 90점 이상 U8)
  // 예: [맞음 ×8, 보류, 틀림] → { total: 10, correct: 8, wrong: 1, pending: 1, score: 80, passed: true }
  //     [맞음 ×7, 보류 ×2, 틀림] → score 70, passed false (보류를 맞음으로 판정하면 다시 계산해 80, 통과)
  //     [맞음 ×8, 틀림 ×2], "advanced" → score 80, passed false (고난이도는 9개 이상)
  //     [맞음 ×18, 틀림 ×2], "final" → score 90, passed true / [맞음 ×17, 틀림 ×3], "final" → score 85, passed false
  function summarize(results, level) {
    var count = { total: results.length, correct: 0, wrong: 0, pending: 0 };
    results.forEach(function (r) {
      if (r.correct === true) count.correct++;
      else if (r.correct === false) count.wrong++;
      else count.pending++;
    });
    count.score = count.total > 0 ? Math.round(count.correct * 100 / count.total) : 0;
    count.passed = count.total > 0 && count.score >= passScoreOf(level);
    return count;
  }

  // ===== 저장 (08 문서 7장: AppData.grammar[학생] = { history, scores, wrong,
  //   advanced: { history, scores, wrong }(U6), final: { history, scores, wrong }(U8) }) =====
  // 종합(final): history·wrong은 문제의 단원별, scores는 그 시험에 들어간 단원마다 같은 점수를 하나씩 넣는다 (👑 계산)

  // 학생의 문법 자료. 없거나 모양이 틀린 칸은 빈 칸으로 만든다 (자료를 바꿀 때 쓴다)
  // 돌려주는 것은 기본 칸 (고난이도 칸은 bucket(s, "advanced"), 종합 칸은 bucket(s, "final"))
  function state(data, studentId) {
    if (!isObject(data.grammar)) data.grammar = {};
    if (!isObject(data.grammar[studentId])) data.grammar[studentId] = {};
    var s = data.grammar[studentId];
    ["history", "scores", "wrong"].forEach(function (k) { if (!isObject(s[k])) s[k] = {}; });
    ["advanced", "final"].forEach(function (level) {
      if (!isObject(s[level])) s[level] = {};
      ["history", "scores", "wrong"].forEach(function (k) { if (!isObject(s[level][k])) s[level][k] = {}; });
    });
    return s;
  }

  // state로 만든 학생 자료에서 그 수준의 칸. 예: bucket(s, "advanced") → s.advanced, bucket(s, "final") → s.final, bucket(s) → s
  function bucket(s, level) {
    return isAdvanced(level) ? s.advanced : isFinal(level) ? s.final : s;
  }

  // 읽기만 할 때: 학생의 문법 자료 (자료를 바꾸지 않는다). level "advanced"면 고난이도 칸, "final"이면 종합 칸
  function peek(data, studentId, level) {
    var s = data && isObject(data.grammar) && isObject(data.grammar[studentId]) ? data.grammar[studentId] : {};
    var name = levelName(level);
    if (name !== "basic") s = isObject(s[name]) ? s[name] : {};
    return {
      history: isObject(s.history) ? s.history : {},
      scores: isObject(s.scores) ? s.scores : {},
      wrong: isObject(s.wrong) ? s.wrong : {}
    };
  }

  // 단원의 오답 목록 (문제 id). 예: { "m1-g02": ["m1-g02-mc05"] } → ["m1-g02-mc05"]
  // level "advanced"면 고난이도 오답 목록
  function wrongOf(data, studentId, unitId, level) {
    var list = peek(data, studentId, level).wrong[unitId];
    return Array.isArray(list) ? list.filter(isText) : [];
  }

  // 오답 목록 가운데 지금 문제은행에 있는 문제 수 (오답 다시 풀기에 낼 수 있는 수)
  function wrongCount(data, studentId, unitId, level) {
    var u = unit(unitId);
    var seen = {};
    return wrongOf(data, studentId, unitId, level).filter(function (id) {
      if (seen[id] || !questionIn(u, id, level)) return false;
      seen[id] = true;
      return true;
    }).length;
  }

  // 단원 줄에 보일 것 (08 문서 6장): 최근 점수, 최고 점수, 통과(⭐), 시험을 본 적 있는지
  // 예: 점수 [60, 90, 70] → { last: 70, best: 90, passed: true, tested: true }, 점수 없음 → { last: null, best: null, passed: false, tested: false }
  //     level "advanced"(U6): 고난이도 점수로, 90점 이상이면 passed(🏆). 예: [80, 85] → passed false
  //     level "final"(U8): 이 단원이 들어간 종합 시험 점수로, 90점 이상이면 passed(👑)
  function unitStats(data, studentId, unitId, level) {
    var list = peek(data, studentId, level).scores[unitId];
    var scores = (Array.isArray(list) ? list : []).filter(function (s) { return isObject(s) && typeof s.score === "number"; });
    if (scores.length === 0) return { last: null, best: null, passed: false, tested: false };
    var best = Math.max.apply(null, scores.map(function (s) { return s.score; }));
    return { last: scores[scores.length - 1].score, best: best, passed: best >= passScoreOf(level), tested: true };
  }

  // 고난이도가 열렸는지 (2026-12-19 사용자 결정): 고난이도 문제가 있고 기본 시험을 통과(⭐)했으면 열린다
  // 오답노트에 틀린 문제가 남아 있어도 열린다. 예: 기본 점수 [70] → false, [70, 80] → true
  function advancedOpen(data, studentId, unitId) {
    return hasAdvanced(unit(unitId)) && unitStats(data, studentId, unitId).passed;
  }

  // 학년 요약: 통과한 단원 수, 전체 단원 수, 고난이도를 통과(🏆)한 단원 수, 종합 시험을 통과(👑)한 단원 수
  // 예: 중1 10단원 중 3단원 통과, 그 가운데 1단원 고난이도 통과 → { passed: 3, total: 10, advanced: 1, final: 0 }
  function gradeStats(data, studentId, grade) {
    var list = units(grade);
    return {
      passed: list.filter(function (u) { return unitStats(data, studentId, u.id).passed; }).length,
      total: list.length,
      advanced: list.filter(function (u) { return unitStats(data, studentId, u.id, "advanced").passed; }).length,
      final: list.filter(function (u) { return unitStats(data, studentId, u.id, "final").passed; }).length
    };
  }

  // ===== 종합 시험 단원 고르기 (U8, 08 문서 13장) =====

  // 종합 시험에 고를 수 있는 단원인지: 종합 문제가 있고 고난이도를 통과(🏆)했으면
  // 예: 고난이도 점수 [90] → true, [80] → false, 고난이도 기록 없음 → false
  function finalSelectable(data, studentId, unitId) {
    return hasFinal(unit(unitId)) && unitStats(data, studentId, unitId, "advanced").passed;
  }

  // 그 학년에서 종합 시험에 고를 수 있는 단원 목록 (단원 순서)
  function finalUnits(data, studentId, grade) {
    return units(grade).filter(function (u) { return finalSelectable(data, studentId, u.id); });
  }

  // 종합 시험이 열린 학년인지: 고를 수 있는 단원(🏆)이 3개 이상
  // 그래서 [전체](🏆 단원 모두)도 늘 3단원 이상이다
  function finalOpen(data, studentId, grade) {
    return finalUnits(data, studentId, grade).length >= FINAL_MIN_UNITS;
  }

  // 종합 시험을 볼 수 있게 고른 것인지: 모두 고를 수 있는 단원(🏆)이고, 겹치지 않고, 한 학년이고, 3단원 이상
  // 예: 🏆 단원 [1, 2, 3] 고름 → true, [1, 2] → false, [1, 2, 5(🏆 없음)] → false, [1, 1, 2] → false
  function finalReady(data, studentId, unitIds) {
    if (!Array.isArray(unitIds) || unitIds.length < FINAL_MIN_UNITS) return false;
    var seen = {};
    var grade = null;
    return unitIds.every(function (id) {
      var u = isText(id) && !seen[id] ? unit(id) : null;
      if (!u || !finalSelectable(data, studentId, id)) return false;
      if (grade === null) grade = u.grade;
      seen[id] = true;
      return u.grade === grade;
    });
  }

  // 시험 한 번의 기록 (05 문서 2장 Attempt, kind "grammar")
  // opts = { studentId, unit, retry, level("advanced"면 고난이도 U6, "final"이면 종합 U8), startedAt, endedAt,
  //          units(종합 시험: 고른 단원 목록, 이때 unit은 없어도 된다),
  //          results: [{ item, given(쓴 글 / 고른 보기 번호), correct, ai, feedback }] }
  // 고난이도 기록에만 level: "advanced"를 넣는다 (기본 기록 모양은 U4·U5 그대로)
  // 종합 기록(U8)은 level: "final", 문제마다 unitId(그 문제의 단원). 종합 시험은 unitId: null, unitIds(고른 단원, 단원 순서), grade
  //   종합 오답 다시 풀기는 단원 하나라서 unitId만 (고난이도와 같다)
  // 문제별 결과 items: { questionId, type, given(객관식은 고른 보기 글), correct(true·false·null=채점 보류),
  //   ai(null 바로 채점 · "accepted" AI 인정 · "rejected" AI 오답 · "pending" 채점 보류), feedback(AI 한 줄 의견, 있을 때만) }
  // result: 시험은 "pass"·"fail", 오답 다시 풀기는 "done" (점수·⭐에 넣지 않는다)
  function toAttempt(opts) {
    var level = levelName(opts.level);
    var finalTest = level === "final" && !opts.retry && Array.isArray(opts.units);
    var items = opts.results.map(function (r) {
      var q = r.item.question;
      var item = {
        questionId: q.id,
        type: q.type,
        given: q.type === "mc" ? String(r.item.options[r.given]) : String(r.given).trim(),
        correct: r.correct,
        ai: r.ai || null
      };
      if (r.feedback) item.feedback = String(r.feedback);
      if (level === "final") item.unitId = r.item.unitId || (opts.unit ? opts.unit.id : null);
      return item;
    });
    var sum = summarize(items, level);
    var chosen = finalTest ? opts.units.slice().sort(function (a, b) { return a.order - b.order; }) : null;
    var attempt = {
      id: AppStorage.newId(),
      studentId: opts.studentId,
      kind: "grammar",
      unitId: finalTest ? null : opts.unit.id,
      grade: finalTest ? (chosen.length > 0 ? chosen[0].grade : null) : opts.unit.grade,
      retry: !!opts.retry,
      startedAt: opts.startedAt,
      endedAt: opts.endedAt,
      total: sum.total,
      correct: sum.correct,
      pending: sum.pending,
      score: sum.score,
      result: opts.retry ? "done" : (sum.passed ? "pass" : "fail"),
      items: items
    };
    if (level !== "basic") attempt.level = level;
    if (finalTest) attempt.unitIds = chosen.map(function (u) { return u.id; });
    return attempt;
  }

  function addWrong(s, unitId, id) {
    if (!Array.isArray(s.wrong[unitId])) s.wrong[unitId] = [];
    if (s.wrong[unitId].indexOf(id) < 0) s.wrong[unitId].push(id);
  }

  function removeWrong(s, unitId, id) {
    if (!Array.isArray(s.wrong[unitId])) return;
    s.wrong[unitId] = s.wrong[unitId].filter(function (x) { return x !== id; });
    if (s.wrong[unitId].length === 0) delete s.wrong[unitId];
  }

  // 시험이 끝나 결과 화면이 나올 때 저장할 것을 자료에 넣는다 (설명서 5-4·6-5·7장)
  // - 기록(attempts)에 더한다
  // - 시험: 낸 문제마다 lastShown = 지금, shownCount + 1 / 점수 목록에 { at, score, attemptId } / 틀린 문제는 오답 목록에 더한다
  // - 오답 다시 풀기: 출제 기록과 점수는 그대로, 맞힌 문제는 오답 목록에서 지운다 (틀린 문제는 그대로 남는다)
  // - 채점 보류는 오답 목록에 넣지도 지우지도 않는다 (판정할 때 정한다)
  // 예: 시험에서 mc05 틀림 → wrong["m1-g02"]에 "m1-g02-mc05", 오답 다시 풀기에서 mc05 맞힘 → 목록에서 지움
  //     고난이도 기록(level "advanced")은 고난이도 칸(advanced.history·scores·wrong)에 넣는다
  //     종합 기록(level "final", U8)은 종합 칸에: 출제 기록·오답은 문제의 단원별로, 점수는 고른 단원마다 같은 점수를 하나씩
  //     예: 1·3·4단원 종합 시험 90점 → final.scores의 m1-g01·m1-g03·m1-g04에 각각 90 (세 단원 모두 👑)
  function record(data, attempt, nowMs) {
    var s = bucket(state(data, attempt.studentId), levelOf(attempt));
    data.attempts.push(attempt);
    if (!attempt.retry) {
      attempt.items.forEach(function (it) {
        var unitId = itemUnitOf(attempt, it);
        if (!isText(unitId)) return;
        if (!isObject(s.history[unitId])) s.history[unitId] = {};
        var h = s.history[unitId];
        var old = isObject(h[it.questionId]) ? h[it.questionId] : {};
        h[it.questionId] = { lastShown: nowMs, shownCount: (typeof old.shownCount === "number" ? old.shownCount : 0) + 1 };
      });
      unitsOf(attempt).forEach(function (unitId) {
        if (!Array.isArray(s.scores[unitId])) s.scores[unitId] = [];
        s.scores[unitId].push({ at: attempt.endedAt, score: attempt.score, attemptId: attempt.id });
      });
    }
    attempt.items.forEach(function (it) {
      var unitId = itemUnitOf(attempt, it);
      if (!isText(unitId)) return;
      if (it.correct === false) addWrong(s, unitId, it.questionId);
      else if (it.correct === true && attempt.retry) removeWrong(s, unitId, it.questionId);
    });
  }

  // 기록 하나 (id로). 없으면 null
  function findAttempt(data, attemptId) {
    for (var i = 0; i < data.attempts.length; i++) {
      var a = data.attempts[i];
      if (isObject(a) && a.kind === "grammar" && a.id === attemptId) return a;
    }
    return null;
  }

  // 채점 보류인 문제 수. 예: items [맞음, 보류, 틀림] → 1
  function pendingCount(attempt) {
    return (attempt && Array.isArray(attempt.items) ? attempt.items : [])
      .filter(function (it) { return isObject(it) && it.correct === null; }).length;
  }

  // 채점 보류 판정 (09 문서 2장 5): 부모님이 [맞음] / [틀림]을 누르면 그 문제의 결과를 정하고
  // 그 시험의 맞은 개수·점수·통과와 점수 목록, 오답 목록을 다시 계산한다
  // verdict: "correct" | "wrong". 보류가 아니거나(이미 판정함) 기록이 없으면 false
  // - 맞음: 오답 다시 풀기였으면 오답 목록에서 지운다 / 틀림: 오답 목록에 더한다
  // 예: 맞음 7·보류 1·틀림 2(70점) → 보류를 맞음으로 → 맞음 8, 80점, "pass", 점수 목록의 그 시험도 80
  //     고난이도 기록은 90점 기준으로 다시 계산하고 고난이도 칸의 점수·오답 목록을 고친다
  //     종합 기록(U8)도 90점 기준. 고른 단원마다 넣은 점수를 모두 고치고, 오답은 그 문제의 단원 목록에 넣는다
  function judge(data, attemptId, index, verdict, nowIso) {
    var attempt = findAttempt(data, attemptId);
    var it = attempt && Array.isArray(attempt.items) ? attempt.items[index] : null;
    if (!isObject(it) || it.correct !== null || (verdict !== "correct" && verdict !== "wrong")) return false;
    it.correct = verdict === "correct";
    it.judged = verdict;
    it.judgedAt = nowIso;
    var level = levelOf(attempt);
    var sum = summarize(attempt.items, level);
    attempt.correct = sum.correct;
    attempt.pending = sum.pending;
    attempt.score = sum.score;
    if (!attempt.retry) attempt.result = sum.passed ? "pass" : "fail";
    var s = bucket(state(data, attempt.studentId), level);
    if (!attempt.retry) {
      unitsOf(attempt).forEach(function (unitId) {
        var list = s.scores[unitId];
        if (!Array.isArray(list)) return;
        list.forEach(function (entry) {
          if (isObject(entry) && entry.attemptId === attempt.id) entry.score = sum.score;
        });
      });
    }
    var itemUnit = itemUnitOf(attempt, it);
    if (isText(itemUnit)) {
      if (it.correct) {
        if (attempt.retry) removeWrong(s, itemUnit, it.questionId);
      } else {
        addWrong(s, itemUnit, it.questionId);
      }
    }
    return true;
  }

  // 출제 기록 초기화 (설명서 5-5, 설정 화면): unitId가 있으면 그 단원만, 없으면(null) 모든 단원
  // 기본·고난이도(U6)·종합(U8) 출제 기록을 함께 지운다. 점수·오답 목록·시험 기록은 그대로 둔다
  function resetHistory(data, studentId, unitId) {
    var s = state(data, studentId);
    [s, s.advanced, s.final].forEach(function (b) {
      if (unitId) delete b.history[unitId];
      else b.history = {};
    });
  }

  // 출제 기록이 있는 문제 수 (기본 + 고난이도 + 종합). 예: 한 번 본 단원(10문제) → 10, 고난이도도 한 번 → 20
  //     종합 시험에서 그 단원 문제 5개가 나왔으면 → 25
  function shownCount(data, studentId, unitId) {
    return ["basic", "advanced", "final"].reduce(function (total, level) {
      var h = peek(data, studentId, level).history;
      var ids = unitId ? [unitId] : Object.keys(h);
      return total + ids.reduce(function (sum, id) { return sum + (isObject(h[id]) ? Object.keys(h[id]).length : 0); }, 0);
    }, 0);
  }

  // ===== 글 나누기 (설명서 3장) =====

  // 지시문을 줄로 나눈다: 첫 줄은 지시, 둘째 줄부터는 제시문
  // 예: "의문문으로 바꾸세요.\nThey are busy." → { lead: "의문문으로 바꾸세요.", extra: ["They are busy."] }
  function instructionParts(text) {
    var lines = String(text || "").split("\n");
    return { lead: lines[0], extra: lines.slice(1).filter(function (l) { return l.trim() !== ""; }) };
  }

  // 빈칸(___)으로 나눈다. 조각 사이마다 빈칸이 하나씩 들어간다
  // 예: "My mom ___ to work at 8. (go)" → ["My mom ", " to work at 8. (go)"], "빈칸 없음" → ["빈칸 없음"]
  function blankParts(text) {
    return String(text || "").split(/_{3,}/);
  }

  var api = {
    PASS_SCORE: PASS_SCORE,
    ADVANCED_PASS_SCORE: ADVANCED_PASS_SCORE,
    FINAL_PASS_SCORE: FINAL_PASS_SCORE,
    FINAL_PLAN: FINAL_PLAN,
    FINAL_TOTAL: FINAL_TOTAL,
    FINAL_MIN_UNITS: FINAL_MIN_UNITS,
    RETRY_MAX: RETRY_MAX,
    TYPES: TYPES,
    TYPE_LABEL: TYPE_LABEL,
    source: null, // 테스트에서 문제은행을 바꿔 끼운다 (없으면 window.GRAMMAR_BANK)
    usable: usable,
    conceptOf: conceptOf,
    markParts: markParts,
    allUnits: allUnits,
    units: units,
    unit: unit,
    hasGrade: hasGrade,
    unitTitle: unitTitle,
    unitLabel: unitLabel,
    questionOf: questionOf,
    questionIn: questionIn,
    isAdvanced: isAdvanced,
    isFinal: isFinal,
    levelName: levelName,
    levelOf: levelOf,
    passScoreOf: passScoreOf,
    hasAdvanced: hasAdvanced,
    levelLabel: levelLabel,
    hasFinal: hasFinal,
    unitsOf: unitsOf,
    itemUnitOf: itemUnitOf,
    attemptLabel: attemptLabel,
    advancedOpen: advancedOpen,
    finalSelectable: finalSelectable,
    finalUnits: finalUnits,
    finalOpen: finalOpen,
    finalReady: finalReady,
    pick: pick,
    shuffleOptions: shuffleOptions,
    buildTest: buildTest,
    buildRetry: buildRetry,
    finalShares: finalShares,
    buildFinalTest: buildFinalTest,
    norm: norm,
    matches: matches,
    grade: grade,
    aiOutcome: aiOutcome,
    hasHangul: hasHangul,
    answerText: answerText,
    summarize: summarize,
    state: state,
    peek: peek,
    wrongOf: wrongOf,
    wrongCount: wrongCount,
    unitStats: unitStats,
    gradeStats: gradeStats,
    toAttempt: toAttempt,
    record: record,
    findAttempt: findAttempt,
    pendingCount: pendingCount,
    judge: judge,
    resetHistory: resetHistory,
    shownCount: shownCount,
    instructionParts: instructionParts,
    blankParts: blankParts
  };
  return api;
})();
