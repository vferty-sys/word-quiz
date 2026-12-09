// 기록 화면 (S10) — docs/05_DATA_SCREENS.md 3장
// 지금까지 푼 시험을 최근 순으로 보여 준다: 날짜, 단어장, 시험, 단계, 통과/실패, 맞힌 수. 단어장별로 거를 수 있다.
// 계산은 Records.list / Records.bookOptions (js/records.js)

Screens.records = (function () {
  var HEADERS = ["날짜", "단어장", "시험", "단계", "결과", "맞힌 수"];

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  // 표 한 줄
  function rowOf(r) {
    var tr = el("tr");
    [r.when, r.bookName, r.examLabel, r.stageLabel].forEach(function (text) { tr.appendChild(el("td", "", text)); });
    var result = el("td");
    result.appendChild(el("span", r.passed ? "record-pass" : "record-fail", r.passed ? "통과" : "실패"));
    tr.appendChild(result);
    tr.appendChild(el("td", "", r.score));
    return tr;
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
      rows.forEach(function (r) { tbody.appendChild(rowOf(r)); });
      table.appendChild(tbody);
      area.appendChild(table);
    }

    select.addEventListener("change", show);
    show();
  }

  return { render: render };
})();
