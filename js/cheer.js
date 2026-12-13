// cheer.js — 칭찬 친구들 (결과 화면에서 통과하면 나온다)
// 이 앱만의 동물 친구 다섯 마리. 단계를 통과할 때마다 차례대로 한 마리씩 나와서 칭찬한다
// 시험 완료(⭐)면 다섯 마리가 줄을 서서 돌아가며 한마디씩 한다
// 그림은 SVG 글(고정된 글)이라 innerHTML로 넣는다. 칭찬 글은 textContent로 넣는다

var Cheer = (function () {
  var INK = "#2d2b27";

  function eyes(lx, rx, y, r, color) {
    return '<g class="eyes"><circle cx="' + lx + '" cy="' + y + '" r="' + r + '" fill="' + (color || INK) + '"/>' +
      '<circle cx="' + rx + '" cy="' + y + '" r="' + r + '" fill="' + (color || INK) + '"/>' +
      '<circle cx="' + (lx + 1.5) + '" cy="' + (y - 1.5) + '" r="1.4" fill="#fff"/>' +
      '<circle cx="' + (rx + 1.5) + '" cy="' + (y - 1.5) + '" r="1.4" fill="#fff"/></g>';
  }

  function cheeks(lx, rx, y, color) {
    return '<circle cx="' + lx + '" cy="' + y + '" r="5.5" fill="' + (color || "#f29b85") + '" opacity="0.55"/>' +
      '<circle cx="' + rx + '" cy="' + y + '" r="5.5" fill="' + (color || "#f29b85") + '" opacity="0.55"/>';
  }

  // 활짝 웃는 입 (혀가 살짝 보인다)
  function smile(y) {
    return '<path d="M52 ' + y + ' Q60 ' + (y + 10) + ' 68 ' + y + ' Z" fill="#7a3b2e"/>' +
      '<path d="M55.5 ' + (y + 4) + ' Q60 ' + (y + 8.5) + ' 64.5 ' + (y + 4) + ' Q60 ' + (y + 2) + ' 55.5 ' + (y + 4) + ' Z" fill="#f08c80"/>';
  }

  // 아래쪽에 손 두 개 (만세)
  function paws(color) {
    return '<ellipse cx="22" cy="96" rx="9" ry="8" fill="' + color + '" stroke="' + INK + '" stroke-width="2"/>' +
      '<ellipse cx="98" cy="96" rx="9" ry="8" fill="' + color + '" stroke="' + INK + '" stroke-width="2"/>';
  }

  function svg(inner) {
    return '<svg viewBox="0 0 120 120" aria-hidden="true" focusable="false">' + inner + '</svg>';
  }

  var FRIENDS = [
    {
      id: "kong", name: "콩이", animal: "강아지", sound: "멍멍!",
      svg: svg(
        '<path d="M28 54 L33 16 L58 38 Z" fill="#c4823f" stroke="' + INK + '" stroke-width="2.5" stroke-linejoin="round"/>' +
        '<path d="M92 54 L87 16 L62 38 Z" fill="#c4823f" stroke="' + INK + '" stroke-width="2.5" stroke-linejoin="round"/>' +
        '<path d="M34 46 L37 26 L50 38 Z" fill="#f6dcc0"/><path d="M86 46 L83 26 L70 38 Z" fill="#f6dcc0"/>' +
        '<ellipse cx="60" cy="68" rx="40" ry="35" fill="#d9995a" stroke="' + INK + '" stroke-width="2.5"/>' +
        '<ellipse cx="60" cy="82" rx="23" ry="17" fill="#fcf0e1"/>' +
        '<ellipse cx="44" cy="52" rx="5" ry="3" fill="#fcf0e1"/><ellipse cx="76" cy="52" rx="5" ry="3" fill="#fcf0e1"/>' +
        eyes(45, 75, 63, 4.6) + cheeks(33, 87, 78) +
        '<ellipse cx="60" cy="74" rx="5.5" ry="4" fill="' + INK + '"/>' + smile(80) + paws("#d9995a")
      )
    },
    {
      id: "nabi", name: "나비", animal: "고양이", sound: "야옹~",
      svg: svg(
        '<path d="M24 58 L28 14 L54 36 Z" fill="#f0a04b" stroke="' + INK + '" stroke-width="2.5" stroke-linejoin="round"/>' +
        '<path d="M96 58 L92 14 L66 36 Z" fill="#f0a04b" stroke="' + INK + '" stroke-width="2.5" stroke-linejoin="round"/>' +
        '<path d="M31 46 L33 25 L46 36 Z" fill="#f7c6c0"/><path d="M89 46 L87 25 L74 36 Z" fill="#f7c6c0"/>' +
        '<ellipse cx="60" cy="68" rx="41" ry="35" fill="#f4b062" stroke="' + INK + '" stroke-width="2.5"/>' +
        '<path d="M52 36 L54 48 M60 34 L60 47 M68 36 L66 48" stroke="#d27a2c" stroke-width="3.5" stroke-linecap="round"/>' +
        '<ellipse cx="60" cy="82" rx="18" ry="12" fill="#fff4e6"/>' +
        eyes(45, 75, 64, 4.6) + cheeks(34, 86, 78) +
        '<path d="M56 74 L64 74 L60 78 Z" fill="#e66f6f" stroke="' + INK + '" stroke-width="1.5" stroke-linejoin="round"/>' +
        '<path d="M60 78 Q56 84 51 81 M60 78 Q64 84 69 81" stroke="' + INK + '" stroke-width="2.2" fill="none" stroke-linecap="round"/>' +
        '<path d="M14 72 L34 75 M14 82 L34 80 M106 72 L86 75 M106 82 L86 80" stroke="' + INK + '" stroke-width="1.8" stroke-linecap="round"/>' +
        paws("#f4b062")
      )
    },
    {
      id: "bori", name: "보리", animal: "토끼", sound: "깡총!",
      svg: svg(
        '<ellipse cx="44" cy="24" rx="10" ry="25" transform="rotate(-10 44 24)" fill="#f5e6ea" stroke="' + INK + '" stroke-width="2.5"/>' +
        '<ellipse cx="76" cy="24" rx="10" ry="25" transform="rotate(10 76 24)" fill="#f5e6ea" stroke="' + INK + '" stroke-width="2.5"/>' +
        '<ellipse cx="44" cy="26" rx="4.5" ry="17" transform="rotate(-10 44 26)" fill="#f2a9b8"/>' +
        '<ellipse cx="76" cy="26" rx="4.5" ry="17" transform="rotate(10 76 26)" fill="#f2a9b8"/>' +
        '<ellipse cx="60" cy="72" rx="38" ry="32" fill="#f8ebee" stroke="' + INK + '" stroke-width="2.5"/>' +
        '<path d="M50 44 Q60 38 70 44" stroke="#e7b8c3" stroke-width="3" fill="none" stroke-linecap="round"/>' +
        eyes(46, 74, 68, 4.6) + cheeks(36, 84, 81, "#f28ba2") +
        '<ellipse cx="60" cy="77" rx="4" ry="3" fill="#e46b86"/>' +
        '<path d="M60 80 L60 84 M60 84 Q55 89 51 85 M60 84 Q65 89 69 85" stroke="' + INK + '" stroke-width="2.2" fill="none" stroke-linecap="round"/>' +
        '<rect x="56" y="84" width="8" height="6" rx="1.5" fill="#fff" stroke="' + INK + '" stroke-width="1.5"/>' +
        paws("#f8ebee")
      )
    },
    {
      id: "dubu", name: "두부", animal: "곰", sound: "곰곰~",
      svg: svg(
        '<circle cx="28" cy="38" r="14" fill="#8d5f3f" stroke="' + INK + '" stroke-width="2.5"/>' +
        '<circle cx="92" cy="38" r="14" fill="#8d5f3f" stroke="' + INK + '" stroke-width="2.5"/>' +
        '<circle cx="28" cy="38" r="7" fill="#d3a27c"/><circle cx="92" cy="38" r="7" fill="#d3a27c"/>' +
        '<ellipse cx="60" cy="70" rx="40" ry="35" fill="#9c6b48" stroke="' + INK + '" stroke-width="2.5"/>' +
        '<ellipse cx="60" cy="82" rx="20" ry="15" fill="#e8c7a6"/>' +
        eyes(45, 75, 64, 4.6) + cheeks(33, 87, 78) +
        '<ellipse cx="60" cy="75" rx="6.5" ry="4.5" fill="' + INK + '"/>' + smile(81) + paws("#9c6b48")
      )
    },
    {
      id: "mongsil", name: "몽실", animal: "판다", sound: "냠냠!",
      svg: svg(
        '<circle cx="29" cy="37" r="14" fill="' + INK + '"/><circle cx="91" cy="37" r="14" fill="' + INK + '"/>' +
        '<ellipse cx="60" cy="70" rx="40" ry="35" fill="#fff" stroke="' + INK + '" stroke-width="2.5"/>' +
        '<ellipse cx="44" cy="64" rx="10" ry="12" transform="rotate(25 44 64)" fill="' + INK + '"/>' +
        '<ellipse cx="76" cy="64" rx="10" ry="12" transform="rotate(-25 76 64)" fill="' + INK + '"/>' +
        eyes(45, 75, 64, 4.2, "#fff") +
        '<g class="eyes"><circle cx="45.5" cy="64.5" r="2.4" fill="' + INK + '"/><circle cx="75.5" cy="64.5" r="2.4" fill="' + INK + '"/></g>' +
        cheeks(32, 88, 82) +
        '<ellipse cx="60" cy="77" rx="5.5" ry="3.8" fill="' + INK + '"/>' + smile(82) +
        '<path d="M100 74 L112 50" stroke="#7bb661" stroke-width="5" stroke-linecap="round"/>' +
        '<path d="M108 58 Q116 56 118 50 M104 66 Q96 62 96 56" stroke="#7bb661" stroke-width="3" fill="none" stroke-linecap="round"/>' +
        paws("#2d2b27")
      )
    }
  ];

  // 단계 통과 칭찬 ({stage}는 단계 이름)
  var STAGE_LINES = [
    "{stage} 통과! 정말 잘했어!",
    "와, {stage}까지 해냈네! 최고야!",
    "실력이 쑥쑥 늘고 있어! 다음 단계도 할 수 있어!",
    "집중력 대단한데? 이대로 쭉 가자!",
    "한 단계 올라갔어! 너무 멋져!",
    "틀려도 포기 안 한 덕분이야. 짝짝짝!",
    "오늘도 단어 친구가 늘었어! 잘했어!"
  ];

  // 시험 완료 칭찬 (다섯 마리가 차례로 하나씩)
  var COMPLETE_LINES = [
    "{book} 완전 정복! 정말 자랑스러워!",
    "끝까지 해냈구나! 최고 중의 최고야!",
    "단어 박사 탄생이야! 🎓",
    "이 단어들은 이제 다 네 거야!",
    "오늘 정말 멋졌어! 푹 쉬어도 돼!"
  ];

  var STEP_MS = 2600; // 시험 완료 때 한 마리가 말하는 시간

  // 통과한 시도 수 (돌아가며 나오는 순서에 쓴다). 결과 화면이 열릴 때는 이번 통과도 들어 있다
  function passCount(data) {
    return (data.attempts || []).filter(function (a) { return a.result === "pass"; }).length;
  }

  // 이번에 나올 친구 번호: 통과할 때마다 하나씩 다음 친구
  // 예: 첫 통과 → 0(콩이), 두 번째 → 1(나비), 여섯 번째 → 0(콩이)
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
    pic.innerHTML = f.svg; // 위에 적은 고정 SVG 글만 넣는다
    node.appendChild(pic);
    node.appendChild(el("div", "cheer-name", f.name));
    return node;
  }

  // 단계 통과: 친구 한 마리 + 말풍선
  // opts = { data, stage(단계 이름), rng }
  function one(opts) {
    var f = FRIENDS[turn(opts.data)];
    var rng = opts.rng || Math.random;
    var line = STAGE_LINES[Math.floor(rng() * STAGE_LINES.length)];
    var box = el("div", "cheer");
    box.id = "cheer";
    box.appendChild(friendNode(f));
    var bubble = el("div", "cheer-bubble", f.sound + " " + fill(line, { stage: opts.stage }));
    bubble.setAttribute("role", "status");
    box.appendChild(bubble);
    return { node: box, stop: function () {} };
  }

  // 시험 완료: 다섯 마리가 줄을 서고, 이번 차례 친구부터 돌아가며 한마디씩 (계속 반복)
  // opts = { data, book(단어장 이름), clock: { set, clear } }
  function all(opts) {
    var clock = opts.clock;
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
    function show() {
      var i = (start + step) % FRIENDS.length;
      var f = FRIENDS[i];
      nodes.forEach(function (n, k) { n.classList.toggle("talking", k === i); });
      bubble.textContent = f.sound + " " + fill(COMPLETE_LINES[step % COMPLETE_LINES.length], { book: opts.book });
      // 말풍선 꼬리를 말하는 친구 쪽으로 (말풍선 너비 = 친구 줄 너비)
      bubble.style.setProperty("--tail-x", ((i + 0.5) * 100 / FRIENDS.length) + "%");
      bubble.classList.remove("swap");
      void bubble.offsetWidth; // 애니메이션을 다시 시작하게
      bubble.classList.add("swap");
    }
    function next() {
      timer = null;
      if (!box.isConnected) return; // 화면을 떠났으면 멈춘다
      step++;
      show();
      timer = clock.set(next, STEP_MS);
    }
    show();
    timer = clock.set(next, STEP_MS + 700);
    return {
      node: box,
      stop: function () { if (timer !== null) clock.clear(timer); timer = null; }
    };
  }

  return { FRIENDS: FRIENDS, turn: turn, one: one, all: all };
})();
