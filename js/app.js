// app.js — 화면 전환과 시작점
// 화면은 js/screens/*.js 에서 Screens에 등록하고, App.go(이름)로 바꾼다.
// 화면 모양: Screens.이름 = { render: function (container, params) { ... } }
// 불러오는 순서: storage.js → app.js → screens/*.js → App.start(...)

var Screens = {};

var App = {
  data: null,          // 저장된 전체 자료 (AppData)
  loadProblem: null,   // 불러올 때 생긴 문제: null | "corrupt" | "newer" | "unavailable"
  safeToSave: true,    // false면 저장하지 않는다 (읽지 못한 원본을 지키기 위해)
  saveProblem: null,   // 마지막 저장이 실패한 이유: null | "conflict"(다른 창에서 바뀜) | "failed"
  upgradeNotice: null, // 옛 자료를 바꿨을 때 홈에 한 번 보일 안내: { names(U1 바꾼 백백시험 단어장), moved·clash(U2 중1로 옮김), rawBefore }
  currentScreen: null, // 지금 보이는 화면 이름
  container: null,     // 화면을 그리는 상자 (#app)

  // 자료를 불러오고 홈 화면을 연다
  start: function (container) {
    var result = AppStorage.load();
    App.data = result.data;
    App.loadProblem = result.problem;
    App.safeToSave = result.safeToSave;
    App.upgradeNotice = result.upgrade;
    App.container = container;
    App.go("home");
  },

  // 상자를 비우고 이름에 맞는 화면을 그린다
  // 새 화면은 맨 위부터 보여 준다 (U4: 홈 문법 칸 아래쪽 단원을 눌러도 개념 카드가 위에서 시작하게)
  // params.keepScroll이면 보던 자리 그대로 (문법 채점 보류를 판정한 뒤 같은 화면을 다시 그릴 때)
  //   상자를 비우는 동안 페이지가 짧아져 스크롤이 맨 위로 갈 수 있어서, 비우기 전 자리를 기억했다가 되돌린다
  go: function (name, params) {
    if (!Object.prototype.hasOwnProperty.call(Screens, name)) {
      throw new Error("없는 화면: " + name);
    }
    var y = params && params.keepScroll ? (window.pageYOffset || 0) : 0;
    App.container.innerHTML = "";
    Screens[name].render(App.container, params || {});
    App.currentScreen = name;
    if (typeof window.scrollTo === "function") window.scrollTo(0, y);
  },

  // 그 화면이 있고 이 시험(mode)을 지원하는지. modes가 없는 화면은 모든 시험을 지원한다
  // 예: canOpen("mcq", "word") → true, canOpen("hard", "x") → false, 없는 화면 → false
  canOpen: function (screenName, mode) {
    if (!Object.prototype.hasOwnProperty.call(Screens, screenName)) return false;
    var modes = Screens[screenName].modes;
    return !modes || modes.indexOf(mode) >= 0;
  },

  // 예/아니요 확인 창. 테스트에서는 이 함수를 바꿔 끼운다
  confirm: function (message) {
    return window.confirm(message);
  },

  // 자료를 바꾸는 일(change)을 하고 저장한다. 저장에 실패하면 자료를 저장 전으로 되돌리고 false
  changeAndSave: function (change) {
    var snapshot = JSON.stringify(App.data);
    change();
    if (App.save()) return true;
    App.data = JSON.parse(snapshot);
    return false;
  },

  // 마지막 저장이 실패한 이유에 맞는 안내 문구
  saveFailMessage: function () {
    if (App.saveProblem === "conflict") {
      return "다른 창에서 자료가 바뀌어서 저장하지 않았어요. 새로고침(F5)한 뒤 다시 해 주세요";
    }
    return "저장하지 못했어요. 브라우저 저장 공간을 확인해 주세요";
  },

  // 지금 자료를 저장한다. 실패하거나 저장하면 안 되는 상태면 false (이유는 App.saveProblem)
  save: function () {
    App.saveProblem = null;
    if (!App.safeToSave) {
      App.saveProblem = "failed";
      return false;
    }
    // 다른 창에서 저장한 자료를 덮어쓰지 않는다
    if (AppStorage.changedElsewhere()) {
      App.saveProblem = "conflict";
      return false;
    }
    if (!AppStorage.save(App.data)) {
      App.saveProblem = "failed";
      return false;
    }
    return true;
  }
};
