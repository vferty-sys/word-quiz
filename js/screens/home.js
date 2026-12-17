// 홈 화면 (S1)
// 제목 아래 두 칸: 왼쪽 단어시험, 오른쪽 백백시험 (2026-11-29 변경: 단어장은 시험 종류별로 따로 만든다)
// 칸마다 [+ 새 단어장]과 그 종류의 단어장 카드 목록(이름, 단어 수, [고치기]). 카드를 누르면 시험 선택(S3)
// 이름 끝이 "N과"(1~40)인 단어장은 카드 대신 5×8 작은 과 상자로 보인다 (고치기는 시험 선택 화면 위쪽 [고치기])
// 제목 아래 [기록] [오답노트] [백업] [설정] 버튼 줄 (11단계, 설정은 AI 채점 도우미). 제목 줄 오른쪽에 🔊 발음 / 🎵 효과음 켜기·끄기 (12단계)

Screens.home = {
  // 시험 종류 칸: [값, 칸 제목]
  EXAMS: [["word", Books.EXAM_TITLE.word], ["baekbaek", Books.EXAM_TITLE.baekbaek]],
  // 오른쪽 위 켜기·끄기: 설정 이름, 버튼 id, 켜짐·꺼짐 글자 (누르면 바로 저장)
  TOGGLES: [
    { key: "ttsOn", id: "btn-tts", on: "발음 켜짐", off: "발음 꺼짐", iconOn: "speaker", iconOff: "speakerOff" },
    { key: "soundOn", id: "btn-sound", on: "효과음 켜짐", off: "효과음 꺼짐", iconOn: "music", iconOff: "musicOff" }
  ],
  // 칸 위로 얼굴을 내민 친구 (Cheer.FRIENDS 번호): 단어시험 서진, 백백시험 도윤
  PEEK: { word: 2, baekbaek: 4 },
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
    screen.className = "screen";

    // 제목 줄: 왼쪽 제목, 오른쪽 🔊 발음 / 🎵 효과음 켜기·끄기 (05 문서 5장)
    var titleRow = document.createElement("div");
    titleRow.className = "home-title-row";
    var title = document.createElement("h1");
    title.textContent = "영어 단어 외우기";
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

    // 인사 칸: 친구 얼굴 줄 + 오늘의 인사 말풍선 + 진행 요약 + [기록] [오답노트] [백업]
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
    Screens.home.summary(App.data).forEach(function (text) {
      var p = document.createElement("p");
      p.className = "hero-summary";
      p.textContent = text;
      heroText.appendChild(p);
    });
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
    columns.className = "home-columns";
    Screens.home.EXAMS.forEach(function (exam) {
      columns.appendChild(Screens.home.column(exam[0], exam[1]));
    });
    screen.appendChild(columns);

    var credit = document.createElement("p");
    credit.className = "credit";
    credit.textContent = "캐릭터 그림: Notionists by Zoish (CC0 1.0)";
    screen.appendChild(credit);

    container.appendChild(screen);
  },

  // 홈 진행 요약 (시험 종류마다 한 줄, 단어장이 있는 종류만)
  // 과 상자가 있으면: "단어시험 완료 1과 · 진행 중 4과 · 남은 과 35과" (남은 과 = 40 − 완료 − 진행 중)
  // 과 상자가 없으면: "백백시험 완료 0개 · 진행 중 1개 · 단어장 2개"
  summary: function (data) {
    var studentId = data.currentStudentId;
    var lines = [];
    Screens.home.EXAMS.forEach(function (exam) {
      var books = Books.sorted(data, exam[0]);
      if (books.length === 0) return;
      var split = Screens.home.splitByLesson(books);
      var list = split.hasLesson ? Object.keys(split.byLesson).map(function (k) { return split.byLesson[k]; }) : books;
      var done = 0, doing = 0;
      list.forEach(function (book) {
        if (Screens.home.isDone(book)) done++;
        else if (Progress.hasAny(book, studentId)) doing++;
      });
      lines.push(split.hasLesson
        ? exam[1] + " 완료 " + done + "과 · 진행 중 " + doing + "과 · 남은 과 " + (Screens.home.LESSON_COUNT - done - doing) + "과"
        : exam[1] + " 완료 " + done + "개 · 진행 중 " + doing + "개 · 단어장 " + books.length + "개");
    });
    return lines;
  },

  // 시험 종류 칸 하나: 제목, [+ 새 단어장], 그 종류의 단어장 카드(새로 만든 것이 먼저) 또는 빈 안내
  // 예: column("baekbaek", "백백시험") → h2 "백백시험", #btn-new-baekbaek, 백백시험 단어장 카드들
  column: function (examType, title) {
    var column = document.createElement("div");
    column.className = "book-column";
    column.setAttribute("data-exam", examType);

    var peek = Deco.face(Screens.home.PEEK[examType] || 0, 88);
    peek.classList.add("column-peek");
    column.appendChild(peek);

    var heading = document.createElement("h2");
    heading.textContent = title;
    column.appendChild(heading);

    var newBtn = document.createElement("button");
    newBtn.id = "btn-new-" + examType;
    newBtn.className = "btn btn-primary btn-icon";
    newBtn.appendChild(Deco.icon("plus", 20));
    newBtn.appendChild(document.createTextNode("새 단어장"));
    newBtn.addEventListener("click", function () { App.go("bookEdit", { examType: examType }); });
    column.appendChild(newBtn);

    var books = Books.sorted(App.data, examType);
    if (books.length === 0) {
      var empty = document.createElement("p");
      empty.className = "empty";
      empty.textContent = "아직 단어장이 없어요";
      column.appendChild(empty);
      return column;
    }

    // 이름 끝이 "N과"(1~40)인 단어장은 5×8 과 상자에, 나머지는 아래에 예전 카드로
    var split = Screens.home.splitByLesson(books);
    if (split.hasLesson) column.appendChild(Screens.home.lessonGrid(examType, split.byLesson));
    if (split.others.length > 0) {
      if (split.hasLesson) {
        var othersTitle = document.createElement("h3");
        othersTitle.className = "lesson-others-title";
        othersTitle.textContent = "그 밖의 단어장";
        column.appendChild(othersTitle);
      }
      var list = document.createElement("div");
      list.className = "book-list";
      split.others.forEach(function (book) { list.appendChild(Screens.home.card(book)); });
      column.appendChild(list);
    }
    return column;
  },

  LESSON_COUNT: 40,

  // 단어장 이름 끝의 과 번호. 없거나 1~40 밖이면 null
  // 예: "중2 영어 3과" → 3, "Lesson 12" → 12, "7" → 7, "제5과 " → 5, "기초 단어" → null, "41과" → null
  lessonOf: function (name) {
    var m = /(\d+)\s*과?\s*$/.exec(String(name || ""));
    if (!m) return null;
    var n = parseInt(m[1], 10);
    return n >= 1 && n <= Screens.home.LESSON_COUNT ? n : null;
  },

  // books(새것이 먼저)를 과 번호별로 나눈다. 같은 과가 여럿이면 가장 새것만 상자에, 나머지는 others로
  splitByLesson: function (books) {
    var byLesson = {};
    var others = [];
    var hasLesson = false;
    books.forEach(function (book) {
      var n = Screens.home.lessonOf(book.name);
      if (n === null || byLesson[n]) {
        others.push(book);
        return;
      }
      byLesson[n] = book;
      hasLesson = true;
    });
    return { byLesson: byLesson, others: others, hasLesson: hasLesson };
  },

  // 1~40과 작은 상자 (5칸 × 8줄). 단어장이 있으면 누르면 시험 선택, 없으면 흐리게 + 누르면 그 과 새 단어장
  lessonGrid: function (examType, byLesson) {
    var grid = document.createElement("div");
    grid.className = "lesson-grid";
    for (var n = 1; n <= Screens.home.LESSON_COUNT; n++) {
      grid.appendChild(Screens.home.lessonTile(examType, n, byLesson[n] || null));
    }
    return grid;
  },

  lessonTile: function (examType, n, book) {
    var tile = document.createElement("button");
    tile.className = "lesson-tile";
    tile.setAttribute("data-lesson", String(n));
    var label = document.createElement("span");
    label.className = "lesson-label";
    label.textContent = n + "과";
    tile.appendChild(label);

    if (!book) {
      tile.className += " empty-lesson";
      tile.title = n + "과 단어장 만들기";
      tile.addEventListener("click", function () {
        App.go("bookEdit", { examType: examType, prefill: { name: n + "과", text: "" } });
      });
      return tile;
    }

    tile.title = book.name + " · 단어 " + book.words.length + "개";
    if (Screens.home.isDone(book)) {
      tile.className += " done";
      var star = Deco.icon("star", 16);
      star.classList.add("lesson-star");
      tile.appendChild(star);
    }
    tile.addEventListener("click", function () { App.go("testSelect", { bookId: book.id }); });
    return tile;
  },

  // 시험 완료: 단어시험 단어장은 어려운 모드 통과, 백백시험 단어장은 주관식 통과
  isDone: function (book) {
    var progress = Progress.of(book, App.data.currentStudentId);
    return Books.examTypeOf(book.examType) === "baekbaek" ? !!progress.baekbaek.writePassed : !!progress.word.hardPassed;
  },

  // 단어장 카드 하나: 이름, 단어 수, [고치기]. 카드를 누르면 시험 선택(S3)
  card: function (book) {
    var card = document.createElement("div");
    card.className = "book-card";
    card.addEventListener("click", function () { App.go("testSelect", { bookId: book.id }); });

    var name = document.createElement("div");
    name.className = "book-name";
    name.textContent = book.name;
    card.appendChild(name);

    var count = document.createElement("div");
    count.className = "book-count";
    count.textContent = "단어 " + book.words.length + "개";
    card.appendChild(count);

    // 시험 완료 ⭐: 단어시험 단어장은 어려운 모드 통과, 백백시험 단어장은 주관식 통과
    var starText = Screens.home.isDone(book) ? Books.EXAM_TITLE[Books.examTypeOf(book.examType)] + " 완료 ⭐" : null;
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
