// 오답노트 화면 (S11) — docs/05_DATA_SCREENS.md 3장
// 많이 틀린 단어 순으로 영어, 뜻, 틀린 횟수, 마지막 틀린 날을 보여 준다 (영어 소문자로 합침).
// 체크한 단어로 [단어시험 단어장으로 만들기] → 단어장 만들기 화면(S2)을 채운 채로 연다 (저장은 사람이).
// 처음에는 위에서 50개까지 체크. 체크가 5개보다 적으면 만들 수 없다 (결정 K). 계산은 Records.wrongNote
// 위에 [단어] [문법·영작] 탭 (U4, 08 문서 8장). 문법·영작 칸: 단원별로 틀린 문제(오답 목록)와 [오답 다시 풀기]
//   오답 다시 풀기는 그 단원 오답 목록에서만 최대 10문제. 맞히면 목록에서 지운다 (js/grammar.js)
//   고난이도 틀린 문제(U6, 08 문서 11장)는 같은 단원 칸 안에 "고난이도 틀린 문제"로 따로 모으고 [고난이도 오답 다시 풀기]도 따로
//   종합 시험 틀린 문제(U8, 08 문서 13장)도 그 문제의 단원 칸 안에 "종합 틀린 문제"로 따로 모으고 [종합 오답 다시 풀기]도 따로
// 오답 졸업(U15, 02 문서 "오답 졸업"): 졸업한 단어는 표에서 빠지고(틀린 횟수는 졸업 뒤부터), 단어 칸 위에 "오답에서 졸업한 단어 N개"
// [과학] 탭 (SC5, docs/science/S4 5장): 레슨마다 틀린 문제(오답 목록)와 정답·해설, [오답 다시 풀기 (최대 10문제)]
//   맞히면 오답 목록에서 빠진다(오답 졸업). 출제 기록은 바꾸지 않는다 (js/science-quiz.js)
//   (SC7, S4 7장) 종합 시험에서 틀린 문제는 그 문제의 중단원 칸에 따로: 👑 "Ⅰ-1 물질의 특성 · 종합 시험" · [종합 오답 다시 풀기 (N문제)]
//   순서는 목차 순서: 중단원의 레슨 칸들 다음에 그 중단원의 종합 칸
// params = { tab: "word" | "grammar" | "science", checked(단어 칸: 체크해 둘 영어 목록) }

Screens.wrongNote = (function () {
  var FIRST_CHECKED = 50; // 처음 체크해 두는 개수 (한 단어장 권장 개수)
  var MIN_WORDS = 5;      // 단어장 최소 단어 수 (Rules.countCheck와 같음)
  var MAX_WORDS = 100;    // 단어장 최대 단어 수 (Rules.countCheck와 같음)
  var HEADERS = ["고르기", "영어", "뜻", "틀린 횟수", "마지막 틀린 날"];
  var TABS = [{ id: "word", label: "단어" }, { id: "grammar", label: "문법·영작" }, { id: "science", label: "과학" }];

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  // 그 수준(기본·고난이도)의 오답 목록에 있는 문제 (겹친 id와 지금 문제은행에 없는 id는 뺀다)
  function wrongQuestions(u, studentId, level) {
    var seen = {};
    var questions = [];
    Grammar.wrongOf(App.data, studentId, u.id, level).forEach(function (id) {
      var q = seen[id] ? null : Grammar.questionIn(u, id, level);
      seen[id] = true;
      if (q) questions.push(q);
    });
    return questions;
  }

  // 단원마다 오답 목록의 문제. 남는 문제가 없는 단원은 뺀다
  // 예: be동사 단원 오답 ["m1-g01-mc03", "m1-g01-mc03", "없는id"] → [{ unit: be동사, questions: [mc03 문제], advanced: [], final: [] }]
  //     고난이도 오답 ["m1-g01-amc02"]만 있으면 → [{ unit: be동사, questions: [], advanced: [amc02 문제], final: [] }]
  //     종합 오답 ["m1-g01-fmc04"]만 있으면 → [{ unit: be동사, questions: [], advanced: [], final: [fmc04 문제] }]
  function grammarGroups() {
    var studentId = App.data.currentStudentId;
    var groups = [];
    Grammar.allUnits().forEach(function (u) {
      var questions = wrongQuestions(u, studentId, "basic");
      var advanced = wrongQuestions(u, studentId, "advanced");
      var fin = wrongQuestions(u, studentId, "final");
      if (questions.length > 0 || advanced.length > 0 || fin.length > 0) {
        groups.push({ unit: u, questions: questions, advanced: advanced, final: fin });
      }
    });
    return groups;
  }

  // 틀린 문제 수 모두 더하기 (기본 + 고난이도 + 종합)
  // 예: [{ questions: [3개], advanced: [1개], final: [2개] }, { questions: [2개], advanced: [], final: [] }] → 8
  function questionCount(groups) {
    return groups.reduce(function (n, g) { return n + g.questions.length + g.advanced.length + g.final.length; }, 0);
  }

  // 단원 칸 안의 따로 모은 틀린 문제 (고난이도·종합): 아이콘 · "고난이도 틀린 문제 N개" · [고난이도 오답 다시 풀기 (N문제)] · 문제 목록
  function levelSection(u, questions, level) {
    var adv = level === "advanced";
    var name = adv ? "고난이도" : "종합";
    var box = el("div", adv ? "wrong-advanced" : "wrong-advanced wrong-final");
    box.setAttribute("data-level", level);
    var head = el("div", "wrong-unit-head wrong-advanced-head");
    var title = el("h3", "wrong-advanced-title");
    title.appendChild(Deco.icon(adv ? "trophy" : "crown", 24));
    title.appendChild(document.createTextNode(name + " 틀린 문제 " + questions.length + "개"));
    head.appendChild(title);
    var btn = el("button", "btn btn-primary " + (adv ? "btn-unit-adv-retry" : "btn-unit-final-retry"),
      name + " 오답 다시 풀기 (" + Math.min(questions.length, Grammar.RETRY_MAX) + "문제)");
    btn.addEventListener("click", function () {
      App.go("grammarTest", { unitId: u.id, retry: true, level: level, from: "wrongNote" });
    });
    head.appendChild(btn);
    box.appendChild(head);
    box.appendChild(questionList(questions, adv ? "wrong-advanced-questions" : "wrong-final-questions"));
    return box;
  }

  // 틀린 문제 목록: 문제마다 유형 · 문제 · 정답(영작은 모범답안) · 해설
  function questionList(questions, className) {
    var list = el("ol", "review-list " + className);
    questions.forEach(function (q) {
      var li = el("li", "review-item review-wrong");
      li.setAttribute("data-question", q.id);
      var top = el("div", "review-head");
      top.appendChild(el("span", "review-type", Grammar.TYPE_LABEL[q.type]));
      li.appendChild(top);
      li.appendChild(Screens.grammarTest.questionView(q, false));
      li.appendChild(el("p", "review-answer", (q.type === "writing" ? "모범답안: " : "정답: ") + Grammar.answerText(q)));
      if (q.explanation) li.appendChild(el("p", "review-explain", "해설: " + q.explanation));
      list.appendChild(li);
    });
    return list;
  }

  // 레슨마다 과학 오답 목록의 문제 (SC5) + 중단원마다 종합 오답 (SC7). 남는 문제가 없는 칸은 뺀다
  // 예: 견본 레슨 오답 ["…-mc04", "…-ox02"] → [{ lesson: 견본, questions: [mc04, ox02] }]
  //     Ⅰ-1 종합 오답 ["s2-1-1-fmc04"] → [{ finalChapter: Ⅰ-1 중단원, questions: [fmc04] }]
  function scienceGroups() {
    var studentId = App.data.currentStudentId;
    var groups = [];
    Science.allChapters().forEach(function (x) {
      Science.lessons(x.chapter).filter(Science.isOpen).forEach(function (l) {
        var questions = ScienceQuiz.wrongOf(App.data, studentId, l.id);
        if (questions.length > 0) groups.push({ lesson: l, questions: questions });
      });
      var fin = ScienceQuiz.finalWrongOf(App.data, studentId, x.chapter.id);
      if (fin.length > 0) groups.push({ finalChapter: x.chapter, questions: fin });
    });
    return groups;
  }

  // [과학] 칸: 틀린 문제가 있는 레슨마다 이름 · 틀린 문제 수 · [오답 다시 풀기] · 틀린 문제와 정답·해설
  function renderScience(screen, groups) {
    if (groups.length === 0) {
      screen.appendChild(el("p", "empty", "아직 틀린 과학 문제가 없어요"));
      return;
    }
    var anyFinal = groups.some(function (g) { return !!g.finalChapter; });
    screen.appendChild(el("p", "hint", "과학 시험에서 틀린 문제가 레슨별로 모여요. [오답 다시 풀기]에서 맞히면 여기서 지워져요." +
      (anyFinal ? " 종합 시험에서 틀린 문제는 중단원마다 따로 모여요." : "")));
    var area = el("div", "wrong-units");
    area.id = "science-wrong-lessons";
    groups.forEach(function (g) {
      var fin = g.finalChapter || null; // 종합 시험에서 틀린 문제 칸 (SC7)
      var section = el("section", "wrong-unit" + (fin ? " science-wrong-final" : ""));
      section.setAttribute(fin ? "data-final-chapter" : "data-lesson", fin ? fin.id : g.lesson.id);
      var head = el("div", "wrong-unit-head");
      var name = el("h2", "", fin ? "" : Science.lessonLabel(g.lesson.id));
      if (fin) {
        name.appendChild(Deco.icon("crown", 28));
        name.appendChild(document.createTextNode(Science.chapterShortLabel(fin.id) + " · 종합 시험"));
      }
      head.appendChild(name);
      head.appendChild(el("span", "wrong-unit-count", (fin ? "종합 틀린 문제 " : "틀린 문제 ") + g.questions.length + "개"));
      var retryBtn = el("button", "btn btn-primary btn-science-retry",
        (fin ? "종합 " : "") + "오답 다시 풀기 (" + Math.min(g.questions.length, ScienceQuiz.RETRY_MAX) + "문제)");
      retryBtn.addEventListener("click", function () {
        App.go("scienceTest", fin ? { level: "final", chapterId: fin.id, retry: true }
          : { lessonId: g.lesson.id, retry: true, from: "wrongNote" });
      });
      head.appendChild(retryBtn);
      section.appendChild(head);
      var list = el("ol", "review-list science-wrong-questions");
      g.questions.forEach(function (q) {
        // 오답노트에서는 보기를 문제은행 순서 그대로 보여 준다 (섞지 않는다)
        var item = q.type === "mc" ? { question: q, options: q.options.slice(), answer: q.answer } : { question: q };
        var li = el("li", "review-item review-wrong");
        li.setAttribute("data-question", q.id);
        var top = el("div", "review-head");
        top.appendChild(el("span", "review-type", ScienceQuiz.TYPE_LABEL[q.type] || ""));
        if (q.star === true) top.appendChild(el("span", "sq-star-badge", "⭐ 시험 단골"));
        li.appendChild(top);
        li.appendChild(Screens.scienceTest.questionView(q, false));
        if (q.type === "mc") {
          var opts = el("ol", "sq-review-options");
          q.options.forEach(function (o, k) {
            opts.appendChild(el("li", "sq-review-option" + (k === q.answer ? " is-answer" : ""), ScienceQuiz.CIRCLED[k] + " " + o));
          });
          li.appendChild(opts);
        }
        li.appendChild(el("p", "review-answer", "정답: " + ScienceQuiz.answerText(item)));
        if (q.explanation) {
          var ex = el("p", "review-explain");
          ex.appendChild(document.createTextNode("해설: "));
          Screens.scienceCards.appendMarked(ex, q.explanation);
          li.appendChild(ex);
        }
        list.appendChild(li);
      });
      section.appendChild(list);
      area.appendChild(section);
    });
    screen.appendChild(area);
  }

  // 아직 판정하지 않은 채점 보류 문제 수 (모든 문법 기록). 예: 보류 2개 시험 + 보류 1개 시험 → 3
  function pendingTotal() {
    return Records.grammarList(App.data).reduce(function (n, r) { return n + (r.pending || 0); }, 0);
  }

  // [문법·영작] 칸: 틀린 문제가 있는 단원마다 제목 · 틀린 문제 수 · [오답 다시 풀기] · 틀린 문제와 정답·해설
  // 채점 보류(영작)는 판정 전에는 오답이 아니라서, 남아 있으면 위에 한 줄로 알린다
  function renderGrammar(screen, groups) {
    var pending = pendingTotal();
    if (pending > 0) {
      var note = el("p", "wrong-pending-note", "채점 보류 " + pending + "문제는 부모님이 [틀림]으로 판정하면 여기에 모여요 ([기록] → [문법])");
      note.id = "wrong-pending-note";
      screen.appendChild(note);
    }
    if (groups.length === 0) {
      screen.appendChild(el("p", "empty", "아직 틀린 문법 문제가 없어요"));
      return;
    }
    var anyAdvanced = groups.some(function (g) { return g.advanced.length > 0; });
    var anyFinal = groups.some(function (g) { return g.final.length > 0; });
    var apart = (anyAdvanced ? ["고난이도"] : []).concat(anyFinal ? ["종합 시험"] : []);
    screen.appendChild(el("p", "hint", "문법 시험에서 틀린 문제가 단원별로 모여요. [오답 다시 풀기]에서 맞히면 여기서 지워져요." +
      (apart.length > 0 ? " " + apart.join("·") + " 틀린 문제는 단원 칸 안에 따로 모여요." : "")));
    var area = el("div", "wrong-units");
    area.id = "wrong-units";
    groups.forEach(function (g) {
      var u = g.unit;
      var section = el("section", "wrong-unit");
      section.setAttribute("data-unit", u.id);
      var head = el("div", "wrong-unit-head");
      head.appendChild(el("h2", "", Grammar.unitLabel(u.id)));
      if (g.questions.length > 0) {
        head.appendChild(el("span", "wrong-unit-count", "틀린 문제 " + g.questions.length + "개"));
        var retryBtn = el("button", "btn btn-primary btn-unit-retry",
          "오답 다시 풀기 (" + Math.min(g.questions.length, Grammar.RETRY_MAX) + "문제)");
        retryBtn.addEventListener("click", function () {
          App.go("grammarTest", { unitId: u.id, retry: true, from: "wrongNote" });
        });
        head.appendChild(retryBtn);
      }
      section.appendChild(head);
      if (g.questions.length > 0) section.appendChild(questionList(g.questions, "wrong-questions"));
      // 고난이도 틀린 문제 (U6)·종합 틀린 문제 (U8): 같은 단원 칸 안에 따로
      if (g.advanced.length > 0) section.appendChild(levelSection(u, g.advanced, "advanced"));
      if (g.final.length > 0) section.appendChild(levelSection(u, g.final, "final"));
      area.appendChild(section);
    });
    screen.appendChild(area);
  }

  // params.checked(없어도 됨): 체크해 둘 영어(소문자) 목록 — 단어장 만들기에서 [취소]로 돌아올 때
  function render(container, params) {
    var opts = params || {};
    var preset = Array.isArray(opts.checked) ? opts.checked : null;
    var screen = el("div", "screen wrong-note-screen");

    var topBar = el("div", "top-bar");
    var homeBtn = el("button", "btn", "홈으로");
    homeBtn.id = "btn-home";
    homeBtn.addEventListener("click", function () { App.go("home"); });
    topBar.appendChild(homeBtn);
    topBar.appendChild(el("h1", "select-title", "오답노트"));
    screen.appendChild(topBar);
    container.appendChild(screen);

    var entries = Records.wrongNote(App.data);
    var withGrammar = Screens.records.hasGrammar();
    var withScience = Screens.records.hasScience();
    if (withGrammar || withScience) {
      var groups = withGrammar ? grammarGroups() : [];
      var grammarCount = questionCount(groups);
      var sGroups = withScience ? scienceGroups() : [];
      var scienceCount = sGroups.reduce(function (n, g) { return n + g.questions.length; }, 0);
      // 탭을 정하지 않고 열면(홈 [오답노트]) 틀린 단어가 없을 때 틀린 문제가 있는 칸부터 ([문법·영작] → [과학])
      var tab = Screens.records.pickTab(opts.tab, entries.length, grammarCount, scienceCount);
      if ((tab === "grammar" && !withGrammar) || (tab === "science" && !withScience)) tab = "word";
      var tabs = [{ id: "word", label: TABS[0].label, count: entries.length }];
      if (withGrammar) tabs.push({ id: "grammar", label: TABS[1].label, count: grammarCount });
      if (withScience) tabs.push({ id: "science", label: TABS[2].label, count: scienceCount });
      screen.appendChild(Screens.records.tabBar("wrong-tabs", tabs, tab, function (t) { App.go("wrongNote", { tab: t }); }));
      if (tab === "grammar") {
        renderGrammar(screen, groups);
        return;
      }
      if (tab === "science") {
        renderScience(screen, sGroups);
        return;
      }
    }

    var graduatedCount = Records.graduatedCount(App.data);
    if (graduatedCount > 0) {
      var grad = el("p", "wrong-graduated", "🎓 오답에서 졸업한 단어 " + graduatedCount + "개");
      grad.id = "wrong-graduated";
      screen.appendChild(grad);
    }

    if (entries.length === 0) {
      screen.appendChild(el("p", "empty", graduatedCount > 0 ? "남은 틀린 단어가 없어요" : "아직 틀린 단어가 없어요"));
      return;
    }

    // 만들기 버튼 줄 (표 위에, 단어가 많아도 늘 보이게)
    var bar = el("div", "wrong-note-bar");
    var makeWord = el("button", "btn btn-primary", "단어시험 단어장으로 만들기");
    makeWord.id = "btn-make-word";
    var guide = el("span", "make-guide", "");
    guide.id = "make-guide";
    bar.appendChild(makeWord);
    bar.appendChild(guide);
    screen.appendChild(bar);

    var table = el("table", "records-table wrong-table");
    table.id = "wrong-table";
    var headRow = el("tr");
    HEADERS.forEach(function (h) { headRow.appendChild(el("th", "", h)); });
    var thead = el("thead");
    thead.appendChild(headRow);
    table.appendChild(thead);
    var tbody = el("tbody");
    var checks = entries.map(function (e, i) {
      var tr = el("tr");
      var pick = el("td");
      var cb = el("input");
      cb.type = "checkbox";
      cb.checked = preset ? preset.indexOf(e.en.toLowerCase()) >= 0 : i < FIRST_CHECKED;
      cb.setAttribute("aria-label", e.en + " 고르기");
      pick.appendChild(cb);
      tr.appendChild(pick);
      [e.en, e.meaning, e.count + "번", Records.dayLabel(e.lastAt)].forEach(function (text) { tr.appendChild(el("td", "", text)); });
      tbody.appendChild(tr);
      return cb;
    });
    table.appendChild(tbody);
    screen.appendChild(table);

    function checkedEntries() {
      return entries.filter(function (e, i) { return checks[i].checked; });
    }

    // 체크 수에 따라 버튼을 막거나 푼다
    function update() {
      var n = checkedEntries().length;
      var message = n < MIN_WORDS ? "틀린 단어가 5개 이상이면 만들 수 있어요"
        : n > MAX_WORDS ? "100개까지 고를 수 있어요" : "";
      makeWord.disabled = message !== "";
      guide.textContent = message;
    }

    function make() {
      App.go("bookEdit", {
        prefill: {
          name: "오답노트 " + Records.dayLabel(api.now().toISOString()),
          text: Records.bookText(checkedEntries())
        },
        // [취소]하면 오답노트로, 체크한 것 그대로
        back: { screen: "wrongNote", params: { checked: checkedEntries().map(function (e) { return e.en.toLowerCase(); }) } }
      });
    }

    tbody.addEventListener("change", update);
    makeWord.addEventListener("click", make);
    update();
  }

  var api = {
    render: render,
    now: function () { return new Date(); } // 새 단어장 이름의 날짜 (테스트에서 바꿔 끼울 수 있다)
  };
  return api;
})();
