// grammar.js — 문법 시험 로직 (U4, docs/08_MODE_GRAMMAR.md, grammar/README.md 5·6·7장)
// 화면과 따로 둔다: 문제은행 읽기, 출제(안 나온 문제 먼저 → 가장 오래전에 나온 문제), 보기 섞기, 채점, 점수·통과,
// 저장할 것 계산(AppData.grammar[학생] = { history, scores, wrong }, 시도 기록 attempts의 kind "grammar"), 채점 보류 판정
// 문제은행은 js/grammar-data.js의 window.GRAMMAR_BANK (tools/build_grammar_data.py로 grammar/*.json을 묶은 것)
// 문제 내용(문제·정답·해설)은 읽기만 하고 고치지 않는다
// 영작(U4): 모범답안과 같으면 정답, 다르면 "채점 보류" → 부모님이 [맞음] [틀림]으로 판정 (AI 채점은 U5)

var Grammar = (function () {
  var PASS_SCORE = 80; // 통과 점수 (10문제 중 8개). 사용자가 정한 값은 아니고 기본값 (08 문서 5장)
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

  var cache = { bank: undefined, units: [] };

  // 문제은행의 모든 단원 (학년 순서 → 단원 순서). 같은 문제은행이면 한 번만 만든다
  // unit = { id, grade(학년 id), order, title, topics, testPlan, concept: { summary, points, examples }, questions }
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
          var concept = isObject(file.concept) ? file.concept : {};
          out.push({
            id: entry.id,
            grade: grade,
            order: typeof entry.order === "number" ? entry.order : out.length + 1,
            title: String(entry.title || file.title || ""),
            topics: (Array.isArray(entry.topics) ? entry.topics : Array.isArray(file.topics) ? file.topics : []).filter(isText),
            testPlan: plan,
            concept: {
              summary: typeof concept.summary === "string" ? concept.summary : "",
              points: (Array.isArray(concept.points) ? concept.points : []).filter(isText),
              examples: (Array.isArray(concept.examples) ? concept.examples : []).filter(function (e) { return isObject(e) && isText(e.en); })
            },
            questions: file.questions.filter(usable)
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

  // 단원의 문제 하나 (id로). 없으면 null
  function questionOf(u, id) {
    if (!u) return null;
    for (var i = 0; i < u.questions.length; i++) if (u.questions[i].id === id) return u.questions[i];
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
  function buildTest(u, unitHistory, rng) {
    var chosen = [];
    TYPES.forEach(function (t) {
      var pool = u.questions.filter(function (q) { return q.type === t; });
      chosen = chosen.concat(pick(pool, u.testPlan[t], unitHistory, rng));
    });
    return grouped(chosen, rng);
  }

  // 오답 다시 풀기 (08 문서 8장): 그 단원 오답 목록에서만, 무작위로 최대 10문제. 문제은행에 없는 id는 건너뛴다
  // 예: 오답 [mc05, sa02, mc09] → 3문제 [객관식 2, 주관식 1]
  function buildRetry(u, wrongIds, rng) {
    var seen = {};
    var list = [];
    (wrongIds || []).forEach(function (id) {
      var q = questionOf(u, id);
      if (q && !seen[id]) {
        seen[id] = true;
        list.push(q);
      }
    });
    return grouped(Random.shuffle(list, rng).slice(0, RETRY_MAX), rng);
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
  // 채점 보류는 판정 전까지 맞은 개수에 넣지 않는다 (0점). 통과: 80점 이상
  // 예: [맞음 ×8, 보류, 틀림] → { total: 10, correct: 8, wrong: 1, pending: 1, score: 80, passed: true }
  //     [맞음 ×7, 보류 ×2, 틀림] → score 70, passed false (보류를 맞음으로 판정하면 다시 계산해 80, 통과)
  function summarize(results) {
    var count = { total: results.length, correct: 0, wrong: 0, pending: 0 };
    results.forEach(function (r) {
      if (r.correct === true) count.correct++;
      else if (r.correct === false) count.wrong++;
      else count.pending++;
    });
    count.score = count.total > 0 ? Math.round(count.correct * 100 / count.total) : 0;
    count.passed = count.total > 0 && count.score >= PASS_SCORE;
    return count;
  }

  // ===== 저장 (08 문서 7장: AppData.grammar[학생] = { history, scores, wrong }) =====

  // 학생의 문법 자료. 없거나 모양이 틀린 칸은 빈 칸으로 만든다 (자료를 바꿀 때 쓴다)
  function state(data, studentId) {
    if (!isObject(data.grammar)) data.grammar = {};
    if (!isObject(data.grammar[studentId])) data.grammar[studentId] = {};
    var s = data.grammar[studentId];
    ["history", "scores", "wrong"].forEach(function (k) { if (!isObject(s[k])) s[k] = {}; });
    return s;
  }

  // 읽기만 할 때: 학생의 문법 자료 (자료를 바꾸지 않는다)
  function peek(data, studentId) {
    var s = data && isObject(data.grammar) && isObject(data.grammar[studentId]) ? data.grammar[studentId] : {};
    return {
      history: isObject(s.history) ? s.history : {},
      scores: isObject(s.scores) ? s.scores : {},
      wrong: isObject(s.wrong) ? s.wrong : {}
    };
  }

  // 단원의 오답 목록 (문제 id). 예: { "m1-g02": ["m1-g02-mc05"] } → ["m1-g02-mc05"]
  function wrongOf(data, studentId, unitId) {
    var list = peek(data, studentId).wrong[unitId];
    return Array.isArray(list) ? list.filter(isText) : [];
  }

  // 오답 목록 가운데 지금 문제은행에 있는 문제 수 (오답 다시 풀기에 낼 수 있는 수)
  function wrongCount(data, studentId, unitId) {
    var u = unit(unitId);
    var seen = {};
    return wrongOf(data, studentId, unitId).filter(function (id) {
      if (seen[id] || !questionOf(u, id)) return false;
      seen[id] = true;
      return true;
    }).length;
  }

  // 단원 줄에 보일 것 (08 문서 6장): 최근 점수, 최고 점수, 통과(⭐), 시험을 본 적 있는지
  // 예: 점수 [60, 90, 70] → { last: 70, best: 90, passed: true, tested: true }, 점수 없음 → { last: null, best: null, passed: false, tested: false }
  function unitStats(data, studentId, unitId) {
    var list = peek(data, studentId).scores[unitId];
    var scores = (Array.isArray(list) ? list : []).filter(function (s) { return isObject(s) && typeof s.score === "number"; });
    if (scores.length === 0) return { last: null, best: null, passed: false, tested: false };
    var best = Math.max.apply(null, scores.map(function (s) { return s.score; }));
    return { last: scores[scores.length - 1].score, best: best, passed: best >= PASS_SCORE, tested: true };
  }

  // 학년 요약: 통과한 단원 수와 전체 단원 수. 예: 중1 10단원 중 3단원 통과 → { passed: 3, total: 10 }
  function gradeStats(data, studentId, grade) {
    var list = units(grade);
    return {
      passed: list.filter(function (u) { return unitStats(data, studentId, u.id).passed; }).length,
      total: list.length
    };
  }

  // 시험 한 번의 기록 (05 문서 2장 Attempt, kind "grammar")
  // opts = { studentId, unit, retry, startedAt, endedAt, results: [{ item, given(쓴 글 / 고른 보기 번호), correct, ai, feedback }] }
  // 문제별 결과 items: { questionId, type, given(객관식은 고른 보기 글), correct(true·false·null=채점 보류),
  //   ai(null 바로 채점 · "accepted" AI 인정 · "rejected" AI 오답 · "pending" 채점 보류), feedback(AI 한 줄 의견, 있을 때만) }
  // result: 시험은 "pass"·"fail", 오답 다시 풀기는 "done" (점수·⭐에 넣지 않는다)
  function toAttempt(opts) {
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
      return item;
    });
    var sum = summarize(items);
    return {
      id: AppStorage.newId(),
      studentId: opts.studentId,
      kind: "grammar",
      unitId: opts.unit.id,
      grade: opts.unit.grade,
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
  function record(data, attempt, nowMs) {
    var s = state(data, attempt.studentId);
    var unitId = attempt.unitId;
    data.attempts.push(attempt);
    if (!attempt.retry) {
      if (!isObject(s.history[unitId])) s.history[unitId] = {};
      var h = s.history[unitId];
      attempt.items.forEach(function (it) {
        var old = isObject(h[it.questionId]) ? h[it.questionId] : {};
        h[it.questionId] = { lastShown: nowMs, shownCount: (typeof old.shownCount === "number" ? old.shownCount : 0) + 1 };
      });
      if (!Array.isArray(s.scores[unitId])) s.scores[unitId] = [];
      s.scores[unitId].push({ at: attempt.endedAt, score: attempt.score, attemptId: attempt.id });
    }
    attempt.items.forEach(function (it) {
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
  function judge(data, attemptId, index, verdict, nowIso) {
    var attempt = findAttempt(data, attemptId);
    var it = attempt && Array.isArray(attempt.items) ? attempt.items[index] : null;
    if (!isObject(it) || it.correct !== null || (verdict !== "correct" && verdict !== "wrong")) return false;
    it.correct = verdict === "correct";
    it.judged = verdict;
    it.judgedAt = nowIso;
    var sum = summarize(attempt.items);
    attempt.correct = sum.correct;
    attempt.pending = sum.pending;
    attempt.score = sum.score;
    if (!attempt.retry) attempt.result = sum.passed ? "pass" : "fail";
    var s = state(data, attempt.studentId);
    var list = s.scores[attempt.unitId];
    if (!attempt.retry && Array.isArray(list)) {
      list.forEach(function (entry) {
        if (isObject(entry) && entry.attemptId === attempt.id) entry.score = sum.score;
      });
    }
    if (it.correct) {
      if (attempt.retry) removeWrong(s, attempt.unitId, it.questionId);
    } else {
      addWrong(s, attempt.unitId, it.questionId);
    }
    return true;
  }

  // 출제 기록 초기화 (설명서 5-5, 설정 화면): unitId가 있으면 그 단원만, 없으면(null) 모든 단원
  // 점수·오답 목록·시험 기록은 그대로 둔다
  function resetHistory(data, studentId, unitId) {
    var s = state(data, studentId);
    if (unitId) delete s.history[unitId];
    else s.history = {};
  }

  // 출제 기록이 있는 문제 수. 예: 한 번 본 단원(10문제) → 10
  function shownCount(data, studentId, unitId) {
    var h = peek(data, studentId).history;
    var ids = unitId ? [unitId] : Object.keys(h);
    return ids.reduce(function (sum, id) { return sum + (isObject(h[id]) ? Object.keys(h[id]).length : 0); }, 0);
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
    RETRY_MAX: RETRY_MAX,
    TYPES: TYPES,
    TYPE_LABEL: TYPE_LABEL,
    source: null, // 테스트에서 문제은행을 바꿔 끼운다 (없으면 window.GRAMMAR_BANK)
    usable: usable,
    allUnits: allUnits,
    units: units,
    unit: unit,
    hasGrade: hasGrade,
    unitTitle: unitTitle,
    unitLabel: unitLabel,
    questionOf: questionOf,
    pick: pick,
    shuffleOptions: shuffleOptions,
    buildTest: buildTest,
    buildRetry: buildRetry,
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
