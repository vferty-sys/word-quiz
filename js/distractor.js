// distractor.js — 5지선다 오답 보기 만들기 (docs/04_QUIZ_RULES.md 3장, 4장 "뜻이 겹친다", 6장 품사 추정)

var Distractor = (function () {
  // ===== 품사 추정 (6장) =====
  var ADJECTIVE_ENDINGS = ["한", "인", "운", "은", "는"];
  var ADVERB_ENDINGS = ["게", "히", "이"];

  // 단어의 품사 목록 (6장, 2026-11-28 사용자 결정으로 내장 단어 사전을 먼저 본다)
  // 1) 내장 단어는 저장된 품사
  // 2) 입력 단어의 영어가 내장 단어에 있으면 그 품사
  // 3) 없으면 첫 번째 뜻의 끝 글자로 추정
  // 예: { en: "big", meanings: ["큰"] } → ["adjective"] (내장 사전), { en: "quickly" } → ["adverb"]
  //     영어 없이 "빌리다" → ["verb", "adjective"], "행복한" → ["adjective"], "천천히" → ["adverb"],
  //     "도서관" → ["noun"], "큰"·"빨리" → ["noun"] (끝말 목록에 없어서. 틀려도 다른 품사로 채운다)
  function estimatePos(word) {
    if (word.pos) return [word.pos];
    var known = word.en ? BuiltinWords.find(word.en) : null;
    if (known) return [known.pos];
    var key = Parser.compareKey(word.meanings[0] || "");
    var last = key.slice(-1);
    if (last === "다") return ["verb", "adjective"];
    if (ADJECTIVE_ENDINGS.indexOf(last) >= 0) return ["adjective"];
    if (ADVERB_ENDINGS.indexOf(last) >= 0) return ["adverb"];
    return ["noun"];
  }

  // 두 품사 목록이 하나라도 겹치면 같은 품사
  // 예: samePos(["verb", "adjective"], ["adjective"]) → true, samePos(["noun"], ["other"]) → false
  function samePos(a, b) {
    return a.some(function (p) { return b.indexOf(p) >= 0; });
  }

  // ===== 뜻이 겹친다 (4장) =====

  // 단어의 뜻을 비교용 정규화한 값들 (빈 값은 뺀다)
  // 예: { meanings: ["(~을) 보다", "행복 한"] } → ["보다", "행복한"]
  function meaningKeys(word) {
    return word.meanings.map(Parser.compareKey).filter(function (k) { return k !== ""; });
  }

  // 두 단어의 뜻 가운데 비교용 정규화 값이 같은 것이 하나라도 있으면 true
  // 예: big(큰) / large(큰, 넓은) → true, look at((~을) 보다) / see(보다) → true, big / library → false
  function overlaps(a, b) {
    var keysB = meaningKeys(b);
    return meaningKeys(a).some(function (k) { return keysB.indexOf(k) >= 0; });
  }

  // ===== 보기 만들기 (3장) =====

  // 보기 글. "en-ko"(A형, 영→한)는 뜻 전체, "ko-en"(B형, 한→영)은 영어
  // 예: run(달리다, 운영하다) → A형 "달리다, 운영하다", B형 "run"
  function optionText(word, direction) {
    return direction === "ko-en" ? word.en : word.meanings.join(", ");
  }

  // 이 단어장 시험에서 쓸 수 있는 내장 단어 (7장)
  // 단어장 단어와 영어가 같거나(대소문자 무시) 뜻이 겹치는 내장 단어는 뺀다
  // 예: 단어장 [big(큰)] + 내장 [Big(큰), tall(큰, 키가 큰), book(책)] → [book]
  function usableBuiltins(bookWords, builtins) {
    var list = builtins || BuiltinWords.list;
    var bookEn = {};
    var bookKeys = {};
    bookWords.forEach(function (w) {
      bookEn[w.en.toLowerCase()] = true;
      meaningKeys(w).forEach(function (k) { bookKeys[k] = true; });
    });
    return list.filter(function (b) {
      if (bookEn[b.en.toLowerCase()]) return false;
      return !meaningKeys(b).some(function (k) { return bookKeys[k]; });
    });
  }

  // 철자가 비슷한지: 첫 두 글자가 같거나 길이 차이가 2 이하 (대소문자 무시)
  // 예: bright / brave → true (br), bright / tomato → true (길이 6, 6), bright / basketball → false
  function similarSpelling(a, b) {
    var x = a.toLowerCase();
    var y = b.toLowerCase();
    return x.slice(0, 2) === y.slice(0, 2) || Math.abs(x.length - y.length) <= 2;
  }

  // 같은 단어인지 (id가 있으면 id로, 없으면 영어로)
  // 예: { id: "w1", en: "big" } / { id: "w1", en: "Big" } → true, { en: "big" } / { en: "BIG" } → true
  function isSameWord(a, b) {
    if (a.id && b.id) return a.id === b.id;
    return a.en.toLowerCase() === b.en.toLowerCase();
  }

  // 오답 후보를 섞은 뒤 우선순위대로 안정 정렬한다
  // 한글 보기: 같은 품사(0) → 그 밖(1)
  // 영어 보기: 같은 품사+비슷한 철자(0) → 같은 품사(1) → 비슷한 철자(2) → 그 밖(3)
  // 예: 정답 bright(형용사), 후보 [tomato(명), wonderful(형), brave(형)], 섞어도 순서 그대로일 때
  //     영어 보기 → [brave(0), wonderful(1), tomato(2)]
  function rank(pool, answer, direction, rng) {
    var answerPos = estimatePos(answer);
    var english = direction === "ko-en";
    return Random.shuffle(pool, rng)
      .map(function (word, index) {
        var same = samePos(answerPos, estimatePos(word));
        var tier = english
          ? (same ? 0 : 2) + (similarSpelling(answer.en, word.en) ? 0 : 1)
          : (same ? 0 : 1);
        return { word: word, tier: tier, index: index };
      })
      .sort(function (a, b) { return a.tier - b.tier || a.index - b.index; })
      .map(function (item) { return item.word; });
  }

  // 정답 1개 + 오답 4개(단어장 2 + 내장 2, 모자라면 서로 채움)를 섞어서 돌려준다
  // Option = { text, correct, source: "answer" | "book" | "builtin", word }
  // 예: 테스트 단어장의 big, A형 → ["큰"(정답), 단어장 오답 2개, 내장 오답 2개] — "큰, 넓은"·"큰, 거대한"은 나오지 않는다
  // excludeIds(없어도 됨): 단어장 오답 후보에서 뺄 단어 id (백백시험: 정답과 같은 묶음의 단어, 03 문서 [2])
  //   예: 단어장 [big(큰), enormous(커다란), library, borrow, run, tree], 정답 big, A형
  //       excludeIds 없음 → "커다란"이 오답 보기로 나올 수 있음 / excludeIds [enormous의 id] → "커다란"은 나오지 않음
  function buildOptions(answer, bookWords, direction, rng, builtins, excludeIds) {
    var excluded = excludeIds || [];
    var english = direction === "ko-en";
    var usedTexts = {};
    // 같은 글 판단: 영어는 대소문자 무시, 한글은 비교용 정규화 (전에 / ~ 전에, 보다 / (~을) 보다는 같은 글)
    function textKey(word) {
      var text = optionText(word, direction);
      return english ? text.toLowerCase() : Parser.compareKey(text);
    }
    function makeOption(word, source) {
      usedTexts[textKey(word)] = true;
      return { text: optionText(word, direction), correct: source === "answer", source: source, word: word };
    }

    var options = [makeOption(answer, "answer")];
    var bookPool = bookWords.filter(function (w) {
      return !isSameWord(w, answer) && !overlaps(w, answer) && excluded.indexOf(w.id) < 0;
    });
    var builtinPool = usableBuiltins(bookWords, builtins).filter(function (b) { return !overlaps(b, answer); });

    // 우선순위대로 보면서 아직 없는 글이면 고른다
    function pick(pool, source, count) {
      var picked = [];
      rank(pool, answer, direction, rng).forEach(function (word) {
        if (picked.length >= count || usedTexts[textKey(word)]) return;
        picked.push(makeOption(word, source));
      });
      return picked;
    }

    var wrong = pick(bookPool, "book", 2);
    wrong = wrong.concat(pick(builtinPool, "builtin", 4 - wrong.length));
    if (wrong.length < 4) wrong = wrong.concat(pick(bookPool, "book", 4 - wrong.length));

    return Random.shuffle(options.concat(wrong), rng);
  }

  // ===== 제거 단계 방해 단어 (03 문서 [3]) =====

  // 판에 깔 방해 단어 count개. 쓸 수 있는 내장 단어(7장)를 섞어서 앞에서부터, 모자라면 있는 만큼
  // 예: 테스트 단어장, count 5 → big·large와 영어가 같거나 "큰" 등 뜻이 겹치는 것은 빼고 내장 단어 5개
  //     쓸 수 있는 내장 단어가 [apple, tree]뿐이면 count 5여도 2개
  function boardDistractors(bookWords, count, rng, builtins) {
    return Random.shuffle(usableBuiltins(bookWords, builtins), rng).slice(0, count);
  }

  return {
    estimatePos: estimatePos,
    samePos: samePos,
    overlaps: overlaps,
    optionText: optionText,
    usableBuiltins: usableBuiltins,
    buildOptions: buildOptions,
    boardDistractors: boardDistractors
  };
})();
