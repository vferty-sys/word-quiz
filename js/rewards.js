// 진행도·선물 뽑기 (U17, 2026-12-22 부모님 결정, 05 문서 "진행도·선물 뽑기")
// 통과할 때마다 진행도 칸을 채운다 (복습 포함, 플래시카드·실패는 세지 않는다)
//   1칸: 단어 5지선다 통과, 문법 기본 시험 통과(⭐), 문법 오답 다시 풀기(기본·고난이도·종합)를 다 맞힘
//   2칸: 단어 어려운 모드 통과, 문법 고난이도 통과(🏆), 종합 시험 통과(👑)
//   오답 시험·전체 랜덤 시험도 같은 기준이다
// 목표 칸(처음 20칸, 부모님이 [설정]에서 바꿈)이 차면 선물 상자가 하나 생긴다. 넘친 칸은 다음 상자로 이어지고, 상자는 쌓인다
// 상자를 열면 캡슐 뽑기 기계로 부모님이 [설정]에서 적은 선물 4~8칸 가운데 하나가 같은 확률로 나온다
// 나온 선물은 "받은 선물" 목록에 남고, 부모님이 [설정]에서 [줬어요]를 누른다 ("꽝"은 줄 것이 없다)
// 저장: AppData.rewards = { [학생 id]: { points(지금 막대 칸), boxes(열지 않은 상자), total(모은 칸 전체), prizes: [Prize] } }
//       Prize = { id, name, at(뽑은 시각), givenAt(준 시각 | null) }
//       AppData.settings.rewardGoal(목표 칸), settings.rewardPrizes(선물 이름 목록)

var Rewards = (function () {
  var DEFAULT_GOAL = 20;
  var MIN_GOAL = 5;
  var MAX_GOAL = 100;
  var MIN_PRIZES = 4;
  var MAX_PRIZES = 8;
  var NOTHING = "꽝"; // 줄 것이 없는 칸
  var WORD_POINTS = { mcq: 1, hard: 2 };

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
    if (!Array.isArray(s.prizes)) s.prizes = [];
    return s;
  }

  // 화면에 보일 진행도 (자료를 바꾸지 않는다). 막대가 목표를 넘으면(목표를 줄였을 때) 넘친 만큼 상자로 센다
  // 예: points 25, boxes 0, 목표 20 → { points: 5, boxes: 1, goal: 20, left: 15 }
  function view(data, studentId) {
    var s = isObject(data.rewards) && isObject(data.rewards[studentId]) ? data.rewards[studentId] : {};
    var goal = goalOf(data);
    var points = count(s.points);
    var boxes = count(s.boxes) + Math.floor(points / goal);
    points = points % goal;
    return { points: points, boxes: boxes, goal: goal, left: goal - points, total: count(s.total),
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

  // 칸을 채운다 (App.changeAndSave 안에서). 결과: { added, points, goal, left, boxes, newBoxes }
  // 예: 막대 19/20에서 2칸 → points 1, boxes 1, newBoxes 1 / 0칸 → added 0 (바꾸지 않는다)
  function earn(data, studentId, n) {
    var added = count(n);
    var goal = goalOf(data);
    if (added === 0) {
      var v = view(data, studentId);
      return { added: 0, points: v.points, goal: goal, left: v.left, boxes: v.boxes, newBoxes: 0 };
    }
    var s = stateFor(data, studentId);
    s.points += added;
    s.total += added;
    var made = settle(s, goal);
    return { added: added, points: s.points, goal: goal, left: goal - s.points, boxes: s.boxes, newBoxes: made };
  }

  // 단어시험 단계를 통과했을 때 채울 칸. 예: "mcq" → 1, "hard" → 2, "flashcard" → 0
  function wordPoints(stage) {
    return WORD_POINTS[stage] || 0;
  }

  // 문법 기록 하나로 채울 칸
  // 오답 다시 풀기(retry): 채점 보류 없이 다 맞으면 1 / 시험: 통과면 기본 1, 고난이도·종합 2 / 그 밖 0
  // 예: { retry: true, total: 3, correct: 3 } → 1, { result: "pass", level: "advanced" } → 2, { result: "fail" } → 0
  function grammarPoints(attempt) {
    if (!isObject(attempt)) return 0;
    if (attempt.retry) {
      var items = Array.isArray(attempt.items) ? attempt.items : [];
      var all = items.length > 0 && items.every(function (it) { return isObject(it) && it.correct === true; });
      return all ? 1 : 0;
    }
    if (attempt.result !== "pass") return 0;
    return attempt.level === "advanced" || attempt.level === "final" ? 2 : 1;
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

  // 부모님 설정 저장 (App.changeAndSave 안에서): 목표 칸과 선물 목록. 문제가 있으면 안내 글, 없으면 null
  // 예: 목표 3 → "목표 칸은 5~100 사이로 적어 주세요", 선물 3개 → "선물을 4개 이상 적어 주세요"
  function saveSettings(data, goal, prizes) {
    var g = Number(goal);
    if (!(g >= MIN_GOAL && g <= MAX_GOAL && Math.floor(g) === g)) return "목표 칸은 " + MIN_GOAL + "~" + MAX_GOAL + " 사이로 적어 주세요";
    var list = cleanPrizes(prizes || []);
    if (list.length < MIN_PRIZES) return "선물을 " + MIN_PRIZES + "개 이상 적어 주세요";
    data.settings.rewardGoal = g;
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
    st.rewardPrizes = Array.isArray(st.rewardPrizes) ? cleanPrizes(st.rewardPrizes) : [];
  }

  return {
    DEFAULT_GOAL: DEFAULT_GOAL,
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
    wordPoints: wordPoints,
    grammarPoints: grammarPoints,
    canOpen: canOpen,
    open: open,
    isNothing: isNothing,
    markGiven: markGiven,
    saveSettings: saveSettings,
    normalize: normalize
  };
})();
