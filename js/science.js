// science.js — 과학 칸 목차 로직 (SC2, docs/science/S2_UNITS.md)
// 묶음 파일(js/science-data.js)의 window.SCIENCE_BANK = { index, lessons } 를 읽어 대단원 → 중단원 → 레슨 목차를 만든다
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
    unitRoman: unitRoman,
    unitLabel: unitLabel,
    chapterTitle: chapterTitle,
    chapterNumber: chapterNumber,
    chapterLabel: chapterLabel,
    chapterPages: chapterPages,
    lessonMark: lessonMark,
    lessonData: lessonData,
    isOpen: isOpen,
    lessonNote: lessonNote,
    unitCounts: unitCounts,
    counts: counts,
    matched: matched
  };
})();
