// parser.js — 단어 입력 줄 해석 (docs/04_QUIZ_RULES.md 1장)
// 한 줄 = 단어 하나. "영어 - 뜻1, 뜻2" 또는 엑셀에서 붙여넣은 "영어<탭>뜻"

var Parser = (function () {
  var NO_SEPARATOR = "영어와 뜻을 나누는 기호(-, :, 탭)가 없어요";
  var EMPTY_EN = "영어 단어가 비어 있어요";
  var EMPTY_MEANING = "뜻이 비어 있어요";
  var HANGUL_IN_EN = "영어 칸에 한글이 있어요. 영어와 뜻이 바뀌지 않았는지 확인해 주세요";
  var NO_LATIN = "영어 칸에 영어 글자가 없어요";

  // 한글·워드 문서에서 복사하면 생기는 다른 모양의 줄표와 콜론 (사용자 결정: 같은 기호로 인정)
  var DASH_LIKE = /[‐-―−－]/g; // ‐ ‑ ‒ – — ― − －
  var COLON_LIKE = /：/g;                       // ：

  // 줄 앞 번호·글머리표 (사용자 결정: 자동으로 뗀다)
  // 예: "1. ", "2) ", "(3) ", "① ", "• ", "- ", "* ", "· "
  var LIST_MARKER = /^\s*(?:\d+\s*[.)]|\(\d+\)|[①-⑳]|[•·▪◦●○■□◆◇※*\-])\s*/;
  var HANGUL = /[가-힣ㄱ-ㅎㅏ-ㅣ]/;
  var LATIN = /[A-Za-z]/;

  // 붙여 쓴 하이픈 뒤에 오면 뜻의 시작으로 보는 글자: 한글, ~, (
  var MEANING_START = /[가-힣ㄱ-ㅎㅏ-ㅣ~(]/;

  // 전각 글자(（）～ｂｉｇ 등)를 보통 글자로, 다른 모양 물결(∼ 〜)을 ~로 바꾼다 (2026-11-28 사용자 결정)
  // 말줄임표(... …)도 ~와 같은 자리 표시로 본다 (2026-11-29 사용자 요청)
  // 예: "（～을） 보다" → "(~을) 보다", "ｂｉｇ" → "big", "~뿐만 아니라 ...도" → "~뿐만 아니라 ~도"
  function unify(text) {
    return String(text)
      .normalize("NFKC")          // "…" → "..."
      .replace(/[∼〜]/g, "~")
      .replace(/\.{2,}/g, "~");   // 점 두 개 이상 = 말줄임표
  }

  // 한글 뜻 쪽 정리: unify + 혼자 쓰인 A·B(대소문자 무시)도 ~와 같은 자리 표시로 본다 (2026-11-29 사용자 결정)
  // 다른 영문자와 붙은 글자(TV, CD)는 그대로. 영어 철자 쪽에는 쓰지 않는다 (관사 a를 지키기 위해)
  // 예: "A뿐만 아니라 B도" → "~뿐만 아니라 ~도", "a를 b로 여기다" → "~를 ~로 여기다", "TV" → "TV"
  function unifyMeaning(text) {
    return unify(text).replace(/(^|[^A-Za-z])[ABab](?![A-Za-z])/g, "$1~");
  }

  // 비교용 정규화 (04 문서 4장): 띄어쓰기·~·괄호와 괄호 안 내용을 지운다. 영문자는 소문자로
  // 예: "(~을) 보다" → "보다", "눈(신체)" → "눈", "행복 한" → "행복한", "~을 보다" → "을보다", "TV" → "tv"
  //     "A뿐만 아니라 B도" → "뿐만아니라도"
  function compareKey(meaning) {
    return unifyMeaning(meaning)
      .toLowerCase()
      .replace(/\([^)]*\)/g, "")
      .replace(/[()]/g, "")
      .replace(/~/g, "")
      .replace(/\s+/g, "");
  }

  // 붙여 쓴 하이픈 가운데 바로 뒤(공백 건너뜀)가 뜻의 시작인 첫 위치. 없으면 -1
  // 예: "e-mail-이메일" → 6 ("mail" 앞 하이픈은 건너뜀)
  function findMeaningHyphen(line) {
    for (var i = 0; i < line.length; i++) {
      if (line[i] !== "-") continue;
      var after = line.slice(i + 1).replace(/^\s+/, "");
      if (after && MEANING_START.test(after[0])) return i;
    }
    return -1;
  }

  // 한 줄을 영어 쪽과 뜻 쪽 글로 나눈다. 나누는 기호가 없으면 null
  // 나누는 순서: ① 탭 ② " - " ③ ":" ④ 뒤가 한글·~·( 인 붙여 쓴 "-"
  // 예: "T-shirt - 티셔츠" → { en: "T-shirt ", meaningsText: " 티셔츠" }
  //     "apple\t사과\t메모" → { en: "apple", meaningsText: "사과" } (세 번째 칸은 버림)
  //     "1\tapple\t사과"    → { en: "apple", meaningsText: "사과" } (엑셀 번호 칸은 건너뜀)
  function splitLine(line) {
    if (line.indexOf("\t") >= 0) {
      var cols = line.split("\t");
      if (cols.length >= 3 && /^\s*\d+\s*$/.test(cols[0])) cols.shift();
      return { en: cols[0], meaningsText: cols.length > 1 ? cols[1] : "" };
    }
    var idx = line.indexOf(" - ");
    if (idx >= 0) return { en: line.slice(0, idx), meaningsText: line.slice(idx + 3) };
    idx = line.indexOf(":");
    if (idx >= 0) return { en: line.slice(0, idx), meaningsText: line.slice(idx + 1) };
    idx = findMeaningHyphen(line);
    if (idx >= 0) return { en: line.slice(0, idx), meaningsText: line.slice(idx + 1) };
    // 줄 끝이 "-"이면 뜻을 쓰다 만 것으로 본다 (예: "apple -" → 뜻이 비어 있어요)
    var trimmed = line.replace(/\s+$/, "");
    if (trimmed.length > 1 && trimmed[trimmed.length - 1] === "-") return { en: trimmed.slice(0, -1), meaningsText: "" };
    return null;
  }

  // 뜻 목록에 새 뜻들을 더한다. 비교용 정규화가 같은 뜻은 처음 것만 남긴다
  // 예: addMeanings(["큰"], ["큰", "넓은"]) → ["큰", "넓은"]
  function addMeanings(list, more) {
    var keys = list.map(compareKey);
    more.forEach(function (m) {
      var k = compareKey(m);
      if (keys.indexOf(k) < 0) {
        list.push(m);
        keys.push(k);
      }
    });
    return list;
  }

  // 한 줄을 해석해 행을 만든다 (중복 확인 전)
  function parseLine(text, lineNo) {
    var row = { lineNo: lineNo, text: text, en: null, meanings: [], status: "ok", message: null };
    var parts = splitLine(text.replace(DASH_LIKE, "-").replace(COLON_LIKE, ":"));
    if (!parts) {
      row.status = "error";
      row.message = NO_SEPARATOR;
      return row;
    }
    row.en = parts.en.replace(LIST_MARKER, "").trim().replace(/\s+/g, " ");
    // 뜻은 쉼표로만 나눈다. 뜻 속 빗금(/)·쌍반점(;)은 그대로 두고, 채점에서 그 자리의 다른 답으로 본다
    // (예: "(~을/를) 보다", "~을/를 좋아하다"를 깨지 않게 — 12단계 검토)
    var pieces = parts.meaningsText.split(",")
      .map(function (m) { return m.trim(); })
      .filter(function (m) { return m !== ""; });
    row.meanings = addMeanings([], pieces);
    if (row.en === "") {
      row.status = "error";
      row.message = EMPTY_EN;
    } else if (row.meanings.length === 0) {
      row.status = "error";
      row.message = EMPTY_MEANING;
    } else if (HANGUL.test(row.en)) {
      row.status = "warning";
      row.message = HANGUL_IN_EN;
    } else if (!LATIN.test(row.en)) {
      row.status = "warning";
      row.message = NO_LATIN;
    }
    return row;
  }

  // 입력칸 전체를 해석한다
  // 결과: { rows, words }
  //   rows: 빈 줄을 뺀 줄마다 { lineNo, text, en, meanings, status, message }
  //   words: 오류 줄을 빼고 같은 영어(대소문자 무시)를 처음 자리에 합친 [{ en, meanings }]
  // 예: "Apple - 사과\napple - 능금" → rows[1].status "warning", words [{ en: "Apple", meanings: ["사과", "능금"] }]
  function parse(text) {
    var rows = [];
    var words = [];
    var firstSeen = {}; // 소문자 영어 → { word, lineNo }

    text.split(/\r?\n/).forEach(function (line, i) {
      if (line.trim() === "") return;
      var row = parseLine(line, i + 1);
      rows.push(row);
      if (row.status === "error") return;

      var key = row.en.toLowerCase();
      var seen = firstSeen[key];
      if (seen) {
        var dupMessage = seen.lineNo + "번째 줄과 같은 단어예요. 뜻을 합쳐서 저장해요";
        row.message = row.status === "warning" ? row.message + " / " + dupMessage : dupMessage;
        row.status = "warning";
        addMeanings(seen.word.meanings, row.meanings);
      } else {
        var word = { en: row.en, meanings: row.meanings.slice() };
        words.push(word);
        firstSeen[key] = { word: word, lineNo: row.lineNo };
      }
    });

    return { rows: rows, words: words };
  }

  return { compareKey: compareKey, unify: unify, unifyMeaning: unifyMeaning, parse: parse };
})();
