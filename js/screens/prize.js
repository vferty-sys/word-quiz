// 캡슐 뽑기 화면 (S19, U17) — 05 문서 "진행도·선물 뽑기", 2026-12-22 부모님 결정 (게임: 캡슐 뽑기 기계)
// 홈 진행도 막대 끝의 [선물 상자 열기]로 들어온다
// [손잡이 돌리기]: 상자 하나를 열어 선물을 뽑고 바로 저장한다 (새로 고침으로 다시 뽑을 수 없게)
//   → 손잡이가 돌고 캡슐이 흔들리다 하나가 굴러 나온다 → 캡슐을 누르면 열리고 선물 이름이 크게 나온다 (꽝이면 "꽝")
// 선물은 부모님이 [설정]에서 적은 4~8칸 가운데 같은 확률로 하나 (js/rewards.js open)
// 아래 "받은 선물" 목록 (최근 10개, 받았는지). [줬어요]는 부모님이 [설정]에서 누른다

Screens.prize = (function () {
  var TURN_MS = 1100;  // 손잡이가 돌고 캡슐이 나오기까지
  var LIST_MAX = 10;   // 받은 선물 목록에 보일 개수
  var BALL_COLORS = ["#d97757", "#6a9bcc", "#e9b43c", "#3a9a5c", "#b07cc6", "#f29b85", "#5fb3b3", "#e07a9b", "#8fb85a", "#c98b4a"];
  // 유리 공 안 캡슐 자리 (왼쪽 %, 위 %)
  var BALL_SPOTS = [[18, 55], [38, 62], [58, 60], [74, 50], [28, 38], [50, 42], [66, 30], [36, 20], [16, 30], [55, 18]];

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  // 받은 선물 목록 (최근 것 먼저). 예: "게임 30분 · 12월 22일 · 아직 안 받았어요"
  function prizeList(prizes) {
    var box = el("section", "prize-history");
    box.id = "prize-history";
    box.appendChild(el("h2", "", "받은 선물"));
    if (prizes.length === 0) {
      box.appendChild(el("p", "empty", "아직 뽑은 선물이 없어요"));
      return box;
    }
    var ul = el("ul", "prize-history-list");
    prizes.slice().reverse().slice(0, LIST_MAX).forEach(function (p) {
      var state = Rewards.isNothing(p) ? "" : p.givenAt ? " · 받았어요 ✔" : " · 아직 안 받았어요";
      ul.appendChild(el("li", p.givenAt ? "given" : "", p.name + " · " + Records.dayLabel(p.at) + state));
    });
    box.appendChild(ul);
    return box;
  }

  // 캡슐 뽑기 기계 그림 (유리 공 + 캡슐 + 몸통 + 손잡이 + 나오는 구멍)
  function machineView() {
    var machine = el("div", "capsule-machine");
    machine.id = "capsule-machine";
    var dome = el("div", "machine-dome");
    BALL_SPOTS.forEach(function (spot, i) {
      var ball = el("span", "capsule-ball");
      ball.style.left = spot[0] + "%";
      ball.style.top = spot[1] + "%";
      ball.style.setProperty("--ball-color", BALL_COLORS[i % BALL_COLORS.length]);
      ball.style.animationDelay = (i * 0.05).toFixed(2) + "s";
      dome.appendChild(ball);
    });
    machine.appendChild(dome);
    var body = el("div", "machine-body");
    var handle = el("button", "machine-handle");
    handle.id = "machine-handle";
    handle.type = "button";
    handle.setAttribute("aria-label", "손잡이 돌리기");
    handle.appendChild(el("span", "handle-bar"));
    body.appendChild(handle);
    body.appendChild(el("span", "machine-slot"));
    machine.appendChild(body);
    return { node: machine, handle: handle };
  }

  function render(container) {
    var studentId = App.data.currentStudentId;
    var timer = null;
    var celebrateTimer = null;
    function stopTimers() {
      if (timer !== null) api.clock.clear(timer);
      if (celebrateTimer !== null) api.clock.clear(celebrateTimer);
      timer = celebrateTimer = null;
    }
    function leave(name) {
      stopTimers();
      App.go(name);
    }

    var screen = el("div", "screen prize-screen");
    var topBar = el("div", "top-bar");
    var homeBtn = el("button", "btn btn-icon");
    homeBtn.id = "btn-home";
    homeBtn.appendChild(Deco.icon("back", 18));
    homeBtn.appendChild(document.createTextNode("홈으로"));
    homeBtn.addEventListener("click", function () { leave("home"); });
    topBar.appendChild(homeBtn);
    topBar.appendChild(el("h1", "select-title", "캡슐 뽑기"));
    screen.appendChild(topBar);

    var card = el("section", "prize-card");
    var v = Rewards.view(App.data, studentId);
    var boxesEl = el("p", "prize-boxes", "열 수 있는 선물 상자 " + v.boxes + "개");
    boxesEl.id = "prize-boxes";
    card.appendChild(boxesEl);

    var m = machineView();
    card.appendChild(m.node);

    // 나온 캡슐 자리
    var outArea = el("div", "capsule-out-area");
    card.appendChild(outArea);

    var turnBtn = el("button", "btn btn-primary btn-turn", "🔄 손잡이 돌리기");
    turnBtn.id = "btn-turn";
    var message = el("p", "prize-message", "");
    message.id = "prize-message";
    message.setAttribute("role", "status");

    var ready = Rewards.canOpen(App.data, studentId);
    if (!ready) {
      turnBtn.disabled = true;
      m.handle.disabled = true;
      message.textContent = v.boxes === 0
        ? "열 수 있는 선물 상자가 없어요. 통과해서 진행도를 채우면 생겨요"
        : "부모님이 [설정]에서 선물을 " + Rewards.MIN_PRIZES + "개 이상 적어 주시면 열 수 있어요";
    } else {
      message.textContent = "손잡이를 돌려 캡슐을 뽑아 보세요!";
    }
    card.appendChild(turnBtn);
    card.appendChild(message);

    var after = el("div", "prize-actions");
    after.id = "prize-actions";
    card.appendChild(after);
    screen.appendChild(card);
    screen.appendChild(prizeList(Rewards.view(App.data, studentId).prizes));
    container.appendChild(screen);

    var busy = false;
    // 손잡이를 돌린다: 뽑아서 저장 → 손잡이·캡슐 움직임 → 캡슐이 나온다
    function turn() {
      if (busy || !Rewards.canOpen(App.data, studentId)) return;
      busy = true;
      var prize = null;
      var saved = App.changeAndSave(function () {
        prize = Rewards.open(App.data, studentId, api.rng, api.now().toISOString());
      });
      if (!saved || !prize) {
        busy = false;
        message.textContent = saved ? "지금은 열 수 없어요" : App.saveFailMessage();
        return;
      }
      turnBtn.disabled = true;
      m.handle.disabled = true;
      m.node.classList.add("turning");
      boxesEl.textContent = "열 수 있는 선물 상자 " + Rewards.view(App.data, studentId).boxes + "개";
      message.textContent = "드르륵… 캡슐이 나오고 있어요";
      Sound.effect("correct");
      timer = api.clock.set(function () {
        timer = null;
        m.node.classList.remove("turning");
        showCapsule(prize);
      }, TURN_MS);
    }

    // 캡슐이 굴러 나온다. 누르면 열린다
    function showCapsule(prize) {
      var capsule = el("button", "capsule-out");
      capsule.id = "capsule-out";
      capsule.type = "button";
      capsule.setAttribute("aria-label", "캡슐 열기");
      capsule.style.setProperty("--ball-color", BALL_COLORS[Math.floor(api.rng() * BALL_COLORS.length)]);
      capsule.appendChild(el("span", "capsule-top"));
      capsule.appendChild(el("span", "capsule-bottom"));
      outArea.appendChild(capsule);
      message.textContent = "캡슐이 나왔어요! 눌러서 열어 보세요";
      capsule.addEventListener("click", function () { openCapsule(capsule, prize); }, { once: true });
      capsule.focus();
    }

    // 캡슐이 열리고 선물 이름이 나온다
    function openCapsule(capsule, prize) {
      capsule.classList.add("opened");
      capsule.disabled = true;
      turnBtn.hidden = true; // 다시 뽑기는 아래 [한 번 더 뽑기]로
      var nothing = Rewards.isNothing(prize);
      var reveal = el("p", "prize-reveal" + (nothing ? " nothing" : ""), nothing ? "꽝! 😅" : "🎉 " + prize.name + "!");
      reveal.id = "prize-reveal";
      outArea.appendChild(reveal);
      message.textContent = nothing ? "아쉬워요! 다음 상자를 노려 봐요" : "축하해요! 부모님께 보여 드리고 선물을 받아요";
      if (!nothing) {
        Sound.effect("complete");
        var layer = Screens.result.celebrate(40);
        screen.appendChild(layer);
        celebrateTimer = api.clock.set(function () {
          celebrateTimer = null;
          if (layer.parentNode) layer.parentNode.removeChild(layer);
        }, Screens.result.CELEBRATE_MS);
      }
      // 받은 선물 목록을 새로
      var old = screen.querySelector("#prize-history");
      if (old) screen.replaceChild(prizeList(Rewards.view(App.data, studentId).prizes), old);
      var left = Rewards.view(App.data, studentId).boxes;
      if (left > 0) {
        var again = el("button", "btn btn-primary", "한 번 더 뽑기 (상자 " + left + "개)");
        again.id = "btn-again";
        again.addEventListener("click", function () { leave("prize"); });
        after.appendChild(again);
      }
      var home = el("button", "btn", "홈으로");
      home.id = "btn-prize-home";
      home.addEventListener("click", function () { leave("home"); });
      after.appendChild(home);
    }

    turnBtn.addEventListener("click", turn);
    m.handle.addEventListener("click", turn);
  }

  var api = {
    render: render,
    TURN_MS: TURN_MS,
    rng: Math.random, // 선물 고르기 (테스트에서 바꿔 끼운다)
    now: function () { return new Date(); },
    clock: {
      set: function (fn, ms) { return setTimeout(fn, ms); },
      clear: function (id) { clearTimeout(id); }
    }
  };
  return api;
})();
