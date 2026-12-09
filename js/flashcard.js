// flashcard.js — 플래시카드 묶음 진행 (docs/02_MODE_WORD.md [1])
// 카드 = { word, front: "en" | "ko" }. 알아요 → 뺀다, 몰라요 → 맨 뒤로 (앞면 방향은 새로 정함, 백백시험은 늘 영어)

var Flashcard = (function () {
  // 카드 하나. front가 정해져 있으면(백백시험 "en") 그대로, 아니면 앞면 방향을 무작위로
  function makeCard(word, rng, front) {
    if (front) return { word: word, front: front };
    return { word: word, front: Random.coin(rng) ? "en" : "ko" };
  }

  // 같은 묶음의 단어가 연달아 나오는 순서 (백백시험, 03 문서 [1])
  // 묶음 순서와 묶음 안 단어 순서는 섞는다. 여러 묶음에 든 단어는 그중 가장 큰 묶음에서 한 번만 나온다
  // 예: [큰: big·large·huge, 넓은: large, …], 섞지 않으면 → big, large, huge, … (large는 넓은에서 다시 나오지 않음)
  function groupedOrder(words, groups, rng) {
    var byId = {};
    words.forEach(function (w) { byId[w.id] = w; });
    var home = {}; // 단어 id → 그 단어가 나올 묶음 (가장 큰 묶음, 같으면 앞 묶음)
    groups.forEach(function (g) {
      g.wordIds.forEach(function (id) {
        if (byId[id] && (!home[id] || g.wordIds.length > home[id].wordIds.length)) home[id] = g;
      });
    });
    var placed = {};
    var result = [];
    Random.shuffle(groups, rng).forEach(function (g) {
      var members = g.wordIds.filter(function (id) { return byId[id] && home[id] === g && !placed[id]; });
      Random.shuffle(members, rng).forEach(function (id) {
        placed[id] = true;
        result.push(byId[id]);
      });
    });
    var rest = words.filter(function (w) { return !placed[w.id]; });
    return result.concat(Random.shuffle(rest, rng));
  }

  // 카드 묶음을 만든다
  // options.groups: 있으면 같은 묶음끼리 연달아 (백백시험), 없으면 단어 순서를 섞기만
  // options.front: "en"이면 앞면은 늘 영어 (백백시험), 없으면 카드마다 무작위
  // 예: createDeck([a, b, c], () => 0) → 순서 [b, c, a], 앞면 모두 "en"
  function createDeck(words, rng, options) {
    var opts = options || {};
    var ordered = opts.groups ? groupedOrder(words, opts.groups, rng) : Random.shuffle(words, rng);
    var queue = ordered.map(function (w) { return makeCard(w, rng, opts.front); });
    return { total: words.length, queue: queue, front: opts.front || null };
  }

  // 지금 보여 줄 카드. 다 끝났으면 null
  function current(deck) {
    return deck.queue.length > 0 ? deck.queue[0] : null;
  }

  // [알아요]: 이 카드는 끝
  function know(deck) {
    deck.queue.shift();
  }

  // [몰라요]: 남은 카드 맨 뒤로 보내고, 다시 볼 때의 앞면 방향을 새로 정한다 (덱의 front가 정해져 있으면 그대로)
  function dontKnow(deck, rng) {
    var card = deck.queue.shift();
    deck.queue.push(makeCard(card.word, rng, deck.front));
  }

  function remaining(deck) {
    return deck.queue.length;
  }

  return { createDeck: createDeck, current: current, know: know, dontKnow: dontKnow, remaining: remaining };
})();
