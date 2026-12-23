// 과학 레슨 화면 (S22, SC2·SC3) — docs/science/S1 3장, S3 5장
// 과학 단원 화면에서 열린 레슨을 누르면 연다: 위에 [Ⅰ단원으로] [과학 다락방], 레슨 이름, 어느 단원인지, 이 레슨에서 할 일
// [개념카드 보기]를 누르면 개념카드 화면(S23)으로 간다 (SC3). 레슨 시험(SC4)은 아직 "곧 열려요" 안내
// 준비 중인 레슨이면 "아직 준비 중이에요"
// params = { lessonId, cardsDone }  cardsDone: 개념카드 마지막 장에서 [다 봤어요]로 돌아왔을 때 true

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
      var cardCount = Science.cards(found.lesson.id).length;
      if (params.cardsDone) {
        var done = el("p", "notice science-cards-done", "개념카드 " + cardCount + "장을 끝까지 봤어요!");
        done.id = "science-cards-done";
        box.appendChild(done);
      }
      var start = el("button", "btn btn-primary btn-science-cards", "개념카드 보기 (" + cardCount + "장)");
      start.id = "btn-science-cards";
      start.disabled = cardCount === 0;
      start.addEventListener("click", function () {
        App.go("scienceCards", { lessonId: found.lesson.id });
      });
      box.appendChild(start);
      var soon = el("p", "notice science-soon", "레슨 시험은 곧 열려요 (준비 중)");
      soon.id = "science-soon";
      box.appendChild(soon);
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
