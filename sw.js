// 앱으로 설치 (U18): 서비스 워커
// - 같은 주소의 파일만 다룬다 (AI 채점 서버 같은 다른 주소, POST 요청은 그대로 보낸다)
// - 인터넷이 되면 늘 새 파일을 받아 쓰고(받을 때마다 저장해 둔다), 안 되면 저장해 둔 파일을 꺼내 준다
//   → 새 버전을 올리면 다음에 열 때 바로 바뀐다. 인터넷이 없어도 마지막으로 받은 앱이 열린다
// - 처음 설치할 때 index.html에 적힌 파일(js·css·아이콘)을 모두 받아 둔다 (파일 목록을 따로 적지 않는다)
var CACHE = "word-quiz-app";

// css에서 부르는 글꼴은 index.html에 없어서 따로 적는다 (새 디자인, Pretendard)
var FONTS = [
  "fonts/Pretendard-Regular.subset.woff2",
  "fonts/Pretendard-Medium.subset.woff2",
  "fonts/Pretendard-Bold.subset.woff2",
  "fonts/Pretendard-ExtraBold.subset.woff2"
];

// index.html에서 src="..."·href="..." 안의 같은 주소 파일을 뽑는다
// 예: '<script src="js/app.js"></script><link href="css/style.css">' → ["js/app.js", "css/style.css"]
function filesIn(html) {
  var out = [];
  var re = /(?:src|href)="([^"#?:]+)"/g;
  var m;
  while ((m = re.exec(html))) out.push(m[1]);
  return out;
}

self.addEventListener("install", function (event) {
  event.waitUntil(
    fetch("index.html", { cache: "no-cache" }).then(function (res) {
      return res.clone().text().then(function (html) {
        var files = ["./", "manifest.webmanifest"].concat(filesIn(html), FONTS);
        return caches.open(CACHE).then(function (cache) {
          return cache.put("index.html", res).then(function () {
            return Promise.all(files.map(function (f) {
              return cache.add(new Request(f, { cache: "no-cache" })).catch(function () { /* 하나 못 받아도 설치는 한다 */ });
            }));
          });
        });
      });
    }).then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener("activate", function (event) {
  event.waitUntil(self.clients.claim());
});

self.addEventListener("fetch", function (event) {
  var req = event.request;
  if (req.method !== "GET") return;
  var url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  // 페이지 열기(navigate) 요청은 옵션을 붙여 다시 만들 수 없어서 주소로 받는다
  var fresh = req.mode === "navigate" ? fetch(req.url, { cache: "no-cache" }) : fetch(req, { cache: "no-cache" });
  event.respondWith(
    fresh.then(function (res) {
      if (res && res.ok) {
        var copy = res.clone();
        caches.open(CACHE).then(function (cache) { cache.put(req, copy); });
      }
      return res;
    }).catch(function () {
      return caches.match(req, { ignoreSearch: true }).then(function (hit) {
        if (hit) return hit;
        if (req.mode === "navigate") return caches.match("index.html");
        return Response.error();
      });
    })
  );
});
