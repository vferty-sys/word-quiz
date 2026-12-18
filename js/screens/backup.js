// 백업 화면 (S12) — docs/05_DATA_SCREENS.md 1장(백업 필수), 2장(새 버전 파일은 가져오지 않음), 3장 S12
// [백업 파일 내보내기]: 지금 자료를 단어앱백업_YYYY-MM-DD.json으로 내려받고 마지막 백업 날짜를 저장한다
// [백업 파일 가져오기]: 파일을 고르면 검사 → 확인 창 → 지금 자료를 그 파일 자료로 바꾸고 홈으로
//   옛 백백시험 단어장이 든 파일이면 단어시험 단어장으로 바꿔서 넣고, 홈에서 바꾼 단어장을 한 번 알려 준다 (U1)
//   옛(version 1) 파일이면 단어장을 중1로 옮겨서 넣고, 홈에서 한 번 알려 준다 (U2). version 1·2 파일을 받는다
// 파일 글 만들기·검사는 AppStorage(backupText, backupFileName, parseBackup). 파일 내려받기·읽기는 api에서 바꿔 끼운다

Screens.backup = (function () {
  var IMPORT_CONFIRM = "지금 자료를 이 백업 파일로 바꿀까요? 지금 단어장과 기록은 사라져요.";
  var MSG = {
    exported: "백업 파일을 만들었어요. 내려받기 폴더에서 확인해 주세요",
    exportedNotSaved: "백업 파일은 만들었지만 마지막 백업 날짜를 저장하지 못했어요",
    corrupt: "백업 파일을 읽지 못했어요",
    newer: "앱보다 새 버전의 백업 파일이에요"
  };

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  // 예: lastBackupAt 없음 → "아직 백업한 적이 없어요", 있음 → "마지막 백업: 11월 29일"
  function lastText() {
    return App.data.lastBackupAt ? "마지막 백업: " + Records.dayLabel(App.data.lastBackupAt) : "아직 백업한 적이 없어요";
  }

  function render(container) {
    var screen = el("div", "screen backup-screen");

    var topBar = el("div", "top-bar");
    var homeBtn = el("button", "btn", "홈으로");
    homeBtn.id = "btn-home";
    homeBtn.addEventListener("click", function () { App.go("home"); });
    topBar.appendChild(homeBtn);
    topBar.appendChild(el("h1", "select-title", "백업"));
    screen.appendChild(topBar);

    var last = el("p", "backup-last", lastText());
    last.id = "backup-last";
    screen.appendChild(last);
    screen.appendChild(el("p", "hint", "백업 파일에는 단어장·진행·기록이 모두 들어 있어요. 내려받은 파일을 잘 보관해 주세요."));
    screen.appendChild(el("p", "hint", "가져오기는 지금 쓰는 브라우저(크롬 또는 엣지)에서 하세요. 가져오면 지금 자료는 파일 내용으로 바뀌어요."));

    var actions = el("div", "backup-actions");
    var exportBtn = el("button", "btn btn-primary", "백업 파일 내보내기");
    exportBtn.id = "btn-export";
    var importBtn = el("button", "btn", "백업 파일 가져오기");
    importBtn.id = "btn-import";
    var fileInput = el("input");
    fileInput.type = "file";
    fileInput.id = "import-file";
    fileInput.accept = ".json,application/json";
    fileInput.hidden = true;
    actions.appendChild(exportBtn);
    actions.appendChild(importBtn);
    actions.appendChild(fileInput);
    screen.appendChild(actions);

    var message = el("p", "backup-message", "");
    message.id = "backup-message";
    screen.appendChild(message);
    container.appendChild(screen);

    function say(text, isError) {
      message.textContent = text;
      message.className = "backup-message" + (isError ? " message-error" : "");
    }

    // 내보내기: 마지막 백업 날짜를 저장한 뒤 그 자료를 내려받는다
    // 다른 창에서 자료가 바뀌었으면 이 창의 옛 자료이니 내보내지 않는다. 저장 공간 문제면 파일은 내려받고 날짜만 못 저장했다고 알린다
    exportBtn.addEventListener("click", function () {
      var now = api.now();
      var saved = App.changeAndSave(function () { App.data.lastBackupAt = now.toISOString(); });
      if (!saved && App.saveProblem === "conflict") {
        say(App.saveFailMessage(), true);
        return;
      }
      api.download(AppStorage.backupFileName(now), AppStorage.backupText(App.data));
      last.textContent = lastText();
      if (saved) say(MSG.exported, false);
      else say(MSG.exportedNotSaved, true);
    });

    // 가져오기: 파일 글을 검사하고, 확인을 받으면 지금 자료를 바꾼다
    function importText(text) {
      var parsed = AppStorage.parseBackup(text);
      if (parsed.problem) {
        say(parsed.problem === "newer" ? MSG.newer : MSG.corrupt, true);
        return;
      }
      if (!App.confirm(IMPORT_CONFIRM)) return;
      var saved = App.changeAndSave(function () { App.data = parsed.data; });
      if (!saved) {
        say(App.saveFailMessage(), true);
        return;
      }
      App.loadProblem = null; // 처음 불러올 때의 문제 안내는 이제 맞지 않는다
      if (Screens.home) Screens.home.grade = null; // 홈은 가져온 자료의 마지막 학년 탭을 보여 준다
      // 옛 파일을 바꿨으면 홈에 안내 (가져온 파일이 곧 바꾸기 전 자료라서 백업 받기 버튼은 없다, rawBefore: null)
      App.upgradeNotice = parsed.upgrade;
      App.go("home");
    }
    api.importText = importText;

    importBtn.addEventListener("click", function () { fileInput.click(); });
    fileInput.addEventListener("change", function () {
      var file = fileInput.files && fileInput.files[0];
      fileInput.value = ""; // 같은 파일을 다시 골라도 change가 오게
      if (file) api.readText(file, importText);
    });
  }

  var api = {
    render: render,
    importText: function () {}, // 화면을 그리면 그 화면의 가져오기로 바뀐다 (테스트에서 파일 대신 글로 부른다)
    now: function () { return new Date(); },
    // 파일 내려받기 (테스트에서 바꿔 끼운다)
    download: function (fileName, text) {
      var url = URL.createObjectURL(new Blob([text], { type: "application/json" }));
      var link = document.createElement("a");
      link.href = url;
      link.download = fileName;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
    },
    // 고른 파일의 글 읽기
    readText: function (file, done) {
      var reader = new FileReader();
      reader.onload = function () { done(String(reader.result)); };
      reader.onerror = function () { done(""); }; // 읽지 못하면 빈 글 → "백업 파일을 읽지 못했어요"
      reader.readAsText(file, "utf-8");
    }
  };
  return api;
})();
