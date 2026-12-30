// 기록 화면 (S10) — docs/05_DATA_SCREENS.md 3장
// 지금까지 푼 시험을 최근 순으로 보여 준다: 날짜, 단어장, 시험, 단계, 통과/실패, 맞힌 수. 단어장별로 거를 수 있다.
// 계산은 Records.list / Records.bookOptions (js/records.js)
// 옛 백백시험 기록은 지우지 않고 저장해 두지만 이 화면에는 보이지 않는다 (U1, 2026-12-18 사용자 결정)
// AI 채점 도우미가 판단한 답이 있는 기록은 결과 칸에 표시(AI 인정 N · 부모님 확인 N)를 달고, 그 줄 아래에 답 목록을 펼쳐 보여 준다
// 위에 [단어] [문법] 탭 (U4). 문법 칸: 날짜, 단원, 시험(시험·오답 다시 풀기), 결과, 점수
//   채점 보류인 영작은 그 줄 아래에 펼치고 [맞음] [틀림]으로 부모님이 판정한다 (결과 화면과 같은 판정 칸, 09 문서 2장 5)
//   AI가 채점한 영작(U5)은 결과 칸에 "AI 인정 N"·"AI 오답 N"을 달고, 그 줄 아래에 펼쳐 AI 의견과 함께 보여 준다 (보기만)
// [과학] 탭 (SC5, docs/science/S1 4장): 날짜, 레슨, 시험(시험·오답 다시 풀기), 결과(통과 ⭐·실패·끝), 점수
//   중단원 시험(SC6)은 "통과 🏆", 종합 시험(SC7)은 "과학 종합 시험 (Ⅰ-1 · Ⅰ-2 · Ⅱ-1)"·"통과 👑"
// params = { tab: "word" | "grammar" | "science", unlocked(문법 판정 비밀번호를 이 화면에서 이미 넣음) }

Screens.records = (function () {
  var HEADERS = ["날짜", "단어장", "시험", "단계", "결과", "맞힌 수"];
  var GRAMMAR_HEADERS = ["날짜", "단원", "시험", "결과", "점수"];
  var SCIENCE_HEADERS = ["날짜", "레슨", "시험", "결과", "점수"];
  var TABS = [{ id: "word", label: "단어" }, { id: "grammar", label: "문법" }, { id: "science", label: "과학" }];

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
    var tr = el("tr");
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

  // 문법이 있는지 (문법 로직과 문제은행이 있을 때만 탭을 둔다)
  function hasGrammar() {
    return typeof Grammar !== "undefined" && Grammar.allUnits().length > 0;
  }

  // 과학이 있는지 (과학 로직과 열린 레슨이 있을 때만 [과학] 탭을 둔다, SC5)
  function hasScience() {
    return typeof ScienceQuiz !== "undefined" && typeof Science !== "undefined" && Science.openLessons().length > 0;
  }

  // 처음 열 탭 고르기 (기록·오답노트 같이 씀): 부른 쪽이 탭을 정했으면 그대로,
  // 정하지 않았으면 단어 칸이 비어 있을 때만 다른 탭 (문법 → 과학 순서로, 무엇이 있는 칸부터)
  // 예: pickTab(undefined, 0, 7) → "grammar", pickTab(undefined, 3, 7) → "word",
  //     pickTab(undefined, 0, 0) → "word", pickTab("word", 0, 7) → "word",
  //     pickTab(undefined, 0, 0, 2) → "science", pickTab("science", 3, 1, 0) → "science"
  function pickTab(asked, wordCount, grammarCount, scienceCount) {
    if (asked === "word" || asked === "grammar" || asked === "science") return asked;
    if (wordCount > 0) return "word";
    if (grammarCount > 0) return "grammar";
    return scienceCount > 0 ? "science" : "word";
  }

  // 위쪽 탭 줄 (기록·오답노트 같이 씀). tabs = [{ id, label, count(없어도 됨) }], current: 지금 탭 id, onPick(id)
  // count가 1 이상이면 이름 옆에 작은 개수 표시 (다른 탭에 무엇이 있는지 보이게)
  // 예: tabBar("records-tabs", [{ id: "word", label: "단어", count: 0 }, { id: "grammar", label: "문법", count: 3 }], "word", fn)
  //     → [단어] [문법 3]
  function tabBar(id, tabs, current, onPick) {
    var bar = el("div", "tab-bar");
    bar.id = id;
    bar.setAttribute("role", "tablist");
    tabs.forEach(function (t) {
      var on = t.id === current;
      var btn = el("button", "tab-btn" + (on ? " active" : ""), t.label);
      if (t.count > 0) btn.appendChild(el("span", "tab-count", String(t.count)));
      btn.setAttribute("data-tab", t.id);
      btn.setAttribute("role", "tab");
      btn.setAttribute("aria-selected", on ? "true" : "false");
      btn.addEventListener("click", function () { if (!on) onPick(t.id); });
      bar.appendChild(btn);
    });
    return bar;
  }

  // 문법 기록 한 줄 (+ 채점 보류가 있으면 그 아래 판정 줄)
  function grammarRowsOf(r, ctx) {
    var tr = el("tr", r.advanced ? "record-advanced" : r.final ? "record-advanced record-final" : "");
    [r.when, r.unitName, r.kindLabel].forEach(function (text) { tr.appendChild(el("td", "", text)); });
    var result = el("td");
    result.appendChild(el("span", r.attempt.retry ? "record-done" : r.passed ? "record-pass" : "record-fail", r.resultLabel));
    if (r.aiAccepted) result.appendChild(el("span", "ai-badge ai-accepted", "AI 인정 " + r.aiAccepted));
    if (r.aiRejected) result.appendChild(el("span", "ai-badge ai-rejected", "AI 오답 " + r.aiRejected));
    if (r.pending) result.appendChild(el("span", "ai-badge ai-review", "채점 보류 " + r.pending));
    if (r.judged) result.appendChild(el("span", "ai-badge judged-badge", "부모님 판정 " + r.judged));
    tr.appendChild(result);
    tr.appendChild(el("td", "", r.score));
    var rows = [tr];
    // 펼쳐 보일 문제: 채점 보류(판정 칸)와 AI가 채점한 영작(보기만)
    var shown = r.attempt.items.map(function (it, i) { return i; }).filter(function (i) {
      var it = r.attempt.items[i];
      return !!it && (it.correct === null || it.ai === "accepted" || it.ai === "rejected");
    });
    if (shown.length > 0) {
      var more = el("tr", "record-ai-row" + (r.pending ? " record-pending-row" : ""));
      var cell = el("td");
      cell.colSpan = GRAMMAR_HEADERS.length;
      var list = el("ol", "review-list");
      shown.forEach(function (i) {
        list.appendChild(Screens.grammarResult.reviewItem(r.attempt, i, ctx));
      });
      cell.appendChild(list);
      more.appendChild(cell);
      rows.push(more);
    }
    return rows;
  }

  // [문법] 칸: 문법 기록 표
  function renderGrammar(screen, opts) {
    var rows = Records.grammarList(App.data);
    if (rows.length === 0) {
      screen.appendChild(el("p", "empty", "아직 문법 기록이 없어요"));
      return;
    }
    var ctx = {
      unlocked: !!opts.unlocked,
      done: function () { App.go("records", { tab: "grammar", unlocked: ctx.unlocked, keepScroll: true }); }
    };
    var table = el("table", "records-table grammar-records-table");
    table.id = "grammar-records-table";
    var headRow = el("tr");
    GRAMMAR_HEADERS.forEach(function (h) { headRow.appendChild(el("th", "", h)); });
    var thead = el("thead");
    thead.appendChild(headRow);
    table.appendChild(thead);
    var tbody = el("tbody");
    rows.forEach(function (r) { grammarRowsOf(r, ctx).forEach(function (row) { tbody.appendChild(row); }); });
    table.appendChild(tbody);
    screen.appendChild(table);
  }

  // [과학] 칸: 과학 기록 표 (SC5)
  function renderScience(screen) {
    var rows = Records.scienceList(App.data);
    if (rows.length === 0) {
      screen.appendChild(el("p", "empty", "아직 과학 기록이 없어요"));
      return;
    }
    var table = el("table", "records-table science-records-table");
    table.id = "science-records-table";
    var headRow = el("tr");
    SCIENCE_HEADERS.forEach(function (h) { headRow.appendChild(el("th", "", h)); });
    var thead = el("thead");
    thead.appendChild(headRow);
    table.appendChild(thead);
    var tbody = el("tbody");
    rows.forEach(function (r) {
      var tr = el("tr", r.final ? "record-final" : "");
      [r.when, r.lessonName, r.kindLabel].forEach(function (text) { tr.appendChild(el("td", "", text)); });
      var result = el("td");
      result.appendChild(el("span", r.attempt.retry ? "record-done" : r.passed ? "record-pass" : "record-fail", r.resultLabel));
      tr.appendChild(result);
      tr.appendChild(el("td", "", r.score));
      tbody.appendChild(tr);
    });
    table.appendChild(tbody);
    screen.appendChild(table);
  }

  function render(container, params) {
    var opts = params || {};
    var screen = el("div", "screen records-screen");

    var topBar = el("div", "top-bar");
    var homeBtn = el("button", "btn", "홈으로");
    homeBtn.id = "btn-home";
    homeBtn.addEventListener("click", function () { App.go("home"); });
    topBar.appendChild(homeBtn);
    topBar.appendChild(el("h1", "select-title", "기록"));
    screen.appendChild(topBar);

    var withGrammar = hasGrammar();
    var withScience = hasScience();
    if (withGrammar || withScience) {
      var wordCount = Records.list(App.data, "all").length;
      var grammarCount = withGrammar ? Records.grammarList(App.data).length : 0;
      var scienceCount = withScience ? Records.scienceList(App.data).length : 0;
      var tab = pickTab(opts.tab, wordCount, grammarCount, scienceCount);
      if ((tab === "grammar" && !withGrammar) || (tab === "science" && !withScience)) tab = "word";
      var tabs = [{ id: "word", label: TABS[0].label, count: wordCount }];
      if (withGrammar) tabs.push({ id: "grammar", label: TABS[1].label, count: grammarCount });
      if (withScience) tabs.push({ id: "science", label: TABS[2].label, count: scienceCount });
      screen.appendChild(tabBar("records-tabs", tabs, tab, function (t) { App.go("records", { tab: t }); }));
      if (tab === "grammar" || tab === "science") {
        if (tab === "grammar") renderGrammar(screen, opts);
        else renderScience(screen);
        container.appendChild(screen);
        return;
      }
    }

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

  return { render: render, tabBar: tabBar, pickTab: pickTab, hasGrammar: hasGrammar, hasScience: hasScience };
})();
