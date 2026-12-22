// progress.js — 학생별 진행과 단계 열림 (docs/04_QUIZ_RULES.md 2장 "단계 열림", docs/05_DATA_SCREENS.md 2장)
// 진행은 book.progress[studentId].word에 저장한다.
// 옛 백백시험 진행(baekbaek 칸)은 U1(2026-12-18 백백시험 폐기)부터 쓰지 않는다. 옛 자료에 있으면 지우지 않고 그대로 둔다.

var Progress = (function () {
  function defaults() {
    return {
      word: { flashcardDone: false, mcqPassed: false, hardPassed: false }
    };
  }

  // 학생의 진행. 저장된 것이 없으면 기본값 새 객체 (단어장은 바꾸지 않음)
  function of(book, studentId) {
    return book.progress[studentId] || defaults();
  }

  // 학생의 진행을 단어장에 만들어 두고 돌려준다 (바꿀 때 쓴다)
  function ensure(book, studentId) {
    if (!book.progress[studentId]) book.progress[studentId] = defaults();
    return book.progress[studentId];
  }

  // 단계 하나의 상태: 통과했으면 "passed", 열렸으면 "open", 아니면 "locked"
  function stateOf(passed, opened) {
    if (passed) return "passed";
    return opened ? "open" : "locked";
  }

  // 단계 목록과 상태 (04 문서 2장 "단계 열림")
  // 예: 진행 없음 → [플래시카드 open, 5지선다 locked, 어려운 모드 locked]
  //     플래시카드 끝 → [passed, open, locked]
  //     오답 시험·전체 랜덤 시험 묶음(book.special, U14) → 플래시카드 없이 [5지선다 open, 어려운 모드 locked]
  function stages(book, studentId, mode) {
    var p = of(book, studentId)[mode];
    if (book.special) {
      return [
        { stage: "mcq", label: "5지선다", state: stateOf(p.mcqPassed, true) },
        { stage: "hard", label: "어려운 모드", state: stateOf(p.hardPassed, p.mcqPassed) }
      ];
    }
    return [
      { stage: "flashcard", label: "플래시카드", state: stateOf(p.flashcardDone, true) },
      { stage: "mcq", label: "5지선다", state: stateOf(p.mcqPassed, p.flashcardDone) },
      { stage: "hard", label: "어려운 모드", state: stateOf(p.hardPassed, p.mcqPassed) }
    ];
  }

  // 플래시카드를 끝까지 했다고 표시한다
  function markFlashcardDone(book, studentId, mode) {
    ensure(book, studentId)[mode].flashcardDone = true;
  }

  // 단계 → 통과 표시 이름
  var PASSED_KEY = { mcq: "mcqPassed", hard: "hardPassed" };

  // 단계를 통과했다고 표시한다 (한 번 통과하면 다시 하다 실패해도 그대로 — 04 문서 2장)
  // 예: markPassed(book, "s1", "word", "mcq") → book.progress.s1.word.mcqPassed = true
  function markPassed(book, studentId, mode, stage) {
    ensure(book, studentId)[mode][PASSED_KEY[stage]] = true;
  }

  // 시험의 마지막 단계 (통과하면 시험 완료 ⭐)
  var FINAL_STAGE = { word: "hard" };

  // 단어시험 진행이 하나라도 있으면 true (별 초기화 버튼을 보일지)
  // 예: word { flashcardDone: true } → true, 옛 백백 진행만 있음 → false
  function hasAny(book, studentId) {
    var p = book.progress[studentId];
    if (!p || !p.word) return false;
    return Object.keys(p.word).some(function (k) { return p.word[k] === true; });
  }

  // 학생의 단어시험 진행(별·단계 통과)을 처음으로. 시도 기록(data.attempts)과 옛 백백 진행은 건드리지 않는다
  function reset(book, studentId) {
    ensure(book, studentId).word = defaults().word;
  }

  return { FINAL_STAGE: FINAL_STAGE, hasAny: hasAny, reset: reset, defaults: defaults, of: of, stages: stages, markFlashcardDone: markFlashcardDone, markPassed: markPassed };
})();
