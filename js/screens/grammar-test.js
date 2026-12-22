// 문법 시험 화면 (S16, U4) — docs/08_MODE_GRAMMAR.md 4·5·6장, grammar/README.md 3·5·6장
// 한 문제씩: 객관식은 보기 버튼, 주관식·영작은 입력칸 (Enter 또는 [제출], 한글 조합 중 Enter와 빈 답은 제출하지 않는다)
//   정답: 초록 + 정답 소리 → 0.8초 뒤 저절로 다음
//   오답: 빨강 + 내 답·정답·해설 → [확인]을 눌러야 다음 (해설을 읽도록. 0.7초 동안은 눌리지 않는다)
//   영작이 모범답안과 다름 (U5, 09 문서 2·4장): AI 채점 도우미가 켜져 있으면 서버에 묻는다 ("AI 선생님이 영작을 보고 있어요…")
//     AI가 맞다고 함 → 정답 + "AI 인정" + AI 의견·모범답안 → 3초 뒤 저절로 다음 (읽을 시간)
//     AI가 틀렸다고 함 → 오답 + AI 의견·모범답안·해설 → [확인]
//     묻지 못함(꺼짐·한도·시간 초과) 또는 도우미를 안 켬 → "채점 보류" + 모범답안·해설 → [확인] (부모님이 결과·기록 화면에서 판정)
// 주관식·영작 답에 한글이 있으면 채점하지 않고 "한/영 키를 눌러 바꿔 쓰세요" (정답이 모두 영어라서)
// 다 풀면 기록을 저장하고 결과 화면으로. 중간에 그만두면 기록하지 않는다 (출제 기록도 그대로)
// 고난이도(U6, 08 문서 11장): params.level "advanced". 고난이도 문제·출제 기록·오답 목록을 쓰고, 진행 글은 "고난이도 3 / 10"
//   고난이도 시험은 기본 시험 ⭐가 있어야 열린다 (고난이도 오답 다시 풀기는 틀린 문제가 있으면 된다)
// 종합 시험(U8, 08 문서 13장): params.level "final", unitIds(고른 단원). 고른 단원에서 20문제를 고르게 내고, 진행 글은 "종합 3 / 20"
//   고난이도를 통과(🏆)한 단원을 3단원 이상 골라야 열린다. 종합 오답 다시 풀기는 단원 하나씩 (params.unitId, 고난이도와 같다)
// params = { unitId, retry(오답 다시 풀기), level("advanced"면 고난이도, "final"이면 종합), unitIds·grade(종합 시험),
//            from("unit" | "home" | "wrongNote" | "final", 그만둘 때 돌아갈 곳) }

Screens.grammarTest = (function () {
  var QUIT_CONFIRM = "그만할까요? 지금까지 푼 문제는 기록되지 않아요.";
  var DELAY = 800;        // 정답 뒤 넘어가기까지
  var CLICK_GUARD = 300;  // 새 문제가 나온 뒤 이 시간 동안은 보기를 눌러도 무시 (단어시험 5지선다와 같다)
  var OK_GUARD = 700;     // 틀린 뒤 이 시간 동안은 [확인]이 눌리지 않는다 (단어시험 어려운 모드와 같다)
  var WRONG_SCRIPT = "한/영 키를 눌러 바꿔 쓰세요";
  var PENDING = "채점 보류: 모범답안과 달라서 부모님이 확인해요";
  var PENDING_AI = "채점 보류: AI 선생님에게 묻지 못해서 부모님이 확인해요";
  var AI_WAIT = "AI 선생님이 영작을 보고 있어요…";
  var AI_ACCEPTED = "AI 인정: 모범답안과 달라도 맞는 문장이에요";
  var AI_REJECTED = "AI 선생님이 틀렸다고 했어요";
  var AI_DELAY = 3000;    // AI 인정 뒤 넘어가기까지 (의견과 모범답안을 읽을 시간)
  var ANSWER_GUIDE = { short: "빈칸에 들어갈 말만 영어로 쓰세요", writing: "영어 문장으로 쓰세요" };
  var TITLE = { test: "문법 시험", retry: "오답 다시 풀기", advanced: "고난이도", advancedRetry: "고난이도 오답",
    final: "종합", finalRetry: "종합 오답" };
  var LOCKED = "고난이도는 기본 시험 ⭐를 받으면 열려요";
  var FINAL_LOCKED = "종합 시험은 고난이도를 통과(🏆)한 단원을 3단원 이상 골라야 볼 수 있어요";

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  // 빈칸(___)을 밑줄 칸으로 바꾼 한 줄
  // 예: "My mom ___ to work." → "My mom " + [밑줄 칸] + " to work."
  function sentence(line, className) {
    var p = el("p", className);
    Grammar.blankParts(line).forEach(function (part, i) {
      if (i > 0) {
        var blank = el("span", "blank", "\u00a0");
        blank.setAttribute("aria-label", "빈칸");
        p.appendChild(blank);
      }
      p.appendChild(document.createTextNode(part));
    });
    return p;
  }

  // 문제 하나를 그린다 (시험·결과·기록·오답노트 같이 씀, 설명서 3장)
  // 지시문 첫 줄 → 지시문 둘째 줄부터(제시문) → 문장(text, 줄마다) / 영작은 우리말 + 주어진 말
  // big: 시험 화면처럼 크게 / 아니면 목록용으로 작게
  function questionView(q, big) {
    var box = el("div", "gq" + (big ? " gq-big" : ""));
    var parts = Grammar.instructionParts(q.instruction);
    if (parts.lead) box.appendChild(el("p", "gq-instruction", parts.lead));
    parts.extra.forEach(function (line) { box.appendChild(sentence(line, "gq-given")); });
    if (q.type === "writing") {
      box.appendChild(el("p", "gq-korean", q.korean));
      if (q.hint) box.appendChild(el("p", "gq-hint", "주어진 말: " + q.hint));
    } else if (q.text) {
      String(q.text).split("\n").forEach(function (line) {
        if (line.trim() !== "") box.appendChild(sentence(line, "gq-text"));
      });
    }
    return box;
  }

  // 그만두거나 낼 문제가 없을 때 돌아갈 곳 (종합 시험은 단원 고르기 화면, 고른 단원을 그대로 둔다)
  function backTo(params) {
    if (params.from === "final") App.go("grammarFinal", { grade: params.grade, unitIds: params.unitIds });
    else if (params.from === "wrongNote") App.go("wrongNote", { tab: "grammar" });
    else if (params.from === "home") App.go("home");
    else App.go("grammarUnit", { unitId: params.unitId });
  }

  function render(container, params) {
    var studentId = App.data.currentStudentId;
    var retry = !!params.retry;
    var level = Grammar.levelName(params.level);
    var advanced = level === "advanced";
    var isFinal = level === "final";
    var finalTest = isFinal && !retry; // 여러 단원을 고른 종합 시험 (종합 오답 다시 풀기는 단원 하나)
    var finalIds = finalTest && Array.isArray(params.unitIds) ? params.unitIds : [];
    var finalUnits = finalIds.map(Grammar.unit).filter(function (x) { return !!x; });
    var u = finalTest ? null : Grammar.unit(params.unitId);
    var screen = el("div", "screen quiz-screen grammar-test" + (advanced ? " grammar-test-advanced" : "") +
      (isFinal ? " grammar-test-final" : ""));

    var items = [];
    var locked0 = finalTest ? !Grammar.finalReady(App.data, studentId, finalIds)
      : !!u && advanced && !retry && !Grammar.advancedOpen(App.data, studentId, u.id);
    if (finalTest && !locked0) {
      items = Grammar.buildFinalTest(finalUnits, Grammar.peek(App.data, studentId, "final").history, api.rng);
    } else if (u && !locked0) {
      items = retry
        ? Grammar.buildRetry(u, Grammar.wrongOf(App.data, studentId, u.id, level), api.rng, level)
        : Grammar.buildTest(u, Grammar.peek(App.data, studentId, level).history[u.id], api.rng, level);
    }
    if (items.length === 0) {
      screen.appendChild(el("p", "notice", finalTest ? FINAL_LOCKED
        : !u ? "문법 단원을 찾을 수 없어요"
        : locked0 && Grammar.hasAdvanced(u) ? LOCKED
        : retry ? (advanced ? "다시 풀 고난이도 틀린 문제가 없어요" : isFinal ? "다시 풀 종합 틀린 문제가 없어요" : "다시 풀 틀린 문제가 없어요")
        : advanced ? "이 단원에는 고난이도 문제가 없어요" : "이 단원에는 낼 문제가 없어요"));
      var backBtn = el("button", "btn", "돌아가기");
      backBtn.id = "btn-back";
      backBtn.addEventListener("click", function () { backTo(params); });
      screen.appendChild(backBtn);
      container.appendChild(screen);
      return;
    }

    var title = advanced ? (retry ? TITLE.advancedRetry : TITLE.advanced)
      : isFinal ? (retry ? TITLE.finalRetry : TITLE.final)
      : (retry ? TITLE.retry : TITLE.test);
    var startedAt = new Date().toISOString();
    var results = [];       // { item, given, correct, ai, feedback }
    var index = 0;
    var clock = api.clock;
    var timers = [];
    var active = true;      // 이 화면을 떠나면 false
    var locked = false;     // 채점한 뒤 다음 문제가 나오기 전까지 true
    var waitingOk = false;  // [확인]을 기다리는 중
    var okReady = false;

    // 위쪽: [그만하기] · 진행 (문법 시험 3 / 10)
    var topBar = el("div", "top-bar");
    var quitBtn = el("button", "btn", "그만하기");
    quitBtn.id = "btn-quit";
    var progress = el("div", "progress-text");
    progress.id = "grammar-progress";
    topBar.appendChild(quitBtn);
    topBar.appendChild(progress);
    screen.appendChild(topBar);
    var top = Deco.quizProgress(progress);
    var react = Deco.reactor(screen);

    var typeChip = el("div", "gq-type");
    typeChip.id = "gq-type";
    screen.appendChild(typeChip);
    var questionBox = el("div", "gq-box");
    questionBox.id = "gq-question";
    screen.appendChild(questionBox);

    var optionsBox = el("div", "options grammar-options");
    optionsBox.id = "options";
    screen.appendChild(optionsBox);

    var guide = el("p", "answer-guide");
    guide.id = "answer-guide";
    screen.appendChild(guide);
    var answerRow = el("div", "answer-row");
    var input = el("input", "answer-input grammar-input");
    input.id = "answer-input";
    input.type = "text";
    input.setAttribute("lang", "en");
    input.setAttribute("spellcheck", "false");
    input.setAttribute("autocomplete", "off");
    input.setAttribute("autocapitalize", "off");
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

    function showQuestion() {
      clearTimers();
      var item = items[index];
      var q = item.question;
      locked = q.type === "mc"; // 보기는 0.3초 뒤에 풀린다
      if (locked) later(function () { locked = false; }, CLICK_GUARD);
      waitingOk = false;
      okReady = false;
      top.set(title, index, items.length);
      typeChip.textContent = Grammar.TYPE_LABEL[q.type];
      typeChip.className = "gq-type gq-type-" + q.type;
      questionBox.innerHTML = "";
      questionBox.setAttribute("data-question", q.id);
      questionBox.appendChild(questionView(q, true));
      feedback.innerHTML = "";
      feedback.className = "feedback";
      okBtn.hidden = true;

      optionsBox.innerHTML = "";
      var typing = q.type !== "mc";
      optionsBox.hidden = typing;
      guide.hidden = !typing;
      answerRow.hidden = !typing;
      if (!typing) {
        // 보기가 모두 짧으면 두 줄로 (긴 문장 보기는 한 줄에 하나)
        var long = item.options.some(function (o) { return String(o).length > 16; });
        optionsBox.classList.toggle("two-columns", !long);
        var buttons = item.options.map(function (option, i) {
          var button = el("button", "btn option", option);
          button.addEventListener("click", function () { choose(item, buttons, i); });
          optionsBox.appendChild(button);
          return button;
        });
        return;
      }
      guide.textContent = ANSWER_GUIDE[q.type];
      input.value = "";
      input.readOnly = false;
      input.className = "answer-input grammar-input grammar-input-" + q.type;
      submitBtn.disabled = false;
      input.focus();
    }

    // 객관식: 고른 보기를 바로 채점한다
    function choose(item, buttons, i) {
      if (locked || !active) return;
      locked = true;
      var r = Grammar.grade(item, i);
      results.push({ item: item, given: i, correct: r.correct, ai: r.ai });
      buttons.forEach(function (b) { b.disabled = true; });
      buttons[i].classList.add(r.correct ? "correct" : "wrong");
      if (!r.correct) buttons[item.answer].classList.add("correct");
      show(item, r, item.options[i]);
    }

    // 주관식·영작: 쓴 답을 채점한다
    function submit() {
      if (locked || !active || waitingOk) return;
      var text = input.value;
      if (text.trim() === "") return;
      var item = items[index];
      if (Grammar.hasHangul(text)) {
        feedback.className = "feedback feedback-warn";
        feedback.textContent = WRONG_SCRIPT;
        input.select();
        return;
      }
      locked = true;
      input.readOnly = true;
      submitBtn.disabled = true;
      var r = Grammar.grade(item, text);
      if (r.correct === null && aiReady()) {
        askAi(item, text);
        return;
      }
      settle(item, text, r);
    }

    function aiReady() {
      return typeof AiCheck !== "undefined" && AiCheck.configured();
    }

    // 모범답안과 다른 영작: AI 선생님에게 묻는 동안 기다리는 표시. 그만했거나 이미 넘어갔으면 답을 버린다
    function askAi(item, text) {
      var asked = index;
      feedback.innerHTML = "";
      feedback.className = "feedback feedback-wait";
      var wait = el("div", "ai-wait");
      wait.id = "feedback-wait";
      wait.appendChild(el("span", "ai-spinner"));
      wait.appendChild(el("span", "", AI_WAIT));
      feedback.appendChild(wait);
      input.classList.add("checking");
      AiCheck.gradeWriting(item.question, text).then(function (res) {
        if (!active || index !== asked) return;
        input.classList.remove("checking");
        feedback.innerHTML = "";
        var r = Grammar.aiOutcome(res);
        r.asked = true;
        settle(item, text, r);
      });
    }

    // 채점 결과를 기록하고 보여 준다
    function settle(item, text, r) {
      results.push({ item: item, given: text, correct: r.correct, ai: r.ai, feedback: r.feedback || "" });
      input.classList.add(r.correct === true ? "correct" : r.correct === false ? "wrong" : "pending");
      show(item, r, text.trim());
    }

    // AI 의견 한 줄. 예: "AI 의견: 어제 일이라 went로 써야 해요." (의견이 없으면 title만)
    function aiNote(title, r, extraClass) {
      var note = el("div", "feedback-ai" + (extraClass ? " " + extraClass : ""));
      note.id = "feedback-ai";
      note.appendChild(el("div", "feedback-ai-title", title));
      if (r.feedback) note.appendChild(el("div", "feedback-ai-text", "AI 의견: " + r.feedback));
      return note;
    }

    // 채점 결과: 정답이면 잠깐 뒤 다음, 오답·채점 보류면 내 답·정답·해설을 보여 주고 [확인]
    function show(item, r, givenText) {
      var q = item.question;
      if (r.correct === true) {
        Sound.effect("correct");
        react.show(true);
        feedback.className = "feedback feedback-correct";
        feedback.textContent = "정답!";
        if (r.ai === "accepted") {
          feedback.appendChild(aiNote(AI_ACCEPTED, r));
          feedback.appendChild(el("div", "feedback-answer", "모범답안: " + Grammar.answerText(q)));
          later(next, AI_DELAY);
          return;
        }
        later(next, DELAY);
        return;
      }
      var pending = r.correct === null;
      if (!pending) {
        Sound.effect("wrong");
        react.show(false);
      }
      feedback.className = "feedback " + (pending ? "feedback-pending" : "feedback-wrong");
      if (pending) {
        var note = el("div", "feedback-pending-title", r.asked ? PENDING_AI : PENDING);
        note.id = "feedback-pending";
        feedback.appendChild(note);
      }
      if (q.type !== "mc") feedback.appendChild(el("div", "", "내가 쓴 답: " + givenText));
      if (r.ai === "rejected") feedback.appendChild(aiNote(AI_REJECTED, r, "feedback-ai-wrong"));
      feedback.appendChild(el("div", "feedback-answer", (q.type === "writing" ? "모범답안: " : "정답: ") + Grammar.answerText(q)));
      if (q.explanation) {
        var explain = el("div", "feedback-explain", "해설: " + q.explanation);
        explain.id = "feedback-explain";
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

    // 다 풀었다: 기록(출제 기록·점수·오답 목록 포함)을 저장하고 결과 화면으로
    function finish() {
      stopAll();
      var attempt = Grammar.toAttempt({
        studentId: studentId,
        unit: u,
        units: finalTest ? finalUnits : null,
        retry: retry,
        level: level,
        startedAt: startedAt,
        endedAt: new Date().toISOString(),
        results: results
      });
      var reward = null; // 통과·오답 다시 풀기 다 맞힘이면 진행도 칸 (U17, js/rewards.js grammarPointsFor). 준 칸은 기록에 reward로 남긴다
      var saved = App.changeAndSave(function () {
        reward = Rewards.earn(App.data, studentId, Rewards.grammarPointsFor(App.data, studentId, attempt));
        attempt.reward = reward.added;
        Grammar.record(App.data, attempt, api.now());
      });
      // 시험 통과(⭐·🏆·👑)는 클리어: 오늘 처음이면 자동 백업 (U16). 오답 다시 풀기는 클리어가 아니다
      var autoBackup = saved && !attempt.retry && attempt.result === "pass" ? AutoBackup.run() : null;
      App.go("grammarResult", {
        reward: saved && reward && (reward.added > 0 || reward.capped) ? reward : null,
        autoBackup: autoBackup,
        attemptId: attempt.id,
        attempt: attempt,
        from: params.from,
        grade: params.grade,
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
      backTo(params);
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
