// 문법 결과 화면 (U4) — docs/08_MODE_GRAMMAR.md 5장, docs/09_WRITING_AI_GRADING.md 2장, grammar/README.md 4장
// 점수, 통과(⭐)면 칭찬 친구·별 색종이(단어시험 결과 화면과 같다), 문제마다 맞음·틀림·채점 보류, 내 답, 정답(영작은 대표 모범답안), 해설
// AI가 채점한 영작(U5)은 "AI 인정"·"AI 오답" 표시와 AI 의견 한 줄을 함께 보여 준다
// 채점 보류인 영작은 [맞음] [틀림]으로 부모님이 판정한다. 누르면 부모님 비밀번호(설정 잠금)를 묻는다 (09 문서 2장 5)
//   판정하면 점수·통과(⭐)·오답 목록을 다시 계산한다 (js/grammar.js judge). 기록 화면도 같은 판정 칸을 쓴다
// 고난이도(U6, 08 문서 11장): 90점 이상이면 "고난이도 통과!" + 🏆, 버튼은 [고난이도 다시 보기]·[고난이도 오답 다시 풀기]
//   기본 시험을 통과했고 고난이도가 있는 단원이면 [고난이도 도전]
// 종합 시험(U8, 08 문서 13장): 90점 이상이면 "종합 시험 통과!" + 👑와 👑를 받은 단원, 버튼은 [같은 단원으로 다시 보기]·[단원 다시 고르기]
//   틀린 문제는 단원별 종합 오답 목록에 모여서 [오답노트에서 종합 오답 풀기]. 문제마다 그 문제의 단원으로 문제를 찾는다
//   종합 오답 다시 풀기(단원 하나) 결과는 고난이도 오답 다시 풀기와 같은 모양
// params = { attemptId, attempt(저장하지 못했을 때 보여 줄 기록), from, saveMessage, reward(진행도, U17), autoBackup(자동 백업 파일 이름, U16),
//            unlocked(이 화면에서 비밀번호를 이미 넣음), quiet(판정한 뒤 다시 그릴 때: 칭찬·소리를 다시 하지 않는다) }

Screens.grammarResult = (function () {
  // 칭찬 말 (단어시험 말에서 "단어"를 "문법"으로, {stage}는 단원 제목)
  var LINES = [
    "{stage} 깔끔하게 통과! 👍",
    "문법 실력 늘었는데? 이 페이스 그대로 가자",
    "{stage} 클리어! 다음 단원도 바로 할 수 있겠다",
    "집중력 무엇? 진짜 잘했어",
    "틀려도 끝까지 한 게 멋있다",
    "문법 실력 착실하게 쌓이는 중 📈"
  ];
  // 고난이도 통과 칭찬 (U6)
  var ADVANCED_LINES = [
    "{stage} 고난이도까지 통과! 🏆",
    "함정 문제도 안 속았네? 진짜 실력이다",
    "고난이도 클리어! 이 단원은 완전히 네 거야",
    "어려운 문제를 이렇게 잘 풀다니, 대단해 👏",
    "{stage} 🏆 획득! 꼼꼼하게 읽은 덕분이야"
  ];
  // 종합 시험 통과 칭찬 (U8)
  var FINAL_LINES = [
    "{stage} 통과! 👑 여러 단원을 한 번에 해냈어",
    "단원이 섞여도 안 헷갈렸네? 진짜 실력이다",
    "👑 획득! 이 단원들은 이제 완전히 네 거야",
    "함정까지 다 피했어. 정말 대단해 👏",
    "{stage} 클리어! 차근차근 쌓은 덕분이야 📈"
  ];
  var MARK = {
    correct: ["review-correct", "맞음"],
    wrong: ["review-wrong", "틀림"],
    pending: ["review-pending", "채점 보류"]
  };
  var NO_LOCK = "판정하려면 먼저 [설정]에서 설정 잠금(부모님 비밀번호)을 만들어 주세요";
  // AI가 채점한 영작 표시 (U5). 단어시험 AI 채점 도우미의 "AI 인정"과 같은 모양
  var AI_MARK = {
    accepted: ["ai-badge ai-accepted", "AI 인정"],
    rejected: ["ai-badge ai-rejected", "AI 오답"]
  };

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  // 부모님 판정 칸: [맞음] [틀림] → 부모님 비밀번호 → 판정 저장 → ctx.done()
  // ctx = { unlocked(이 화면에서 비밀번호를 이미 넣었는지, 맞게 넣으면 true가 된다), done(판정을 저장한 뒤 다시 그리기) }
  // 설정 잠금이 없으면 판정하지 않고 잠금을 먼저 만들라고 알려 준다 (아이가 혼자 누르지 않게)
  function judgeBox(attemptId, index, ctx) {
    var box = el("div", "judge-box");
    box.setAttribute("data-index", String(index));
    var row = el("div", "judge-row");
    row.appendChild(el("span", "judge-guide", "부모님 판정"));
    var yes = el("button", "btn btn-small btn-judge-correct", "맞음");
    var no = el("button", "btn btn-small btn-judge-wrong", "틀림");
    row.appendChild(yes);
    row.appendChild(no);
    box.appendChild(row);

    var pinRow = el("div", "judge-pin");
    pinRow.hidden = true;
    var pinLabel = el("span", "judge-pin-label", "");
    var pin = el("input", "settings-input judge-pin-input");
    pin.type = "password";
    pin.setAttribute("autocomplete", "current-password");
    pin.setAttribute("aria-label", "부모님 비밀번호");
    var okBtn = el("button", "btn btn-small btn-primary btn-judge-ok", "확인");
    var cancelBtn = el("button", "btn btn-small btn-judge-cancel", "취소");
    pinRow.appendChild(pinLabel);
    pinRow.appendChild(pin);
    pinRow.appendChild(okBtn);
    pinRow.appendChild(cancelBtn);
    box.appendChild(pinRow);

    var message = el("p", "judge-message", "");
    message.setAttribute("role", "status");
    box.appendChild(message);
    var verdict = null;

    function fail(text) {
      message.className = "judge-message message-error";
      message.textContent = text;
    }

    function save() {
      var saved = App.changeAndSave(function () {
        // 판정으로 통과가 되거나 오답 다시 풀기가 다 맞게 되면 그만큼 진행도 칸을 더한다 (U17, js/rewards.js)
        var attempt = Grammar.findAttempt(App.data, attemptId);
        var before = attempt ? Rewards.grammarPointsFor(App.data, attempt.studentId, attempt) : 0;
        Grammar.judge(App.data, attemptId, index, verdict, new Date().toISOString());
        var after = attempt ? Rewards.grammarPointsFor(App.data, attempt.studentId, attempt) : 0;
        if (attempt && after > before) {
          var r = Rewards.earn(App.data, attempt.studentId, after - before);
          attempt.reward = (typeof attempt.reward === "number" ? attempt.reward : 0) + r.added;
        }
      });
      if (saved) ctx.done();
      else fail(App.saveFailMessage());
    }

    function ask(v) {
      verdict = v;
      message.className = "judge-message";
      message.textContent = "";
      if (!SettingsLock.isSet()) {
        fail(NO_LOCK);
        return;
      }
      if (ctx.unlocked) {
        save();
        return;
      }
      pinLabel.textContent = "'" + (v === "correct" ? "맞음" : "틀림") + "'으로 판정하려면 부모님 비밀번호:";
      pinRow.hidden = false;
      pin.value = "";
      pin.focus();
    }

    function tryPin() {
      if (!pin.value) return;
      var r = SettingsLock.check(pin.value);
      pin.value = "";
      if (r.ok) {
        ctx.unlocked = true;
        save();
        return;
      }
      fail(r.wait ? "여러 번 틀려서 " + r.wait + "초 뒤에 다시 해 주세요"
        : "비밀번호가 맞지 않아요 (남은 기회 " + r.left + "번)");
      pin.focus();
    }

    yes.addEventListener("click", function () { ask("correct"); });
    no.addEventListener("click", function () { ask("wrong"); });
    okBtn.addEventListener("click", tryPin);
    pin.addEventListener("keydown", function (e) {
      if (e.key !== "Enter" || e.isComposing || e.keyCode === 229) return;
      e.preventDefault();
      tryPin();
    });
    cancelBtn.addEventListener("click", function () {
      pinRow.hidden = true;
      verdict = null;
      message.textContent = "";
    });
    return box;
  }

  // 문제 하나의 결과: 번호 · 유형 · 맞음/틀림/채점 보류(AI 인정·AI 오답·부모님 판정) · 문제 · 내 답 · AI 의견 · 정답 · 해설 (+ 채점 보류면 판정 칸)
  // judgeCtx가 없으면 판정 칸을 두지 않는다 (저장하지 못한 기록)
  function reviewItem(attempt, index, judgeCtx) {
    var it = attempt.items[index];
    var u = Grammar.unit(Grammar.itemUnitOf(attempt, it)); // 종합 시험은 문제마다 단원이 다르다 (U8)
    var q = Grammar.questionOf(u, it.questionId);
    var mark = it.correct === true ? MARK.correct : it.correct === false ? MARK.wrong : MARK.pending;
    var li = el("li", "review-item " + mark[0]);
    li.setAttribute("data-question", it.questionId);
    var head = el("div", "review-head");
    head.appendChild(el("span", "review-num", (index + 1) + "."));
    head.appendChild(el("span", "review-type", Grammar.TYPE_LABEL[it.type] || ""));
    head.appendChild(el("span", "review-mark", mark[1]));
    var ai = AI_MARK[it.ai];
    if (ai) head.appendChild(el("span", ai[0], ai[1]));
    if (it.judged) head.appendChild(el("span", "ai-badge judged-badge", "부모님 판정"));
    li.appendChild(head);
    if (q) li.appendChild(Screens.grammarTest.questionView(q, false));
    else li.appendChild(el("p", "hint", "지금 문제은행에 없는 문제예요 (" + it.questionId + ")"));
    li.appendChild(el("p", "review-given", (it.type === "mc" ? "고른 답: " : "내 답: ") + it.given));
    if (ai && it.feedback) li.appendChild(el("p", "review-ai", "AI 의견: " + it.feedback));
    if (q) {
      li.appendChild(el("p", "review-answer", (q.type === "writing" ? "모범답안: " : "정답: ") + Grammar.answerText(q)));
      if (q.explanation) li.appendChild(el("p", "review-explain", "해설: " + q.explanation));
    }
    if (it.correct === null && judgeCtx) li.appendChild(judgeBox(attempt.id, index, judgeCtx));
    return li;
  }

  // 결과 위쪽: "80점" + "10문제 중 8개 맞음" (오답 다시 풀기는 맞힌 개수만)
  function scoreLine(attempt) {
    var p = el("p", "grammar-score");
    p.id = "grammar-score";
    if (!attempt.retry) p.appendChild(el("span", "score-num", attempt.score + "점"));
    p.appendChild(el("span", "score-detail", attempt.total + "문제 중 " + attempt.correct + "개 맞음"));
    return p;
  }

  function render(container, params) {
    var saved = Grammar.findAttempt(App.data, params.attemptId);
    var attempt = saved || params.attempt || null;
    var screen = el("div", "screen grammar-result-screen");
    var timer = null;
    var cheer = null;

    if (!attempt || !Array.isArray(attempt.items)) {
      screen.appendChild(el("p", "notice", "시험 기록을 찾을 수 없어요"));
      var homeOnly = el("button", "btn", "홈으로");
      homeOnly.id = "btn-home";
      homeOnly.addEventListener("click", function () { App.go("home"); });
      screen.appendChild(homeOnly);
      container.appendChild(screen);
      return;
    }

    var u = Grammar.unit(attempt.unitId); // 여러 단원 종합 시험이면 null
    var studentId = attempt.studentId;
    var level = Grammar.levelOf(attempt);
    var advanced = level === "advanced";
    var isFinal = level === "final";
    var finalIds = Grammar.unitsOf(attempt);
    var finalTest = isFinal && !attempt.retry && Array.isArray(attempt.unitIds);
    var passed = !attempt.retry && attempt.result === "pass";
    var celebrateNow = passed && !params.quiet;

    function leave(name, nextParams) {
      if (timer !== null) api.clock.clear(timer);
      if (cheer) cheer.stop();
      if (celebrateNow) Sound.stop();
      App.go(name, nextParams);
    }

    var judgeCtx = {
      unlocked: !!params.unlocked,
      done: function () {
        leave("grammarResult", { attemptId: attempt.id, from: params.from, unlocked: judgeCtx.unlocked, quiet: true, keepScroll: true });
      }
    };

    var box = el("div", "result-box grammar-result " + (attempt.retry ? "result-done" : passed ? "result-pass" : "result-fail") +
      (advanced ? " grammar-result-advanced" : "") + (isFinal ? " grammar-result-final" : ""));
    if (celebrateNow && typeof Cheer !== "undefined") {
      cheer = Cheer.one({
        data: App.data,
        stage: finalTest ? "종합 시험" : u ? u.title : "문법",
        lines: advanced ? ADVANCED_LINES : isFinal ? FINAL_LINES : LINES,
        rng: api.rng,
        clock: api.clock,
        say: function (text, who, onDone) { Sound.cheer(text, who, onDone); },
        speakDelay: 700
      });
      box.appendChild(cheer.node);
    }
    if (celebrateNow) Sound.effect("pass");

    var title = el("h1", "", attempt.retry ? (advanced ? "고난이도 오답 다시 풀기 끝!" : isFinal ? "종합 오답 다시 풀기 끝!" : "오답 다시 풀기 끝!")
      : passed ? (advanced ? "고난이도 통과!" : isFinal ? "종합 시험 통과!" : "통과!") : "아쉬워요! 다시 도전해 봐요");
    title.id = "result-title";
    box.appendChild(title);
    var unitLine = el("p", "result-unit", Grammar.attemptLabel(attempt));
    unitLine.id = "result-unit";
    box.appendChild(unitLine);
    box.appendChild(scoreLine(attempt));

    if (passed) {
      var badge = el("p", "result-complete result-badge");
      badge.id = advanced ? "result-trophy" : isFinal ? "result-crown" : "result-star";
      badge.appendChild(Deco.icon(advanced ? "trophy" : isFinal ? "crown" : "star", 28));
      badge.appendChild(document.createTextNode(advanced ? "고난이도 통과" : isFinal ? "종합 시험 통과" : "단원 통과"));
      if (celebrateNow) badge.classList.add("complete-pulse");
      box.appendChild(badge);
    }
    // 종합 시험 통과: 👑를 받은 단원 (단원 순서). 예: "👑 받은 단원: 1. be동사 · 3. 명사와 관사 · 4. 대명사"
    if (passed && finalTest) {
      var crowned = el("p", "result-crown-units", "👑 받은 단원: " + finalIds.map(Grammar.unit).filter(function (x) { return !!x; })
        .map(Grammar.unitTitle).join(" · "));
      crowned.id = "result-crown-units";
      box.appendChild(crowned);
    }

    var pending = Grammar.pendingCount(attempt);
    if (pending > 0) {
      var note = el("p", "notice pending-note", "채점 보류 " + pending + "문제: 부모님이 [맞음]·[틀림]으로 판정하면 " +
        (attempt.retry ? "오답노트에 반영돼요" : "점수에 들어가요"));
      note.id = "pending-note";
      box.appendChild(note);
    }
    if (attempt.retry) {
      var left = Grammar.wrongCount(App.data, studentId, attempt.unitId, level);
      var retryNote = el("p", "result-retry-note", "맞힌 문제는 오답노트에서 지웠어요 · 남은 " + (advanced ? "고난이도 " : isFinal ? "종합 " : "") +
        "틀린 문제 " + left + "개");
      retryNote.id = "result-retry-note";
      box.appendChild(retryNote);
    }
    // 진행도(U17)·자동 백업(U16) 줄 (단어시험 결과 화면과 같다)
    Screens.result.extraLines(params.reward, params.autoBackup).forEach(function (node) { box.appendChild(node); });
    if (params.saveMessage) {
      var message = el("p", "message-error", params.saveMessage);
      message.id = "save-message";
      box.appendChild(message);
    }

    // 버튼: [고난이도 도전](기본 통과, U6) [다시 시험 보기] [오답 다시 풀기 (N문제)] [단원으로] [홈으로] (오답노트에서 왔으면 [오답노트로])
    // 고난이도 결과면 [고난이도 다시 보기] [고난이도 오답 다시 풀기 (N문제)], 종합 오답 다시 풀기 결과면 [종합 오답 다시 풀기 (N문제)]
    // 종합 시험 결과(U8)면 [같은 단원으로 다시 보기] [단원 다시 고르기] [오답노트에서 종합 오답 풀기](틀린 문제가 있으면) [홈으로]
    // 문제마다 보기가 길어서 버튼은 점수 바로 아래에 둔다
    var actions = el("div", "actions");
    var wrong = u ? Grammar.wrongCount(App.data, studentId, u.id, level) : 0;
    if (finalTest) {
      var grade = attempt.grade;
      if (Grammar.finalReady(App.data, studentId, finalIds)) {
        var sameBtn = el("button", "btn" + (passed ? "" : " btn-primary"), "같은 단원으로 다시 보기");
        sameBtn.id = "btn-final-again";
        sameBtn.addEventListener("click", function () {
          leave("grammarTest", { level: "final", unitIds: finalIds, grade: grade, from: "final" });
        });
        actions.appendChild(sameBtn);
      }
      var pickBtn = el("button", "btn", "단원 다시 고르기");
      pickBtn.id = "btn-final-pick";
      pickBtn.addEventListener("click", function () { leave("grammarFinal", { grade: grade, unitIds: finalIds }); });
      actions.appendChild(pickBtn);
      var finalWrong = finalIds.reduce(function (n, id) { return n + Grammar.wrongCount(App.data, studentId, id, "final"); }, 0);
      if (finalWrong > 0) {
        var noteGo = el("button", "btn", "오답노트에서 종합 오답 풀기");
        noteGo.id = "btn-final-wrong";
        noteGo.addEventListener("click", function () { leave("wrongNote", { tab: "grammar" }); });
        actions.appendChild(noteGo);
      }
    }
    if (u && passed && level === "basic" && Grammar.hasAdvanced(u) && saved) {
      var goBtn = el("button", "btn btn-primary btn-advanced-go");
      goBtn.id = "btn-advanced-go";
      goBtn.appendChild(Deco.icon("trophy", 26));
      goBtn.appendChild(document.createTextNode("고난이도 도전"));
      goBtn.addEventListener("click", function () { leave("grammarTest", { unitId: u.id, level: "advanced", from: "unit" }); });
      actions.appendChild(goBtn);
    }
    if (u && !attempt.retry) {
      var againBtn = el("button", "btn" + (passed ? "" : " btn-primary"), advanced ? "고난이도 다시 보기" : "다시 시험 보기");
      againBtn.id = "btn-grammar-again";
      againBtn.addEventListener("click", function () {
        leave("grammarTest", advanced ? { unitId: u.id, level: "advanced", from: "unit" } : { unitId: u.id, from: "unit" });
      });
      actions.appendChild(againBtn);
    }
    if (u && wrong > 0) {
      var retryBtn = el("button", "btn" + (attempt.retry ? " btn-primary" : ""),
        (advanced ? "고난이도 오답 다시 풀기 (" : isFinal ? "종합 오답 다시 풀기 (" : "오답 다시 풀기 (") +
        Math.min(wrong, Grammar.RETRY_MAX) + "문제)");
      retryBtn.id = "btn-grammar-retry";
      retryBtn.addEventListener("click", function () {
        var next = { unitId: u.id, retry: true, from: params.from === "wrongNote" ? "wrongNote" : "unit" };
        if (level !== "basic") next.level = level;
        leave("grammarTest", next);
      });
      actions.appendChild(retryBtn);
    }
    if (params.from === "wrongNote") {
      var noteBtn = el("button", "btn", "오답노트로");
      noteBtn.id = "btn-wrong-note";
      noteBtn.addEventListener("click", function () { leave("wrongNote", { tab: "grammar" }); });
      actions.appendChild(noteBtn);
    }
    if (u) {
      var unitBtn = el("button", "btn", "단원으로");
      unitBtn.id = "btn-unit";
      unitBtn.addEventListener("click", function () { leave("grammarUnit", { unitId: u.id }); });
      actions.appendChild(unitBtn);
    }
    var homeBtn = el("button", "btn", "홈으로");
    homeBtn.id = "btn-home";
    homeBtn.addEventListener("click", function () { leave("home"); });
    actions.appendChild(homeBtn);
    box.appendChild(actions);

    var review = el("div", "grammar-review");
    review.id = "grammar-review";
    review.appendChild(el("h2", "", "문제마다 보기"));
    var list = el("ol", "review-list");
    attempt.items.forEach(function (it, i) {
      list.appendChild(reviewItem(attempt, i, saved ? judgeCtx : null));
    });
    review.appendChild(list);
    box.appendChild(review);
    screen.appendChild(box);

    if (celebrateNow) {
      var layer = Screens.result.celebrate(40);
      screen.appendChild(layer);
      timer = api.clock.set(function () {
        timer = null;
        if (layer.parentNode) layer.parentNode.removeChild(layer);
      }, Screens.result.CELEBRATE_MS);
    }
    container.appendChild(screen);
  }

  var api = {
    render: render,
    judgeBox: judgeBox,
    reviewItem: reviewItem,
    rng: Math.random,
    clock: {
      set: function (fn, ms) { return setTimeout(fn, ms); },
      clear: function (id) { clearTimeout(id); }
    }
  };
  return api;
})();
