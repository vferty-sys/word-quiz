// science.js — 과학 칸 목차·개념카드 로직 (SC2 목차 docs/science/S2_UNITS.md, SC3 개념카드 S3_CONCEPT_CARDS.md)
// 묶음 파일(js/science-data.js)의 window.SCIENCE_BANK = { index, lessons, final } 을 읽어 대단원 → 중단원 → 레슨 목차를 만든다
// 화면 코드(screens/science-unit.js, science-lesson.js, home.js 과학 칸)는 여기 함수만 쓴다
// 과학 자료(science/) 내용은 고치지 않는다. 순서·이름은 index.json 값만 따른다 (S2 3장)
//   대단원 순서: textbookOrder가 있으면 그것, 없으면 order (같으면 order → id)
//   중단원 이름: textbookTitle이 있으면 그것, 없으면 title. textbookPages가 있으면 "교과서 120~141쪽"
//   번호(Ⅰ·1.·①)는 보여 주는 순서대로 붙인다 (교과서 순서로 바꾸면 번호도 따라 바뀐다)
// 레슨은 목차의 status가 "ready"이고 묶음 파일에 들어 있을 때만 열린다. 나머지는 "준비 중"

var Science = (function () {
  var ROMAN = ["Ⅰ", "Ⅱ", "Ⅲ", "Ⅳ", "Ⅴ", "Ⅵ", "Ⅶ", "Ⅷ", "Ⅸ", "Ⅹ", "Ⅺ", "Ⅻ"];
  var CIRCLED = ["①", "②", "③", "④", "⑤", "⑥", "⑦", "⑧", "⑨", "⑩"];

  function bank() {
    var b = typeof window !== "undefined" ? window.SCIENCE_BANK : null;
    return b && b.index && Array.isArray(b.index.units) ? b : null;
  }

  // 과학 자료가 있는지. 예: science-data.js를 읽었으면 true
  function hasBank() {
    return bank() !== null;
  }

  function index() {
    var b = bank();
    return b ? b.index : null;
  }

  // 과학 자료의 학년 id (Books.GRADES). 예: index.grade "중2" → "m2", 모르면 null
  function grade() {
    var idx = index();
    if (!idx || typeof Books === "undefined") return null;
    for (var i = 0; i < Books.GRADES.length; i++) {
      if (Books.GRADES[i].label === idx.grade || Books.GRADES[i].id === idx.grade) return Books.GRADES[i].id;
    }
    return null;
  }

  // 책 이름. 예: "과학2"
  function bookName() {
    var idx = index();
    return idx && idx.book ? String(idx.book) : "과학";
  }

  function num(x) {
    return typeof x === "number" && isFinite(x) ? x : null;
  }

  // 보여 주는 순서로 정렬한 새 배열 (원본은 그대로). key(x)가 null이면 order를 쓴다
  // 예: [{id:"a",order:1,textbookOrder:3},{id:"b",order:2}] → b(2), a(3)
  function sortBy(list, key) {
    return (list || []).slice().sort(function (a, b) {
      var ka = key(a), kb = key(b);
      if (ka !== kb) return ka - kb;
      var oa = num(a.order) || 0, ob = num(b.order) || 0;
      if (oa !== ob) return oa - ob;
      return String(a.id) < String(b.id) ? -1 : String(a.id) > String(b.id) ? 1 : 0;
    });
  }

  function unitKey(u) {
    var t = num(u.textbookOrder);
    return t !== null ? t : (num(u.order) || 0);
  }

  function orderKey(x) {
    return num(x.order) || 0;
  }

  // 대단원 목록 (교과서 순서가 있으면 그 순서)
  function units() {
    var idx = index();
    return idx ? sortBy(idx.units, unitKey) : [];
  }

  function chapters(u) {
    return u ? sortBy(u.chapters, orderKey) : [];
  }

  function lessons(c) {
    return c ? sortBy(c.lessons, orderKey) : [];
  }

  function unit(id) {
    var list = units();
    for (var i = 0; i < list.length; i++) if (list[i].id === id) return list[i];
    return null;
  }

  // 레슨 id로 { unit, chapter, lesson }. 없으면 null
  function findLesson(id) {
    var us = units();
    for (var i = 0; i < us.length; i++) {
      var cs = chapters(us[i]);
      for (var j = 0; j < cs.length; j++) {
        var ls = lessons(cs[j]);
        for (var k = 0; k < ls.length; k++) {
          if (ls[k].id === id) return { unit: us[i], chapter: cs[j], lesson: ls[k] };
        }
      }
    }
    return null;
  }

  // 대단원 로마 숫자 (보여 주는 순서). 예: 첫 대단원 → "Ⅰ"
  function unitRoman(u) {
    var list = units();
    for (var i = 0; i < list.length; i++) {
      if (list[i].id === u.id) return ROMAN[i] || String(i + 1);
    }
    return "";
  }

  // 예: "Ⅰ. 물질의 특성"
  function unitLabel(u) {
    return unitRoman(u) + ". " + u.title;
  }

  // 중단원 이름: 교과서 이름(textbookTitle)이 있으면 그것. 예: "물질의 특성"
  function chapterTitle(c) {
    return c.textbookTitle ? String(c.textbookTitle) : c.title;
  }

  // 중단원 번호 (그 대단원 안에서 보여 주는 순서). 예: 둘째 중단원 → 2
  function chapterNumber(u, c) {
    var list = chapters(u);
    for (var i = 0; i < list.length; i++) if (list[i].id === c.id) return i + 1;
    return 0;
  }

  // 예: "1. 물질의 특성"
  function chapterLabel(u, c) {
    return chapterNumber(u, c) + ". " + chapterTitle(c);
  }

  // 교과서 쪽수 줄. 예: textbookPages "120~141" → "교과서 120~141쪽", 없으면 ""
  function chapterPages(c) {
    var p = c && c.textbookPages !== null && c.textbookPages !== undefined ? String(c.textbookPages).trim() : "";
    if (!p) return "";
    return "교과서 " + p + (/쪽$/.test(p) ? "" : "쪽");
  }

  // 레슨 동그라미 번호 (그 중단원 안에서 보여 주는 순서). 예: 첫 레슨 → "①"
  function lessonMark(c, l) {
    var list = lessons(c);
    for (var i = 0; i < list.length; i++) {
      if (list[i].id === l.id) return CIRCLED[i] || String(i + 1);
    }
    return "";
  }

  // 레슨을 짧게 부르는 이름 (기록·오답노트·설정, SC5). 예: 견본 → "Ⅰ-1 ① 순물질과 혼합물, 녹는점과 끓는점"
  //   목차에 없는 id → "과학 레슨 (id)"
  function lessonLabel(id) {
    var f = findLesson(id);
    if (!f) return "과학 레슨 (" + id + ")";
    return unitRoman(f.unit) + "-" + chapterNumber(f.unit, f.chapter) + " " + lessonMark(f.chapter, f.lesson) + " " + f.lesson.title;
  }

  // 중단원 id로 { unit, chapter } (SC6). 없으면 null
  function findChapter(id) {
    var us = units();
    for (var i = 0; i < us.length; i++) {
      var cs = chapters(us[i]);
      for (var j = 0; j < cs.length; j++) if (cs[j].id === id) return { unit: us[i], chapter: cs[j] };
    }
    return null;
  }

  // 중단원을 짧게 부르는 이름 (중단원 시험 결과·기록, SC6). 예: "s2-1-1" → "Ⅰ-1 물질의 특성", 목차에 없는 id → "과학 중단원 (id)"
  function chapterShortLabel(id) {
    var f = findChapter(id);
    if (!f) return "과학 중단원 (" + id + ")";
    return unitRoman(f.unit) + "-" + chapterNumber(f.unit, f.chapter) + " " + chapterTitle(f.chapter);
  }

  // 중단원 번호만 (종합 시험 이름, SC7). 예: "s2-1-1" → "Ⅰ-1", 목차에 없는 id → "?"
  function chapterCode(id) {
    var f = findChapter(id);
    return f ? unitRoman(f.unit) + "-" + chapterNumber(f.unit, f.chapter) : "?";
  }

  // 중단원 모두 (목차 순서, SC7). 예: → [{ unit: Ⅰ, chapter: "s2-1-1" }, { unit: Ⅰ, chapter: "s2-1-2" }, …] (19개)
  function allChapters() {
    var out = [];
    units().forEach(function (u) {
      chapters(u).forEach(function (c) { out.push({ unit: u, chapter: c }); });
    });
    return out;
  }

  // 묶음 파일 안의 중단원 종합 시험 문제은행 (SC7, science/final/{중단원 id}.json). 없으면 null
  function finalData(chapterId) {
    var b = bank();
    return b && b.final && Object.prototype.hasOwnProperty.call(b.final, chapterId) ? b.final[chapterId] : null;
  }

  // 열린 레슨 모두 (목차 순서). 예: 지금 → [견본 레슨 1개]
  function openLessons() {
    var out = [];
    units().forEach(function (u) {
      chapters(u).forEach(function (c) {
        lessons(c).forEach(function (l) { if (isOpen(l)) out.push(l); });
      });
    });
    return out;
  }

  // 묶음 파일 안의 레슨 자료 (카드·문제). 없으면 null
  function lessonData(id) {
    var b = bank();
    return b && b.lessons && Object.prototype.hasOwnProperty.call(b.lessons, id) ? b.lessons[id] : null;
  }

  // 열 수 있는 레슨인지: 목차 status가 "ready"이고 묶음 파일에 있다
  // 예: 견본 s2-1-1-l1 → true, 밀도(planned) → false
  function isOpen(l) {
    return !!l && l.status === "ready" && lessonData(l.id) !== null;
  }

  // 레슨 한 줄 설명. 예: 열린 견본 → "개념카드 4장 · 시험 5문제", 준비 중 → "준비 중"
  function lessonNote(l) {
    if (!isOpen(l)) return "준비 중";
    var d = lessonData(l.id);
    var plan = index().testPlan && index().testPlan.lesson ? index().testPlan.lesson : {};
    var total = 0;
    Object.keys(plan).forEach(function (k) { total += num(plan[k]) || 0; });
    var cards = Array.isArray(d.cards) ? d.cards.length : 0;
    return "개념카드 " + cards + "장" + (total > 0 ? " · 시험 " + total + "문제" : "");
  }

  // 대단원 하나의 수. 예: Ⅰ단원 → { chapters: 2, lessons: 6, open: 1 }
  function unitCounts(u) {
    var out = { chapters: 0, lessons: 0, open: 0 };
    chapters(u).forEach(function (c) {
      out.chapters++;
      lessons(c).forEach(function (l) {
        out.lessons++;
        if (isOpen(l)) out.open++;
      });
    });
    return out;
  }

  // 과학 전체 수. 예: { units: 8, chapters: 19, lessons: 51, open: 1 }
  function counts() {
    var out = { units: 0, chapters: 0, lessons: 0, open: 0 };
    units().forEach(function (u) {
      var c = unitCounts(u);
      out.units++;
      out.chapters += c.chapters;
      out.lessons += c.lessons;
      out.open += c.open;
    });
    return out;
  }

  // ===== 개념카드 (SC3, docs/science/S3) =====

  // 글 안의 표시를 조각으로 나눈다: **굵게** → bold, ==형광펜== → mark, 나머지는 글자 그대로 (S3 3장)
  // 안쪽에 다른 표시가 있으면 children으로 다시 나눈다. 다른 마크다운·HTML은 바꾸지 않는다 (화면은 글자로만 넣는다)
  // 예: "**순물질**: ==한 가지 물질로만== 이루어진 물질"
  //   → [{type:"bold", children:[{type:"text", text:"순물질"}]}, {type:"text", text:": "},
  //      {type:"mark", children:[{type:"text", text:"한 가지 물질로만"}]}, {type:"text", text:" 이루어진 물질"}]
  // 예: "녹는점 = 어는점" → [{type:"text", text:"녹는점 = 어는점"}] (= 하나는 그대로)
  function parseMarks(text) {
    var s = text === null || text === undefined ? "" : String(text);
    var out = [];
    var re = /\*\*(.+?)\*\*|==(.+?)==/g;
    var last = 0;
    var m;
    while ((m = re.exec(s)) !== null) {
      if (m.index > last) out.push({ type: "text", text: s.slice(last, m.index) });
      if (m[1] !== undefined) out.push({ type: "bold", children: parseMarks(m[1]) });
      else out.push({ type: "mark", children: parseMarks(m[2]) });
      last = re.lastIndex;
    }
    if (last < s.length) out.push({ type: "text", text: s.slice(last) });
    return out;
  }

  // 표시를 뺀 글. 예: "**끓**는점" → "끓는점"
  function plainText(text) {
    return parseMarks(text).map(function seg(x) {
      return x.type === "text" ? x.text : x.children.map(seg).join("");
    }).join("");
  }

  // 사진 블록을 보여 줄지 (S3 2장·S5 3장): status가 "ok"이고 src·author·license·sourceUrl이 다 있어야 한다
  // 예: 견본 c4 압력솥 자리(status "todo") → false
  function photoVisible(b) {
    if (!b || b.type !== "photo" || b.status !== "ok") return false;
    return ["src", "author", "license", "sourceUrl"].every(function (k) {
      return typeof b[k] === "string" && b[k].trim() !== "";
    });
  }

  // 카드에서 보여 줄 블록 (숨기는 사진 빼고, 순서 그대로)
  function visibleBlocks(card) {
    return (card && Array.isArray(card.blocks) ? card.blocks : []).filter(function (b) {
      return b && (b.type !== "photo" || photoVisible(b));
    });
  }

  // 사진 아래 출처 한 줄 (S5 3장). 예: "사진: 홍길동, CC BY-SA 4.0, 위키미디어 공용"
  function photoCredit(b) {
    return "사진: " + b.author + ", " + b.license + ", 위키미디어 공용";
  }

  // 레슨의 카드 목록
  function cards(lessonId) {
    var d = lessonData(lessonId);
    return d && Array.isArray(d.cards) ? d.cards : [];
  }

  // 처음 보여 줄 카드 번호(0부터). card는 카드 id("s2-1-1-l1-c3") 또는 번호(0부터). 모르면 0
  // 예: cardIndex("s2-1-1-l1", "s2-1-1-l1-c3") → 2, cardIndex("s2-1-1-l1", 9) → 0
  function cardIndex(lessonId, card) {
    var list = cards(lessonId);
    if (typeof card === "number" && card >= 0 && card < list.length && Math.floor(card) === card) return card;
    for (var i = 0; i < list.length; i++) if (list[i].id === card) return i;
    return 0;
  }

  // 카드 ⭐ 수 (0~3). 3이면 "시험 단골" 띠
  function cardStars(card) {
    var n = num(card && card.star);
    return n === null ? 0 : Math.max(0, Math.min(3, Math.floor(n)));
  }

  // 꿀팁 꼬리표. 예: "암기" → "💡 암기 팁", 모르는 kind → "💡 꿀팁"
  function tipLabel(kind) {
    return ["암기", "이해", "구분"].indexOf(kind) >= 0 ? "💡 " + kind + " 팁" : "💡 꿀팁";
  }

  // 교과서 차례와 다 맞췄는지 (index.json textbook.matched). false면 목차 위에 안내를 보인다
  function matched() {
    var idx = index();
    return !!(idx && idx.textbook && idx.textbook.matched === true);
  }

  return {
    ROMAN: ROMAN,
    CIRCLED: CIRCLED,
    MATCHING_NOTE: "교과서 차례와 맞추는 중이에요. 단원 이름과 순서가 조금 바뀔 수 있어요",
    hasBank: hasBank,
    grade: grade,
    bookName: bookName,
    units: units,
    chapters: chapters,
    lessons: lessons,
    unit: unit,
    findLesson: findLesson,
    findChapter: findChapter,
    chapterShortLabel: chapterShortLabel,
    chapterCode: chapterCode,
    allChapters: allChapters,
    finalData: finalData,
    unitRoman: unitRoman,
    unitLabel: unitLabel,
    chapterTitle: chapterTitle,
    chapterNumber: chapterNumber,
    chapterLabel: chapterLabel,
    chapterPages: chapterPages,
    lessonMark: lessonMark,
    lessonLabel: lessonLabel,
    openLessons: openLessons,
    lessonData: lessonData,
    isOpen: isOpen,
    lessonNote: lessonNote,
    unitCounts: unitCounts,
    counts: counts,
    matched: matched,
    parseMarks: parseMarks,
    plainText: plainText,
    photoVisible: photoVisible,
    visibleBlocks: visibleBlocks,
    photoCredit: photoCredit,
    cards: cards,
    cardIndex: cardIndex,
    cardStars: cardStars,
    tipLabel: tipLabel
  };
})();
