// 앱으로 설치 (U18): 휴대폰·태블릿 홈 화면에 아이콘으로 놓고 앱처럼 열기
// - 웹 주소(https)로 열었을 때만 manifest를 붙이고 서비스 워커(sw.js)를 등록한다.
//   PC 파일(file://)로 열면 아무것도 하지 않는다 (file://에서는 둘 다 쓸 수 없다)
// - 서비스 워커는 같은 주소의 앱 파일만 저장해 두었다가 인터넷이 없을 때 꺼내 준다.
//   AI 채점 서버처럼 다른 주소로 가는 요청은 건드리지 않는다
// - 크롬·엣지·삼성 인터넷은 설치 창(beforeinstallprompt)을 띄울 수 있다. 아이폰·아이패드(사파리)는
//   직접 [공유] → [홈 화면에 추가]를 눌러야 한다 (STEPS 안내)
var Install = (function () {
  var deferred = null;   // 브라우저가 준 설치 창 (나중에 버튼으로 띄운다)
  var installed = false;

  // 예: isWeb("https:") → true, isWeb("file:") → false
  function isWeb(protocol) {
    return protocol === "https:" || protocol === "http:";
  }

  // 지금 앱으로 열려 있는지 (홈 화면 아이콘으로 열면 standalone)
  function isStandalone() {
    try {
      if (window.matchMedia && window.matchMedia("(display-mode: standalone)").matches) return true;
    } catch (e) { /* 옛 브라우저 */ }
    return window.navigator.standalone === true;
  }

  // 설치 상태: "installed"(앱으로 열림) | "ready"(설치 창을 띄울 수 있음) | "manual"(메뉴에서 직접) | "file"(PC 파일)
  function state() {
    if (isStandalone() || installed) return "installed";
    if (!isWeb(location.protocol)) return "file";
    return deferred ? "ready" : "manual";
  }

  // 예: statusText("installed") → "앱으로 열려 있어요"
  function statusText(s) {
    if (s === "installed") return "앱으로 설치됐어요 (홈 화면 아이콘으로 열면 앱처럼 열려요)";
    if (s === "ready") return "이 기기에 바로 설치할 수 있어요";
    if (s === "file") return "PC 파일로 연 앱은 설치할 수 없어요. 휴대폰·태블릿에서 웹 주소로 열어 주세요";
    return "아래 방법으로 홈 화면에 추가해 주세요";
  }

  function prompt() {
    if (!deferred) return Promise.resolve("unavailable");
    var d = deferred;
    deferred = null;
    d.prompt();
    return d.userChoice.then(function (choice) {
      if (choice && choice.outcome === "accepted") installed = true;
      return choice ? choice.outcome : "dismissed";
    }, function () { return "dismissed"; });
  }

  function addManifest() {
    if (document.querySelector('link[rel="manifest"]')) return;
    var link = document.createElement("link");
    link.rel = "manifest";
    link.href = "manifest.webmanifest";
    document.head.appendChild(link);
  }

  function init() {
    if (!isWeb(location.protocol)) return;
    addManifest();
    window.addEventListener("beforeinstallprompt", function (e) {
      e.preventDefault();
      deferred = e;
    });
    window.addEventListener("appinstalled", function () {
      installed = true;
      deferred = null;
    });
    if ("serviceWorker" in navigator) {
      navigator.serviceWorker.register("sw.js").catch(function () { /* 등록 못 해도 앱은 그대로 쓴다 */ });
    }
  }

  var STEPS = [
    "안드로이드 휴대폰·태블릿 (크롬·삼성 인터넷): 위 [이 기기에 앱으로 설치] 버튼, 또는 브라우저 메뉴(⋮ 또는 ≡) → [홈 화면에 추가]·[앱 설치]",
    "아이폰·아이패드 (사파리): 아래쪽(아이패드는 위쪽) [공유] 버튼 → [홈 화면에 추가] → [추가]",
    "설치하면 홈 화면에 'Aa' 아이콘이 생기고, 누르면 주소창 없이 앱처럼 열려요"
  ];
  var DATA_NOTE = "단어장·기록은 기기마다 따로 저장돼요 (PC와 휴대폰도 따로). 다른 기기의 자료를 옮기려면 그 기기에서 [백업] → [백업 파일 내보내기], " +
    "이 기기에서 [백업 파일 가져오기]를 해 주세요. 아이폰·아이패드는 사파리와 홈 화면 앱의 저장 공간도 따로라서, 앱으로 연 다음 한 번 가져와 주세요. " +
    "AI 채점 주소·비밀번호도 기기마다 [설정]에서 넣어 주세요.";

  init();

  return { isWeb: isWeb, isStandalone: isStandalone, state: state, statusText: statusText, prompt: prompt, STEPS: STEPS, DATA_NOTE: DATA_NOTE };
})();
