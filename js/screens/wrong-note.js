// 오답노트 화면 (S11) — docs/05_DATA_SCREENS.md 3장
// 많이 틀린 단어 순으로 영어, 뜻, 틀린 횟수, 마지막 틀린 날을 보여 준다 (영어 소문자로 합침).
// 체크한 단어로 [단어시험/백백시험 단어장으로 만들기] → 단어장 만들기 화면(S2)을 채운 채로 연다 (저장은 사람이).
// 처음에는 위에서 50개까지 체크. 체크가 5개보다 적으면 만들 수 없다 (결정 K). 계산은 Records.wrongNote

Screens.wrongNote = (function () {
  var FIRST_CHECKED = 50; // 처음 체크해 두는 개수 (한 단어장 권장 개수)
  var MIN_WORDS = 5;      // 단어장 최소 단어 수 (Rules.countCheck와 같음)
  var MAX_WORDS = 100;    // 단어장 최대 단어 수 (Rules.countCheck와 같음)
  var HEADERS = ["고르기", "영어", "뜻", "틀린 횟수", "마지막 틀린 날"];

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  // params.checked(없어도 됨): 체크해 둘 영어(소문자) 목록 — 단어장 만들기에서 [취소]로 돌아올 때
  function render(container, params) {
    var preset = params && Array.isArray(params.checked) ? params.checked : null;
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
    if (entries.length === 0) {
      screen.appendChild(el("p", "empty", "아직 틀린 단어가 없어요"));
      return;
    }

    // 만들기 버튼 줄 (표 위에, 단어가 많아도 늘 보이게)
    var bar = el("div", "wrong-note-bar");
    var makeWord = el("button", "btn btn-primary", "단어시험 단어장으로 만들기");
    makeWord.id = "btn-make-word";
    var makeBaek = el("button", "btn btn-primary", "백백시험 단어장으로 만들기");
    makeBaek.id = "btn-make-baekbaek";
    var guide = el("span", "make-guide", "");
    guide.id = "make-guide";
    bar.appendChild(makeWord);
    bar.appendChild(makeBaek);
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
      makeBaek.disabled = message !== "";
      guide.textContent = message;
    }

    function make(examType) {
      App.go("bookEdit", {
        examType: examType,
        prefill: {
          name: "오답노트 " + Records.dayLabel(api.now().toISOString()),
          text: Records.bookText(checkedEntries())
        },
        // [취소]하면 오답노트로, 체크한 것 그대로
        back: { screen: "wrongNote", params: { checked: checkedEntries().map(function (e) { return e.en.toLowerCase(); }) } }
      });
    }

    tbody.addEventListener("change", update);
    makeWord.addEventListener("click", function () { make("word"); });
    makeBaek.addEventListener("click", function () { make("baekbaek"); });
    update();
  }

  var api = {
    render: render,
    now: function () { return new Date(); } // 새 단어장 이름의 날짜 (테스트에서 바꿔 끼울 수 있다)
  };
  return api;
})();
