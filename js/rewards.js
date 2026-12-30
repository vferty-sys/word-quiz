// 진행도·선물 뽑기 (U17, 2026-12-22 부모님 결정, 05 문서 "진행도·선물 뽑기")
// 통과하면 진행도 칸을 채운다 (2026-12-22 부모님 수정: 처음 보는 시험만 칸, 이미 클리어한 것은 1칸·7일 쉼)
//   단어장(1~40과): 5지선다 처음 통과 1칸, 어려운 모드 처음 통과 1칸(하나도 안 틀리면 2칸)
//   문법 단원: 기본 시험 처음 통과 1칸, 고난이도 처음 통과 1칸(100점이면 2칸)
//   이미 클리어한 단어장·단원(어려운 모드·고난이도 통과): 마지막 시험을 다시 통과하면 1칸. 그 단어장·단원에서
//     마지막으로 칸을 받은 지 7일이 안 됐으면 0칸 (쉬는 중이라는 안내는 하지 않는다). 5지선다·기본 시험만 다시 통과하면 0칸
//   오답 시험 클리어(어려운 모드 통과) 2칸, 전체 랜덤 시험 클리어 3칸, 시험마다 하루 한 번 (5지선다는 0칸)
//   문법 종합 시험 통과 2칸, 문법 오답 다시 풀기를 다 맞히면 1칸 (그때마다)
//   과학 레슨 시험(SC5, 2026-12-23 부모님 결정): 처음 통과(5문제 다 맞힘) 1칸, ⭐ 레슨을 다시 통과하면 1칸(7일 쉼),
//     과학 오답 다시 풀기를 다 맞히면 1칸 (그때마다). 고난이도가 없는 문법 단원과 같은 규칙
//   과학 종합 시험(SC7) 통과 2칸, 종합 오답 다시 풀기를 다 맞히면 1칸 (그때마다, 문법 종합 시험과 같다)
//   지난 통과는 기록(data.attempts)에서 찾고, 칸을 준 기록에는 reward(준 칸 수)를 남긴다 (별 초기화를 해도 기록은 남는다)
// 목표 칸(처음 20칸, 부모님이 [설정]에서 바꿈)이 차면 선물 상자가 하나 생긴다. 넘친 칸은 다음 상자로 이어지고, 상자는 쌓인다
// 상자를 열면 캡슐 뽑기 기계로 부모님이 [설정]에서 적은 선물 4~8칸 가운데 하나가 같은 확률로 나온다
// 나온 선물은 "받은 선물" 목록에 남고, 부모님이 [설정]에서 [줬어요]를 누른다 ("꽝"은 줄 것이 없다)
// 하루 한도 (2026-12-22 부모님 결정 "하루 한도를 두는 방향으로 하자"): 하루(PC 날짜)에 채울 수 있는 칸은 처음 10칸,
//   부모님이 [설정]에서 1~50칸으로 바꾼다. 한도를 넘는 칸은 버린다 (다음 날로 넘기지 않는다)
// 저장: AppData.rewards = { [학생 id]: { points(지금 막대 칸), boxes(열지 않은 상자), total(모은 칸 전체),
//         day(오늘 칸을 센 날 "2026-12-22" | null), today(그날 채운 칸), prizes: [Prize] } }
//       Prize = { id, name, at(뽑은 시각), givenAt(준 시각 | null) }
//       AppData.settings.rewardGoal(목표 칸), settings.rewardPrizes(선물 이름 목록), settings.rewardDailyLimit(하루 한도)

var Rewards = (function () {
  var DEFAULT_GOAL = 20;
  var MIN_GOAL = 5;
  var MAX_GOAL = 100;
  var MIN_PRIZES = 4;
  var MAX_PRIZES = 8;
  var NOTHING = "꽝"; // 줄 것이 없는 칸
  var SPECIAL_POINTS = { wrong: 2, random: 3 }; // 오답 시험·전체 랜덤 시험 클리어 (하루 한 번)
  var FINAL_POINTS = 2;  // 문법·과학 종합 시험 통과
  var CHAPTER_POINTS = 2; // 과학 중단원 시험 처음 통과 (SC6, S1 4장). 🏆 중단원 다시 통과는 1칸(7일 쉼, 2026-12-23 부모님 결정)
  var RETRY_POINTS = 1;  // 문법 오답 다시 풀기를 다 맞힘
  var REST_DAYS = 7;     // 이미 클리어한 단어장·단원이 칸을 준 뒤 쉬는 날 수
  var DAY_MS = 24 * 60 * 60 * 1000;
  var DEFAULT_DAILY = 6; // 하루 한도 (2026-12-22 부모님이 10 → 6으로 바꿈)
  var MIN_DAILY = 1;
  var MAX_DAILY = 50;
  var DAY_RE = /^\d{4}-\d{2}-\d{2}$/;

  function isObject(x) {
    return !!x && typeof x === "object" && !Array.isArray(x);
  }

  function count(x) {
    return typeof x === "number" && isFinite(x) && x >= 0 ? Math.floor(x) : 0;
  }

  // 목표 칸 (5~100). 이상한 값이면 20
  // 예: { settings: { rewardGoal: 30 } } → 30, rewardGoal "abc" → 20, 3 → 20
  function goalOf(data) {
    var g = data && data.settings ? data.settings.rewardGoal : undefined;
    return typeof g === "number" && g >= MIN_GOAL && g <= MAX_GOAL && Math.floor(g) === g ? g : DEFAULT_GOAL;
  }

  // 하루 한도 (1~50). 이상한 값이면 6
  // 예: { settings: { rewardDailyLimit: 10 } } → 10, 없음 → 6, 0 → 6
  function dailyLimitOf(data) {
    var d = data && data.settings ? data.settings.rewardDailyLimit : undefined;
    return typeof d === "number" && d >= MIN_DAILY && d <= MAX_DAILY && Math.floor(d) === d ? d : DEFAULT_DAILY;
  }

  // PC 날짜 글 (하루 한도를 세는 날). 예: 2026년 12월 22일 오후 3시 → "2026-12-22"
  function dayOf(date) {
    function pad(n) { return (n < 10 ? "0" : "") + n; }
    return date.getFullYear() + "-" + pad(date.getMonth() + 1) + "-" + pad(date.getDate());
  }

  // 오늘 이미 채운 칸 (다른 날에 센 것이면 0)
  // 예: { day: "2026-12-22", today: 7 }, 오늘 "2026-12-22" → 7 / 오늘 "2026-12-23" → 0
  function todayOf(s, dayKey) {
    return s && s.day === dayKey ? count(s.today) : 0;
  }

  // 선물 이름 목록 (앞뒤 빈칸을 빼고 빈 것은 뺀다, 최대 8개)
  // 예: ["게임 30분", " ", "꽝"] → ["게임 30분", "꽝"]
  function prizesOf(data) {
    var list = data && data.settings && Array.isArray(data.settings.rewardPrizes) ? data.settings.rewardPrizes : [];
    return cleanPrizes(list);
  }

  function cleanPrizes(list) {
    return list
      .filter(function (x) { return typeof x === "string"; })
      .map(function (x) { return x.trim(); })
      .filter(function (x) { return x !== ""; })
      .slice(0, MAX_PRIZES);
  }

  // 선물 목록을 쓸 수 있나 (4~8개)
  function prizesReady(data) {
    return prizesOf(data).length >= MIN_PRIZES;
  }

  // 학생의 진행도 칸 (없으면 만든다. 자료를 바꾸므로 저장할 때만 부른다)
  function stateFor(data, studentId) {
    if (!isObject(data.rewards)) data.rewards = {};
    var s = data.rewards[studentId];
    if (!isObject(s)) s = data.rewards[studentId] = {};
    s.points = count(s.points);
    s.boxes = count(s.boxes);
    s.total = count(s.total);
    s.day = typeof s.day === "string" && DAY_RE.test(s.day) ? s.day : null;
    s.today = count(s.today);
    if (!Array.isArray(s.prizes)) s.prizes = [];
    return s;
  }

  // 화면에 보일 진행도 (자료를 바꾸지 않는다). 막대가 목표를 넘으면(목표를 줄였을 때) 넘친 만큼 상자로 센다
  // 예: points 25, boxes 0, 목표 20 → { points: 5, boxes: 1, goal: 20, left: 15 }
  //     today: 오늘 채운 칸, limit: 하루 한도 (예: 오늘 7칸, 한도 10 → today 7, limit 10)
  function view(data, studentId) {
    var s = isObject(data.rewards) && isObject(data.rewards[studentId]) ? data.rewards[studentId] : {};
    var goal = goalOf(data);
    var points = count(s.points);
    var boxes = count(s.boxes) + Math.floor(points / goal);
    points = points % goal;
    return { points: points, boxes: boxes, goal: goal, left: goal - points, total: count(s.total),
      today: todayOf(s, dayOf(api.now())), limit: dailyLimitOf(data),
      prizes: Array.isArray(s.prizes) ? s.prizes : [] };
  }

  // 막대를 목표에 맞춘다: 목표 이상이면 상자로 바꾼다. 새로 생긴 상자 수를 돌려준다
  function settle(s, goal) {
    var made = 0;
    while (s.points >= goal) {
      s.points -= goal;
      s.boxes++;
      made++;
    }
    return made;
  }

  // 칸을 채운다 (App.changeAndSave 안에서). 하루 한도를 넘는 칸은 버린다
  // 결과: { added(실제로 채운 칸), capped(한도 때문에 덜 채웠나), today, limit, points, goal, left, boxes, newBoxes }
  // 예: 막대 19/20에서 2칸 → points 1, boxes 1, newBoxes 1 / 0칸 → added 0, capped false (바꾸지 않는다)
  //     오늘 9칸 채움, 한도 10, 2칸 → added 1, capped true / 오늘 10칸 채움 → added 0, capped true
  function earn(data, studentId, n) {
    var want = count(n);
    var goal = goalOf(data);
    var limit = dailyLimitOf(data);
    if (want === 0) {
      var v = view(data, studentId);
      return { added: 0, capped: false, today: v.today, limit: limit, points: v.points, goal: goal, left: v.left, boxes: v.boxes, newBoxes: 0 };
    }
    var s = stateFor(data, studentId);
    var dayKey = dayOf(api.now());
    if (s.day !== dayKey) {
      s.day = dayKey;
      s.today = 0;
    }
    var added = Math.min(want, Math.max(0, limit - s.today));
    s.today += added;
    s.points += added;
    s.total += added;
    var made = settle(s, goal);
    return { added: added, capped: added < want, today: s.today, limit: limit,
      points: s.points, goal: goal, left: goal - s.points, boxes: s.boxes, newBoxes: made };
  }

  // ===== 어떤 시험이 몇 칸인지 (지난 기록으로 정한다) =====

  function timeOf(iso) {
    var t = typeof iso === "string" ? new Date(iso).getTime() : NaN;
    return isNaN(t) ? null : t;
  }

  // 같은 학생의 다른 기록 가운데 조건에 맞는 것 (exceptId: 지금 기록은 빼고 센다)
  function otherAttempts(data, studentId, exceptId, pred) {
    var list = data && Array.isArray(data.attempts) ? data.attempts : [];
    return list.filter(function (a) {
      return isObject(a) && a.studentId === studentId && a.id !== exceptId && pred(a);
    });
  }

  // 쉬는 중인지: 이 기록들 가운데 칸을 준(reward > 0) 마지막 기록이 7일 안이면 true
  // 예: 3일 전에 1칸 받은 기록 → true, 8일 전 → false, 칸을 준 기록이 없음 → false
  function resting(list) {
    var last = null;
    list.forEach(function (a) {
      var t = timeOf(a.endedAt);
      if (count(a.reward) > 0 && t !== null && (last === null || t > last)) last = t;
    });
    return last !== null && api.now().getTime() - last < REST_DAYS * DAY_MS;
  }

  // 처음 통과한 칸을 받은 통과인지. 하루 한도 때문에 0칸이었던 통과(reward 0)는 세지 않아서 다음 통과가 다시 '처음'이 된다
  // 칸 규칙이 생기기 전의 통과(reward 없음)는 받은 것으로 센다
  // 예: { result: "pass" } → true, { result: "pass", reward: 0 } → false, { result: "pass", reward: 1 } → true
  function rewardedPass(a) {
    return a.result === "pass" && (typeof a.reward !== "number" || a.reward > 0);
  }

  // 단어장 하나의 지난 단어시험 기록과 통과 (옛 백백시험 기록은 세지 않는다)
  function wordHistory(data, studentId, bookId, exceptId) {
    var list = otherAttempts(data, studentId, exceptId, function (a) {
      return a.kind !== "grammar" && a.mode === "word" && a.bookId === bookId;
    });
    function passed(stage) { return list.some(function (a) { return rewardedPass(a) && a.stage === stage; }); }
    return { list: list, mcq: passed("mcq"), hard: passed("hard") };
  }

  // 오답 시험·전체 랜덤 시험으로 오늘 이미 칸을 받았나 (kind: "wrong" | "random")
  function specialDoneToday(data, studentId, kind, exceptId) {
    var id = SpecialTests.KINDS[kind] ? SpecialTests.KINDS[kind].id : null;
    var today = dayOf(api.now());
    return otherAttempts(data, studentId, exceptId, function (a) {
      var t = timeOf(a.endedAt);
      return a.bookId === id && count(a.reward) > 0 && t !== null && dayOf(new Date(t)) === today;
    }).length > 0;
  }

  // 단어시험 기록 하나로 채울 칸 (통과한 기록만. special: 오답 시험 "wrong"·전체 랜덤 시험 "random"·단어장 null)
  // 예: 처음 5지선다 통과 → 1, 처음 어려운 모드 통과(2개 틀림) → 1, 하나도 안 틀림 → 2
  //     클리어한 단어장의 어려운 모드 다시 통과 → 1 (7일 안에 칸을 받았으면 0), 5지선다 다시 통과 → 0
  //     오답 시험 어려운 모드 통과 → 2, 전체 랜덤 시험 → 3 (그날 두 번째부터 0), 오답·랜덤 5지선다 → 0
  function wordPointsFor(data, studentId, attempt, special) {
    if (!isObject(attempt) || attempt.result !== "pass") return 0;
    if (special) {
      if (attempt.stage !== "hard" || !SPECIAL_POINTS[special]) return 0;
      return specialDoneToday(data, studentId, special, attempt.id) ? 0 : SPECIAL_POINTS[special];
    }
    var h = wordHistory(data, studentId, attempt.bookId, attempt.id);
    if (attempt.stage === "mcq") return h.mcq || h.hard ? 0 : 1;
    if (attempt.stage !== "hard") return 0;
    if (!h.hard) return count(attempt.wrongCount) === 0 ? 2 : 1;
    return resting(h.list) ? 0 : 1;
  }

  // 문법 단원 하나의 지난 시험 기록 (오답 다시 풀기·종합 시험은 빼고)과 통과, 마지막 시험(고난이도가 있으면 고난이도)
  function unitHistory(data, studentId, unitId, exceptId) {
    var list = otherAttempts(data, studentId, exceptId, function (a) {
      return a.kind === "grammar" && !a.retry && a.unitId === unitId && a.level !== "final";
    });
    function passed(level) {
      return list.some(function (a) { return rewardedPass(a) && (a.level || "basic") === level; });
    }
    var u = typeof Grammar !== "undefined" ? Grammar.unit(unitId) : null;
    return { list: list, basic: passed("basic"), advanced: passed("advanced"),
      last: u && Grammar.hasAdvanced(u) ? "advanced" : "basic" };
  }

  // 문법 기록 하나로 채울 칸
  // 예: 오답 다시 풀기 다 맞힘 → 1 (채점 보류가 남으면 0), 종합 시험 통과 → 2
  //     기본 시험 처음 통과 → 1, 다시 통과 → 0 / 고난이도 처음 통과 → 1, 100점 → 2
  //     고난이도 다시 통과(클리어한 단원) → 1 (7일 안에 칸을 받았으면 0) / 실패 → 0
  function grammarPointsFor(data, studentId, attempt) {
    if (!isObject(attempt)) return 0;
    if (attempt.retry) {
      var items = Array.isArray(attempt.items) ? attempt.items : [];
      var all = items.length > 0 && items.every(function (it) { return isObject(it) && it.correct === true; });
      return all ? RETRY_POINTS : 0;
    }
    if (attempt.result !== "pass") return 0;
    var level = attempt.level || "basic";
    if (level === "final") return FINAL_POINTS;
    var h = unitHistory(data, studentId, attempt.unitId, attempt.id);
    if (level === "basic") {
      if (!h.basic && !h.advanced) return 1;
      return h.last === "basic" && !resting(h.list) ? 1 : 0;
    }
    if (level !== "advanced") return 0;
    if (!h.advanced) return attempt.score === 100 ? 2 : 1;
    return resting(h.list) ? 0 : 1;
  }

  // 과학 레슨 하나의 지난 시험 기록 (오답 다시 풀기는 빼고)과 통과 (SC5)
  function lessonHistory(data, studentId, lessonId, exceptId) {
    var list = otherAttempts(data, studentId, exceptId, function (a) {
      return a.kind === "science" && !a.retry && a.level !== "chapter" && a.lessonId === lessonId;
    });
    return { list: list, passed: list.some(rewardedPass) };
  }

  // 과학 중단원 하나의 지난 중단원 시험 기록과 통과 (SC6)
  function chapterHistory(data, studentId, chapterId, exceptId) {
    var list = otherAttempts(data, studentId, exceptId, function (a) {
      return a.kind === "science" && a.level === "chapter" && a.chapterId === chapterId;
    });
    return { list: list, passed: list.some(rewardedPass) };
  }

  // 과학 기록 하나로 채울 칸 (SC5)
  // 예: 오답 다시 풀기 다 맞힘 → 1, 하나라도 틀림 → 0 / 레슨 시험 처음 통과 → 1, 실패 → 0
  //     ⭐ 레슨 다시 통과 → 1 (7일 안에 칸을 받았으면 0)
  //     (SC6) 중단원 시험 처음 통과 → 2, 🏆 중단원 다시 통과 → 1 (7일 안에 칸을 받았으면 0), 실패 → 0
  //     (SC7) 종합 시험 통과 → 2 (할 때마다), 실패 → 0 / 종합 오답 다시 풀기 다 맞힘 → 1
  function sciencePointsFor(data, studentId, attempt) {
    if (!isObject(attempt)) return 0;
    if (attempt.level === "chapter") {
      if (attempt.result !== "pass") return 0;
      var c = chapterHistory(data, studentId, attempt.chapterId, attempt.id);
      if (!c.passed) return CHAPTER_POINTS;
      return resting(c.list) ? 0 : 1;
    }
    if (attempt.retry) {
      var items = Array.isArray(attempt.items) ? attempt.items : [];
      var all = items.length > 0 && items.every(function (it) { return isObject(it) && it.correct === true; });
      return all ? RETRY_POINTS : 0;
    }
    if (attempt.result !== "pass") return 0;
    if (attempt.level === "final") return FINAL_POINTS;
    var h = lessonHistory(data, studentId, attempt.lessonId, attempt.id);
    if (!h.passed) return 1;
    return resting(h.list) ? 0 : 1;
  }

  // ===== 시험을 고르기 전에 보여 줄 칸 (🎁 표시) =====

  // 과학 레슨 (SC5): 통과하면 받을 칸. 예: 처음 → 1, ⭐ 레슨 → 1 (7일 쉬는 중이면 0)
  function lessonGift(data, studentId, lessonId) {
    var h = lessonHistory(data, studentId, lessonId, null);
    return !h.passed || !resting(h.list) ? 1 : 0;
  }

  // 과학 중단원 시험 (SC6): 통과하면 받을 칸. 예: 처음 → 2, 🏆 중단원 → 1 (7일 쉬는 중이면 0)
  function chapterGift(data, studentId, chapterId) {
    var h = chapterHistory(data, studentId, chapterId, null);
    if (!h.passed) return CHAPTER_POINTS;
    return resting(h.list) ? 0 : 1;
  }
  // { n: 받을 수 있는 칸, max: 가장 잘했을 때 } — n이 0이면 표시하지 않는다

  // 단어장 단계 하나. 예: 처음 어려운 모드 → { n: 1, max: 2 }, 클리어한 단어장의 5지선다 → { n: 0, max: 0 }
  function wordStageGift(data, studentId, book, stage) {
    if (!book) return { n: 0, max: 0 };
    if (book.special) {
      var sp = stage === "hard" && !specialDoneToday(data, studentId, book.special, null) ? (SPECIAL_POINTS[book.special] || 0) : 0;
      return { n: sp, max: sp };
    }
    var h = wordHistory(data, studentId, book.id, null);
    if (stage === "mcq") return h.mcq || h.hard ? { n: 0, max: 0 } : { n: 1, max: 1 };
    if (stage !== "hard") return { n: 0, max: 0 };
    if (!h.hard) return { n: 1, max: 2 };
    return resting(h.list) ? { n: 0, max: 0 } : { n: 1, max: 1 };
  }

  // 단어장 전체 (홈 과 상자): 남은 단계를 모두 통과했을 때 가장 많이 받는 칸
  // 예: 처음 → 3 (5지선다 1 + 어려운 모드 2), 5지선다만 통과 → 2, 클리어 → 1 (쉬는 중이면 0)
  function bookGift(data, studentId, book) {
    if (!book || book.special) return 0;
    return wordStageGift(data, studentId, book, "mcq").max + wordStageGift(data, studentId, book, "hard").max;
  }

  // 오답 시험·전체 랜덤 시험 버튼 (홈). 예: "random" → 3, 오늘 이미 받았으면 0
  function specialGift(data, studentId, kind) {
    return specialDoneToday(data, studentId, kind, null) ? 0 : (SPECIAL_POINTS[kind] || 0);
  }

  // 문법 단원 시험 하나 (level: "basic" | "advanced"). 예: 처음 고난이도 → { n: 1, max: 2 }
  function unitStageGift(data, studentId, unitId, level) {
    var h = unitHistory(data, studentId, unitId, null);
    if (level === "basic") {
      if (!h.basic && !h.advanced) return { n: 1, max: 1 };
      return h.last === "basic" && !resting(h.list) ? { n: 1, max: 1 } : { n: 0, max: 0 };
    }
    if (level !== "advanced" || h.last !== "advanced") return { n: 0, max: 0 };
    if (!h.advanced) return { n: 1, max: 2 };
    return resting(h.list) ? { n: 0, max: 0 } : { n: 1, max: 1 };
  }

  // 문법 단원 전체 (홈 단원 줄). 예: 처음 → 3, 기본만 통과 → 2, 🏆 → 1 (쉬는 중이면 0)
  function unitGift(data, studentId, unitId) {
    return unitStageGift(data, studentId, unitId, "basic").max + unitStageGift(data, studentId, unitId, "advanced").max;
  }

  // 🎁 표시 글. 예: { n: 1, max: 2 } → "🎁1~2", { n: 3, max: 3 } → "🎁3", 0 → ""
  function giftText(g) {
    var n = typeof g === "number" ? g : g.n;
    var max = typeof g === "number" ? g : g.max;
    if (!max) return "";
    return "🎁" + (n && n < max ? n + "~" + max : max);
  }

  // 오늘 더 채울 수 있는 칸. 예: 한도 6, 오늘 4칸 채움 → 2
  function todayLeft(data, studentId) {
    var v = view(data, studentId);
    return Math.max(0, v.limit - v.today);
  }

  // 화면에 붙일 🎁 글: 오늘 남은 칸까지만 (오늘 한도를 다 채웠으면 "")
  // 예: 처음 어려운 모드 { n: 1, max: 2 }, 오늘 1칸 남음 → "🎁1" / 남은 칸 0 → ""
  function giftLabel(data, studentId, g) {
    var left = todayLeft(data, studentId);
    var n = typeof g === "number" ? g : g.n;
    var max = typeof g === "number" ? g : g.max;
    return giftText({ n: Math.min(n, left), max: Math.min(max, left) });
  }

  // 상자를 열 수 있나: 상자가 있고 선물이 4개 이상
  function canOpen(data, studentId) {
    return view(data, studentId).boxes > 0 && prizesReady(data);
  }

  // 상자 하나를 열어 선물을 뽑는다 (App.changeAndSave 안에서). 뽑은 Prize, 열 수 없으면 null
  // rng: 0 이상 1 미만 수를 주는 함수. 선물마다 같은 확률
  // 예: 선물 ["간식", "게임 30분", "꽝", "용돈"], rng 0.6 → "꽝" (0.6 × 4 = 2.4 → 세 번째)
  function open(data, studentId, rng, nowIso) {
    if (!canOpen(data, studentId)) return null;
    var s = stateFor(data, studentId);
    settle(s, goalOf(data));
    var list = prizesOf(data);
    var i = Math.min(list.length - 1, Math.floor(rng() * list.length));
    s.boxes--;
    var prize = { id: "p" + nowIso.replace(/\D/g, "") + "_" + s.prizes.length, name: list[i], at: nowIso, givenAt: null };
    s.prizes.push(prize);
    return prize;
  }

  // 줄 것이 없는 칸인지 ("꽝")
  function isNothing(prize) {
    return !!prize && String(prize.name).trim() === NOTHING;
  }

  // 부모님이 선물을 줬다 (App.changeAndSave 안에서). 바꿨으면 true
  function markGiven(data, studentId, prizeId, nowIso) {
    var s = stateFor(data, studentId);
    var p = s.prizes.filter(function (x) { return isObject(x) && x.id === prizeId; })[0];
    if (!p || p.givenAt || isNothing(p)) return false;
    p.givenAt = nowIso;
    return true;
  }

  // 부모님 설정 저장 (App.changeAndSave 안에서): 목표 칸, 선물 목록, 하루 한도(빼면 그대로). 문제가 있으면 안내 글, 없으면 null
  // 예: 목표 3 → "목표 칸은 5~100 사이로 적어 주세요", 선물 3개 → "선물을 4개 이상 적어 주세요",
  //     하루 한도 0 → "하루 한도는 1~50칸 사이로 적어 주세요"
  function saveSettings(data, goal, prizes, dailyLimit) {
    var g = Number(goal);
    if (!(g >= MIN_GOAL && g <= MAX_GOAL && Math.floor(g) === g)) return "목표 칸은 " + MIN_GOAL + "~" + MAX_GOAL + " 사이로 적어 주세요";
    var d = dailyLimit === undefined ? dailyLimitOf(data) : Number(dailyLimit);
    if (!(d >= MIN_DAILY && d <= MAX_DAILY && Math.floor(d) === d)) return "하루 한도는 " + MIN_DAILY + "~" + MAX_DAILY + "칸 사이로 적어 주세요";
    var list = cleanPrizes(prizes || []);
    if (list.length < MIN_PRIZES) return "선물을 " + MIN_PRIZES + "개 이상 적어 주세요";
    data.settings.rewardGoal = g;
    data.settings.rewardDailyLimit = d;
    data.settings.rewardPrizes = list;
    return null;
  }

  // 저장된 자료를 다듬는다 (js/storage.js가 불러올 때): 모양이 틀린 칸은 고치거나 뺀다
  // 예: rewards: [] → {}, { s1: { points: -3, prizes: [null, { name: "간식", at: "2026-12-22T00:00:00.000Z" }] } }
  //     → { s1: { points: 0, boxes: 0, total: 0, prizes: [{ id: "p…", name: "간식", at: …, givenAt: null }] } }
  function normalize(data, isDateText) {
    if (!isObject(data.rewards)) data.rewards = {};
    Object.keys(data.rewards).forEach(function (sid) {
      var s = stateFor(data, sid);
      s.prizes = s.prizes.filter(function (p) {
        return isObject(p) && typeof p.name === "string" && isDateText(p.at);
      }).map(function (p, i) {
        return { id: typeof p.id === "string" && p.id ? p.id : "p" + i + "_" + String(p.at).replace(/\D/g, ""),
          name: p.name, at: p.at, givenAt: isDateText(p.givenAt) ? p.givenAt : null };
      });
    });
    var st = data.settings;
    if (st.rewardGoal !== undefined && goalOf(data) !== st.rewardGoal) st.rewardGoal = DEFAULT_GOAL;
    if (st.rewardDailyLimit !== undefined && dailyLimitOf(data) !== st.rewardDailyLimit) st.rewardDailyLimit = DEFAULT_DAILY;
    st.rewardPrizes = Array.isArray(st.rewardPrizes) ? cleanPrizes(st.rewardPrizes) : [];
  }

  var api = {
    DEFAULT_GOAL: DEFAULT_GOAL,
    DEFAULT_DAILY: DEFAULT_DAILY,
    MIN_DAILY: MIN_DAILY,
    MAX_DAILY: MAX_DAILY,
    dailyLimitOf: dailyLimitOf,
    SPECIAL_POINTS: SPECIAL_POINTS,
    FINAL_POINTS: FINAL_POINTS,
    CHAPTER_POINTS: CHAPTER_POINTS,
    REST_DAYS: REST_DAYS,
    wordPointsFor: wordPointsFor,
    grammarPointsFor: grammarPointsFor,
    sciencePointsFor: sciencePointsFor,
    lessonGift: lessonGift,
    chapterGift: chapterGift,
    wordStageGift: wordStageGift,
    bookGift: bookGift,
    specialGift: specialGift,
    unitStageGift: unitStageGift,
    unitGift: unitGift,
    giftText: giftText,
    todayLeft: todayLeft,
    giftLabel: giftLabel,
    dayOf: dayOf,
    now: function () { return new Date(); }, // 하루 한도를 세는 날 (테스트에서 바꿔 끼운다)
    MIN_GOAL: MIN_GOAL,
    MAX_GOAL: MAX_GOAL,
    MIN_PRIZES: MIN_PRIZES,
    MAX_PRIZES: MAX_PRIZES,
    NOTHING: NOTHING,
    goalOf: goalOf,
    prizesOf: prizesOf,
    prizesReady: prizesReady,
    view: view,
    earn: earn,
    canOpen: canOpen,
    open: open,
    isNothing: isNothing,
    markGiven: markGiven,
    saveSettings: saveSettings,
    normalize: normalize
  };
  return api;
})();
