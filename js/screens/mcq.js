// 5지선다 화면 (S6) — docs/02_MODE_WORD.md [2]
// 보기를 누르면 바로 채점하고 [다음]·[확인] 없이 저절로 다음 문제로 넘어간다.
//   정답: 초록 + 정답 소리 → 0.8초 뒤 (발음 중이면 끝날 때까지, 최대 2초)
//   오답: 고른 보기 빨강·정답 초록 + 오답 소리 + 하트 하나 감소 → 2초 뒤 (발음 중이면 최대 3초)
//   하트가 다 없어지면 다음 문제 대신 결과 화면(실패)
// 발음: A형(영→한)은 문제가 나올 때(채점 뒤 아직 읽는 중이면 기다림), B형(한→영)은 채점 뒤 정답 영어

Screens.mcq = (function () {
  var QUIT_CONFIRM = "그만할까요? 지금까지 푼 문제는 기록되지 않아요.";
  // 오답 시험·전체 랜덤 시험은 그만하면 뽑은 단어를 버리고 새로 뽑는다 (U14, 2026-12-22 부모님 결정)
  var QUIT_CONFIRM_SPECIAL = QUIT_CONFIRM + "\n그만하면 새 단어로 다시 뽑아요.";
  var DELAY = { correct: 800, wrong: 2000 };     // 넘어가기까지
  var MAX_WAIT = { correct: 2000, wrong: 3000 }; // 발음이 끝나지 않아도 넘어가는 때
  var CLICK_GUARD = 300; // 새 문제가 나온 뒤 이 시간 동안은 눌러도 무시 (급하게 눌러 읽기 전에 답하는 것 막기, 사용자 결정)
  var TITLE = "5지선다"; // 위 표시

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function render(container, params) {
    var mode = params.mode || "word";
    var studentId = App.data.currentStudentId;
    // 단어장, 또는 오답 시험·전체 랜덤 시험 묶음 (U14)
    var book = SpecialTests.findBook(App.data, params.bookId);
    var screen = el("div", "screen quiz-screen");

    if (!book) {
      screen.appendChild(el("p", "notice", "단어장을 찾을 수 없어요"));
      container.appendChild(screen);
      return;
    }

    var bookId = book.id;
    var wasPassed = Progress.of(book, studentId)[mode].mcqPassed;
    var title = TITLE;
    // 고1~고3 단어장은 고등 내장 단어에서 오답 보기를 고른다 (04 문서 7장, U11)
    // 오답 시험·전체 랜덤 시험은 뽑은 단어의 학년대로, 하트는 하나 더 (U14)
    var session = QuizSession.createMcq(book.words, api.rng, SpecialTests.builtinsFor(book), SpecialTests.bonusOf(book));
    var clock = api.clock;
    var timers = [];
    var active = true;   // 이 화면을 떠나면 false (남은 예약이 움직이지 않게)
    var locked = false;  // 채점한 뒤 다음 문제가 나오기 전까지 true (두 번 눌림 막기)
    var promptDone = true;      // A형 문제 발음을 다 읽었는지
    var onPromptDone = null;    // A형 문제 발음이 끝나면 부를 함수 (채점한 뒤 기다릴 때)

    // 위쪽: [그만하기] · 진행 · 하트
    var topBar = el("div", "top-bar");
    var quitBtn = el("button", "btn", "그만하기");
    quitBtn.id = "btn-quit";
    var progress = el("div", "progress-text");
    progress.id = "mcq-progress";
    var hearts = el("div", "hearts");
    hearts.id = "hearts";
    topBar.appendChild(quitBtn);
    topBar.appendChild(progress);
    topBar.appendChild(hearts);
    screen.appendChild(topBar);
    var top = Deco.quizProgress(progress); // 진행 글 + 막대
    var react = Deco.reactor(screen);       // 오른쪽 아래 친구 반응

    var promptBox = el("div", "prompt");
    promptBox.id = "prompt";
    var optionsBox = el("div", "options");
    optionsBox.id = "options";
    screen.appendChild(promptBox);
    screen.appendChild(optionsBox);
    container.appendChild(screen);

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

    // A형 문제 영어를 읽는다. 다 읽으면 promptDone, 채점 뒤 기다리는 중이면 넘어간다
    function speakPrompt(question) {
      promptDone = false;
      Sound.speak(question.word.en, function () {
        promptDone = true;
        if (onPromptDone) onPromptDone();
      });
    }

    function showQuestion() {
      clearTimers();
      locked = true; // 0.3초 뒤에 풀린다
      later(function () { locked = false; }, CLICK_GUARD);
      onPromptDone = null;
      var question = QuizSession.current(session);
      top.set(title, session.index, session.total);
      Deco.hearts(hearts, session);

      promptBox.innerHTML = "";
      var english = question.direction === "en-ko";
      var text = el("div", "prompt-text " + (english ? "prompt-en" : "prompt-ko"), question.prompt);
      text.id = "prompt-text";
      promptBox.appendChild(text);
      if (english && Sound.enabled() && Sound.status() !== "none") {
        var speakBtn = el("button", "btn btn-speak", "🔊");
        speakBtn.setAttribute("aria-label", "발음 듣기");
        speakBtn.addEventListener("click", function () { speakPrompt(question); });
        promptBox.appendChild(speakBtn);
      }

      optionsBox.innerHTML = "";
      var buttons = question.options.map(function (option, i) {
        var button = el("button", "btn option", option.text);
        button.addEventListener("click", function () { choose(question, buttons, i); });
        optionsBox.appendChild(button);
        return button;
      });

      Sound.stop();
      promptDone = true;
      if (english) speakPrompt(question);
    }

    function choose(question, buttons, index) {
      if (locked || !active) return;
      locked = true;

      var result = QuizSession.choose(session, index);
      var kind = result.correct ? "correct" : "wrong";
      buttons.forEach(function (b) { b.disabled = true; });
      buttons[index].classList.add(kind);
      if (!result.correct) buttons[result.correctIndex].classList.add("correct");
      Deco.hearts(hearts, session);
      Sound.effect(kind);
      react.show(result.correct);

      // 시간이 지나고 발음도 끝나면 넘어간다. 발음이 끝나지 않아도 최대 시간에는 넘어간다
      // A형: 문제 발음이 아직 읽히는 중이면 그것을 기다린다 / B형: 채점 뒤 정답 영어를 읽고 기다린다
      var english = question.direction === "en-ko";
      var delayDone = false;
      var speechDone = english ? promptDone : false;
      var moved = false;
      function move() {
        if (moved) return;
        moved = true;
        clearTimers();
        if (session.finished) finish();
        else showQuestion();
      }
      function maybeMove() {
        if (delayDone && speechDone) move();
      }
      function speechFinished() {
        speechDone = true;
        if (active) maybeMove();
      }
      if (english) {
        if (!speechDone) onPromptDone = speechFinished;
      } else {
        Sound.speak(question.word.en, speechFinished);
      }
      later(function () { delayDone = true; maybeMove(); }, DELAY[kind]);
      later(move, MAX_WAIT[kind]);
    }

    // 시도가 끝났다: 기록과 통과 표시를 저장하고 결과 화면으로
    function finish() {
      stopAll();
      var passed = QuizSession.passed(session);
      var attempt = QuizSession.toAttempt(session, { studentId: studentId, bookId: bookId, mode: mode });
      var reward = null; // 처음 통과하면 진행도 1칸 (U17, js/rewards.js wordPointsFor). 준 칸은 기록에 reward로 남긴다
      var saved = App.changeAndSave(function () {
        if (passed) {
          reward = Rewards.earn(App.data, studentId, Rewards.wordPointsFor(App.data, studentId, attempt, book.special || null));
          attempt.reward = reward.added;
        }
        App.data.attempts.push(attempt);
        if (passed) Progress.markPassed(SpecialTests.findBook(App.data, bookId), studentId, mode, "mcq");
      });
      App.go("result", {
        reward: saved ? reward : null,
        bookId: bookId,
        mode: mode,
        stage: "mcq",
        passed: passed,
        wrongItems: session.wrongItems,
        newlyOpened: passed && saved && !wasPassed,
        saveMessage: saved ? null : App.saveFailMessage()
      });
    }

    // [그만하기] 뒤: 단어장은 시험 선택으로. 오답 시험·전체 랜덤 시험은 뽑은 단어를 버리고 새로 뽑아 시험 선택으로
    // (새로 뽑지 못하거나 저장하지 못하면 홈으로)
    function leaveAfterQuit() {
      if (!book.special) {
        App.go("testSelect", { bookId: bookId });
        return;
      }
      if (!Screens.home.startSpecial(book.special, null, true)) App.go("home");
    }

    quitBtn.addEventListener("click", function () {
      if (!App.confirm(book.special ? QUIT_CONFIRM_SPECIAL : QUIT_CONFIRM)) return;
      stopAll();
      Sound.stop();
      leaveAfterQuit();
    });

    showQuestion();
  }

  var api = {
    render: render,
    modes: ["word"], // 지원하는 시험
    rng: Math.random, // 테스트에서 정해진 값을 주는 함수로 바꿔 끼운다
    // 시간 예약. 테스트에서 가짜 시계로 바꿔 끼운다
    clock: {
      set: function (fn, ms) { return setTimeout(fn, ms); },
      clear: function (id) { clearTimeout(id); }
    }
  };
  return api;
})();
