// 과학 레슨 시험 화면 (S24, SC4) — docs/science/S4_QUIZ_RULES.md 1~3장
// 한 문제씩 (문법 시험과 같은 흐름): 위에 [그만하기] · "과학 시험 3 / 5" · 진행 막대, 문제 유형(5지선다·OX·단답)
//   5지선다: 보기 앞에 ①~⑤, 섞은 보기 (fixedOrder면 그대로). 그림이 있으면 문제 아래에 (누르면 크게), statements는 <보기> 상자
//   OX: 큰 [⭕ 맞아요] [❌ 틀려요]
//   단답: 입력칸 (Enter 또는 [제출], 한글 조합 중 Enter와 빈 답은 제출하지 않는다). 띄어쓰기는 보지 않는다
//   정답: 초록 + 정답 소리 → 0.8초 뒤 저절로 다음
//   오답: 빨강 + 내 답·정답·해설 → [확인]을 눌러야 다음 (0.7초 동안은 눌리지 않는다)
// 다 풀면 결과 화면으로. 중간에 그만두면 기록하지 않는다 (S4 3장)
//   저장 (SC5, js/science-quiz.js record): 기록 목록(kind "science"), 출제 기록, 점수, 틀린 문제는 오답 목록
//   진행도 칸 (js/rewards.js sciencePointsFor): 처음 통과 1칸, ⭐ 레슨 다시 통과 1칸(7일 쉼), 오답 다시 풀기를 다 맞히면 1칸
//   통과(5문제 다 맞힘)는 클리어: 오늘 처음이면 자동 백업 (U16). 오답 다시 풀기는 클리어가 아니다
// 하트는 없다: 5문제를 끝까지 푼다 (2026-12-23 부모님 결정)
// 오답 다시 풀기(retry): 그 레슨 오답 목록에서 최대 10문제. 출제 기록과 점수는 그대로, 맞힌 문제는 오답에서 빠진다 (S4 5장)
// (SC6) 중단원 시험 (params.chapterId, S4 6장): 레슨을 모두 ⭐ 통과한 중단원만. 레슨마다 고르게 10문제, 위에 "중단원 시험 3 / 10"
//   그만두면 단원 화면으로. 끝나면 80점 이상 🏆, 처음 통과 2칸·🏆 다시 통과 1칸(7일 쉼), 통과는 클리어(자동 백업)
//   틀린 문제는 그 문제의 레슨 오답 목록에 더한다 (2026-12-23 부모님 결정)
// (SC7) 종합 시험 (params.level "final", chapterIds, S4 7장): 🏆 중단원을 3개 이상 고른 것. 25문제(5지선다 20·단답 5), 위에 "종합 시험 3 / 25"
//   그만두면 중단원 고르기 화면으로(고른 것 그대로). 90점 이상이면 고른 중단원 모두 👑, 진행도 2칸, 통과는 클리어(자동 백업)
//   틀린 문제는 그 문제의 중단원 종합 오답에 따로 모은다. 종합 오답 다시 풀기는 중단원 하나씩 ({ level: "final", chapterId, retry: true })
// params = { lessonId, retry(오답 다시 풀기), from("wrongNote": 오답노트에서 옴, 없으면 레슨 화면) } 또는 { chapterId }
//          또는 { level: "final", chapterIds } 또는 { level: "final", chapterId, retry: true }

Screens.scienceTest = (function () {
  var QUIT_CONFIRM = "그만할까요? 지금까지 푼 문제는 기록되지 않아요.";
  var TITLE = "과학 시험";
  var RETRY_TITLE = "과학 오답 다시 풀기";
  var CHAPTER_TITLE = "중단원 시험";
  var FINAL_TITLE = "종합 시험";
  var FINAL_RETRY_TITLE = "종합 오답 다시 풀기";
  var FINAL_LOCKED = "종합 시험은 중단원 시험을 통과(🏆)한 중단원을 3개 이상 골라야 볼 수 있어요";
  var DELAY = 800;        // 정답 뒤 넘어가기까지
  var CLICK_GUARD = 300;  // 새 문제가 나온 뒤 이 시간 동안은 보기를 눌러도 무시
  var OK_GUARD = 700;     // 틀린 뒤 이 시간 동안은 [확인]이 눌리지 않는다
  var SHORT_GUIDE = "띄어쓰기는 보지 않아요 · 다 쓰면 Enter";

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  // 빈칸(___)을 밑줄 칸으로 바꾼 한 줄 (**굵게**·==형광펜==도 바꾼다)
  // 예: "끓는 온도를 ___(이)라고 한다." → "끓는 온도를 " + [밑줄 칸] + "(이)라고 한다."
  function sentence(line, className) {
    var p = el("p", className);
    String(line).split("___").forEach(function (part, i) {
      if (i > 0) {
        var blank = el("span", "blank", "\u00a0");
        blank.setAttribute("aria-label", "빈칸");
        p.appendChild(blank);
      }
      Screens.scienceCards.appendMarked(p, part);
    });
    return p;
  }

  // 문제 하나를 그린다 (시험·결과 같이 씀): 지시문 → <보기> 상자 → 문장 → 그림
  // big: 시험 화면처럼 크게 / 아니면 결과 목록용으로 작게
  function questionView(q, big) {
    var box = el("div", "gq sq" + (big ? " gq-big" : ""));
    box.appendChild(sentence(q.instruction || "", "gq-instruction"));
    if (Array.isArray(q.statements) && q.statements.length) {
      var st = el("div", "sq-statements");
      st.appendChild(el("p", "sq-statements-title", "<보기>"));
      q.statements.forEach(function (line) { st.appendChild(sentence(line, "sq-statement")); });
      box.appendChild(st);
    }
    if (q.text) {
      String(q.text).split("\n").forEach(function (line) {
        if (line.trim() !== "") box.appendChild(sentence(line, "gq-text"));
      });
    }
    if (q.figure && q.figure.src) {
      var fig = el("figure", "sci-figure sq-figure");
      fig.appendChild(Screens.scienceCards.zoomableImage(q.figure.src, q.figure.alt, q.figure.caption));
      fig.appendChild(el("figcaption", "sci-figure-caption", "그림을 누르면 크게 볼 수 있어요"));
      box.appendChild(fig);
    }
    return box;
  }

  function render(container, params) {
    params = params || {};
    var studentId = App.data.currentStudentId;
    var hasScience = typeof Science !== "undefined";
    var isFinal = params.level === "final";                 // 종합 시험·종합 오답 다시 풀기 (SC7)
    var finalTest = isFinal && !params.retry;               // 여러 중단원을 고른 종합 시험
    var finalIds = finalTest && Array.isArray(params.chapterIds) ? params.chapterIds : [];
    var finalChapterId = isFinal && !finalTest ? params.chapterId : null; // 종합 오답 다시 풀기의 중단원
    var chapterId = !isFinal && typeof params.chapterId === "string" ? params.chapterId : null; // 중단원 시험 (SC6)
    var chapterFound = chapterId && hasScience ? Science.findChapter(chapterId) : null;
    var found = !chapterId && !isFinal && hasScience ? Science.findLesson(params.lessonId) : null;
    var screen = el("div", "screen quiz-screen science-test" + (chapterId ? " science-chapter-test-screen" : "") +
      (isFinal ? " grammar-test-final science-final-test" : ""));
    var retry = !chapterId && !!params.retry;
    var fromNote = params.from === "wrongNote";
    var chapterOpen = !!chapterFound && ScienceQuiz.chapterStatus(App.data, studentId, chapterId).open;
    var finalOk = finalTest && hasScience && ScienceQuiz.finalReady(App.data, studentId, finalIds);
    var items;
    if (finalTest) {
      items = finalOk ? ScienceQuiz.buildFinalTest(finalIds, ScienceQuiz.peek(App.data, studentId).final.history, api.rng) : [];
    } else if (isFinal) {
      items = hasScience ? ScienceQuiz.buildFinalRetry(App.data, studentId, finalChapterId, api.rng) : [];
    } else if (chapterId) {
      var histories = {};
      ScienceQuiz.chapterLessons(chapterId).forEach(function (l) {
        histories[l.id] = ScienceQuiz.historyOf(App.data, studentId, l.id);
      });
      items = chapterOpen ? ScienceQuiz.buildChapterTest(chapterId, histories, api.rng) : [];
    } else {
      items = !found || !Science.isOpen(found.lesson) ? []
        : retry ? ScienceQuiz.buildRetry(App.data, studentId, found.lesson.id, api.rng)
        : ScienceQuiz.buildTest(found.lesson.id, ScienceQuiz.historyOf(App.data, studentId, found.lesson.id), api.rng);
    }

    // 그만두거나 돌아갈 곳: 중단원 시험은 단원 화면, 종합 시험은 중단원 고르기(고른 것 그대로), 종합 오답은 오답노트,
    // 오답노트에서 왔으면 오답노트 [과학] 칸, 아니면 레슨 화면
    function goBack() {
      if (finalTest) App.go("scienceFinal", { chapterIds: finalIds });
      else if (isFinal) App.go("wrongNote", { tab: "science" });
      else if (chapterFound) App.go("scienceUnit", { unitId: chapterFound.unit.id });
      else if (fromNote) App.go("wrongNote", { tab: "science" });
      else if (found) App.go("scienceLesson", { lessonId: found.lesson.id });
      else App.go("scienceHome");
    }

    if (items.length === 0) {
      screen.appendChild(el("p", "notice", finalTest ? FINAL_LOCKED
        : isFinal ? "이 중단원에는 다시 풀 종합 틀린 문제가 없어요"
        : chapterId
        ? (!chapterFound ? "과학 중단원을 찾을 수 없어요" : !chapterOpen ? "중단원 시험은 레슨을 모두 ⭐ 통과하면 열려요" : "이 중단원에는 낼 문제가 없어요")
        : !found ? "과학 레슨을 찾을 수 없어요"
        : retry ? "이 레슨에는 다시 풀 틀린 문제가 없어요" : "이 레슨에는 낼 문제가 없어요"));
      var backBtn = el("button", "btn", "돌아가기");
      backBtn.id = "btn-back";
      backBtn.addEventListener("click", goBack);
      screen.appendChild(backBtn);
      container.appendChild(screen);
      return;
    }

    var lessonId = found ? found.lesson.id : null;
    var startedAt = new Date().toISOString();
    var results = [];       // { item, given, correct }
    var index = 0;
    var clock = api.clock;
    var timers = [];
    var active = true;      // 이 화면을 떠나면 false
    var locked = false;     // 채점한 뒤 다음 문제가 나오기 전까지 true
    var waitingOk = false;  // [확인]을 기다리는 중
    var okReady = false;

    // 위쪽: [그만하기] · 진행 (과학 시험 3 / 5)
    var topBar = el("div", "top-bar");
    var quitBtn = el("button", "btn", "그만하기");
    quitBtn.id = "btn-quit";
    var progress = el("div", "progress-text");
    progress.id = "science-progress";
    topBar.appendChild(quitBtn);
    topBar.appendChild(progress);
    screen.appendChild(topBar);
    var top = Deco.quizProgress(progress);
    var react = Deco.reactor(screen);

    var typeChip = el("div", "gq-type");
    typeChip.id = "sq-type";
    screen.appendChild(typeChip);
    var questionBox = el("div", "gq-box");
    questionBox.id = "sq-question";
    screen.appendChild(questionBox);

    var optionsBox = el("div", "options science-options");
    optionsBox.id = "options";
    screen.appendChild(optionsBox);

    var guide = el("p", "answer-guide");
    guide.id = "answer-guide";
    screen.appendChild(guide);
    var answerRow = el("div", "answer-row");
    var input = el("input", "answer-input science-input");
    input.id = "answer-input";
    input.type = "text";
    input.setAttribute("lang", "ko");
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
      Screens.scienceCards.closeZoom();
    }

    function showQuestion() {
      clearTimers();
      Screens.scienceCards.closeZoom();
      var item = items[index];
      var q = item.question;
      locked = q.type !== "short"; // 보기·OX는 0.3초 뒤에 풀린다
      if (locked) later(function () { locked = false; }, CLICK_GUARD);
      waitingOk = false;
      okReady = false;
      top.set(finalTest ? FINAL_TITLE : isFinal ? FINAL_RETRY_TITLE : chapterId ? CHAPTER_TITLE : retry ? RETRY_TITLE : TITLE,
        index, items.length);
      typeChip.textContent = ScienceQuiz.TYPE_LABEL[q.type];
      typeChip.className = "gq-type sq-type-" + q.type;
      questionBox.innerHTML = "";
      questionBox.setAttribute("data-question", q.id);
      questionBox.appendChild(questionView(q, true));
      feedback.innerHTML = "";
      feedback.className = "feedback";
      okBtn.hidden = true;

      optionsBox.innerHTML = "";
      var typing = q.type === "short";
      optionsBox.hidden = typing;
      guide.hidden = !typing;
      answerRow.hidden = !typing;
      if (q.type === "mc") {
        // 보기가 모두 짧으면 두 줄로 (긴 문장 보기는 한 줄에 하나)
        var long = item.options.some(function (o) { return String(o).length > 12; });
        optionsBox.className = "options science-options" + (long ? "" : " two-columns");
        var buttons = item.options.map(function (option, i) {
          var button = el("button", "btn option");
          button.appendChild(el("span", "sq-num", ScienceQuiz.CIRCLED[i]));
          button.appendChild(document.createTextNode(" " + option));
          button.setAttribute("data-index", String(i));
          button.addEventListener("click", function () { choose(item, buttons, i); });
          optionsBox.appendChild(button);
          return button;
        });
        return;
      }
      if (q.type === "ox") {
        optionsBox.className = "options science-options sq-ox";
        var pair = [true, false].map(function (v) {
          var button = el("button", "btn option sq-ox-btn " + (v ? "sq-o" : "sq-x"));
          button.id = v ? "btn-ox-o" : "btn-ox-x";
          button.setAttribute("aria-label", v ? "O 맞아요" : "X 틀려요");
          button.appendChild(el("span", "sq-ox-mark", v ? "⭕" : "❌"));
          button.appendChild(el("span", "sq-ox-word", v ? "맞아요" : "틀려요"));
          button.addEventListener("click", function () { chooseOx(item, pair, v); });
          optionsBox.appendChild(button);
          return button;
        });
        return;
      }
      guide.textContent = SHORT_GUIDE;
      input.value = "";
      input.readOnly = false;
      input.className = "answer-input science-input";
      submitBtn.disabled = false;
      input.focus();
    }

    // 5지선다: 고른 보기를 바로 채점한다
    function choose(item, buttons, i) {
      if (locked || !active) return;
      locked = true;
      var ok = ScienceQuiz.grade(item, i);
      results.push({ item: item, given: i, correct: ok });
      buttons.forEach(function (b) { b.disabled = true; });
      buttons[i].classList.add(ok ? "correct" : "wrong");
      if (!ok) buttons[item.answer].classList.add("correct");
      show(item, ok, i);
    }

    // OX: 고른 쪽을 바로 채점한다
    function chooseOx(item, pair, v) {
      if (locked || !active) return;
      locked = true;
      var ok = ScienceQuiz.grade(item, v);
      results.push({ item: item, given: v, correct: ok });
      pair.forEach(function (b) { b.disabled = true; });
      pair[v ? 0 : 1].classList.add(ok ? "correct" : "wrong");
      if (!ok) pair[item.question.answer ? 0 : 1].classList.add("correct");
      show(item, ok, v);
    }

    // 단답: 쓴 답을 채점한다 (빈 답은 제출하지 않는다)
    function submit() {
      if (locked || !active || waitingOk) return;
      var text = input.value;
      if (text.trim() === "") return;
      var item = items[index];
      locked = true;
      input.readOnly = true;
      submitBtn.disabled = true;
      var ok = ScienceQuiz.grade(item, text);
      results.push({ item: item, given: text.trim(), correct: ok });
      input.classList.add(ok ? "correct" : "wrong");
      show(item, ok, text);
    }

    // 채점 결과: 정답이면 잠깐 뒤 다음, 오답이면 내 답·정답·해설을 보여 주고 [확인]
    function show(item, ok, given) {
      var q = item.question;
      if (ok) {
        Sound.effect("correct");
        react.show(true);
        feedback.className = "feedback feedback-correct";
        feedback.textContent = "정답!";
        later(next, DELAY);
        return;
      }
      Sound.effect("wrong");
      react.show(false);
      feedback.className = "feedback feedback-wrong";
      feedback.appendChild(el("div", "", "내 답: " + ScienceQuiz.givenText(item, given)));
      feedback.appendChild(el("div", "feedback-answer", "정답: " + ScienceQuiz.answerText(item)));
      if (q.explanation) {
        var explain = el("div", "feedback-explain");
        explain.id = "feedback-explain";
        explain.appendChild(document.createTextNode("해설: "));
        Screens.scienceCards.appendMarked(explain, q.explanation);
        feedback.appendChild(explain);
      }
      waitingOk = true;
      okBtn.hidden = false;
      okBtn.focus();
      later(function () { okReady = true; }, OK_GUARD);
    }

    function next() {
      clearTimers();
      index++;
      if (index >= items.length) finish();
      else showQuestion();
    }

    // 다 풀었다: 기록·출제 기록·점수·오답·진행도 칸을 저장하고 결과 화면으로
    function finish() {
      stopAll();
      var attempt = ScienceQuiz.toAttempt({
        studentId: studentId,
        lessonId: lessonId,
        level: isFinal ? "final" : null,
        chapterId: isFinal ? finalChapterId : chapterId,
        chapterIds: finalIds,
        retry: retry,
        startedAt: startedAt,
        endedAt: new Date().toISOString(),
        results: results
      });
      var reward = null; // 준 칸은 기록에 reward로 남긴다 (다음 칸 계산에 쓴다, U17과 같다)
      var saved = App.changeAndSave(function () {
        reward = Rewards.earn(App.data, studentId, Rewards.sciencePointsFor(App.data, studentId, attempt));
        attempt.reward = reward.added;
        ScienceQuiz.record(App.data, attempt, api.now());
      });
      var autoBackup = saved && !retry && attempt.result === "pass" ? AutoBackup.run() : null;
      App.go("scienceResult", {
        lessonId: lessonId,
        level: isFinal ? "final" : null,
        chapterId: isFinal ? finalChapterId : chapterId,
        chapterIds: finalIds,
        retry: retry,
        from: params.from,
        attemptId: attempt.id,
        startedAt: startedAt,
        endedAt: attempt.endedAt,
        results: results,
        reward: saved && reward && (reward.added > 0 || reward.capped) ? reward : null,
        autoBackup: autoBackup,
        saved: saved,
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
    okBtn.addEventListener("click", function () {
      if (!waitingOk || !okReady || !active) return;
      waitingOk = false;
      next();
    });
    quitBtn.addEventListener("click", function () {
      if (!App.confirm(QUIT_CONFIRM)) {
        if (waitingOk) okBtn.focus();
        else if (!answerRow.hidden) input.focus();
        return;
      }
      stopAll();
      goBack();
    });

    showQuestion();
  }

  var api = {
    render: render,
    questionView: questionView,
    rng: Math.random, // 테스트에서 정해진 값을 주는 함수로 바꿔 끼운다
    now: function () { return new Date().getTime(); }, // 출제 기록 시각 (테스트에서 바꿔 끼운다)
    clock: {
      set: function (fn, ms) { return setTimeout(fn, ms); },
      clear: function (id) { clearTimeout(id); }
    }
  };
  return api;
})();
