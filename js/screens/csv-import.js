// CSV로 한 번에 넣기 화면 (S14, U3) — docs/07_GRADE_BOOKS.md 5장
// [CSV 파일 고르기] → 미리보기: 과마다 단어 수와 상태(새로 만듦 / 이미 있음 / 단어 수 문제), 문제 있는 줄, 확인할 줄
//   → 이미 있는 과는 [건너뛰기]가 기본, [덮어쓰기]를 고를 수 있다 (덮어쓰면 시험 진행이 처음으로 돌아가는 과는 경고)
//   → 백업 파일 받기를 권하는 한 줄 → [넣기] → 결과 ("12개 과를 만들었어요, 3개 과는 건너뛰었어요, …")
// 홈의 [CSV로 내보내기]도 이 파일의 exportCsv를 쓴다. 파일 읽기·내려받기·오늘 날짜는 api에서 바꿔 끼운다 (테스트)
// CSV 읽기·나누기·계획·넣기·내보내기는 js/csv.js

Screens.csvImport = (function () {
  var MSG = {
    readFail: "파일을 읽지 못했어요",
    empty: "빈 파일이에요. 첫 줄에 학년, 과, 영어, 뜻을 적은 CSV 파일을 골라 주세요",
    // 예: ["뜻"] → "첫 줄(머리글)에 뜻 칸이 없어요. …"
    header: function (missing) {
      return "첫 줄(머리글)에 " + missing.join(", ") + " 칸이 없어요. 첫 줄에는 학년, 과, 영어, 뜻을 적어 주세요. " +
        "엑셀 파일(.xlsx)이면 엑셀에서 [다른 이름으로 저장]으로 CSV 파일을 만들어 골라 주세요";
    },
    noRows: "머리글 아래에 단어 줄이 없어요",
    broken: "글자가 깨진 곳이 있어요. 엑셀에서 [다른 이름으로 저장] → 'CSV UTF-8(쉼표로 분리)'로 다시 저장해 보세요",
    nothingNew: "새로 넣을 과가 없어요. 이미 있는 과를 바꾸려면 [덮어쓰기]를 골라 주세요",
    nothingAtAll: "넣을 수 있는 과가 없어요. 빨간 줄을 고친 뒤 파일을 다시 골라 주세요",
    resetWarn: "덮어쓰면 이 과의 시험 진행이 처음으로 돌아가요",
    // 예: "중1 3과, 중1 5과" → "중1 3과, 중1 5과의 시험 진행이 처음으로 돌아가요. 넣을까요?"
    resetConfirm: function (titles) { return titles + "의 시험 진행이 처음으로 돌아가요. 넣을까요?"; },
    backupLine: "넣기 전에 지금 자료를 백업 파일로 받아 두면 안심이에요.",
    backupDone: "백업 파일을 만들었어요. 내려받기 폴더에서 확인해 주세요",
    backupNotSaved: "백업 파일은 만들었지만 마지막 백업 날짜를 저장하지 못했어요"
  };
  var ENCODING = { "utf-8": "UTF-8 글자", "euc-kr": "한국어 엑셀 글자(CP949)" };
  // 머리글 예시 (07 문서 5장 파일 모양)
  var EXAMPLE = [
    ["학년", "과", "영어", "뜻"],
    ["중1", "1", "lend", "빌려주다, 대여하다"],
    ["중1", "1", "library", "도서관"],
    ["중1", "2", "borrow", "빌리다"],
    ["고1", "1", "sensible", "분별 있는, 현명한"]
  ];
  // 문제 있는 줄·확인할 줄 표에 한 번에 보일 줄 수 (넘치면 "그 밖에 N줄")
  var MAX_LINES = 300;

  // 요소 만들기. text는 언제나 textContent로 넣는다
  function el(tag, attrs, text) {
    var node = document.createElement(tag);
    Object.keys(attrs || {}).forEach(function (k) { node.setAttribute(k, attrs[k]); });
    if (text !== undefined) node.textContent = text;
    return node;
  }

  // 과 이름. 예: { grade: "m1", lesson: 3 } → "중1 3과"
  function placeOf(l) {
    return Books.gradeLabel(l.grade) + " " + l.lesson + "과";
  }

  // 확인 창에 보일 과 이름들 (5개 넘으면 줄인다). 예: 7개 → "중1 1과, …, 중1 5과 외 2개 과"
  function titlesOf(lessons) {
    var names = lessons.slice(0, 5).map(placeOf).join(", ");
    return lessons.length > 5 ? names + " 외 " + (lessons.length - 5) + "개 과" : names;
  }

  // 파일 안내 한 줄. 예: ("단어.csv", "euc-kr") → "단어.csv · 한국어 엑셀 글자(CP949)로 읽었어요"
  function fileLine(fileName, encoding) {
    return (fileName ? fileName + " · " : "") + ENCODING[encoding] + "로 읽었어요";
  }

  // 미리보기 요약. 예: "단어 줄 320줄 · 새로 만들 과 12개 · 이미 있는 과 3개 · 문제 있는 줄 2줄"
  function summaryLine(p) {
    var count = function (status) { return p.lessons.filter(function (l) { return l.status === status; }).length; };
    var parts = ["단어 줄 " + p.wordRows + "줄", "새로 만들 과 " + count("new") + "개", "이미 있는 과 " + count("exists") + "개",
      "문제 있는 줄 " + p.problemLines + "줄"];
    if (p.warnings.length > 0) parts.push("확인할 줄 " + p.warnings.length + "줄");
    return parts.join(" · ");
  }

  // [넣기]를 누르면 할 일 한 줄. 예: (만듦 12, 덮어씀 1, 건너뜀 2) → "[넣기]를 누르면 12개 과를 만들고 1개 과를 덮어써요 (2개 과는 건너뛰어요)"
  function planLine(todo) {
    var doing = [];
    if (todo.create.length > 0) doing.push(todo.create.length + "개 과를 만들" + (todo.overwrite.length > 0 ? "고" : "어요"));
    if (todo.overwrite.length > 0) doing.push(todo.overwrite.length + "개 과를 덮어써요");
    var line = "[넣기]를 누르면 " + doing.join(" ");
    return todo.skip.length > 0 ? line + " (" + todo.skip.length + "개 과는 건너뛰어요)" : line;
  }

  // 줄 안내 표 (문제 있는 줄: 빨강, 확인할 줄: 노랑): 줄 / 학년 / 과 / 영어 / 뜻 / 안내
  function linesTable(id, items, rowClass) {
    var wrap = el("div", { "class": "csv-table-wrap" });
    var table = el("table", { id: id, "class": "preview-table csv-lines" });
    var head = el("tr");
    ["줄", "학년", "과", "영어", "뜻", "안내"].forEach(function (h) { head.appendChild(el("th", {}, h)); });
    table.appendChild(el("thead")).appendChild(head);
    var body = el("tbody");
    items.slice(0, MAX_LINES).forEach(function (item) {
      var tr = el("tr", { "class": rowClass });
      tr.appendChild(el("td", {}, String(item.no)));
      item.cells.forEach(function (c) { tr.appendChild(el("td", {}, c)); });
      tr.appendChild(el("td", {}, item.message || ""));
      body.appendChild(tr);
    });
    table.appendChild(body);
    wrap.appendChild(table);
    if (items.length > MAX_LINES) wrap.appendChild(el("p", { "class": "hint" }, "그 밖에 " + (items.length - MAX_LINES) + "줄 더 있어요"));
    return wrap;
  }

  // 위 안내: 파일 모양과 예시 표
  function intro() {
    var box = el("div", { "class": "csv-intro" });
    box.appendChild(el("p", { "class": "hint" }, "엑셀 첫 줄에 학년, 과, 영어, 뜻을 적고, 그 아래에 한 줄에 단어 하나씩 적어 주세요."));
    var table = el("table", { "class": "csv-example" });
    EXAMPLE.forEach(function (row, i) {
      var tr = el("tr");
      row.forEach(function (c) { tr.appendChild(el(i === 0 ? "th" : "td", {}, c)); });
      table.appendChild(tr);
    });
    box.appendChild(table);
    box.appendChild(el("p", { "class": "hint" }, "학년은 중1~고3, 과는 1~40이에요. 뜻은 단어장 입력칸처럼 쉼표로 여러 개 적을 수 있어요."));
    box.appendChild(el("p", { "class": "hint" }, "엑셀에서 [다른 이름으로 저장]을 누르고 파일 형식을 CSV로 골라 저장한 파일을 넣어 주세요."));
    return box;
  }

  function render(container) {
    var state = { plan: null, decoded: null, fileName: "", choices: {} };

    var screen = el("div", { "class": "screen csv-screen" });
    var topBar = el("div", { "class": "top-bar" });
    var homeBtn = el("button", { id: "btn-home", "class": "btn" }, "홈으로");
    homeBtn.addEventListener("click", function () { App.go("home"); });
    topBar.appendChild(homeBtn);
    topBar.appendChild(el("h1", { "class": "select-title" }, "CSV로 한 번에 넣기"));
    screen.appendChild(topBar);

    var introBox = intro();
    screen.appendChild(introBox);

    var pickRow = el("div", { "class": "csv-actions" });
    var pickBtn = el("button", { id: "btn-csv-pick", "class": "btn btn-primary" }, "CSV 파일 고르기");
    var fileInput = el("input", { id: "csv-file", type: "file", accept: ".csv,text/csv" });
    fileInput.hidden = true;
    pickRow.appendChild(pickBtn);
    pickRow.appendChild(fileInput);
    screen.appendChild(pickRow);

    var message = el("p", { id: "csv-message", "class": "message-error" });
    screen.appendChild(message);
    var preview = el("div", { id: "csv-preview" });
    screen.appendChild(preview);
    container.appendChild(screen);

    pickBtn.addEventListener("click", function () { fileInput.click(); });
    fileInput.addEventListener("change", function () {
      var file = fileInput.files && fileInput.files[0];
      fileInput.value = ""; // 같은 파일을 다시 골라도(고친 뒤) change가 오게
      if (file) api.readBytes(file, function (bytes) { open(bytes, file.name); });
    });

    // 파일 바이트를 읽어 미리보기를 그린다 (테스트에서는 api.openBytes로 바로 부른다)
    function open(bytes, fileName) {
      message.textContent = "";
      preview.innerHTML = "";
      state.plan = null;
      state.choices = {};
      pickBtn.textContent = "다른 파일 고르기";
      if (!bytes) { message.textContent = MSG.readFail; return; }
      var decoded = Csv.decode(bytes);
      if (decoded.encoding === null) { message.textContent = MSG.readFail; return; }
      var thePlan = Csv.plan(App.data, decoded.text);
      if (thePlan.problem === "empty") { message.textContent = MSG.empty; return; }
      if (thePlan.problem === "header") { message.textContent = MSG.header(thePlan.missing); return; }
      if (thePlan.wordRows === 0) { message.textContent = MSG.noRows; return; }
      state.plan = thePlan;
      state.decoded = decoded;
      state.fileName = fileName || "";
      drawPreview();
    }
    api.openBytes = open;

    var refreshers = []; // 고른 것이 바뀌면 다시 그릴 것들 (덮어쓰기 버튼·경고, [넣기] 줄)

    function refresh() {
      refreshers.forEach(function (f) { f(); });
    }

    function choose(key, value) {
      state.choices[key] = value;
      refresh();
    }

    // 과 표 한 줄: 학년·과 / 단어 수 / 상태 / 할 일
    function lessonRow(l) {
      var classes = { "new": "csv-row-new", exists: "csv-row-exists", count: "row-error" };
      var tr = el("tr", { "class": classes[l.status], "data-key": l.key });
      tr.appendChild(el("td", {}, placeOf(l)));
      tr.appendChild(el("td", {}, l.words.length + "개"));

      var status = el("td", { "class": "csv-status" });
      if (l.status === "new") status.textContent = "새로 만들어요";
      else if (l.status === "exists") status.textContent = "이미 있음 · " + (l.same ? "단어가 같아요" : "단어가 달라요");
      else status.textContent = l.countMessage + " (" + Csv.ranges(l.rows, "줄") + ")";
      if (l.status !== "count" && l.countLevel === "warn") status.appendChild(el("span", { "class": "csv-count-warn" }, l.countMessage));
      tr.appendChild(status);

      var action = el("td", { "class": "csv-action" });
      if (Csv.choosable(l)) {
        var skipBtn = el("button", { "class": "btn btn-small csv-choice", "data-choice": "skip" }, "건너뛰기");
        var overBtn = el("button", { "class": "btn btn-small csv-choice", "data-choice": "overwrite" }, "덮어쓰기");
        var warn = el("p", { "class": "csv-reset-warn" }, MSG.resetWarn);
        skipBtn.addEventListener("click", function () { choose(l.key, "skip"); });
        overBtn.addEventListener("click", function () { choose(l.key, "overwrite"); });
        action.appendChild(skipBtn);
        action.appendChild(overBtn);
        action.appendChild(warn);
        refreshers.push(function () {
          var over = state.choices[l.key] === "overwrite";
          skipBtn.className = "btn btn-small csv-choice" + (over ? "" : " chosen");
          overBtn.className = "btn btn-small csv-choice" + (over ? " chosen" : "");
          skipBtn.setAttribute("aria-pressed", over ? "false" : "true");
          overBtn.setAttribute("aria-pressed", over ? "true" : "false");
          warn.hidden = !(over && l.reset);
        });
      } else {
        action.textContent = l.status === "new" ? "만들어요" : (l.status === "exists" ? "건너뛰어요" : "넣지 않아요");
      }
      tr.appendChild(action);
      return tr;
    }

    function drawPreview() {
      var p = state.plan;
      refreshers = [];
      preview.innerHTML = "";
      preview.appendChild(el("p", { id: "csv-file-info", "class": "hint" }, fileLine(state.fileName, state.decoded.encoding)));
      if (state.decoded.broken) preview.appendChild(el("p", { id: "csv-broken", "class": "notice" }, MSG.broken));
      preview.appendChild(el("p", { id: "csv-summary", "class": "csv-summary" }, summaryLine(p)));

      if (p.lessons.length > 0) {
        var choosables = p.lessons.filter(Csv.choosable);
        if (choosables.length >= 2) {
          // 이미 있는 과가 많을 때 한 번에 고르기
          var bulk = el("div", { "class": "csv-bulk" });
          bulk.appendChild(el("span", {}, "단어가 다른 과 " + choosables.length + "개:"));
          var skipAll = el("button", { id: "btn-csv-skip-all", "class": "btn btn-small" }, "모두 건너뛰기");
          var overAll = el("button", { id: "btn-csv-overwrite-all", "class": "btn btn-small" }, "모두 덮어쓰기");
          skipAll.addEventListener("click", function () {
            choosables.forEach(function (l) { state.choices[l.key] = "skip"; });
            refresh();
          });
          overAll.addEventListener("click", function () {
            choosables.forEach(function (l) { state.choices[l.key] = "overwrite"; });
            refresh();
          });
          bulk.appendChild(skipAll);
          bulk.appendChild(overAll);
          preview.appendChild(bulk);
        }
        var wrap = el("div", { "class": "csv-table-wrap" });
        var table = el("table", { id: "csv-lessons", "class": "preview-table csv-lessons" });
        var head = el("tr");
        ["학년·과", "단어", "상태", "할 일"].forEach(function (h) { head.appendChild(el("th", {}, h)); });
        table.appendChild(el("thead")).appendChild(head);
        var body = el("tbody");
        p.lessons.forEach(function (l) { body.appendChild(lessonRow(l)); });
        table.appendChild(body);
        wrap.appendChild(table);
        preview.appendChild(wrap);
      }

      if (p.problems.length > 0) {
        preview.appendChild(el("h3", { "class": "csv-lines-title" }, "문제 있는 줄 (넣지 않아요)"));
        preview.appendChild(linesTable("csv-problems", p.problems, "row-error"));
      }
      if (p.warnings.length > 0) {
        preview.appendChild(el("h3", { "class": "csv-lines-title" }, "확인할 줄 (넣어요)"));
        preview.appendChild(linesTable("csv-warnings", p.warnings, "row-warning"));
      }

      // 넣기 전에 백업 받기를 권하는 한 줄 (07 문서 5장 5)
      var backupBox = el("div", { "class": "csv-backup" });
      backupBox.appendChild(el("span", {}, MSG.backupLine));
      var backupBtn = el("button", { id: "btn-csv-backup", "class": "btn btn-small" }, "백업 파일 받기");
      var backupMessage = el("span", { id: "csv-backup-message", "class": "csv-backup-message" });
      backupBtn.addEventListener("click", function () { onBackup(backupMessage); });
      backupBox.appendChild(backupBtn);
      backupBox.appendChild(backupMessage);
      preview.appendChild(backupBox);

      var planText = el("p", { id: "csv-plan-line", "class": "csv-plan-line" });
      preview.appendChild(planText);
      var actions = el("div", { "class": "csv-actions" });
      var insertBtn = el("button", { id: "btn-csv-insert", "class": "btn btn-primary" }, "넣기");
      insertBtn.addEventListener("click", onInsert);
      actions.appendChild(insertBtn);
      preview.appendChild(actions);
      var insertMessage = el("p", { id: "csv-insert-message", "class": "message-error" });
      preview.appendChild(insertMessage);
      state.insertMessage = insertMessage;

      refreshers.push(function () {
        var todo = Csv.actions(p, state.choices);
        var any = todo.create.length + todo.overwrite.length > 0;
        insertBtn.disabled = !any;
        if (any) planText.textContent = planLine(todo);
        else planText.textContent = p.lessons.some(function (l) { return l.status === "exists"; }) ? MSG.nothingNew : MSG.nothingAtAll;
        insertMessage.textContent = "";
      });
      refresh();
    }

    // 백업 파일 받기: 백업 화면(S12)의 [백업 파일 내보내기]와 같다 (마지막 백업 날짜도 저장)
    function onBackup(backupMessage) {
      var now = api.now();
      var saved = App.changeAndSave(function () { App.data.lastBackupAt = now.toISOString(); });
      if (!saved && App.saveProblem === "conflict") {
        backupMessage.textContent = App.saveFailMessage();
        backupMessage.className = "csv-backup-message message-error";
        return;
      }
      api.download(AppStorage.backupFileName(now), AppStorage.backupText(App.data), "application/json");
      backupMessage.textContent = saved ? MSG.backupDone : MSG.backupNotSaved;
      backupMessage.className = "csv-backup-message" + (saved ? "" : " message-error");
    }

    function onInsert() {
      var todo = Csv.actions(state.plan, state.choices);
      if (todo.create.length + todo.overwrite.length === 0) return;
      // 덮어쓰면 시험 진행이 지워지는 과가 있으면 한 번 더 묻는다 (지금 규칙 needsResetConfirm, 07 문서 5장 3)
      var resets = todo.overwrite.filter(function (l) { return l.reset; });
      if (resets.length > 0 && !App.confirm(MSG.resetConfirm(titlesOf(resets)))) return;

      var out = null;
      var saved = App.changeAndSave(function () {
        out = Csv.apply(App.data, state.plan, state.choices);
        // 홈은 바뀐 과 가운데 첫 학년을 보여 준다 (단어장 만들기에서 저장한 학년을 보여 주는 것과 같다)
        var changed = out.created.concat(out.overwritten).sort(function (a, b) {
          return Csv.gradeOrder(a.grade) - Csv.gradeOrder(b.grade) || a.lesson - b.lesson;
        });
        if (changed.length > 0) App.data.settings.lastGrade = changed[0].grade;
      });
      if (!saved) {
        state.insertMessage.textContent = App.saveFailMessage();
        return;
      }
      if (Screens.home) Screens.home.grade = null;
      drawResult(out);
    }

    // 결과: 한 줄 요약 + 학년마다 만든·덮어쓴 과 + [홈으로]
    function drawResult(out) {
      introBox.hidden = true;
      pickRow.hidden = true;
      message.hidden = true;
      preview.innerHTML = "";
      var box = el("div", { id: "csv-result", "class": "csv-result" });
      box.appendChild(el("h2", {}, "다 넣었어요"));
      box.appendChild(el("p", { id: "csv-result-text" }, Csv.resultMessage(out, state.plan.problemLines)));
      var list = el("ul", { id: "csv-result-grades", "class": "csv-result-grades" });
      Books.GRADES.forEach(function (g) {
        var nums = function (lessons) {
          return lessons.filter(function (l) { return l.grade === g.id; }).map(function (l) { return l.lesson; });
        };
        var made = nums(out.created);
        var over = nums(out.overwritten);
        if (made.length + over.length === 0) return;
        var parts = [];
        if (made.length > 0) parts.push("만든 과 " + Csv.ranges(made, "과"));
        if (over.length > 0) parts.push("덮어쓴 과 " + Csv.ranges(over, "과"));
        list.appendChild(el("li", {}, g.label + ": " + parts.join(" · ")));
      });
      box.appendChild(list);
      var doneBtn = el("button", { id: "btn-csv-done", "class": "btn btn-primary" }, "홈으로");
      doneBtn.addEventListener("click", function () { App.go("home"); });
      box.appendChild(doneBtn);
      preview.appendChild(box);
    }
  }

  // [CSV로 내보내기] (홈, 07 문서 5장 내보내기): 그 학년(grade가 없으면 모든 학년)의 과 단어장을 CSV 파일로 내려받는다
  // 결과: 홈에 보일 안내 { ok, text }
  // 예: 중1 과 단어장 12개(단어 300개) → { ok: true, text: "중1 12개 과(단어 300개)를 CSV 파일로 내려받았어요" }
  //     과 단어장 없음 → { ok: false, text: "중1에는 내보낼 과 단어장이 없어요" }
  function exportCsv(grade) {
    var out = Csv.exportText(App.data, grade);
    if (out.lessons === 0) {
      return { ok: false, text: (grade ? Books.gradeLabel(grade) + "에는 " : "") + "내보낼 과 단어장이 없어요" };
    }
    api.download(Csv.exportFileName(grade, api.now()), out.text, "text/csv;charset=utf-8");
    var text = (grade ? Books.gradeLabel(grade) : "전체") + " " + out.lessons + "개 과(단어 " + out.words + "개)를 CSV 파일로 내려받았어요";
    if (out.others > 0) text += ". 과 없는 단어장 " + out.others + "개는 넣지 않았어요";
    return { ok: true, text: text };
  }

  var api = {
    render: render,
    exportCsv: exportCsv,
    openBytes: function () {}, // 화면을 그리면 그 화면의 열기로 바뀐다 (테스트에서 파일 대신 바이트로 부른다)
    now: function () { return new Date(); },
    // 파일 내려받기 (테스트에서 바꿔 끼운다). type: "text/csv;charset=utf-8" 또는 "application/json"
    download: function (fileName, text, type) {
      var url = URL.createObjectURL(new Blob([text], { type: type }));
      var link = document.createElement("a");
      link.href = url;
      link.download = fileName;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
    },
    // 고른 파일의 바이트 읽기 (글자 방식은 Csv.decode가 고른다). 읽지 못하면 null
    readBytes: function (file, done) {
      var reader = new FileReader();
      reader.onload = function () { done(reader.result); };
      reader.onerror = function () { done(null); };
      reader.readAsArrayBuffer(file);
    }
  };
  return api;
})();
