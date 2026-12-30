// 과학 레슨 시험 결과 화면 (S25, SC4) — docs/science/S4_QUIZ_RULES.md 4장
// 점수, 5문제를 다 맞히면(100점) "통과!" + ⭐와 칭찬 친구·별 색종이·통과 소리 (문법 결과 화면과 같다, 2026-12-23 부모님 결정)
// 문제마다 맞음·틀림, 내 답, 정답, 해설. 단골 문제(star)는 "⭐ 시험 단골", 틀린 단골 → 틀린 문제 → 맞힌 문제 순서
// 틀린 문제마다 [카드 다시 보기] → 그 문제의 카드(cardRef)부터 보고, [결과로]로 이 화면에 돌아온다 (칭찬은 다시 하지 않는다)
// 아래 버튼: [다시 시험 보기] [오답 다시 풀기 (N문제)](틀린 문제가 있으면) [개념카드 보기] [레슨으로] (오답노트에서 왔으면 [오답노트로])
// 저장은 시험 화면이 끝낼 때 한다 (SC5). 이 화면은 진행도 칸(U17)·자동 백업(U16) 줄을 보여 준다 (단어·문법 결과 화면과 같다)
// 오답 다시 풀기 결과(retry): "오답 다시 풀기 끝!", 맞힌 개수, "맞힌 문제는 오답노트에서 지웠어요 · 남은 틀린 문제 N개" (점수·⭐ 없음)
// (SC6) 중단원 시험 결과 (params.chapterId): 80점 이상이면 "통과!" + 🏆 "중단원 통과", 아래 [다시 시험 보기] [오답노트 보기](틀린 문제가 있으면) [단원으로]
//   틀린 문제는 그 레슨 오답 목록에 들어갔다. [카드 다시 보기]는 그 문제 레슨의 카드로 간다 (버튼에 레슨 번호·이름)
// (SC7) 종합 시험 결과 (params.level "final", chapterIds, S4 7장): 90점 이상이면 "종합 시험 통과!" + 👑와 받은 중단원,
//   아래 [같은 중단원으로 다시 보기] [중단원 다시 고르기] [오답노트에서 종합 오답 풀기](틀린 문제가 있으면) [과학 다락방]
//   종합 오답 다시 풀기 결과(chapterId, retry): 남은 종합 틀린 문제 수, [종합 오답 다시 풀기 (N문제)] [오답노트로]
//   [카드 다시 보기]는 그 문제의 카드(cardRef)가 있는 레슨으로 간다 (버튼에 레슨 이름)
// params = { lessonId 또는 chapterId, level, chapterIds, retry, from, attemptId, startedAt, endedAt, results: [{ item, given, correct }], reward, autoBackup, saved,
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
  // 종합 시험 통과 칭찬 (SC7)
  var FINAL_LINES = [
    "{stage} 통과! 👑 여러 단원을 한 번에 해냈어",
    "단원이 섞여도 안 헷갈렸네? 진짜 실력이다",
    "👑 획득! 이 단원들은 이제 완전히 네 거야",
    "꼬아 놓은 문제도 다 풀어냈어. 정말 대단해 👏",
    "{stage} 클리어! 차근차근 쌓은 덕분이야 📈"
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
    var hasScience = typeof Science !== "undefined";
    var isFinal = params.level === "final" && hasScience;    // 종합 시험·종합 오답 다시 풀기 (SC7)
    var finalTest = isFinal && !params.retry;
    var finalIds = finalTest && Array.isArray(params.chapterIds) ? params.chapterIds : [];
    var finalChapterId = isFinal && !finalTest ? params.chapterId : null;
    var chapterId = !isFinal && typeof params.chapterId === "string" ? params.chapterId : null; // 중단원 시험 (SC6)
    var chapterFound = chapterId && hasScience ? Science.findChapter(chapterId) : null;
    var found = !chapterId && !isFinal && hasScience ? Science.findLesson(params.lessonId) : null;
    var results = Array.isArray(params.results) ? params.results : [];
    var timer = null;
    var cheer = null;

    if ((!found && !chapterFound && !isFinal) || results.length === 0) {
      screen.appendChild(el("p", "notice", "시험 결과를 찾을 수 없어요"));
      var homeOnly = el("button", "btn", "과학 다락방");
      homeOnly.id = "btn-science-home";
      homeOnly.addEventListener("click", function () { App.go("scienceHome"); });
      screen.appendChild(homeOnly);
      container.appendChild(screen);
      return;
    }

    var lessonId = found ? found.lesson.id : null;
    var studentId = App.data.currentStudentId;
    var retry = !chapterId && !!params.retry;
    var fromNote = !chapterId && !isFinal && params.from === "wrongNote";
    var passScore = isFinal ? ScienceQuiz.FINAL_PASS_SCORE : chapterId ? ScienceQuiz.CHAPTER_PASS_SCORE : ScienceQuiz.PASS_SCORE;
    var sum = ScienceQuiz.summarize(results, passScore);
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
      lessonId: lessonId, level: params.level, chapterId: isFinal ? finalChapterId : chapterId, chapterIds: finalIds, retry: retry, from: params.from, attemptId: params.attemptId,
      startedAt: params.startedAt, endedAt: params.endedAt, results: results,
      reward: params.reward, autoBackup: params.autoBackup, saved: params.saved,
      saveMessage: params.saveMessage, quiet: true
    };

    var box = el("div", "result-box grammar-result science-result " + (retry ? "result-done" : passed ? "result-pass" : "result-fail") +
      (isFinal ? " grammar-result-final" : ""));
    if (celebrateNow && typeof Cheer !== "undefined") {
      cheer = Cheer.one({
        data: App.data,
        stage: finalTest ? "과학 종합 시험" : chapterFound ? Science.chapterTitle(chapterFound.chapter) + " 중단원" : found.lesson.title,
        lines: finalTest ? FINAL_LINES : LINES,
        rng: api.rng,
        clock: api.clock,
        say: function (text, who, onDone) { Sound.cheer(text, who, onDone); },
        speakDelay: 700
      });
      box.appendChild(cheer.node);
    }
    if (celebrateNow) Sound.effect("pass");

    var title = el("h1", "", retry ? (isFinal ? "종합 오답 다시 풀기 끝!" : "오답 다시 풀기 끝!")
      : passed ? (finalTest ? "종합 시험 통과!" : "통과!") : "아쉬워요! 다시 도전해 봐요");
    title.id = "result-title";
    box.appendChild(title);
    var lessonLine = el("p", "result-unit", finalTest ? ScienceQuiz.finalLabel(finalIds)
      : isFinal ? Science.chapterShortLabel(finalChapterId) + " · 종합"
      : chapterId ? Science.chapterShortLabel(chapterId) + " · 중단원 시험" : Science.lessonLabel(lessonId));
    lessonLine.id = "result-unit";
    box.appendChild(lessonLine);

    var score = el("p", "grammar-score");
    score.id = "science-score";
    if (!retry) score.appendChild(el("span", "score-num", sum.score + "점"));
    score.appendChild(el("span", "score-detail", sum.total + "문제 중 " + sum.correct + "개 맞음"));
    box.appendChild(score);

    var wrongLeft = finalTest || chapterId ? 0
      : isFinal ? ScienceQuiz.finalWrongOf(App.data, studentId, finalChapterId).length
      : ScienceQuiz.wrongOf(App.data, studentId, lessonId).length;
    var wrongNow = results.filter(function (r) { return r.correct !== true; }).length;
    if (retry) {
      var retryNote = el("p", "result-retry-note", "맞힌 문제는 오답노트에서 지웠어요 · 남은 " + (isFinal ? "종합 " : "") + "틀린 문제 " + wrongLeft + "개");
      retryNote.id = "result-retry-note";
      box.appendChild(retryNote);
    } else if (passed) {
      var badge = el("p", "result-complete result-badge");
      badge.id = finalTest ? "result-crown" : chapterId ? "result-trophy" : "result-star";
      badge.appendChild(Deco.icon(finalTest ? "crown" : chapterId ? "trophy" : "star", 28));
      badge.appendChild(document.createTextNode(finalTest ? "종합 시험 통과" : chapterId ? "중단원 통과" : "레슨 통과"));
      if (celebrateNow) badge.classList.add("complete-pulse");
      box.appendChild(badge);
      // 종합 시험 통과: 👑를 받은 중단원 (목차 순서). 예: "👑 받은 중단원: Ⅰ-1 물질의 특성 · Ⅰ-2 혼합물의 분리 · Ⅱ-1 지구계와 광물"
      if (finalTest) {
        var crowned = el("p", "result-crown-units", "👑 받은 중단원: " + finalIds.map(Science.chapterShortLabel).join(" · "));
        crowned.id = "result-crown-units";
        box.appendChild(crowned);
      }
    } else {
      var need = Math.ceil(passScore / 100 * sum.total);
      var hint = el("p", "result-retry-note", (need >= sum.total ? sum.total + "문제를 다 맞히면" : sum.total + "문제 중 " + need + "개 이상 맞히면") +
        (finalTest ? " 고른 중단원 모두 👑를 받아요. 틀린 문제는 오답노트에 종합 오답으로 따로 모았어요"
          : chapterId ? " 🏆를 받아요. 틀린 문제는 레슨 오답노트에 모았어요" : " ⭐를 받아요. 틀린 문제의 카드를 다시 보고 도전해 봐요"));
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
    function addButton(id, text, primary, onClick) {
      var b = el("button", "btn" + (primary ? " btn-primary" : ""), text);
      b.id = id;
      b.addEventListener("click", onClick);
      actions.appendChild(b);
    }
    if (finalTest) {
      if (ScienceQuiz.finalReady(App.data, studentId, finalIds)) {
        addButton("btn-final-again", "같은 중단원으로 다시 보기", !passed, function () {
          leave("scienceTest", { level: "final", chapterIds: finalIds });
        });
      }
      addButton("btn-final-pick", "중단원 다시 고르기", false, function () { leave("scienceFinal", { chapterIds: finalIds }); });
      if (wrongNow > 0) {
        addButton("btn-final-wrong", "오답노트에서 종합 오답 풀기", false, function () { leave("wrongNote", { tab: "science" }); });
      }
      addButton("btn-science-home", "과학 다락방", false, function () { leave("scienceHome"); });
    } else if (isFinal) {
      if (wrongLeft > 0) {
        addButton("btn-science-retry", "종합 오답 다시 풀기 (" + Math.min(wrongLeft, ScienceQuiz.RETRY_MAX) + "문제)", true, function () {
          leave("scienceTest", { level: "final", chapterId: finalChapterId, retry: true });
        });
      }
      addButton("btn-wrong-note", "오답노트로", false, function () { leave("wrongNote", { tab: "science" }); });
    }
    if (!retry && !isFinal) {
      var again = el("button", "btn" + (passed ? "" : " btn-primary"), "다시 시험 보기");
      again.id = "btn-again";
      again.addEventListener("click", function () {
        leave("scienceTest", chapterId ? { chapterId: chapterId } : { lessonId: lessonId });
      });
      actions.appendChild(again);
    }
    if (chapterId) {
      // 중단원 시험: 틀린 문제는 레슨 오답노트에 → [오답노트 보기], 그리고 [단원으로]
      if (wrongNow > 0) {
        var noteLink = el("button", "btn", "오답노트 보기");
        noteLink.id = "btn-wrong-note";
        noteLink.addEventListener("click", function () { leave("wrongNote", { tab: "science" }); });
        actions.appendChild(noteLink);
      }
      var unitBtn = el("button", "btn", Science.unitRoman(chapterFound.unit) + "단원으로");
      unitBtn.id = "btn-science-unit";
      unitBtn.addEventListener("click", function () { leave("scienceUnit", { unitId: chapterFound.unit.id }); });
      actions.appendChild(unitBtn);
    }
    if (wrongLeft > 0 && !isFinal) {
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
    if (!chapterId && !isFinal) {
      var cards = el("button", "btn", "개념카드 보기");
      cards.id = "btn-cards";
      cards.addEventListener("click", function () { leave("scienceCards", { lessonId: lessonId }); });
      var lessonBtn = el("button", "btn", "레슨으로");
      lessonBtn.id = "btn-lesson";
      lessonBtn.addEventListener("click", function () { leave("scienceLesson", { lessonId: lessonId }); });
      actions.appendChild(cards);
      actions.appendChild(lessonBtn);
    }
    box.appendChild(actions);

    // 문제마다 보기 (틀린 단골 → 틀린 문제 → 맞힌 문제)
    var review = el("div", "grammar-review");
    review.appendChild(el("h2", "", "문제마다 보기"));
    var list = el("ol", "review-list");
    list.id = "science-review";
    ScienceQuiz.reviewOrder(results).forEach(function (i) {
      var cardLesson = isFinal ? ScienceQuiz.lessonOfCard(results[i].item.question.cardRef)
        : chapterId ? results[i].item.lessonId : lessonId;
      list.appendChild(reviewItem(results[i], i, cardLesson, backParams, leave, isFinal ? "full" : chapterId ? "mark" : null));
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
  // withLesson: [카드 다시 보기] 버튼에 그 문제 레슨을 붙인다. "mark"(SC6 중단원 시험) → "카드 다시 보기 (② 밀도)",
  //   "full"(SC7 종합 시험, 중단원이 섞여서 번호까지) → "카드 다시 보기 (Ⅰ-1 ② 밀도)", null → "카드 다시 보기"
  function reviewItem(r, i, lessonId, backParams, leave, withLesson) {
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
    if (!r.correct && q.cardRef && lessonId) {
      var f = withLesson ? Science.findLesson(lessonId) : null;
      var again = el("button", "btn sq-card-again", "카드 다시 보기" +
        (!f ? "" : " (" + (withLesson === "full" ? Science.lessonLabel(lessonId)
          : Science.lessonMark(f.chapter, f.lesson) + " " + f.lesson.title) + ")"));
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
