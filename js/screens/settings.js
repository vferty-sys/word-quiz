// 설정 화면 — AI 채점 도우미 (js/ai-check.js, 서버는 server/word_quiz_ai.py)
// 부모님이 VM 중간 서버의 HTTPS 주소와 비밀번호를 한 번 입력해 이 브라우저에 저장한다
// 비밀번호는 다시 보여 주지 않는다 (바꿀 때만 새로 입력). 백업 파일에는 들어가지 않는다
// [저장]: 주소 검사 → 저장 → 연결 확인, [연결 확인]: 정해 둔 문제로 실제로 물어본다, [끄기]: 저장한 주소·비밀번호를 지운다

Screens.settings = (function () {
  var OFF_CONFIRM = "AI 채점 도우미를 끌까요? 저장한 주소와 비밀번호가 이 브라우저에서 지워져요.";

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

  function render(container) {
    var screen = el("div", "screen settings-screen");

    var topBar = el("div", "top-bar");
    var homeBtn = el("button", "btn btn-icon");
    homeBtn.id = "btn-home";
    homeBtn.appendChild(Deco.icon("back", 18));
    homeBtn.appendChild(document.createTextNode("홈으로"));
    homeBtn.addEventListener("click", function () { App.go("home"); });
    topBar.appendChild(homeBtn);
    topBar.appendChild(el("h1", "select-title", "설정"));
    screen.appendChild(topBar);

    var card = el("section", "settings-card");
    card.appendChild(el("h2", "", "AI 채점 도우미 (부모님용)"));
    card.appendChild(el("p", "", "주관식에서 단어장 뜻과 다르게 쓴 한글 답을 AI가 같은 뜻인지 확인해요. " +
      "같은 뜻이면 정답으로 치고 \"AI 인정\" 표시를 남겨요. AI에게 묻지 못하면 오답으로 치고 \"부모님 확인 필요\"로 표시해요."));
    card.appendChild(el("p", "hint", "보내는 것: 영어 단어, 단어장 뜻, 쓴 답. 주소와 비밀번호는 이 브라우저에만 저장되고 백업 파일에는 들어가지 않아요. " +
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
