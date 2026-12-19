// cheer.js — 칭찬 친구들 (결과 화면에서 통과하면 나온다)
// 그림은 js/cheer-art.js (Notionists, CC0 1.0 — 누구나 마음껏 쓸 수 있는 그림)
// 단계를 통과할 때마다 차례대로 한 명씩 나와서 칭찬한다
// 시험 완료(⭐)면 다섯 명이 줄을 서서 돌아가며 한마디씩 한다
// 그림은 <img>에 data URI로 넣는다 (SVG 안의 id가 서로 부딪히지 않게). 칭찬 글은 textContent로 넣는다

var Cheer = (function () {
  // 그림 번호(art)는 CheerArt 순서. bg는 동그라미 바탕색, word는 말 앞에 붙는 감탄사
  var FRIENDS = [
    { id: "jiu", name: "지우", art: 0, bg: "#fbe2d6", word: "오~" },
    { id: "harin", name: "하린", art: 1, bg: "#e3ecf6", word: "와!" },
    { id: "seojin", name: "서진", art: 2, bg: "#e6f2e4", word: "대박!" },
    { id: "yuna", name: "유나", art: 3, bg: "#f6ead0", word: "좋아!" },
    { id: "doyun", name: "도윤", art: 4, bg: "#efe4f4", word: "굿!" }
  ];

  // 단계 통과 칭찬 ({stage}는 단계 이름)
  var STAGE_LINES = [
    "{stage} 깔끔하게 통과! 👍",
    "실력 늘었는데? 이 페이스 그대로 가자",
    "{stage} 클리어! 다음 단계도 바로 할 수 있겠다",
    "집중력 무엇? 진짜 잘했어",
    "한 단계 올라갔다! 이대로면 금방 끝나겠는데",
    "틀려도 끝까지 한 게 멋있다",
    "단어 실력 착실하게 쌓이는 중 📈"
  ];

  // 시험 완료 칭찬 (다섯 명이 차례로 하나씩)
  var COMPLETE_LINES = [
    "{book} 완전 정복! 진짜 대단하다",
    "끝까지 해낸 거, 이게 진짜 실력이야",
    "단어 마스터 인정 🏆",
    "이제 이 단어들은 완전히 네 거야",
    "오늘 공부 제대로 했다! 푹 쉬어도 돼"
  ];

  var STEP_MS = 2600; // 시험 완료 때 한 명이 말하는 시간

  // 통과한 시도 수 (돌아가며 나오는 순서에 쓴다). 결과 화면이 열릴 때는 이번 통과도 들어 있다
  function passCount(data) {
    return (data.attempts || []).filter(function (a) { return a.result === "pass"; }).length;
  }

  // 이번에 나올 친구 번호: 통과할 때마다 하나씩 다음 친구
  // 예: 첫 통과 → 0(지우), 두 번째 → 1(하린), 여섯 번째 → 0(지우)
  function turn(data) {
    var n = passCount(data);
    return ((n - 1) % FRIENDS.length + FRIENDS.length) % FRIENDS.length;
  }

  function fill(text, vars) {
    return text.replace(/\{(\w+)\}/g, function (_, k) { return vars[k] || ""; });
  }

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function friendNode(f) {
    var node = el("div", "cheer-friend");
    node.setAttribute("data-friend", f.id);
    var pic = el("div", "cheer-pic");
    pic.style.background = f.bg;
    var art = typeof CheerArt !== "undefined" ? CheerArt[f.art] : null;
    if (art) {
      var img = document.createElement("img");
      img.alt = "";
      img.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(art);
      pic.appendChild(img);
    }
    node.appendChild(pic);
    node.appendChild(el("div", "cheer-name", f.name));
    return node;
  }

  // 단계 통과: 친구 한 명 + 말풍선. say가 있으면 speakDelay 뒤에 칭찬 말을 소리 내어 읽는다
  // opts = { data, stage(단계 이름), rng, clock: { set, clear }, say(text, who, onDone), speakDelay(ms), lines(칭찬 말 목록, 없으면 단어시험 말) }
  // 예: 문법 결과 화면은 "단어 실력" 대신 "문법 실력"이 들어간 말 목록을 준다 (U4)
  function one(opts) {
    var who = turn(opts.data);
    var f = FRIENDS[who];
    var rng = opts.rng || Math.random;
    var lines = opts.lines && opts.lines.length > 0 ? opts.lines : STAGE_LINES;
    var line = lines[Math.floor(rng() * lines.length)];
    var text = f.word + " " + fill(line, { stage: opts.stage });
    var box = el("div", "cheer");
    box.id = "cheer";
    box.appendChild(friendNode(f));
    var bubble = el("div", "cheer-bubble", text);
    bubble.setAttribute("role", "status");
    box.appendChild(bubble);

    var timer = null;
    if (opts.say && opts.clock) {
      timer = opts.clock.set(function () {
        timer = null;
        if (box.isConnected) opts.say(text, who);
      }, opts.speakDelay || 0);
    }
    return {
      node: box,
      text: text,
      stop: function () { if (timer !== null) opts.clock.clear(timer); timer = null; }
    };
  }

  // 시험 완료: 다섯 명이 줄을 서고, 이번 차례 친구부터 돌아가며 한마디씩 (계속 반복)
  // say가 있으면 첫 바퀴(다섯 명)는 소리 내어 읽고, 다 읽으면 다음 친구로 넘어간다. 그 뒤로는 소리 없이 돈다
  // opts = { data, book(단어장 이름), clock: { set, clear }, say(text, who, onDone), speakDelay(ms), now() }
  function all(opts) {
    var clock = opts.clock;
    var now = opts.now || function () { return new Date().getTime(); };
    var start = turn(opts.data);
    var box = el("div", "cheer cheer-all");
    box.id = "cheer";
    var bubble = el("div", "cheer-bubble");
    bubble.setAttribute("role", "status");
    var row = el("div", "cheer-row");
    var nodes = FRIENDS.map(function (f, i) {
      var node = friendNode(f);
      node.style.animationDelay = (i * 0.12).toFixed(2) + "s";
      row.appendChild(node);
      return node;
    });
    box.appendChild(bubble);
    box.appendChild(row);

    var step = 0;
    var timer = null;
    var current = { text: "", who: 0 };
    var spoken = opts.say ? FRIENDS.length : 0; // 소리 내어 읽을 말 수 (첫 바퀴)

    function show() {
      var i = (start + step) % FRIENDS.length;
      var f = FRIENDS[i];
      nodes.forEach(function (n, k) { n.classList.toggle("talking", k === i); });
      current = { text: f.word + " " + fill(COMPLETE_LINES[step % COMPLETE_LINES.length], { book: opts.book }), who: i };
      bubble.textContent = current.text;
      // 말풍선 꼬리를 말하는 친구 쪽으로 (말풍선 너비 = 친구 줄 너비)
      bubble.style.setProperty("--tail-x", ((i + 0.5) * 100 / FRIENDS.length) + "%");
      bubble.classList.remove("swap");
      void bubble.offsetWidth; // 애니메이션을 다시 시작하게
      bubble.classList.add("swap");
    }

    function later(fn, ms) {
      if (timer !== null) clock.clear(timer);
      timer = clock.set(function () { timer = null; fn(); }, ms);
    }

    // 지금 친구의 말을 읽고(첫 바퀴만) 다음으로. 너무 빨리 넘어가지 않게 한 명당 최소 STEP_MS
    function talk() {
      if (!box.isConnected) return; // 화면을 떠났으면 멈춘다
      if (step >= spoken) {
        later(next, STEP_MS);
        return;
      }
      var started = now();
      var moved = false;
      var go = function () {
        if (moved || !box.isConnected) return;
        moved = true;
        later(next, Math.max(600, STEP_MS - (now() - started)));
      };
      later(go, 9000); // 다 읽었다는 알림이 오지 않아도 넘어간다
      opts.say(current.text, current.who, go);
    }

    function next() {
      if (!box.isConnected) return;
      step++;
      show();
      talk();
    }

    show();
    later(talk, opts.say ? (opts.speakDelay || 0) : 700);
    return {
      node: box,
      stop: function () { if (timer !== null) clock.clear(timer); timer = null; }
    };
  }

  return { FRIENDS: FRIENDS, turn: turn, one: one, all: all };
})();
