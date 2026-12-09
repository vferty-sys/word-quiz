// books.js — 단어장 만들기·고치기·지우기 (docs/05_DATA_SCREENS.md 2장)
// 모든 함수는 AppData(data)를 직접 바꾼다. 저장(App.save)은 화면에서 부른다.

var Books = (function () {
  // 시험 종류 이름 (홈·단어장 만들기·시험 선택·기록이 같이 쓴다)
  var EXAM_TITLE = { word: "단어시험", baekbaek: "백백시험" };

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

  // 시험 종류 값 맞추기: "baekbaek"이 아니면 모두 단어시험 (2026-11-29 변경, 옛 단어장은 단어시험)
  // 예: examTypeOf("baekbaek") → "baekbaek", examTypeOf(undefined) → "word", examTypeOf("x") → "word"
  function examTypeOf(value) {
    return value === "baekbaek" ? "baekbaek" : "word";
  }

  // 새 단어장을 만들어 data.books에 넣고 돌려준다
  // examType(없어도 됨): "word"(단어시험) | "baekbaek"(백백시험). 만든 뒤에는 바꾸지 않는다
  function create(data, name, rawText, parsedWords, examType) {
    var time = now();
    var book = {
      id: AppStorage.newId(),
      examType: examTypeOf(examType),
      name: name,
      createdAt: time,
      updatedAt: time,
      rawText: rawText,
      words: toWords(parsedWords, null),
      groups: null,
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

  // 단어가 바뀌어 지울 진행(progress, groups)이 있으면 true → 확인 창을 띄운다
  function needsResetConfirm(book, parsedWords) {
    var hasProgress = Object.keys(book.progress).length > 0 || book.groups !== null;
    return hasProgress && wordsChanged(book, parsedWords);
  }

  // 단어장을 고친다. 단어가 바뀌면 진행과 묶음을 처음으로 → { reset: true }
  function update(data, bookId, name, rawText, parsedWords) {
    var book = find(data, bookId);
    var reset = wordsChanged(book, parsedWords);
    book.name = name;
    book.rawText = rawText;
    book.words = toWords(parsedWords, book.words);
    book.updatedAt = now();
    if (reset) {
      book.progress = {};
      book.groups = null;
    }
    return { reset: reset };
  }

  // 단어장을 지운다. 시험 기록(attempts)은 남긴다
  function remove(data, bookId) {
    data.books = data.books.filter(function (b) { return b.id !== bookId; });
  }

  // 새로 만든 단어장이 먼저 오는 새 배열. examType을 주면 그 시험 종류만
  // 예: 단어시험 2개 + 백백 1개 → sorted(data, "baekbaek")는 1개, sorted(data)는 3개
  function sorted(data, examType) {
    var list = examType ? data.books.filter(function (b) { return examTypeOf(b.examType) === examType; }) : data.books.slice();
    return list.sort(function (a, b) {
      if (a.createdAt === b.createdAt) return 0;
      return a.createdAt < b.createdAt ? 1 : -1;
    });
  }

  return {
    EXAM_TITLE: EXAM_TITLE,
    examTypeOf: examTypeOf,
    create: create,
    find: find,
    wordsChanged: wordsChanged,
    needsResetConfirm: needsResetConfirm,
    update: update,
    remove: remove,
    sorted: sorted
  };
})();
