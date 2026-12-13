// 시험 선택 화면 (S3)
// 그 단어장 시험 종류(단어시험 또는 백백시험)의 카드 하나에 단계 버튼(▶ 열림 / 🔒 잠김 / ✅ 통과).
// 열렸어도 그 화면이 없거나 그 시험을 아직 지원하지 않으면 "(준비 중)"을 붙이고 누를 수 없게 한다.
// 백백시험 카드 맨 아래 작은 [같은 뜻 묶음 고치기]로 묶음 화면(S4)에 간다. 필요할 때만 쓴다 (2026-11-29 결정 25)

Screens.testSelect = (function () {
  var ICON = { open: "▶", locked: "🔒", passed: "✅" };

  // 시험 종류와 카드 제목 (단계 → 화면 이름은 Progress.screenFor)
  var MODES = [
    { mode: "word", title: Books.EXAM_TITLE.word },
    { mode: "baekbaek", title: Books.EXAM_TITLE.baekbaek }
  ];

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  // 단계 버튼 하나
  function stageButton(book, mode, screenName, stage) {
    var ready = App.canOpen(screenName, mode);
    var text = ICON[stage.state] + " " + stage.label;
    if (stage.state !== "locked" && !ready) text += " (준비 중)";

    var btn = el("button", "btn stage stage-" + stage.state, text);
    btn.setAttribute("data-stage", stage.stage);
    btn.disabled = stage.state === "locked" || !ready;
    btn.addEventListener("click", function () {
      App.go(screenName, { bookId: book.id, mode: mode });
    });
    return btn;
  }

  // 시험 카드 하나
  function modeCard(book, info) {
    var card = el("div", "mode-card");
    card.setAttribute("data-mode", info.mode);
    card.appendChild(el("h2", "", info.title));
    Progress.stages(book, App.data.currentStudentId, info.mode).forEach(function (stage) {
      card.appendChild(stageButton(book, info.mode, Progress.screenFor(info.mode, stage.stage), stage));
    });
    if (info.mode === "baekbaek" && Object.prototype.hasOwnProperty.call(Screens, "groups")) {
      card.appendChild(editGroupsButton(book));
    }
    return card;
  }

  // 백백시험 카드 맨 아래 작은 버튼: 같은 뜻 묶음 고치기 (S4). 단계가 아니라서 진행과 상관없다
  function editGroupsButton(book) {
    var btn = el("button", "btn btn-small", "같은 뜻 묶음 고치기");
    btn.id = "btn-edit-groups";
    btn.addEventListener("click", function () { App.go("groups", { bookId: book.id }); });
    return btn;
  }

  // 클리어 기록(날짜)과 [⭐ 별 초기화]. 초기화해도 날짜 기록(시도 기록)은 남는다
  function clearBox(book) {
    var studentId = App.data.currentStudentId;
    var box = el("div", "clear-box");
    box.id = "clear-box";
    box.appendChild(el("h2", "", "클리어 기록"));

    var dates = Records.clearDates(App.data, book, studentId);
    if (dates.length === 0) {
      box.appendChild(el("p", "empty", "아직 클리어한 적이 없어요"));
    } else {
      var list = el("ol", "clear-dates");
      dates.forEach(function (d, i) { list.appendChild(el("li", "", (i + 1) + "번째 클리어 · " + d)); });
      box.appendChild(list);
    }

    if (Progress.hasAny(book, studentId)) {
      var resetBtn = el("button", "btn btn-small btn-reset", "⭐ 별 초기화 (처음부터 다시)");
      resetBtn.id = "btn-reset-progress";
      resetBtn.addEventListener("click", function () {
        if (!App.confirm(RESET_CONFIRM)) return;
        var saved = App.changeAndSave(function () { Progress.reset(Books.find(App.data, book.id), studentId); });
        if (saved) {
          App.go("testSelect", { bookId: book.id });
          return;
        }
        var message = box.querySelector(".notice") || el("p", "notice");
        message.textContent = App.saveFailMessage();
        box.appendChild(message);
      });
      box.appendChild(resetBtn);
    }
    return box;
  }

  var RESET_CONFIRM = "이 단어장의 별과 단계 통과를 처음으로 돌릴까요?\n클리어한 날짜 기록은 그대로 남아요.";

  function render(container, params) {
    var screen = el("div", "screen");
    var book = Books.find(App.data, params.bookId);

    var homeBtn = el("button", "btn", "홈으로");
    homeBtn.id = "btn-home";
    homeBtn.addEventListener("click", function () { App.go("home"); });

    if (!book) {
      screen.appendChild(el("p", "notice", "단어장을 찾을 수 없어요"));
      screen.appendChild(homeBtn);
      container.appendChild(screen);
      return;
    }

    // 그 단어장 시험 종류의 카드 하나만 (2026-11-29 변경: 단어장은 시험 종류별로 따로 만든다)
    var info = MODES.filter(function (m) { return m.mode === Books.examTypeOf(book.examType); })[0];

    // [홈으로]는 왼쪽 위에 (카드가 길어져도 늘 보이게). 제목: "이름 · 시험 종류"
    var topBar = el("div", "top-bar");
    topBar.appendChild(homeBtn);
    topBar.appendChild(el("h1", "select-title", book.name + " · " + info.title));
    // 홈의 과 상자에는 [고치기]가 없어서 여기에 둔다
    if (Object.prototype.hasOwnProperty.call(Screens, "bookEdit")) {
      var editBtn = el("button", "btn btn-edit", "고치기");
      editBtn.id = "btn-edit-book";
      editBtn.addEventListener("click", function () { App.go("bookEdit", { bookId: book.id }); });
      topBar.appendChild(editBtn);
    }
    screen.appendChild(topBar);
    var cards = el("div", "mode-cards");
    cards.appendChild(modeCard(book, info));
    screen.appendChild(cards);
    screen.appendChild(clearBox(book));
    container.appendChild(screen);
  }

  return { render: render };
})();
