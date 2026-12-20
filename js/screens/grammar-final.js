// 문법 종합 시험 단원 고르기 화면 (U8) — docs/08_MODE_GRAMMAR.md 13장
// 그 학년 단원 목록에 고르기 칸. 고난이도를 통과(🏆)한 단원만 고를 수 있고, 못 고르는 단원은 까닭을 보여 준다
// [전체]: 고를 수 있는 단원(🏆)을 모두 고른다 / [다 빼기]: 고른 것을 모두 뺀다
// 3단원 이상 고르면 [종합 시험 시작] → 문법 시험 화면(level "final", unitIds)
// 홈 [종합 시험]은 🏆 단원이 3개 이상일 때만 눌려서, [전체]도 늘 3단원 이상이다
// params = { grade(학년 id), unitIds(처음부터 골라 둘 단원: 시험을 그만두거나 결과에서 [단원 다시 고르기]로 돌아올 때) }

Screens.grammarFinal = (function () {
  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  // 시험 구성 글: "객관식 12 · 주관식 4 · 영작 4"
  function planText() {
    return Grammar.TYPES.map(function (t) { return Grammar.TYPE_LABEL[t] + " " + Grammar.FINAL_PLAN[t]; }).join(" · ");
  }

  // 단원마다 나오는 문제 수 글 (고른 단원 수로 20문제를 고르게 나눈다)
  // 예: 4 → "단원마다 5문제", 3 → "단원마다 6~7문제", 0 → ""
  function shareText(n) {
    if (n <= 0) return "";
    var low = Math.floor(Grammar.FINAL_TOTAL / n);
    var high = Math.ceil(Grammar.FINAL_TOTAL / n);
    return "단원마다 " + (low === high ? low : low + "~" + high) + "문제";
  }

  // 단원 줄 아이콘: ⭐(기본 통과) 🏆(고난이도 통과) 👑(종합 통과)
  function badges(studentId, u) {
    var box = el("span", "final-unit-badges");
    if (Grammar.unitStats(App.data, studentId, u.id).passed) box.appendChild(Deco.icon("star", 24));
    if (Grammar.unitStats(App.data, studentId, u.id, "advanced").passed) box.appendChild(Deco.icon("trophy", 26));
    if (Grammar.unitStats(App.data, studentId, u.id, "final").passed) box.appendChild(Deco.icon("crown", 26));
    return box;
  }

  // 고를 수 없는 까닭. 예: 종합 문제가 없음 → "종합 문제가 아직 없어요", 🏆 없음 → "고난이도 🏆를 받으면 골라요"
  function lockReason(u) {
    return Grammar.hasFinal(u) ? "고난이도 🏆를 받으면 골라요" : "종합 문제가 아직 없어요";
  }

  function render(container, params) {
    var studentId = App.data.currentStudentId;
    var grade = Books.isGrade(params.grade) ? params.grade : Books.DEFAULT_GRADE;
    var screen = el("div", "screen grammar-final-screen");

    var topBar = el("div", "top-bar");
    var homeBtn = el("button", "btn btn-icon");
    homeBtn.appendChild(Deco.icon("back", 20));
    homeBtn.appendChild(document.createTextNode("홈으로"));
    homeBtn.id = "btn-home";
    homeBtn.addEventListener("click", function () { App.go("home"); });
    topBar.appendChild(homeBtn);
    var heading = el("h1", "select-title final-title");
    heading.id = "final-title";
    heading.appendChild(Deco.icon("crown", 34));
    heading.appendChild(document.createTextNode(Books.gradeLabel(grade) + " 문법 종합 시험"));
    topBar.appendChild(heading);
    screen.appendChild(topBar);

    var units = Grammar.units(grade);
    var selectable = Grammar.finalUnits(App.data, studentId, grade);
    screen.appendChild(el("p", "final-guide",
      "고난이도를 통과(🏆)한 단원을 " + Grammar.FINAL_MIN_UNITS + "단원 이상 고르세요. 고른 단원에서 " + Grammar.FINAL_TOTAL +
      "문제(" + planText() + ")를 고르게 내요. " + Grammar.FINAL_PASS_SCORE + "점 이상(" +
      Math.ceil(Grammar.FINAL_TOTAL * Grammar.FINAL_PASS_SCORE / 100) + "개 이상 맞힘)이면 고른 단원 모두 👑"));

    if (selectable.length < Grammar.FINAL_MIN_UNITS) {
      var locked = el("p", "notice final-locked", "고난이도를 통과(🏆)한 단원이 " + Grammar.FINAL_MIN_UNITS +
        "개 이상이면 종합 시험을 볼 수 있어요 (지금 " + selectable.length + "개)");
      locked.id = "final-locked";
      screen.appendChild(locked);
    }

    // 고르기 줄: [전체] [다 빼기] · "3단원 골랐어요 · 단원마다 6~7문제"
    var bar = el("div", "final-bar");
    var allBtn = el("button", "btn", "전체");
    allBtn.id = "btn-final-all";
    allBtn.title = "🏆 단원 모두 고르기";
    var noneBtn = el("button", "btn", "다 빼기");
    noneBtn.id = "btn-final-none";
    var count = el("span", "final-count", "");
    count.id = "final-count";
    count.setAttribute("role", "status");
    bar.appendChild(allBtn);
    bar.appendChild(noneBtn);
    bar.appendChild(count);
    screen.appendChild(bar);

    // 단원 목록: 고르기 칸 · 번호 · 제목 · ⭐🏆👑 (못 고르는 단원은 까닭)
    var list = el("div", "final-units");
    list.id = "final-units";
    var preset = Array.isArray(params.unitIds) ? params.unitIds : [];
    var boxes = [];
    units.forEach(function (u) {
      var can = Grammar.finalSelectable(App.data, studentId, u.id);
      var row = el("label", "final-unit" + (can ? "" : " disabled"));
      row.setAttribute("data-unit", u.id);
      var cb = el("input", "final-check");
      cb.type = "checkbox";
      cb.value = u.id;
      cb.disabled = !can;
      cb.checked = can && preset.indexOf(u.id) >= 0;
      row.appendChild(cb);
      row.appendChild(el("span", "unit-num", String(u.order)));
      var main = el("span", "final-unit-main");
      main.appendChild(el("span", "unit-title", u.title));
      if (!can) main.appendChild(el("span", "final-unit-lock", lockReason(u)));
      row.appendChild(main);
      row.appendChild(badges(studentId, u));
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
      var ok = Grammar.finalReady(App.data, studentId, ids);
      startBtn.disabled = !ok;
      count.className = "final-count" + (ok ? " ready" : "");
      count.textContent = ids.length === 0 ? "아직 고른 단원이 없어요"
        : ids.length + "단원 골랐어요 · " + shareText(ids.length) +
          (ok || ids.length >= Grammar.FINAL_MIN_UNITS ? "" : " · " + (Grammar.FINAL_MIN_UNITS - ids.length) + "단원 더 골라 주세요");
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
      if (!Grammar.finalReady(App.data, studentId, ids)) return;
      App.go("grammarTest", { level: "final", unitIds: ids, grade: grade, from: "final" });
    });
    update();
  }

  return { render: render, shareText: shareText };
})();
