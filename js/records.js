// records.js — 기록(S10)·오답노트(S11) 계산 (docs/05_DATA_SCREENS.md 2장 Attempt, 3장 S10·S11)
// 화면과 따로, 저장된 시도 기록(data.attempts)에서 목록을 만든다.
// 문법 기록(kind "grammar", U4)은 단어 기록 목록에 넣지 않고 grammarList로 따로 만든다
// 과학 기록(kind "science", SC5)도 단어 기록 목록에 넣지 않고 scienceList로 따로 만든다

var Records = (function () {
  // 단계 이름 (단어시험)
  var STAGE_LABEL = { mcq: "5지선다", hard: "어려운 모드" };
  // 기록의 시험 이름
  var EXAM_LABEL = { word: "단어시험" };
  var DELETED_BOOK = "(삭제된 단어장)";

  // 기록 화면 [단어] 칸에 보이는 시도인지. 옛 백백시험 기록(mode "baekbaek")은 지우지 않고 저장해 두지만(백업 파일에도 남는다)
  // 기록 화면에는 보이지 않는다 (2026-12-18 사용자 결정, U1). 문법 기록은 [문법] 칸에 따로 보인다 (U4)
  // 예: { mode: "word" } → true, { mode: "baekbaek" } → false, { kind: "grammar" } → false, { kind: "science" } → false
  function shown(a) {
    return a.mode !== "baekbaek" && a.kind !== "grammar" && a.kind !== "science";
  }

  function two(n) {
    return (n < 10 ? "0" : "") + n;
  }

  // 현지 날짜 "11월 29일"
  // 예: dayLabel("2026-11-29T06:30:00.000Z") → 한국 시각이면 "11월 29일"
  function dayLabel(iso) {
    var d = new Date(iso);
    return (d.getMonth() + 1) + "월 " + d.getDate() + "일";
  }

  // 현지 날짜와 시각 "11월 29일 15:30" (시·분은 두 자리)
  // 예: 1월 5일 9시 5분 → "1월 5일 09:05"
  function dateLabel(iso) {
    var d = new Date(iso);
    return dayLabel(iso) + " " + two(d.getHours()) + ":" + two(d.getMinutes());
  }

  // 시도 기록 목록. 최근(endedAt)이 먼저. 옛 백백시험 기록은 빠진다 (shown)
  // filter: "all"(없어도 됨) | 단어장 id | "deleted"(지운 단어장의 기록만)
  // Row = { attempt, when, bookName, examLabel, stageLabel, passed, score }
  // 예: 3과 5지선다 10개 중 9개 통과 → { when: "11월 29일 15:30", bookName: "3과", examLabel: "단어시험",
  //     stageLabel: "5지선다", passed: true, score: "9 / 10" }
  //     옛 백백시험 기록(mode "baekbaek") → 목록에 없음
  function list(data, filter) {
    var f = filter || "all";
    return data.attempts
      .filter(function (a) {
        if (!shown(a)) return false;
        if (f === "all") return true;
        if (f === "deleted") return !Books.find(data, a.bookId) && !SpecialTests.isId(a.bookId);
        return a.bookId === f;
      })
      .slice()
      .sort(function (a, b) {
        if (a.endedAt === b.endedAt) return 0;
        return a.endedAt < b.endedAt ? 1 : -1;
      })
      .map(function (a) {
        var book = Books.find(data, a.bookId);
        return {
          attempt: a,
          when: dateLabel(a.endedAt),
          bookName: bookNameOf(book, a.bookId),
          examLabel: EXAM_LABEL[a.mode] || EXAM_LABEL.word,
          stageLabel: STAGE_LABEL[a.stage] || a.stage,
          passed: a.result === "pass",
          score: a.correct + " / " + a.total
        };
      });
  }

  // 기록의 단어장 이름: 단어장이면 "중1 3과", 오답 시험·전체 랜덤 시험(U14)이면 그 이름, 지운 단어장이면 (삭제된 단어장)
  // 예: bookNameOf(null, "special-wrong") → "오답 시험", bookNameOf(null, "b1") → "(삭제된 단어장)"
  function bookNameOf(book, bookId) {
    if (book) return Books.title(book);
    return SpecialTests.isId(bookId) ? SpecialTests.nameOf(bookId) : DELETED_BOOK;
  }

  // 기록 화면의 단어장 고르기: 모든 단어장 + 지금 단어장 + 지운 단어장의 (보이는) 기록이 있으면 (삭제된 단어장)
  // 단어장 순서(U2): 학년 순 → 과 번호 순 → 과 없는 단어장은 그 학년 끝에 이름순. 보이는 이름은 Books.title("중1 3과")
  // 이름이 같은 단어장이 여럿이면(과 없는 단어장끼리 등) 만든 날짜·시각을 붙여 구별한다
  // 예: 중1 [3과, 1과, 기초], 지운 단어장 기록 있음 → [모든 단어장, 중1 1과, 중1 3과, 기초, (삭제된 단어장)]
  //     오답 시험 기록 있음(U14) → [모든 단어장, …단어장, 오답 시험, (삭제된 단어장)]
  //     과 없는 "백백 1회"가 둘 → [모든 단어장, 백백 1회 (11월 1일 15:30 만듦), 백백 1회 (11월 5일 09:05 만듦)]
  function bookOptions(data) {
    var options = [{ value: "all", label: "모든 단어장" }];
    var titleCount = {};
    data.books.forEach(function (b) { var t = Books.title(b); titleCount[t] = (titleCount[t] || 0) + 1; });
    function gradeIndex(b) {
      for (var i = 0; i < Books.GRADES.length; i++) if (Books.GRADES[i].id === b.grade) return i;
      return Books.GRADES.length;
    }
    data.books.slice()
      .sort(function (a, b) {
        var la = Books.isLesson(a.lesson) ? a.lesson : Books.LESSON_COUNT + 1;
        var lb = Books.isLesson(b.lesson) ? b.lesson : Books.LESSON_COUNT + 1;
        return gradeIndex(a) - gradeIndex(b) || la - lb ||
          Books.title(a).localeCompare(Books.title(b), "ko") || (a.createdAt < b.createdAt ? -1 : a.createdAt > b.createdAt ? 1 : 0);
      })
      .forEach(function (b) {
        var t = Books.title(b);
        var made = titleCount[t] > 1 && b.createdAt ? " (" + dateLabel(b.createdAt) + " 만듦)" : "";
        options.push({ value: b.id, label: t + made });
      });
    // 오답 시험·전체 랜덤 시험(U14): 기록이 있으면 단어장 다음에
    SpecialTests.ORDER.forEach(function (kind) {
      var id = SpecialTests.KINDS[kind].id;
      if (data.attempts.some(function (a) { return shown(a) && a.bookId === id; })) {
        options.push({ value: id, label: SpecialTests.KINDS[kind].name });
      }
    });
    var hasDeleted = data.attempts.some(function (a) {
      return shown(a) && !Books.find(data, a.bookId) && !SpecialTests.isId(a.bookId);
    });
    if (hasDeleted) options.push({ value: "deleted", label: DELETED_BOOK });
    return options;
  }

  // ===== 문법 기록 (U4) =====

  // 문법 기록 목록. 최근(endedAt)이 먼저
  // Row = { attempt, when, unitName, kindLabel, resultLabel, passed, score, pending(채점 보류 수), judged(부모님이 판정한 수) }
  // 예: 중1 2단원 시험 10문제 중 8개 → { unitName: "중1 문법 2. 일반동사 현재형", kindLabel: "시험", resultLabel: "통과",
  //     passed: true, score: "80점 (8 / 10)" }
  //     오답 다시 풀기 5문제 중 3개 → { kindLabel: "오답 다시 풀기", resultLabel: "끝", passed: false, score: "3 / 5" }
  //     고난이도(level "advanced", U6) 시험 10문제 중 9개 → { kindLabel: "고난이도 시험", resultLabel: "통과 🏆", advanced: true, ... }
  //     고난이도 오답 다시 풀기 → { kindLabel: "고난이도 오답 다시 풀기", resultLabel: "끝" }
  //     종합 시험(level "final", U8) 1·3·4단원 20문제 중 18개 → { unitName: "중1 문법 종합 시험 (1·3·4단원)", kindLabel: "종합 시험",
  //       resultLabel: "통과 👑", final: true, score: "90점 (18 / 20)" }
  function grammarList(data) {
    // 끝난 시각이 같으면 나중에 저장한 것이 위로
    return data.attempts
      .filter(function (a) { return !!a && a.kind === "grammar" && Array.isArray(a.items); })
      .map(function (a, i) { return { a: a, i: i }; })
      .sort(function (x, y) {
        if (x.a.endedAt === y.a.endedAt) return y.i - x.i;
        return x.a.endedAt < y.a.endedAt ? 1 : -1;
      })
      .map(function (x) {
        var a = x.a;
        var retry = !!a.retry;
        var hasGrammar = typeof Grammar !== "undefined";
        var advanced = a.level === "advanced";
        var fin = a.level === "final";
        var finalTest = fin && Array.isArray(a.unitIds);
        return {
          attempt: a,
          when: dateLabel(a.endedAt),
          unitName: hasGrammar ? (finalTest ? Grammar.attemptLabel(a) : Grammar.unitLabel(a.unitId))
            : "문법 " + (finalTest ? "종합 시험" : a.unitId),
          kindLabel: (advanced ? "고난이도 " : fin ? "종합 " : "") + (retry ? "오답 다시 풀기" : "시험"),
          resultLabel: retry ? "끝" : a.result === "pass" ? (advanced ? "통과 🏆" : fin ? "통과 👑" : "통과") : "실패",
          advanced: advanced,
          final: fin,
          passed: !retry && a.result === "pass",
          score: retry ? a.correct + " / " + a.total : a.score + "점 (" + a.correct + " / " + a.total + ")",
          pending: a.items.filter(function (it) { return !!it && it.correct === null; }).length,
          judged: a.items.filter(function (it) { return !!it && !!it.judged; }).length,
          aiAccepted: a.items.filter(function (it) { return !!it && it.ai === "accepted"; }).length,
          aiRejected: a.items.filter(function (it) { return !!it && it.ai === "rejected"; }).length
        };
      });
  }

  // ===== 과학 기록 (SC5) =====

  // 과학 기록 목록. 최근(endedAt)이 먼저 (끝난 시각이 같으면 나중에 저장한 것이 위로)
  // Row = { attempt, when, lessonName, kindLabel, resultLabel, passed, score }
  // 예: 견본 레슨 5문제 다 맞힘 → { lessonName: "Ⅰ-1 ① 순물질과 혼합물, 녹는점과 끓는점", kindLabel: "시험",
  //     resultLabel: "통과 ⭐", passed: true, score: "100점 (5 / 5)" }
  //     오답 다시 풀기 3문제 중 2개 → { kindLabel: "오답 다시 풀기", resultLabel: "끝", passed: false, score: "2 / 3" }
  //     (SC6) 중단원 시험 10문제 중 8개 → { lessonName: "Ⅰ-1 물질의 특성", kindLabel: "중단원 시험", resultLabel: "통과 🏆", score: "80점 (8 / 10)" }
  //     (SC7) 종합 시험 25문제 중 23개 → { lessonName: "과학 종합 시험 (Ⅰ-1 · Ⅰ-2 · Ⅱ-1)", kindLabel: "종합 시험", resultLabel: "통과 👑", score: "92점 (23 / 25)" }
  //     종합 오답 다시 풀기 → { lessonName: "Ⅰ-1 물질의 특성", kindLabel: "종합 오답 다시 풀기", resultLabel: "끝" }
  function scienceList(data) {
    return data.attempts
      .filter(function (a) { return !!a && a.kind === "science" && Array.isArray(a.items); })
      .map(function (a, i) { return { a: a, i: i }; })
      .sort(function (x, y) {
        if (x.a.endedAt === y.a.endedAt) return y.i - x.i;
        return x.a.endedAt < y.a.endedAt ? 1 : -1;
      })
      .map(function (x) {
        var a = x.a;
        var retry = !!a.retry;
        var chapter = a.level === "chapter"; // 중단원 시험 (SC6): 이름은 중단원, 통과는 🏆
        var fin = a.level === "final";       // 종합 시험 (SC7): 이름은 고른 중단원들, 통과는 👑. 종합 오답 다시 풀기는 중단원 하나
        var hasScience = typeof Science !== "undefined";
        return {
          attempt: a,
          when: dateLabel(a.endedAt),
          final: fin,
          lessonName: fin && !retry ? (hasScience ? ScienceQuiz.finalLabel(a.chapterIds) : "과학 종합 시험")
            : chapter || fin ? (hasScience ? Science.chapterShortLabel(a.chapterId) : "과학 " + a.chapterId)
            : hasScience ? Science.lessonLabel(a.lessonId) : "과학 " + a.lessonId,
          kindLabel: retry ? (fin ? "종합 오답 다시 풀기" : "오답 다시 풀기") : fin ? "종합 시험" : chapter ? "중단원 시험" : "시험",
          resultLabel: retry ? "끝" : a.result === "pass" ? (fin ? "통과 👑" : chapter ? "통과 🏆" : "통과 ⭐") : "실패",
          passed: !retry && a.result === "pass",
          score: retry ? a.correct + " / " + a.total : a.score + "점 (" + a.correct + " / " + a.total + ")"
        };
      });
  }

  // ===== 오답노트 (S11) =====

  // 오답노트 목록: 모든 시도의 틀린 문제를 영어(소문자)로 합친다 (05 문서 2장, 결정 J)
  // 옛 백백시험 기록의 틀린 단어도 모은다 (기록 화면에서는 숨기지만 단어 공부에는 쓴다)
  // 오답 졸업(U15, 02 문서 "오답 졸업"): 지금 학생이 졸업한 단어는 졸업한 시각 뒤에 틀린 것만 센다 (없으면 목록에서 빠진다)
  // Entry = { en(가장 최근 기록의 철자), meaning, count, lastAt }
  // 정렬: 많이 틀린 순 → 최근에 틀린 순 → 영어 순
  // 예: big 2번 + Big 1번 + run 1번 → [{ en: "big", count: 3 }, { en: "run", count: 1 }]
  //     big 3번 틀린 뒤 졸업 → big 빠짐 / 졸업 뒤 big 1번 더 틀림 → { en: "big", count: 1 }
  function wrongNote(data) {
    var byKey = {};
    var entries = [];
    var graduated = graduatedOf(data);
    data.attempts.forEach(function (a) {
      (a.wrongItems || []).forEach(function (item) {
        if (!item || typeof item.en !== "string" || item.en === "") return;
        var key = item.en.toLowerCase();
        if (graduated[key] && !(a.endedAt > graduated[key])) return; // 졸업 전에 틀린 것
        var e = byKey[key];
        if (!e) {
          e = byKey[key] = { en: item.en, count: 0, lastAt: "", seen: [] };
          entries.push(e);
        }
        e.count++;
        e.seen.push({ item: item, at: a.endedAt });
        if (a.endedAt >= e.lastAt) {
          e.lastAt = a.endedAt;
          e.en = item.en;
        }
      });
    });
    return entries
      .map(function (e) {
        var items = e.seen.slice()
          .sort(function (x, y) { return x.at < y.at ? -1 : x.at > y.at ? 1 : 0; })
          .map(function (s) { return s.item; });
        return { en: e.en, meaning: meaningOf(data, e.en, items), count: e.count, lastAt: e.lastAt };
      })
      .sort(function (x, y) {
        if (x.count !== y.count) return y.count - x.count;
        if (x.lastAt !== y.lastAt) return x.lastAt < y.lastAt ? 1 : -1;
        return x.en.localeCompare(y.en);
      });
  }

  // 지금 학생의 오답 졸업 칸 { 영어 소문자: 졸업한 시각 } (U15). 없으면 빈 칸
  function graduatedOf(data) {
    var all = data.graduated;
    var mine = all && typeof all === "object" ? all[data.currentStudentId] : null;
    return mine && typeof mine === "object" ? mine : {};
  }

  // 지금 졸업해 있는 단어 수: 졸업한 뒤 다시 틀리지 않은 단어 (오답노트 위 "오답에서 졸업한 단어 N개", U15)
  // 예: apple·cat 졸업, 그 뒤 cat을 또 틀림 → 1
  function graduatedCount(data) {
    var graduated = graduatedOf(data);
    var again = {};
    data.attempts.forEach(function (a) {
      (a.wrongItems || []).forEach(function (item) {
        if (!item || typeof item.en !== "string") return;
        var key = item.en.toLowerCase();
        if (graduated[key] && a.endedAt > graduated[key]) again[key] = true;
      });
    });
    return Object.keys(graduated).filter(function (key) { return !again[key]; }).length;
  }

  // 오답 졸업 (U15): 오답 시험 어려운 모드를 통과한 시도(attempt)에서 맞힌 단어를 졸업시킨다
  // 자료(data)를 바꾸므로 App.changeAndSave 안에서 부른다. 졸업한 단어 수를 돌려준다
  // words: 그 시험의 단어 [{ en }], attempt.wrongItems에 있는 단어(틀린 단어, "부모님 확인 필요" 포함)는 졸업하지 않는다
  // 예: 단어 30개, 틀린 2개 → 28개 졸업 (졸업 시각은 attempt.endedAt)
  function graduate(data, studentId, words, attempt) {
    var wrong = {};
    (attempt.wrongItems || []).forEach(function (item) {
      if (item && typeof item.en === "string") wrong[item.en.toLowerCase()] = true;
    });
    if (!data.graduated || typeof data.graduated !== "object" || Array.isArray(data.graduated)) data.graduated = {};
    var mine = data.graduated[studentId];
    if (!mine || typeof mine !== "object" || Array.isArray(mine)) mine = data.graduated[studentId] = {};
    var n = 0;
    var done = {};
    words.forEach(function (w) {
      var key = String(w.en).toLowerCase();
      if (wrong[key] || done[key]) return;
      done[key] = true;
      mine[key] = attempt.endedAt;
      n++;
    });
    return n;
  }

  // 오답노트 단어의 뜻 (05 문서 3장 S11)
  // 1) 지금 단어장 가운데 그 영어(소문자)가 있는 단어장 중 가장 최근에 수정한(updatedAt) 단어장의 뜻
  // 2) 없으면(단어장을 지움) 가장 최근 기록에서: 제시어가 영어면 정답 글(뜻), 아니면 제시어(뜻)
  // items: 그 단어의 틀린 기록 (시간 순, 마지막이 가장 최근)
  // 예: 단어장 없음, 기록 { prompt: "huge", expected: "큰, 거대한" } → "큰, 거대한"
  //     기록 { prompt: "기쁜", expected: "glad" }(한→영) → "기쁜", 제거 단계 { prompt: "넓은" } → "넓은"
  function meaningOf(data, en, items) {
    var key = en.toLowerCase();
    var best = null;
    data.books.forEach(function (book) {
      (book.words || []).forEach(function (w) {
        if (w.en.toLowerCase() !== key) return;
        if (!best || book.updatedAt > best.book.updatedAt) best = { book: book, word: w };
      });
    });
    if (best) return best.word.meanings.join(", ");
    var latest = items[items.length - 1];
    if (!latest) return "";
    var prompt = String(latest.prompt || "");
    return prompt.toLowerCase() === key ? String(latest.expected || "") : prompt;
  }

  // 새 단어장 입력칸 글: "영어 - 뜻" 줄. 영어에 " - "나 ":"가 있으면 그 줄만 탭으로 나눈다 (탭이 가장 먼저 나뉘어서 영어가 그대로)
  // 예: [{ en: "big", meaning: "큰" }, { en: "run", meaning: "달리다, 운영하다" }] → "big - 큰\nrun - 달리다, 운영하다"
  //     { en: "well - known", meaning: "잘 알려진" } → "well - known\t잘 알려진"
  function bookText(entries) {
    return entries.map(function (e) {
      return (/ - |:/.test(e.en) ? e.en + "\t" : e.en + " - ") + e.meaning;
    }).join("\n");
  }

  // 단어장을 클리어한(단어시험 마지막 단계 통과) 날짜들. 오래된 것이 먼저. 별을 초기화해도 시도 기록에서 계산하므로 남는다
  // 옛 백백시험 기록은 단어시험 클리어로 세지 않는다 (U1: 바꾼 단어장의 진행은 처음부터)
  // 예: 어려운 모드 12월 1일·12월 10일 통과 → ["12월 1일 15:30", "12월 10일 09:05"]
  function clearDates(data, book, studentId) {
    var mode = "word";
    var stage = Progress.FINAL_STAGE[mode];
    return data.attempts
      .filter(function (a) {
        return a.bookId === book.id && a.mode === mode && a.stage === stage && a.result === "pass" &&
          (!a.studentId || !studentId || a.studentId === studentId);
      })
      .map(function (a) { return a.endedAt; })
      .sort()
      .map(dateLabel);
  }

  return {
    clearDates: clearDates,
    DELETED_BOOK: DELETED_BOOK,
    dayLabel: dayLabel,
    dateLabel: dateLabel,
    list: list,
    bookOptions: bookOptions,
    grammarList: grammarList,
    scienceList: scienceList,
    wrongNote: wrongNote,
    graduatedCount: graduatedCount,
    graduate: graduate,
    meaningOf: meaningOf,
    bookText: bookText
  };
})();
