// storage.js — localStorage 읽기/쓰기, 백업 파일 (내보내기 글·파일 이름·가져오기 검사)
// 저장 구조는 docs/05_DATA_SCREENS.md 2장의 AppData를 따른다.
// 브라우저에 이미 Storage라는 이름이 있어서 AppStorage라는 이름을 쓴다.

var AppStorage = (function () {
  var KEY = "wordQuizApp";
  var VERSION = 1;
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
      settings: { ttsOn: true, soundOn: true },
      lastBackupAt: null
    };
  }

  // 옛 자료에서 빠진 필드만 기본값으로 채운다. 있는 값은 건드리지 않는다
  // 예: { settings: { ttsOn: false } } → settings: { ttsOn: false, soundOn: true }
  function fillDefaults(data) {
    var def = createDefault();
    if (data.students === undefined) data.students = def.students;
    if (data.currentStudentId === undefined) {
      data.currentStudentId = data.students.length > 0 ? data.students[0].id : null;
    }
    ["version", "books", "attempts", "settings", "lastBackupAt"].forEach(function (k) {
      if (data[k] === undefined) data[k] = def[k];
    });
    Object.keys(def.settings).forEach(function (k) {
      if (data.settings[k] === undefined) data.settings[k] = def.settings[k];
    });
    data.books.forEach(normalizeBook);
    return data;
  }

  // 단어장 하나를 다듬는다 (옛 자료·백업 파일을 읽을 때)
  // - 시험 종류: "baekbaek"이 아니면(옛 단어장 포함) 단어시험 (2026-11-29 변경)
  // - 학생 진행: 빠진 칸은 기본값 (11단계: 진행 일부가 빠진 백업도 시험 선택 화면이 멈추지 않게)
  // - 묶음: 없는 단어 id·중복 id·빈 묶음·모양이 틀린 묶음을 뺀다
  function normalizeBook(book) {
    if (!book || typeof book !== "object") return;
    if (book.examType !== "baekbaek") book.examType = "word";
    if (!book.progress || typeof book.progress !== "object" || Array.isArray(book.progress)) book.progress = {};
    Object.keys(book.progress).forEach(function (studentId) {
      book.progress[studentId] = fillProgress(book.progress[studentId]);
    });
    book.groups = cleanGroups(book.groups, book.words);
  }

  // 학생 한 명의 진행을 기본 모양(Progress.defaults)으로 채운다. true였던 값만 그대로 둔다
  // 예: { word: { mcqPassed: true } } → word { flashcardDone: false, mcqPassed: true, hardPassed: false } + baekbaek 기본값
  function fillProgress(progress) {
    var result = Progress.defaults();
    var source = progress && typeof progress === "object" ? progress : {};
    Object.keys(result).forEach(function (mode) {
      var have = source[mode] && typeof source[mode] === "object" ? source[mode] : {};
      Object.keys(result[mode]).forEach(function (key) {
        if (have[key] === true) result[mode][key] = true;
      });
    });
    return result;
  }

  // 묶음 다듬기. 단어장에 있는 단어 id만, 처음 나온 것만 남긴다. 남는 묶음이 없으면 null(자동 묶음)
  // 예: [{ label: "큰", wordIds: ["w0", "w0", "zzz"] }, { label: "빈", wordIds: ["zzz"] }] → [{ label: "큰", wordIds: ["w0"] }]
  //     "x"(배열이 아님) → null
  function cleanGroups(groups, words) {
    if (!Array.isArray(groups) || !Array.isArray(words)) return null;
    var known = {};
    words.forEach(function (w) { if (w && w.id) known[w.id] = true; });
    var result = [];
    groups.forEach(function (g) {
      if (!g || typeof g !== "object" || typeof g.label !== "string" || !Array.isArray(g.wordIds)) return;
      var ids = [];
      g.wordIds.forEach(function (id) { if (known[id] && ids.indexOf(id) < 0) ids.push(id); });
      if (ids.length > 0) result.push({ id: g.id, label: g.label, wordIds: ids });
    });
    return result.length > 0 ? result : null;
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

  // 저장된 자료를 읽는다. 원래 키는 절대 덮어쓰지 않는다
  // 결과: { data, problem, safeToSave }
  //   problem: null(정상) | "corrupt"(깨짐) | "newer"(앱보다 새 버전) | "unavailable"(저장소 못 씀)
  //   safeToSave: false면 저장하면 안 된다 (읽지 못한 원본을 보관하지 못했거나 저장소를 못 씀)
  function load() {
    var backend = api.backend;
    var raw;
    try {
      if (!backend) throw new Error("저장소 없음");
      raw = backend.getItem(KEY);
    } catch (e) {
      return { data: createDefault(), problem: "unavailable", safeToSave: false };
    }
    api.lastRaw = raw; // 다른 창에서 바뀌었는지 알아보려고 기억해 둔다
    if (raw === null || raw === undefined) {
      return { data: createDefault(), problem: null, safeToSave: true };
    }

    var data = parseJson(raw);
    var problem = shapeProblem(data);
    if (problem) {
      return { data: createDefault(), problem: problem, safeToSave: keepCopy(backend, raw) };
    }
    return { data: fillDefaults(data), problem: null, safeToSave: true };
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

  // 백업 파일 글을 읽는다 (가져오기). 결과: { data, problem: null | "corrupt" | "newer" }
  // 저장된 자료보다 엄격하게, 단어장마다 words 배열이 있어야 한다
  // 예: "{" → corrupt, { version: 2 } → newer, { books: [{ id: "b" }] } → corrupt
  function parseBackup(text) {
    var data = parseJson(text);
    var problem = backupProblem(data);
    return problem ? { data: null, problem: problem } : { data: fillDefaults(data), problem: null };
  }

  function isObject(x) {
    return !!x && typeof x === "object" && !Array.isArray(x);
  }

  // 날짜 글인지 (기록 시각·마지막 백업 날짜). 예: "2026-11-29T06:30:00.000Z" → true, "어제" → false
  function isDateText(x) {
    return typeof x === "string" && !isNaN(Date.parse(x));
  }

  // 백업 파일 자료의 문제 (11단계 검토 반영: 다른 앱의 JSON이나 속이 깨진 파일로 자료를 지우거나, 가져온 뒤 화면이 멈추지 않게)
  // 새 버전 → "newer". version 숫자, books·attempts 배열, 단어(en 글자, meanings 글자 배열), 기록(객체, 시각, wrongItems 배열),
  // 학생(객체), 마지막 백업 날짜(없거나 날짜 글)가 아니면 → "corrupt"
  // 예: "{}" → corrupt, { name: "my-app", version: "1.0.0" } → corrupt, attempts [null] → corrupt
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
      return isObject(a) && isDateText(a.endedAt) && (a.wrongItems === undefined || Array.isArray(a.wrongItems));
    });
    var studentsOk = data.students === undefined || data.students.every(isObject);
    var backupDateOk = data.lastBackupAt === undefined || data.lastBackupAt === null || isDateText(data.lastBackupAt);
    return booksOk && attemptsOk && studentsOk && backupDateOk ? null : "corrupt";
  }

  // 백업 파일 이름: 그 날의 현지 날짜
  // 예: 2026년 11월 29일 → "단어앱백업_2026-11-29.json"
  function backupFileName(date) {
    function two(n) { return (n < 10 ? "0" : "") + n; }
    return "단어앱백업_" + date.getFullYear() + "-" + two(date.getMonth() + 1) + "-" + two(date.getDate()) + ".json";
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
