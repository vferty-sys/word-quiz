// 과학 다락방 (S20, SC2) — docs/science/S1 3장·S2
// 홈 인사 칸의 친구 얼굴(하린)을 누르면 연다 (2026-12-23 부모님 결정: 홈을 아래로 내려 과학 칸을 찾지 않고, 따로 된 과학 홈 화면)
// 위에 [홈으로]·"과학 다락방 · 중2 과학2", 칸 안: 안내, 학년 탭(과학 자료가 있는 중2만, 다른 학년은 "준비 중"),
//   교과서 차례 안내(textbook.matched가 아닐 때), 대단원 줄 8개, 요약 줄
// 대단원 줄을 누르면 과학 단원 화면(S21: 중단원·레슨 목록)
// (SC7) 맨 아래 [종합 시험] 줄 (S4 7장, 문법 칸과 같은 모양): 🏆 중단원이 3개 이상이면 열려서 중단원 고르기 화면(S26)으로
// params = {} (없음)

Screens.scienceHome = (function () {
  // 칸 위로 얼굴을 내민 친구: 홈에서 누른 친구와 같은 하린 (Cheer.FRIENDS 번호)
  var PEEK = 1;

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  // 학년 탭 6개: 과학 자료가 있는 학년(지금은 중2)만 누를 수 있고 "51레슨", 나머지는 "준비 중"
  // 과학은 한 학년뿐이라 저장하지 않는다 (늘 그 학년이 골라져 있다)
  function gradeTabs(grade) {
    var tabs = el("div", "grade-tabs science-tabs");
    tabs.id = "science-tabs";
    var total = Science.counts().lessons;
    Books.GRADES.forEach(function (g) {
      var ready = g.id === grade;
      var tab = el("button", "grade-tab" + (ready ? " active" : " not-ready"));
      tab.setAttribute("data-grade", g.id);
      tab.setAttribute("aria-pressed", ready ? "true" : "false");
      tab.disabled = !ready;
      tab.appendChild(el("span", "grade-name", g.label));
      tab.appendChild(el("span", "grade-count", ready ? total + "레슨" : "준비 중"));
      tabs.appendChild(tab);
    });
    return tabs;
  }

  // 대단원 줄 하나: 로마 숫자 · 제목 · 중단원 이름들 · "레슨 6개 · 1개 열림"(열린 레슨이 없으면 "레슨 8개 · 준비 중")
  // 준비 중인 대단원도 눌러서 중단원·레슨 목록을 볼 수 있다
  // 예: Ⅰ. 물질의 특성 → "Ⅰ 물질의 특성 / 물질의 특성 · 혼합물의 분리 / 레슨 6개 · 1개 열림"
  function unitRow(u) {
    var counts = Science.unitCounts(u);
    var row = el("div", "unit-row science-unit-row" + (counts.open > 0 ? " has-open" : " not-ready-unit"));
    row.setAttribute("data-unit", u.id);
    var open = el("button", "unit-open");
    open.appendChild(el("span", "unit-num science-roman", Science.unitRoman(u)));
    var main = el("span", "unit-main");
    main.appendChild(el("span", "unit-title", u.title));
    main.appendChild(el("span", "unit-topics", Science.chapters(u).map(Science.chapterTitle).join(" · ")));
    main.appendChild(el("span", "unit-score", "레슨 " + counts.lessons + "개 · " + (counts.open > 0 ? counts.open + "개 열림" : "준비 중")));
    open.appendChild(main);
    open.title = Science.unitLabel(u) + " · 중단원과 레슨 보기";
    open.addEventListener("click", function () { App.go("scienceUnit", { unitId: u.id }); });
    row.appendChild(open);
    return row;
  }

  function render(container) {
    var screen = el("div", "screen science-home-screen");
    var topBar = el("div", "top-bar");
    var homeBtn = el("button", "btn btn-icon");
    homeBtn.appendChild(Deco.icon("back", 20));
    homeBtn.appendChild(document.createTextNode("홈으로"));
    homeBtn.id = "btn-home";
    homeBtn.addEventListener("click", function () { App.go("home"); });
    topBar.appendChild(homeBtn);
    screen.appendChild(topBar);

    if (typeof Science === "undefined" || !Science.hasBank()) {
      screen.appendChild(el("p", "notice", "과학 자료를 찾을 수 없어요"));
      container.appendChild(screen);
      return;
    }

    // 제목: "과학 다락방 · 중2 과학2"
    var grade = Science.grade();
    var heading = el("h1", "select-title", "과학 다락방 ");
    heading.id = "science-home-title";
    heading.appendChild(el("span", "select-exam", "· " + (grade ? Books.gradeLabel(grade) + " " : "") + Science.bookName()));
    topBar.appendChild(heading);

    var column = el("div", "book-column science-column");
    column.setAttribute("data-exam", "science");
    var peek = Deco.face(PEEK, 88);
    peek.classList.add("column-peek");
    column.appendChild(peek);
    column.appendChild(el("p", "grammar-guide science-guide", "대단원을 누르면 중단원과 레슨이 보여요. 레슨마다 개념카드를 보고 짧은 시험을 봐요"));
    column.appendChild(gradeTabs(grade));

    if (!Science.matched()) {
      var matching = el("p", "science-matching", Science.MATCHING_NOTE);
      matching.id = "science-matching";
      column.appendChild(matching);
    }

    var list = el("div", "unit-list science-unit-list");
    list.id = "science-unit-list";
    Science.units().forEach(function (u) { list.appendChild(unitRow(u)); });
    column.appendChild(list);

    var c = Science.counts();
    var summary = el("p", "lesson-summary", (grade ? Books.gradeLabel(grade) + " " : "") + Science.bookName() + " · 대단원 " + c.units +
      " · 중단원 " + c.chapters + " · 레슨 " + c.lessons + " · 열린 레슨 " + c.open);
    summary.id = "science-summary";
    column.appendChild(summary);
    var finalRow = Object.prototype.hasOwnProperty.call(Screens, "scienceFinal") ? Screens.scienceFinal.entryRow() : null;
    if (finalRow) column.appendChild(finalRow);
    screen.appendChild(column);
    container.appendChild(screen);
  }

  return { render: render };
})();
