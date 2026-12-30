// 과학 단원 화면 (S21, SC2) — docs/science/S1 3장·S2
// 과학 다락방(S20)의 대단원 줄을 누르면 연다: 위에 [과학 다락방], 대단원 제목, 교과서 차례 안내, 중단원마다 이름·교과서 쪽수·레슨 줄
// 레슨 줄: 동그라미 번호 · 레슨 이름 · "개념카드 4장 · 시험 5문제"(열린 레슨) 또는 "준비 중"(누를 수 없음)
//   (SC5) 통과한 레슨은 ⭐, 오른쪽에 받을 수 있는 진행도 칸 🎁1 (받을 칸이 없으면 붙이지 않는다, 문법 단원 줄과 같다)
// 열린 레슨을 누르면 과학 레슨 화면(S22)
// (SC6) 중단원 칸 맨 아래 "🏆 중단원 시험" 줄 (S4 6장): 레슨을 모두 ⭐ 통과하면 열리고(누르면 과학 시험 화면), 아니면 누를 수 없고 몇 개 남았는지
//   "레슨 N개에서 10문제 · 80점 이상이면 🏆" / "레슨을 모두 ⭐ 통과하면 열려요 (⭐ 1 / 3)" / "레슨이 다 준비되면 열려요"
//   통과하면 🏆, 열렸으면 받을 수 있는 칸 🎁2(처음)·🎁1(다시, 7일 쉬는 중이면 없음)
//   (SC7) 이 중단원이 들어간 종합 시험을 통과했으면 🏆 옆에 👑 (S4 7장)
// params = { unitId }

Screens.scienceUnit = (function () {
  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  // 레슨 줄 하나. 예: 견본 → [① 순물질과 혼합물, 녹는점과 끓는점 / 개념카드 4장 · 시험 5문제]
  function lessonRow(c, l) {
    var open = Science.isOpen(l);
    var btn = el("button", "science-lesson" + (open ? " open" : " not-ready"));
    btn.setAttribute("data-lesson", l.id);
    btn.disabled = !open;
    btn.appendChild(el("span", "science-lesson-mark", Science.lessonMark(c, l)));
    var main = el("span", "science-lesson-main");
    main.appendChild(el("span", "science-lesson-title", l.title));
    main.appendChild(el("span", "science-lesson-note", Science.lessonNote(l)));
    btn.appendChild(main);
    if (open) {
      var studentId = App.data.currentStudentId;
      if (ScienceQuiz.passed(App.data, studentId, l.id)) {
        btn.className += " passed";
        var star = el("span", "science-lesson-star");
        star.appendChild(Deco.icon("star", 26));
        star.setAttribute("aria-label", "통과");
        btn.appendChild(star);
      }
      var gift = ScienceQuiz.testSize(l.id) > 0 ? Rewards.giftLabel(App.data, studentId, Rewards.lessonGift(App.data, studentId, l.id)) : "";
      if (gift) btn.appendChild(Screens.home.giftBadge(gift, "science-gift"));
      btn.title = l.title + " · 개념카드 보기";
      btn.addEventListener("click", function () { App.go("scienceLesson", { lessonId: l.id }); });
    } else {
      btn.title = "아직 준비 중인 레슨이에요";
    }
    return btn;
  }

  // 중단원 시험 줄 (SC6). 예: Ⅰ-1 레슨 3개 다 ⭐ → [🏆 중단원 시험 / 레슨 3개에서 10문제 · 80점 이상이면 🏆 / 🎁2]
  function chapterTestRow(c) {
    var studentId = App.data.currentStudentId;
    var st = ScienceQuiz.chapterStatus(App.data, studentId, c.id);
    var size = ScienceQuiz.chapterTestSize(c.id);
    var open = st.open && size > 0;
    var won = ScienceQuiz.chapterPassed(App.data, studentId, c.id);
    var btn = el("button", "science-lesson science-chapter-test" + (open ? " open" : " not-ready") + (won ? " passed" : ""));
    btn.id = "btn-chapter-test-" + c.id;
    btn.setAttribute("data-chapter-test", c.id);
    btn.disabled = !open;
    var mark = el("span", "science-lesson-mark science-chapter-mark");
    mark.appendChild(Deco.icon("trophy", 26));
    btn.appendChild(mark);
    var main = el("span", "science-lesson-main");
    main.appendChild(el("span", "science-lesson-title", "중단원 시험"));
    var note = open ? "레슨 " + st.total + "개에서 " + size + "문제 · " + ScienceQuiz.CHAPTER_PASS_SCORE + "점 이상이면 🏆"
      : st.ready < st.total ? "레슨이 다 준비되면 열려요"
      : "레슨을 모두 ⭐ 통과하면 열려요 (⭐ " + st.passed + " / " + st.total + ")";
    var noteNode = el("span", "science-lesson-note", note);
    noteNode.setAttribute("data-chapter-note", "");
    main.appendChild(noteNode);
    btn.appendChild(main);
    if (won) {
      var badge = el("span", "science-lesson-star science-chapter-trophy");
      badge.appendChild(Deco.icon("trophy", 28));
      badge.setAttribute("aria-label", "중단원 통과");
      btn.appendChild(badge);
    }
    if (ScienceQuiz.finalPassed(App.data, studentId, c.id)) {
      var crown = el("span", "science-lesson-star science-chapter-crown");
      crown.appendChild(Deco.icon("crown", 28));
      crown.setAttribute("aria-label", "종합 시험 통과");
      btn.appendChild(crown);
    }
    if (open) {
      var gift = Rewards.giftLabel(App.data, studentId, Rewards.chapterGift(App.data, studentId, c.id));
      if (gift) btn.appendChild(Screens.home.giftBadge(gift, "science-gift"));
      btn.title = "중단원 시험 보기";
      btn.addEventListener("click", function () { App.go("scienceTest", { chapterId: c.id }); });
    } else {
      btn.title = note;
    }
    return btn;
  }

  // 중단원 칸 하나: "1. 물질의 특성" + (교과서 쪽수) + 레슨 줄
  function chapterBox(u, c) {
    var box = el("section", "science-chapter");
    box.setAttribute("data-chapter", c.id);
    box.appendChild(el("h2", "science-chapter-title", Science.chapterLabel(u, c)));
    var pages = Science.chapterPages(c);
    if (pages) box.appendChild(el("p", "science-pages", pages));
    var list = el("div", "science-lessons");
    Science.lessons(c).forEach(function (l) { list.appendChild(lessonRow(c, l)); });
    if (Science.lessons(c).length > 0) list.appendChild(chapterTestRow(c));
    box.appendChild(list);
    return box;
  }

  function render(container, params) {
    var screen = el("div", "screen science-unit-screen");
    var topBar = el("div", "top-bar");
    var backBtn = el("button", "btn btn-icon");
    backBtn.appendChild(Deco.icon("back", 20));
    backBtn.appendChild(document.createTextNode("과학 다락방"));
    backBtn.id = "btn-science-home";
    backBtn.addEventListener("click", function () { App.go("scienceHome"); });
    topBar.appendChild(backBtn);
    screen.appendChild(topBar);

    var u = typeof Science !== "undefined" ? Science.unit(params.unitId) : null;
    if (!u) {
      screen.appendChild(el("p", "notice", "과학 단원을 찾을 수 없어요"));
      container.appendChild(screen);
      return;
    }

    // 제목: "Ⅰ. 물질의 특성 · 중2 과학"
    var grade = Science.grade();
    var heading = el("h1", "select-title", Science.unitLabel(u) + " ");
    heading.id = "science-unit-title";
    heading.appendChild(el("span", "select-exam", "· " + (grade ? Books.gradeLabel(grade) + " " : "") + "과학"));
    topBar.appendChild(heading);
    var counts = Science.unitCounts(u);
    screen.appendChild(el("p", "select-subname", "중단원 " + counts.chapters + "개 · 레슨 " + counts.lessons + "개" +
      (counts.open > 0 ? " · 열린 레슨 " + counts.open + "개" : " · 모두 준비 중")));

    if (!Science.matched()) {
      var matching = el("p", "science-matching", Science.MATCHING_NOTE);
      matching.id = "science-matching";
      screen.appendChild(matching);
    }

    var chapters = el("div", "science-chapters");
    chapters.id = "science-chapters";
    Science.chapters(u).forEach(function (c) { chapters.appendChild(chapterBox(u, c)); });
    screen.appendChild(chapters);
    container.appendChild(screen);
  }

  return { render: render };
})();
