// grouping.js — 백백시험 같은 뜻 묶기 (docs/04_QUIZ_RULES.md 5장, docs/03_MODE_BAEKBAEK.md [0])
// 뜻을 묶기용 정규화한 값이 같은 단어끼리 한 묶음. 묶음 = { id, label(대표 뜻), wordIds }
// 저장은 book.groups (null이면 한 번도 고치지 않음 → 자동 묶음). 묶음 고치기 화면에서는 합치기만 할 수 있다.

var Grouping = (function () {
  // 묶기용 정규화 (04 문서 4장): 띄어쓰기·~를 지우고 괄호와 괄호 안은 그대로 둔다
  // 글자 맞추기는 전각·물결·말줄임표·영문 소문자만 한다. 뜻 속 A·B 자리 표시는 쓰지 않는다
  // (묶음은 나눌 수 없어서 "A형"·"B형"·"형"이 잘못 묶이지 않게, 2026-11-29 사용자 결정)
  // 예: "(~을) 보다" → "(을)보다", "눈(신체)" → "눈(신체)", "행복 한" → "행복한",
  //     "~뿐만 아니라 ...도" → "뿐만아니라도", "A뿐만 아니라 B도" → "a뿐만아니라b도"
  function groupKey(meaning) {
    return Parser.unify(meaning).toLowerCase().replace(/[\s~]/g, "");
  }

  // 단어 목록을 자동으로 묶는다. 순서는 처음 나온 자리(단어 순서, 한 단어 안에서는 뜻 순서)
  // 대표 뜻은 그 뜻이 처음 입력된 원래 글
  // 예: big(큰), large(큰, 넓은), huge(큰, 거대한) → [큰: big·large·huge, 넓은: large, 거대한: huge]
  function autoGroups(words) {
    var groups = [];
    var byKey = {};
    words.forEach(function (word) {
      word.meanings.forEach(function (meaning) {
        // 뜻이 자리 표시뿐이면("...", "~") 원래 글로 묶는다 (단어가 어느 묶음에도 없는 일이 없게)
        var key = groupKey(meaning) || "원문:" + meaning.trim().toLowerCase();
        var group = byKey[key];
        if (!group) {
          group = { id: AppStorage.newId(), label: meaning, wordIds: [] };
          byKey[key] = group;
          groups.push(group);
        }
        if (group.wordIds.indexOf(word.id) < 0) group.wordIds.push(word.id);
      });
    });
    return groups;
  }

  // 고른 묶음들을 하나로 합친 새 목록. 합친 묶음은 고른 것 가운데 맨 앞 자리에, 대표 뜻은 label
  // 단어는 순서대로 한 번씩만. 원래 목록은 바꾸지 않는다
  // 예: [큰: big·large·huge, 넓은: large, 거대한: huge]에서 큰·거대한을 "큰"으로 → [큰: big·large·huge, 넓은: large]
  function merge(groups, groupIds, label) {
    var chosen = groups.filter(function (g) { return groupIds.indexOf(g.id) >= 0; });
    if (chosen.length < 2) return groups.map(copyGroup);
    var wordIds = [];
    chosen.forEach(function (g) {
      g.wordIds.forEach(function (id) { if (wordIds.indexOf(id) < 0) wordIds.push(id); });
    });
    var merged = { id: chosen[0].id, label: label, wordIds: wordIds };
    var result = [];
    groups.forEach(function (g) {
      if (g === chosen[0]) result.push(merged);
      else if (chosen.indexOf(g) < 0) result.push(copyGroup(g));
    });
    return result;
  }

  function copyGroup(g) {
    return { id: g.id, label: g.label, wordIds: g.wordIds.slice() };
  }

  // 묶음 고치기 화면에서 고칠 묶음: 저장된 묶음이 있으면 그 복사본, 없으면 자동 묶음
  function groupsForEdit(book) {
    return book.groups ? book.groups.map(copyGroup) : autoGroups(book.words);
  }

  // 시험에 쓸 묶음 (읽기용): 저장된 묶음, 없으면 자동 묶음 (옛 자료도 멈추지 않게)
  function groupsOf(book) {
    return book.groups || autoGroups(book.words);
  }

  // word와 같은 묶음(여러 묶음이면 모두)에 든 다른 단어 id. 중복 없이, 묶음 순서·단어 순서대로
  // 예: 테스트 단어장에서 big → [large, huge], large → [big, huge] (넓은 묶음엔 다른 단어 없음), library → []
  function sameMeaningWords(word, groups) {
    var result = [];
    groups.forEach(function (g) {
      if (g.wordIds.indexOf(word.id) < 0) return;
      g.wordIds.forEach(function (id) {
        if (id !== word.id && result.indexOf(id) < 0) result.push(id);
      });
    });
    return result;
  }

  return {
    groupKey: groupKey,
    autoGroups: autoGroups,
    merge: merge,
    groupsForEdit: groupsForEdit,
    groupsOf: groupsOf,
    sameMeaningWords: sameMeaningWords
  };
})();
