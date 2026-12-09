// random.js — 무작위 섞기 (CLAUDE.md: Fisher–Yates 방식)
// rng는 0 이상 1 미만의 수를 돌려주는 함수. 테스트에서는 정해진 값을 주는 함수로 바꿔 끼운다.

var Random = (function () {
  // 섞은 새 배열을 돌려준다. 원래 배열은 그대로 둔다
  // 예: shuffle([1, 2, 3, 4], () => 0)     → [2, 3, 4, 1]
  //     shuffle([1, 2, 3, 4], () => 0.999) → [1, 2, 3, 4]
  function shuffle(list, rng) {
    var random = rng || Math.random;
    var result = list.slice();
    for (var i = result.length - 1; i > 0; i--) {
      var j = Math.floor(random() * (i + 1));
      var tmp = result[i];
      result[i] = result[j];
      result[j] = tmp;
    }
    return result;
  }

  // 반반 확률로 true
  // 예: coin(() => 0.2) → true, coin(() => 0.7) → false
  function coin(rng) {
    return (rng || Math.random)() < 0.5;
  }

  return { shuffle: shuffle, coin: coin };
})();
