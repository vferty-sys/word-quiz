// 시험 선택 화면 (S3)
// 그 단어장 시험 종류(단어시험 또는 백백시험)의 카드 하나에 단계 버튼(▶ 열림 / 자물쇠 잠김 / 체크 통과, 오른쪽에 상태 글).
// 오른쪽에는 안내 친구가 지금 할 단계를 알려 준다 (Claude Design 캔버스 "시험 선택")
// 열렸어도 그 화면이 없거나 그 시험을 아직 지원하지 않으면 "(준비 중)"을 붙이고 누를 수 없게 한다.
// 백백시험 카드 맨 아래 작은 [같은 뜻 묶음 고치기]로 묶음 화면(S4)에 간다. 필요할 때만 쓴다 (2026-11-29 결정 25)

Screens.testSelect = (function () {
  var ICON = { open: "play", locked: "lock", passed: "check" };       // 단계 상태 아이콘 (js/deco.js)
  var STATUS = { open: "지금 할 차례", passed: "통과" };              // 단계 버튼 오른쪽 글

  // 안내 친구의 말: 지금 할 단계(open)마다. 다 통과했으면 ALL_DONE
  var GUIDE = {
    flashcard: "먼저 플래시카드로 단어랑 친해지자! 모르는 카드는 다시 나와.",
    mcq: "플래시카드 끝! 이제 5지선다야. 남은 기회 안에 끝까지 풀면 통과!",
    hard: "5지선다 통과! 마지막은 어려운 모드야. 직접 써 보자!",
    remove: "제거 단계야! 뜻을 보고 맞는 단어를 모두 찾아 눌러 봐.",
    write: "마지막 주관식! 뜻을 보고 영어로 써 보자."
  };
  var ALL_DONE = "다 끝냈어! 별 초기화를 하면 처음부터 다시 연습할 수 있어.";

  // 받침이 있으면 "을", 없으면 "를"
  function objectParticle(word) {
    var code = word.charCodeAt(word.length - 1) - 0xac00;
    if (code < 0 || code >= 11172) return "를";
    return code % 28 === 0 ? "를" : "을";
  }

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
  // 버튼: [상태 아이콘] 단계 이름 ……… 상태 글 (통과 / 지금 할 차례 / ○○를 통과하면 열려요)
  function stageButton(book, mode, screenName, stage, prevLabel) {
    var ready = App.canOpen(screenName, mode);
    var status = STATUS[stage.state] || (prevLabel ? prevLabel + objectParticle(prevLabel) + " 통과하면 열려요" : "");
    if (stage.state !== "locked" && !ready) status = "준비 중";

    var btn = el("button", "btn stage stage-" + stage.state);
    var badge = el("span", "stage-icon");
    badge.appendChild(Deco.icon(ICON[stage.state], stage.state === "open" ? 18 : 20));
    btn.appendChild(badge);
    btn.appendChild(el("span", "stage-label", stage.label));
    btn.appendChild(el("span", "stage-status", status));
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
    card.appendChild(el("h2", "", "단계"));
    var stages = Progress.stages(book, App.data.currentStudentId, info.mode);
    stages.forEach(function (stage, i) {
      var prev = i > 0 ? stages[i - 1].label : null;
      card.appendChild(stageButton(book, info.mode, Progress.screenFor(info.mode, stage.stage), stage, prev));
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
      var resetBtn = el("button", "btn btn-small btn-reset", "별 초기화 (처음부터 다시)");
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

  // 오른쪽 안내 친구: 말풍선 + 얼굴 + 이름 + 단계 점 (통과 초록 · 지금 주황 · 남은 회색)
  function guideBox(book, info) {
    var stages = Progress.stages(book, App.data.currentStudentId, info.mode);
    var nowIndex = -1;
    stages.some(function (s, i) { if (s.state === "open") { nowIndex = i; return true; } return false; });
    var allDone = stages.every(function (s) { return s.state === "passed"; });
    var who = ((nowIndex < 0 ? stages.length : nowIndex) + 3) % Cheer.FRIENDS.length; // 단계마다 다른 친구

    var box = el("aside", "select-guide");
    box.id = "select-guide";
    var talk = Deco.bubble(allDone ? ALL_DONE : (GUIDE[nowIndex >= 0 ? stages[nowIndex].stage : ""] || ALL_DONE), "guide-bubble");
    box.appendChild(talk);
    box.appendChild(Deco.face(who, 200));
    box.appendChild(el("p", "guide-name", Cheer.FRIENDS[who].name));

    var dots = el("div", "stage-dots");
    stages.forEach(function (s, i) {
      if (i > 0) dots.appendChild(el("span", "stage-line" + (stages[i - 1].state === "passed" ? " on" : "")));
      dots.appendChild(el("span", "stage-dot " + (s.state === "passed" ? "done" : i === nowIndex ? "now" : "")));
    });
    dots.appendChild(el("span", "stage-dots-text",
      allDone ? "모두 통과" : stages.length + "단계 중 " + (nowIndex + 1) + "단계"));
    box.appendChild(dots);
    return box;
  }

  function render(container, params) {
    var screen = el("div", "screen");
    var book = Books.find(App.data, params.bookId);

    var homeBtn = el("button", "btn btn-icon");
    homeBtn.appendChild(Deco.icon("back", 20));
    homeBtn.appendChild(document.createTextNode("홈으로"));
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
    var heading = el("h1", "select-title", book.name + " ");
    heading.appendChild(el("span", "select-exam", "· " + info.title));
    topBar.appendChild(heading);
    // 홈의 과 상자에는 [고치기]가 없어서 여기에 둔다
    if (Object.prototype.hasOwnProperty.call(Screens, "bookEdit")) {
      var editBtn = el("button", "btn btn-edit", "고치기");
      editBtn.id = "btn-edit-book";
      editBtn.addEventListener("click", function () { App.go("bookEdit", { bookId: book.id }); });
      topBar.appendChild(editBtn);
    }
    screen.appendChild(topBar);
    // 왼쪽: 단계 카드 + 클리어 기록 / 오른쪽: 안내 친구
    var layout = el("div", "select-layout");
    var main = el("div", "select-main");
    var cards = el("div", "mode-cards");
    cards.appendChild(modeCard(book, info));
    main.appendChild(cards);
    main.appendChild(clearBox(book));
    layout.appendChild(main);
    layout.appendChild(guideBox(book, info));
    screen.appendChild(layout);
    container.appendChild(screen);
  }

  return { render: render };
})();
