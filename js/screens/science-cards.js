// 과학 개념카드 화면 (S23, SC3) — docs/science/S3_CONCEPT_CARDS.md
// 과학 레슨 화면의 [개념카드 보기]로 연다. 카드는 한 장씩, [◀ 이전] [다음 ▶] 버튼·키보드 ←/→·좌우로 밀기로 넘긴다
// 위: [레슨으로] · 레슨 이름 · "카드 2 / 4", 카드 제목 + ⭐(0~3), ⭐3이면 "시험 단골" 띠
// 가운데: 블록 9종류(key·formula·table·figure·photo·tip·mistake·exam·more)를 위에서 아래로
// 2026-12-23 부모님 결정 (3안): 카드를 화면 폭으로 크게 펼치고, 길면 화면 전체로 내려 본다 (카드 안 작은 스크롤 상자는 없앴다).
//   [◀ 이전]·[다음 ▶]은 화면 아래에 붙어 있다. 카드 위 [보통·크게·아주 크게]로 글자 크기를 고르면 settings.sciFontSize에 기억한다
// 그림·사진은 누르면 크게 보기(닫기·Esc·바깥 누르기로 닫음). 출처가 다 없는 사진은 보여 주지 않는다 (S5 3장)
// 아래: ● ○ ○ ○ 위치 표시. 마지막 카드에서는 [시험 시작] (SC4. 낼 문제가 없는 레슨은 [다 봤어요] → 레슨 화면)
// 마지막 카드까지 오면 "끝까지 봤다"(cardsSeen)를 저장한다. 그 뒤로는 레슨 화면에서 [바로 시험]도 보인다 (S3 5장)
// 글은 모두 textContent로 넣는다 (**굵게**·==형광펜==만 strong·mark로 바꾼다, HTML로 넣지 않는다)
// params = { lessonId, card, back }  card: 처음 열 카드 id 또는 번호(0부터), 없으면 첫 카드
//   back: 결과 화면의 [카드 다시 보기]로 왔을 때 { label, screen, params } — 위 버튼과 마지막 버튼이 그 화면으로 돌아간다

Screens.scienceCards = (function () {
  var SWIPE_MIN = 60; // 이만큼(px) 넘게 좌우로 밀면 카드를 넘긴다

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function backButton(id, text, onClick) {
    var btn = el("button", "btn btn-icon");
    btn.appendChild(Deco.icon("back", 20));
    btn.appendChild(document.createTextNode(text));
    btn.id = id;
    btn.addEventListener("click", onClick);
    return btn;
  }

  // **굵게**·==형광펜== 글을 노드로 만들어 parent에 붙인다
  function appendMarked(parent, text) {
    (function put(target, parts) {
      parts.forEach(function (p) {
        if (p.type === "text") {
          target.appendChild(document.createTextNode(p.text));
        } else {
          var node = el(p.type === "bold" ? "strong" : "mark", p.type === "bold" ? "sci-bold" : "sci-mark");
          put(node, p.children);
          target.appendChild(node);
        }
      });
    })(parent, Science.parseMarks(text));
    return parent;
  }

  function marked(tag, className, text) {
    return appendMarked(el(tag, className), text);
  }

  // ===== 그림 크게 보기 =====
  // 카드·시험·결과 화면이 같이 쓴다. Esc로 닫기는 여기서 (열려 있을 때만 키를 듣는다)

  var zoomKey = null;

  function openZoom(src, alt, caption) {
    closeZoom();
    var overlay = el("div", "sci-zoom");
    overlay.id = "sci-zoom";
    overlay.setAttribute("role", "dialog");
    overlay.setAttribute("aria-modal", "true");
    overlay.setAttribute("aria-label", caption || alt || "그림 크게 보기");
    var box = el("div", "sci-zoom-box");
    var img = el("img", "sci-zoom-img");
    img.src = src;
    img.alt = alt || "";
    box.appendChild(img);
    if (caption) box.appendChild(el("p", "sci-zoom-caption", caption));
    var close = el("button", "btn btn-primary sci-zoom-close", "닫기");
    close.id = "btn-zoom-close";
    close.addEventListener("click", closeZoom);
    box.appendChild(close);
    overlay.appendChild(box);
    // 바깥(어두운 곳)을 누르면 닫는다
    overlay.addEventListener("click", function (e) {
      if (e.target === overlay) closeZoom();
    });
    document.body.appendChild(overlay);
    zoomKey = function (e) {
      if (e.key !== "Escape") return;
      e.preventDefault();
      closeZoom();
    };
    document.addEventListener("keydown", zoomKey);
    close.focus();
  }

  function closeZoom() {
    if (zoomKey) {
      document.removeEventListener("keydown", zoomKey);
      zoomKey = null;
    }
    var old = document.getElementById("sci-zoom");
    if (old) old.parentNode.removeChild(old);
  }

  // 누르면 크게 보는 그림 (figure·photo 공통). 흰 바탕 상자 위에 그린다 (검정 화면에서도 SVG 글자가 보이게, S5 2장)
  function zoomableImage(src, alt, caption) {
    var btn = el("button", "sci-figure-btn");
    btn.type = "button";
    btn.setAttribute("aria-label", (caption || alt || "그림") + " 크게 보기");
    var img = el("img", "sci-figure-img");
    img.src = src;
    img.alt = alt || "";
    btn.appendChild(img);
    btn.addEventListener("click", function () { openZoom(src, alt, caption); });
    return btn;
  }

  // 그림 아래 설명 + "그림을 누르면 크게 볼 수 있어요" (그림 위에 글씨를 얹지 않는다)
  function figureCaption(caption) {
    var cap = el("figcaption", "sci-figure-caption");
    if (caption) appendMarked(cap, caption);
    cap.appendChild(el("span", "sci-zoom-hint", (caption ? " · " : "") + "그림을 누르면 크게 볼 수 있어요"));
    return cap;
  }

  // ===== 블록 9종류 (S3 2장) =====

  function keyBlock(b) {
    var p = el("div", "sci-block sci-key" + (b.star ? " star" : ""));
    if (b.star) p.appendChild(el("span", "sci-key-star", "⭐"));
    p.appendChild(marked("p", "sci-key-text", b.text));
    return p;
  }

  function formulaBlock(b) {
    var box = el("div", "sci-block sci-formula");
    box.appendChild(marked("p", "sci-formula-text", b.text));
    if (b.unit) box.appendChild(el("p", "sci-formula-unit", "단위: " + b.unit));
    return box;
  }

  function tableBlock(b) {
    var wrap = el("div", "sci-block sci-table-wrap");
    var table = el("table", "sci-table");
    if (Array.isArray(b.head) && b.head.length) {
      var thead = el("thead");
      var tr = el("tr");
      b.head.forEach(function (h) { tr.appendChild(marked("th", "", h)); });
      thead.appendChild(tr);
      table.appendChild(thead);
    }
    var tbody = el("tbody");
    (b.rows || []).forEach(function (row) {
      var tr = el("tr");
      (row || []).forEach(function (cell) { tr.appendChild(marked("td", "", cell)); });
      tbody.appendChild(tr);
    });
    table.appendChild(tbody);
    wrap.appendChild(table);
    return wrap;
  }

  function figureBlock(b) {
    var fig = el("figure", "sci-block sci-figure");
    fig.appendChild(zoomableImage(b.src, b.alt, b.caption));
    fig.appendChild(figureCaption(b.caption));
    return fig;
  }

  // 사진: 설명 아래 "사진: 작성자, 라이선스, 위키미디어 공용" 한 줄. 누르면 원본 쪽을 새 창으로 (S5 3장)
  function photoBlock(b) {
    var fig = el("figure", "sci-block sci-figure sci-photo");
    fig.appendChild(zoomableImage(b.src, b.alt, b.caption));
    fig.appendChild(figureCaption(b.caption));
    var credit = el("a", "sci-photo-credit", Science.photoCredit(b));
    credit.href = b.sourceUrl;
    credit.target = "_blank";
    credit.rel = "noopener noreferrer";
    fig.appendChild(credit);
    return fig;
  }

  function tipBlock(b) {
    var box = el("div", "sci-block sci-tip");
    box.appendChild(el("span", "sci-tag sci-tip-tag", Science.tipLabel(b.kind)));
    if (b.title) box.appendChild(marked("p", "sci-tip-title", b.title));
    box.appendChild(marked("p", "sci-tip-text", b.text));
    return box;
  }

  function mistakeBlock(b) {
    var box = el("div", "sci-block sci-mistake");
    box.appendChild(el("span", "sci-tag sci-mistake-tag", "자주 하는 실수"));
    var wrong = el("p", "sci-mistake-line wrong");
    wrong.appendChild(el("span", "sci-mistake-mark", "❌"));
    appendMarked(wrong, b.wrong);
    var right = el("p", "sci-mistake-line right");
    right.appendChild(el("span", "sci-mistake-mark", "⭕"));
    appendMarked(right, b.right);
    box.appendChild(wrong);
    box.appendChild(right);
    if (b.why) box.appendChild(marked("p", "sci-mistake-why", b.why));
    return box;
  }

  function examBlock(b) {
    var box = el("div", "sci-block sci-exam");
    box.appendChild(el("span", "sci-tag sci-exam-tag", "📝 시험에 이렇게 나와요"));
    box.appendChild(marked("p", "sci-exam-text", b.text));
    return box;
  }

  // 더 알아보기: 처음엔 접혀 있고 누르면 펼친다
  function moreBlock(b) {
    var box = el("details", "sci-block sci-more");
    box.appendChild(el("summary", "sci-more-title", b.title || "더 알아보기"));
    box.appendChild(marked("p", "sci-more-text", b.text));
    return box;
  }

  var BLOCKS = {
    key: keyBlock, formula: formulaBlock, table: tableBlock, figure: figureBlock, photo: photoBlock,
    tip: tipBlock, mistake: mistakeBlock, exam: examBlock, more: moreBlock
  };

  // 모르는 종류는 건너뛴다 (나중에 블록 종류가 늘어도 화면이 깨지지 않게)
  function blockNode(b) {
    var make = BLOCKS[b.type];
    var node = make ? make(b) : null;
    if (node) node.setAttribute("data-block", b.type);
    return node;
  }

  // ===== 화면 =====

  // 글자 크기 (2026-12-23 부모님 결정): 보통 25px · 크게 28px · 아주 크게 31px (휴대폰은 21·23·25px, CSS가 정한다)
  var FONT_SIZES = [
    { key: "normal", label: "보통" },
    { key: "large", label: "크게" },
    { key: "xlarge", label: "아주 크게" }
  ];

  // 저장된 글자 크기. 없거나 모르는 값이면 "normal"
  // 예: { settings: { sciFontSize: "large" } } → "large", { settings: {} } → "normal", "huge" → "normal"
  function fontSizeOf(data) {
    var v = data && data.settings ? data.settings.sciFontSize : null;
    for (var i = 0; i < FONT_SIZES.length; i++) if (FONT_SIZES[i].key === v) return v;
    return "normal";
  }

  function render(container, params) {
    params = params || {};
    var screen = el("div", "screen science-cards-screen");
    var topBar = el("div", "top-bar");
    var found = typeof Science !== "undefined" ? Science.findLesson(params.lessonId) : null;
    var list = found && Science.isOpen(found.lesson) ? Science.cards(found.lesson.id) : [];

    var back = params.back && params.back.screen ? params.back : null;
    if (back) {
      topBar.appendChild(backButton("btn-science-back", back.label || "돌아가기", function () {
        App.go(back.screen, back.params);
      }));
    } else if (found) {
      topBar.appendChild(backButton("btn-science-lesson", "레슨으로", function () {
        App.go("scienceLesson", { lessonId: found.lesson.id });
      }));
    } else {
      topBar.appendChild(backButton("btn-science-home", "과학 다락방", function () { App.go("scienceHome"); }));
    }
    screen.appendChild(topBar);

    if (!found || !list.length) {
      screen.appendChild(el("p", "notice", found ? "이 레슨은 아직 개념카드가 없어요" : "과학 레슨을 찾을 수 없어요"));
      container.appendChild(screen);
      return;
    }

    var heading = el("h1", "select-title sci-cards-lesson", Science.lessonMark(found.chapter, found.lesson) + " " + found.lesson.title);
    heading.id = "science-cards-title";
    topBar.appendChild(heading);

    var index = Science.cardIndex(found.lesson.id, params.card);

    // 다른 카드의 그림도 미리 불러 둔다 (넘길 때 그림 칸이 늦게 커지지 않게)
    list.forEach(function (c) {
      Science.visibleBlocks(c).forEach(function (b) {
        if ((b.type === "figure" || b.type === "photo") && b.src) new Image().src = b.src;
      });
    });

    var fontSize = fontSizeOf(App.data);
    var card = el("section", "sci-card fs-" + fontSize);
    card.id = "sci-card";
    var head = el("div", "sci-card-head");
    var pos = el("p", "sci-card-pos");
    pos.id = "sci-card-pos";
    var titleRow = el("div", "sci-card-title-row");
    var title = el("h2", "sci-card-title");
    title.id = "sci-card-title";
    var stars = el("span", "sci-card-stars");
    stars.id = "sci-card-stars";
    var ribbon = el("span", "sci-card-ribbon", "시험 단골");
    ribbon.id = "sci-card-ribbon";
    titleRow.appendChild(title);
    titleRow.appendChild(stars);
    titleRow.appendChild(ribbon);

    // 글자 크기 고르기: 글자 [보통] [크게] [아주 크게]. 누르면 바로 바뀌고 저장한다 (저장하지 못해도 이번에는 바뀐 채로 본다)
    var sizeBox = el("div", "sci-font-size");
    sizeBox.id = "sci-font-size";
    sizeBox.setAttribute("role", "group");
    sizeBox.setAttribute("aria-label", "글자 크기");
    sizeBox.appendChild(el("span", "sci-font-size-label", "글자"));
    var sizeButtons = [];
    FONT_SIZES.forEach(function (f) {
      var b = el("button", "btn sci-font-btn", f.label);
      b.type = "button";
      b.id = "btn-sci-fs-" + f.key;
      b.addEventListener("click", function () { setFontSize(f.key); });
      sizeButtons.push({ key: f.key, btn: b });
      sizeBox.appendChild(b);
    });
    titleRow.appendChild(sizeBox);

    function paintFontButtons() {
      sizeButtons.forEach(function (x) {
        var on = x.key === fontSize;
        x.btn.className = "btn sci-font-btn" + (on ? " on" : "");
        x.btn.setAttribute("aria-pressed", on ? "true" : "false");
      });
    }

    function setFontSize(key) {
      if (key === fontSize) return;
      fontSize = key;
      card.className = "sci-card fs-" + key;
      paintFontButtons();
      try {
        App.changeAndSave(function () {
          if (!App.data.settings) App.data.settings = {};
          App.data.settings.sciFontSize = key;
        });
      } catch (e) { /* 저장하지 못해도 화면은 바뀐 채로 둔다 */ }
    }
    paintFontButtons();
    head.appendChild(pos);
    head.appendChild(titleRow);
    var body = el("div", "sci-card-body");
    body.id = "sci-card-body";
    card.appendChild(head);
    card.appendChild(body);
    screen.appendChild(card);

    // 아래: [◀ 이전] ● ○ ○ ○ [다음 ▶]
    var nav = el("div", "sci-card-nav");
    var prev = el("button", "btn sci-nav-btn", "◀ 이전");
    prev.id = "btn-card-prev";
    var dots = el("div", "sci-card-dots");
    dots.id = "sci-card-dots";
    var next = el("button", "btn btn-primary sci-nav-btn", "다음 ▶");
    next.id = "btn-card-next";
    list.forEach(function (c, i) {
      var dot = el("button", "sci-dot");
      dot.type = "button";
      dot.setAttribute("aria-label", (i + 1) + "번째 카드: " + Science.plainText(c.title));
      dot.addEventListener("click", function () { show(i); });
      dots.appendChild(dot);
    });
    nav.appendChild(prev);
    nav.appendChild(dots);
    nav.appendChild(next);
    screen.appendChild(nav);

    var shown = false; // 처음 보여 줄 때는 화면을 움직이지 않는다
    function show(i) {
      index = Math.max(0, Math.min(list.length - 1, i));
      var c = list[index];
      pos.textContent = "카드 " + (index + 1) + " / " + list.length;
      title.textContent = Science.plainText(c.title);
      var n = Science.cardStars(c);
      stars.textContent = n ? new Array(n + 1).join("⭐") : "";
      stars.setAttribute("aria-label", n ? "시험에 나오는 정도 별 " + n + "개" : "");
      ribbon.style.display = n >= 3 ? "" : "none";
      body.innerHTML = "";
      Science.visibleBlocks(c).forEach(function (b) {
        var node = blockNode(b);
        if (node) body.appendChild(node);
      });
      body.scrollTop = 0;
      // 카드가 길어 화면을 내려 봤으면, 다음 카드는 카드 머리부터 보이게 올린다
      if (shown && window.scrollTo) {
        var top = card.getBoundingClientRect().top + (window.pageYOffset || 0) - 16;
        if ((window.pageYOffset || 0) > top) window.scrollTo(0, Math.max(0, top));
      }
      shown = true;
      Array.prototype.forEach.call(dots.children, function (d, k) {
        d.className = "sci-dot" + (k === index ? " active" : "");
        if (k === index) d.setAttribute("aria-current", "true");
        else d.removeAttribute("aria-current");
      });
      prev.disabled = index === 0;
      var last = index === list.length - 1;
      next.textContent = last ? lastLabel : "다음 ▶";
      next.className = "btn btn-primary sci-nav-btn" + (last ? " sci-done" : "");
      if (last) markSeen();
    }

    // 마지막 카드 버튼: 결과에서 왔으면 그 화면으로, 낼 문제가 있으면 [시험 시작], 없으면 [다 봤어요]
    var hasTest = ScienceQuiz.testSize(found.lesson.id) > 0;
    var lastLabel = back ? (back.label || "돌아가기") : hasTest ? "시험 시작" : "다 봤어요";
    var seenSaved = false;

    // 끝까지 봤다(cardsSeen)를 한 번 저장한다. 저장하지 못해도 카드는 그대로 본다
    function markSeen() {
      if (seenSaved || !App.data) return;
      seenSaved = true;
      var studentId = App.data.currentStudentId;
      if (ScienceQuiz.cardsSeen(App.data, studentId, found.lesson.id)) return;
      App.changeAndSave(function () {
        ScienceQuiz.markCardsSeen(App.data, studentId, found.lesson.id, new Date().toISOString());
      });
    }

    prev.addEventListener("click", function () { show(index - 1); });
    next.addEventListener("click", function () {
      if (index < list.length - 1) show(index + 1);
      else if (back) App.go(back.screen, back.params);
      else if (hasTest) App.go("scienceTest", { lessonId: found.lesson.id });
      else App.go("scienceLesson", { lessonId: found.lesson.id });
    });

    // 좌우로 밀어서 넘기기 (휴대폰·태블릿). 세로로 더 많이 움직였으면 글 넘기기로 보고 무시한다
    var startX = null;
    var startY = null;
    card.addEventListener("touchstart", function (e) {
      if (e.touches.length !== 1) { startX = null; return; }
      startX = e.touches[0].clientX;
      startY = e.touches[0].clientY;
    }, { passive: true });
    card.addEventListener("touchend", function (e) {
      if (startX === null || !e.changedTouches.length) return;
      var dx = e.changedTouches[0].clientX - startX;
      var dy = e.changedTouches[0].clientY - startY;
      startX = null;
      if (Math.abs(dx) < SWIPE_MIN || Math.abs(dx) < Math.abs(dy) * 1.5) return;
      show(dx < 0 ? index + 1 : index - 1);
    });

    // 키보드: ←/→로 넘기기, Esc로 크게 보기 닫기. 화면을 떠나면 저절로 뗀다
    function onKey(e) {
      if (!document.body.contains(screen)) {
        document.removeEventListener("keydown", onKey);
        closeZoom();
        return;
      }
      if (e.key === "Escape") { closeZoom(); return; }
      if (document.getElementById("sci-zoom")) return;
      var tag = e.target && e.target.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA") return;
      if (e.key === "ArrowRight") { e.preventDefault(); show(index + 1); }
      else if (e.key === "ArrowLeft") { e.preventDefault(); show(index - 1); }
    }
    document.addEventListener("keydown", onKey);

    show(index);
    container.appendChild(screen);
  }

  // 시험·결과 화면도 같은 그림 크게 보기와 굵게·형광펜을 쓴다
  return { render: render, closeZoom: closeZoom, zoomableImage: zoomableImage, appendMarked: appendMarked, fontSizeOf: fontSizeOf };
})();
