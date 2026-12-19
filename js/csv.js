// csv.js — CSV 파일로 단어장 한 번에 넣기·내보내기 (U3, docs/07_GRADE_BOOKS.md 5장)
// 파일 모양: 첫 줄은 머리글 "학년,과,영어,뜻" (칸 순서가 달라도 이름으로 찾는다), 그다음 줄마다 단어 하나
//   학년: 중1~고3 또는 m1~h3 / 과: 1~40 / 뜻: 단어장 입력칸과 같은 표기 (쉼표로 여러 뜻) → parser.js 규칙을 그대로 쓴다
// 글자: 먼저 UTF-8로 읽고(BOM 있어도 됨), UTF-8이 아니면 한국어 엑셀 CSV(CP949)로 다시 읽는다
// 흐름: decode(파일 바이트) → plan(자료, 글)로 미리보기 → apply(자료, 계획, 고른 것)로 넣기
// 내보내기: exportText(자료, 학년) → 같은 모양의 CSV 글 (엑셀에서 한글이 깨지지 않게 UTF-8 BOM을 붙인다)
// 이 파일은 자료만 다룬다. 화면은 screens/csv-import.js(S14)와 홈(내보내기 버튼)

var Csv = (function () {
  // 머리글 칸 이름 (07 문서 5장)
  var COLUMNS = [
    { key: "grade", name: "학년" },
    { key: "lesson", name: "과" },
    { key: "en", name: "영어" },
    { key: "meaning", name: "뜻" }
  ];
  var MSG = {
    badGrade: "학년은 중1~고3(또는 m1~h3)으로 적어 주세요",
    badLesson: "과는 1~40 사이 숫자로 적어 주세요",
    // 예: ["영어", "뜻"] → "영어·뜻 칸이 비었어요"
    emptyCells: function (names) { return names.join("·") + " 칸이 비었어요"; }
  };

  // ---------- 글자 읽기 ----------

  // 파일 바이트를 글로 바꾼다. 먼저 UTF-8로 읽고, UTF-8이 아니면(한글이 깨지면) 한국어 엑셀 CSV(CP949)로 읽는다
  // 결과: { text, encoding: "utf-8" | "euc-kr" | null(읽지 못함), broken: 바꿀 수 없는 글자(�)가 있는지 }
  // 예: EF BB BF + "학년" UTF-8 바이트 → { text: "학년", encoding: "utf-8", broken: false } (BOM은 뺀다)
  //     C7 D0 B3 E2 (CP949로 "학년")    → { text: "학년", encoding: "euc-kr", broken: false }
  function decode(bytes) {
    var view = bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes);
    var text = null;
    var encoding = null;
    try {
      text = new TextDecoder("utf-8", { fatal: true }).decode(view);
      encoding = "utf-8";
    } catch (notUtf8) {
      try {
        text = new TextDecoder("euc-kr").decode(view);
        encoding = "euc-kr";
      } catch (noDecoder) {
        return { text: "", encoding: null, broken: true };
      }
    }
    text = text.replace(/^\uFEFF/, "");
    return { text: text, encoding: encoding, broken: text.indexOf("\uFFFD") >= 0 };
  }

  // ---------- CSV 나누기 ----------

  // CSV 글을 줄마다 칸 목록으로 나눈다. 따옴표("…") 안의 쉼표·줄바꿈은 칸 안의 글자, 따옴표 안의 ""는 " 하나
  // 줄 번호(no)는 엑셀 행 번호와 같다: 빈 줄도 세고, 따옴표 안에서 바뀐 줄은 한 줄로 센다
  // 예: 'a,"b, c"\r\n"x ""y"""' → [{ no: 1, cells: ["a", "b, c"] }, { no: 2, cells: ['x "y"'] }]
  //     "a\n\nb\n"               → [{ no: 1, cells: ["a"] }, { no: 2, cells: [""] }, { no: 3, cells: ["b"] }]
  function splitRecords(text) {
    var s = String(text).replace(/^\uFEFF/, "");
    var records = [];
    var cells = [];
    var cell = "";
    var quoted = false;
    var started = false; // 이 줄에 무언가 있었는지 (마지막 줄 끝에 줄바꿈이 없을 때)
    function endCell() {
      cells.push(cell);
      cell = "";
    }
    function endRecord() {
      endCell();
      records.push({ no: records.length + 1, cells: cells });
      cells = [];
      started = false;
    }
    for (var i = 0; i < s.length; i++) {
      var ch = s[i];
      started = true;
      if (quoted) {
        if (ch !== '"') cell += ch;
        else if (s[i + 1] === '"') { cell += '"'; i++; }
        else quoted = false;
      } else if (ch === '"' && /^\s*$/.test(cell)) {
        cell = ""; // 칸 첫머리의 따옴표 (앞의 빈칸은 버린다)
        quoted = true;
      } else if (ch === ",") {
        endCell();
      } else if (ch === "\r" || ch === "\n") {
        if (ch === "\r" && s[i + 1] === "\n") i++;
        endRecord();
      } else {
        cell += ch;
      }
    }
    if (started) endRecord();
    return records;
  }

  // 칸이 모두 비었는지. 예: { cells: ["", " "] } → true
  function isBlank(record) {
    return record.cells.every(function (c) { return c.trim() === ""; });
  }

  // 머리글 칸 비교용: 빈칸을 모두 뺀다. 예: " 학 년 " → "학년"
  function headerKey(cell) {
    return String(cell).replace(/\s+/g, "");
  }

  // 머리글 줄에서 칸 자리를 찾는다. 같은 이름이 여럿이면 처음 칸
  // 예: ["영어", "뜻", "학년", "과", "메모"] → { index: { en: 0, meaning: 1, grade: 2, lesson: 3 }, missing: [] }
  //     ["학년", "과", "단어"]               → { index: { grade: 0, lesson: 1 }, missing: ["영어", "뜻"] }
  function findColumns(cells) {
    var index = {};
    var missing = [];
    COLUMNS.forEach(function (col) {
      for (var i = 0; i < cells.length; i++) {
        if (headerKey(cells[i]) === col.name) {
          index[col.key] = i;
          return;
        }
      }
      missing.push(col.name);
    });
    return { index: index, missing: missing };
  }

  // 학년 칸 → 학년 id. 중1~고3, m1~h3 (대소문자·빈칸 무시). 모르면 null
  // 예: "중1" → "m1", " H2 " → "h2", "중 3" → "m3", "1학년" → null, "중4" → null
  function readGrade(cell) {
    var key = String(cell).replace(/\s+/g, "").toLowerCase();
    for (var i = 0; i < Books.GRADES.length; i++) {
      if (key === Books.GRADES[i].id || key === Books.GRADES[i].label) return Books.GRADES[i].id;
    }
    return null;
  }

  // 과 칸 → 1~40. "3", "3과", "제3과" 모두 받는다. 아니면 null
  // 예: "3" → 3, " 12과 " → 12, "03" → 3, "41" → null, "3.5" → null, "셋" → null
  function readLesson(cell) {
    var m = /^제?(\d+)과?$/.exec(String(cell).replace(/\s+/g, ""));
    if (!m) return null;
    var n = parseInt(m[1], 10);
    return Books.isLesson(n) ? n : null;
  }

  // 칸 안의 탭·줄바꿈은 빈칸 하나로 (parser.js에 "영어<탭>뜻" 한 줄로 넘기기 위해)
  // 예: "빌려주다,\n대여하다" → "빌려주다, 대여하다"
  function oneLine(cell) {
    return String(cell).replace(/[\t\r\n]+/g, " ");
  }

  // ---------- 미리보기 계획 ----------

  // 단어 목록 → 단어장 입력칸 글 ("영어 - 뜻1, 뜻2" 한 줄에 하나). [고치기]에서 다시 해석해도 같은 단어가 되게 하고,
  // " - "로는 같게 나뉘지 않는 단어(영어에 " - "가 있음 등)는 탭으로 나눈다
  // 예: [{ en: "lend", meanings: ["빌려주다", "대여하다"] }, { en: "a - b", meanings: ["가"] }]
  //     → "lend - 빌려주다, 대여하다\na - b<탭>가"
  function rawTextOf(words) {
    return words.map(function (w) {
      var meanings = w.meanings.join(", ");
      var line = w.en + " - " + meanings;
      var again = Parser.parse(line).words;
      var same = again.length === 1 && again[0].en === w.en && again[0].meanings.join("\n") === w.meanings.join("\n");
      return same ? line : w.en + "\t" + meanings;
    }).join("\n");
  }

  // 학년 순서(중1→고3) 번호. 예: "m1" → 0, "h3" → 5
  function gradeOrder(grade) {
    for (var i = 0; i < Books.GRADES.length; i++) {
      if (Books.GRADES[i].id === grade) return i;
    }
    return Books.GRADES.length;
  }

  // 한 과에 모인 줄들을 parser.js로 해석한다
  // lines: { 줄 번호: "영어<탭>뜻" }. 해석할 글의 줄 자리를 CSV 줄 번호에 맞춰서,
  // parser.js의 줄 번호(lineNo)와 "3번째 줄과 같은 단어예요" 안내가 엑셀 행 번호와 같게 한다
  // 결과: parser.js의 { rows, words }
  function parseLesson(lines) {
    var last = 0;
    Object.keys(lines).forEach(function (no) { last = Math.max(last, Number(no)); });
    var text = [];
    for (var no = 1; no <= last; no++) text.push(lines[no] || "");
    return Parser.parse(text.join("\n"));
  }

  // 미리보기 계획을 만든다 (자료는 바꾸지 않는다, 07 문서 5장 가져오기 흐름 2)
  // 결과: { problem: null | "empty"(빈 파일) | "header"(머리글 칸이 없음), missing: 없는 머리글 칸 이름,
  //         lessons: 과마다 { key: "m1-3", grade, lesson, words, rawText, rows: 들어간 줄 번호들,
  //                   status: "new"(새로 만듦) | "exists"(이미 있음) | "count"(단어 수 문제로 넣지 않음),
  //                   bookId·same(단어가 같음)·reset(덮어쓰면 시험 진행이 처음으로): 이미 있을 때,
  //                   countLevel·countMessage: rules.js 단어 수 안내 }  ← 학년 순서, 과 번호 순서
  //         problems: 넣지 않는 줄 [{ no, cells: [학년, 과, 영어, 뜻], message }] (빈 칸, 학년·과 잘못, parser.js 오류),
  //         warnings: 넣지만 확인할 줄 (parser.js 경고: 영어 칸에 한글, 같은 단어 합침 등),
  //         wordRows: 머리글과 빈 줄을 뺀 줄 수, problemLines: 넣지 않는 줄 수 (문제 줄 + 단어 수 문제인 과의 줄) }
  // 예: "학년,과,영어,뜻\n중1,1,lend,\"빌려주다, 대여하다\"\n…(중1 1과 5줄)" → lessons [{ key: "m1-1", status: "new", words 5개 }]
  //     "학년,과,영어\n…" → { problem: "header", missing: ["뜻"] }
  function plan(data, text) {
    var result = { problem: null, missing: [], lessons: [], problems: [], warnings: [], wordRows: 0, problemLines: 0 };
    var records = splitRecords(text);
    var start = 0;
    while (start < records.length && isBlank(records[start])) start++;
    if (start >= records.length) {
      result.problem = "empty";
      return result;
    }
    var cols = findColumns(records[start].cells);
    if (cols.missing.length > 0) {
      result.problem = "header";
      result.missing = cols.missing;
      return result;
    }

    var groups = {};  // "m1-3" → { grade, lesson, lines: { 줄 번호: "영어<탭>뜻" } }
    var shown = {};   // 줄 번호 → [학년, 과, 영어, 뜻] (안내 표에 보일 칸)
    for (var r = start + 1; r < records.length; r++) {
      var rec = records[r];
      var v = {};
      COLUMNS.forEach(function (col) {
        var cell = rec.cells[cols.index[col.key]];
        v[col.key] = cell === undefined ? "" : String(cell).trim();
      });
      if (!v.grade && !v.lesson && !v.en && !v.meaning) continue; // 빈 줄 (다른 칸에만 글이 있어도 건너뛴다)
      result.wordRows++;
      shown[rec.no] = [v.grade, v.lesson, v.en, v.meaning];

      var empty = COLUMNS.filter(function (col) { return v[col.key] === ""; })
        .map(function (col) { return col.name; });
      var grade = readGrade(v.grade);
      var lesson = readLesson(v.lesson);
      var message = empty.length > 0 ? MSG.emptyCells(empty) : (!grade ? MSG.badGrade : (!lesson ? MSG.badLesson : null));
      if (message) {
        result.problems.push({ no: rec.no, cells: shown[rec.no], message: message });
        continue;
      }
      var key = grade + "-" + lesson;
      if (!groups[key]) groups[key] = { grade: grade, lesson: lesson, lines: {} };
      groups[key].lines[rec.no] = oneLine(v.en) + "\t" + oneLine(v.meaning);
    }

    Object.keys(groups).forEach(function (key) {
      var g = groups[key];
      var parsed = parseLesson(g.lines);
      var rows = [];
      var warnings = [];
      parsed.rows.forEach(function (row) {
        var item = { no: row.lineNo, cells: shown[row.lineNo], message: row.message };
        if (row.status === "error") {
          result.problems.push(item);
          return;
        }
        rows.push(row.lineNo);
        if (row.status === "warning") warnings.push(item);
      });
      if (parsed.words.length === 0) return; // 줄이 모두 문제 → 과는 없다

      var check = Rules.countCheck(parsed.words.length);
      var entry = {
        key: key, grade: g.grade, lesson: g.lesson, words: parsed.words, rawText: rawTextOf(parsed.words),
        rows: rows, status: "new", bookId: null, same: false, reset: false,
        countLevel: check.level, countMessage: check.message
      };
      if (check.level === "block") {
        entry.status = "count";
        result.problemLines += rows.length;
      } else {
        result.warnings = result.warnings.concat(warnings);
        var existing = Books.lessonBooks(data, g.grade)[g.lesson];
        if (existing) {
          entry.status = "exists";
          entry.bookId = existing.id;
          entry.same = !Books.wordsChanged(existing, parsed.words);
          entry.reset = Books.needsResetConfirm(existing, parsed.words);
        }
      }
      result.lessons.push(entry);
    });

    result.lessons.sort(function (a, b) {
      return gradeOrder(a.grade) - gradeOrder(b.grade) || a.lesson - b.lesson;
    });
    var byNo = function (a, b) { return a.no - b.no; };
    result.problems.sort(byNo);
    result.warnings.sort(byNo);
    result.problemLines += result.problems.length;
    return result;
  }

  // 이미 있는 과 가운데 고를 수 있는 것: 단어가 달라서 [건너뛰기]·[덮어쓰기]를 고를 수 있다
  // (단어가 같은 과는 덮어써도 바뀌는 것이 없으니 늘 건너뛴다)
  function choosable(lesson) {
    return lesson.status === "exists" && !lesson.same;
  }

  // 계획에서 [넣기]를 누르면 할 일. choices: { "m1-3": "overwrite" } (없으면 건너뛰기, 07 문서 5장 3)
  // 예: 새 과 2개 + 단어가 다른 과 1개(덮어쓰기 고름) + 단어가 같은 과 1개 → { create: 2개, overwrite: 1개, skip: 1개 }
  function actions(thePlan, choices) {
    var out = { create: [], overwrite: [], skip: [] };
    thePlan.lessons.forEach(function (l) {
      if (l.status === "new") out.create.push(l);
      else if (choosable(l) && choices && choices[l.key] === "overwrite") out.overwrite.push(l);
      else if (l.status === "exists") out.skip.push(l);
    });
    return out;
  }

  // 계획대로 넣는다 (data를 바꾼다. 저장은 화면에서 App.changeAndSave로)
  // 새 과는 이름 없이(제목 "중1 3과") 만들고, 덮어쓰는 과는 이름은 그대로 두고 단어만 바꾼다 (CSV에는 이름 칸이 없다)
  // 미리보기 뒤에 자료가 바뀌었으면 지금 자료로 다시 본다: 그새 찬 칸은 건너뛰고, 그새 빈 칸은 새로 만든다
  // 결과: { created, overwritten, skipped } (과 목록)
  function apply(data, thePlan, choices) {
    var todo = actions(thePlan, choices);
    var out = { created: [], overwritten: [], skipped: [] };
    var overwrite = {};
    todo.overwrite.forEach(function (l) { overwrite[l.key] = true; });
    thePlan.lessons.forEach(function (l) {
      if (l.status === "count") return;
      var existing = Books.lessonBooks(data, l.grade)[l.lesson];
      if (!existing) {
        Books.create(data, "", l.rawText, l.words, l.grade, l.lesson);
        out.created.push(l);
      } else if (overwrite[l.key] && Books.wordsChanged(existing, l.words)) {
        Books.update(data, existing.id, existing.name, l.rawText, l.words, l.grade, l.lesson);
        out.overwritten.push(l);
      } else {
        out.skipped.push(l);
      }
    });
    return out;
  }

  // 넣은 결과 한 줄 (07 문서 5장 4)
  // 예: 만듦 12, 건너뜀 3, 문제 줄 2 → "12개 과를 만들었어요, 3개 과는 건너뛰었어요, 2줄은 문제가 있어 넣지 않았어요"
  //     덮어씀 1 → "1개 과를 덮어썼어요"
  function resultMessage(out, problemLines) {
    var parts = [];
    if (out.created.length > 0) parts.push(out.created.length + "개 과를 만들었어요");
    if (out.overwritten.length > 0) parts.push(out.overwritten.length + "개 과를 덮어썼어요");
    if (out.skipped.length > 0) parts.push(out.skipped.length + "개 과는 건너뛰었어요");
    if (problemLines > 0) parts.push(problemLines + "줄은 문제가 있어 넣지 않았어요");
    return parts.length > 0 ? parts.join(", ") : "바뀐 것이 없어요";
  }

  // 번호들을 이어진 것끼리 짧게 (과 번호, 줄 번호). unit: 번호 뒤에 붙일 말
  // 예: ([1, 2, 3, 5, 7, 8], "과") → "1~3과, 5과, 7~8과", ([12, 13, 14], "줄") → "12~14줄"
  function ranges(numbers, unit) {
    var list = numbers.slice().sort(function (a, b) { return a - b; });
    var parts = [];
    for (var i = 0; i < list.length; i++) {
      var from = list[i];
      while (i + 1 < list.length && list[i + 1] === list[i] + 1) i++;
      parts.push(from === list[i] ? from + unit : from + "~" + list[i] + unit);
    }
    return parts.join(", ");
  }

  // ---------- 내보내기 ----------

  // CSV 칸 하나: 쉼표·따옴표·줄바꿈이 있거나 앞뒤가 빈칸이면 따옴표로 감싸고, 안의 따옴표는 두 번 쓴다
  // 예: "도서관" → 도서관, "빌려주다, 대여하다" → "빌려주다, 대여하다"(따옴표로 감쌈), 'say "hi"' → "say ""hi"""
  function quote(value) {
    var s = String(value);
    return /[",\r\n]|^\s|\s$/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
  }

  // 내보낼 CSV 글 (07 문서 5장 내보내기). grade가 없으면 모든 학년. 학년 순서, 과 번호 순서, 단어는 단어장 순서
  // 과 없는 단어장("그 밖의 단어장")은 과 칸을 채울 수 없어서 넣지 않는다 (others에 그 수)
  // 결과: { text: BOM + "학년,과,영어,뜻\r\n중1,1,lend,\"빌려주다, 대여하다\"\r\n…", lessons: 과 수, words: 단어 수, others }
  function exportText(data, grade) {
    var lines = [COLUMNS.map(function (col) { return col.name; }).join(",")];
    var out = { text: "", lessons: 0, words: 0, others: 0 };
    Books.GRADES.forEach(function (g) {
      if (grade && g.id !== grade) return;
      var byLesson = Books.lessonBooks(data, g.id);
      for (var n = 1; n <= Books.LESSON_COUNT; n++) {
        var book = byLesson[n];
        if (!book) continue;
        out.lessons++;
        book.words.forEach(function (w) {
          out.words++;
          lines.push([g.label, String(n), w.en, w.meanings.join(", ")].map(quote).join(","));
        });
      }
    });
    out.others = data.books.filter(function (b) {
      return !Books.isLesson(b.lesson) && (!grade || b.grade === grade);
    }).length;
    out.text = "\uFEFF" + lines.join("\r\n") + "\r\n";
    return out;
  }

  // 내보낼 파일 이름 (그 컴퓨터 날짜)
  // 예: ("m1", 2026년 12월 19일) → "단어장_중1_2026-12-19.csv", (null, …) → "단어장_전체_2026-12-19.csv"
  function exportFileName(grade, date) {
    function two(n) { return (n < 10 ? "0" : "") + n; }
    var day = date.getFullYear() + "-" + two(date.getMonth() + 1) + "-" + two(date.getDate());
    return "단어장_" + (grade ? Books.gradeLabel(grade) : "전체") + "_" + day + ".csv";
  }

  return {
    COLUMNS: COLUMNS,
    decode: decode,
    splitRecords: splitRecords,
    findColumns: findColumns,
    readGrade: readGrade,
    readLesson: readLesson,
    rawTextOf: rawTextOf,
    plan: plan,
    choosable: choosable,
    actions: actions,
    apply: apply,
    resultMessage: resultMessage,
    ranges: ranges,
    gradeOrder: gradeOrder,
    quote: quote,
    exportText: exportText,
    exportFileName: exportFileName
  };
})();
