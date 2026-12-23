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

  // 시험 문제 고르기 (문법·과학 같이 씀. grammar/README 5-2, docs/science/S4 3장): pool에서 n개
  // shownAt(문제) → 마지막으로 낸 시각(숫자), 한 번도 안 냈으면 null
  // 1) 한 번도 안 나온 문제를 먼저, 그중에서 무작위
  // 2) 모자라면 이미 나온 문제에서 채운다. 가장 오래전에 나온 쪽 "모자란 수의 2배"(최근에 나온 모자란 수만큼은 늘 빼고)를
  //    후보로 두고 그중에서 무작위로 고른다 → 한 바퀴를 다 본 뒤에도 같은 묶음이 그대로 되풀이되지 않고 새로 섞인다
  //    (2026-12-23 부모님 결정 "한 바퀴를 다 돈 뒤에는 새로 섞이게"). 후보가 모자란 수보다 적으면 오래된 순서로 채운다
  // 예: 문제 9개를 3개씩 세 번 다 냈다(A조 100, B조 200, C조 300), n 3 → 후보는 A·B조 6개 중 무작위 3개 (방금 낸 C조는 빠짐)
  //     문제 [a, b, c, d], 기록 { a: 200, b: 100 }, n 3 → c, d(무작위 순서) 다음 b (모자란 1개: 후보는 오래된 b 하나뿐 = 2배 2개 중 최근 1개 빼기)
  //     문제 4개를 2개씩 두 번 냈다(A조 100, B조 200), n 2 → 후보 A조 2개뿐 (B조는 방금 낸 것이라 빠짐) → A조
  //     문제 [a, b], 기록 없음, n 5 → a, b (있는 만큼만)
  function pickFresh(pool, n, shownAt, rng) {
    var fresh = shuffle(pool.filter(function (q) { return shownAt(q) === null; }), rng);
    if (fresh.length >= n) return fresh.slice(0, n);
    var need = n - fresh.length;
    // 섞은 뒤 정렬: 정렬이 안정 정렬이라 같은 시각끼리는 섞인 순서가 남는다
    var seen = shuffle(pool.filter(function (q) { return shownAt(q) !== null; }), rng)
      .sort(function (a, b) { return shownAt(a) - shownAt(b); });
    var window = Math.max(need, Math.min(2 * need, seen.length - need));
    var chosen = shuffle(seen.slice(0, window), rng).slice(0, need);
    return fresh.concat(chosen);
  }

  return { shuffle: shuffle, coin: coin, pickFresh: pickFresh };
})();
