// quiz-session.js — 시험 한 번(시도)의 진행과 판정 (docs/02_MODE_WORD.md [2]·[3], docs/04_QUIZ_RULES.md 2장)
// 문제 순서, 하트(남은 목숨), 맞힌 수, 틀린 문제 기록, 통과·실패 판정을 화면과 따로 계산한다.

var QuizSession = (function () {
  function now() {
    return new Date().toISOString();
  }

  // 시도의 공통 모양
  // bonus(없어도 됨): 더 줄 허용 오답·하트 수 (오답 시험·전체 랜덤 시험은 1, U14)
  function base(stage, words, bonus) {
    var hearts = Rules.startHearts(words.length, stage, bonus);
    return {
      stage: stage,
      total: words.length,
      questions: [],
      index: 0,
      allowedWrong: Rules.allowedWrong(words.length, stage, bonus),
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
  // builtins: 내장 단어 오답에 쓸 목록 (BuiltinWords.forGrade(학년)). 없으면 중학 내장 단어
  // bonus(없어도 됨): 더 줄 허용 오답·하트 수 (U14)
  // 예: 테스트 단어장 10개 → total 10, 하트 2개, 문제마다 { word, direction, prompt, options(5개) }
  //     A형 prompt "run", B형 prompt "달리다, 운영하다"
  //     오답 시험 30개(bonus 1) → 허용 오답 2개, 하트 3개
  function createMcq(words, rng, builtins, bonus) {
    var session = base("mcq", words, bonus);
    session.questions = Random.shuffle(words, rng).map(function (word) {
      var direction = Random.coin(rng) ? "en-ko" : "ko-en";
      return {
        word: word,
        direction: direction,
        prompt: direction === "en-ko" ? word.en : word.meanings.join(", "),
        options: Distractor.buildOptions(word, words, direction, rng, builtins)
      };
    });
    return session;
  }

  // 어려운 모드(주관식) 시도를 만든다. 단어 순서는 섞고, 문제마다 영→한·한→영을 반반으로 정한다
  // Question = { word, direction, prompt, hint, answerText }
  // 예: run 영→한 → { prompt: "run", hint: null, answerText: "달리다, 운영하다" }
  //     big 한→영(테스트 단어장) → { prompt: "큰", hint: "b _ _", answerText: "big" }
  // bonus(없어도 됨): 더 줄 허용 오답·하트 수 (U14)
  function createHard(words, rng, bonus) {
    var session = base("hard", words, bonus);
    session.questions = Random.shuffle(words, rng).map(function (word) {
      var direction = Random.coin(rng) ? "en-ko" : "ko-en";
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
    current: current,
    choose: choose,
    grade: grade,
    submit: submit,
    heartsText: heartsText,
    passed: passed,
    toAttempt: toAttempt
  };
})();
