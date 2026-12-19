// books.js — 단어장 만들기·고치기·지우기 (docs/05_DATA_SCREENS.md 2장)
// 모든 함수는 AppData(data)를 직접 바꾼다. 저장(App.save)은 화면에서 부른다.

var Books = (function () {
  // 시험 이름 (홈·단어장 만들기·시험 선택이 같이 쓴다). 백백시험은 U1(2026-12-18)에 없앴다
  var EXAM_TITLE = "단어시험";

  // 학년 6개와 과 1~40 (07 문서 1장, U2). 이 순서대로 홈 탭에 보인다
  var GRADES = [
    { id: "m1", label: "중1" }, { id: "m2", label: "중2" }, { id: "m3", label: "중3" },
    { id: "h1", label: "고1" }, { id: "h2", label: "고2" }, { id: "h3", label: "고3" }
  ];
  // 옛 단어장을 옮기고, 학년을 모를 때 쓰는 학년 (아이가 지금 중1, 결정 AA)
  var DEFAULT_GRADE = "m1";
  var LESSON_COUNT = 40;

  // 예: isGrade("h2") → true, isGrade("m4") → false
  function isGrade(x) {
    return GRADES.some(function (g) { return g.id === x; });
  }

  // 예: isLesson(40) → true, isLesson(0) → false, isLesson("3") → false, isLesson(2.5) → false
  function isLesson(x) {
    return typeof x === "number" && x % 1 === 0 && x >= 1 && x <= LESSON_COUNT;
  }

  // 예: gradeLabel("h1") → "고1", 모르는 값 → ""
  function gradeLabel(grade) {
    for (var i = 0; i < GRADES.length; i++) {
      if (GRADES[i].id === grade) return GRADES[i].label;
    }
    return "";
  }

  // 단어장 이름 끝의 과 번호. 없거나 1~40 밖이면 null (옛 단어장을 과에 넣을 때 쓴다, 07 문서 3장)
  // 예: "중2 영어 3과" → 3, "Lesson 12" → 12, "7" → 7, "제5과 " → 5, "기초 단어" → null, "41과" → null
  function lessonOf(name) {
    var m = /(\d+)\s*과?\s*$/.exec(String(name || ""));
    if (!m) return null;
    var n = parseInt(m[1], 10);
    return isLesson(n) ? n : null;
  }

  // 화면에 보이는 단어장 제목: 과가 있으면 학년과 과 "중1 3과", 없으면 이름 (07 문서 2장)
  // 예: { grade: "m1", lesson: 3, name: "3과" } → "중1 3과", { grade: "m1", lesson: null, name: "기초 단어" } → "기초 단어"
  function title(book) {
    if (book && isLesson(book.lesson)) return (gradeLabel(book.grade) || gradeLabel(DEFAULT_GRADE)) + " " + book.lesson + "과";
    return book ? String(book.name || "") : "";
  }

  // 제목 아래에 작게 보일 이름: 과가 있는 단어장에 사람이 붙인 이름이 있을 때만 (07 문서 2장)
  // "3과", "중1 3과"처럼 과 표시뿐인 이름은 보이지 않는다 (옛 단어장 이름이 대부분 이렇다)
  // 예: { lesson: 3, name: "동물 단어" } → "동물 단어", { lesson: 3, name: "3과" } → null, { lesson: null, name: "기초" } → null
  function subName(book) {
    if (!book || !isLesson(book.lesson)) return null;
    var name = String(book.name || "").trim();
    var bare = name.replace(/\s+/g, "");
    if (bare === "" || /^(중[123]|고[123])?제?\d+과$/.test(bare)) return null;
    return name;
  }

  // 그 학년·과 칸에 있는 단어장 (exceptId 단어장은 빼고 본다). 없으면 null
  // 같은 칸에는 단어장을 하나만 둔다 (07 문서 2장)
  function inSlot(data, grade, lesson, exceptId) {
    if (!isLesson(lesson)) return null;
    for (var i = 0; i < data.books.length; i++) {
      var b = data.books[i];
      if (b.id !== exceptId && b.grade === grade && b.lesson === lesson) return b;
    }
    return null;
  }

  function now() {
    return new Date().toISOString();
  }

  // 해석된 단어 목록 → 저장용 Word 목록. 영어(소문자)가 같은 옛 단어가 있으면 그 id를 쓴다
  function toWords(parsedWords, oldWords) {
    var oldIds = {};
    (oldWords || []).forEach(function (w) { oldIds[w.en.toLowerCase()] = w.id; });
    return parsedWords.map(function (w) {
      return {
        id: oldIds[w.en.toLowerCase()] || AppStorage.newId(),
        en: w.en,
        meanings: w.meanings.slice()
      };
    });
  }

  // 단어 목록을 비교용 글로 바꾼다. 줄 순서·뜻 순서·대소문자는 무시한다
  // 단어마다 JSON 글로 만들어서 뜻 속 기호(| 등)가 섞여도 다른 목록을 같다고 보지 않는다
  // 예: [{ en: "Run", meanings: ["운영하다", "달리다"] }] → '["run",["달리다","운영하다"]]'
  function signature(words) {
    return words
      .map(function (w) { return JSON.stringify([w.en.toLowerCase(), w.meanings.slice().sort()]); })
      .sort()
      .join("\n");
  }

  // 새 단어장을 만들어 data.books에 넣고 돌려준다 (시험 종류는 단어시험 하나, 05 문서 2장)
  // grade·lesson(U2): 학년과 과. 없거나 틀리면 중1, 과 없음(null)
  function create(data, name, rawText, parsedWords, grade, lesson) {
    var time = now();
    var book = {
      id: AppStorage.newId(),
      examType: "word",
      grade: isGrade(grade) ? grade : DEFAULT_GRADE,
      lesson: isLesson(lesson) ? lesson : null,
      name: name,
      createdAt: time,
      updatedAt: time,
      rawText: rawText,
      words: toWords(parsedWords, null),
      progress: {}
    };
    data.books.push(book);
    return book;
  }

  function find(data, bookId) {
    for (var i = 0; i < data.books.length; i++) {
      if (data.books[i].id === bookId) return data.books[i];
    }
    return null;
  }

  // 영어 단어나 뜻이 하나라도 바뀌었는지 (05 문서 2장)
  // 예: 줄 순서만 바뀜 → false, 뜻 "도서관" → "서재" → true
  function wordsChanged(book, parsedWords) {
    return signature(book.words) !== signature(parsedWords);
  }

  // 단어가 바뀌어 지울 진행(progress)이 있으면 true → 확인 창을 띄운다
  function needsResetConfirm(book, parsedWords) {
    var hasProgress = Object.keys(book.progress).length > 0;
    return hasProgress && wordsChanged(book, parsedWords);
  }

  // 단어장을 고친다. 단어가 바뀌면 진행을 처음으로 → { reset: true }
  // grade·lesson(U2)을 주면 그 학년·과로 옮긴다 (옮길 칸이 비었는지는 화면에서 먼저 본다)
  // (옛 백백시험 단어장의 같은 뜻 묶음 groups는 U1부터 쓰지 않아서 건드리지 않는다)
  function update(data, bookId, name, rawText, parsedWords, grade, lesson) {
    var book = find(data, bookId);
    var reset = wordsChanged(book, parsedWords);
    if (grade !== undefined) book.grade = isGrade(grade) ? grade : DEFAULT_GRADE;
    if (lesson !== undefined) book.lesson = isLesson(lesson) ? lesson : null;
    book.name = name;
    book.rawText = rawText;
    book.words = toWords(parsedWords, book.words);
    book.updatedAt = now();
    if (reset) book.progress = {};
    return { reset: reset };
  }

  // 단어장을 지운다. 시험 기록(attempts)은 남긴다
  function remove(data, bookId) {
    data.books = data.books.filter(function (b) { return b.id !== bookId; });
  }

  // 그 학년의 과별 단어장 { 3: book, ... } (홈 과 상자에 보이는 것). 한 칸에 여럿이면(생기면 안 됨) 가장 새것
  // 예: 중1에 1과·3과 단어장 → { 1: 1과 단어장, 3: 3과 단어장 }, 과 없는 단어장은 넣지 않는다
  function lessonBooks(data, grade) {
    var byLesson = {};
    sorted(data).forEach(function (book) {
      if (book.grade !== grade || !isLesson(book.lesson) || byLesson[book.lesson]) return;
      byLesson[book.lesson] = book;
    });
    return byLesson;
  }

  // 새로 만든 단어장이 먼저 오는 새 배열
  // 예: 1과(11월 1일), 2과(11월 5일) → [2과, 1과]
  function sorted(data) {
    return data.books.slice().sort(function (a, b) {
      if (a.createdAt === b.createdAt) return 0;
      return a.createdAt < b.createdAt ? 1 : -1;
    });
  }

  return {
    EXAM_TITLE: EXAM_TITLE,
    GRADES: GRADES,
    DEFAULT_GRADE: DEFAULT_GRADE,
    LESSON_COUNT: LESSON_COUNT,
    isGrade: isGrade,
    isLesson: isLesson,
    gradeLabel: gradeLabel,
    lessonOf: lessonOf,
    title: title,
    subName: subName,
    inSlot: inSlot,
    lessonBooks: lessonBooks,
    create: create,
    find: find,
    wordsChanged: wordsChanged,
    needsResetConfirm: needsResetConfirm,
    update: update,
    remove: remove,
    sorted: sorted
  };
})();
