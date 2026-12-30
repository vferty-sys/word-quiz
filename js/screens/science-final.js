// 과학 종합 시험 중단원 고르기 화면 (S26, SC7) — docs/science/S4_QUIZ_RULES.md 7장
// 문법 종합 시험 단원 고르기(S17, grammar-final.js)와 같은 모양: 중단원 목록에 고르기 칸
// 중단원 시험을 통과(🏆)한 중단원만 고를 수 있고, 못 고르는 중단원은 까닭을 보여 준다
// [전체]: 고를 수 있는 중단원(🏆)을 모두 고른다 / [다 빼기]: 고른 것을 모두 뺀다
// 3개 이상 고르면 [종합 시험 시작] → 과학 시험 화면(level "final", chapterIds)
// params = { chapterIds(처음부터 골라 둘 중단원: 시험을 그만두거나 결과에서 [중단원 다시 고르기]로 돌아올 때) }

Screens.scienceFinal = (function () {
  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  // 시험 구성 글: "5지선다 20 · 단답 5" (없는 종류는 뺀다)
  function planText() {
    var p = ScienceQuiz.finalPlan();
    return ScienceQuiz.TYPES.filter(function (t) { return p[t] > 0; })
      .map(function (t) { return ScienceQuiz.TYPE_LABEL[t] + " " + p[t]; }).join(" · ");
  }

  // 중단원마다 나오는 문제 수 글 (고른 수로 25문제를 고르게 나눈다)
  // 예: 5 → "중단원마다 5문제", 3 → "중단원마다 8~9문제", 0 → ""
  function shareText(n) {
    if (n <= 0) return "";
    var total = ScienceQuiz.finalTotal();
    var low = Math.floor(total / n);
    var high = Math.ceil(total / n);
    return "중단원마다 " + (low === high ? low : low + "~" + high) + "문제";
  }

  // 중단원 줄 아이콘: 🏆(중단원 시험 통과) 👑(종합 시험 통과)
  function badges(studentId, chapterId) {
    var box = el("span", "final-unit-badges");
    if (ScienceQuiz.chapterPassed(App.data, studentId, chapterId)) box.appendChild(Deco.icon("trophy", 26));
    if (ScienceQuiz.finalPassed(App.data, studentId, chapterId)) box.appendChild(Deco.icon("crown", 26));
    return box;
  }

  // 고를 수 없는 까닭. 예: 종합 문제가 없음 → "종합 문제가 아직 없어요", 🏆 없음 → "중단원 시험 🏆를 받으면 골라요"
  function lockReason(chapterId) {
    return ScienceQuiz.finalQuestions(chapterId).length > 0 ? "중단원 시험 🏆를 받으면 골라요" : "종합 문제가 아직 없어요";
  }

  // 과학 다락방의 종합 시험 줄: [종합 시험 🎁2] + 설명. 🏆 중단원이 3개보다 적으면 누를 수 없다. 종합 문제가 하나도 없으면 null
  // 예: 🏆 2개 → [종합 시험](누를 수 없음) + "중단원 시험을 통과(🏆)한 중단원이 3개 이상이면 열려요 (지금 2개)"
  function entryRow() {
    var any = Science.allChapters().some(function (x) { return ScienceQuiz.finalQuestions(x.chapter.id).length > 0; });
    if (!any) return null;
    var studentId = App.data.currentStudentId;
    var ready = ScienceQuiz.finalChapters(App.data, studentId).length;
    var open = ScienceQuiz.finalOpen(App.data, studentId);
    var box = el("div", "grammar-final-row science-final-row" + (open ? "" : " locked"));
    box.id = "science-final";
    var btn = el("button", "btn btn-final" + (open ? " btn-primary" : ""));
    btn.id = "btn-science-final";
    btn.appendChild(Deco.icon(open ? "crown" : "lock", 26));
    btn.appendChild(document.createTextNode("종합 시험"));
    var gift = open ? Rewards.giftLabel(App.data, studentId, Rewards.FINAL_POINTS) : "";
    if (gift) btn.appendChild(Screens.home.giftBadge(gift, "final-gift"));
    btn.disabled = !open;
    btn.addEventListener("click", function () { if (open) App.go("scienceFinal"); });
    box.appendChild(btn);
    var note = el("p", "final-note", open
      ? "🏆 중단원을 " + ScienceQuiz.FINAL_MIN_CHAPTERS + "개 이상 골라 " + ScienceQuiz.finalTotal() + "문제 · " + ScienceQuiz.FINAL_PASS_SCORE + "점 이상이면 👑"
      : "중단원 시험을 통과(🏆)한 중단원이 " + ScienceQuiz.FINAL_MIN_CHAPTERS + "개 이상이면 열려요 (지금 " + ready + "개)");
    note.id = "science-final-note";
    box.appendChild(note);
    return box;
  }

  function render(container, params) {
    params = params || {};
    var studentId = App.data.currentStudentId;
    var screen = el("div", "screen grammar-final-screen science-final-screen");

    var topBar = el("div", "top-bar");
    var backBtn = el("button", "btn btn-icon");
    backBtn.appendChild(Deco.icon("back", 20));
    backBtn.appendChild(document.createTextNode("과학 다락방"));
    backBtn.id = "btn-science-home";
    backBtn.addEventListener("click", function () { App.go("scienceHome"); });
    topBar.appendChild(backBtn);
    screen.appendChild(topBar);

    if (typeof Science === "undefined" || !Science.hasBank()) {
      screen.appendChild(el("p", "notice", "과학 자료를 찾을 수 없어요"));
      container.appendChild(screen);
      return;
    }

    var grade = Science.grade();
    var heading = el("h1", "select-title final-title");
    heading.id = "science-final-title";
    heading.appendChild(Deco.icon("crown", 34));
    heading.appendChild(document.createTextNode((grade ? Books.gradeLabel(grade) + " " : "") + "과학 종합 시험"));
    topBar.appendChild(heading);

    var min = ScienceQuiz.FINAL_MIN_CHAPTERS;
    var selectable = ScienceQuiz.finalChapters(App.data, studentId);
    screen.appendChild(el("p", "final-guide",
      "중단원 시험을 통과(🏆)한 중단원을 " + min + "개 이상 고르세요. 고른 중단원에서 " + ScienceQuiz.finalTotal() +
      "문제(" + planText() + ")를 고르게 내요. " + ScienceQuiz.FINAL_PASS_SCORE + "점 이상(" +
      ScienceQuiz.finalNeed() + "개 이상 맞힘)이면 고른 중단원 모두 👑"));

    if (selectable.length < min) {
      var locked = el("p", "notice final-locked", "중단원 시험을 통과(🏆)한 중단원이 " + min +
        "개 이상이면 종합 시험을 볼 수 있어요 (지금 " + selectable.length + "개)");
      locked.id = "science-final-locked";
      screen.appendChild(locked);
    }

    // 고르기 줄: [전체] [다 빼기] · "3개 골랐어요 · 중단원마다 8~9문제"
    var bar = el("div", "final-bar");
    var allBtn = el("button", "btn", "전체");
    allBtn.id = "btn-final-all";
    allBtn.title = "🏆 중단원 모두 고르기";
    var noneBtn = el("button", "btn", "다 빼기");
    noneBtn.id = "btn-final-none";
    var count = el("span", "final-count", "");
    count.id = "final-count";
    count.setAttribute("role", "status");
    bar.appendChild(allBtn);
    bar.appendChild(noneBtn);
    bar.appendChild(count);
    screen.appendChild(bar);

    // 중단원 목록: 고르기 칸 · 번호(Ⅰ-1) · 이름 · 🏆👑 (못 고르는 중단원은 까닭)
    var list = el("div", "final-units");
    list.id = "science-final-chapters";
    var preset = Array.isArray(params.chapterIds) ? params.chapterIds : [];
    var boxes = [];
    Science.allChapters().forEach(function (x) {
      var id = x.chapter.id;
      var can = selectable.indexOf(id) >= 0;
      var row = el("label", "final-unit" + (can ? "" : " disabled"));
      row.setAttribute("data-chapter", id);
      var cb = el("input", "final-check");
      cb.type = "checkbox";
      cb.value = id;
      cb.disabled = !can;
      cb.checked = can && preset.indexOf(id) >= 0;
      row.appendChild(cb);
      row.appendChild(el("span", "unit-num science-final-num", Science.chapterCode(id)));
      var main = el("span", "final-unit-main");
      main.appendChild(el("span", "unit-title", Science.chapterTitle(x.chapter)));
      if (!can) main.appendChild(el("span", "final-unit-lock", lockReason(id)));
      row.appendChild(main);
      row.appendChild(badges(studentId, id));
      list.appendChild(row);
      if (can) boxes.push(cb);
      cb.addEventListener("change", update);
    });
    screen.appendChild(list);

    var actions = el("div", "actions");
    var startBtn = el("button", "btn btn-primary btn-final-start");
    startBtn.id = "btn-final-start";
    startBtn.appendChild(Deco.icon("crown", 26));
    startBtn.appendChild(document.createTextNode("종합 시험 시작"));
    actions.appendChild(startBtn);
    screen.appendChild(actions);
    container.appendChild(screen);

    function chosen() {
      return boxes.filter(function (cb) { return cb.checked; }).map(function (cb) { return cb.value; });
    }

    function update() {
      var ids = chosen();
      var ok = ScienceQuiz.finalReady(App.data, studentId, ids);
      startBtn.disabled = !ok;
      count.className = "final-count" + (ok ? " ready" : "");
      count.textContent = ids.length === 0 ? "아직 고른 중단원이 없어요"
        : ids.length + "개 골랐어요 · " + (ids.length < min ? (min - ids.length) + "개 더 골라 주세요" : shareText(ids.length));
      allBtn.disabled = boxes.length === 0 || ids.length === boxes.length;
      noneBtn.disabled = ids.length === 0;
    }

    allBtn.addEventListener("click", function () {
      boxes.forEach(function (cb) { cb.checked = true; });
      update();
    });
    noneBtn.addEventListener("click", function () {
      boxes.forEach(function (cb) { cb.checked = false; });
      update();
    });
    startBtn.addEventListener("click", function () {
      var ids = chosen();
      if (!ScienceQuiz.finalReady(App.data, studentId, ids)) return;
      App.go("scienceTest", { level: "final", chapterIds: ids });
    });
    update();
  }

  return { render: render, entryRow: entryRow, shareText: shareText };
})();
