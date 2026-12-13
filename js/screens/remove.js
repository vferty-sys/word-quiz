// 제거 단계 화면 (S8) — docs/03_MODE_BAEKBAEK.md [3]
// 뜻 하나를 보여 주고, 단어 판(단어장 단어 + 내장 방해 단어)에서 그 뜻의 영어 단어를 모두 누르면 다음 뜻.
//   정답: 초록 + 정답 소리 + 발음. 남은 뜻에 없는 단어면 0.5초 뒤 사라진다(자리는 빈칸으로 남음),
//         아직 다른 뜻이 남은 단어(large: 큰·넓은)는 이번 뜻이 끝날 때까지 초록으로 있다가 원래 색으로
//   오답: 0.4초 흔들림 + 오답 소리 + 하트 하나 감소 (단어는 그대로)
//   뜻의 단어를 다 찾으면 0.8초 뒤 다음 뜻 (그동안 판은 눌리지 않음)
//   하트가 다 없어지면 남은 정답을 초록으로 보여 주고 2초 뒤 결과 화면(실패)
// 판정은 QuizSession.createRemove / press가 하고, 이 화면은 그리기와 시간만 맡는다.

Screens.remove = (function () {
  var QUIT_CONFIRM = "그만할까요? 지금까지 푼 문제는 기록되지 않아요.";
  var FOUND_HIDE = 500;   // 맞게 누른 단어가 사라지기까지
  var NEXT_MEANING = 800; // 뜻의 단어를 다 찾은 뒤 다음 뜻(끝났으면 결과 화면)까지
  var SHAKE = 400;        // 오답 흔들림
  var FAIL_WAIT = 2000;   // 실패한 뒤 남은 정답을 보여 주는 시간

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  var FONT_STEPS = [32, 28, 24, 20]; // 칸 글자 크기(px). 20px 아래로는 줄이지 않는다

  // 판 전체가 보이는 높이에 들어가도록 칸 글자를 32px부터 한 단계씩 줄인다 (03 문서 [3])
  // 20px에서도 넘치면 20px로 두고 판 안에서 세로로 스크롤한다 (뜻과 하트는 늘 보임)
  // 예: 1366×650 창(판 높이 약 400px)에서 칸 15개 → 32px, 단어 30개(36칸) → 24px, 단어 100개(115칸) → 20px + 스크롤
  function fitBoard(board) {
    for (var i = 0; i < FONT_STEPS.length; i++) {
      board.style.fontSize = FONT_STEPS[i] + "px";
      if (board.scrollHeight <= board.clientHeight) return;
    }
  }

  // 예: countText(3, 1) → "이 뜻의 단어 3개 중 1개 찾음"
  function countText(need, found) {
    return "이 뜻의 단어 " + need + "개 중 " + found + "개 찾음";
  }

  function render(container, params) {
    var mode = "baekbaek"; // 제거 단계는 백백시험에만 있다
    var studentId = App.data.currentStudentId;
    var book = Books.find(App.data, params.bookId);
    var screen = el("div", "screen quiz-screen remove-screen");

    if (!book) {
      screen.appendChild(el("p", "notice", "단어장을 찾을 수 없어요"));
      container.appendChild(screen);
      return;
    }

    var bookId = book.id;
    var wasPassed = Progress.of(book, studentId).baekbaek.removePassed;
    var session = QuizSession.createRemove(book.words, Grouping.groupsOf(book), api.rng);
    var clock = api.clock;
    var timers = [];
    var active = true;  // 이 화면을 떠나면 false (남은 예약이 움직이지 않게)
    var locked = false; // 다음 뜻으로 넘어가는 동안, 실패한 뒤에는 true

    // 위쪽: [그만하기] · 진행 · 하트
    var topBar = el("div", "top-bar");
    var quitBtn = el("button", "btn", "그만하기");
    quitBtn.id = "btn-quit";
    var progress = el("div", "progress-text");
    progress.id = "remove-progress";
    var hearts = el("div", "hearts");
    hearts.id = "hearts";
    topBar.appendChild(quitBtn);
    topBar.appendChild(progress);
    topBar.appendChild(hearts);
    screen.appendChild(topBar);
    var top = Deco.quizProgress(progress); // 진행 글 + 막대
    var react = Deco.reactor(screen);       // 오른쪽 아래 친구 반응

    // 가운데: 뜻 + 찾은 개수
    var promptBox = el("div", "remove-prompt");
    var meaning = el("div", "remove-meaning");
    meaning.id = "remove-meaning";
    var count = el("div", "remove-count");
    count.id = "remove-count";
    promptBox.appendChild(meaning);
    promptBox.appendChild(count);
    screen.appendChild(promptBox);

    // 단어 판: 칸 자리는 시도가 끝날 때까지 그대로 (사라진 칸은 빈칸)
    var board = el("div", "board");
    board.id = "board";
    var buttons = {}; // 칸 id → 버튼
    session.tiles.forEach(function (tile) {
      var button = el("button", "tile", tile.word.en);
      button.setAttribute("data-tile", tile.id);
      button.addEventListener("click", function () { press(tile); });
      buttons[tile.id] = button;
      board.appendChild(button);
    });
    screen.appendChild(board);
    container.appendChild(screen);
    fitBoard(board); // 화면에 붙인 뒤에 재야 크기가 나온다
    function later(fn, ms) {
      timers.push(clock.set(function () { if (active) fn(); }, ms));
    }

    function clearTimers() {
      timers.forEach(function (id) { clock.clear(id); });
      timers = [];
    }

    function stopAll() {
      active = false;
      clearTimers();
    }

    // 칸 모양을 시도 상태에 맞춘다: 사라진 칸은 빈칸, 나머지는 원래 색
    function resetTiles() {
      session.tiles.forEach(function (tile) {
        var button = buttons[tile.id];
        button.classList.remove("found", "shake");
        button.classList.toggle("gone", tile.gone);
        button.disabled = tile.gone;
      });
    }

    function showMeaning() {
      clearTimers();
      locked = false;
      var question = QuizSession.current(session);
      top.set("제거 단계 · 뜻", session.index, session.total);
      Deco.hearts(hearts, session);
      meaning.textContent = question.label;
      count.textContent = countText(question.wordIds.length, 0);
      resetTiles();
    }

    function press(tile) {
      if (locked || !active) return;
      // 틀린 단어가 흔들리는 0.4초 동안 그 단어를 또 누른 것은 무시 (더블클릭으로 하트 두 개를 잃지 않게, 사용자 결정)
      if (buttons[tile.id].classList.contains("shake")) return;
      var question = QuizSession.current(session);
      var result = QuizSession.press(session, tile.id);
      if (result.kind === "ignored") return;
      var button = buttons[tile.id];

      if (result.kind === "correct") {
        button.classList.add("found");
        Sound.effect("correct");
        Sound.speak(tile.word.en);
        if (result.gone) {
          later(function () {
            button.classList.add("gone");
            button.disabled = true;
          }, FOUND_HIDE);
        }
        if (result.meaningDone) {
          react.show(true);
          count.textContent = countText(question.wordIds.length, question.wordIds.length);
          locked = true;
          later(function () {
            if (session.finished) finish();
            else showMeaning();
          }, NEXT_MEANING);
        } else {
          count.textContent = countText(question.wordIds.length, session.found.length);
        }
        return;
      }

      // 오답: 흔들림(빨강) + 하트 하나 감소
      Sound.effect("wrong");
      react.show(false);
      Deco.hearts(hearts, session);
      button.classList.add("shake");
      later(function () { button.classList.remove("shake"); }, SHAKE);
      if (result.failed) {
        locked = true;
        result.missing.forEach(function (id) { buttons[id].classList.add("found"); });
        later(finish, FAIL_WAIT);
      }
    }

    // 시도가 끝났다: 기록과 통과 표시를 저장하고 결과 화면으로
    function finish() {
      stopAll();
      var passed = QuizSession.passed(session);
      var attempt = QuizSession.toAttempt(session, { studentId: studentId, bookId: bookId, mode: mode });
      var saved = App.changeAndSave(function () {
        App.data.attempts.push(attempt);
        if (passed) Progress.markPassed(Books.find(App.data, bookId), studentId, mode, "remove");
      });
      App.go("result", {
        bookId: bookId,
        mode: mode,
        stage: "remove",
        passed: passed,
        wrongItems: session.wrongItems,
        newlyOpened: passed && saved && !wasPassed,
        saveMessage: saved ? null : App.saveFailMessage()
      });
    }

    quitBtn.addEventListener("click", function () {
      if (!App.confirm(QUIT_CONFIRM)) return;
      stopAll();
      Sound.stop();
      App.go("testSelect", { bookId: bookId });
    });

    showMeaning();
  }

  var api = {
    render: render,
    fitBoard: fitBoard, // 테스트에서 판 높이를 정해 두고 다시 맞춰 본다
    modes: ["baekbaek"], // 지원하는 시험 (제거 단계는 백백시험에만 있다)
    rng: Math.random, // 테스트에서 정해진 값을 주는 함수로 바꿔 끼운다
    // 시간 예약. 테스트에서 가짜 시계로 바꿔 끼운다
    clock: {
      set: function (fn, ms) { return setTimeout(fn, ms); },
      clear: function (id) { clearTimeout(id); }
    }
  };
  return api;
})();
