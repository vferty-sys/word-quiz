// 문법 단원 화면 (S15, U4) — docs/08_MODE_GRAMMAR.md 6장, grammar/README.md 4장
// 단원을 누르면 개념 카드(concept: 핵심 한 줄 · 핵심 공식 · 소제목 묶음 · 예문, U10)를 먼저 보여 주고 [시험 시작]
// 예문 옆 🔊는 지금 발음(🔊) 설정을 따른다 (발음이 꺼져 있거나 영어 목소리가 없으면 버튼이 없다)
// 틀린 문제가 있으면 [오답 다시 풀기 (N문제)] (08 문서 8장)
// 기본 영작 문제가 있으면 [영작 연습 (N문제)]: 단어 카드를 순서대로 놓는 연습 (U12, 09 문서 8장. 시험 앞 연습이라 점수·⭐에 안 들어감)
// 왼쪽은 개념 카드, 오른쪽은 안내 친구와 점수·[시험 시작] (개념 카드를 내려 읽어도 오른쪽이 따라와서 버튼이 늘 보인다)
// 고난이도 줄(U6, 08 문서 11장): 왼쪽 개념 카드 바로 위 (오른쪽 칸 아래에 두면 첫 화면 밖으로 밀려서. 오른쪽 칸은 그대로)
//   기본 시험 ⭐가 없으면 🔒 안내, 있으면 고난이도 점수·🏆·[고난이도 시험 시작]·고난이도 틀린 문제가 있으면 [고난이도 오답 다시 풀기 (N문제)]
//   종합 시험(U8, 08 문서 13장): 🏆를 받은 단원에 종합 문제가 있으면 고난이도 줄 아래에 👑 줄 (종합 시험은 홈 [종합 시험]에서 여러 단원을 골라 본다)
//     종합 통과면 👑 통과, 아니면 안내. 이 단원의 종합 틀린 문제가 있으면 [종합 오답 다시 풀기 (N문제)]
// params = { unitId }

Screens.grammarUnit = (function () {
  // 안내 친구의 말
  var GUIDE = {
    fresh: "개념 카드를 먼저 읽어 봐! 다 읽었으면 [시험 시작]. {pass}개 이상 맞히면 ⭐",
    again: "지난번 최고 {best}점! 개념 카드를 한 번 더 보고 다시 도전해 보자",
    passed: "이미 ⭐ 받았어! 다시 보면 안 나온 문제부터 나와",
    advanced: "⭐ 받았으니 고난이도가 열렸어! 함정 문제야, {need}개 이상 맞히면 🏆",
    trophy: "⭐에 🏆까지! 이 단원은 정말 잘 알고 있구나",
    crown: "⭐ 🏆 👑 다 모았어! 이 단원은 완벽해",
    wrong: " 틀린 문제는 [오답 다시 풀기]로 따로 연습할 수 있어"
  };

  // 시험 시작 버튼에 🎁N (통과하면 받을 수 있는 진행도 칸, U17). 받을 칸이 없으면 붙이지 않는다
  function appendGift(btn, g) {
    var text = Rewards.giftLabel(App.data, App.data.currentStudentId, g);
    if (text) btn.appendChild(el("span", "gift-badge start-gift", text));
  }

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function fill(text, vars) {
    return text.replace(/\{(\w+)\}/g, function (_, k) { return String(vars[k]); });
  }

  // 시험 구성 글: "객관식 6 · 주관식 2 · 영작 2"
  function planText(plan) {
    return Grammar.TYPES.filter(function (t) { return plan[t] > 0; })
      .map(function (t) { return Grammar.TYPE_LABEL[t] + " " + plan[t]; }).join(" · ");
  }

  // 통과하려면 맞혀야 하는 개수. 예: 10문제 → 8개, 10문제·고난이도(90점) → 9개
  function passNeed(total, score) {
    return Math.ceil(total * (score || Grammar.PASS_SCORE) / 100);
  }

  function planTotal(plan) {
    return Grammar.TYPES.reduce(function (sum, t) { return sum + plan[t]; }, 0);
  }

  // ===== 개념 카드 (U10, 08 문서 15장) =====
  // 위에서부터: 핵심 한 줄(summary) → 핵심 공식 상자(formula) → 소제목 묶음(sections: 표 · 핵심 · 자주 하는 실수 ○/×) → 💡 팁(tips, U19) → 예문
  // 예문은 개념보다 작고 연한 회색으로 (부모님 결정, 2026-12-20): 한 줄에 꼬리표 · 영어(밑줄) · 우리말 · 🔊
  // sections가 없는 옛 카드는 points 목록을 그대로 그린다

  // 핵심 공식 한 줄: " + "의 +만 강조 색으로. 예: "주어 + am / are / is" → [주어] [+] [am / are / is]
  function formulaLine(text) {
    var line = el("p", "formula-line");
    String(text).split(" + ").forEach(function (part, i) {
      if (i > 0) line.appendChild(el("span", "formula-plus", " + "));
      line.appendChild(document.createTextNode(part));
    });
    return line;
  }

  function formulaBox(formula) {
    var box = el("div", "concept-formula");
    box.id = "concept-formula";
    box.appendChild(el("p", "formula-label", "핵심 공식"));
    formula.forEach(function (f) { box.appendChild(formulaLine(f)); });
    return box;
  }

  function pointList(points) {
    var list = el("ul", "concept-points");
    points.forEach(function (p) { list.appendChild(el("li", "", p)); });
    return list;
  }

  function tableBox(table) {
    var wrap = el("div", "concept-table-wrap");
    var t = el("table", "concept-table");
    if (table.head.length > 0) {
      var thead = el("thead");
      var hr = el("tr");
      table.head.forEach(function (h) { hr.appendChild(el("th", "", h)); });
      thead.appendChild(hr);
      t.appendChild(thead);
    }
    var tbody = el("tbody");
    table.rows.forEach(function (row) {
      var tr = el("tr");
      row.forEach(function (cell) { tr.appendChild(el("td", "", cell)); });
      tbody.appendChild(tr);
    });
    t.appendChild(tbody);
    wrap.appendChild(t);
    return wrap;
  }

  // 자주 하는 실수: × 틀린 말 → ○ 맞는 말, 아래에 짧은 이유
  function mistakeList(mistakes) {
    var list = el("ul", "concept-mistakes");
    mistakes.forEach(function (m) {
      var li = el("li", "concept-mistake");
      var pair = el("div", "mistake-pair");
      var wrong = el("span", "mistake-wrong");
      wrong.appendChild(el("span", "mistake-mark", "×"));
      wrong.appendChild(document.createTextNode(m.wrong));
      var right = el("span", "mistake-right");
      right.appendChild(el("span", "mistake-mark", "○"));
      right.appendChild(document.createTextNode(m.right));
      pair.appendChild(wrong);
      pair.appendChild(el("span", "mistake-arrow", "→"));
      pair.appendChild(right);
      li.appendChild(pair);
      if (m.why) li.appendChild(el("p", "mistake-why", m.why));
      list.appendChild(li);
    });
    return list;
  }

  function sectionBox(sec) {
    var box = el("div", "concept-section");
    if (sec.title) box.appendChild(el("h3", "concept-sub", sec.title));
    if (sec.table) box.appendChild(tableBox(sec.table));
    if (sec.points.length > 0) box.appendChild(pointList(sec.points));
    if (sec.mistakes.length > 0) box.appendChild(mistakeList(sec.mistakes));
    return box;
  }

  // 예문 한 줄: [꼬리표] 영어(밑줄 칠 말에 밑줄) 우리말 🔊
  function exampleRow(ex, canSpeak) {
    var li = el("li", "concept-example");
    if (ex.tag) li.appendChild(el("span", "example-tag", ex.tag));
    var en = el("span", "example-en");
    var parts = Grammar.markParts(ex.en, ex.mark);
    en.appendChild(document.createTextNode(parts[0]));
    if (parts[1]) en.appendChild(el("span", "example-mark", parts[1]));
    if (parts[2]) en.appendChild(document.createTextNode(parts[2]));
    li.appendChild(en);
    if (ex.ko) li.appendChild(el("span", "example-ko", ex.ko));
    if (canSpeak) {
      var speakBtn = el("button", "btn btn-speak btn-speak-small", "🔊");
      speakBtn.setAttribute("aria-label", "예문 읽어 주기: " + ex.en);
      speakBtn.addEventListener("click", function () { Sound.speak(ex.en); });
      li.appendChild(speakBtn);
    }
    return li;
  }

  function exampleBox(examples) {
    var box = el("div", "concept-examples-box");
    box.appendChild(el("p", "examples-label", "예문"));
    var list = el("ul", "concept-examples");
    var canSpeak = Sound.enabled() && Sound.status() !== "none";
    examples.forEach(function (ex) { list.appendChild(exampleRow(ex, canSpeak)); });
    box.appendChild(list);
    return box;
  }

  // 💡 팁 (U19): 외우기 쉽게 하는 짧은 요령. 소제목 묶음 다음, 예문 앞
  function tipBox(tips) {
    var box = el("div", "concept-tips");
    box.id = "concept-tips";
    box.appendChild(el("h3", "concept-sub concept-tips-title", "💡 팁"));
    var list = el("ul", "concept-tip-list");
    tips.forEach(function (t) { list.appendChild(el("li", "concept-tip", t)); });
    box.appendChild(list);
    return box;
  }

  function conceptCard(u) {
    var c = u.concept;
    var card = el("section", "concept-card");
    card.id = "concept-card";
    card.appendChild(el("h2", "", "개념 카드"));
    if (c.summary) card.appendChild(el("p", "concept-summary", c.summary));
    if (c.formula.length > 0) card.appendChild(formulaBox(c.formula));
    if (c.sections.length > 0) {
      c.sections.forEach(function (sec) { card.appendChild(sectionBox(sec)); });
    } else if (c.points.length > 0) {
      card.appendChild(pointList(c.points));
    }
    if (c.tips.length > 0) card.appendChild(tipBox(c.tips));
    if (c.examples.length > 0) card.appendChild(exampleBox(c.examples));
    return card;
  }

  // 점수와 [시험 시작] · [오답 다시 풀기]
  function startBox(u, leave) {
    var studentId = App.data.currentStudentId;
    var stats = Grammar.unitStats(App.data, studentId, u.id);
    var box = el("section", "grammar-start");
    box.id = "grammar-start";

    var stat = el("p", "unit-stat");
    stat.id = "unit-stat";
    if (stats.tested) {
      stat.appendChild(document.createTextNode("최근 " + stats.last + "점 · 최고 " + stats.best + "점"));
      if (stats.passed) {
        var badge = el("span", "unit-passed");
        badge.appendChild(Deco.icon("star", 24));
        badge.appendChild(document.createTextNode("통과"));
        stat.appendChild(badge);
      }
    } else {
      stat.textContent = "아직 시험을 보지 않았어요";
    }
    box.appendChild(stat);

    var total = planTotal(u.testPlan);
    box.appendChild(el("p", "hint", "시험: " + planText(u.testPlan) + " (" + total + "문제) · " +
      passNeed(total) + "개 이상 맞히면 ⭐"));

    var actions = el("div", "actions");
    var startBtn = el("button", "btn btn-primary btn-grammar-start", "시험 시작");
    startBtn.id = "btn-grammar-start";
    appendGift(startBtn, Rewards.unitStageGift(App.data, App.data.currentStudentId, u.id, "basic"));
    startBtn.addEventListener("click", function () { leave("grammarTest", { unitId: u.id, from: "unit" }); });
    actions.appendChild(startBtn);
    var arrangeN = Screens.grammarArrange ? Screens.grammarArrange.count(u) : 0;
    if (arrangeN > 0) {
      var arrangeBtn = el("button", "btn btn-arrange", "영작 연습 (" + arrangeN + "문제)");
      arrangeBtn.id = "btn-grammar-arrange";
      arrangeBtn.addEventListener("click", function () { leave("grammarArrange", { unitId: u.id }); });
      actions.appendChild(arrangeBtn);
    }
    var wrong = Grammar.wrongCount(App.data, studentId, u.id);
    if (wrong > 0) {
      var retryBtn = el("button", "btn", "오답 다시 풀기 (" + Math.min(wrong, Grammar.RETRY_MAX) + "문제)");
      retryBtn.id = "btn-grammar-retry";
      retryBtn.addEventListener("click", function () { leave("grammarTest", { unitId: u.id, retry: true, from: "unit" }); });
      actions.appendChild(retryBtn);
    }
    box.appendChild(actions);
    if (arrangeN > 0) box.appendChild(el("p", "hint arrange-hint", "영작이 어려우면 시험 전에 [영작 연습]으로 단어 순서를 맞춰 봐요"));
    return box;
  }

  // 고난이도 줄 (U6): 잠겼으면 🔒 "기본 시험 ⭐를 받으면 열려요", 열렸으면 점수·🏆·[고난이도 시험 시작]·[고난이도 오답 다시 풀기]
  // 왼쪽(제목·점수·안내)과 오른쪽(버튼)으로 나눈다
  function advancedBox(u, leave) {
    var studentId = App.data.currentStudentId;
    var total = planTotal(u.testPlan);
    var need = passNeed(total, Grammar.ADVANCED_PASS_SCORE);
    var box = el("section", "grammar-advanced");
    box.id = "grammar-advanced";
    var info = el("div", "advanced-info");
    box.appendChild(info);
    var head = el("h2", "advanced-title");
    head.appendChild(Deco.icon("trophy", 30));
    head.appendChild(document.createTextNode("고난이도"));
    info.appendChild(head);

    if (!Grammar.advancedOpen(App.data, studentId, u.id)) {
      box.classList.add("locked");
      var lock = el("p", "advanced-lock");
      lock.id = "advanced-lock";
      lock.appendChild(Deco.icon("lock", 22));
      lock.appendChild(document.createTextNode("기본 시험 ⭐를 받으면 열려요"));
      info.appendChild(lock);
      info.appendChild(el("p", "hint", "함정이 있는 어려운 문제 " + total + "문제 · " + need + "개 이상 맞히면 🏆"));
      return box;
    }

    var stats = Grammar.unitStats(App.data, studentId, u.id, "advanced");
    var stat = el("p", "unit-stat");
    stat.id = "advanced-stat";
    if (stats.tested) {
      stat.appendChild(document.createTextNode("최근 " + stats.last + "점 · 최고 " + stats.best + "점"));
      if (stats.passed) {
        var badge = el("span", "unit-passed advanced-passed");
        badge.appendChild(Deco.icon("trophy", 24));
        badge.appendChild(document.createTextNode("통과"));
        stat.appendChild(badge);
      }
    } else {
      stat.textContent = "아직 고난이도 시험을 보지 않았어요";
    }
    info.appendChild(stat);
    info.appendChild(el("p", "hint", "함정이 있는 어려운 문제 · " + planText(u.testPlan) + " (" + total + "문제) · " +
      need + "개 이상 맞히면 🏆"));

    var actions = el("div", "actions");
    var startBtn = el("button", "btn btn-primary btn-grammar-start btn-advanced-start", "고난이도 시험 시작");
    startBtn.id = "btn-advanced-start";
    appendGift(startBtn, Rewards.unitStageGift(App.data, studentId, u.id, "advanced"));
    startBtn.addEventListener("click", function () { leave("grammarTest", { unitId: u.id, level: "advanced", from: "unit" }); });
    actions.appendChild(startBtn);
    var wrong = Grammar.wrongCount(App.data, studentId, u.id, "advanced");
    if (wrong > 0) {
      var retryBtn = el("button", "btn", "고난이도 오답 다시 풀기 (" + Math.min(wrong, Grammar.RETRY_MAX) + "문제)");
      retryBtn.id = "btn-advanced-retry";
      retryBtn.addEventListener("click", function () {
        leave("grammarTest", { unitId: u.id, retry: true, level: "advanced", from: "unit" });
      });
      actions.appendChild(retryBtn);
    }
    box.appendChild(actions);
    return box;
  }

  // 종합 시험 줄 (U8): 🏆를 받았거나 이 단원의 종합 틀린 문제가 있을 때만 (종합 문제가 없는 단원은 그리지 않는다)
  // 👑 통과면 "종합 시험 통과", 아니면 "🏆 단원을 3단원 이상 모아 홈 [종합 시험]에서 볼 수 있어요"
  function finalBox(u, leave) {
    var studentId = App.data.currentStudentId;
    if (!Grammar.hasFinal(u)) return null;
    var trophy = Grammar.unitStats(App.data, studentId, u.id, "advanced").passed;
    var wrong = Grammar.wrongCount(App.data, studentId, u.id, "final");
    if (!trophy && wrong === 0) return null;
    var box = el("section", "grammar-advanced grammar-final-box");
    box.id = "grammar-final-box";
    var info = el("div", "advanced-info");
    box.appendChild(info);
    var head = el("h2", "advanced-title");
    head.appendChild(Deco.icon("crown", 30));
    head.appendChild(document.createTextNode("종합 시험"));
    info.appendChild(head);
    var stats = Grammar.unitStats(App.data, studentId, u.id, "final");
    var stat = el("p", "unit-stat");
    stat.id = "final-stat";
    if (stats.tested) {
      stat.appendChild(document.createTextNode("최근 " + stats.last + "점 · 최고 " + stats.best + "점"));
      if (stats.passed) {
        var badge = el("span", "unit-passed advanced-passed");
        badge.appendChild(Deco.icon("crown", 24));
        badge.appendChild(document.createTextNode("통과"));
        stat.appendChild(badge);
      }
    } else {
      stat.textContent = "아직 이 단원이 들어간 종합 시험을 보지 않았어요";
    }
    info.appendChild(stat);
    info.appendChild(el("p", "hint", "🏆 단원을 " + Grammar.FINAL_MIN_UNITS + "단원 이상 골라 홈 [종합 시험]에서 봐요 · " +
      Grammar.FINAL_PASS_SCORE + "점 이상이면 고른 단원 모두 👑"));
    if (wrong > 0) {
      var actions = el("div", "actions");
      var retryBtn = el("button", "btn", "종합 오답 다시 풀기 (" + Math.min(wrong, Grammar.RETRY_MAX) + "문제)");
      retryBtn.id = "btn-final-retry";
      retryBtn.addEventListener("click", function () {
        leave("grammarTest", { unitId: u.id, retry: true, level: "final", from: "unit" });
      });
      actions.appendChild(retryBtn);
      box.appendChild(actions);
    }
    return box;
  }

  // 오른쪽 안내 친구: 말풍선 + 얼굴 + 이름 (단원마다 다른 친구)
  // ⭐를 받은 단원에 고난이도가 있으면 고난이도를 권하고, 🏆까지 받았으면 칭찬한다 (U6)
  function guideBox(u) {
    var studentId = App.data.currentStudentId;
    var stats = Grammar.unitStats(App.data, studentId, u.id);
    var trophy = Grammar.unitStats(App.data, studentId, u.id, "advanced").passed;
    var crowned = Grammar.unitStats(App.data, studentId, u.id, "final").passed;
    var text = stats.passed && trophy && crowned ? GUIDE.crown
      : stats.passed && trophy ? GUIDE.trophy
      : stats.passed && Grammar.hasAdvanced(u) ? fill(GUIDE.advanced, { need: passNeed(planTotal(u.testPlan), Grammar.ADVANCED_PASS_SCORE) })
      : stats.passed ? GUIDE.passed
      : stats.tested ? fill(GUIDE.again, { best: stats.best })
      : fill(GUIDE.fresh, { pass: passNeed(planTotal(u.testPlan)) });
    if (Grammar.wrongCount(App.data, studentId, u.id) > 0) text += GUIDE.wrong;
    var who = (u.order + 1) % Cheer.FRIENDS.length;
    var box = el("aside", "select-guide");
    box.id = "select-guide";
    box.appendChild(Deco.bubble(text, "guide-bubble"));
    box.appendChild(Deco.face(who, 150));
    box.appendChild(el("p", "guide-name", Cheer.FRIENDS[who].name));
    return box;
  }

  function render(container, params) {
    var screen = el("div", "screen grammar-unit-screen");
    var u = Grammar.unit(params.unitId);

    function leave(name, nextParams) {
      Sound.stop();
      App.go(name, nextParams);
    }

    var homeBtn = el("button", "btn btn-icon");
    homeBtn.appendChild(Deco.icon("back", 20));
    homeBtn.appendChild(document.createTextNode("홈으로"));
    homeBtn.id = "btn-home";
    homeBtn.addEventListener("click", function () { leave("home"); });

    var topBar = el("div", "top-bar");
    topBar.appendChild(homeBtn);
    screen.appendChild(topBar);

    if (!u) {
      screen.appendChild(el("p", "notice", "문법 단원을 찾을 수 없어요"));
      container.appendChild(screen);
      return;
    }

    // 제목: "2. 일반동사 현재형 · 중1 문법"
    var heading = el("h1", "select-title", Grammar.unitTitle(u) + " ");
    heading.id = "grammar-unit-title";
    heading.appendChild(el("span", "select-exam", "· " + Books.gradeLabel(u.grade) + " 문법"));
    topBar.appendChild(heading);
    if (u.topics.length > 0) screen.appendChild(el("p", "select-subname", u.topics.join(" · ")));

    var layout = el("div", "select-layout");
    var main = el("div", "select-main");
    if (Grammar.hasAdvanced(u)) main.appendChild(advancedBox(u, leave));
    var fin = finalBox(u, leave);
    if (fin) main.appendChild(fin);
    main.appendChild(conceptCard(u));
    layout.appendChild(main);
    var side = el("div", "grammar-side");
    side.appendChild(guideBox(u));
    side.appendChild(startBox(u, leave));
    layout.appendChild(side);
    screen.appendChild(layout);
    container.appendChild(screen);
  }

  return { render: render, planText: planText };
})();
