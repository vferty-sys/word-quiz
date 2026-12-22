// 클리어하면 자동 백업 (U16, 2026-12-22 부모님 결정, 05 문서 "자동 백업")
// "클리어": 단어장 어려운 모드 통과(단어시험 완료), 오답 시험·전체 랜덤 시험 완료,
//           문법 기본 시험 통과(⭐), 고난이도 통과(🏆), 종합 시험 통과(👑)
// 하루 한 번: 그날(이 PC의 날짜) 처음 클리어할 때만 백업 파일 "단어앱백업_YYYY-MM-DD_자동.json"을 내려받는다
// 그날 이미 자동 백업을 했으면 다시 하지 않는다 (그날 나중에 한 공부는 다음 날 첫 클리어 때 함께 백업된다)
// 자동 백업도 백업이라서 마지막 백업 날짜(lastBackupAt)를 바꾼다 (홈의 "백업한 지 오래됐어요" 안내가 사라진다)
// 판단(dayOf·due·mark)은 화면과 떼어 두고, run이 저장과 내려받기를 한다

var AutoBackup = (function () {
  var SUFFIX = "자동"; // 파일 이름 끝 (AppStorage.backupFileName)

  function pad(n) {
    return (n < 10 ? "0" : "") + n;
  }

  // 그 시각의 이 PC 날짜 글
  // 예: 2026년 12월 22일 오후 3시 → "2026-12-22"
  function dayOf(date) {
    return date.getFullYear() + "-" + pad(date.getMonth() + 1) + "-" + pad(date.getDate());
  }

  // 오늘 자동 백업을 해야 하나: 오늘 아직 안 했으면 true
  // 예: settings.autoBackupDay "2026-12-21", 오늘 12월 22일 → true / "2026-12-22" → false / 없음(null) → true
  function due(data, now) {
    var s = data && data.settings;
    return !s || s.autoBackupDay !== dayOf(now);
  }

  // 오늘 자동 백업했다고 적는다 (자료를 바꾸므로 App.changeAndSave 안에서 부른다)
  function mark(data, now) {
    data.settings.autoBackupDay = dayOf(now);
    data.lastBackupAt = now.toISOString();
  }

  // 클리어한 뒤 부른다: 오늘 처음이면 저장하고 백업 파일을 내려받는다. 내려받은 파일 이름, 아니면 null
  // 저장하지 못하면(다른 창에서 자료가 바뀜 등) 내려받지 않는다
  // 예: 오늘 처음 클리어 → "단어앱백업_2026-12-22_자동.json" / 같은 날 두 번째 클리어 → null
  function run() {
    var now = api.now();
    if (!due(App.data, now)) return null;
    if (!App.changeAndSave(function () { mark(App.data, now); })) return null;
    var fileName = AppStorage.backupFileName(now, SUFFIX);
    api.download(fileName, AppStorage.backupText(App.data));
    return fileName;
  }

  var api = {
    dayOf: dayOf,
    due: due,
    mark: mark,
    run: run,
    now: function () { return new Date(); }, // 테스트에서 바꿔 끼운다
    // 파일 내려받기: 백업 화면의 내려받기를 쓴다 (테스트에서 바꿔 끼운다)
    download: function (fileName, text) { Screens.backup.download(fileName, text); }
  };
  return api;
})();
