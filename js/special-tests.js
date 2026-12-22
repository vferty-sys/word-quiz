// special-tests.js — 오답 시험·전체 랜덤 시험 (U14, 2026-12-22 부모님 결정)
// docs/02_MODE_WORD.md "오답 시험·전체 랜덤 시험", docs/04_QUIZ_RULES.md 2장, docs/05_DATA_SCREENS.md 2장 SpecialSet
// 홈 단어시험 칸 아래 두 시험의 단어를 모으고 뽑는다. 화면 코드와 따로 둔다.
// 뽑은 단어 묶음(SpecialSet)은 단어장(WordBook)과 같은 모양이라 시험 선택·5지선다·어려운 모드·결과 화면을 그대로 쓴다.
// 저장: data.specialTests[학생 id] = { wrong: SpecialSet | null, random: SpecialSet | null } (data.books에는 넣지 않는다)

var SpecialTests = (function () {
  var SIZE = 30;        // 한 번에 뽑는 단어 수
  var MIN = 5;          // 이보다 적으면 시험을 볼 수 없다 (단어장 최소 단어 수와 같다, 04 문서 1장)
  var HEART_BONUS = 1;  // 보통 단어시험보다 더 주는 허용 오답·하트 수 (04 문서 2장)

  // 두 시험. id는 늘 같아서 기록(Attempt)의 bookId로 쓴다
  var KINDS = {
    wrong: {
      id: "special-wrong",
      name: "오답 시험",
      empty: "틀린 단어가 " + MIN + "개 이상 있어야 해요"
    },
    random: {
      id: "special-random",
      name: "전체 랜덤 시험",
      empty: "1~40과 단어장에 단어가 " + MIN + "개 이상 있어야 해요"
    }
  };
  var ORDER = ["wrong", "random"];

  // id의 시험 종류. 예: "special-wrong" → "wrong", "abc123" → null
  function kindOfId(id) {
    for (var i = 0; i < ORDER.length; i++) {
      if (KINDS[ORDER[i]].id === id) return ORDER[i];
    }
    return null;
  }

  // 두 시험의 id인지. 예: isId("special-random") → true, isId("b1") → false
  function isId(id) {
    return kindOfId(id) !== null;
  }

  // 시험 이름. 예: nameOf("special-wrong") → "오답 시험", nameOf("b1") → ""
  function nameOf(id) {
    var kind = kindOfId(id);
    return kind ? KINDS[kind].name : "";
  }

  function isHighGrade(grade) {
    return grade === "h1" || grade === "h2" || grade === "h3";
  }

  // 쓸 수 있는 단어 (영어 글이 있고 뜻이 하나 이상)
  function usableWord(w) {
    return !!w && typeof w.en === "string" && w.en.trim() !== "" &&
      Array.isArray(w.meanings) && w.meanings.length > 0;
  }

  // 모든 학년 1~40과 단어장의 단어. 과 없는 "그 밖의 단어장"은 넣지 않는다
  // 같은 영어(소문자)가 여러 단어장에 있으면 가장 최근에 고친(updatedAt) 단어장의 단어 하나만
  // Word = { id, en, meanings, grade(원래 단어장의 학년) }. 순서: 최근에 고친 단어장부터, 단어장 안에서는 단어 순서
  // 예: 중1 1과 [big, run](11월 1일 고침), 중2 3과 [Big, sea](11월 5일 고침)
  //     → [Big(중2), sea(중2), run(중1)]
  function pool(data) {
    var books = data.books.filter(function (b) {
      return !!b && Books.isLesson(b.lesson) && Books.isGrade(b.grade) && Array.isArray(b.words);
    }).slice().sort(function (a, b) {
      var ua = String(a.updatedAt || a.createdAt || "");
      var ub = String(b.updatedAt || b.createdAt || "");
      if (ua !== ub) return ua < ub ? 1 : -1;
      return String(a.id) < String(b.id) ? -1 : String(a.id) > String(b.id) ? 1 : 0;
    });
    var seen = {};
    var out = [];
    books.forEach(function (book) {
      book.words.forEach(function (w) {
        if (!usableWord(w)) return;
        var key = w.en.trim().toLowerCase();
        if (seen[key]) return;
        seen[key] = true;
        out.push({ id: w.id, en: w.en, meanings: w.meanings.slice(), grade: book.grade });
      });
    });
    return out;
  }

  // 오답 시험 후보: 위 단어 가운데 틀린 적 있는 단어, 오답노트 순서(많이 틀린 순 → 최근에 틀린 순 → 영어 순)
  // 틀린 횟수는 오답노트처럼 모든 기록의 틀린 단어를 영어(소문자)로 합쳐 센다 (js/records.js wrongNote)
  // 예: big 3번, run 1번 틀림, sea는 안 틀림 → [big, run]
  //     지운 단어장에만 있던 단어(1~40과 단어장에 없음) → 넣지 않음
  function wrongWords(data) {
    var byKey = {};
    pool(data).forEach(function (w) { byKey[w.en.trim().toLowerCase()] = w; });
    var out = [];
    Records.wrongNote(data).forEach(function (entry) {
      var w = byKey[entry.en.trim().toLowerCase()];
      if (w) out.push(w);
    });
    return out;
  }

  // 시험의 후보 단어 전체 (뽑기 전)
  function candidates(data, kind) {
    return kind === "wrong" ? wrongWords(data) : pool(data);
  }

  // 후보 단어 수. 예: 틀린 단어 12개 → count(data, "wrong") = 12
  function count(data, kind) {
    return candidates(data, kind).length;
  }

  // 후보가 MIN(5)개 이상이면 볼 수 있다
  function canStart(data, kind) {
    return count(data, kind) >= MIN;
  }

  // 단어를 뽑는다. 오답 시험은 앞에서부터 30개, 전체 랜덤 시험은 겹치지 않게 무작위 30개 (Fisher–Yates)
  // 후보가 30개보다 적으면 모두
  // 예: 틀린 단어 40개 → 많이 틀린 순 30개, 1~40과 단어 200개 → 무작위 30개, 단어 12개 → 12개 모두(순서만 섞임)
  function draw(data, kind, rng) {
    var list = candidates(data, kind);
    if (kind === "random") list = Random.shuffle(list, rng);
    return list.slice(0, SIZE);
  }

  // 뽑은 단어로 새 묶음을 만든다. 플래시카드가 없어서 처음부터 5지선다가 열려 있다
  function makeSet(kind, words, studentId, nowIso) {
    var progress = {};
    progress[studentId] = { word: { flashcardDone: true, mcqPassed: false, hardPassed: false } };
    return {
      id: KINDS[kind].id,
      special: kind,
      examType: "word",
      grade: null,
      lesson: null,
      name: KINDS[kind].name,
      createdAt: nowIso,
      updatedAt: nowIso,
      words: words,
      progress: progress
    };
  }

  // 학생의 지금 묶음. 없으면 null
  function current(data, studentId, kind) {
    var mine = data.specialTests && data.specialTests[studentId];
    return mine && mine[kind] ? mine[kind] : null;
  }

  // 어려운 모드까지 통과한 묶음인지 (다음에 누르면 새로 뽑는다)
  function completed(set, studentId) {
    return !!set && Progress.of(set, studentId).word.hardPassed === true;
  }

  // 이어서 할 묶음인지: 5지선다는 통과했고 어려운 모드는 아직. 뽑은 단어는 이때만 남긴다 (2026-12-22 부모님 결정)
  // 예: 5지선다만 통과 → true / 막 뽑았거나 5지선다를 아직 통과 못 함 → false / 어려운 모드까지 통과 → false
  function going(set, studentId) {
    if (!set) return false;
    var p = Progress.of(set, studentId).word;
    return p.mcqPassed === true && p.hardPassed !== true;
  }

  // 묶음을 버린다: 시험 중 [그만하기]를 누르면 다음에는 새 단어로 뽑는다 (2026-12-22 부모님 결정)
  // 자료(data)를 바꾸므로 App.changeAndSave 안에서 부른다. 예: discard(data, "s1", "random") → specialTests.s1.random = null
  function discard(data, studentId, kind) {
    var mine = data.specialTests && data.specialTests[studentId];
    if (mine && mine[kind]) mine[kind] = null;
  }

  // 시험을 시작한다: 이어서 할 묶음(5지선다 통과, 어려운 모드 차례)이면 그것을, 아니면 새로 뽑아 저장한다
  // 자료(data)를 바꾸므로 App.changeAndSave 안에서 부른다. 후보가 MIN개보다 적어 뽑지 못하면 null (자료는 그대로)
  // 예: 처음 → 새로 뽑음 / 5지선다를 아직 통과 못 한 묶음 → 새로 뽑음 / 5지선다만 통과한 묶음 → 그 묶음 / 어려운 모드 통과한 묶음 → 새로 뽑음
  function start(data, studentId, kind, rng, nowIso) {
    var set = current(data, studentId, kind);
    if (going(set, studentId)) return set;
    var words = draw(data, kind, rng);
    if (words.length < MIN) return null;
    if (!data.specialTests || typeof data.specialTests !== "object") data.specialTests = {};
    if (!data.specialTests[studentId]) data.specialTests[studentId] = { wrong: null, random: null };
    set = makeSet(kind, words, studentId, nowIso);
    data.specialTests[studentId][kind] = set;
    return set;
  }

  // id로 지금 학생의 묶음을 찾는다. 예: find(data, "special-wrong") → 오답 시험 묶음 또는 null
  function find(data, id) {
    var kind = kindOfId(id);
    return kind ? current(data, data.currentStudentId, kind) : null;
  }

  // 시험 화면에서 쓰는 찾기: 단어장 id면 단어장, 두 시험의 id면 그 묶음
  function findBook(data, id) {
    return Books.find(data, id) || find(data, id);
  }

  // 더 줄 허용 오답·하트 수. 예: 오답 시험 묶음 → 1, 보통 단어장 → 0
  function bonusOf(book) {
    return book && book.special ? HEART_BONUS : 0;
  }

  // 5지선다 내장 단어 오답 보기 목록 (04 문서 7장)
  // 보통 단어장: 그 학년대로. 묶음: 뽑은 단어가 모두 고1~고3에서 왔으면 고등, 모두 중1~중3이면 중학, 섞였으면 둘 다
  // 예: 고1 3과 단어장 → 고등 목록, 묶음 [중1 10개, 고2 20개] → 중학 + 고등
  function builtinsFor(book) {
    if (!book || !book.special) return BuiltinWords.forGrade(book ? book.grade : null);
    var high = 0;
    var middle = 0;
    book.words.forEach(function (w) {
      if (isHighGrade(w.grade)) high++;
      else middle++;
    });
    if (high === 0) return BuiltinWords.forGrade("m1");
    if (middle === 0) return BuiltinWords.forGrade("h1");
    return BuiltinWords.forGrade("m1").concat(BuiltinWords.forGrade("h1"));
  }

  // 묶음의 학년별 단어 수 글. 예: [중1 12개, 중2 18개] → "중1 12개 · 중2 18개"
  function gradeText(set) {
    var counts = {};
    set.words.forEach(function (w) { counts[w.grade] = (counts[w.grade] || 0) + 1; });
    return Books.GRADES.filter(function (g) { return counts[g.id]; })
      .map(function (g) { return g.label + " " + counts[g.id] + "개"; })
      .join(" · ");
  }

  return {
    SIZE: SIZE,
    MIN: MIN,
    HEART_BONUS: HEART_BONUS,
    KINDS: KINDS,
    ORDER: ORDER,
    kindOfId: kindOfId,
    isId: isId,
    nameOf: nameOf,
    pool: pool,
    wrongWords: wrongWords,
    count: count,
    canStart: canStart,
    draw: draw,
    current: current,
    completed: completed,
    going: going,
    discard: discard,
    start: start,
    find: find,
    findBook: findBook,
    bonusOf: bonusOf,
    builtinsFor: builtinsFor,
    gradeText: gradeText
  };
})();
