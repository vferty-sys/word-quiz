// 단계 결과 화면 (S9) — 5지선다·어려운 모드 등이 끝나면 보여 준다
// 통과하면 칭찬 친구(js/cheer.js)가 나오고 화면 가득 별·색종이가 떨어지고 2.9초 뒤 사라진다 (단계 통과 40개, 시험 완료 80개. 클릭을 막지 않음, 05 문서 5장)
// 통과: 칭찬 + 처음 열린 단계 안내 + 한 번 더 볼 단어 + 다음 단계 버튼(그 화면이 있을 때만)
// 실패: 틀린 문제와 정답 + [처음부터 다시]
// AI 채점 도우미가 판단한 답이 있으면 "AI가 확인한 답" 칸: AI 인정 / 부모님 확인 필요 (js/ai-check.js)
// 오답 시험 어려운 모드를 통과하면 "오답에서 졸업한 단어 N개" (U15, 02 문서 "오답 졸업")
// 진행도(U17): 통과하면 [고리 상자] "+N칸 · 선물 16 / 20" (상자가 생기면 "선물 상자가 생겼어요!", 2026-12-23 C안)
// 자동 백업(U16): 오늘 처음 클리어해서 백업 파일을 내려받았으면 "💾 오늘 첫 클리어라서 백업 파일을 저절로 받았어요"
// params = { bookId, mode, stage, passed, wrongItems, aiItems, newlyOpened, saveMessage, graduated(졸업한 단어 수, 오답 시험만),
//            reward(Rewards.earn 결과), autoBackup(내려받은 백업 파일 이름) }

Screens.result = (function () {
  var STAGE_LABEL = { mcq: "5지선다", hard: "어려운 모드" };
  var GIVEN_LABEL = { mcq: "고른 답" }; // 실패 목록의 "학생 답" 이름표 (그 밖은 "쓴 답")
  // 시험을 다 끝낸 표시: 마지막 단계와 저장된 통과 표시, 글
  var COMPLETE = { stage: "hard", key: "hardPassed", text: "단어시험 완료" };
  // 통과하면 열리는 다음 단계 (단계 이름이 곧 화면 이름)
  var NEXT_STAGE = { mcq: "hard" };

  var CELEBRATE_MS = 2900;                             // 칭찬 층을 지우기까지 (가장 늦은 조각: 2.2초 + 늦게 시작 0.6초)
  var PIECES = ["⭐", "🌟", "✨", "●", "■", "▲"];       // 별·색종이 조각
  var COLORS = ["#e9b43c", "#d97757", "#6a9bcc", "#3a9a5c", "#b07cc6", "#f29b85"];

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  // 받침이 있으면 "이", 없으면 "가"
  // 예: "어려운 모드" → "가", "주관식" → "이"
  function subjectParticle(word) {
    var code = word.charCodeAt(word.length - 1) - 0xac00;
    if (code < 0 || code >= 11172) return "가";
    return code % 28 === 0 ? "가" : "이";
  }

  // 틀린 단어의 뜻 전체. 단어장에서 찾고, 없으면 기록의 정답 글
  function meaningsOf(book, item) {
    var word = book && book.words.filter(function (w) { return w.id === item.wordId; })[0];
    return word ? word.meanings.join(", ") : item.expected;
  }

  // 칭찬 층: 클릭을 막지 않고(pointer-events: none) 읽기 도구에는 숨긴다. 조각마다 위치·늦게 시작·색을 무작위로
  // 예: celebrate(40) → <div class="celebrate" aria-hidden="true"> 안에 span.confetti 40개 (left 0~100%, 0~0.6초 늦게)
  function celebrate(count) {
    var rng = api.rng;
    var layer = el("div", "celebrate");
    layer.setAttribute("aria-hidden", "true");
    for (var i = 0; i < count; i++) {
      var piece = el("span", "confetti", PIECES[Math.floor(rng() * PIECES.length)]);
      piece.style.left = (rng() * 100).toFixed(1) + "%";
      piece.style.animationDelay = (rng() * 0.6).toFixed(2) + "s";
      piece.style.color = COLORS[Math.floor(rng() * COLORS.length)];
      layer.appendChild(piece);
    }
    return layer;
  }

  // 진행도·자동 백업 줄 (문법·과학 결과 화면도 같이 씀). 보일 것이 없으면 빈 배열
  // reward: Rewards.earn 결과 { added, capped, limit, points, goal, newBoxes }, autoBackup: 내려받은 파일 이름
  // 2026-12-23 부모님 결정 (C안 · 차오르는 상자): [작은 고리 상자] +N칸 · 선물 16 / 20  ("선물까지 N칸 남았어요" 글은 없앴다)
  // 예: { added: 2, points: 16, goal: 20 } → "+2칸 · 선물 16 / 20" (고리 80%)
  //     { added: 1, newBoxes: 1 } → "+1칸 · 선물 상자가 생겼어요! 홈에서 열어 보세요" (고리 가득)
  //     하루 한도에 걸려 +1칸만 → "+1칸 · 오늘 6칸 다 채움 · 선물 16 / 20"
  //     한도를 이미 다 채움 → "🎁 오늘 진행도 6칸을 다 채웠어요. 내일 또 채워요!"
  function extraLines(reward, autoBackup) {
    var out = [];
    if (reward && (reward.added > 0 || reward.capped)) {
      var r;
      if (reward.added === 0) {
        r = el("p", "result-reward result-reward-full", "🎁 오늘 진행도 " + reward.limit + "칸을 다 채웠어요. 내일 또 채워요!");
      } else {
        r = el("p", "result-reward" + (reward.newBoxes > 0 ? " result-reward-box" : ""));
        var pct = reward.newBoxes > 0 || !(reward.goal > 0) ? 100 : Math.round(reward.points * 100 / reward.goal);
        var ring = el("span", "reward-ring small" + (reward.newBoxes > 0 ? " ready" : ""));
        ring.style.setProperty("--p", pct + "%");
        ring.setAttribute("aria-hidden", "true");
        ring.appendChild(el("span", "reward-ring-icon", "🎁"));
        r.appendChild(ring);
        r.appendChild(el("strong", "result-reward-added", "+" + reward.added + "칸"));
        r.appendChild(document.createTextNode(" · " +
          (reward.capped ? "오늘 " + reward.limit + "칸 다 채움 · " : "") +
          (reward.newBoxes > 0 ? "선물 상자가 생겼어요! 홈에서 열어 보세요" : "선물 " + reward.points + " / " + reward.goal)));
      }
      r.id = "result-reward";
      out.push(r);
    }
    if (autoBackup) {
      var b = el("p", "result-autobackup", "💾 오늘 첫 클리어라서 백업 파일을 저절로 받았어요 (" + autoBackup + ")");
      b.id = "result-autobackup";
      out.push(b);
    }
    return out;
  }

  function render(container, params) {
    var book = SpecialTests.findBook(App.data, params.bookId); // 단어장, 또는 오답 시험·전체 랜덤 시험 묶음 (U14)
    var special = !!(book && book.special);
    var timer = null; // 칭찬 층을 지우는 예약 (화면을 떠나면 지운다)
    var cheer = null; // 칭찬 친구들 (시험 완료 때는 차례로 말하는 예약이 있다)
    function leave(screenName, screenParams) {
      if (timer !== null) api.clock.clear(timer);
      if (cheer) cheer.stop();
      if (params.passed) Sound.stop(); // 읽던 칭찬 말을 멈춘다
      App.go(screenName, screenParams);
    }
    var label = STAGE_LABEL[params.stage] || params.stage;
    var next = NEXT_STAGE[params.stage];

    var screen = el("div", "screen");
    var box = el("div", "result-box " + (params.passed ? "result-pass" : "result-fail"));

    // 시험 완료 ⭐: 마지막 단계(어려운 모드)를 통과했고 그 표시가 저장되었을 때 (02 문서 [3])
    var done = COMPLETE;
    var completed = params.passed && params.stage === done.stage && !!book &&
      !!Progress.of(book, App.data.currentStudentId)[params.mode][done.key];

    // 통과하면 칭찬 친구: 단계 통과는 한 마리, 시험 완료는 다섯 마리가 돌아가며 (js/cheer.js)
    // 소리: 효과음(🎵)으로 축하 음악을 먼저, 발음(🔊)이 켜져 있으면 음악이 끝날 즈음 칭찬 말을 한국어로 읽는다
    if (params.passed && typeof Cheer !== "undefined") {
      var say = function (text, who, onDone) { Sound.cheer(text, who, onDone); };
      cheer = completed
        ? Cheer.all({ data: App.data, book: book ? Books.title(book) : "", clock: api.clock, say: say, speakDelay: 1500 })
        : Cheer.one({ data: App.data, stage: label, rng: api.rng, clock: api.clock, say: say, speakDelay: 700 });
      box.appendChild(cheer.node);
    }
    if (params.passed) Sound.effect(completed ? "complete" : "pass");

    var title = el("h1", "", params.passed ? label + " 통과!" : "아쉬워요! 처음부터 다시 해 봐요");
    title.id = "result-title";
    box.appendChild(title);

    if (completed) {
      // 금색 배지 "★ 단어시험 완료" + "단어장 이름 · N번째 클리어 · 12월 13일"
      // 오답 시험·전체 랜덤 시험(U14): "★ 오답 시험 완료" + "단어 30개 · 다음에는 새 단어로 뽑아요" (단어장 클리어 날짜에 넣지 않는다)
      var complete = el("p", "result-complete result-badge");
      complete.id = "result-complete";
      complete.appendChild(Deco.icon("star", 28));
      complete.appendChild(document.createTextNode(special ? book.name + " 완료" : done.text));
      complete.classList.add("complete-pulse");
      box.appendChild(complete);
      var infoText;
      if (special) {
        infoText = "단어 " + book.words.length + "개 · 다음에는 새 단어로 뽑아요";
      } else {
        var clears = Records.clearDates(App.data, book, App.data.currentStudentId).length;
        infoText = Books.title(book) + " · " + Math.max(clears, 1) + "번째 클리어 · " + Records.dayLabel(new Date().toISOString());
      }
      var info = el("p", "result-clear-info", infoText);
      info.id = "result-clear-info";
      box.appendChild(info);
    }

    // 오답 졸업 (U15): 오답 시험 어려운 모드를 통과해 저장되었을 때만. 틀린 단어(부모님 확인 필요 포함)는 오답에 남는다
    if (params.passed && typeof params.graduated === "number") {
      var left = {};
      (params.wrongItems || []).forEach(function (item) { left[String(item.en).toLowerCase()] = true; });
      var leftCount = Object.keys(left).length;
      var grad = el("p", "result-graduated", "🎓 오답에서 졸업한 단어 " + params.graduated + "개" +
        (leftCount > 0 ? " · 틀린 " + leftCount + "개는 오답에 남아요" : ""));
      grad.id = "result-graduated";
      box.appendChild(grad);
    }

    extraLines(params.reward, params.autoBackup).forEach(function (node) { box.appendChild(node); });

    if (params.passed && params.newlyOpened && next) {
      var nextLabel = STAGE_LABEL[next];
      var open = el("p", "result-open", nextLabel + subjectParticle(nextLabel) + " 열렸어요!");
      open.id = "result-open";
      box.appendChild(open);
    }

    if (params.saveMessage) {
      var message = el("p", "message-error", params.saveMessage);
      message.id = "save-message";
      box.appendChild(message);
    }

    var items = params.wrongItems || [];
    var givenLabel = GIVEN_LABEL[params.stage] || "쓴 답"; // 5지선다는 고르고, 어려운 모드는 쓴다
    if (items.length > 0) {
      var wrong = el("div", "result-wrong");
      wrong.id = "result-wrong";
      wrong.appendChild(el("h2", "", params.passed ? "이 단어는 한 번 더 보세요" : "틀린 문제"));
      var list = el("ul", "");
      // 통과 화면의 "한 번 더 보세요"는 같은 단어를 한 번만
      var seen = {};
      var shown = params.passed ? items.filter(function (item) {
        var key = item.wordId || String(item.en).toLowerCase();
        if (seen[key]) return false;
        seen[key] = true;
        return true;
      }) : items;
      shown.forEach(function (item) {
        var text = params.passed
          ? item.en + " — " + meaningsOf(book, item)
          : "문제: " + item.prompt + " / " + givenLabel + ": " + item.given + " / 정답: " + item.expected;
        var li = el("li", "", text);
        if (item.review) li.appendChild(el("span", "ai-badge ai-review", "부모님 확인 필요"));
        list.appendChild(li);
      });
      wrong.appendChild(list);
      box.appendChild(wrong);
    }

    var aiBox = api.aiList(params.aiItems);
    if (aiBox) box.appendChild(aiBox);

    // 다음 단계 버튼: 통과했고, 그 단계가 저장된 진행에서 정말 열렸고, 그 화면이 있을 때만
    // (저장에 실패한 통과는 진행이 되돌려져서 열리지 않은 것으로 본다)
    var nextOpened = !!(book && next) && Progress.stages(book, App.data.currentStudentId, params.mode)
      .some(function (s) { return s.stage === next && s.state !== "locked"; });
    // 단계 이름이 곧 화면 이름. 그 화면이 이 시험을 지원해야 한다
    var nextScreen = next || null;
    var actions = el("div", "actions");
    // 시험 완료: [다음 과 하러 가기] (아직 완료 안 한 다음 과)
    var nextBook = completed && !special ? api.nextLesson(App.data, book) : null;
    // 오답 시험·전체 랜덤 시험을 다 끝냈으면 [새 단어로 다시 하기] (새로 뽑아 시험 선택으로, U14)
    if (completed && special) {
      var againBtn = el("button", "btn btn-primary", "새 단어로 다시 하기");
      againBtn.id = "btn-special-again";
      var againMessage = el("p", "message-error");
      againMessage.id = "special-again-message";
      againBtn.addEventListener("click", function () {
        if (timer !== null) api.clock.clear(timer);
        if (cheer) cheer.stop();
        Sound.stop();
        if (!Screens.home.startSpecial(book.special, againMessage)) box.appendChild(againMessage);
      });
      actions.appendChild(againBtn);
    }
    if (nextBook) {
      var nextLessonBtn = el("button", "btn btn-primary", "다음 과 하러 가기");
      nextLessonBtn.id = "btn-next-lesson";
      nextLessonBtn.addEventListener("click", function () { leave("testSelect", { bookId: nextBook.id }); });
      actions.appendChild(nextLessonBtn);
    }
    if (params.passed && nextOpened && App.canOpen(nextScreen, params.mode)) {
      var nextBtn = el("button", "btn btn-primary", STAGE_LABEL[next] + " 시작하기");
      nextBtn.id = "btn-next-stage";
      nextBtn.addEventListener("click", function () { leave(nextScreen, { bookId: params.bookId, mode: params.mode }); });
      actions.appendChild(nextBtn);
    }
    if (!params.passed) {
      var retryBtn = el("button", "btn btn-primary", "처음부터 다시");
      retryBtn.id = "btn-retry";
      retryBtn.addEventListener("click", function () {
        leave(params.stage, { bookId: params.bookId, mode: params.mode });
      });
      actions.appendChild(retryBtn);
    }
    var backBtn = el("button", "btn", "시험 선택으로");
    backBtn.id = "btn-back";
    backBtn.addEventListener("click", function () { leave("testSelect", { bookId: params.bookId }); });
    actions.appendChild(backBtn);
    box.appendChild(actions);

    screen.appendChild(box);
    if (params.passed) {
      var layer = celebrate(completed ? 80 : 40);
      screen.appendChild(layer);
      timer = api.clock.set(function () {
        timer = null;
        if (layer.parentNode) layer.parentNode.removeChild(layer);
      }, CELEBRATE_MS);
    }
    container.appendChild(screen);
  }

  // 다음에 할 과의 단어장: 같은 학년의 과 상자 단어장 가운데 아직 완료하지 않은 것 (U2: 학년별)
  // 지금 과보다 뒤 번호 중 가장 앞 → 없으면 앞 번호 중 가장 앞 → 없으면 null. 과 없는 단어장이면 그 학년의 가장 앞 과부터
  // 예: 중1 3과, 중1에서 완료 안 한 과 [1, 5, 7] → 중1 5과 / 중1 7과, [1, 2] → 중1 1과 / 중2 과는 고르지 않는다
  function nextLesson(data, book) {
    if (!book || !Screens.home || !Screens.home.lessonBooks) return null;
    var current = Books.isLesson(book.lesson) ? book.lesson : 0;
    var byLesson = Screens.home.lessonBooks(data, book.grade);
    var candidates = Object.keys(byLesson)
      .map(Number)
      .filter(function (n) { return byLesson[n].id !== book.id && !Screens.home.isDone(byLesson[n]); })
      .sort(function (a, b) { return a - b; });
    var after = candidates.filter(function (n) { return n > current; });
    var pick = after.length > 0 ? after[0] : candidates[0];
    return pick === undefined ? null : byLesson[pick];
  }

  // "AI가 확인한 답" 칸 (결과 화면·기록 화면 같이 씀). 판단한 답이 없으면 null
  // 예: [{ en: "lend", given: "대여하다", expected: "빌려주다", kind: "accepted" }]
  //     → "AI 인정  lend — 쓴 답: 대여하다 · 단어장 뜻: 빌려주다"
  var AI_KIND = { accepted: ["ai-accepted", "AI 인정"], review: ["ai-review", "부모님 확인 필요"] };
  function aiList(items) {
    var list = (items || []).filter(function (item) { return item && AI_KIND[item.kind]; });
    if (list.length === 0) return null;
    var box = el("div", "result-ai");
    box.id = "result-ai";
    box.appendChild(el("h2", "", "AI가 확인한 답"));
    var ul = el("ul", "");
    list.forEach(function (item) {
      var li = el("li", "");
      li.appendChild(el("span", "ai-badge " + AI_KIND[item.kind][0], AI_KIND[item.kind][1]));
      li.appendChild(document.createTextNode(item.en + " — 쓴 답: " + item.given + " · 단어장 뜻: " + item.expected));
      ul.appendChild(li);
    });
    box.appendChild(ul);
    box.appendChild(el("p", "hint", "AI 인정: AI가 같은 뜻으로 보고 정답으로 친 답 · 부모님 확인 필요: AI에게 묻지 못해 오답으로 친 답"));
    return box;
  }

  var api = {
    render: render,
    nextLesson: nextLesson,
    aiList: aiList,
    extraLines: extraLines,     // 진행도·자동 백업 줄 (문법 결과 화면도 같이 씀, U16·U17)
    celebrate: celebrate,       // 별·색종이 층 (문법 결과 화면도 같이 씀, U4)
    CELEBRATE_MS: CELEBRATE_MS, // 칭찬 층을 지우기까지
    rng: Math.random, // 조각 위치·색 (테스트에서 바꿔 끼운다)
    // 시간 예약 (테스트에서 가짜 시계로 바꿔 끼운다)
    clock: {
      set: function (fn, ms) { return setTimeout(fn, ms); },
      clear: function (id) { clearTimeout(id); }
    }
  };
  return api;
})();
