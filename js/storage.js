// storage.js — localStorage 읽기/쓰기, 백업 파일 (내보내기 글·파일 이름·가져오기 검사)
// 저장 구조는 docs/05_DATA_SCREENS.md 2장의 AppData를 따른다.
// 브라우저에 이미 Storage라는 이름이 있어서 AppStorage라는 이름을 쓴다.

var AppStorage = (function () {
  var KEY = "wordQuizApp";
  // 2: 단어장에 학년(grade)·과(lesson)를 더했다 (U2, 2026-12-18). 옛 자료(1)는 불러올 때 바꾸고 지우지 않는다
  // 3: 문법 칸(grammar)과 문법 학년 탭(settings.lastGrammarGrade)을 더했다 (U4, 2026-12-19). 옛 자료(1·2)는 빈 칸을 채운다
  // 4: 문법 고난이도 칸(grammar[학생].advanced)과 고난이도 기록(level: "advanced")을 더했다 (U6, 2026-12-19).
  //    옛 자료(1·2·3)는 그대로 읽고, 고난이도 칸은 js/grammar.js가 처음 쓸 때 만든다
  // 5: 문법 종합 시험 칸(grammar[학생].final)과 종합 기록(level: "final", unitIds)을 더했다 (U8, 2026-12-20).
  //    옛 자료(1~4)는 그대로 읽고, 종합 칸은 js/grammar.js가 처음 쓸 때 만든다
  // 6: 오답 시험·전체 랜덤 시험 칸(specialTests)을 더했다 (U14, 2026-12-22). 옛 자료(1~5)는 빈 칸 {}을 채운다
  // 7: 오답 졸업 칸(graduated, U15), 자동 백업 날짜(settings.autoBackupDay, U16), 진행도·선물 칸(rewards)과
  //    목표 칸·선물 목록·하루 한도(settings.rewardGoal·rewardPrizes·rewardDailyLimit, U17)를 더했다 (2026-12-22). 옛 자료(1~6)는 빈 칸을 채운다
  //    (U17 수정) 기록(Attempt)에 reward(그 시험으로 채운 칸)를 남긴다. 없는 옛 기록도 그대로 읽는다 (js/rewards.js)
  // 8: 과학 칸(science)을 더했다 (SC4, 2026-12-23): 학생마다 출제 기록(history)·개념카드를 끝까지 본 날(cardsSeen).
  //    옛 자료(1~7)는 빈 칸 {}을 채운다 (docs/science/S1 5장)
  // 9: 과학 점수·오답(science[학생].scores·wrong)과 과학 시험 기록(attempts의 kind "science")을 더했다 (SC5, 2026-12-23).
  //    옛 자료(1~8)는 바꿀 모양이 없고(빈 칸은 처음 쓸 때 만든다) 안내만 한 번. 예전 앱이 과학 기록을 단어 기록으로 잘못 읽지 않게 올린다
  var VERSION = 9;
  var CORRUPT_PREFIX = KEY + "_corrupt_";
  var idCounter = 0;

  // 브라우저 설정에 따라 localStorage에 손대기만 해도 예외가 날 수 있다
  function defaultBackend() {
    try {
      return window.localStorage;
    } catch (e) {
      return null;
    }
  }

  // 겹치지 않는 id. 예: "mi1x2k3a0f9qz"
  function newId() {
    idCounter++;
    return Date.now().toString(36) + idCounter.toString(36) + Math.random().toString(36).slice(2, 6);
  }

  // 처음 시작할 때의 자료 (05 문서 2장)
  function createDefault() {
    var studentId = newId();
    return {
      version: VERSION,
      students: [{ id: studentId, name: "학생" }],
      currentStudentId: studentId,
      books: [],
      attempts: [],
      // lastGrade: 홈 단어 칸에서 마지막으로 본 학년 탭 (U2), lastGrammarGrade: 홈 문법 칸에서 마지막으로 본 학년 탭 (U4)
      // autoBackupDay: 그날 자동 백업을 했으면 그 날짜 "YYYY-MM-DD" (U16, js/auto-backup.js)
      // rewardGoal: 선물 상자까지 칸, rewardPrizes: 부모님이 적은 선물 이름, rewardDailyLimit: 하루에 채울 수 있는 칸 (U17, js/rewards.js)
      // sciFontSize: 과학 개념카드 글자 크기 "normal"·"large"·"xlarge" (2026-12-23, js/screens/science-cards.js)
      settings: { ttsOn: true, soundOn: true, lastGrade: "m1", lastGrammarGrade: "m1",
        autoBackupDay: null, rewardGoal: 20, rewardPrizes: [], rewardDailyLimit: 6, sciFontSize: "normal" },
      lastBackupAt: null,
      // 문법: { [학생 id]: { history, scores, wrong, advanced: { history, scores, wrong }, final: { history, scores, wrong } } }
      // (U4·U6·U8, 08 문서 7·11·13장. 계산은 js/grammar.js)
      grammar: {},
      // 오답 시험·전체 랜덤 시험: { [학생 id]: { wrong: 묶음 | null, random: 묶음 | null } } (U14, 05 문서 2장. 계산은 js/special-tests.js)
      specialTests: {},
      // 오답 졸업: { [학생 id]: { [영어 소문자]: 졸업한 시각 } } (U15, 02 문서 "오답 졸업". 계산은 js/records.js)
      graduated: {},
      // 진행도·선물: { [학생 id]: { points, boxes, total, prizes } } (U17, 05 문서 2장. 계산은 js/rewards.js)
      rewards: {},
      // 과학: { [학생 id]: { history: { [레슨 id]: { [문제 id]: { lastShown, shownCount } } }, scores: { [레슨 id]: [{ at, score, attemptId }] },
      //                     wrong: { [레슨 id]: [문제 id] }, cardsSeen: { [레슨 id]: 시각 } }
      // (SC4·SC5, docs/science/S1 5장. 계산은 js/science-quiz.js)
      science: {}
    };
  }

  // 바꾼 것을 적어 둘 빈 기록 (fillDefaults가 채우고, 홈 안내에 쓴다)
  // converted: 단어시험 단어장으로 바꾼 옛 백백시험 단어장 이름 (U1)
  // moved: 중1로 옮긴 단어장 수, clash: 과 번호가 겹쳐 그 밖의 단어장으로 간 단어장 이름 (U2, version 1 → 2)
  // grammar: 문법 칸을 새로 더했다 (U4, version 1·2 → 3)
  // advanced: 문법 고난이도가 생겼다 (U6, version 3 → 4. version 1·2 자료는 grammar 안내가 대신한다)
  // final: 문법 종합 시험이 생겼다 (U8, version 3·4 → 5. version 1·2 자료는 grammar 안내가 대신한다)
  // special: 오답 시험·전체 랜덤 시험이 생겼다 (U14, version 1~5 → 6)
  // graduated: 오답 졸업이 생겼다 (U15, version 1~6 → 7)
  // science: 과학 레슨 시험·기록·오답노트가 생겼다 (SC4·SC5, version 1~8 → 9)
  function newReport() {
    return { converted: [], moved: 0, clash: [], grammar: false, advanced: false, final: false, special: false, graduated: false,
      science: false };
  }

  // 바꾼 것이 있으면 홈 안내에 쓸 { names, moved, clash, grammar, advanced, final, special, graduated, rawBefore(바꾸기 전 원문, 백업 파일을 가져온 경우 null) }, 없으면 null
  // 문법 칸 안내(grammar)·고난이도 안내(advanced)·종합 시험 안내(final)·오답 시험 안내(special, U14)·오답 졸업 안내(graduated, U15)는 저장된 자료를 바꿀 때만
  // (예전 앱으로 못 여는 것을 알리고 바꾸기 전 백업을 권한다).
  // 옛 백업 파일을 가져올 때는 그 파일이 곧 바꾸기 전 자료라서 이 안내들을 하지 않는다
  function upgradeOf(report, rawBefore) {
    var stored = typeof rawBefore === "string";
    var grammar = report.grammar && stored;
    var advanced = report.advanced && !report.grammar && stored;
    var fin = report.final && !report.grammar && stored;
    var special = report.special && stored;
    var graduated = report.graduated && stored;
    var science = report.science && stored;
    if (report.converted.length === 0 && report.moved === 0 && !grammar && !advanced && !fin && !special && !graduated && !science) return null;
    return { names: report.converted, moved: report.moved, clash: report.clash, grammar: grammar, advanced: advanced, final: fin,
      special: special, graduated: graduated, science: science, rawBefore: rawBefore };
  }

  // 옛 자료에서 빠진 필드는 기본값으로 채우고, 옛 모양은 지금 모양(VERSION)으로 바꾼다. 있는 값은 되도록 건드리지 않는다
  // 예: { settings: { ttsOn: false } } → settings: { ttsOn: false, soundOn: true, lastGrade: "m1", lastGrammarGrade: "m1" }, grammar: {}
  // report(없어도 됨): 바꾼 것을 적는다 (newReport)
  function fillDefaults(data, report) {
    var r = report || newReport();
    // version이 없던 아주 옛 자료도 1로 본다. 글자("1")도 숫자로 본다
    var oldVersion = data.version === undefined ? 1 : Number(data.version);
    var def = createDefault();
    if (data.students === undefined) data.students = def.students;
    if (data.currentStudentId === undefined) {
      data.currentStudentId = data.students.length > 0 ? data.students[0].id : null;
    }
    ["books", "attempts", "settings", "lastBackupAt", "grammar", "specialTests", "graduated", "rewards", "science"].forEach(function (k) {
      if (data[k] === undefined) data[k] = def[k];
    });
    Object.keys(def.settings).forEach(function (k) {
      if (data.settings[k] === undefined) data.settings[k] = def.settings[k];
    });
    if (!Books.isGrade(data.settings.lastGrade)) data.settings.lastGrade = Books.DEFAULT_GRADE;
    if (!Books.isGrade(data.settings.lastGrammarGrade)) data.settings.lastGrammarGrade = Books.DEFAULT_GRADE;
    // 문법 칸 (U4): 모양이 틀리면(생기면 안 됨) 빈 칸으로. 학생별 안쪽 칸은 js/grammar.js가 읽을 때 다듬는다
    if (!isObject(data.grammar)) data.grammar = {};
    if (!(oldVersion >= 3)) r.grammar = true;
    // 고난이도 (U6): 바꿀 모양은 없다. 고난이도 칸은 js/grammar.js가 처음 쓸 때 만든다 (안내만 한 번)
    if (!(oldVersion >= 4)) r.advanced = true;
    // 종합 시험 (U8): 바꿀 모양은 없다. 종합 칸은 js/grammar.js가 처음 쓸 때 만든다 (안내만 한 번)
    if (!(oldVersion >= 5)) r.final = true;
    // 오답 시험·전체 랜덤 시험 (U14): 빈 칸 {}을 채웠다 (안내 한 번). 모양이 틀린 묶음은 null로 (다음에 누르면 새로 뽑는다)
    normalizeSpecial(data);
    if (!(oldVersion >= 6)) r.special = true;
    // 오답 졸업 (U15): 빈 칸 {}을 채웠다 (안내 한 번). 모양이 틀린 칸·시각은 뺀다
    normalizeGraduated(data);
    // 자동 백업 날짜 (U16): 날짜 글("2026-12-22")이 아니면 null
    if (!(typeof data.settings.autoBackupDay === "string" && /^\d{4}-\d{2}-\d{2}$/.test(data.settings.autoBackupDay))) {
      data.settings.autoBackupDay = null;
    }
    // 진행도·선물 (U17): 모양이 틀린 칸은 고치거나 뺀다
    Rewards.normalize(data, isDateText);
    // U15~U17 안내는 한 번에 (홈 안내의 graduated)
    if (!(oldVersion >= 7)) r.graduated = true;
    // 과학 (SC4): 모양이 틀리면(생기면 안 됨) 빈 칸으로. 학생별 안쪽 칸은 js/science-quiz.js가 읽을 때 다듬는다 (안내 한 번)
    if (!isObject(data.science)) data.science = {};
    if (!(oldVersion >= 9)) r.science = true;
    data.books.forEach(function (book) {
      if (normalizeBook(book)) r.converted.push(String(book.name));
    });
    placeBooks(data, !(oldVersion >= 2), r);
    data.version = VERSION;
    return data;
  }

  // 오답 졸업 칸을 다듬는다 (U15, 05 문서 2장): 객체가 아니면 {}, 학생 칸이 객체가 아니면 빈 칸, 날짜 글이 아닌 시각은 뺀다
  // 예: graduated: [] → {}, { s1: { apple: "어제", cat: "2026-12-22T05:00:00.000Z" } } → { s1: { cat: "2026-12-22T05:00:00.000Z" } }
  function normalizeGraduated(data) {
    if (!isObject(data.graduated)) data.graduated = {};
    Object.keys(data.graduated).forEach(function (studentId) {
      var mine = data.graduated[studentId];
      if (!isObject(mine)) {
        data.graduated[studentId] = {};
        return;
      }
      Object.keys(mine).forEach(function (key) {
        if (!isDateText(mine[key])) delete mine[key];
      });
    });
  }

  // 오답 시험·전체 랜덤 시험 칸을 다듬는다 (U14, 05 문서 2장 SpecialSet)
  // 칸이 객체가 아니면 {}, 학생 칸이 객체가 아니면 빈 칸, 묶음은 단어(en 글자, meanings 글자 배열)가 하나라도 없거나 모양이 틀리면 null
  // 묶음의 id·이름·종류는 늘 그 시험의 것으로, 진행은 기본 모양으로 채운다
  // 예: specialTests: [] → {}, { s1: { wrong: { words: [] } } } → { s1: { wrong: null, random: null } }
  function normalizeSpecial(data) {
    if (!isObject(data.specialTests)) data.specialTests = {};
    var ids = { wrong: "special-wrong", random: "special-random" };
    var names = { wrong: "오답 시험", random: "전체 랜덤 시험" };
    Object.keys(data.specialTests).forEach(function (studentId) {
      var mine = data.specialTests[studentId];
      if (!isObject(mine)) mine = data.specialTests[studentId] = {};
      Object.keys(ids).forEach(function (kind) {
        var set = mine[kind];
        var ok = isObject(set) && Array.isArray(set.words) && set.words.length > 0 && set.words.every(function (w) {
          return isObject(w) && typeof w.en === "string" && Array.isArray(w.meanings) &&
            w.meanings.every(function (m) { return typeof m === "string"; });
        });
        if (!ok) {
          mine[kind] = null;
          return;
        }
        set.id = ids[kind];
        set.special = kind;
        set.examType = "word";
        set.grade = null;
        set.lesson = null;
        set.name = names[kind];
        if (!isObject(set.progress)) set.progress = {};
        Object.keys(set.progress).forEach(function (sid) { set.progress[sid] = fillProgress(set.progress[sid]); });
      });
    });
  }

  // 단어장을 학년·과에 넣는다 (U2, 07 문서 3장)
  // fromOld(version 1 자료): 모두 중1. 이름 끝이 "N과"(1~40)면 그 과, 아니면 과 없음(그 밖의 단어장)
  //   같은 과가 여럿이면 가장 새로 만든 것만 그 과에 넣고 나머지는 과 없음 (지금까지 홈 과 상자와 같은 규칙)
  // 지금 자료(version 2): 틀린 학년은 중1, 틀린 과는 과 없음으로 고치고, 한 칸에 여럿이면 가장 새것만 둔다
  // 진행(⭐)과 기록은 건드리지 않는다
  // 예: version 1, [2과(11월 1일), 2과(11월 5일), 기초 단어]
  //     → 모두 grade "m1", 2과(11월 5일)만 lesson 2, 2과(11월 1일)·기초 단어는 lesson null, clash ["2과"], moved 3
  function placeBooks(data, fromOld, report) {
    var books = data.books.filter(isObject);
    var newestFirst = books.slice().sort(function (a, b) {
      if (a.createdAt === b.createdAt) return 0;
      return a.createdAt < b.createdAt ? 1 : -1;
    });
    var taken = {};
    newestFirst.forEach(function (book) {
      if (!Books.isGrade(book.grade)) book.grade = Books.DEFAULT_GRADE;
      if (!Books.isLesson(book.lesson)) book.lesson = fromOld ? Books.lessonOf(book.name) : null;
      if (book.lesson === null) return;
      var key = book.grade + " " + book.lesson;
      if (!taken[key]) {
        taken[key] = true;
        return;
      }
      book.lesson = null;
      if (fromOld) report.clash.push(String(book.name));
    });
    if (fromOld) report.moved += books.length;
  }

  // 단어장 하나를 다듬는다 (옛 자료·백업 파일을 읽을 때). 옛 백백시험 단어장을 바꿨으면 true
  // - 학생 진행: 빠진 칸은 기본값 (11단계: 진행 일부가 빠진 백업도 시험 선택 화면이 멈추지 않게)
  // - 시험 종류: 단어시험 하나만 (U1, 2026-12-18 백백시험 폐기). 옛 "baekbaek" 단어장은 단어시험 단어장으로 바꾸고 진행은 처음부터
  //   옛 백백 진행(progress의 baekbaek 칸)과 같은 뜻 묶음(groups)은 지우지 않고 그대로 둔다 (쓰지 않음)
  // 예: { examType: "baekbaek", progress: { s1: { baekbaek: { writePassed: true } } } }
  //     → examType "word", progress.s1.word 모두 false, progress.s1.baekbaek은 그대로 → true
  function normalizeBook(book) {
    if (!book || typeof book !== "object") return false;
    if (!book.progress || typeof book.progress !== "object" || Array.isArray(book.progress)) book.progress = {};
    Object.keys(book.progress).forEach(function (studentId) {
      book.progress[studentId] = fillProgress(book.progress[studentId]);
    });
    var wasBaekbaek = book.examType === "baekbaek";
    book.examType = "word";
    if (wasBaekbaek) {
      Object.keys(book.progress).forEach(function (studentId) {
        book.progress[studentId].word = Progress.defaults().word;
      });
    }
    return wasBaekbaek;
  }

  // 학생 한 명의 진행을 기본 모양(Progress.defaults)으로 채운다. true였던 값만 그대로 둔다
  // 앱이 모르는 칸(옛 백백시험 진행 baekbaek 등)은 지우지 않고 그대로 둔다 (U1)
  // 예: { word: { mcqPassed: true } } → { word: { flashcardDone: false, mcqPassed: true, hardPassed: false } }
  //     { baekbaek: { writePassed: true } } → { word: 모두 false, baekbaek: { writePassed: true } }
  function fillProgress(progress) {
    var source = isObject(progress) ? progress : {};
    var result = {};
    Object.keys(source).forEach(function (key) { result[key] = source[key]; });
    var def = Progress.defaults();
    Object.keys(def).forEach(function (mode) {
      var have = isObject(source[mode]) ? source[mode] : {};
      result[mode] = def[mode];
      Object.keys(def[mode]).forEach(function (key) {
        if (have[key] === true) result[mode][key] = true;
      });
    });
    return result;
  }

  // 읽지 못한 원본을 따로 보관한다. 같은 내용의 사본이 이미 있으면 또 만들지 않는다
  // 보관됐으면(이미 있던 사본 포함) true, 보관하지 못했으면 false
  function keepCopy(backend, raw) {
    try {
      for (var i = 0; i < backend.length; i++) {
        var k = backend.key(i);
        if (k && k.indexOf(CORRUPT_PREFIX) === 0 && backend.getItem(k) === raw) return true;
      }
      backend.setItem(CORRUPT_PREFIX + Date.now(), raw);
      return true;
    } catch (e) {
      // 보관에 실패해도 앱은 계속 뜬다. 대신 원래 키를 덮어쓰지 않도록 false를 알린다
      return false;
    }
  }

  // 있는 필드의 타입이 맞는지 본다 (빠진 필드는 괜찮음 — fillDefaults가 채운다)
  // 예: { books: null } → false, { settings: [] } → false, { books: [] } → true
  function hasValidShape(data) {
    var arrays = ["students", "books", "attempts"];
    for (var i = 0; i < arrays.length; i++) {
      if (data[arrays[i]] !== undefined && !Array.isArray(data[arrays[i]])) return false;
    }
    var s = data.settings;
    if (s !== undefined && (!s || typeof s !== "object" || Array.isArray(s))) return false;
    return true;
  }

  // 저장된 자료를 읽는다. 원래 키는 절대 덮어쓰지 않는다 (바꾼 자료는 화면에서 저장할 때 저장된다)
  // 결과: { data, problem, safeToSave, converted }
  //   problem: null(정상) | "corrupt"(깨짐) | "newer"(앱보다 새 버전) | "unavailable"(저장소 못 씀)
  //   safeToSave: false면 저장하면 안 된다 (읽지 못한 원본을 보관하지 못했거나 저장소를 못 씀)
  //   upgrade: 옛 자료를 바꿨으면(U1 백백시험 단어장, U2 중1로 옮기기, U4 문법 칸, U6·U8·U14 새 시험, U15 오답 졸업) 홈 안내용 (upgradeOf), 아니면 null
  function load() {
    var backend = api.backend;
    var raw;
    try {
      if (!backend) throw new Error("저장소 없음");
      raw = backend.getItem(KEY);
    } catch (e) {
      return { data: createDefault(), problem: "unavailable", safeToSave: false, upgrade: null };
    }
    api.lastRaw = raw; // 다른 창에서 바뀌었는지 알아보려고 기억해 둔다
    if (raw === null || raw === undefined) {
      return { data: createDefault(), problem: null, safeToSave: true, upgrade: null };
    }

    var data = parseJson(raw);
    var problem = shapeProblem(data);
    if (problem) {
      return { data: createDefault(), problem: problem, safeToSave: keepCopy(backend, raw), upgrade: null };
    }
    var report = newReport();
    fillDefaults(data, report);
    return { data: data, problem: null, safeToSave: true, upgrade: upgradeOf(report, raw) };
  }

  // JSON 글을 읽는다. 읽지 못하면 null
  function parseJson(text) {
    try {
      return JSON.parse(text);
    } catch (e) {
      return null;
    }
  }

  // 읽은 자료의 문제: null(정상) | "corrupt"(모양이 틀림) | "newer"(앱보다 새 버전) — 저장된 자료·백업 파일 같이 씀
  function shapeProblem(data) {
    if (!data || typeof data !== "object" || Array.isArray(data) || !hasValidShape(data)) return "corrupt";
    // 버전이 글자("2")여도 숫자로 바꿔 본다
    if (data.version !== undefined && Number(data.version) > VERSION) return "newer";
    return null;
  }

  // 백업 파일 글을 읽는다 (가져오기). 결과: { data, problem: null | "corrupt" | "newer", upgrade }
  // 저장된 자료보다 엄격하게, 단어장마다 words 배열이 있어야 한다. version 1~9 파일을 모두 받는다 (05 문서 2장)
  // upgrade: 옛 파일이라 바꿨으면 홈 안내용 { names, moved, clash, grammar: false, advanced: false, final: false, special: false, graduated: false, rawBefore: null }, 아니면 null
  // 예: "{" → corrupt, { version: 10 } → newer, { books: [{ id: "b" }] } → corrupt
  function parseBackup(text) {
    var data = parseJson(text);
    var problem = backupProblem(data);
    if (problem) return { data: null, problem: problem, upgrade: null };
    var report = newReport();
    fillDefaults(data, report);
    return { data: data, problem: null, upgrade: upgradeOf(report, null) };
  }

  function isObject(x) {
    return !!x && typeof x === "object" && !Array.isArray(x);
  }

  // 날짜 글인지 (기록 시각·마지막 백업 날짜). 예: "2026-11-29T06:30:00.000Z" → true, "어제" → false
  function isDateText(x) {
    return typeof x === "string" && !isNaN(Date.parse(x));
  }

  // 백업 파일 자료의 문제 (11단계 검토 반영: 다른 앱의 JSON이나 속이 깨진 파일로 자료를 지우거나, 가져온 뒤 화면이 멈추지 않게)
  // 새 버전 → "newer". version 숫자, books·attempts 배열, 단어(en 글자, meanings 글자 배열), 기록(객체, 시각, wrongItems 배열,
  // 문법 기록이면 items 배열), 학생(객체), 마지막 백업 날짜(없거나 날짜 글), 문법 칸(없거나 객체, U4),
  // 오답 시험 칸(없거나 객체, U14), 오답 졸업 칸(없거나 객체, U15), 진행도·선물 칸(없거나 객체, U17), 과학 칸(없거나 객체, SC4)이 아니면 → "corrupt"
  // 예: "{}" → corrupt, { name: "my-app", version: "1.0.0" } → corrupt, attempts [null] → corrupt, grammar [] → corrupt
  function backupProblem(data) {
    if (!isObject(data)) return "corrupt";
    if (typeof data.version === "number" && data.version > VERSION) return "newer";
    if (typeof data.version !== "number" || !Array.isArray(data.books) || !Array.isArray(data.attempts)) return "corrupt";
    if (shapeProblem(data)) return "corrupt";
    var booksOk = data.books.every(function (b) {
      return isObject(b) && Array.isArray(b.words) && b.words.every(function (w) {
        return isObject(w) && typeof w.en === "string" && Array.isArray(w.meanings) &&
          w.meanings.every(function (m) { return typeof m === "string"; });
      });
    });
    var attemptsOk = data.attempts.every(function (a) {
      return isObject(a) && isDateText(a.endedAt) && (a.wrongItems === undefined || Array.isArray(a.wrongItems)) &&
        ((a.kind !== "grammar" && a.kind !== "science") || Array.isArray(a.items));
    });
    var studentsOk = data.students === undefined || data.students.every(isObject);
    var backupDateOk = data.lastBackupAt === undefined || data.lastBackupAt === null || isDateText(data.lastBackupAt);
    var grammarOk = data.grammar === undefined || isObject(data.grammar);
    var specialOk = data.specialTests === undefined || isObject(data.specialTests); // U14
    var graduatedOk = data.graduated === undefined || isObject(data.graduated); // U15
    var rewardsOk = data.rewards === undefined || isObject(data.rewards); // U17
    var scienceOk = data.science === undefined || isObject(data.science); // SC4
    return booksOk && attemptsOk && studentsOk && backupDateOk && grammarOk && specialOk && graduatedOk && rewardsOk && scienceOk
      ? null : "corrupt";
  }

  // 백업 파일 이름: 그 날의 현지 날짜 (+ 붙일 말)
  // 예: 2026년 11월 29일 → "단어앱백업_2026-11-29.json"
  //     2026년 12월 18일, "바꾸기전" → "단어앱백업_2026-12-18_바꾸기전.json"
  function backupFileName(date, suffix) {
    function two(n) { return (n < 10 ? "0" : "") + n; }
    var day = date.getFullYear() + "-" + two(date.getMonth() + 1) + "-" + two(date.getDate());
    return "단어앱백업_" + day + (suffix ? "_" + suffix : "") + ".json";
  }

  // 백업 파일 내용 (사람이 열어 봐도 읽을 수 있게 들여쓰기)
  function backupText(data) {
    return JSON.stringify(data, null, 2);
  }

  // 자료 전체를 저장한다. 저장소가 없거나 용량이 꽉 차면 false
  function save(data) {
    try {
      var raw = JSON.stringify(data);
      api.backend.setItem(KEY, raw);
      api.lastRaw = raw;
      return true;
    } catch (e) {
      return false;
    }
  }

  // 마지막으로 불러오거나 저장한 뒤, 다른 창(탭)에서 저장된 자료가 바뀌었으면 true
  // 예: 창 두 개를 열어 두고 한쪽에서 단어장을 만들면, 다른 쪽에서는 true
  function changedElsewhere() {
    try {
      return api.backend.getItem(KEY) !== api.lastRaw;
    } catch (e) {
      return false;
    }
  }

  var api = {
    KEY: KEY,
    VERSION: VERSION,
    backend: defaultBackend(),
    lastRaw: undefined, // 마지막으로 불러오거나 저장한 원문
    createDefault: createDefault,
    load: load,
    save: save,
    changedElsewhere: changedElsewhere,
    newId: newId,
    parseBackup: parseBackup,
    backupFileName: backupFileName,
    backupText: backupText
  };
  return api;
})();
