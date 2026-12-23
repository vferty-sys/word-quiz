// 과학 레슨 화면 (S22, SC2·SC3·SC4) — docs/science/S1 3장, S3 5장
// 과학 단원 화면에서 열린 레슨을 누르면 연다: 위에 [Ⅰ단원으로] [과학 다락방], 레슨 이름, 어느 단원인지, 이 레슨에서 할 일
// [개념카드 보기] → 개념카드 화면(S23). 카드 마지막 장의 [시험 시작] → 레슨 시험(S24)
// 처음에는 카드부터 보게 하고, 카드를 한 번 끝까지 본 뒤(cardsSeen)에는 [바로 시험]도 보인다 (S3 5장)
// 준비 중인 레슨이면 "아직 준비 중이에요"
// (SC5) 시험을 본 레슨: "⭐ 통과" 또는 "최고 N점 · 5문제를 다 맞히면 ⭐", 시험 버튼에 받을 수 있는 진행도 칸 🎁1
// params = { lessonId }

Screens.scienceLesson = (function () {
  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function backButton(id, text, onClick) {
    var btn = el("button", "btn btn-icon");
    btn.appendChild(Deco.icon("back", 20));
    btn.appendChild(document.createTextNode(text));
    btn.id = id;
    btn.addEventListener("click", onClick);
    return btn;
  }

  function render(container, params) {
    params = params || {};
    var screen = el("div", "screen science-lesson-screen");
    var topBar = el("div", "top-bar");
    var found = typeof Science !== "undefined" ? Science.findLesson(params.lessonId) : null;
    if (found) {
      topBar.appendChild(backButton("btn-science-unit", Science.unitRoman(found.unit) + "단원으로", function () {
        App.go("scienceUnit", { unitId: found.unit.id });
      }));
    }
    topBar.appendChild(backButton("btn-science-home", "과학 다락방", function () { App.go("scienceHome"); }));
    screen.appendChild(topBar);

    if (!found) {
      screen.appendChild(el("p", "notice", "과학 레슨을 찾을 수 없어요"));
      container.appendChild(screen);
      return;
    }

    // 제목: "① 순물질과 혼합물, 녹는점과 끓는점", 그 아래 "Ⅰ. 물질의 특성 › 1. 물질의 특성"
    var heading = el("h1", "select-title", Science.lessonMark(found.chapter, found.lesson) + " " + found.lesson.title);
    heading.id = "science-lesson-title";
    topBar.appendChild(heading);
    screen.appendChild(el("p", "select-subname", Science.unitLabel(found.unit) + " › " + Science.chapterLabel(found.unit, found.chapter)));

    var box = el("div", "science-lesson-box");
    box.id = "science-lesson-box";
    if (Science.isOpen(found.lesson)) {
      box.appendChild(el("p", "science-lesson-plan", Science.lessonNote(found.lesson)));
      box.appendChild(el("p", "science-lesson-how", "개념카드를 한 장씩 넘겨 보고, 바로 짧은 시험을 봐요"));
      var studentId = App.data.currentStudentId;
      var best = ScienceQuiz.bestScore(App.data, studentId, found.lesson.id);
      if (best !== null) {
        var status = el("p", "science-lesson-status");
        status.id = "science-lesson-status";
        if (ScienceQuiz.passed(App.data, studentId, found.lesson.id)) {
          status.className += " is-passed";
          status.appendChild(Deco.icon("star", 24));
          status.appendChild(document.createTextNode("통과한 레슨이에요 · 다시 보면 안 나온 문제부터 나와요"));
        } else {
          status.textContent = "지난번 최고 " + best + "점 · 문제를 다 맞히면 ⭐를 받아요";
        }
        box.appendChild(status);
      }
      var gift = Rewards.giftLabel(App.data, studentId, Rewards.lessonGift(App.data, studentId, found.lesson.id));
      var cardCount = Science.cards(found.lesson.id).length;
      var testCount = ScienceQuiz.testSize(found.lesson.id);
      var seen = ScienceQuiz.cardsSeen(App.data, App.data.currentStudentId, found.lesson.id) || cardCount === 0;
      var actions = el("div", "science-lesson-actions");
      var start = el("button", "btn " + (seen && testCount > 0 ? "" : "btn-primary ") + "btn-science-cards", "개념카드 보기 (" + cardCount + "장)");
      start.id = "btn-science-cards";
      start.disabled = cardCount === 0;
      start.addEventListener("click", function () {
        App.go("scienceCards", { lessonId: found.lesson.id });
      });
      actions.appendChild(start);
      if (seen && testCount > 0) {
        var test = el("button", "btn btn-primary btn-science-test", "바로 시험 (" + testCount + "문제)");
        test.id = "btn-science-test";
        if (gift) test.appendChild(el("span", "gift-badge start-gift", gift));
        test.addEventListener("click", function () {
          App.go("scienceTest", { lessonId: found.lesson.id });
        });
        actions.appendChild(test);
      }
      box.appendChild(actions);
      if (testCount === 0) {
        var none = el("p", "notice science-soon", "이 레슨은 아직 시험 문제가 없어요");
        none.id = "science-soon";
        box.appendChild(none);
      } else if (!seen) {
        var first = el("p", "science-first", "처음에는 개념카드를 끝까지 보고 시험을 봐요. 마지막 카드에서 [시험 시작]을 눌러요");
        first.id = "science-first";
        box.appendChild(first);
      }
    } else {
      var wait = el("p", "notice science-soon", "이 레슨은 아직 준비 중이에요");
      wait.id = "science-soon";
      box.appendChild(wait);
    }
    screen.appendChild(box);
    container.appendChild(screen);
  }

  return { render: render };
})();
