// 시험 선택 화면 (S3)
// 단어시험 카드 하나에 단계 버튼(▶ 열림 / 자물쇠 잠김 / 체크 통과, 오른쪽에 상태 글).
// 오른쪽에는 안내 친구가 지금 할 단계를 알려 준다 (Claude Design 캔버스 "시험 선택")
// 열렸어도 그 화면이 없거나 그 시험을 아직 지원하지 않으면 "(준비 중)"을 붙이고 누를 수 없게 한다.
// 백백시험 카드와 [같은 뜻 묶음 고치기]는 U1(2026-12-18 백백시험 폐기)에 없앴다
// 오답 시험·전체 랜덤 시험(U14)도 이 화면: 단계는 [5지선다] [어려운 모드]만, [고치기]·클리어 기록·[별 초기화] 대신 뽑은 단어 안내

Screens.testSelect = (function () {
  var ICON = { open: "play", locked: "lock", passed: "check" };       // 단계 상태 아이콘 (js/deco.js)
  var STATUS = { open: "지금 할 차례", passed: "통과" };              // 단계 버튼 오른쪽 글

  // 안내 친구의 말: 지금 할 단계(open)마다. 다 통과했으면 ALL_DONE
  var GUIDE = {
    flashcard: "먼저 플래시카드로 단어랑 친해지자! 모르는 카드는 다시 나와.",
    mcq: "플래시카드 끝! 이제 5지선다야. 남은 기회 안에 끝까지 풀면 통과!",
    hard: "5지선다 통과! 마지막은 어려운 모드야. 직접 써 보자!"
  };
  var ALL_DONE = "다 끝냈어! 별 초기화를 하면 처음부터 다시 연습할 수 있어.";
  // 오답 시험·전체 랜덤 시험의 안내 친구 말 (U14)
  var SPECIAL_GUIDE = {
    mcq: "모든 학년 단어에서 골랐어! 5지선다부터 해 보자. 하트가 하나 더 있어.",
    hard: "5지선다 통과! 마지막은 어려운 모드야. 직접 써 보자!"
  };
  var SPECIAL_DONE = "다 끝냈어! 새 단어로 뽑아서 또 해 보자.";

  // 받침이 있으면 "을", 없으면 "를"
  function objectParticle(word) {
    var code = word.charCodeAt(word.length - 1) - 0xac00;
    if (code < 0 || code >= 11172) return "를";
    return code % 28 === 0 ? "를" : "을";
  }

  // 시험과 카드 제목 (단계 이름이 곧 화면 이름: flashcard, mcq, hard)
  var INFO = { mode: "word", title: Books.EXAM_TITLE };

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
    // 🎁N: 이 단계를 통과하면 받을 수 있는 진행도 칸 (U17)
    var gift = stage.stage === "flashcard" ? "" :
      Rewards.giftLabel(App.data, App.data.currentStudentId, Rewards.wordStageGift(App.data, App.data.currentStudentId, book, stage.stage));
    if (gift) btn.appendChild(el("span", "gift-badge stage-gift", gift));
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
      card.appendChild(stageButton(book, info.mode, stage.stage, stage, prev));
    });
    return card;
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

  // 오답 시험·전체 랜덤 시험의 뽑은 단어 안내 (U14): 클리어 기록 자리에
  // "단어 30개 · 하트 3개 (보통보다 하나 더)" + 학년별 수 "중1 12개 · 중2 18개"
  // 어려운 모드까지 통과했으면 [새 단어로 뽑기]
  // redrawn: 시험 중 [그만하기]로 새로 뽑아 왔으면 true → "그만해서 새 단어로 다시 뽑았어요" (2026-12-22 부모님 결정)
  function specialInfoBox(book, redrawn) {
    var studentId = App.data.currentStudentId;
    var box = el("div", "clear-box special-info");
    box.id = "special-info";
    box.appendChild(el("h2", "", "뽑은 단어"));
    var hearts = Rules.startHearts(book.words.length, "mcq", SpecialTests.bonusOf(book));
    var count = el("p", "special-count", "단어 " + book.words.length + "개 · 하트 " + hearts + "개 (보통보다 하나 더)");
    count.id = "special-count";
    box.appendChild(count);
    var grades = el("p", "special-grades", SpecialTests.gradeText(book));
    grades.id = "special-grades";
    box.appendChild(grades);
    box.appendChild(el("p", "special-when", Records.dateLabel(book.createdAt) + "에 뽑았어요"));
    if (redrawn) {
      var redrawnNote = el("p", "special-redrawn", "그만해서 새 단어로 다시 뽑았어요");
      redrawnNote.id = "special-redrawn";
      box.appendChild(redrawnNote);
    }
    if (SpecialTests.completed(book, studentId)) {
      var message = el("p", "message-error");
      message.id = "special-again-message";
      var again = el("button", "btn btn-primary btn-small", "새 단어로 뽑기");
      again.id = "btn-special-redraw";
      again.addEventListener("click", function () { Screens.home.startSpecial(book.special, message); });
      box.appendChild(again);
      box.appendChild(message);
    }
    return box;
  }

  // 오른쪽 안내 친구: 말풍선 + 얼굴 + 이름 + 단계 점 (통과 초록 · 지금 주황 · 남은 회색)
  function guideBox(book, info) {
    var stages = Progress.stages(book, App.data.currentStudentId, info.mode);
    var nowIndex = -1;
    stages.some(function (s, i) { if (s.state === "open") { nowIndex = i; return true; } return false; });
    var allDone = stages.every(function (s) { return s.state === "passed"; });
    var who = ((nowIndex < 0 ? stages.length : nowIndex) + 3) % Cheer.FRIENDS.length; // 단계마다 다른 친구

    var box = el("aside", "select-guide");
    box.id = "select-guide";
    var guide = book.special ? SPECIAL_GUIDE : GUIDE;
    var done = book.special ? SPECIAL_DONE : ALL_DONE;
    var talk = Deco.bubble(allDone ? done : (guide[nowIndex >= 0 ? stages[nowIndex].stage : ""] || done), "guide-bubble");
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
    var book = SpecialTests.findBook(App.data, params.bookId); // 단어장, 또는 오답 시험·전체 랜덤 시험 묶음 (U14)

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

    var info = INFO;

    // [홈으로]는 왼쪽 위에 (카드가 길어져도 늘 보이게). 제목: "중1 3과 · 단어시험" (과 없는 단어장은 "이름 · 단어시험", U2)
    var topBar = el("div", "top-bar");
    topBar.appendChild(homeBtn);
    var heading = el("h1", "select-title", Books.title(book) + " ");
    heading.appendChild(el("span", "select-exam", "· " + info.title));
    topBar.appendChild(heading);
    // 홈의 과 상자에는 [고치기]가 없어서 여기에 둔다 (오답 시험·전체 랜덤 시험은 고칠 단어장이 없다)
    if (!book.special && Object.prototype.hasOwnProperty.call(Screens, "bookEdit")) {
      var editBtn = el("button", "btn btn-edit", "고치기");
      editBtn.id = "btn-edit-book";
      editBtn.addEventListener("click", function () { App.go("bookEdit", { bookId: book.id }); });
      topBar.appendChild(editBtn);
    }
    screen.appendChild(topBar);
    // 사람이 붙인 이름은 제목 아래 작게 (07 문서 2장)
    var sub = Books.subName(book);
    if (sub) {
      var subLine = el("p", "select-subname", sub);
      subLine.id = "select-subname";
      screen.appendChild(subLine);
    }
    // 왼쪽: 단계 카드 + 클리어 기록 / 오른쪽: 안내 친구
    var layout = el("div", "select-layout");
    var main = el("div", "select-main");
    var cards = el("div", "mode-cards");
    cards.appendChild(modeCard(book, info));
    main.appendChild(cards);
    main.appendChild(book.special ? specialInfoBox(book, params.redrawn === true) : clearBox(book));
    layout.appendChild(main);
    layout.appendChild(guideBox(book, info));
    screen.appendChild(layout);
    container.appendChild(screen);
  }

  return { render: render };
})();
