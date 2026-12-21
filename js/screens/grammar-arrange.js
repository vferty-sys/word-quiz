// 영작 연습 화면 (S18, U12) — docs/09_WRITING_AI_GRADING.md 8장
// 그 단원 기본 영작 문제의 대표 모범답안을 단어 카드로 섞어, 순서대로 눌러 문장을 만든다 (마우스 클릭만, 끌어서 놓기 없음)
//   아래 카드를 누르면 위 답 줄 끝에 붙고, 위 카드를 누르면 아래 제자리로 돌아간다. [다시 놓기]는 모두 아래로
//   카드를 다 놓아야 [확인]. 한 문제에 한 번 확인한다
//   정답: 카드 초록 + 정답 소리 + 발음(🔊)이 켜져 있으면 문장을 읽어 준다
//   오답: 자리가 틀린 카드 빨강 + 정답 문장 + 오답 소리
//   확인 뒤 해설 한 줄과 [다음] (마지막 문제는 [결과 보기])
// 다 풀면 같은 화면에 "10문제 중 8개 맞았어요"와 틀린 문제, [다시 연습] [시험 시작] [단원으로]. 모두 맞히면 칭찬 친구
// 연습은 저장하지 않는다 (점수·⭐·오답노트·기록에 넣지 않음). 시험의 영작은 그대로 직접 쓰기
// params = { unitId }

Screens.grammarArrange = (function () {
  var QUIT_CONFIRM = "그만할까요? 연습은 기록되지 않아요.";
  var TITLE = "영작 연습";
  var GUIDE = "단어를 순서대로 눌러 문장을 만드세요";
  var LINES = [
    "{stage} 영작 연습 다 맞혔어! 이제 시험에서 직접 써 보자",
    "문장 순서가 머릿속에 쏙쏙! 진짜 잘했어",
    "영작 연습 완벽! 이 기세로 시험 가자 👍"
  ];
  var cache = { units: null, info: null };

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  // 첫 단어를 소문자로 바꿔도 되는지 볼 때 쓰는 말 목록 (문제은행 전체 영작: 기본·고난이도·종합)
  function wordInfo() {
    var units = Grammar.allUnits();
    if (cache.units !== units) {
      var all = [];
      units.forEach(function (u) { all = all.concat(u.questions, u.advanced || [], u.final || []); });
      cache = { units: units, info: Arrange.wordInfo(all) };
    }
    return cache.info;
  }

  // 단원 화면에서 버튼을 그릴지: 기본 영작 문제가 있는 단원만. 예: count(중1 1단원) → 10
  function count(u) {
    return u ? Arrange.build(u, function () { return 0; }, { lower: {}, cap: {} }).length : 0;
  }

  function render(container, params) {
    var u = Grammar.unit(params.unitId);
    var screen = el("div", "screen quiz-screen grammar-arrange");
    var questions = u ? Arrange.build(u, api.rng, wordInfo()) : [];
    var cheer = null;

    function leave(name, nextParams) {
      stopAll();
      Sound.stop();
      if (cheer) cheer.stop();
      App.go(name, nextParams);
    }

    if (questions.length === 0) {
      screen.appendChild(el("p", "notice", u ? "이 단원에는 영작 연습 문제가 없어요" : "문법 단원을 찾을 수 없어요"));
      var backBtn = el("button", "btn", "돌아가기");
      backBtn.id = "btn-back";
      backBtn.addEventListener("click", function () { leave(u ? "grammarUnit" : "home", u ? { unitId: u.id } : undefined); });
      screen.appendChild(backBtn);
      container.appendChild(screen);
      return;
    }

    var index = 0;
    var results = [];   // { aq, correct, answer }
    var placed = [];    // 위 답 줄에 놓은 카드 id 순서
    var checked = false;
    var active = true;
    var timers = [];

    function later(fn, ms) {
      timers.push(api.clock.set(function () { if (active) fn(); }, ms));
    }

    function stopAll() {
      active = false;
      timers.forEach(function (id) { api.clock.clear(id); });
      timers = [];
    }

    // 위쪽: [그만하기] · 진행 (영작 연습 3 / 10)
    var topBar = el("div", "top-bar");
    var quitBtn = el("button", "btn", "그만하기");
    quitBtn.id = "btn-quit";
    var progress = el("div", "progress-text");
    progress.id = "arrange-progress";
    topBar.appendChild(quitBtn);
    topBar.appendChild(progress);
    screen.appendChild(topBar);
    var top = Deco.quizProgress(progress);
    var react = Deco.reactor(screen);

    var body = el("div", "arrange-body");
    screen.appendChild(body);
    container.appendChild(screen);

    var korean, guide, answerRow, pool, actions, resetBtn, checkBtn, feedback, nextBtn;

    function buildQuestionView() {
      body.innerHTML = "";
      guide = el("p", "arrange-guide", GUIDE);
      guide.id = "arrange-guide";
      korean = el("p", "arrange-korean");
      korean.id = "arrange-korean";
      answerRow = el("div", "arrange-answer");
      answerRow.id = "arrange-answer";
      pool = el("div", "arrange-pool");
      pool.id = "arrange-pool";
      actions = el("div", "actions arrange-actions");
      resetBtn = el("button", "btn", "다시 놓기");
      resetBtn.id = "btn-arrange-reset";
      checkBtn = el("button", "btn btn-primary", "확인");
      checkBtn.id = "btn-arrange-check";
      actions.appendChild(resetBtn);
      actions.appendChild(checkBtn);
      feedback = el("div", "feedback arrange-feedback");
      feedback.id = "arrange-feedback";
      nextBtn = el("button", "btn btn-primary btn-ok", "다음");
      nextBtn.id = "btn-arrange-next";
      nextBtn.hidden = true;
      [guide, korean, answerRow, pool, actions, feedback, nextBtn].forEach(function (n) { body.appendChild(n); });
      resetBtn.addEventListener("click", function () {
        if (checked || !active) return;
        placed = [];
        draw();
      });
      checkBtn.addEventListener("click", check);
      nextBtn.addEventListener("click", next);
    }

    function current() {
      return questions[index];
    }

    function cardById(id) {
      var cards = current().cards;
      for (var i = 0; i < cards.length; i++) if (cards[i].id === id) return cards[i];
      return null;
    }

    // 답 줄과 카드 더미를 다시 그린다. marks = 채점한 뒤 자리마다 "correct" | "wrong"
    function draw(marks) {
      var aq = current();
      answerRow.innerHTML = "";
      placed.forEach(function (id, i) {
        var b = el("button", "btn arrange-card arrange-placed", cardById(id).text);
        b.setAttribute("data-card", id);
        if (marks) b.classList.add(marks[i]);
        b.disabled = checked;
        b.addEventListener("click", function () {
          if (checked || !active) return;
          placed.splice(i, 1);
          draw();
        });
        answerRow.appendChild(b);
      });
      for (var k = placed.length; k < aq.cards.length; k++) answerRow.appendChild(el("span", "arrange-slot"));
      if (aq.end) answerRow.appendChild(el("span", "arrange-end", aq.end));

      pool.innerHTML = "";
      aq.cards.forEach(function (c) {
        var used = placed.indexOf(c.id) >= 0;
        var b = el("button", "btn arrange-card" + (used ? " used" : ""), c.text);
        b.setAttribute("data-card", c.id);
        b.disabled = used || checked;
        if (used) b.setAttribute("aria-hidden", "true");
        b.addEventListener("click", function () {
          if (checked || !active || placed.indexOf(c.id) >= 0) return;
          placed.push(c.id);
          draw();
        });
        pool.appendChild(b);
      });
      checkBtn.disabled = checked || placed.length !== aq.cards.length;
      resetBtn.disabled = checked || placed.length === 0;
    }

    function showQuestion() {
      var aq = current();
      placed = [];
      checked = false;
      top.set(TITLE, index, questions.length);
      korean.textContent = aq.korean;
      feedback.innerHTML = "";
      feedback.className = "feedback arrange-feedback";
      nextBtn.hidden = true;
      pool.hidden = false;
      actions.hidden = false;
      draw();
    }

    function check() {
      var aq = current();
      if (checked || !active || placed.length !== aq.cards.length) return;
      checked = true;
      var texts = placed.map(function (id) { return cardById(id).text; });
      var r = Arrange.check(aq, texts);
      results.push({ aq: aq, correct: r.correct, answer: r.answer });
      draw(texts.map(function (t, i) { return r.wrong.indexOf(i) >= 0 ? "wrong" : "correct"; }));
      react.show(r.correct);
      // 확인한 뒤에는 빈 카드 자리와 버튼을 숨겨 결과가 바로 아래에 보이게 한다
      pool.hidden = true;
      actions.hidden = true;
      if (r.correct) {
        Sound.effect("correct");
        feedback.className = "feedback arrange-feedback feedback-correct";
        feedback.appendChild(el("div", "", "정답!"));
        if (Sound.enabled()) later(function () { Sound.speak(r.answer); }, 300);
      } else {
        Sound.effect("wrong");
        feedback.className = "feedback arrange-feedback feedback-wrong";
        feedback.appendChild(el("div", "", "아쉬워요! 빨간 카드의 자리가 틀렸어요"));
        var ans = el("div", "feedback-answer", "정답: " + r.answer);
        ans.id = "arrange-answer-text";
        feedback.appendChild(ans);
      }
      if (aq.explanation) {
        var explain = el("div", "feedback-explain", "해설: " + aq.explanation);
        explain.id = "arrange-explain";
        feedback.appendChild(explain);
      }
      nextBtn.textContent = index + 1 >= questions.length ? "결과 보기" : "다음";
      nextBtn.hidden = false;
      nextBtn.focus();
    }

    function next() {
      if (!checked || !active) return;
      Sound.stop();
      index++;
      if (index >= questions.length) finish();
      else showQuestion();
    }

    // 다 풀었다: 맞은 개수와 틀린 문제. 저장하지 않는다
    function finish() {
      top.set(TITLE, questions.length - 1, questions.length);
      var right = results.filter(function (x) { return x.correct; }).length;
      var all = right === results.length;
      body.innerHTML = "";
      var box = el("div", "result-box arrange-result " + (all ? "result-pass" : "result-done"));
      if (all) {
        cheer = Cheer.one({
          data: App.data,
          stage: u.title,
          lines: LINES,
          rng: api.rng,
          clock: api.clock,
          say: function (text, who, onDone) { Sound.cheer(text, who, onDone); },
          speakDelay: 700
        });
        box.appendChild(cheer.node);
        Sound.effect("pass");
      }
      var title = el("h1", "", all ? "영작 연습 다 맞혔어요!" : "영작 연습 끝!");
      title.id = "arrange-result-title";
      box.appendChild(title);
      box.appendChild(el("p", "result-unit", Grammar.unitLabel(u.id)));
      var score = el("p", "result-score", results.length + "문제 중 " + right + "개 맞았어요");
      score.id = "arrange-score";
      box.appendChild(score);
      box.appendChild(el("p", "hint", "연습은 점수와 ⭐에 들어가지 않아요. 시험에서는 영작을 직접 써요"));

      var wrongs = results.filter(function (x) { return !x.correct; });
      if (wrongs.length > 0) {
        box.appendChild(el("h2", "arrange-wrong-title", "틀린 문제"));
        var list = el("ul", "arrange-wrong");
        list.id = "arrange-wrong";
        wrongs.forEach(function (x) {
          var li = el("li");
          li.appendChild(el("div", "arrange-wrong-ko", x.aq.korean));
          li.appendChild(el("div", "arrange-wrong-en", x.answer));
          list.appendChild(li);
        });
        box.appendChild(list);
      }

      var actions = el("div", "actions");
      var againBtn = el("button", "btn", "다시 연습");
      againBtn.id = "btn-arrange-again";
      againBtn.addEventListener("click", function () { leave("grammarArrange", { unitId: u.id }); });
      var startBtn = el("button", "btn btn-primary", "시험 시작");
      startBtn.id = "btn-grammar-start";
      startBtn.addEventListener("click", function () { leave("grammarTest", { unitId: u.id, from: "unit" }); });
      var unitBtn = el("button", "btn", "단원으로");
      unitBtn.id = "btn-unit";
      unitBtn.addEventListener("click", function () { leave("grammarUnit", { unitId: u.id }); });
      actions.appendChild(startBtn);
      actions.appendChild(againBtn);
      actions.appendChild(unitBtn);
      box.appendChild(actions);
      body.appendChild(box);
      quitBtn.hidden = true;
    }

    quitBtn.addEventListener("click", function () {
      if (!App.confirm(QUIT_CONFIRM)) return;
      leave("grammarUnit", { unitId: u.id });
    });

    buildQuestionView();
    showQuestion();
  }

  var api = {
    render: render,
    count: count,
    rng: Math.random, // 테스트에서 정해진 값을 주는 함수로 바꿔 끼운다
    clock: {
      set: function (fn, ms) { return setTimeout(fn, ms); },
      clear: function (id) { clearTimeout(id); }
    }
  };
  return api;
})();
