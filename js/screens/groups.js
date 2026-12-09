// 같은 뜻 묶음 고치기 화면 (S4, 백백시험) — docs/03_MODE_BAEKBAEK.md [0]. 시험 선택의 [같은 뜻 묶음 고치기]로 연다 (필수 단계 아님, 결정 25)
// 앱이 같은 뜻끼리 자동으로 묶은 것을 보여 주고, 골라서 합칠 수 있다 (빼기는 없음).
// [처음 묶음으로]는 합친 것을 모두 취소한다 (2026-11-29 사용자 결정). [확인]을 눌러야 저장된다.

Screens.groups = (function () {
  var GUIDE = "뜻이 똑같이 쓰인 단어끼리 묶었어요. 같은 뜻인데 따로 묶였으면 골라서 합치세요.";
  var LEAVE_CONFIRM = "저장하지 않고 나갈까요?";

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  // 묶음 목록을 비교용 글로 (id는 빼고 대표 뜻과 단어만)
  function signature(groups) {
    return JSON.stringify(groups.map(function (g) { return [g.label, g.wordIds]; }));
  }

  function render(container, params) {
    var screen = el("div", "screen groups-screen");
    var book = Books.find(App.data, params.bookId);
    if (!book) {
      screen.appendChild(el("p", "notice", "단어장을 찾을 수 없어요"));
      container.appendChild(screen);
      return;
    }

    var bookId = book.id;
    var enById = {};
    book.words.forEach(function (w) { enById[w.id] = w.en; });
    var initial = signature(Grouping.groupsForEdit(book));
    var working = Grouping.groupsForEdit(book); // 지금 화면의 묶음 (저장 전)
    var selected = [];                         // 고른 묶음 id

    screen.appendChild(el("h1", "", "같은 뜻 묶음 고치기"));
    var guide = el("p", "groups-guide", GUIDE);
    guide.id = "groups-guide";
    screen.appendChild(guide);

    var list = el("div", "group-list");
    list.id = "group-list";
    screen.appendChild(list);

    var picker = el("div", "merge-picker");
    picker.id = "merge-picker";
    picker.hidden = true;
    screen.appendChild(picker);

    // 버튼 한 줄: [합치기] [처음 묶음으로] … [확인] [취소] (작은 노트북 화면에서도 보이게)
    var bar = el("div", "groups-bar");
    var mergeBtn = el("button", "btn", "합치기");
    mergeBtn.id = "btn-merge";
    var resetBtn = el("button", "btn", "처음 묶음으로");
    resetBtn.id = "btn-reset";
    var confirmBtn = el("button", "btn btn-primary", "확인");
    confirmBtn.id = "btn-confirm";
    var cancelBtn = el("button", "btn", "취소");
    cancelBtn.id = "btn-cancel";
    bar.appendChild(mergeBtn);
    bar.appendChild(resetBtn);
    bar.appendChild(el("span", "bar-space"));
    bar.appendChild(confirmBtn);
    bar.appendChild(cancelBtn);
    screen.appendChild(bar);

    var saveMessage = el("p", "message-error");
    saveMessage.id = "save-message";
    screen.appendChild(saveMessage);
    container.appendChild(screen);

    // 묶음 목록 그리기: 단어가 2개 이상인 묶음을 위에, 나머지는 가나다순 (괄호·~ 뺀 뜻 기준, 사용자 결정)
    // 그래서 "(~을) 보다"와 "보다"처럼 합칠 만한 묶음이 나란히 보인다
    function renderList() {
      list.innerHTML = "";
      var multi = working.filter(function (g) { return g.wordIds.length >= 2; });
      var single = working.filter(function (g) { return g.wordIds.length < 2; }).sort(function (a, b) {
        var ka = Parser.compareKey(a.label);
        var kb = Parser.compareKey(b.label);
        return ka < kb ? -1 : ka > kb ? 1 : 0;
      });
      multi.concat(single).forEach(function (group) {
        var row = el("label", "group-row" + (group.wordIds.length >= 2 ? " group-multi" : ""));
        var check = el("input");
        check.type = "checkbox";
        check.checked = selected.indexOf(group.id) >= 0;
        check.addEventListener("change", function () {
          if (check.checked) selected.push(group.id);
          else selected = selected.filter(function (id) { return id !== group.id; });
          closePicker();
          updateMergeButton();
        });
        row.appendChild(check);
        row.appendChild(el("span", "group-label", group.label));
        row.appendChild(el("span", "group-words", group.wordIds.map(function (id) { return enById[id]; }).join(", ")));
        list.appendChild(row);
      });
      updateMergeButton();
    }

    function updateMergeButton() {
      mergeBtn.disabled = selected.length < 2;
    }

    // 고른 묶음 가운데 대표 뜻을 고르는 상자
    function showPicker() {
      picker.innerHTML = "";
      picker.appendChild(el("p", "picker-title", "대표 뜻을 고르세요"));
      var chosen = working.filter(function (g) { return selected.indexOf(g.id) >= 0; });
      var radios = chosen.map(function (group, i) {
        var line = el("label", "picker-option");
        var radio = el("input");
        radio.type = "radio";
        radio.name = "merge-label";
        radio.value = String(i);
        radio.checked = i === 0;
        line.appendChild(radio);
        line.appendChild(el("span", "", group.label));
        picker.appendChild(line);
        return radio;
      });
      var okBtn = el("button", "btn btn-primary", "이 뜻으로 합치기");
      okBtn.id = "btn-merge-ok";
      var noBtn = el("button", "btn", "취소");
      noBtn.id = "btn-merge-cancel";
      okBtn.addEventListener("click", function () {
        var index = 0;
        radios.forEach(function (r, i) { if (r.checked) index = i; });
        working = Grouping.merge(working, selected, chosen[index].label);
        selected = [];
        closePicker();
        renderList();
      });
      noBtn.addEventListener("click", closePicker);
      var buttons = el("div", "actions");
      buttons.appendChild(okBtn);
      buttons.appendChild(noBtn);
      picker.appendChild(buttons);
      picker.hidden = false;
      bar.hidden = true; // 상자가 열려 있는 동안 아래 버튼([확인]·[취소] 등)은 숨긴다
    }

    function closePicker() {
      picker.hidden = true;
      bar.hidden = false;
    }

    mergeBtn.addEventListener("click", function () {
      if (selected.length >= 2) showPicker();
    });

    resetBtn.addEventListener("click", function () {
      working = Grouping.autoGroups(book.words);
      selected = [];
      closePicker();
      renderList();
    });

    confirmBtn.addEventListener("click", function () {
      var saved = App.changeAndSave(function () {
        Books.find(App.data, bookId).groups = working.map(function (g) {
          return { id: g.id, label: g.label, wordIds: g.wordIds.slice() };
        });
      });
      if (!saved) {
        saveMessage.textContent = App.saveFailMessage();
        return;
      }
      App.go("testSelect", { bookId: bookId });
    });

    cancelBtn.addEventListener("click", function () {
      var changed = signature(working) !== initial;
      if (changed && !App.confirm(LEAVE_CONFIRM)) return;
      App.go("testSelect", { bookId: bookId });
    });

    renderList();
  }

  return { render: render };
})();
