// quiz-session.js — 시험 한 번(시도)의 진행과 판정 (docs/02_MODE_WORD.md [2]·[3], docs/03_MODE_BAEKBAEK.md [3] 제거 단계, docs/04_QUIZ_RULES.md 2장)
// 문제 순서, 하트(남은 목숨), 맞힌 수, 틀린 문제 기록, 통과·실패 판정을 화면과 따로 계산한다.

var QuizSession = (function () {
  function now() {
    return new Date().toISOString();
  }

  // 시도의 공통 모양
  function base(stage, words) {
    var hearts = Rules.startHearts(words.length, stage);
    return {
      stage: stage,
      total: words.length,
      questions: [],
      index: 0,
      allowedWrong: Rules.allowedWrong(words.length, stage),
      startHearts: hearts,
      heartsLeft: hearts,
      correctCount: 0,
      wrongItems: [],
      aiItems: [],     // AI 채점 도우미가 판단한 답 (AiCheck): { wordId, en, given, expected, kind: "accepted" | "review" }
      startedAt: now(),
      finished: false,
      failed: false
    };
  }

  // 5지선다 시도를 만든다. 단어 순서는 섞고, 문제마다 A형(영→한)·B형(한→영)을 반반으로 정한다
  // 예: 테스트 단어장 10개 → total 10, 하트 2개, 문제마다 { word, direction, prompt, options(5개) }
  //     A형 prompt "run", B형 prompt "달리다, 운영하다"
  // options(없어도 됨, 백백시험): { direction: "en-ko"(방향 고정), groups(같은 묶음 단어는 오답 보기에서 뺌) }
  function createMcq(words, rng, options) {
    var opts = options || {};
    var session = base("mcq", words);
    session.questions = Random.shuffle(words, rng).map(function (word) {
      var direction = opts.direction || (Random.coin(rng) ? "en-ko" : "ko-en");
      var excludeIds = opts.groups ? Grouping.sameMeaningWords(word, opts.groups) : [];
      return {
        word: word,
        direction: direction,
        prompt: direction === "en-ko" ? word.en : word.meanings.join(", "),
        options: Distractor.buildOptions(word, words, direction, rng, undefined, excludeIds)
      };
    });
    return session;
  }

  // 어려운 모드(주관식) 시도를 만든다. 단어 순서는 섞고, 문제마다 영→한·한→영을 반반으로 정한다
  // Question = { word, direction, prompt, hint, answerText }
  // 예: run 영→한 → { prompt: "run", hint: null, answerText: "달리다, 운영하다" }
  //     big 한→영(테스트 단어장) → { prompt: "큰", hint: "b _ _", answerText: "big" }
  // options(없어도 됨, 백백시험 주관식): { direction: "en-ko"(방향 고정), stage: "write"(기록·하트에 쓰는 단계 이름) }
  // 예: createHard(words, rng, { direction: "en-ko", stage: "write" }) → 모든 문제 영→한, 힌트 없음, stage "write"
  function createHard(words, rng, options) {
    var opts = options || {};
    var session = base(opts.stage || "hard", words);
    session.questions = Random.shuffle(words, rng).map(function (word) {
      var direction = opts.direction || (Random.coin(rng) ? "en-ko" : "ko-en");
      var english = direction === "en-ko";
      return {
        word: word,
        direction: direction,
        prompt: english ? word.en : word.meanings.join(", "),
        hint: english ? null : Grader.hint(word, words),
        answerText: english ? word.meanings.join(", ") : word.en
      };
    });
    return session;
  }

  // 지금 풀 문제. 끝났으면 null
  function current(session) {
    if (session.finished) return null;
    return session.questions[session.index] || null;
  }

  // 지금 문제의 결과를 적는다 (5지선다·주관식 같이 씀): 맞힌 수, 하트, 틀린 문제, 끝 판정
  function record(session, question, correct, given, expected) {
    if (correct) {
      session.correctCount++;
    } else {
      session.heartsLeft--;
      session.wrongItems.push({
        wordId: question.word.id,
        en: question.word.en,
        prompt: question.prompt,
        given: given,
        expected: expected
      });
    }
    session.index++;

    if (session.heartsLeft <= 0) {
      session.failed = true;
      session.finished = true;
    } else if (session.index >= session.total) {
      session.finished = true;
    }
  }

  // 지금 문제에서 optionIndex번 보기를 골랐다 (5지선다)
  // 결과: { correct, correctIndex, failed, finished }
  // 예: 하트 2개에서 두 번째로 틀림 → { correct: false, failed: true, finished: true }
  function choose(session, optionIndex) {
    var question = current(session);
    var chosen = question.options[optionIndex];
    var correctIndex = 0;
    question.options.forEach(function (o, i) { if (o.correct) correctIndex = i; });
    record(session, question, chosen.correct, chosen.text, question.options[correctIndex].text);
    return { correct: chosen.correct, correctIndex: correctIndex, failed: session.failed, finished: session.finished };
  }

  // 단어장 뜻·철자로만 채점한 결과 (기록하지 않는다). 영→한은 한글 채점, 한→영은 철자 채점 (04 문서 4장)
  // 예: run 영→한에 "운영 하다" → true / lend(빌려주다)에 "대여하다" → false
  function grade(question, text) {
    return question.direction === "en-ko"
      ? Grader.gradeKorean(text, question.word.meanings)
      : Grader.gradeEnglish(text, question.word.en);
  }

  // 지금 문제에 답을 써서 냈다 (어려운 모드)
  // judged(없어도 됨): AI 채점 도우미의 판단 { correct, ai: "accepted"(AI가 정답으로 인정) | "review"(AI에게 묻지 못함 → 부모님 확인 필요) }
  // 결과: { correct, expected(정답 글), ai, failed, finished }
  // 예: run 영→한에 "운영 하다" → correct true / big 한→영에 "large" → correct false, expected "big"
  //     lend에 "대여하다" + judged { correct: true, ai: "accepted" } → correct true, aiItems에 하나
  function submit(session, text, judged) {
    var question = current(session);
    var correct = judged ? !!judged.correct : grade(question, text);
    var given = String(text).trim();
    record(session, question, correct, given, question.answerText);
    var ai = judged && judged.ai ? judged.ai : null;
    if (ai) {
      session.aiItems.push({ wordId: question.word.id, en: question.word.en, given: given, expected: question.answerText, kind: ai });
      if (!correct) session.wrongItems[session.wrongItems.length - 1].review = true;
    }
    return { correct: correct, expected: question.answerText, ai: ai, failed: session.failed, finished: session.finished };
  }

  // ===== 제거 단계 (03 문서 [3]) =====

  // 제거 단계 시도를 만든다. 묶음 하나가 뜻 하나(04 문서 5장), 판은 단어장 단어 + 내장 방해 단어를 섞은 것
  // 예: 테스트 단어장 + 자동 묶음 → 뜻 11개(큰, 넓은, 거대한, …), 하트 3개, 칸 15개(단어장 10 + 방해 5)
  //     묶음이 단어장에 없는 단어 id를 가리키면 그 id는 빼고, 남는 단어가 없는 묶음은 뜻에서 뺀다
  // Tile = { id: "t0", word, source: "book" | "builtin", gone }
  function createRemove(words, groups, rng, builtins) {
    var session = base("remove", words);
    var known = {};
    words.forEach(function (w) { known[w.id] = true; });
    session.questions = Random.shuffle(groups, rng)
      .map(function (g) {
        return { label: g.label, wordIds: g.wordIds.filter(function (id) { return known[id]; }) };
      })
      .filter(function (q) { return q.wordIds.length > 0; });
    session.total = session.questions.length;

    var distractors = Distractor.boardDistractors(words, Rules.removeDistractorCount(words.length), rng, builtins);
    var tiles = words.map(function (w) { return { word: w, source: "book" }; })
      .concat(distractors.map(function (b) { return { word: b, source: "builtin" }; }));
    session.tiles = Random.shuffle(tiles, rng).map(function (t, i) {
      return { id: "t" + i, word: t.word, source: t.source, gone: false };
    });
    session.found = [];          // 이번 뜻에서 찾은 칸 id
    session.meaningWrong = false; // 이번 뜻에서 틀린 적이 있는지
    return session;
  }

  // 단어 id의 단어장 칸
  function bookTile(session, wordId) {
    return session.tiles.filter(function (t) { return t.source === "book" && t.word.id === wordId; })[0];
  }

  // 판의 칸을 눌렀다 (제거 단계)
  // 결과: { kind: "ignored" } — 끝났거나, 사라진 칸이거나, 이번 뜻에서 이미 찾은 칸 (하트 그대로)
  //       { kind: "correct", gone, meaningDone, finished, failed: false }
  //       { kind: "wrong", failed, finished, missing(실패했을 때 못 찾은 칸 id) }
  // 예: "큰"(big, large, huge)에서 big → correct, gone true / large → gone false ("넓은"이 아직 남음)
  //     찾은 large를 다시 → ignored / library → wrong, 하트 하나 감소, 기록 en "big"(못 찾은 첫 단어)
  function press(session, tileId) {
    var question = current(session);
    var tile = session.tiles.filter(function (t) { return t.id === tileId; })[0];
    if (!question || !tile || tile.gone || session.found.indexOf(tileId) >= 0) return { kind: "ignored" };
    var isAnswer = tile.source === "book" && question.wordIds.indexOf(tile.word.id) >= 0;
    return isAnswer ? pressCorrect(session, question, tile) : pressWrong(session, question, tile);
  }

  // 맞게 눌렀다: 남은 뒤 뜻에 이 단어가 없으면 판에서 사라진다. 이 뜻의 단어를 다 찾으면 다음 뜻
  function pressCorrect(session, question, tile) {
    session.found.push(tile.id);
    var gone = !session.questions.slice(session.index + 1).some(function (q) {
      return q.wordIds.indexOf(tile.word.id) >= 0;
    });
    tile.gone = gone;
    var meaningDone = session.found.length === question.wordIds.length;
    if (meaningDone) {
      if (!session.meaningWrong) session.correctCount++;
      session.meaningWrong = false;
      session.found = [];
      session.index++;
      if (session.index >= session.total) session.finished = true;
    }
    return { kind: "correct", gone: gone, meaningDone: meaningDone, finished: session.finished, failed: false };
  }

  // 틀리게 눌렀다: 하트 하나 감소, 아직 못 찾은 첫 단어를 기록. 하트가 다 없어지면 실패
  function pressWrong(session, question, tile) {
    var answers = question.wordIds.map(function (id) { return bookTile(session, id); });
    var missing = answers.filter(function (t) { return session.found.indexOf(t.id) < 0; });
    session.meaningWrong = true;
    session.heartsLeft--;
    session.wrongItems.push({
      wordId: missing[0].word.id,
      en: missing[0].word.en,
      prompt: question.label,
      given: tile.word.en,
      expected: answers.map(function (t) { return t.word.en; }).join(", ")
    });
    if (session.heartsLeft <= 0) {
      session.failed = true;
      session.finished = true;
      session.index++; // 실패한 뜻도 지나간 뜻으로 센다 (기록의 answered, 5지선다와 같게)
    }
    return {
      kind: "wrong",
      failed: session.failed,
      finished: session.finished,
      missing: session.failed ? missing.map(function (t) { return t.id; }) : []
    };
  }

  // 화면에 보일 하트: 남은 하트 ❤️, 잃은 하트 🤍
  // 예: 하트 2개 중 1개 남음 → "남은 기회 ❤️🤍"
  function heartsText(session) {
    var text = "남은 기회 ";
    for (var i = 0; i < session.startHearts; i++) text += i < session.heartsLeft ? "❤️" : "🤍";
    return text;
  }

  // 끝까지 갔고 하트가 남아 있으면 통과
  function passed(session) {
    return session.finished && !session.failed;
  }

  // 저장할 시도 기록 (05 문서 2장 Attempt)
  // 예: 테스트 단어장에서 두 번 틀려 실패 → { stage: "mcq", result: "fail", total: 10, answered: 2, correct: 0, wrongCount: 2, allowedWrong: 1, … }
  function toAttempt(session, info) {
    return {
      id: AppStorage.newId(),
      studentId: info.studentId,
      bookId: info.bookId,
      mode: info.mode,
      stage: session.stage,
      startedAt: session.startedAt,
      endedAt: now(),
      result: passed(session) ? "pass" : "fail",
      total: session.total,
      answered: session.index,
      correct: session.correctCount,
      wrongCount: session.wrongItems.length,
      allowedWrong: session.allowedWrong,
      wrongItems: session.wrongItems.slice(),
      aiItems: (session.aiItems || []).slice()
    };
  }

  return {
    createMcq: createMcq,
    createHard: createHard,
    createRemove: createRemove,
    press: press,
    current: current,
    choose: choose,
    grade: grade,
    submit: submit,
    heartsText: heartsText,
    passed: passed,
    toAttempt: toAttempt
  };
})();
