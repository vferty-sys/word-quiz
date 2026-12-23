// 과학 레슨 시험 결과 화면 (S25, SC4) — docs/science/S4_QUIZ_RULES.md 4장
// 점수, 5문제를 다 맞히면(100점) "통과!" + ⭐와 칭찬 친구·별 색종이·통과 소리 (문법 결과 화면과 같다, 2026-12-23 부모님 결정)
// 문제마다 맞음·틀림, 내 답, 정답, 해설. 단골 문제(star)는 "⭐ 시험 단골", 틀린 단골 → 틀린 문제 → 맞힌 문제 순서
// 틀린 문제마다 [카드 다시 보기] → 그 문제의 카드(cardRef)부터 보고, [결과로]로 이 화면에 돌아온다 (칭찬은 다시 하지 않는다)
// 아래 버튼: [다시 시험 보기] [오답 다시 풀기 (N문제)](틀린 문제가 있으면) [개념카드 보기] [레슨으로] (오답노트에서 왔으면 [오답노트로])
// 저장은 시험 화면이 끝낼 때 한다 (SC5). 이 화면은 진행도 칸(U17)·자동 백업(U16) 줄을 보여 준다 (단어·문법 결과 화면과 같다)
// 오답 다시 풀기 결과(retry): "오답 다시 풀기 끝!", 맞힌 개수, "맞힌 문제는 오답노트에서 지웠어요 · 남은 틀린 문제 N개" (점수·⭐ 없음)
// params = { lessonId, retry, from, attemptId, startedAt, endedAt, results: [{ item, given, correct }], reward, autoBackup, saved,
//            saveMessage, quiet(돌아왔을 때 칭찬·소리 없이) }

Screens.scienceResult = (function () {
  // 칭찬 말 ({stage}는 레슨 이름)
  var LINES = [
    "{stage} 깔끔하게 통과! 👍",
    "과학 개념 제대로 잡았네? 이 페이스 그대로 가자",
    "{stage} 클리어! 다음 레슨도 바로 할 수 있겠다",
    "그래프도 척척 읽네. 진짜 잘했어",
    "틀려도 끝까지 한 게 멋있다",
    "과학 실력 착실하게 쌓이는 중 📈"
  ];

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function render(container, params) {
    params = params || {};
    var screen = el("div", "screen science-result-screen");
    var found = typeof Science !== "undefined" ? Science.findLesson(params.lessonId) : null;
    var results = Array.isArray(params.results) ? params.results : [];
    var timer = null;
    var cheer = null;

    if (!found || results.length === 0) {
      screen.appendChild(el("p", "notice", "시험 결과를 찾을 수 없어요"));
      var homeOnly = el("button", "btn", "과학 다락방");
      homeOnly.id = "btn-science-home";
      homeOnly.addEventListener("click", function () { App.go("scienceHome"); });
      screen.appendChild(homeOnly);
      container.appendChild(screen);
      return;
    }

    var lessonId = found.lesson.id;
    var studentId = App.data.currentStudentId;
    var retry = !!params.retry;
    var fromNote = params.from === "wrongNote";
    var sum = ScienceQuiz.summarize(results);
    var passed = !retry && sum.passed;
    var celebrateNow = passed && !params.quiet;

    function leave(name, nextParams) {
      Screens.scienceCards.closeZoom();
      if (timer !== null) api.clock.clear(timer);
      if (cheer) cheer.stop();
      if (celebrateNow) Sound.stop();
      App.go(name, nextParams);
    }

    // [카드 다시 보기]에서 돌아올 때 쓸 값 (칭찬·소리 없이 같은 결과를 다시 그린다)
    var backParams = {
      lessonId: lessonId, retry: retry, from: params.from, attemptId: params.attemptId,
      startedAt: params.startedAt, endedAt: params.endedAt, results: results,
      reward: params.reward, autoBackup: params.autoBackup, saved: params.saved,
      saveMessage: params.saveMessage, quiet: true
    };

    var box = el("div", "result-box grammar-result science-result " + (retry ? "result-done" : passed ? "result-pass" : "result-fail"));
    if (celebrateNow && typeof Cheer !== "undefined") {
      cheer = Cheer.one({
        data: App.data,
        stage: found.lesson.title,
        lines: LINES,
        rng: api.rng,
        clock: api.clock,
        say: function (text, who, onDone) { Sound.cheer(text, who, onDone); },
        speakDelay: 700
      });
      box.appendChild(cheer.node);
    }
    if (celebrateNow) Sound.effect("pass");

    var title = el("h1", "", retry ? "오답 다시 풀기 끝!" : passed ? "통과!" : "아쉬워요! 다시 도전해 봐요");
    title.id = "result-title";
    box.appendChild(title);
    var lessonLine = el("p", "result-unit", Science.lessonLabel(lessonId));
    lessonLine.id = "result-unit";
    box.appendChild(lessonLine);

    var score = el("p", "grammar-score");
    score.id = "science-score";
    if (!retry) score.appendChild(el("span", "score-num", sum.score + "점"));
    score.appendChild(el("span", "score-detail", sum.total + "문제 중 " + sum.correct + "개 맞음"));
    box.appendChild(score);

    var wrongLeft = ScienceQuiz.wrongOf(App.data, studentId, lessonId).length;
    if (retry) {
      var retryNote = el("p", "result-retry-note", "맞힌 문제는 오답노트에서 지웠어요 · 남은 틀린 문제 " + wrongLeft + "개");
      retryNote.id = "result-retry-note";
      box.appendChild(retryNote);
    } else if (passed) {
      var badge = el("p", "result-complete result-badge");
      badge.id = "result-star";
      badge.appendChild(Deco.icon("star", 28));
      badge.appendChild(document.createTextNode("레슨 통과"));
      if (celebrateNow) badge.classList.add("complete-pulse");
      box.appendChild(badge);
    } else {
      var need = Math.ceil(ScienceQuiz.PASS_SCORE / 100 * sum.total);
      var hint = el("p", "result-retry-note", (need >= sum.total ? sum.total + "문제를 다 맞히면" : sum.total + "문제 중 " + need + "개 이상 맞히면") +
        " ⭐를 받아요. 틀린 문제의 카드를 다시 보고 도전해 봐요");
      hint.id = "result-need";
      box.appendChild(hint);
    }
    // 진행도(U17)·자동 백업(U16) 줄 (단어·문법 결과 화면과 같다)
    Screens.result.extraLines(params.reward, params.autoBackup).forEach(function (node) { box.appendChild(node); });
    if (params.saveMessage) {
      var message = el("p", "message-error", params.saveMessage);
      message.id = "save-message";
      box.appendChild(message);
    }

    var actions = el("div", "actions");
    if (!retry) {
      var again = el("button", "btn" + (passed ? "" : " btn-primary"), "다시 시험 보기");
      again.id = "btn-again";
      again.addEventListener("click", function () { leave("scienceTest", { lessonId: lessonId }); });
      actions.appendChild(again);
    }
    if (wrongLeft > 0) {
      var retryBtn = el("button", "btn" + (retry ? " btn-primary" : ""),
        "오답 다시 풀기 (" + Math.min(wrongLeft, ScienceQuiz.RETRY_MAX) + "문제)");
      retryBtn.id = "btn-science-retry";
      retryBtn.addEventListener("click", function () {
        leave("scienceTest", { lessonId: lessonId, retry: true, from: fromNote ? "wrongNote" : "lesson" });
      });
      actions.appendChild(retryBtn);
    }
    if (fromNote) {
      var noteBtn = el("button", "btn", "오답노트로");
      noteBtn.id = "btn-wrong-note";
      noteBtn.addEventListener("click", function () { leave("wrongNote", { tab: "science" }); });
      actions.appendChild(noteBtn);
    }
    var cards = el("button", "btn", "개념카드 보기");
    cards.id = "btn-cards";
    cards.addEventListener("click", function () { leave("scienceCards", { lessonId: lessonId }); });
    var lessonBtn = el("button", "btn", "레슨으로");
    lessonBtn.id = "btn-lesson";
    lessonBtn.addEventListener("click", function () { leave("scienceLesson", { lessonId: lessonId }); });
    actions.appendChild(cards);
    actions.appendChild(lessonBtn);
    box.appendChild(actions);

    // 문제마다 보기 (틀린 단골 → 틀린 문제 → 맞힌 문제)
    var review = el("div", "grammar-review");
    review.appendChild(el("h2", "", "문제마다 보기"));
    var list = el("ol", "review-list");
    list.id = "science-review";
    ScienceQuiz.reviewOrder(results).forEach(function (i) {
      list.appendChild(reviewItem(results[i], i, lessonId, backParams, leave));
    });
    review.appendChild(list);
    box.appendChild(review);
    screen.appendChild(box);

    if (celebrateNow) {
      var layer = Screens.result.celebrate(40);
      screen.appendChild(layer);
      timer = api.clock.set(function () {
        timer = null;
        if (layer.parentNode) layer.parentNode.removeChild(layer);
      }, Screens.result.CELEBRATE_MS);
    }
    container.appendChild(screen);
  }

  // 문제 하나의 결과: 푼 번호 · 유형 · 맞음/틀림 · ⭐ 시험 단골 · 문제 · 내 답 · 정답 · 해설 · (틀리면) [카드 다시 보기]
  function reviewItem(r, i, lessonId, backParams, leave) {
    var q = r.item.question;
    var li = el("li", "review-item " + (r.correct ? "review-correct" : "review-wrong"));
    li.setAttribute("data-question", q.id);
    var head = el("div", "review-head");
    head.appendChild(el("span", "review-num", (i + 1) + "."));
    head.appendChild(el("span", "review-type", ScienceQuiz.TYPE_LABEL[q.type] || ""));
    head.appendChild(el("span", "review-mark", r.correct ? "맞음" : "틀림"));
    if (q.star === true) head.appendChild(el("span", "sq-star-badge", "⭐ 시험 단골"));
    li.appendChild(head);
    li.appendChild(Screens.scienceTest.questionView(q, false));
    if (q.type === "mc") {
      var opts = el("ol", "sq-review-options");
      r.item.options.forEach(function (o, k) {
        var cls = "sq-review-option" + (k === r.item.answer ? " is-answer" : "") + (k === r.given && !r.correct ? " is-given" : "");
        opts.appendChild(el("li", cls, ScienceQuiz.CIRCLED[k] + " " + o));
      });
      li.appendChild(opts);
    }
    li.appendChild(el("p", "review-given", "내 답: " + ScienceQuiz.givenText(r.item, r.given)));
    li.appendChild(el("p", "review-answer", "정답: " + ScienceQuiz.answerText(r.item)));
    if (q.explanation) {
      var ex = el("p", "review-explain");
      ex.appendChild(document.createTextNode("해설: "));
      Screens.scienceCards.appendMarked(ex, q.explanation);
      li.appendChild(ex);
    }
    if (!r.correct && q.cardRef) {
      var again = el("button", "btn sq-card-again", "카드 다시 보기");
      again.setAttribute("data-card", q.cardRef);
      again.addEventListener("click", function () {
        leave("scienceCards", {
          lessonId: lessonId,
          card: q.cardRef,
          back: { label: "결과로", screen: "scienceResult", params: backParams }
        });
      });
      li.appendChild(again);
    }
    return li;
  }

  var api = {
    render: render,
    rng: Math.random,
    clock: {
      set: function (fn, ms) { return setTimeout(fn, ms); },
      clear: function (id) { clearTimeout(id); }
    }
  };
  return api;
})();
