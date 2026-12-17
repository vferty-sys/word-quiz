// grader.js — 주관식 채점과 첫 글자 힌트 (docs/04_QUIZ_RULES.md 4장)
// 2026-11-28 사용자 결정으로 너그럽게 보는 것: 끝의 마침표, 빗금(/)은 쉼표처럼, 전각 글자·다른 모양 물결,
// 뜻 속 영문자 대소문자, 영어 쪽의 ~(써도 되고 안 써도 됨). 한/영을 안 바꾸고 친 답은 채점하지 않는다.

var Grader = (function () {
  var HANGUL = /[ᄀ-ᇿ㄰-㆏가-힣]/; // 완성형 한글과 자모
  var LATIN = /[A-Za-z]/;

  // ===== 한글 뜻을 쓰는 문제 (영→한) =====

  // 학생 답 한 조각: 띄어쓰기·~(…·A·B 자리 표시 포함)·괄호 기호를 지우고, 끝의 마침표를 지우고, 영문자는 소문자로
  // 예: "운영 하다" → "운영하다", "(~을) 보다" → "을보다", "달리다." → "달리다", "TV" → "tv",
  //     "A뿐만 아니라 B도" → "뿐만아니라도"
  function stripAnswer(text) {
    return Parser.unifyMeaning(text).toLowerCase().replace(/[\s~()]/g, "").replace(/\.+$/, "");
  }

  // 정답 뜻 하나로 인정하는 두 가지 모양
  // (가) 비교용 정규화(괄호와 괄호 안 내용을 지움) (나) 띄어쓰기·~·괄호 기호만 지움
  // 예: "(~을) 보다" → ["보다", "을보다"], "눈(신체)" → ["눈", "눈신체"]
  function acceptedForms(meaning) {
    return [Parser.compareKey(meaning), stripAnswer(meaning)];
  }

  // 뜻 속 쌍반점(;)과 빗금(/)을 "그 자리의 다른 답"으로 펼친 뜻 목록 (원래 뜻은 따로 본다)
  // 쌍반점은 뜻을 나누고, 빗금은 띄어쓰기·괄호·~ 사이의 그 덩어리 안에서만 나눈다. 숫자 사이 빗금(1/2)은 나누지 않는다
  // 예: "달리다/뛰다" → ["달리다", "뛰다"], "(~을/를) 보다" → ["(~을) 보다", "(~를) 보다"],
  //     "~을/를 좋아하다" → ["~을 좋아하다", "~를 좋아하다"], "눈(신체/몸)" → ["눈(신체)", "눈(몸)"],
  //     "달리다; 뛰다" → ["달리다", "뛰다"], "1/2" → ["1/2"]
  // (2026-11-29 사용자 결정 27) 띄어 쓴 빗금(" / ")은 뜻을 나누고, [ ]는 바로 앞 낱말의 대체어다
  // 예: "자원봉사자 / 자원(봉사)하다" → ["자원봉사자", "자원(봉사)하다"], "선언[선포]하다" → ["선언하다", "선포하다"],
  //     "꽉 쥐다[잡다]" → ["꽉 쥐다", "꽉 잡다"]
  var MAX_VARIANTS = 32;
  function meaningVariants(meaning) {
    var result = [];
    var parts = [];
    String(meaning).split(/;|\s+\/\s*|\s*\/\s+/).forEach(function (part) {
      expandBrackets(part).forEach(function (p) { parts.push(p); });
    });
    parts.forEach(function (part) {
      var variants = [""];
      part.split(/([\s()~]+)/).forEach(function (chunk) {
        var choices = chunk.indexOf("/") >= 0 && !/\d\/\d/.test(chunk) ? chunk.split("/") : [chunk];
        var next = [];
        variants.forEach(function (v) {
          choices.forEach(function (c) { if (next.length < MAX_VARIANTS) next.push(v + c); });
        });
        variants = next;
      });
      variants.forEach(function (v) { if (v.trim() !== "") result.push(v.trim()); });
    });
    return result;
  }

  // [ ] 펼치기: 대괄호 안 말은 바로 앞 낱말(띄어쓰기·괄호 전까지)을 바꿔 쓸 수 있는 말이다. 안에 빗금이 있으면 그것도 각각
  // 예: "선언[선포]하다" → ["선언하다", "선포하다"], "꽉 쥐다[잡다]" → ["꽉 쥐다", "꽉 잡다"],
  //     "전시[진열/배치]하다" → ["전시하다", "진열하다", "배치하다"], "달리다" → ["달리다"]
  function expandBrackets(text) {
    var m = /([^\s()\[\]]*)\[([^\]]*)\]/.exec(text);
    if (!m) return [text];
    var before = text.slice(0, m.index);
    var after = text.slice(m.index + m[0].length);
    var choices = [m[1]].concat(m[2].split("/").map(function (c) { return c.trim(); }).filter(function (c) { return c !== ""; }));
    var out = [];
    choices.forEach(function (c) {
      expandBrackets(before + c + after).forEach(function (v) { if (out.length < MAX_VARIANTS) out.push(v); });
    });
    return out;
  }

  // 아라비아 숫자를 한자어 수 읽기로 바꾼다. 정답 뜻과 학생 답 양쪽에 똑같이 써서 "10년"과 "십년"을 같게 본다
  // 소수(0.5)·분수(1/2)·시각(3:30)·0으로 시작하는 수(007)·13자리 이상은 그대로 둔다
  // 예: "10년" → "십년", "15세기" → "십오세기", "100" → "백", "2010" → "이천십", "10000" → "만", "1/2" → "1/2"
  var DIGIT_READ = ["영", "일", "이", "삼", "사", "오", "육", "칠", "팔", "구"];
  var SMALL_UNIT = ["", "십", "백", "천"];
  var BIG_UNIT = ["", "만", "억"];
  function readNumbers(text) {
    return String(text).replace(/\d+(?:[.:\/]\d+)*/g, function (run) {
      if (!/^\d+$/.test(run) || run.length > 12 || (run.length > 1 && run.charAt(0) === "0")) return run;
      if (run === "0") return DIGIT_READ[0];
      var out = "";
      var groups = [];
      for (var end = run.length; end > 0; end -= 4) groups.unshift(run.slice(Math.max(0, end - 4), end));
      groups.forEach(function (group, i) {
        var big = groups.length - 1 - i;
        var value = Number(group);
        if (value === 0) return;
        var part = "";
        var padded = ("0000" + group).slice(-4);
        for (var p = 0; p < 4; p++) {
          var d = Number(padded.charAt(p));
          var unit = 3 - p;
          if (d === 0) continue;
          part += (d === 1 && unit > 0 ? "" : DIGIT_READ[d]) + SMALL_UNIT[unit];
        }
        if (big > 0 && value === 1) part = "";
        out += part + BIG_UNIT[big];
      });
      return out;
    });
  }

  // 한글 답 채점. 정답 뜻 가운데 하나와 같으면 정답. 쉼표(또는 빗금)로 여러 개를 쓰면 쓴 것이 모두 맞아야 정답
  // 예 (정답 뜻 "달리다, 운영하다"):
  //   "달리다" → true, "운영 하다" → true, "달리다, 운영하다" → true, "달리다/운영하다" → true, "달리다." → true
  //   "뛰다" → false, "달린다" → false (어미 다름), "달리다, 뛰다" → false
  // 예 (정답 뜻 "(~을) 보다"): "보다", "을 보다", "~을 보다", "(~을) 보다" → true, "를 보다" → false
  // 예 (정답 뜻 "~을/를 좋아하다"): "을 좋아하다", "~를 좋아하다", "~을/를 좋아하다" → true, "좋아하다" → false (조사도 써야 함, 결정 26)
  // 예 (정답 뜻 "10년"): "십년", "십 년", "10년" → true (숫자와 한자어 수 읽기는 같게 본다), "열 해" → false (AI에게 묻는다)
  function gradeKorean(answer, meanings) {
    var accepted = [];
    meanings.forEach(function (meaning) {
      [meaning].concat(meaningVariants(meaning)).forEach(function (m) {
        acceptedForms(m).forEach(function (f) { if (f !== "") accepted.push(readNumbers(f)); });
      });
    });
    // 답 전체가 정답 모양과 같으면 정답 (뜻을 그대로 옮겨 쓴 "~을/를 좋아하다" 같은 답)
    var whole = readNumbers(stripAnswer(Parser.unify(answer)));
    if (whole !== "" && accepted.indexOf(whole) >= 0) return true;
    var parts = Parser.unify(answer).split(/[,\/]/).map(stripAnswer).map(readNumbers).filter(function (p) { return p !== ""; });
    if (parts.length === 0) return false;
    return parts.every(function (p) { return accepted.indexOf(p) >= 0; });
  }

  // ===== 영어 스펠링을 쓰는 문제 (한→영) =====

  // 비교용 영어: 전각 → 보통 글자, 굽은 따옴표 → 곧은 따옴표, ~ 지우기, 끝의 마침표 지우기,
  // 앞뒤 공백 지우기, 단어 사이 공백 하나, 소문자
  // 예: "  Look  At " → "look at", "don’t" → "don't", "be good at ~" → "be good at", "big." → "big"
  function normalizeEnglish(text) {
    return Parser.unify(text)
      .replace(/[’‘]/g, "'")
      .replace(/~/g, " ")
      .trim()
      .replace(/\.+$/, "")
      .trim()
      .replace(/\s+/g, " ")
      .toLowerCase();
  }

  // 괄호 기호를 지우고 공백을 하나로 (영어 답 비교용)
  // 예: "watch out (for)" → "watch out for"
  function withoutParenMarks(text) {
    return text.replace(/[()]/g, " ").trim().replace(/\s+/g, " ");
  }

  // 영어 정답으로 인정하는 모양: 그대로, 괄호와 괄호 안을 뺀 것, 괄호 기호만 뺀 것 (괄호는 생략 가능, 결정 27)
  // 예: "watch out (for)" → ["watch out (for)", "watch out", "watch out for"], "(be) able to" → [..., "able to", "be able to"]
  function englishForms(en) {
    var base = normalizeEnglish(en);
    return [base, withoutParenMarks(base.replace(/\([^)]*\)/g, " ")), withoutParenMarks(base)];
  }

  // 영어 답 채점. 철자가 한 글자라도 다르면 오답. 정답 속 괄호 부분은 써도 되고 안 써도 된다
  // 예 (정답 "look at"): "Look at" → true, "look  at" → true, "lookat" → false
  // 예 (정답 "be good at ~"): "be good at" → true
  // 예 (정답 "watch out (for)"): "watch out" → true, "watch out for" → true, "watch" → false
  function gradeEnglish(answer, en) {
    var given = normalizeEnglish(answer);
    var forms = englishForms(en);
    return forms.indexOf(given) >= 0 || forms.indexOf(withoutParenMarks(given)) >= 0;
  }

  // ===== 한/영을 안 바꾸고 친 답 (채점하지 않는다) =====

  // 뜻을 써야 하는데 한글 없이 영문만 쳤거나, 철자를 써야 하는데 한글을 쳤으면 true
  // 예: run(달리다) 영→한에 "ekfflek" → true, big 한→영에 "ㅠㅑㅎ" → true
  //     뜻에 한글이 없는 단어(TV - TV)에 "tv" → false (영문 답이 맞을 수 있음)
  function wrongScript(answer, direction, word) {
    var text = Parser.unify(answer);
    if (direction === "en-ko") {
      var needsHangul = word.meanings.every(function (m) { return HANGUL.test(m); });
      return needsHangul && !HANGUL.test(text) && LATIN.test(text);
    }
    return HANGUL.test(text) && !HANGUL.test(word.en);
  }

  // ===== 첫 글자 힌트 (단어시험 어려운 모드의 한→영) =====

  // 힌트에 보일 영어: ~는 빼고 공백 정리 (예: "be good at ~" → "be good at")
  function hintEnglish(en) {
    return Parser.unify(en).replace(/~/g, " ").trim().replace(/\s+/g, " ");
  }

  function lettersOf(en) {
    return en.replace(/[^A-Za-z]/g, "").toLowerCase();
  }

  // 단어장 안에 뜻이 겹치는 다른 단어가 있을 때만 힌트. 없으면 null
  // 첫 글자 + 남은 글자마다 "_" (띄어쓰기·하이픈·아포스트로피는 그대로, ~는 뺌).
  // 겹치는 단어끼리 앞 글자가 같으면 달라질 때까지 더 보여 주되, 단어 전체는 드러내지 않는다
  // 예: 테스트 단어장의 big → "b _ _", library → null
  //     [look at(보다), see(보다)] → look at "l _ _ _   _ _"
  //     [big(큰), broad(큰)] → big "b i _", broad "b r _ _ _"
  function hint(word, bookWords) {
    var others = bookWords.filter(function (w) {
      if (w === word || (w.id && word.id && w.id === word.id)) return false;
      if (w.en.toLowerCase() === word.en.toLowerCase()) return false;
      return Distractor.overlaps(w, word);
    });
    if (others.length === 0) return null;

    var display = hintEnglish(word.en);
    var letters = lettersOf(display);
    var otherLetters = others.map(function (o) { return lettersOf(hintEnglish(o.en)); });
    var shown = 1;
    while (shown < letters.length && otherLetters.some(function (o) { return o.slice(0, shown) === letters.slice(0, shown); })) {
      shown++;
    }
    shown = Math.min(shown, letters.length - 1);

    var count = 0;
    var tokens = [];
    for (var i = 0; i < display.length; i++) {
      var ch = display[i];
      if (/[A-Za-z]/.test(ch)) {
        tokens.push(count < shown ? ch : "_");
        count++;
      } else {
        tokens.push(ch);
      }
    }
    return tokens.join(" ");
  }

  // 빈 답인지: 글자(어떤 문자든)·숫자 없이 공백·쉼표·물결·괄호 같은 기호만 있으면 빈 답 (04 문서 4장 "빈 답")
  // 예: ",~()" → true, "   " → true, "~ 보다" → false, "ㅠㅑㅎ"(한/영을 안 바꾼 자모) → false, "é" → false
  function isBlank(text) {
    return !/[\p{L}\p{N}]/u.test(String(text));
  }

  return { gradeKorean: gradeKorean, gradeEnglish: gradeEnglish, wrongScript: wrongScript, hint: hint, isBlank: isBlank };
})();
