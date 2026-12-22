// deco.js — 화면 꾸미기 도우미 (Claude Design 캔버스 "영어 단어 외우기 — 캐릭터 꾸미기 디자인"을 옮김)
// 아이콘(선 SVG), 친구 얼굴(js/cheer-art.js), 진행 막대, 하트, 문제 풀 때 친구 반응
// SVG 아이콘은 아래에 적은 고정 글만 innerHTML로 넣는다. 글자는 늘 textContent로 넣는다

var Deco = (function () {
  var STROKE = 'fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"';
  var HEART = "M12 20.5s-7.5-4.6-9.3-9.2C1.4 7.9 3.6 4.5 7 4.5c2 0 3.6 1.1 5 3 1.4-1.9 3-3 5-3 3.4 0 5.6 3.4 4.3 6.8-1.8 4.6-9.3 9.2-9.3 9.2z";
  var ICONS = {
    star: '<path d="M12 2.8l2.8 5.8 6.4.9-4.6 4.5 1.1 6.3L12 17.3l-5.7 3 1.1-6.3L2.8 9.5l6.4-.9z" fill="#E0A82E" stroke="#B37F12" stroke-width="1.5" stroke-linejoin="round"/>',
    speaker: '<g ' + STROKE + ' stroke-width="2"><path d="M4 9v6h4l5 4V5L8 9H4z"/><path d="M16.5 8.5a5 5 0 0 1 0 7"/></g>',
    speakerOff: '<g ' + STROKE + ' stroke-width="2"><path d="M4 9v6h4l5 4V5L8 9H4z"/><path d="M17 9l5 6M22 9l-5 6"/></g>',
    music: '<g ' + STROKE + ' stroke-width="2"><path d="M9 18V5l11-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/></g>',
    musicOff: '<g ' + STROKE + ' stroke-width="2"><path d="M9 18V5l11-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/><path d="M3 3l18 18"/></g>',
    plus: '<path d="M12 5v14M5 12h14" ' + STROKE + ' stroke-width="2.5"/>',
    back: '<path d="M15 18l-6-6 6-6" ' + STROKE + ' stroke-width="2.2"/>',
    check: '<path d="M5 12.5l4.5 4.5L19 7.5" ' + STROKE + ' stroke-width="3"/>',
    play: '<path d="M7 4.5v15l12.5-7.5z" fill="currentColor"/>',
    lock: '<g ' + STROKE + ' stroke-width="2.2"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></g>',
    // 오답 시험(다시 하기 화살표)·전체 랜덤 시험(섞기 화살표) (U14)
    redo: '<g ' + STROKE + ' stroke-width="2.2"><path d="M20 12a8 8 0 1 1-2.3-5.6"/><path d="M20 4v5h-5"/></g>',
    shuffle: '<g ' + STROKE + ' stroke-width="2.2"><path d="M3 7h4c5 0 5 10 10 10h4"/><path d="M3 17h4c2 0 3-1.5 4-3.5"/><path d="M13 9.5c1-2 2-2.5 4-2.5h4"/><path d="M18 4l3 3-3 3M18 14l3 3-3 3"/></g>',
    // 고난이도 통과(U6) 트로피: 컵 · 손잡이 · 받침 (코드로 그린 도형)
    trophy: '<g stroke="#8A5A0B" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round">' +
      '<path d="M7.5 6H4.5v1.2a3.6 3.6 0 0 0 3.6 3.6M16.5 6h3v1.2a3.6 3.6 0 0 1-3.6 3.6" fill="none"/>' +
      '<path d="M7 3.5h10v5a5 5 0 0 1-10 0z" fill="#E0A82E"/>' +
      '<path d="M10.6 13.4h2.8l.5 3.6h-3.8z" fill="#E0A82E"/>' +
      '<rect x="7.5" y="17" width="9" height="3.5" rx="1" fill="#C98F1E"/></g>',
    // 종합 시험 통과(U8) 왕관: 뾰족한 세 봉우리 · 띠 · 보석 (코드로 그린 도형)
    crown: '<g stroke="#8A5A0B" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round">' +
      '<path d="M3.5 8l4.3 4 4.2-7 4.2 7 4.3-4-1.6 9.5H5.1z" fill="#E0A82E"/>' +
      '<rect x="5" y="17.5" width="14" height="3" rx="1" fill="#C98F1E"/>' +
      '<circle cx="12" cy="13.2" r="1.3" fill="#E0564A"/></g>',
    heart: '<path d="' + HEART + '" fill="#E0564A"/>',
    heartEmpty: '<path d="' + HEART + '" fill="none" stroke="#C9C2B3" stroke-width="1.8"/>'
  };

  // 아이콘 하나 (장식이라 읽기 도구에는 숨긴다)
  // 예: icon("star", 16) → <svg width=16 …>별</svg>
  function icon(name, size) {
    var span = document.createElement("span");
    span.className = "icon icon-" + name;
    span.setAttribute("aria-hidden", "true");
    span.innerHTML = '<svg width="' + size + '" height="' + size + '" viewBox="0 0 24 24" focusable="false">' + ICONS[name] + "</svg>";
    return span;
  }

  // 친구 얼굴 동그라미. who: Cheer.FRIENDS 번호, size: 지름(px)
  function face(who, size) {
    var f = Cheer.FRIENDS[who % Cheer.FRIENDS.length];
    var pic = document.createElement("div");
    pic.className = "face";
    pic.setAttribute("data-friend", f.id);
    pic.style.background = f.bg;
    if (size) {
      pic.style.width = size + "px";
      pic.style.height = size + "px";
    }
    var art = typeof CheerArt !== "undefined" ? CheerArt[f.art] : null;
    if (art) {
      var img = document.createElement("img");
      img.alt = "";
      img.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(art);
      pic.appendChild(img);
    }
    return pic;
  }

  // 말풍선
  function bubble(text, className) {
    var b = document.createElement("div");
    b.className = "bubble" + (className ? " " + className : "");
    b.textContent = text;
    return b;
  }

  // 오늘 날짜로 고르는 번호 (하루 동안 같고, 날마다 바뀐다)
  function dayIndex(now, n) {
    var d = now || new Date();
    var days = Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 86400000);
    return ((days % n) + n) % n;
  }

  // 진행 막대. set(index, total): index번째 문제(0부터)를 풀고 있을 때
  function progressBar() {
    var track = document.createElement("div");
    track.className = "quiz-bar";
    track.setAttribute("aria-hidden", "true");
    var fill = document.createElement("div");
    fill.className = "quiz-bar-fill";
    track.appendChild(fill);
    return {
      node: track,
      set: function (index, total) {
        fill.style.width = (total > 0 ? Math.round(index / total * 100) : 0) + "%";
      }
    };
  }

  // 진행 글: "5지선다 3 / 20" (숫자는 흐리게)
  function progressText(node, title, index, total) {
    node.textContent = "";
    node.appendChild(document.createTextNode(title + " "));
    var num = document.createElement("span");
    num.className = "progress-num";
    num.textContent = index + " / " + total;
    node.appendChild(num);
  }

  // 위쪽 진행 표시를 진행 글 + 막대로 바꾼다. 돌려준 set(title, index, total)로 고친다
  // 예: var top = Deco.quizProgress(progress); top.set("5지선다", 0, 20) → "5지선다 1 / 20", 막대 0%
  function quizProgress(progress) {
    var wrap = document.createElement("div");
    wrap.className = "quiz-progress";
    progress.parentNode.insertBefore(wrap, progress);
    wrap.appendChild(progress);
    var bar = progressBar();
    wrap.appendChild(bar.node);
    return {
      set: function (title, index, total) {
        progressText(progress, title, index + 1, total);
        bar.set(index, total);
      }
    };
  }

  // 하트: "남은 기회" + 빨간 하트(남음) / 빈 하트(잃음). 읽기 도구에는 "남은 기회 2개 중 1개"
  function hearts(node, session) {
    node.textContent = "";
    node.appendChild(document.createTextNode("남은 기회 "));
    for (var i = 0; i < session.startHearts; i++) {
      node.appendChild(icon(i < session.heartsLeft ? "heart" : "heartEmpty", 28));
    }
    node.setAttribute("aria-label", "남은 기회 " + session.startHearts + "개 중 " + session.heartsLeft + "개");
  }

  // 문제를 풀 때 오른쪽 아래에 친구가 잠깐 나와 한마디 (클릭을 막지 않음)
  var RIGHT_LINES = ["정답! 좋아!", "나이스!", "맞았어!", "오, 정확해!", "굿! 그대로 가자"];
  var WRONG_LINES = ["아깝다! 정답 확인!", "괜찮아, 다음 거!", "다음엔 맞힐 수 있어"];
  var REACT_MS = 1400;

  function reactor(screen, rng) {
    var random = rng || Math.random;
    var who = Math.floor(random() * Cheer.FRIENDS.length);
    var box = document.createElement("div");
    box.className = "reactor";
    box.setAttribute("aria-hidden", "true"); // 채점 결과는 화면의 다른 글이 알려 준다
    var talk = bubble("", "reactor-bubble");
    box.appendChild(talk);
    box.appendChild(face(who, 110));
    screen.appendChild(box);
    var timer = null;
    return {
      show: function (correct) {
        var lines = correct ? RIGHT_LINES : WRONG_LINES;
        talk.textContent = lines[Math.floor(random() * lines.length)];
        box.classList.remove("show");
        void box.offsetWidth; // 애니메이션을 다시 시작하게
        box.classList.add("show");
        if (timer !== null) clearTimeout(timer);
        timer = setTimeout(function () { box.classList.remove("show"); timer = null; }, REACT_MS);
      }
    };
  }

  return {
    icon: icon,
    face: face,
    bubble: bubble,
    dayIndex: dayIndex,
    quizProgress: quizProgress,
    hearts: hearts,
    reactor: reactor
  };
})();
