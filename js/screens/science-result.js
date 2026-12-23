// 과학 레슨 시험 결과 화면 (S25, SC4) — docs/science/S4_QUIZ_RULES.md 4장
// 점수, 80점 이상이면 "통과!" + ⭐와 칭찬 친구·별 색종이·통과 소리 (문법 결과 화면과 같다)
// 문제마다 맞음·틀림, 내 답, 정답, 해설. 단골 문제(star)는 "⭐ 시험 단골", 틀린 단골 → 틀린 문제 → 맞힌 문제 순서
// 틀린 문제마다 [카드 다시 보기] → 그 문제의 카드(cardRef)부터 보고, [결과로]로 이 화면에 돌아온다 (칭찬은 다시 하지 않는다)
// 아래 버튼: [다시 시험 보기] [개념카드 보기] [레슨으로]
// 점수·⭐ 저장, 기록 목록, 오답노트, 진행도 칸, 자동 백업은 SC5에서 잇는다 (지금은 이 화면에서만 보인다)
// params = { lessonId, startedAt, endedAt, results: [{ item, given, correct }], saveMessage, quiet(돌아왔을 때 칭찬·소리 없이) }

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
    var sum = ScienceQuiz.summarize(results);
    var celebrateNow = sum.passed && !params.quiet;

    function leave(name, nextParams) {
      Screens.scienceCards.closeZoom();
      if (timer !== null) api.clock.clear(timer);
      if (cheer) cheer.stop();
      if (celebrateNow) Sound.stop();
      App.go(name, nextParams);
    }

    // [카드 다시 보기]에서 돌아올 때 쓸 값 (칭찬·소리 없이 같은 결과를 다시 그린다)
    var backParams = {
      lessonId: lessonId, startedAt: params.startedAt, endedAt: params.endedAt,
      results: results, saveMessage: params.saveMessage, quiet: true
    };

    var box = el("div", "result-box grammar-result science-result " + (sum.passed ? "result-pass" : "result-fail"));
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

    var title = el("h1", "", sum.passed ? "통과!" : "아쉬워요! 다시 도전해 봐요");
    title.id = "result-title";
    box.appendChild(title);
    var lessonLine = el("p", "result-unit", Science.unitRoman(found.unit) + "-" + Science.chapterNumber(found.unit, found.chapter) + " " +
      Science.lessonMark(found.chapter, found.lesson) + " " + found.lesson.title);
    lessonLine.id = "result-unit";
    box.appendChild(lessonLine);

    var score = el("p", "grammar-score");
    score.id = "science-score";
    score.appendChild(el("span", "score-num", sum.score + "점"));
    score.appendChild(el("span", "score-detail", sum.total + "문제 중 " + sum.correct + "개 맞음"));
    box.appendChild(score);

    if (sum.passed) {
      var badge = el("p", "result-complete result-badge");
      badge.id = "result-star";
      badge.appendChild(Deco.icon("star", 28));
      badge.appendChild(document.createTextNode("레슨 통과"));
      if (celebrateNow) badge.classList.add("complete-pulse");
      box.appendChild(badge);
    } else {
      var need = Math.ceil(ScienceQuiz.PASS_SCORE / 100 * sum.total);
      var hint = el("p", "result-retry-note", sum.total + "문제 중 " + need + "개 이상 맞히면 ⭐를 받아요. 틀린 문제의 카드를 다시 보고 도전해 봐요");
      hint.id = "result-need";
      box.appendChild(hint);
    }
    if (params.saveMessage) {
      var message = el("p", "message-error", params.saveMessage);
      message.id = "save-message";
      box.appendChild(message);
    }

    var actions = el("div", "actions");
    var again = el("button", "btn btn-primary", "다시 시험 보기");
    again.id = "btn-again";
    again.addEventListener("click", function () { leave("scienceTest", { lessonId: lessonId }); });
    var cards = el("button", "btn", "개념카드 보기");
    cards.id = "btn-cards";
    cards.addEventListener("click", function () { leave("scienceCards", { lessonId: lessonId }); });
    var lessonBtn = el("button", "btn", "레슨으로");
    lessonBtn.id = "btn-lesson";
    lessonBtn.addEventListener("click", function () { leave("scienceLesson", { lessonId: lessonId }); });
    actions.appendChild(again);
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
