// 기록 화면 (S10) — docs/05_DATA_SCREENS.md 3장
// 지금까지 푼 시험을 최근 순으로 보여 준다: 날짜, 단어장, 시험, 단계, 통과/실패, 맞힌 수. 단어장별로 거를 수 있다.
// 계산은 Records.list / Records.bookOptions (js/records.js)
// 옛 백백시험 기록은 지우지 않고 "백백시험(지난 기록)"으로 흐리게 보여 준다 (U1, 보기만)
// AI 채점 도우미가 판단한 답이 있는 기록은 결과 칸에 표시(AI 인정 N · 부모님 확인 N)를 달고, 그 줄 아래에 답 목록을 펼쳐 보여 준다

Screens.records = (function () {
  var HEADERS = ["날짜", "단어장", "시험", "단계", "결과", "맞힌 수"];

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  // AI가 판단한 답 세기. 예: [accepted, review, review] → { accepted: 1, review: 2 }
  function aiCount(attempt) {
    var count = { accepted: 0, review: 0 };
    (attempt.aiItems || []).forEach(function (item) { if (item && count[item.kind] !== undefined) count[item.kind]++; });
    return count;
  }

  // 표 한 줄 (+ AI가 판단한 답이 있으면 그 아래 펼친 줄)
  function rowsOf(r) {
    var tr = el("tr", r.past ? "record-past" : "");
    [r.when, r.bookName, r.examLabel, r.stageLabel].forEach(function (text) { tr.appendChild(el("td", "", text)); });
    var result = el("td");
    result.appendChild(el("span", r.passed ? "record-pass" : "record-fail", r.passed ? "통과" : "실패"));
    var count = aiCount(r.attempt);
    if (count.accepted) result.appendChild(el("span", "ai-badge ai-accepted", "AI 인정 " + count.accepted));
    if (count.review) result.appendChild(el("span", "ai-badge ai-review", "부모님 확인 " + count.review));
    tr.appendChild(result);
    tr.appendChild(el("td", "", r.score));
    var rows = [tr];
    var list = count.accepted || count.review ? Screens.result.aiList(r.attempt.aiItems) : null;
    if (list) {
      list.removeAttribute("id");
      var legend = list.querySelector(".hint"); // 설명 글은 결과 화면에만 (기록 줄마다 되풀이하지 않는다)
      if (legend) list.removeChild(legend);
      var more = el("tr", "record-ai-row");
      var cell = el("td");
      cell.colSpan = HEADERS.length;
      cell.appendChild(list);
      more.appendChild(cell);
      rows.push(more);
    }
    return rows;
  }

  function render(container) {
    var screen = el("div", "screen records-screen");

    var topBar = el("div", "top-bar");
    var homeBtn = el("button", "btn", "홈으로");
    homeBtn.id = "btn-home";
    homeBtn.addEventListener("click", function () { App.go("home"); });
    topBar.appendChild(homeBtn);
    topBar.appendChild(el("h1", "select-title", "기록"));
    screen.appendChild(topBar);

    var select = el("select", "records-filter");
    select.id = "records-filter";
    select.setAttribute("aria-label", "단어장 고르기");
    Records.bookOptions(App.data).forEach(function (o) {
      var option = el("option", "", o.label);
      option.value = o.value;
      select.appendChild(option);
    });
    screen.appendChild(select);

    var area = el("div", "records-area");
    screen.appendChild(area);
    container.appendChild(screen);

    // 고른 단어장의 기록을 다시 그린다
    function show() {
      area.innerHTML = "";
      var rows = Records.list(App.data, select.value);
      if (rows.length === 0) {
        area.appendChild(el("p", "empty", "아직 기록이 없어요"));
        return;
      }
      var table = el("table", "records-table");
      table.id = "records-table";
      var headRow = el("tr");
      HEADERS.forEach(function (h) { headRow.appendChild(el("th", "", h)); });
      var thead = el("thead");
      thead.appendChild(headRow);
      table.appendChild(thead);
      var tbody = el("tbody");
      rows.forEach(function (r) { rowsOf(r).forEach(function (row) { tbody.appendChild(row); }); });
      table.appendChild(tbody);
      area.appendChild(table);
    }

    select.addEventListener("change", show);
    show();
  }

  return { render: render };
})();
