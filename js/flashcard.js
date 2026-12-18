// flashcard.js — 플래시카드 묶음 진행 (docs/02_MODE_WORD.md [1])
// 카드 = { word, front: "en" | "ko" }. 알아요 → 뺀다, 몰라요 → 맨 뒤로 (앞면 방향은 새로 정함)

var Flashcard = (function () {
  // 카드 하나. 앞면 방향(영어 / 뜻)을 무작위로
  // 예: makeCard(big, () => 0.2) → { word: big, front: "en" }, makeCard(big, () => 0.7) → front "ko"
  function makeCard(word, rng) {
    return { word: word, front: Random.coin(rng) ? "en" : "ko" };
  }

  // 카드 묶음을 만든다. 단어 순서를 섞고 카드마다 앞면 방향을 정한다
  // 예: createDeck([a, b, c], () => 0) → 순서 [b, c, a], 앞면 모두 "en"
  function createDeck(words, rng) {
    var queue = Random.shuffle(words, rng).map(function (w) { return makeCard(w, rng); });
    return { total: words.length, queue: queue };
  }

  // 지금 보여 줄 카드. 다 끝났으면 null
  function current(deck) {
    return deck.queue.length > 0 ? deck.queue[0] : null;
  }

  // [알아요]: 이 카드는 끝
  function know(deck) {
    deck.queue.shift();
  }

  // [몰라요]: 남은 카드 맨 뒤로 보내고, 다시 볼 때의 앞면 방향을 새로 정한다
  function dontKnow(deck, rng) {
    var card = deck.queue.shift();
    deck.queue.push(makeCard(card.word, rng));
  }

  function remaining(deck) {
    return deck.queue.length;
  }

  return { createDeck: createDeck, current: current, know: know, dontKnow: dontKnow, remaining: remaining };
})();
