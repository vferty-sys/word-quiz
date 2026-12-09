// rules.js — 단어 수 규칙과 허용 오답 수 (docs/04_QUIZ_RULES.md 1장, 2장)
// 허용 오답은 이 파일에서만 계산하고, 모든 화면이 이 함수를 쓴다.

var Rules = (function () {
  var MIN_WORDS = 5;
  var WARN_OVER = 50;
  var MAX_WORDS = 100;

  // 단어 수(중복을 합친 뒤)에 따른 저장 가능 여부와 안내 문구
  // 예: countCheck(4)   → { level: "block", message: "단어를 5개 이상 입력해 주세요" }
  //     countCheck(30)  → { level: "ok", message: null }
  //     countCheck(60)  → { level: "warn", message: "단어가 많아 …나눠 보세요" }
  //     countCheck(130) → { level: "block", message: "단어는 100개까지 … 지금 30개 많아요" }
  function countCheck(n) {
    if (n < MIN_WORDS) {
      return { level: "block", message: "단어를 5개 이상 입력해 주세요" };
    }
    if (n > MAX_WORDS) {
      return { level: "block", message: "단어는 100개까지 넣을 수 있어요. 지금 " + (n - MAX_WORDS) + "개 많아요" };
    }
    if (n > WARN_OVER) {
      return { level: "warn", message: "단어가 많아 한 번에 통과하기 어려울 수 있어요. 단어장을 나눠 보세요" };
    }
    return { level: "ok", message: null };
  }

  // 단계별 허용 오답 수
  // stage: "mcq"(5지선다) | "hard"(어려운 모드) | "write"(백백 주관식) | "remove"(제거 단계)
  // 예: allowedWrong(30, "mcq") → 1, allowedWrong(31, "mcq") → 2, allowedWrong(10, "remove") → 2
  function allowedWrong(wordCount, stage) {
    if (stage === "remove") return 2;
    return wordCount <= 30 ? 1 : 2;
  }

  // 처음 하트 수 = 허용 오답 + 1 (하트는 남은 목숨. 다 없어지면 실패)
  // 예: startHearts(10, "mcq") → 2, startHearts(31, "mcq") → 3, startHearts(10, "remove") → 3
  function startHearts(wordCount, stage) {
    return allowedWrong(wordCount, stage) + 1;
  }

  // 제거 단계 방해 단어 수: 단어 수의 20%를 반올림, 최소 5개·최대 15개 (03 문서 [3])
  // 예: removeDistractorCount(10) → 5, (33) → 7 (6.6 반올림), (50) → 10, (100) → 15
  function removeDistractorCount(wordCount) {
    return Math.min(15, Math.max(5, Math.round(wordCount * 0.2)));
  }

  return {
    countCheck: countCheck,
    allowedWrong: allowedWrong,
    startHearts: startHearts,
    removeDistractorCount: removeDistractorCount
  };
})();
