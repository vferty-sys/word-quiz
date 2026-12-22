// 어려운 모드 화면 (S7, 주관식) — docs/02_MODE_WORD.md [3], 채점은 docs/04_QUIZ_RULES.md 4장
// 영→한: 영어를 보고 뜻을 한글로 쓴다 (문제가 나올 때 영어를 읽어 줌)
// 한→영: 뜻을 보고 영어 철자를 쓴다 (단어장에 뜻이 겹치는 단어가 있으면 첫 글자 힌트, 채점 뒤 정답 영어를 읽어 줌)
// Enter 또는 [제출]. 한글 조합 중 Enter와 빈 답은 제출하지 않는다.
//   정답: 초록 → 0.8초 뒤 저절로 다음 (발음 중이면 끝날 때까지, 최대 2초)
//   오답: 빨강 + 내가 쓴 답·정답 + 하트 감소 → [확인]을 눌러야 다음 (하트가 다 없어졌으면 결과 화면)
// AI 채점 도우미(js/ai-check.js)가 설정돼 있으면: 영→한에서 단어장 뜻과 다른 한글 답일 때만 AI에게 묻는다
//   같은 뜻이면 정답(AI 인정 표시), 아니면 오답. AI에게 묻지 못하면 지금처럼 오답 + "부모님 확인 필요" 표시

Screens.hard = (function () {
  var QUIT_CONFIRM = "그만할까요? 지금까지 푼 문제는 기록되지 않아요.";
  // 오답 시험·전체 랜덤 시험은 그만하면 뽑은 단어를 버리고 새로 뽑는다 (U14, 2026-12-22 부모님 결정)
  var QUIT_CONFIRM_SPECIAL = QUIT_CONFIRM + "\n그만하면 새 단어로 다시 뽑아요.";
  var DELAY = 800;     // 정답 뒤 넘어가기까지
  var MAX_WAIT = 2000; // 발음이 끝나지 않아도 넘어가는 때
  var OK_GUARD = 700;  // 틀린 뒤 이 시간 동안은 [확인]이 눌리지 않는다 (정답을 보도록, 사용자 결정)
  var TITLE = "어려운 모드"; // 위 표시
  var WRONG_SCRIPT = "한/영 키를 눌러 바꿔 쓰세요";
  var AI_WAIT = "AI가 같은 뜻인지 확인하고 있어요…";
  var AI_ACCEPTED = "AI가 같은 뜻으로 인정했어요";
  var AI_REVIEW = "AI에게 확인하지 못해 오답으로 했어요. 부모님이 나중에 확인해요";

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
    var title = TITLE;
    var session = QuizSession.createHard(book.words, api.rng, SpecialTests.bonusOf(book)); // 오답 시험·전체 랜덤 시험은 하트 하나 더 (U14)
    var clock = api.clock;
    var timers = [];
    var active = true;       // 이 화면을 떠나면 false
    var locked = false;      // 제출한 뒤 다음 문제가 나오기 전까지 true
    var waitingOk = false;   // 오답 뒤 [확인]을 기다리는 중
    var okReady = false;     // [확인]을 누를 수 있는지 (틀린 뒤 0.7초가 지나면 true)
    var promptDone = true;   // 영→한 문제 발음을 다 읽었는지
    var onPromptDone = null;

    // 위쪽: [그만하기] · 진행 · 하트
    var topBar = el("div", "top-bar");
    var quitBtn = el("button", "btn", "그만하기");
    quitBtn.id = "btn-quit";
    var progress = el("div", "progress-text");
    progress.id = "hard-progress";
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
    screen.appendChild(promptBox);

    var guide = el("p", "answer-guide");
    guide.id = "answer-guide";
    screen.appendChild(guide);

    var answerRow = el("div", "answer-row");
    var input = el("input", "answer-input");
    input.id = "answer-input";
    input.type = "text";
    input.setAttribute("spellcheck", "false");
    input.setAttribute("autocomplete", "off");
    var submitBtn = el("button", "btn btn-primary", "제출");
    submitBtn.id = "btn-submit";
    answerRow.appendChild(input);
    answerRow.appendChild(submitBtn);
    screen.appendChild(answerRow);

    var feedback = el("div", "feedback");
    feedback.id = "feedback";
    screen.appendChild(feedback);

    var okBtn = el("button", "btn btn-primary btn-ok", "확인");
    okBtn.id = "btn-ok";
    okBtn.hidden = true;
    screen.appendChild(okBtn);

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

    function speakPrompt(question) {
      promptDone = false;
      Sound.speak(question.word.en, function () {
        promptDone = true;
        if (onPromptDone) onPromptDone();
      });
    }

    function showQuestion() {
      clearTimers();
      locked = false;
      waitingOk = false;
      okReady = false;
      onPromptDone = null;
      var question = QuizSession.current(session);
      var english = question.direction === "en-ko";

      top.set(title, session.index, session.total);
      Deco.hearts(hearts, session);

      promptBox.innerHTML = "";
      var text = el("div", "prompt-text " + (english ? "prompt-en" : "prompt-ko"), question.prompt);
      text.id = "prompt-text";
      promptBox.appendChild(text);
      if (question.hint) {
        var hintEl = el("span", "prompt-hint", "(" + question.hint + ")");
        hintEl.id = "hint";
        promptBox.appendChild(hintEl);
      }
      if (english && Sound.enabled() && Sound.status() !== "none") {
        var speakBtn = el("button", "btn btn-speak", "🔊");
        speakBtn.setAttribute("aria-label", "발음 듣기");
        // 누를 때 포커스를 가져가지 않게 (입력칸에서 계속 쓸 수 있게)
        speakBtn.addEventListener("mousedown", function (e) { e.preventDefault(); });
        speakBtn.addEventListener("click", function () {
          speakPrompt(question);
          refocus();
        });
        promptBox.appendChild(speakBtn);
      }

      guide.textContent = english ? "뜻을 한글로 쓰세요" : "영어 철자를 쓰세요";
      input.value = "";
      input.readOnly = false;
      input.className = "answer-input";
      input.setAttribute("lang", english ? "ko" : "en");
      submitBtn.disabled = false;
      feedback.innerHTML = "";
      feedback.className = "feedback";
      okBtn.hidden = true;
      input.focus();

      Sound.stop();
      promptDone = true;
      if (english) speakPrompt(question);
    }

    function submit() {
      if (locked || !active) return;
      var text = input.value;
      if (Grader.isBlank(text)) return; // 빈 답(기호만 있는 답 포함)은 제출하지 않는다 (04 문서 4장)

      var question = QuizSession.current(session);

      // 한/영을 안 바꾸고 친 답은 채점하지 않고 알려 준다 (사용자 결정)
      if (Grader.wrongScript(text, question.direction, question.word)) {
        feedback.className = "feedback feedback-warn";
        feedback.textContent = WRONG_SCRIPT;
        input.select();
        return;
      }

      locked = true;
      input.readOnly = true;
      submitBtn.disabled = true;

      // 단어장 뜻과 다른 한글 답이면 AI에게 같은 뜻인지 묻고 나서 채점한다
      if (!QuizSession.grade(question, text) && typeof AiCheck !== "undefined" && AiCheck.canAsk(question, text)) {
        feedback.className = "feedback feedback-wait";
        feedback.textContent = AI_WAIT;
        input.classList.add("checking");
        AiCheck.ask(question.word, text).then(function (verdict) {
          if (!active || QuizSession.current(session) !== question) return; // 그만했거나 이미 넘어갔다
          input.classList.remove("checking");
          feedback.textContent = "";
          if (verdict === "yes") judge(question, text, { correct: true, ai: "accepted" });
          else if (verdict === "no") judge(question, text, { correct: false });
          else judge(question, text, { correct: false, ai: "review" });
        });
        return;
      }
      judge(question, text, null);
    }

    // 채점 결과를 보여 준다. judged: AI 판단 (없으면 단어장 뜻·철자로 채점)
    function judge(question, text, judged) {
      var english = question.direction === "en-ko";
      var result = QuizSession.submit(session, text, judged);
      Deco.hearts(hearts, session);
      Sound.effect(result.correct ? "correct" : "wrong");
      react.show(result.correct);

      if (result.correct) {
        input.classList.add("correct");
        feedback.className = "feedback feedback-correct";
        feedback.textContent = "정답!";
        if (result.ai === "accepted") {
          var note = el("div", "feedback-ai", AI_ACCEPTED + " (단어장 뜻: " + result.expected + ")");
          note.id = "feedback-ai";
          feedback.appendChild(note);
        }
        waitThenNext(question, english);
      } else {
        input.classList.add("wrong");
        feedback.className = "feedback feedback-wrong";
        feedback.appendChild(el("div", "", "내가 쓴 답: " + text.trim()));
        feedback.appendChild(el("div", "feedback-answer", "정답: " + result.expected));
        if (result.ai === "review") {
          var review = el("div", "feedback-ai feedback-review", AI_REVIEW);
          review.id = "feedback-ai";
          feedback.appendChild(review);
        }
        if (!english) Sound.speak(question.word.en);
        waitingOk = true;
        okBtn.hidden = false;
        okBtn.focus();
        later(function () { okReady = true; }, OK_GUARD);
      }
    }

    // 정답 뒤: 0.8초가 지나고 발음도 끝나면 넘어간다 (발음이 끝나지 않아도 2초에는 넘어간다)
    function waitThenNext(question, english) {
      var delayDone = false;
      var speechDone = english ? promptDone : false;
      var moved = false;
      function move() {
        if (moved) return;
        moved = true;
        next();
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
      later(function () { delayDone = true; maybeMove(); }, DELAY);
      later(move, MAX_WAIT);
    }

    function next() {
      clearTimers();
      if (session.finished) finish();
      else showQuestion();
    }

    // 시도가 끝났다: 기록과 통과 표시를 저장하고 결과 화면으로
    function finish() {
      stopAll();
      var passed = QuizSession.passed(session);
      var attempt = QuizSession.toAttempt(session, { studentId: studentId, bookId: bookId, mode: mode });
      var graduated = null; // 오답 시험 어려운 모드를 통과하면 맞힌 단어가 오답에서 졸업한다 (U15, 02 문서 "오답 졸업")
      var reward = null;    // 통과하면 진행도 칸 (U17, js/rewards.js wordPointsFor). 준 칸은 기록에 reward로 남긴다
      var saved = App.changeAndSave(function () {
        if (passed) {
          reward = Rewards.earn(App.data, studentId, Rewards.wordPointsFor(App.data, studentId, attempt, book.special || null));
          attempt.reward = reward.added;
        }
        App.data.attempts.push(attempt);
        if (passed) Progress.markPassed(SpecialTests.findBook(App.data, bookId), studentId, mode, session.stage);
        if (passed && book.special === "wrong") {
          graduated = Records.graduate(App.data, studentId, book.words, attempt);
        }
      });
      // 어려운 모드 통과는 클리어(단어시험 완료, 오답·전체 랜덤 시험 완료): 오늘 처음이면 자동 백업 (U16)
      var autoBackup = saved && passed && session.stage === "hard" ? AutoBackup.run() : null;
      App.go("result", {
        graduated: saved ? graduated : null,
        reward: saved ? reward : null,
        autoBackup: autoBackup,
        bookId: bookId,
        mode: mode,
        stage: session.stage,
        passed: passed,
        wrongItems: session.wrongItems,
        aiItems: session.aiItems,
        newlyOpened: false,
        saveMessage: saved ? null : App.saveFailMessage()
      });
    }

    input.addEventListener("keydown", function (e) {
      if (e.key !== "Enter") return;
      if (e.isComposing || e.keyCode === 229) return; // 한글 조합 중 Enter는 제출이 아니다
      e.preventDefault();
      submit();
    });
    submitBtn.addEventListener("click", submit);

    // [확인]은 click으로만 넘어간다 (Enter로 누르면 브라우저가 click을 보낸다). 다음 입력칸 포커스는 그 뒤에
    okBtn.addEventListener("click", function () {
      if (!waitingOk || !okReady || !active) return;
      waitingOk = false;
      Sound.stop();
      next();
    });

    // 쓰던 곳으로 포커스를 돌려준다 (오답 뒤면 [확인], 아니면 입력칸)
    function refocus() {
      if (waitingOk) okBtn.focus();
      else input.focus();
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
      if (!App.confirm(book.special ? QUIT_CONFIRM_SPECIAL : QUIT_CONFIRM)) {
        refocus();
        return;
      }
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
    clock: {
      set: function (fn, ms) { return setTimeout(fn, ms); },
      clear: function (id) { clearTimeout(id); }
    }
  };
  return api;
})();
