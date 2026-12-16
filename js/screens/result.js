// 단계 결과 화면 (S9) — 5지선다·어려운 모드 등이 끝나면 보여 준다
// 통과하면 칭찬 친구(js/cheer.js)가 나오고 화면 가득 별·색종이가 떨어지고 2.9초 뒤 사라진다 (단계 통과 40개, 시험 완료 80개. 클릭을 막지 않음, 05 문서 5장)
// 통과: 칭찬 + 처음 열린 단계 안내 + 한 번 더 볼 단어 + 다음 단계 버튼(그 화면이 있을 때만)
// 실패: 틀린 문제와 정답 + [처음부터 다시]
// AI 채점 도우미가 판단한 답이 있으면 "AI가 확인한 답" 칸: AI 인정 / 부모님 확인 필요 (js/ai-check.js)
// params = { bookId, mode, stage, passed, wrongItems, aiItems, newlyOpened, saveMessage }

Screens.result = (function () {
  var STAGE_LABEL = { mcq: "5지선다", hard: "어려운 모드", remove: "제거 단계", write: "주관식" };
  var GIVEN_LABEL = { mcq: "고른 답", remove: "누른 단어" }; // 실패 목록의 "학생 답" 이름표 (그 밖은 "쓴 답")
  // 시험을 다 끝낸 표시: 그 시험의 마지막 단계와 저장된 통과 표시, 글
  var COMPLETE = {
    word: { stage: "hard", key: "hardPassed", text: "단어시험 완료" },
    baekbaek: { stage: "write", key: "writePassed", text: "백백시험 완료" }
  };
  // 통과하면 열리는 다음 단계 (시험마다 다름)
  var NEXT_STAGE = {
    word: { mcq: "hard" },
    baekbaek: { mcq: "remove", remove: "write" }
  };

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

  function render(container, params) {
    var book = Books.find(App.data, params.bookId);
    var timer = null; // 칭찬 층을 지우는 예약 (화면을 떠나면 지운다)
    var cheer = null; // 칭찬 친구들 (시험 완료 때는 차례로 말하는 예약이 있다)
    function leave(screenName, screenParams) {
      if (timer !== null) api.clock.clear(timer);
      if (cheer) cheer.stop();
      if (params.passed) Sound.stop(); // 읽던 칭찬 말을 멈춘다
      App.go(screenName, screenParams);
    }
    var label = STAGE_LABEL[params.stage] || params.stage;
    var next = (NEXT_STAGE[params.mode] || NEXT_STAGE.word)[params.stage];

    var screen = el("div", "screen");
    var box = el("div", "result-box " + (params.passed ? "result-pass" : "result-fail"));

    // 시험 완료 ⭐: 그 시험의 마지막 단계를 통과했고 그 표시가 저장되었을 때 (02 문서 [3], 03 문서 [4])
    var done = COMPLETE[params.mode];
    var completed = params.passed && !!done && params.stage === done.stage && !!book &&
      Progress.of(book, App.data.currentStudentId)[params.mode][done.key];

    // 통과하면 칭찬 친구: 단계 통과는 한 마리, 시험 완료는 다섯 마리가 돌아가며 (js/cheer.js)
    // 소리: 효과음(🎵)으로 축하 음악을 먼저, 발음(🔊)이 켜져 있으면 음악이 끝날 즈음 칭찬 말을 한국어로 읽는다
    if (params.passed && typeof Cheer !== "undefined") {
      var say = function (text, who, onDone) { Sound.cheer(text, who, onDone); };
      cheer = completed
        ? Cheer.all({ data: App.data, book: book ? book.name : "", clock: api.clock, say: say, speakDelay: 1500 })
        : Cheer.one({ data: App.data, stage: label, rng: api.rng, clock: api.clock, say: say, speakDelay: 700 });
      box.appendChild(cheer.node);
    }
    if (params.passed) Sound.effect(completed ? "complete" : "pass");

    var title = el("h1", "", params.passed ? label + " 통과!" : "아쉬워요! 처음부터 다시 해 봐요");
    title.id = "result-title";
    box.appendChild(title);

    if (completed) {
      // 금색 배지 "★ 단어시험 완료" + "단어장 이름 · N번째 클리어 · 12월 13일"
      var complete = el("p", "result-complete result-badge");
      complete.id = "result-complete";
      complete.appendChild(Deco.icon("star", 28));
      complete.appendChild(document.createTextNode(done.text));
      complete.classList.add("complete-pulse");
      box.appendChild(complete);
      var clears = Records.clearDates(App.data, book, App.data.currentStudentId).length;
      var info = el("p", "result-clear-info",
        book.name + " · " + Math.max(clears, 1) + "번째 클리어 · " + Records.dayLabel(new Date().toISOString()));
      info.id = "result-clear-info";
      box.appendChild(info);
    }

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
    var givenLabel = GIVEN_LABEL[params.stage] || "쓴 답"; // 5지선다는 고르고, 제거 단계는 누르고, 주관식은 쓴다
    if (items.length > 0) {
      var wrong = el("div", "result-wrong");
      wrong.id = "result-wrong";
      wrong.appendChild(el("h2", "", params.passed ? "이 단어는 한 번 더 보세요" : "틀린 문제"));
      var list = el("ul", "");
      // 통과 화면의 "한 번 더 보세요"는 같은 단어를 한 번만 (제거 단계는 한 뜻에서 여러 번 틀릴 수 있다)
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
    // 단계 → 화면 이름은 Progress.screenFor (백백 주관식 → 어려운 모드 화면), 그 화면이 이 시험을 지원해야 한다
    var nextScreen = next ? Progress.screenFor(params.mode, next) : null;
    var actions = el("div", "actions");
    // 시험 완료: [다음 과 하러 가기] (같은 시험 종류에서 아직 완료 안 한 다음 과)
    var nextBook = completed ? api.nextLesson(App.data, book) : null;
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
        leave(Progress.screenFor(params.mode, params.stage), { bookId: params.bookId, mode: params.mode });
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

  // 다음에 할 과의 단어장: 이름 끝 과 번호(1~40)가 있는 같은 시험 종류 단어장 가운데 아직 완료하지 않은 것
  // 지금 과보다 뒤 번호 중 가장 앞 → 없으면 앞 번호 중 가장 앞 → 없으면 null
  // 예: 지금 3과, 완료 안 한 과 [1, 5, 7] → 5과 / 지금 7과, [1, 2] → 1과
  function nextLesson(data, book) {
    if (!book || !Screens.home || !Screens.home.lessonOf) return null;
    var current = Screens.home.lessonOf(book.name) || 0;
    var split = Screens.home.splitByLesson(Books.sorted(data, Books.examTypeOf(book.examType)));
    var candidates = Object.keys(split.byLesson)
      .map(Number)
      .filter(function (n) { return split.byLesson[n].id !== book.id && !Screens.home.isDone(split.byLesson[n]); })
      .sort(function (a, b) { return a - b; });
    var after = candidates.filter(function (n) { return n > current; });
    var pick = after.length > 0 ? after[0] : candidates[0];
    return pick === undefined ? null : split.byLesson[pick];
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
    rng: Math.random, // 조각 위치·색 (테스트에서 바꿔 끼운다)
    // 시간 예약 (테스트에서 가짜 시계로 바꿔 끼운다)
    clock: {
      set: function (fn, ms) { return setTimeout(fn, ms); },
      clear: function (id) { clearTimeout(id); }
    }
  };
  return api;
})();
