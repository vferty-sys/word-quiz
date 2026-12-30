// 설정 화면 — AI 채점 도우미 (js/ai-check.js, 서버는 server/word_quiz_ai.py)
// 부모님이 VM 중간 서버의 HTTPS 주소와 비밀번호를 한 번 입력해 이 브라우저에 저장한다
// 비밀번호는 다시 보여 주지 않는다 (바꿀 때만 새로 입력). 백업 파일에는 들어가지 않는다
// [저장]: 주소 검사 → 저장 → 연결 확인, [연결 확인]: 정해 둔 문제(단어 하나, 영작 하나)로 실제로 물어본다, [끄기]: 저장한 주소·비밀번호를 지운다
// 설정 잠금(js/settings-lock.js): 잠가 두면 [설정]에 들어올 때마다 부모님 비밀번호를 묻는다
//   params.unlocked: 잠금 화면에서 맞게 넣고 들어왔다, params.notice: 위에 보여 줄 안내
// 문법 출제 기록 초기화 (U4, 08 문서 4장 7): 단원 하나 또는 모든 단원. 점수·⭐·오답노트·시험 기록은 그대로
// 과학 출제 기록 초기화 (SC5, docs/science/S1 4장): 레슨 하나, 종합 시험(SC7), 또는 모두. 점수·⭐·👑·오답노트·시험 기록·카드 본 날은 그대로
// 선물 뽑기 (U17, 05 문서 "진행도·선물 뽑기"): 선물 상자까지 칸(5~100), 선물 이름 4~8칸 [저장],
//   하루에 채울 수 있는 칸(1~50, 처음 10), 받은 선물 목록과 [줬어요] (꽝은 줄 것이 없어 버튼이 없다)

Screens.settings = (function () {
  var OFF_CONFIRM = "AI 채점 도우미를 끌까요? 저장한 주소와 비밀번호가 이 브라우저에서 지워져요.";
  var FORGOT_CONFIRM = "설정 잠금을 없앨까요?\n이때 AI 채점 도우미의 서버 주소와 비밀번호도 함께 지워져요. 부모님이 다시 넣어야 해요.";
  var REMOVE_CONFIRM = "설정 잠금을 없앨까요? 누구나 설정에 들어올 수 있게 돼요.";
  var LOCK_ON = "잠겨 있어요 — [설정]에 들어올 때마다 이 비밀번호를 물어요";
  var LOCK_OFF = "아직 잠금이 없어요 — 아이가 설정을 바꾸지 못하게 비밀번호를 만들어 두세요";
  var GRAMMAR_RESET_CONFIRM = "{what}의 문법 출제 기록을 지울까요?\n모든 문제가 처음부터 다시 나와요. 점수·⭐·오답노트·시험 기록은 그대로예요.";
  var SCIENCE_RESET_CONFIRM = "{what}의 과학 출제 기록을 지울까요?\n모든 문제가 처음부터 다시 나와요. 점수·⭐·👑·오답노트·시험 기록은 그대로예요.";

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function field(labelText, input, hintText) {
    var wrap = el("label", "settings-field");
    wrap.appendChild(el("span", "settings-label", labelText));
    wrap.appendChild(input);
    if (hintText) wrap.appendChild(el("span", "hint", hintText));
    return wrap;
  }

  function topBarOf(screen) {
    var topBar = el("div", "top-bar");
    var homeBtn = el("button", "btn btn-icon");
    homeBtn.id = "btn-home";
    homeBtn.appendChild(Deco.icon("back", 18));
    homeBtn.appendChild(document.createTextNode("홈으로"));
    homeBtn.addEventListener("click", function () { App.go("home"); });
    topBar.appendChild(homeBtn);
    topBar.appendChild(el("h1", "select-title", "설정"));
    screen.appendChild(topBar);
  }

  // 잠금 화면: 부모님 비밀번호를 맞게 넣으면 설정 화면으로
  function renderLock(container) {
    var screen = el("div", "screen settings-screen");
    topBarOf(screen);
    var card = el("section", "settings-card lock-card");
    var head = el("h2", "lock-title");
    head.appendChild(Deco.icon("lock", 24));
    head.appendChild(document.createTextNode("설정이 잠겨 있어요"));
    card.appendChild(head);
    card.appendChild(el("p", "", "부모님 비밀번호를 넣어 주세요."));
    var pin = el("input", "settings-input");
    pin.id = "lock-pin";
    pin.type = "password";
    pin.setAttribute("autocomplete", "current-password");
    pin.setAttribute("aria-label", "부모님 비밀번호");
    card.appendChild(pin);
    var actions = el("div", "settings-actions");
    var openBtn = el("button", "btn btn-primary", "열기");
    openBtn.id = "btn-unlock";
    actions.appendChild(openBtn);
    card.appendChild(actions);
    var message = el("p", "settings-message", "");
    message.id = "lock-message";
    message.setAttribute("role", "status");
    card.appendChild(message);
    var forgot = el("button", "btn btn-small btn-link", "비밀번호를 잊었어요");
    forgot.id = "btn-lock-forgot";
    card.appendChild(forgot);
    screen.appendChild(card);
    container.appendChild(screen);

    function tryOpen() {
      if (!pin.value) return;
      var r = SettingsLock.check(pin.value);
      pin.value = "";
      if (r.ok) {
        App.go("settings", { unlocked: true });
        return;
      }
      message.className = "settings-message message-error";
      message.textContent = r.wait
        ? "여러 번 틀려서 " + r.wait + "초 뒤에 다시 해 주세요"
        : "비밀번호가 맞지 않아요 (남은 기회 " + r.left + "번)";
      pin.focus();
    }
    openBtn.addEventListener("click", tryOpen);
    pin.addEventListener("keydown", function (e) {
      if (e.key !== "Enter" || e.isComposing || e.keyCode === 229) return;
      e.preventDefault();
      tryOpen();
    });
    forgot.addEventListener("click", function () {
      if (!App.confirm(FORGOT_CONFIRM)) return;
      SettingsLock.clear();
      AiCheck.clear();
      App.go("settings", { unlocked: true, notice: "잠금과 AI 채점 설정을 지웠어요. 서버 주소·비밀번호와 새 잠금 비밀번호를 다시 넣어 주세요" });
    });
    pin.focus();
  }

  // 문법 출제 기록 칸 (U4): 고른 단원(또는 모든 단원)의 출제 기록을 지운다
  // 예: "중1 문법 2. 일반동사 현재형 (출제 기록 20문제)" 고르고 [출제 기록 초기화] → 그 단원 문제가 다시 처음부터 나온다
  function grammarCard() {
    var studentId = App.data.currentStudentId;
    var card = el("section", "settings-card grammar-reset-card");
    card.id = "grammar-reset-card";
    card.appendChild(el("h2", "", "문법 출제 기록"));
    card.appendChild(el("p", "", "문법 시험은 아직 안 나온 문제부터 내요. 출제 기록을 지우면 그 단원의 모든 문제가 처음부터 다시 나와요. " +
      "고난이도·종합 시험 출제 기록도 함께 지워져요."));
    card.appendChild(el("p", "hint", "점수·⭐·🏆·👑·오답노트·시험 기록은 지우지 않아요."));
    var select = el("select", "settings-input grammar-reset-select");
    select.id = "grammar-reset-unit";
    card.appendChild(field("지울 단원", select));
    var actions = el("div", "settings-actions");
    var resetBtn = el("button", "btn btn-reset", "출제 기록 초기화");
    resetBtn.id = "btn-grammar-reset";
    actions.appendChild(resetBtn);
    card.appendChild(actions);
    var message = el("p", "settings-message", "");
    message.id = "grammar-reset-message";
    message.setAttribute("role", "status");
    card.appendChild(message);

    // 고르기 칸: 모든 단원 + 단원마다 (출제 기록 N문제)
    function fill() {
      var keep = select.value || "all";
      select.innerHTML = "";
      var all = el("option", "", "모든 단원 (출제 기록 " + Grammar.shownCount(App.data, studentId, null) + "문제)");
      all.value = "all";
      select.appendChild(all);
      Grammar.allUnits().forEach(function (u) {
        var option = el("option", "", Grammar.unitLabel(u.id) + " (출제 기록 " + Grammar.shownCount(App.data, studentId, u.id) + "문제)");
        option.value = u.id;
        select.appendChild(option);
      });
      select.value = keep;
    }

    resetBtn.addEventListener("click", function () {
      var unitId = select.value === "all" ? null : select.value;
      var what = unitId ? Grammar.unitLabel(unitId) : "모든 단원";
      if (!App.confirm(GRAMMAR_RESET_CONFIRM.replace("{what}", what))) return;
      var saved = App.changeAndSave(function () { Grammar.resetHistory(App.data, studentId, unitId); });
      message.textContent = saved ? what + "의 출제 기록을 지웠어요" : App.saveFailMessage();
      message.className = "settings-message " + (saved ? "message-ok" : "message-error");
      fill();
    });
    fill();
    return card;
  }

  // 과학 출제 기록 칸 (SC5): 고른 레슨(또는 모든 레슨과 종합 시험)의 출제 기록을 지운다. "종합 시험"만 고를 수도 있다 (SC7)
  // 예: "Ⅰ-1 ① 순물질과 혼합물, 녹는점과 끓는점 (출제 기록 10문제)" 고르고 [출제 기록 초기화] → 그 레슨 문제가 다시 처음부터 나온다
  function scienceCard() {
    var studentId = App.data.currentStudentId;
    var card = el("section", "settings-card grammar-reset-card science-reset-card");
    card.id = "science-reset-card";
    card.appendChild(el("h2", "", "과학 출제 기록"));
    card.appendChild(el("p", "", "과학 시험은 아직 안 나온 문제부터 내요. 출제 기록을 지우면 그 레슨의 모든 문제가 처음부터 다시 나와요."));
    card.appendChild(el("p", "hint", "점수·⭐·👑·오답노트·시험 기록은 지우지 않아요."));
    var select = el("select", "settings-input grammar-reset-select");
    select.id = "science-reset-lesson";
    card.appendChild(field("지울 레슨", select));
    var actions = el("div", "settings-actions");
    var resetBtn = el("button", "btn btn-reset", "출제 기록 초기화");
    resetBtn.id = "btn-science-reset";
    actions.appendChild(resetBtn);
    card.appendChild(actions);
    var message = el("p", "settings-message", "");
    message.id = "science-reset-message";
    message.setAttribute("role", "status");
    card.appendChild(message);

    // 고르기 칸: 모든 레슨·종합 시험, 종합 시험만(SC7), 열린 레슨마다 (출제 기록 N문제)
    function fill() {
      var keep = select.value || "all";
      select.innerHTML = "";
      var finalCount = ScienceQuiz.finalShownCount(App.data, studentId);
      var all = el("option", "", "모든 레슨·종합 시험 (출제 기록 " + (ScienceQuiz.shownCount(App.data, studentId, null) + finalCount) + "문제)");
      all.value = "all";
      select.appendChild(all);
      var fin = el("option", "", "종합 시험 (출제 기록 " + finalCount + "문제)");
      fin.value = "final";
      select.appendChild(fin);
      Science.openLessons().forEach(function (l) {
        var option = el("option", "", Science.lessonLabel(l.id) + " (출제 기록 " + ScienceQuiz.shownCount(App.data, studentId, l.id) + "문제)");
        option.value = l.id;
        select.appendChild(option);
      });
      select.value = keep;
    }

    resetBtn.addEventListener("click", function () {
      var all = select.value === "all";
      var fin = select.value === "final";
      var lessonId = all || fin ? null : select.value;
      var what = all ? "모든 레슨·종합 시험" : fin ? "종합 시험" : Science.lessonLabel(lessonId);
      if (!App.confirm(SCIENCE_RESET_CONFIRM.replace("{what}", what))) return;
      var saved = App.changeAndSave(function () {
        if (!fin) ScienceQuiz.resetHistory(App.data, studentId, lessonId);
        if (all || fin) ScienceQuiz.resetFinalHistory(App.data, studentId);
      });
      message.textContent = saved ? what + "의 출제 기록을 지웠어요" : App.saveFailMessage();
      message.className = "settings-message " + (saved ? "message-ok" : "message-error");
      fill();
    });
    fill();
    return card;
  }

  // 앱으로 설치 칸 (U18): 휴대폰·태블릿 홈 화면에 아이콘으로 놓기
  function installCard() {
    var card = el("section", "settings-card install-card");
    card.id = "install-card";
    card.appendChild(el("h2", "", "📱 앱으로 설치 (휴대폰·태블릿)"));
    var state = Install.state();
    var status = el("p", "settings-status", Install.statusText(state));
    status.id = "install-status";
    status.className = "settings-status " + (state === "installed" ? "status-on" : "status-off");
    card.appendChild(status);

    if (state === "ready") {
      var btn = el("button", "btn btn-primary", "이 기기에 앱으로 설치");
      btn.id = "btn-install";
      btn.type = "button";
      btn.addEventListener("click", function () {
        Install.prompt().then(function (result) {
          status.textContent = Install.statusText(result === "accepted" ? "installed" : Install.state());
        });
      });
      card.appendChild(btn);
    }
    var steps = el("ul", "install-steps");
    Install.STEPS.forEach(function (line) {
      steps.appendChild(el("li", "", line));
    });
    card.appendChild(steps);
    card.appendChild(el("p", "hint", Install.DATA_NOTE));
    return card;
  }

  // 선물 뽑기 칸 (U17): 목표 칸·선물 이름 저장, 받은 선물 [줬어요]
  function rewardCard() {
    var studentId = App.data.currentStudentId;
    var card = el("section", "settings-card reward-card");
    card.id = "reward-card";
    card.appendChild(el("h2", "", "🎁 선물 뽑기 (부모님용)"));
    card.appendChild(el("p", "", "시험을 통과할 때마다 홈 맨 위 진행도가 채워져요 (아래 '칸 받는 법', 하루 한도까지). " +
      "목표 칸이 차면 선물 상자가 생기고, 캡슐 뽑기로 아래 선물 가운데 하나가 같은 확률로 나와요."));
    card.appendChild(el("p", "hint", "선물은 " + Rewards.MIN_PRIZES + "~" + Rewards.MAX_PRIZES + "개 적어 주세요. '" + Rewards.NOTHING +
      "'이라고 적으면 줄 것이 없는 칸이에요. 설정 잠금을 만들어 두면 아이가 선물을 바꾸지 못해요."));

    var goal = el("input", "settings-input reward-goal");
    goal.id = "reward-goal";
    goal.type = "number";
    goal.min = String(Rewards.MIN_GOAL);
    goal.max = String(Rewards.MAX_GOAL);
    goal.value = String(Rewards.goalOf(App.data));
    card.appendChild(field("선물 상자까지 칸 (" + Rewards.MIN_GOAL + "~" + Rewards.MAX_GOAL + ")", goal));

    // 하루 한도: 하루에 채울 수 있는 칸 (쉬운 것만 되풀이해 선물을 모으지 않게)
    var daily = el("input", "settings-input reward-goal");
    daily.id = "reward-daily";
    daily.type = "number";
    daily.min = String(Rewards.MIN_DAILY);
    daily.max = String(Rewards.MAX_DAILY);
    daily.value = String(Rewards.dailyLimitOf(App.data));
    card.appendChild(field("하루에 채울 수 있는 칸 (" + Rewards.MIN_DAILY + "~" + Rewards.MAX_DAILY + ")", daily,
      "하루에 이만큼 채우면 그날은 더 통과해도 칸이 늘지 않아요. 날짜가 바뀌면 다시 채울 수 있어요"));
    card.appendChild(el("p", "hint reward-rules",
      "칸 받는 법: 단어장 5지선다 처음 통과 1칸 · 어려운 모드 처음 통과 1칸(하나도 안 틀리면 2칸) · " +
      "문법 기본 시험 처음 통과 1칸 · 고난이도 처음 통과 1칸(100점이면 2칸) · " +
      "이미 클리어한 과·단원은 마지막 시험을 다시 통과하면 1칸(받은 뒤 " + Rewards.REST_DAYS + "일 동안은 0칸) · " +
      "오답 시험 클리어 " + Rewards.SPECIAL_POINTS.wrong + "칸 · 전체 랜덤 시험 클리어 " + Rewards.SPECIAL_POINTS.random + "칸(각각 하루 한 번) · " +
      "과학 레슨 처음 통과 1칸 · 중단원 시험 처음 통과 " + Rewards.CHAPTER_POINTS + "칸 · " +
      "문법·과학 종합 시험 통과 " + Rewards.FINAL_POINTS + "칸 · 문법·과학 오답 다시 풀기를 다 맞히면 1칸"));

    var now = Rewards.prizesOf(App.data);
    var examples = ["용돈 1,000원", "게임 30분", "좋아하는 간식", Rewards.NOTHING];
    var inputs = [];
    var grid = el("div", "reward-prize-grid");
    for (var i = 0; i < Rewards.MAX_PRIZES; i++) {
      var input = el("input", "settings-input reward-prize");
      input.id = "reward-prize-" + i;
      input.type = "text";
      input.maxLength = 30;
      input.setAttribute("aria-label", "선물 " + (i + 1));
      input.placeholder = i < examples.length ? "예: " + examples[i] : "선물 " + (i + 1) + " (비워도 돼요)";
      input.value = now[i] || "";
      inputs.push(input);
      grid.appendChild(input);
    }
    card.appendChild(el("span", "settings-label", "선물 (" + Rewards.MIN_PRIZES + "~" + Rewards.MAX_PRIZES + "개)"));
    card.appendChild(grid);

    var actions = el("div", "settings-actions");
    var saveBtn = el("button", "btn btn-primary", "선물 저장");
    saveBtn.id = "btn-reward-save";
    actions.appendChild(saveBtn);
    card.appendChild(actions);
    var message = el("p", "settings-message", "");
    message.id = "reward-message";
    message.setAttribute("role", "status");
    card.appendChild(message);

    saveBtn.addEventListener("click", function () {
      var problem = null;
      var saved = App.changeAndSave(function () {
        problem = Rewards.saveSettings(App.data, goal.value, inputs.map(function (x) { return x.value; }), daily.value);
      });
      var ok = saved && !problem;
      message.textContent = problem || (saved ? "선물을 저장했어요 (" + Rewards.prizesOf(App.data).length + "개)" : App.saveFailMessage());
      message.className = "settings-message " + (ok ? "message-ok" : "message-error");
    });

    // 받은 선물 (최근 것 먼저)
    card.appendChild(el("h3", "reward-history-title", "받은 선물"));
    var list = el("ul", "reward-history");
    list.id = "reward-history";
    card.appendChild(list);
    function fillHistory() {
      list.innerHTML = "";
      var prizes = Rewards.view(App.data, studentId).prizes.slice().reverse();
      if (prizes.length === 0) {
        list.appendChild(el("li", "empty", "아직 뽑은 선물이 없어요"));
        return;
      }
      prizes.forEach(function (p) {
        var li = el("li", "reward-history-item" + (p.givenAt ? " given" : ""));
        li.appendChild(el("span", "", p.name + " · " + Records.dayLabel(p.at)));
        if (Rewards.isNothing(p)) {
          // 꽝은 줄 것이 없다
        } else if (p.givenAt) {
          li.appendChild(el("span", "reward-given", "줬어요 ✔ (" + Records.dayLabel(p.givenAt) + ")"));
        } else {
          var btn = el("button", "btn btn-small", "줬어요");
          btn.id = "btn-given-" + p.id;
          btn.addEventListener("click", function () {
            var saved = App.changeAndSave(function () {
              Rewards.markGiven(App.data, studentId, p.id, new Date().toISOString());
            });
            if (!saved) {
              message.textContent = App.saveFailMessage();
              message.className = "settings-message message-error";
            }
            fillHistory();
          });
          li.appendChild(btn);
        }
        list.appendChild(li);
      });
    }
    fillHistory();
    return card;
  }

  // 설정 잠금 칸: 만들기 · 바꾸기 · 없애기
  function lockCard() {
    var card = el("section", "settings-card lock-card");
    card.id = "lock-card";
    var head = el("h2", "lock-title");
    head.appendChild(Deco.icon("lock", 24));
    head.appendChild(document.createTextNode("설정 잠금 (부모님 비밀번호)"));
    card.appendChild(head);
    var status = el("p", "settings-status", "");
    status.id = "lock-status";
    card.appendChild(status);
    card.appendChild(el("p", "hint", "AI 서버 비밀번호와 달라도 돼요. 4글자 이상이면 숫자·글자 모두 돼요. " +
      "잊으면 잠금 화면의 [비밀번호를 잊었어요]로 풀 수 있지만, 그때 AI 채점 설정도 함께 지워져요."));
    var pin1 = el("input", "settings-input");
    pin1.id = "lock-new";
    pin1.type = "password";
    pin1.setAttribute("autocomplete", "new-password");
    card.appendChild(field("새 비밀번호", pin1));
    var pin2 = el("input", "settings-input");
    pin2.id = "lock-confirm";
    pin2.type = "password";
    pin2.setAttribute("autocomplete", "new-password");
    card.appendChild(field("한 번 더", pin2));
    var actions = el("div", "settings-actions");
    var saveBtn = el("button", "btn btn-primary", "");
    saveBtn.id = "btn-lock-save";
    var removeBtn = el("button", "btn btn-reset", "잠금 없애기");
    removeBtn.id = "btn-lock-remove";
    actions.appendChild(saveBtn);
    actions.appendChild(removeBtn);
    card.appendChild(actions);
    var message = el("p", "settings-message", "");
    message.id = "lock-set-message";
    message.setAttribute("role", "status");
    card.appendChild(message);

    function refresh() {
      var on = SettingsLock.isSet();
      status.textContent = on ? LOCK_ON : LOCK_OFF;
      status.className = "settings-status " + (on ? "status-on" : "status-warn");
      saveBtn.textContent = on ? "비밀번호 바꾸기" : "잠금 만들기";
      removeBtn.hidden = !on;
    }
    function say(text, kind) {
      message.textContent = text;
      message.className = "settings-message" + (kind ? " message-" + kind : "");
    }
    saveBtn.addEventListener("click", function () {
      if (pin1.value.length < SettingsLock.MIN_LENGTH) {
        say(SettingsLock.MIN_LENGTH + "글자 이상으로 정해 주세요", "error");
        pin1.focus();
        return;
      }
      if (pin1.value !== pin2.value) {
        say("두 번 넣은 비밀번호가 달라요", "error");
        pin2.value = "";
        pin2.focus();
        return;
      }
      var had = SettingsLock.isSet();
      if (!SettingsLock.set(pin1.value)) {
        say("저장하지 못했어요. 브라우저 저장 공간을 확인해 주세요", "error");
        return;
      }
      pin1.value = "";
      pin2.value = "";
      say(had ? "비밀번호를 바꿨어요" : "잠갔어요. 다음부터 [설정]에 들어올 때 이 비밀번호를 물어요", "ok");
      refresh();
    });
    removeBtn.addEventListener("click", function () {
      if (!App.confirm(REMOVE_CONFIRM)) return;
      SettingsLock.clear();
      say("잠금을 없앴어요", null);
      refresh();
    });
    refresh();
    return card;
  }

  function render(container, params) {
    var opts = params || {};
    if (SettingsLock.isSet() && !opts.unlocked) {
      renderLock(container);
      return;
    }
    var screen = el("div", "screen settings-screen");

    topBarOf(screen);
    if (opts.notice) {
      var notice = el("p", "notice", opts.notice);
      notice.id = "settings-notice";
      screen.appendChild(notice);
    }

    var card = el("section", "settings-card");
    card.appendChild(el("h2", "", "AI 채점 도우미 (부모님용)"));
    card.appendChild(el("p", "", "주관식에서 단어장 뜻과 다르게 쓴 한글 답을 AI가 같은 뜻인지 확인해요. " +
      "같은 뜻이면 정답으로 치고 \"AI 인정\" 표시를 남겨요. AI에게 묻지 못하면 오답으로 치고 \"부모님 확인 필요\"로 표시해요."));
    card.appendChild(el("p", "", "문법 영작이 모범답안과 다르면 AI가 맞는 문장인지 채점하고 한 줄 의견을 남겨요 (\"AI 인정\"·\"AI 오답\"). " +
      "AI에게 묻지 못하면 \"채점 보류\"로 두고 부모님이 [맞음] [틀림]으로 판정해요."));
    card.appendChild(el("p", "hint", "보내는 것: 영어 단어, 단어장 뜻, 쓴 답 / 영작은 우리말 문제, 주어진 말, 모범답안, 해설, 쓴 문장. 이름 같은 개인 정보는 보내지 않아요. " +
      "주소와 비밀번호는 이 브라우저에만 저장되고 백업 파일에는 들어가지 않아요. " +
      "웹 주소로 연 앱과 PC 파일로 연 앱은 저장 공간이 따로라서, 둘 다 쓰면 각각 한 번씩 입력해 주세요."));

    var saved = AiCheck.load();
    var status = el("p", "settings-status " + (saved ? "status-on" : "status-off"),
      saved ? "켜짐 — " + saved.url : "꺼짐 — 주소와 비밀번호를 넣으면 켜져요");
    status.id = "ai-status";
    card.appendChild(status);

    var urlInput = el("input", "settings-input");
    urlInput.id = "ai-url";
    urlInput.type = "url";
    urlInput.placeholder = "https://이름.tail1234.ts.net";
    urlInput.setAttribute("autocomplete", "off");
    urlInput.setAttribute("spellcheck", "false");
    urlInput.value = saved ? saved.url : "";
    card.appendChild(field("서버 주소 (https://로 시작)", urlInput));

    var pwInput = el("input", "settings-input");
    pwInput.id = "ai-password";
    pwInput.type = "password";
    pwInput.setAttribute("autocomplete", "new-password");
    pwInput.placeholder = saved ? "저장돼 있어요 — 바꿀 때만 입력" : "VM에 정해 둔 비밀번호";
    card.appendChild(field("비밀번호", pwInput));

    var actions = el("div", "settings-actions");
    var saveBtn = el("button", "btn btn-primary", "저장");
    saveBtn.id = "btn-ai-save";
    var testBtn = el("button", "btn", "연결 확인");
    testBtn.id = "btn-ai-test";
    var offBtn = el("button", "btn btn-reset", "끄기");
    offBtn.id = "btn-ai-off";
    actions.appendChild(saveBtn);
    actions.appendChild(testBtn);
    actions.appendChild(offBtn);
    card.appendChild(actions);

    var message = el("p", "settings-message", "");
    message.id = "ai-message";
    message.setAttribute("role", "status");
    card.appendChild(message);

    screen.appendChild(card);
    screen.appendChild(lockCard());
    screen.appendChild(rewardCard());
    if (typeof Grammar !== "undefined" && Grammar.allUnits().length > 0) screen.appendChild(grammarCard());
    if (Screens.records.hasScience()) screen.appendChild(scienceCard());
    screen.appendChild(installCard());
    container.appendChild(screen);

    function say(text, kind) {
      message.textContent = text;
      message.className = "settings-message" + (kind ? " message-" + kind : "");
    }

    function refreshButtons() {
      var have = AiCheck.configured();
      testBtn.disabled = !have;
      offBtn.disabled = !have;
    }

    // 지금 입력칸 값(비밀번호가 비어 있으면 저장된 것)으로 확인한다
    function runTest(url, password) {
      saveBtn.disabled = true;
      testBtn.disabled = true;
      say("확인하고 있어요…", null);
      AiCheck.test(url, password).then(function (r) {
        if (App.currentScreen !== "settings") return;
        say(r.message, r.ok ? "ok" : "error");
        saveBtn.disabled = false;
        refreshButtons();
      });
    }

    saveBtn.addEventListener("click", function () {
      var url = AiCheck.normalizeUrl(urlInput.value);
      if (!url) {
        say("주소는 https:// 로 시작해야 해요 (예: https://이름.tail1234.ts.net)", "error");
        urlInput.focus();
        return;
      }
      var current = AiCheck.load();
      var password = pwInput.value || (current ? current.password : "");
      if (password.length < 8) {
        say("비밀번호를 넣어 주세요 (VM에 정한 8글자 이상)", "error");
        pwInput.focus();
        return;
      }
      if (!AiCheck.save(url, password)) {
        say("저장하지 못했어요. 브라우저 저장 공간을 확인해 주세요", "error");
        return;
      }
      urlInput.value = url;
      pwInput.value = "";
      pwInput.placeholder = "저장돼 있어요 — 바꿀 때만 입력";
      status.textContent = "켜짐 — " + url;
      status.className = "settings-status status-on";
      refreshButtons();
      runTest(url, password);
    });

    testBtn.addEventListener("click", function () {
      var cfg = AiCheck.load();
      if (cfg) runTest(cfg.url, cfg.password);
    });

    offBtn.addEventListener("click", function () {
      if (!App.confirm(OFF_CONFIRM)) return;
      AiCheck.clear();
      urlInput.value = "";
      pwInput.value = "";
      pwInput.placeholder = "VM에 정해 둔 비밀번호";
      status.textContent = "꺼짐 — 주소와 비밀번호를 넣으면 켜져요";
      status.className = "settings-status status-off";
      say("껐어요", null);
      refreshButtons();
    });

    refreshButtons();
  }

  return { render: render };
})();
