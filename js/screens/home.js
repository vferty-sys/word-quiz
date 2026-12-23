// 홈 화면 (S1)
// 제목 아래 단어시험 칸 하나 (U1, 2026-12-18: 백백시험 칸을 없앴다. 옛 백백시험 단어장은 단어시험 단어장으로 바뀌어 이 칸에 보인다)
// 칸 안 (U2, 07 문서 4장): [+ 새 단어장], 학년 탭 6개(중1~고3, 완료 과 수), 고른 학년의 5×8 과 상자, 학년 요약 줄,
//   그 학년의 과 없는 단어장 카드("그 밖의 단어장": 이름, 단어 수, [고치기]). 과 상자·카드를 누르면 시험 선택(S3)
//   요약 줄 아래 CSV 줄 (U3, 07 문서 5장): [CSV로 한 번에 넣기](S14) · CSV로 내보내기 [중1](보는 학년) [전체]
//   과 상자의 고치기는 시험 선택 화면 위쪽 [고치기]. 처음 열면 마지막으로 본 학년 탭(처음이면 중1)
// 단어시험 칸 옆에 문법 칸 (U4, 08 문서 6장): 학년 탭(문제은행이 없는 학년은 "준비 중"), 그 학년 단원 목록, 요약 줄
//   단원 줄을 누르면 개념 카드(S15). 시험을 본 단원은 [바로 시험]으로 개념 카드를 건너뛴다
// 제목 아래 [기록] [오답노트] [백업] [설정] 버튼 줄 (11단계, 설정은 AI 채점 도우미). 제목 줄 오른쪽에 🔊 발음 / 🎵 효과음 켜기·끄기 (12단계)
// 옛 자료를 바꾼 뒤 처음 열면 맨 위에 안내 한 번 (U1 바꾼 백백시험 단어장, U2 중1로 옮김, U4 문법 칸, 바꾸기 전 자료 백업 받기, [알겠어요])
// 문법 칸 다음에 과학 칸 (SC2, docs/science/S1 3장·S2): 학년 탭(과학 자료가 있는 중2만, 다른 학년은 "준비 중"), 교과서 차례 안내, 대단원 줄 8개, 요약 줄
//   대단원 줄을 누르면 과학 단원 화면(S20: 중단원·레슨 목록). 넓은 화면에서는 단어·문법 칸 아래 한 줄을 다 쓴다
// 제목 줄 아래 진행도 막대 (U17, js/rewards.js): "🎁 선물까지 12 / 20칸" + 끝에 선물 상자. 상자가 있으면 [선물 상자 열기] → 캡슐 뽑기(S19)

Screens.home = {
  // 오른쪽 위 켜기·끄기: 설정 이름, 버튼 id, 켜짐·꺼짐 글자 (누르면 바로 저장)
  TOGGLES: [
    { key: "ttsOn", id: "btn-tts", on: "발음 켜짐", off: "발음 꺼짐", iconOn: "speaker", iconOff: "speakerOff" },
    { key: "soundOn", id: "btn-sound", on: "효과음 켜짐", off: "효과음 꺼짐", iconOn: "music", iconOff: "musicOff" }
  ],
  // 칸 위로 얼굴을 내민 친구 (Cheer.FRIENDS 번호): 단어 칸 서진, 문법 칸 도윤, 과학 칸 하린
  PEEK: 2,
  GRAMMAR_PEEK: 4,
  SCIENCE_PEEK: 1,
  // 홈 인사말 (날마다 바뀐다). 단어장이 없으면 NO_BOOK_LINE
  GREETINGS: [
    "오늘도 한 과씩 끝내 보자! 어떤 과부터 할래?",
    "조금씩 매일 하는 게 제일 세. 오늘도 가 보자!",
    "헷갈린 단어는 오답노트에 다 모여 있어!",
    "어제 본 단어, 오늘 한 번 더 보면 확실히 외워져!",
    "5분만 해도 충분해. 가볍게 시작하자!"
  ],
  NO_BOOK_LINE: "단어장을 하나 만들고 같이 시작해 보자!",
  // 버튼 줄: [화면 이름, 버튼 id, 글자]. 그 화면이 없으면 버튼을 그리지 않는다
  ACTIONS: [["records", "btn-records", "기록"], ["wrongNote", "btn-wrong-note", "오답노트"], ["backup", "btn-backup", "백업"], ["settings", "btn-settings", "설정"]],

  // 오늘 (테스트에서 바꿔 끼울 수 있다)
  now: function () { return new Date(); },
  // 전체 랜덤 시험에서 단어를 뽑을 때 쓰는 난수 (테스트에서 바꿔 끼울 수 있다, U14)
  rng: Math.random,

  // 홈 백업 안내 (05 문서 1장): { text, warn(노란 상자) } 또는 null(안내 없음)
  // 예: 단어장 있음 + 백업 없음 → { "아직 백업한 적이 없어요. …", warn: true }
  //     8일 전 → { "마지막 백업이 8일 전이에요. …", warn: true }, 2일 전 → { "마지막 백업: 11월 27일", warn: false }
  //     단어장도 백업도 없음 → null
  backupNotice: function (data, now) {
    var DAY_MS = 24 * 60 * 60 * 1000;
    var please = "[백업]에서 파일로 저장해 주세요";
    if (!data.lastBackupAt) {
      return data.books.length > 0 ? { text: "아직 백업한 적이 없어요. " + please, warn: true } : null;
    }
    var elapsed = now.getTime() - new Date(data.lastBackupAt).getTime();
    // 오늘보다 뒤이거나 읽을 수 없는 날짜(PC 시계가 틀림 등)는 알 수 없는 것으로 보고 다시 백업하게 한다
    if (isNaN(elapsed) || elapsed < 0) return { text: "마지막 백업 날짜를 알 수 없어요. " + please, warn: true };
    if (elapsed > 7 * DAY_MS) {
      return { text: "마지막 백업이 " + Math.floor(elapsed / DAY_MS) + "일 전이에요. " + please, warn: true };
    }
    return { text: "마지막 백업: " + Records.dayLabel(data.lastBackupAt), warn: false };
  },

  render: function (container) {
    var screen = document.createElement("div");
    screen.className = "screen home-screen";

    // 제목 줄: 왼쪽 제목, 오른쪽 🔊 발음 / 🎵 효과음 켜기·끄기 (05 문서 5장)
    var titleRow = document.createElement("div");
    titleRow.className = "home-title-row";
    var title = document.createElement("h1");
    title.textContent = "배움 다락방";
    titleRow.appendChild(title);
    var toggles = document.createElement("div");
    toggles.className = "home-toggles";
    Screens.home.TOGGLES.forEach(function (t) {
      var on = !!App.data.settings[t.key];
      var btn = document.createElement("button");
      btn.id = t.id;
      btn.className = "btn btn-toggle" + (on ? "" : " off");
      btn.appendChild(Deco.icon(on ? t.iconOn : t.iconOff, 22));
      btn.appendChild(document.createTextNode(on ? t.on : t.off));
      btn.addEventListener("click", function () {
        var saved = App.changeAndSave(function () { App.data.settings[t.key] = !App.data.settings[t.key]; });
        if (saved) {
          App.go("home");
          return;
        }
        var message = screen.querySelector("#settings-message") || document.createElement("p");
        message.id = "settings-message";
        message.className = "notice";
        message.textContent = App.saveFailMessage();
        titleRow.insertAdjacentElement("afterend", message);
      });
      toggles.appendChild(btn);
    });
    titleRow.appendChild(toggles);
    screen.appendChild(titleRow);

    if (App.upgradeNotice) screen.appendChild(Screens.home.upgradeBox(App.upgradeNotice));
    screen.appendChild(Screens.home.rewardBar());

    // 인사 칸: 친구 얼굴 줄 + 오늘의 인사 말풍선 + [기록] [오답노트] [백업] [설정] (진행 요약은 U2부터 과 상자 아래)
    var hero = document.createElement("section");
    hero.className = "home-hero";
    var faces = document.createElement("div");
    faces.className = "hero-faces";
    Cheer.FRIENDS.forEach(function (f, i) { faces.appendChild(Deco.face(i, 92)); });
    hero.appendChild(faces);
    var heroText = document.createElement("div");
    heroText.className = "hero-text";
    var who = Deco.dayIndex(Screens.home.now(), Cheer.FRIENDS.length);
    var line = App.data.books.length === 0
      ? Screens.home.NO_BOOK_LINE
      : Screens.home.GREETINGS[Deco.dayIndex(Screens.home.now(), Screens.home.GREETINGS.length)];
    var greet = Deco.bubble(Cheer.FRIENDS[who].name + ": " + line, "hero-bubble");
    greet.id = "home-greeting";
    heroText.appendChild(greet);
    hero.appendChild(heroText);

    var actions = document.createElement("div");
    actions.className = "home-actions";
    Screens.home.ACTIONS.forEach(function (a) {
      if (!Object.prototype.hasOwnProperty.call(Screens, a[0])) return;
      var btn = document.createElement("button");
      btn.id = a[1];
      btn.className = "btn";
      btn.textContent = a[2];
      if (a[0] === "settings" && typeof SettingsLock !== "undefined" && SettingsLock.isSet()) {
        btn.className = "btn btn-icon"; // 잠긴 설정은 자물쇠 표시
        btn.textContent = "";
        btn.appendChild(Deco.icon("lock", 16));
        btn.appendChild(document.createTextNode(a[2]));
      }
      btn.addEventListener("click", function () { App.go(a[0]); });
      actions.appendChild(btn);
    });
    hero.appendChild(actions);
    screen.appendChild(hero);

    var backup = Screens.home.backupNotice(App.data, Screens.home.now());
    if (backup) {
      var backupEl = document.createElement("p");
      backupEl.id = "backup-notice";
      backupEl.className = backup.warn ? "notice" : "backup-last";
      backupEl.textContent = backup.text;
      screen.appendChild(backupEl);
    }

    var notices = [Screens.home.noticeFor(App.loadProblem, App.safeToSave)];
    if (Sound.status() === "none") notices.push("영어 음성을 찾지 못했어요");
    notices.forEach(function (text) {
      if (!text) return;
      var notice = document.createElement("p");
      notice.className = "notice";
      notice.textContent = text;
      screen.appendChild(notice);
    });

    var columns = document.createElement("div");
    var grammar = Screens.home.hasGrammar();
    columns.className = "home-columns" + (grammar ? " two" : "");
    columns.appendChild(Screens.home.column(Books.EXAM_TITLE));
    if (grammar) columns.appendChild(Screens.home.grammarColumn());
    if (Screens.home.hasScience()) columns.appendChild(Screens.home.scienceColumn());
    screen.appendChild(columns);

    var credit = document.createElement("p");
    credit.className = "credit";
    credit.textContent = "캐릭터 그림: Notionists by Zoish (CC0 1.0)";
    screen.appendChild(credit);

    container.appendChild(screen);
  },

  // 지금 보이는 학년 탭: 이 창에서만 기억한 학년(저장하지 못했을 때) → 마지막으로 본 학년(settings.lastGrade) → 중1
  grade: null,
  currentGrade: function () {
    if (Books.isGrade(Screens.home.grade)) return Screens.home.grade;
    var last = App.data && App.data.settings ? App.data.settings.lastGrade : null;
    return Books.isGrade(last) ? last : Books.DEFAULT_GRADE;
  },

  // 학년 탭을 고른다: 마지막으로 본 학년을 저장하고 다시 그린다. 저장하지 못하면 이 창에서만 기억한다
  selectGrade: function (grade) {
    var saved = App.changeAndSave(function () { App.data.settings.lastGrade = grade; });
    Screens.home.grade = saved ? null : grade;
    App.go("home");
  },

  // 그 학년의 과별 단어장 { 3: book, ... }. 한 칸에 여럿이면(생기면 안 됨) 가장 새것 (Books.lessonBooks)
  lessonBooks: function (data, grade) {
    return Books.lessonBooks(data, grade);
  },

  // 그 학년의 과 없는 단어장 ("그 밖의 단어장"), 새로 만든 것이 먼저
  otherBooks: function (data, grade) {
    return Books.sorted(data).filter(function (book) { return book.grade === grade && !Books.isLesson(book.lesson); });
  },

  // 학년 진행: 과 상자에 있는 단어장 가운데 완료·진행 중 수
  // 예: 중1에 1과(완료), 2과(진행 중), 3과(아직) → { done: 1, doing: 1 }
  gradeProgress: function (data, grade) {
    var byLesson = Screens.home.lessonBooks(data, grade);
    var count = { done: 0, doing: 0 };
    Object.keys(byLesson).forEach(function (n) {
      var book = byLesson[n];
      if (Screens.home.isDone(book)) count.done++;
      else if (Progress.hasAny(book, data.currentStudentId)) count.doing++;
    });
    return count;
  },

  // 학년 요약 한 줄 (과 상자 아래, 07 문서 4장). 남은 과 = 40 − 완료 − 진행 중
  // 예: 중1에 완료 12과, 진행 중 3과 → "중1 완료 12과 · 진행 중 3과 · 남은 과 25과"
  summary: function (data, grade) {
    var count = Screens.home.gradeProgress(data, grade);
    return Books.gradeLabel(grade) + " 완료 " + count.done + "과 · 진행 중 " + count.doing + "과 · 남은 과 " +
      (Books.LESSON_COUNT - count.done - count.doing) + "과";
  },

  // 단어시험 칸: 제목, [+ 새 단어장], 학년 탭, 그 학년의 과 상자와 요약, 그 밖의 단어장 카드
  // 예: column("단어시험") → h2 "단어시험", #btn-new-word, #grade-tabs, .lesson-grid(40칸), #lesson-summary
  column: function (title) {
    var grade = Screens.home.currentGrade();
    var column = document.createElement("div");
    column.className = "book-column";
    column.setAttribute("data-exam", "word");

    var peek = Deco.face(Screens.home.PEEK, 88);
    peek.classList.add("column-peek");
    column.appendChild(peek);

    var heading = document.createElement("h2");
    heading.textContent = title;
    column.appendChild(heading);

    var newBtn = document.createElement("button");
    newBtn.id = "btn-new-word";
    newBtn.className = "btn btn-primary btn-icon";
    newBtn.appendChild(Deco.icon("plus", 20));
    newBtn.appendChild(document.createTextNode("새 단어장"));
    newBtn.addEventListener("click", function () { App.go("bookEdit", { prefill: { grade: grade } }); });
    column.appendChild(newBtn);

    column.appendChild(Screens.home.gradeTabs(App.data, grade));
    column.appendChild(Screens.home.lessonGrid(grade, Screens.home.lessonBooks(App.data, grade)));

    var summary = document.createElement("p");
    summary.id = "lesson-summary";
    summary.className = "lesson-summary";
    summary.textContent = Screens.home.summary(App.data, grade);
    column.appendChild(summary);
    if (Object.prototype.hasOwnProperty.call(Screens, "csvImport")) column.appendChild(Screens.home.csvRow(grade));
    column.appendChild(Screens.home.specialBox());

    var others = Screens.home.otherBooks(App.data, grade);
    if (others.length > 0) {
      var othersTitle = document.createElement("h3");
      othersTitle.className = "lesson-others-title";
      othersTitle.textContent = "그 밖의 단어장";
      column.appendChild(othersTitle);
      var list = document.createElement("div");
      list.className = "book-list";
      others.forEach(function (book) { list.appendChild(Screens.home.card(book)); });
      column.appendChild(list);
    }
    return column;
  },

  // 과 상자 아래 새 칸 (U14, 02 문서 "오답 시험·전체 랜덤 시험"): 학년 탭과 상관없이 모든 학년 1~40과 단어로 보는 시험 2개
  // 버튼 아래 작은 글: 보던 묶음이 있으면 "이어서 하기 · 단어 30개 · 어려운 모드 차례",
  //   없으면 "틀린 단어 12개 · 많이 틀린 순 12개" / "1~40과 단어 245개 · 무작위 30개"
  //   쓸 단어가 5개보다 적으면 누를 수 없고 "틀린 단어가 5개 이상 있어야 해요"
  // 진행도 막대 (U17, 05 문서 "진행도·선물 뽑기"): 막대 + "12 / 20칸" + 선물 상자 버튼
  // 상자가 있으면 반짝이는 [선물 상자 열기 ×N] → 캡슐 뽑기 화면. 선물을 아직 안 적었으면 부모님께 부탁하는 안내
  // 상자가 없으면 상자는 잠겨 있고 "N칸 남았어요". 막대 옆에 오늘 채운 칸 "오늘 3 / 10칸" (하루 한도)
  rewardBar: function () {
    var v = Rewards.view(App.data, App.data.currentStudentId);
    var bar = document.createElement("section");
    bar.id = "reward-bar";
    bar.className = "reward-bar";
    var label = document.createElement("span");
    label.className = "reward-label";
    label.textContent = "🎁 선물까지";
    bar.appendChild(label);
    var track = document.createElement("div");
    track.className = "reward-track";
    track.setAttribute("role", "progressbar");
    track.setAttribute("aria-valuemin", "0");
    track.setAttribute("aria-valuemax", String(v.goal));
    track.setAttribute("aria-valuenow", String(v.points));
    var fill = document.createElement("div");
    fill.className = "reward-fill";
    fill.style.width = Math.round(v.points * 100 / v.goal) + "%";
    track.appendChild(fill);
    bar.appendChild(track);
    var countEl = document.createElement("span");
    countEl.id = "reward-count";
    countEl.className = "reward-count";
    countEl.textContent = v.points + " / " + v.goal + "칸";
    bar.appendChild(countEl);
    // 하루 한도 (오늘 채운 칸 / 하루 한도, 05 문서 "진행도·선물 뽑기"). 다 채우면 "내일 또"
    var todayEl = document.createElement("span");
    todayEl.id = "reward-today";
    todayEl.className = "reward-today" + (v.today >= v.limit ? " full" : "");
    todayEl.textContent = v.today >= v.limit ? "오늘 " + v.limit + "칸 다 채움 · 내일 또" : "오늘 " + v.today + " / " + v.limit + "칸";
    bar.appendChild(todayEl);
    var gift = document.createElement("button");
    gift.id = "btn-gift";
    gift.className = "btn gift-btn" + (v.boxes > 0 ? " ready" : "");
    var giftIcon = document.createElement("span");
    giftIcon.className = "gift-icon";
    giftIcon.textContent = "🎁";
    gift.appendChild(giftIcon);
    gift.appendChild(document.createTextNode(v.boxes > 0
      ? "선물 상자 열기" + (v.boxes > 1 ? " ×" + v.boxes : "")
      : v.left + "칸 남았어요"));
    gift.disabled = v.boxes === 0;
    var message = document.createElement("p");
    message.id = "gift-message";
    message.className = "gift-message";
    gift.addEventListener("click", function () {
      if (!Rewards.prizesReady(App.data)) {
        message.textContent = "선물 상자가 있어요! 부모님이 [설정]에서 선물을 " + Rewards.MIN_PRIZES + "개 이상 적어 주시면 열 수 있어요";
        return;
      }
      App.go("prize");
    });
    bar.appendChild(gift);
    bar.appendChild(message);
    return bar;
  },

  specialBox: function () {
    var studentId = App.data.currentStudentId;
    var box = document.createElement("section");
    box.id = "special-box";
    box.className = "special-box";
    var title = document.createElement("h3");
    title.className = "special-title";
    title.textContent = "모든 학년 단어로 보는 시험";
    box.appendChild(title);
    var row = document.createElement("div");
    row.className = "special-row";
    var message = document.createElement("p");
    message.id = "special-message";
    message.className = "special-message message-error";
    SpecialTests.ORDER.forEach(function (kind) {
      var info = SpecialTests.KINDS[kind];
      var set = SpecialTests.current(App.data, studentId, kind);
      var going = SpecialTests.going(set, studentId); // 5지선다 통과, 어려운 모드 차례일 때만 이어서 한다
      var n = SpecialTests.count(App.data, kind);
      var size = Math.min(n, SpecialTests.SIZE);
      var open = going || n >= SpecialTests.MIN;
      var note;
      if (going) {
        note = "이어서 하기 · 단어 " + set.words.length + "개 · 어려운 모드 차례";
      } else if (!open) {
        note = info.empty;
      } else if (kind === "wrong") {
        note = "틀린 단어 " + n + "개 · 많이 틀린 순 " + size + "개";
      } else {
        note = "1~40과 단어 " + n + "개 · 무작위 " + size + "개";
      }
      var btn = document.createElement("button");
      btn.id = "btn-special-" + kind;
      btn.className = "btn special-btn" + (open ? "" : " locked") + (going ? " going" : "");
      btn.setAttribute("data-kind", kind);
      btn.appendChild(Deco.icon(open ? (kind === "wrong" ? "redo" : "shuffle") : "lock", 24));
      var name = document.createElement("span");
      name.className = "special-name";
      name.textContent = info.name;
      btn.appendChild(name);
      var sub = document.createElement("span");
      sub.className = "special-note";
      sub.textContent = note;
      btn.appendChild(sub);
      var gift = open ? Rewards.giftLabel(App.data, studentId, Rewards.specialGift(App.data, studentId, kind)) : "";
      if (gift) btn.appendChild(Screens.home.giftBadge(gift, "special-gift"));
      btn.disabled = !open;
      btn.addEventListener("click", function () { Screens.home.startSpecial(kind, message); });
      row.appendChild(btn);
    });
    box.appendChild(row);
    box.appendChild(message);
    return box;
  },

  // 오답 시험·전체 랜덤 시험을 시작한다 (U14): 이어서 할 묶음(5지선다 통과, 어려운 모드 차례)이면 그것, 아니면 새로 뽑아 저장하고
  // 시험 선택 화면(S3)으로. 뽑을 단어가 모자라거나 저장하지 못하면 message에 안내
  // fresh: 시험 중 [그만하기]를 눌렀을 때 true. 보던 묶음을 버리고 새로 뽑는다 (2026-12-22 부모님 결정)
  startSpecial: function (kind, message, fresh) {
    var set = null;
    var saved = App.changeAndSave(function () {
      if (fresh) SpecialTests.discard(App.data, App.data.currentStudentId, kind);
      set = SpecialTests.start(App.data, App.data.currentStudentId, kind, Screens.home.rng, Screens.home.now().toISOString());
    });
    if (!set) {
      if (message) message.textContent = SpecialTests.KINDS[kind].empty;
      return false;
    }
    if (!saved) {
      if (message) message.textContent = App.saveFailMessage();
      return false;
    }
    App.go("testSelect", fresh ? { bookId: set.id, redrawn: true } : { bookId: set.id });
    return true;
  },

  // 요약 줄 아래 CSV 줄 (U3, 07 문서 5장): [CSV로 한 번에 넣기] → S14, CSV로 내보내기 [중1](보는 학년) [전체]
  // 내보내면 아래에 안내 한 줄 (예: "중1 12개 과(단어 300개)를 CSV 파일로 내려받았어요")
  csvRow: function (grade) {
    var box = document.createElement("div");
    box.className = "lesson-csv";
    var row = document.createElement("div");
    row.className = "lesson-csv-row";
    // "CSV로 내보내기 [중1] [전체]"는 한 묶음 (칸이 좁으면 묶음째 다음 줄로, U4 홈 두 칸)
    var exportGroup = document.createElement("span");
    exportGroup.className = "lesson-csv-export";
    function button(id, text, onClick, parent) {
      var btn = document.createElement("button");
      btn.id = id;
      btn.className = "btn btn-small";
      btn.textContent = text;
      btn.addEventListener("click", onClick);
      (parent || row).appendChild(btn);
      return btn;
    }
    var message = document.createElement("p");
    message.id = "csv-export-message";
    message.className = "lesson-csv-message";
    function exportCsv(g) {
      var out = Screens.csvImport.exportCsv(g);
      message.textContent = out.text;
      message.className = "lesson-csv-message" + (out.ok ? "" : " message-error");
    }
    button("btn-csv-import", "CSV로 한 번에 넣기", function () { App.go("csvImport"); });
    var label = document.createElement("span");
    label.className = "lesson-csv-label";
    label.textContent = "CSV로 내보내기";
    exportGroup.appendChild(label);
    button("btn-csv-export-grade", Books.gradeLabel(grade), function () { exportCsv(grade); }, exportGroup);
    button("btn-csv-export-all", "전체", function () { exportCsv(null); }, exportGroup);
    row.appendChild(exportGroup);
    box.appendChild(row);
    box.appendChild(message);
    return box;
  },

  // 학년 탭 6개: "중1 12/40" (숫자는 완료 과 수). 고른 탭은 진하게, 누르면 그 학년
  gradeTabs: function (data, current) {
    var tabs = document.createElement("div");
    tabs.id = "grade-tabs";
    tabs.className = "grade-tabs";
    Books.GRADES.forEach(function (g) {
      var tab = document.createElement("button");
      var active = g.id === current;
      tab.className = "grade-tab" + (active ? " active" : "");
      tab.setAttribute("data-grade", g.id);
      tab.setAttribute("aria-pressed", active ? "true" : "false");
      var name = document.createElement("span");
      name.className = "grade-name";
      name.textContent = g.label;
      tab.appendChild(name);
      var count = document.createElement("span");
      count.className = "grade-count";
      count.textContent = Screens.home.gradeProgress(data, g.id).done + "/" + Books.LESSON_COUNT;
      tab.appendChild(count);
      tab.addEventListener("click", function () {
        if (!active) Screens.home.selectGrade(g.id);
      });
      tabs.appendChild(tab);
    });
    return tabs;
  },

  // 그 학년의 1~40과 작은 상자 (5칸 × 8줄)
  lessonGrid: function (grade, byLesson) {
    var grid = document.createElement("div");
    grid.className = "lesson-grid";
    for (var n = 1; n <= Books.LESSON_COUNT; n++) {
      grid.appendChild(Screens.home.lessonTile(grade, n, byLesson[n] || null));
    }
    return grid;
  },

  // 과 상자 하나: 없음(흐리게, 누르면 그 학년·과 새 단어장) / 있음 / 진행 중(점) / 완료(⭐). 있으면 누르면 시험 선택
  lessonTile: function (grade, n, book) {
    var tile = document.createElement("button");
    tile.className = "lesson-tile";
    tile.setAttribute("data-lesson", String(n));
    var label = document.createElement("span");
    label.className = "lesson-label";
    label.textContent = n + "과";
    tile.appendChild(label);

    if (!book) {
      tile.className += " empty-lesson";
      tile.title = Books.gradeLabel(grade) + " " + n + "과 단어장 만들기";
      tile.addEventListener("click", function () {
        App.go("bookEdit", { prefill: { grade: grade, lesson: n } });
      });
      return tile;
    }

    var sub = Books.subName(book);
    var state = "";
    if (Screens.home.isDone(book)) {
      tile.className += " done";
      var star = Deco.icon("star", 16);
      star.classList.add("lesson-star");
      tile.appendChild(star);
      state = " · 완료";
    } else if (Progress.hasAny(book, App.data.currentStudentId)) {
      tile.className += " doing";
      state = " · 진행 중";
    }
    tile.title = Books.title(book) + (sub ? " · " + sub : "") + " · 단어 " + book.words.length + "개" + state;
    // 오른쪽 아래 🎁N: 이 과에서 받을 수 있는 진행도 칸 (가장 잘했을 때, U17)
    var gift = Rewards.giftLabel(App.data, App.data.currentStudentId, Rewards.bookGift(App.data, App.data.currentStudentId, book));
    if (gift) {
      tile.className += " has-gift";
      tile.appendChild(Screens.home.giftBadge(gift, "lesson-gift"));
    }
    tile.addEventListener("click", function () { App.go("testSelect", { bookId: book.id }); });
    return tile;
  },

  // 🎁 표시 하나 (시험을 고르기 전에 받을 수 있는 진행도 칸, U17). 예: giftBadge("🎁2", "lesson-gift")
  giftBadge: function (text, extraClass) {
    var badge = document.createElement("span");
    badge.className = "gift-badge" + (extraClass ? " " + extraClass : "");
    badge.textContent = text;
    return badge;
  },

  // 시험 완료: 어려운 모드 통과 (옛 백백시험 진행은 세지 않는다)
  isDone: function (book) {
    var progress = Progress.of(book, App.data.currentStudentId);
    return !!(progress.word && progress.word.hardPassed);
  },

  // 단어장 카드 하나: 이름, 단어 수, [고치기]. 카드를 누르면 시험 선택(S3)
  card: function (book) {
    var card = document.createElement("div");
    card.className = "book-card";
    card.addEventListener("click", function () { App.go("testSelect", { bookId: book.id }); });

    var name = document.createElement("div");
    name.className = "book-name";
    name.textContent = Books.title(book);
    card.appendChild(name);

    var count = document.createElement("div");
    count.className = "book-count";
    count.textContent = "단어 " + book.words.length + "개";
    card.appendChild(count);

    // 시험 완료 ⭐: 어려운 모드 통과
    var starText = Screens.home.isDone(book) ? Books.EXAM_TITLE + " 완료 ⭐" : null;
    if (starText) {
      var stars = document.createElement("div");
      stars.className = "book-stars";
      stars.textContent = starText;
      card.appendChild(stars);
    }

    var editBtn = document.createElement("button");
    editBtn.className = "btn btn-edit";
    editBtn.textContent = "고치기";
    editBtn.addEventListener("click", function (e) {
      e.stopPropagation(); // 카드 클릭(시험 선택)으로 번지지 않게
      App.go("bookEdit", { bookId: book.id });
    });
    card.appendChild(editBtn);

    return card;
  },

  // ===== 문법 칸 (U4, 08 문서 6장) =====

  // 문법 칸을 그릴 수 있는지 (문법 로직·문제은행·개념 카드 화면이 있을 때)
  hasGrammar: function () {
    return typeof Grammar !== "undefined" && Grammar.allUnits().length > 0 &&
      Object.prototype.hasOwnProperty.call(Screens, "grammarUnit");
  },

  // 지금 보이는 문법 학년 탭: 이 창에서만 기억한 학년 → 마지막으로 본 학년(settings.lastGrammarGrade) → 문제은행이 있는 첫 학년
  // 문제은행이 없는 학년("준비 중")은 고를 수 없다
  grammarGradeMemo: null,
  grammarGrade: function () {
    var last = App.data && App.data.settings ? App.data.settings.lastGrammarGrade : null;
    var tries = [Screens.home.grammarGradeMemo, last];
    for (var i = 0; i < tries.length; i++) {
      if (Books.isGrade(tries[i]) && Grammar.hasGrade(tries[i])) return tries[i];
    }
    for (var k = 0; k < Books.GRADES.length; k++) {
      if (Grammar.hasGrade(Books.GRADES[k].id)) return Books.GRADES[k].id;
    }
    return Books.DEFAULT_GRADE;
  },

  // 문법 학년 탭을 고른다: 마지막으로 본 학년을 저장하고 다시 그린다. 저장하지 못하면 이 창에서만 기억한다
  selectGrammarGrade: function (grade) {
    var saved = App.changeAndSave(function () { App.data.settings.lastGrammarGrade = grade; });
    Screens.home.grammarGradeMemo = saved ? null : grade;
    App.go("home");
  },

  // 문법 칸: 제목, 학년 탭, 단원 목록, 요약 줄
  // 예: 중1 → h2 "문법", #grammar-tabs(6칸, 중2~고3은 "준비 중"), #unit-list(단원 10줄), #grammar-summary
  grammarColumn: function () {
    var grade = Screens.home.grammarGrade();
    var studentId = App.data.currentStudentId;
    var column = document.createElement("div");
    column.className = "book-column grammar-column";
    column.setAttribute("data-exam", "grammar");

    var peek = Deco.face(Screens.home.GRAMMAR_PEEK, 88);
    peek.classList.add("column-peek");
    column.appendChild(peek);

    var heading = document.createElement("h2");
    heading.textContent = "문법";
    column.appendChild(heading);
    var guide = document.createElement("p");
    guide.className = "grammar-guide";
    guide.textContent = "단원을 누르면 개념 카드를 보고 시험을 봐요. " + Grammar.PASS_SCORE + "점 이상이면 ⭐";
    column.appendChild(guide);

    column.appendChild(Screens.home.grammarTabs(App.data, grade));

    var list = document.createElement("div");
    list.id = "unit-list";
    list.className = "unit-list";
    Grammar.units(grade).forEach(function (u) { list.appendChild(Screens.home.unitRow(u)); });
    column.appendChild(list);

    var count = Grammar.gradeStats(App.data, studentId, grade);
    var summary = document.createElement("p");
    summary.id = "grammar-summary";
    summary.className = "lesson-summary";
    // 고난이도(U6)를 통과한 단원이 있으면 끝에 "· 🏆 고난이도 N단원", 종합 시험(U8)을 통과한 단원이 있으면 "· 👑 종합 N단원"
    summary.textContent = Books.gradeLabel(grade) + " 통과 " + count.passed + "단원 · 남은 단원 " + (count.total - count.passed) + "단원" +
      (count.advanced > 0 ? " · 🏆 고난이도 " + count.advanced + "단원" : "") +
      (count.final > 0 ? " · 👑 종합 " + count.final + "단원" : "");
    column.appendChild(summary);
    var finalBox = Screens.home.finalBox(grade);
    if (finalBox) column.appendChild(finalBox);
    return column;
  },

  // 종합 시험 줄 (U8, 08 문서 13장): 단원 목록 아래 [종합 시험]
  // 고난이도를 통과(🏆)한 단원이 3개 이상이면 누를 수 있고, 모자라면 몇 단원 남았는지 알려 준다
  // 종합 시험 문제가 없는 학년(지금은 없음, 중1~중3 모두 있음)이나 종합 화면이 없으면 그리지 않는다 (null)
  // 예: 중1, 🏆 단원 2개 → [종합 시험](누를 수 없음) + "🏆 단원이 3개 이상이면 열려요 (지금 2개)"
  finalBox: function (grade) {
    if (!Object.prototype.hasOwnProperty.call(Screens, "grammarFinal")) return null;
    if (!Grammar.units(grade).some(Grammar.hasFinal)) return null;
    var studentId = App.data.currentStudentId;
    var ready = Grammar.finalUnits(App.data, studentId, grade).length;
    var open = Grammar.finalOpen(App.data, studentId, grade);
    var box = document.createElement("div");
    box.id = "grammar-final";
    box.className = "grammar-final-row" + (open ? "" : " locked");
    var btn = document.createElement("button");
    btn.id = "btn-final";
    btn.className = "btn btn-final" + (open ? " btn-primary" : "");
    btn.appendChild(Deco.icon(open ? "crown" : "lock", 26));
    btn.appendChild(document.createTextNode("종합 시험"));
    var gift = open ? Rewards.giftLabel(App.data, studentId, Rewards.FINAL_POINTS) : "";
    if (gift) btn.appendChild(Screens.home.giftBadge(gift, "final-gift"));
    btn.disabled = !open;
    btn.addEventListener("click", function () { if (open) App.go("grammarFinal", { grade: grade }); });
    box.appendChild(btn);
    var note = document.createElement("p");
    note.id = "final-note";
    note.className = "final-note";
    note.textContent = open
      ? "🏆 단원을 " + Grammar.FINAL_MIN_UNITS + "개 이상 골라 " + Grammar.FINAL_TOTAL + "문제 · " + Grammar.FINAL_PASS_SCORE + "점 이상이면 👑"
      : "고난이도를 통과(🏆)한 단원이 " + Grammar.FINAL_MIN_UNITS + "개 이상이면 열려요 (지금 " + ready + "개)";
    box.appendChild(note);
    return box;
  },

  // 문법 학년 탭 6개: "중1 3/10"(통과 단원 수/단원 수), 문제은행이 없는 학년은 "준비 중"(누를 수 없음)
  grammarTabs: function (data, current) {
    var tabs = document.createElement("div");
    tabs.id = "grammar-tabs";
    tabs.className = "grade-tabs grammar-tabs";
    Books.GRADES.forEach(function (g) {
      var tab = document.createElement("button");
      var ready = Grammar.hasGrade(g.id);
      var active = ready && g.id === current;
      tab.className = "grade-tab" + (active ? " active" : "") + (ready ? "" : " not-ready");
      tab.setAttribute("data-grade", g.id);
      tab.setAttribute("aria-pressed", active ? "true" : "false");
      tab.disabled = !ready;
      var name = document.createElement("span");
      name.className = "grade-name";
      name.textContent = g.label;
      tab.appendChild(name);
      var count = document.createElement("span");
      count.className = "grade-count";
      if (ready) {
        var stats = Grammar.gradeStats(data, data.currentStudentId, g.id);
        count.textContent = stats.passed + "/" + stats.total;
      } else {
        count.textContent = "준비 중";
      }
      tab.appendChild(count);
      tab.addEventListener("click", function () {
        if (ready && !active) Screens.home.selectGrammarGrade(g.id);
      });
      tabs.appendChild(tab);
    });
    return tabs;
  },

  // 단원 줄 하나: 번호 · 제목 · 다루는 내용 · 최근/최고 점수 · ⭐(통과) · 🏆(고난이도 통과, U6) · 👑(종합 시험 통과, U8)
  // 시험을 본 단원은 [바로 시험]
  // 예: 1단원 be동사, 점수 [60, 90] → "1 be동사 / be동사 현재형 am/are/is · … / 최근 90점 · 최고 90점" + ⭐ + [바로 시험]
  unitRow: function (u) {
    var stats = Grammar.unitStats(App.data, App.data.currentStudentId, u.id);
    var advanced = Grammar.unitStats(App.data, App.data.currentStudentId, u.id, "advanced");
    var crowned = Grammar.unitStats(App.data, App.data.currentStudentId, u.id, "final").passed;
    var row = document.createElement("div");
    row.className = "unit-row" + (stats.passed ? " passed" : "") + (stats.tested ? " tested" : "") +
      (advanced.passed ? " advanced-passed" : "") + (crowned ? " final-passed" : "");
    row.setAttribute("data-unit", u.id);

    var open = document.createElement("button");
    open.className = "unit-open";
    var num = document.createElement("span");
    num.className = "unit-num";
    num.textContent = String(u.order);
    open.appendChild(num);
    var main = document.createElement("span");
    main.className = "unit-main";
    var title = document.createElement("span");
    title.className = "unit-title";
    title.textContent = u.title;
    main.appendChild(title);
    var topics = document.createElement("span");
    topics.className = "unit-topics";
    topics.textContent = u.topics.join(" · ");
    main.appendChild(topics);
    var score = document.createElement("span");
    score.className = "unit-score";
    score.textContent = stats.tested ? "최근 " + stats.last + "점 · 최고 " + stats.best + "점" : "아직 시험 전";
    main.appendChild(score);
    open.appendChild(main);
    if (stats.passed) {
      var star = Deco.icon("star", 26);
      star.classList.add("unit-star");
      open.appendChild(star);
    }
    if (advanced.passed) {
      var trophy = Deco.icon("trophy", 28);
      trophy.classList.add("unit-trophy");
      trophy.title = "고난이도 통과";
      open.appendChild(trophy);
    }
    if (crowned) {
      var crown = Deco.icon("crown", 28);
      crown.classList.add("unit-crown");
      crown.title = "종합 시험 통과";
      open.appendChild(crown);
    }
    var gift = Rewards.giftLabel(App.data, App.data.currentStudentId, Rewards.unitGift(App.data, App.data.currentStudentId, u.id));
    if (gift) open.appendChild(Screens.home.giftBadge(gift, "unit-gift"));
    open.title = Books.gradeLabel(u.grade) + " 문법 " + Grammar.unitTitle(u) + " · 개념 카드 보기";
    open.addEventListener("click", function () { App.go("grammarUnit", { unitId: u.id }); });
    row.appendChild(open);

    if (stats.tested && Object.prototype.hasOwnProperty.call(Screens, "grammarTest")) {
      var quick = document.createElement("button");
      quick.className = "btn btn-small unit-quick";
      quick.textContent = "바로 시험";
      quick.title = "개념 카드를 건너뛰고 바로 시험 보기";
      quick.addEventListener("click", function () { App.go("grammarTest", { unitId: u.id, from: "home" }); }); // 그만두면 홈으로
      row.appendChild(quick);
    }
    return row;
  },

  // ===== 과학 칸 (SC2, docs/science/S1 3장·S2) =====
  // 과학 자료(js/science-data.js, js/science.js)와 과학 단원 화면이 있을 때만 그린다
  hasScience: function () {
    return typeof Science !== "undefined" && Science.hasBank() && Science.units().length > 0 &&
      Object.prototype.hasOwnProperty.call(Screens, "scienceUnit");
  },

  // 과학 칸: 제목, 안내, 학년 탭, 교과서 차례 안내(textbook.matched가 아닐 때), 대단원 줄, 요약 줄
  // 예: h2 "과학", #science-tabs(6칸, 중2만 누름), #science-matching, #science-unit-list(8줄),
  //     #science-summary "중2 과학2 · 대단원 8 · 중단원 19 · 레슨 51 · 열린 레슨 1"
  scienceColumn: function () {
    var grade = Science.grade();
    var column = document.createElement("div");
    column.className = "book-column science-column";
    column.setAttribute("data-exam", "science");

    var peek = Deco.face(Screens.home.SCIENCE_PEEK, 88);
    peek.classList.add("column-peek");
    column.appendChild(peek);

    var heading = document.createElement("h2");
    heading.textContent = "과학";
    column.appendChild(heading);
    var guide = document.createElement("p");
    guide.className = "grammar-guide science-guide";
    guide.textContent = "대단원을 누르면 중단원과 레슨이 보여요. 레슨마다 개념카드를 보고 짧은 시험을 봐요";
    column.appendChild(guide);

    column.appendChild(Screens.home.scienceTabs(grade));

    if (!Science.matched()) {
      var matching = document.createElement("p");
      matching.id = "science-matching";
      matching.className = "science-matching";
      matching.textContent = Science.MATCHING_NOTE;
      column.appendChild(matching);
    }

    var list = document.createElement("div");
    list.id = "science-unit-list";
    list.className = "unit-list science-unit-list";
    Science.units().forEach(function (u) { list.appendChild(Screens.home.scienceUnitRow(u)); });
    column.appendChild(list);

    var c = Science.counts();
    var summary = document.createElement("p");
    summary.id = "science-summary";
    summary.className = "lesson-summary";
    summary.textContent = (grade ? Books.gradeLabel(grade) + " " : "") + Science.bookName() + " · 대단원 " + c.units +
      " · 중단원 " + c.chapters + " · 레슨 " + c.lessons + " · 열린 레슨 " + c.open;
    column.appendChild(summary);
    return column;
  },

  // 과학 학년 탭 6개: 과학 자료가 있는 학년(지금은 중2)만 누를 수 있고 "51레슨", 나머지는 "준비 중"
  // 과학은 한 학년뿐이라 저장하지 않는다 (늘 그 학년이 골라져 있다)
  scienceTabs: function (grade) {
    var tabs = document.createElement("div");
    tabs.id = "science-tabs";
    tabs.className = "grade-tabs science-tabs";
    var total = Science.counts().lessons;
    Books.GRADES.forEach(function (g) {
      var tab = document.createElement("button");
      var ready = g.id === grade;
      tab.className = "grade-tab" + (ready ? " active" : " not-ready");
      tab.setAttribute("data-grade", g.id);
      tab.setAttribute("aria-pressed", ready ? "true" : "false");
      tab.disabled = !ready;
      var name = document.createElement("span");
      name.className = "grade-name";
      name.textContent = g.label;
      tab.appendChild(name);
      var count = document.createElement("span");
      count.className = "grade-count";
      count.textContent = ready ? total + "레슨" : "준비 중";
      tab.appendChild(count);
      tabs.appendChild(tab);
    });
    return tabs;
  },

  // 대단원 줄 하나: 로마 숫자 · 제목 · 중단원 이름들 · "레슨 6개 · 1개 열림"(열린 레슨이 없으면 "레슨 2개 · 준비 중")
  // 준비 중인 대단원도 눌러서 중단원·레슨 목록을 볼 수 있다
  // 예: Ⅰ. 물질의 특성 → "Ⅰ 물질의 특성 / 물질의 특성 · 혼합물의 분리 / 레슨 6개 · 1개 열림"
  scienceUnitRow: function (u) {
    var counts = Science.unitCounts(u);
    var row = document.createElement("div");
    row.className = "unit-row science-unit-row" + (counts.open > 0 ? " has-open" : " not-ready-unit");
    row.setAttribute("data-unit", u.id);

    var open = document.createElement("button");
    open.className = "unit-open";
    var num = document.createElement("span");
    num.className = "unit-num science-roman";
    num.textContent = Science.unitRoman(u);
    open.appendChild(num);
    var main = document.createElement("span");
    main.className = "unit-main";
    var title = document.createElement("span");
    title.className = "unit-title";
    title.textContent = u.title;
    main.appendChild(title);
    var topics = document.createElement("span");
    topics.className = "unit-topics";
    topics.textContent = Science.chapters(u).map(Science.chapterTitle).join(" · ");
    main.appendChild(topics);
    var score = document.createElement("span");
    score.className = "unit-score";
    score.textContent = "레슨 " + counts.lessons + "개 · " + (counts.open > 0 ? counts.open + "개 열림" : "준비 중");
    main.appendChild(score);
    open.appendChild(main);
    open.title = Science.unitLabel(u) + " · 중단원과 레슨 보기";
    open.addEventListener("click", function () { App.go("scienceUnit", { unitId: u.id }); });
    row.appendChild(open);
    return row;
  },

  // 옛 자료를 바꾼 뒤 한 번 보여 주는 안내 (10 문서 "단계마다 지킬 것": 바꾸기 전 백업 권하기)
  // notice = { names(U1 단어시험 단어장으로 바꾼 옛 백백시험 단어장), moved(U2 중1로 옮긴 단어장 수),
  //            clash(U2 과 번호가 겹쳐 그 밖의 단어장으로 간 단어장), grammar(U4 문법 칸을 더함, 저장된 자료를 바꿀 때만),
  //            advanced(U6 문법 고난이도가 생김, version 3 자료를 바꿀 때만),
  //            final(U8 문법 종합 시험이 생김, version 3·4 자료를 바꿀 때만),
  //            special(U14 오답 시험·전체 랜덤 시험이 생김, version 1~5 자료를 바꿀 때만),
  //            graduated(U15 오답 졸업이 생김, version 1~6 자료를 바꿀 때만),
  //            rawBefore(바꾸기 전 저장 원문, 백업 파일을 가져온 경우 null) }
  // [바꾸기 전 자료 백업 받기]: 바꾸기 전 원문을 백업 파일로 내려받는다 (rawBefore가 있을 때만)
  // [알겠어요]: 바꾼 자료를 저장하고 안내를 닫는다
  upgradeBox: function (notice) {
    var box = document.createElement("section");
    box.id = "upgrade-notice";
    box.className = "notice upgrade-notice";
    function heading(text) {
      var h = document.createElement("h2");
      h.textContent = text;
      box.appendChild(h);
    }
    function line(text) {
      var p = document.createElement("p");
      p.textContent = text;
      box.appendChild(p);
      return p;
    }
    var names = notice.names || [];
    var clash = notice.clash || [];
    if (names.length > 0) {
      heading("백백시험이 없어졌어요");
      line("백백시험 단어장 " + names.length + "개를 단어시험 단어장으로 바꿨어요: " + names.join(", "));
      line("바꾼 단어장은 진행(⭐)이 처음부터예요. 지난 백백시험 기록은 지우지 않고 저장해 두지만 [기록]에는 보이지 않아요.");
    }
    if (notice.moved > 0) {
      var grade = Books.gradeLabel(Books.DEFAULT_GRADE);
      heading("단어장을 " + grade + "로 옮겼어요");
      line("학년별 단어장이 생겼어요. 지금까지 만든 단어장 " + notice.moved + "개를 모두 " + grade + "에 넣었어요. " +
        "다른 학년이면 단어장 고치기에서 학년을 바꿀 수 있어요.");
      line("이름 끝에 과 번호가 있는 단어장은 그 과 상자에, 없는 단어장은 아래 '그 밖의 단어장'에 있어요. 진행(⭐)과 기록은 그대로예요.");
      if (clash.length > 0) {
        line("과 번호가 같은 단어장이 여럿이면 가장 새로 만든 것만 그 과에 넣었어요. 나머지는 '그 밖의 단어장'에 있어요: " + clash.join(", "));
      }
    }
    if (notice.grammar) {
      heading("문법 공부가 생겼어요");
      line("단어시험 칸 옆에 [문법] 칸이 생겼어요. 단원마다 개념 카드를 보고 시험을 볼 수 있어요. 단어장·진행(⭐)·기록은 그대로예요.");
    }
    if (notice.advanced) {
      heading("문법 고난이도가 생겼어요");
      line("문법 단원의 기본 시험을 " + Grammar.PASS_SCORE + "점 이상으로 통과(⭐)하면 더 어려운 고난이도 시험 10문제가 열려요. " +
        Grammar.ADVANCED_PASS_SCORE + "점 이상이면 🏆를 받아요. 단어장·문법 점수·⭐·기록은 그대로예요.");
    }
    if (notice.final) {
      heading("문법 종합 시험이 생겼어요");
      line("고난이도를 통과(🏆)한 단원을 " + Grammar.FINAL_MIN_UNITS + "단원 이상 골라 종합 시험 " +
        Grammar.FINAL_TOTAL + "문제를 볼 수 있어요. " + Grammar.FINAL_PASS_SCORE +
        "점 이상이면 그 단원들에 👑를 받아요. 단어장·문법 점수·⭐·🏆·기록은 그대로예요.");
    }
    if (notice.special) {
      heading("오답 시험·전체 랜덤 시험이 생겼어요");
      line("단어시험 칸의 과 상자 아래에 [오답 시험]과 [전체 랜덤 시험]이 생겼어요. 모든 학년 1~40과 단어에서 " +
        SpecialTests.SIZE + "개를 골라 5지선다와 어려운 모드로 봐요. 단어장·진행(⭐)·기록은 그대로예요.");
    }
    // U15~U17 (version 1~6 → 7): 오답 졸업, 클리어 자동 백업, 진행도·선물 뽑기
    if (notice.graduated) {
      heading("오답 졸업이 생겼어요");
      line("[오답 시험]의 어려운 모드를 통과하면, 그 시험에서 맞힌 단어가 오답노트와 오답 시험에서 빠져요(졸업). " +
        "나중에 또 틀리면 다시 들어와요. 지난 기록은 그대로예요.");
      heading("클리어하면 백업 파일을 저절로 받아요");
      line("단어시험 완료나 문법 ⭐·🏆·👑처럼 클리어하면, 하루 한 번 그날 처음 클리어할 때 백업 파일을 내려받기 폴더에 저절로 받아요.");
      heading("진행도와 선물 뽑기가 생겼어요");
      line("시험을 통과하면 맨 위 막대가 채워지고(하루 " + Rewards.dailyLimitOf(App.data) + "칸까지), " + Rewards.goalOf(App.data) + "칸이 차면 선물 상자가 생겨요. " +
        "과 상자와 시험 버튼의 🎁 숫자가 받을 수 있는 칸이에요. " +
        "상자를 열면 캡슐 뽑기로 부모님이 [설정]에서 적은 선물 가운데 하나가 나와요.");
    }
    // 저장 모양이 바뀌는 안내(문법·고난이도·종합·오답 시험·오답 졸업)는 끝에 한 번만
    if (notice.grammar || notice.advanced || notice.final || notice.special || notice.graduated) {
      line("저장 방식이 바뀌어서, 이 자료를 한 번 저장하면 예전 앱으로는 열 수 없어요.");
    }
    if (notice.rawBefore) line("혹시 모르니 바꾸기 전 자료를 백업 파일로 받아 두세요.");

    var message = line("");
    message.id = "upgrade-message";
    message.className = "upgrade-message";

    var actions = document.createElement("div");
    actions.className = "upgrade-actions";
    if (notice.rawBefore) {
      var backupBtn = document.createElement("button");
      backupBtn.id = "btn-upgrade-backup";
      backupBtn.className = "btn btn-primary";
      backupBtn.textContent = "바꾸기 전 자료 백업 받기";
      backupBtn.addEventListener("click", function () {
        // 백업 화면의 내보내기처럼: 마지막 백업 날짜를 저장하고(바꾼 자료도 함께 저장됨) 파일을 내려받는다
        // 다른 창에서 자료가 바뀌었으면 이 창의 옛 자료이니 내려받지 않는다
        var now = Screens.home.now();
        var saved = App.changeAndSave(function () { App.data.lastBackupAt = now.toISOString(); });
        if (!saved && App.saveProblem === "conflict") {
          message.textContent = App.saveFailMessage();
          return;
        }
        Screens.backup.download(AppStorage.backupFileName(now, "바꾸기전"), Screens.home.beforeText(notice.rawBefore));
        message.textContent = saved
          ? "백업 파일을 받았어요. 내려받기 폴더에서 확인해 주세요"
          : "백업 파일은 받았지만 저장하지 못했어요. 브라우저 저장 공간을 확인해 주세요";
      });
      actions.appendChild(backupBtn);
    }
    var okBtn = document.createElement("button");
    okBtn.id = "btn-upgrade-ok";
    okBtn.className = "btn";
    okBtn.textContent = "알겠어요";
    okBtn.addEventListener("click", function () {
      if (!App.changeAndSave(function () {})) {
        message.textContent = App.saveFailMessage();
        return;
      }
      App.upgradeNotice = null;
      App.go("home");
    });
    actions.appendChild(okBtn);
    box.appendChild(actions);
    return box;
  },

  // 바꾸기 전 원문을 백업 파일 글로 (들여쓰기). JSON으로 읽지 못하면 원문 그대로
  // 예: '{"version":1}' → "{\n  \"version\": 1\n}"
  beforeText: function (raw) {
    try {
      return AppStorage.backupText(JSON.parse(raw));
    } catch (e) {
      return raw;
    }
  },

  // 불러오기 문제에 맞는 안내 문구. 문제가 없으면 null
  noticeFor: function (problem, safeToSave) {
    if (problem === "corrupt" || problem === "newer") {
      if (!safeToSave) {
        return "저장된 자료를 읽지 못했어요. 예전 자료를 지키려고 지금은 저장하지 않아요.";
      }
      return "저장된 자료를 읽지 못해서 새로 시작했어요. 예전 자료는 따로 보관해 두었어요.";
    }
    if (problem === "unavailable") {
      return "이 브라우저 설정에서는 저장이 안 돼요. 시크릿 창이 아닌 보통 창에서 열고, 사이트 데이터 저장이 막혀 있지 않은지 확인해 주세요.";
    }
    return null;
  }
};
