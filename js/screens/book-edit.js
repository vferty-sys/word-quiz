// 단어장 만들기/고치기 화면 (S2)
// params.bookId가 있으면 고치기, 없으면 새로 만들기 (params.prefill: 과 상자에서 채운 학년·과, 오답노트에서 채운 이름·단어)
// 시험 종류는 단어시험 하나다 (U1, 2026-12-18 백백시험 폐기)
// 학년·과 고르기 (U2, 07 문서 2·4장): 과를 고르면 이름은 안 써도 된다. 한 칸(학년·과)에 단어장은 하나
//   새로 만들 때 고른 칸에 단어장이 있으면 "덮어쓸까요?"(덮어쓰면 그 단어장의 단어가 바뀐다), 고칠 때 옮길 칸에 단어장이 있으면 막고 이유
// 왼쪽: 학년·과, 이름·단어 입력칸 / 오른쪽: 줄마다 해석 결과 미리보기 (오류 빨강, 경고 노랑)

Screens.bookEdit = (function () {
  var MSG = {
    noName: "단어장 이름을 입력해 주세요",
    hasError: "빨간 줄을 고쳐 주세요",
    conflict: "다른 창에서 자료가 바뀌어서 저장하지 않았어요. 입력한 내용을 복사해 둔 뒤 새로고침(F5)해 주세요",
    resetConfirm: "단어가 바뀌어서 이 단어장의 시험 진행이 처음으로 돌아가요. 저장할까요?",
    leaveConfirm: "저장하지 않고 나갈까요?",
    // 고칠 때 옮길 칸에 다른 단어장이 있으면 막는다. 예: "중1 5과에는 이미 단어장이 있어요. …"
    slotTaken: function (place) {
      return place + "에는 이미 단어장이 있어요. 그 단어장을 지우거나 다른 과로 옮긴 뒤에 옮길 수 있어요";
    },
    // 새로 만들 때 고른 칸에 단어장이 있으면 묻는다. reset: 덮어쓰면 그 단어장의 시험 진행이 처음으로 돌아가는지
    overwrite: function (place, reset) {
      return place + "에는 이미 단어장이 있어요. 새로 넣은 단어로 덮어쓸까요?" +
        (reset ? "\n덮어쓰면 그 과의 시험 진행이 처음으로 돌아가요." : "");
    }
  };

  // 학년·과 표시. 예: ("m1", 5) → "중1 5과"
  function placeLabel(grade, lesson) {
    return Books.gradeLabel(grade) + " " + lesson + "과";
  }

  // 요소 만들기. text는 언제나 textContent로 넣는다
  function el(tag, attrs, text) {
    var node = document.createElement(tag);
    Object.keys(attrs || {}).forEach(function (k) { node.setAttribute(k, attrs[k]); });
    if (text !== undefined) node.textContent = text;
    return node;
  }

  // 미리보기 한 줄
  function previewRow(row) {
    var tr = el("tr", { "class": "row-" + row.status });
    tr.appendChild(el("td", {}, String(row.lineNo)));
    if (row.status === "error" && row.en === null) {
      // 나누는 기호가 없으면 원래 줄을 그대로 보여 준다
      tr.appendChild(el("td", { colspan: "2" }, row.text));
    } else {
      tr.appendChild(el("td", {}, row.en));
      tr.appendChild(el("td", {}, row.meanings.join(", ")));
    }
    tr.appendChild(el("td", {}, row.message || ""));
    return tr;
  }

  // 저장 실패 이유에 맞는 안내 문구 (충돌이면 입력한 내용을 복사해 두라고 알려 준다)
  function saveFailMessage() {
    return App.saveProblem === "conflict" ? MSG.conflict : App.saveFailMessage();
  }

  function render(container, params) {
    var bookId = params.bookId || null;
    var book = bookId ? Books.find(App.data, bookId) : null;
    var initialName = book ? book.name : "";
    var initialText = book ? book.rawText : "";
    var examTitle = Books.EXAM_TITLE;
    // 새로 만들 때 미리 채울 내용 (과 상자: { grade, lesson }, 오답노트: { name, text }). 채운 이름·단어도 "바뀐 것"으로 본다 ([취소] 때 묻는다)
    var prefill = !book && params.prefill ? params.prefill : null;
    // 학년·과의 처음 값: 고칠 때는 그 단어장, 새로 만들 때는 채운 값 → 홈에서 보던 학년, 과 없음
    var homeGrade = Screens.home && Screens.home.currentGrade ? Screens.home.currentGrade() : Books.DEFAULT_GRADE;
    var initialGrade = book ? book.grade : (prefill && Books.isGrade(prefill.grade) ? prefill.grade : homeGrade);
    if (!Books.isGrade(initialGrade)) initialGrade = Books.DEFAULT_GRADE;
    var initialLesson = book ? book.lesson : (prefill ? prefill.lesson : null);
    if (!Books.isLesson(initialLesson)) initialLesson = null;
    // [취소]하면 돌아갈 화면 (오답노트에서 온 경우: { screen, params }). 없으면 홈
    var back = !book && params.back ? params.back : null;

    // 화면 만들기
    var screen = el("div", { "class": "screen" });
    screen.appendChild(el("h1", {}, book ? examTitle + " 단어장 고치기" : "새 " + examTitle + " 단어장"));

    var layout = el("div", { "class": "edit-layout" });
    var left = el("div", { "class": "edit-input" });

    // 학년·과 고르기
    var place = el("div", { "class": "edit-place" });
    var gradeBox = el("div", { "class": "edit-place-item" });
    gradeBox.appendChild(el("label", { "for": "book-grade" }, "학년"));
    var gradeSelect = el("select", { id: "book-grade" });
    Books.GRADES.forEach(function (g) { gradeSelect.appendChild(el("option", { value: g.id }, g.label)); });
    gradeSelect.value = initialGrade;
    gradeBox.appendChild(gradeSelect);
    place.appendChild(gradeBox);
    var lessonBox = el("div", { "class": "edit-place-item" });
    lessonBox.appendChild(el("label", { "for": "book-lesson" }, "과"));
    var lessonSelect = el("select", { id: "book-lesson" });
    lessonBox.appendChild(lessonSelect);
    place.appendChild(lessonBox);
    left.appendChild(place);

    left.appendChild(el("label", { "for": "book-name" }, "단어장 이름"));
    left.appendChild(el("p", { "class": "hint", id: "name-hint" }, "과를 고르면 이름은 안 써도 돼요. 쓰면 제목 아래에 작게 보여요."));
    var nameInput = el("input", { id: "book-name", type: "text", placeholder: "예: 동물 단어" });
    nameInput.value = prefill && prefill.name !== undefined ? prefill.name : initialName;
    left.appendChild(nameInput);
    left.appendChild(el("label", { "for": "book-text" }, "단어"));
    left.appendChild(el("p", { "class": "hint" }, "한 줄에 단어 하나씩 적어 주세요. 예: apple - 사과"));
    left.appendChild(el("p", { "class": "hint" }, "글자는 같고 뜻이 다른 말은 괄호로 구분해 주세요. 예: eye - 눈(신체), snow - 눈(날씨)"));
    var textArea = el("textarea", { id: "book-text", spellcheck: "false" });
    textArea.value = prefill && prefill.text !== undefined ? prefill.text : initialText;
    left.appendChild(textArea);

    var right = el("div", { "class": "edit-preview" });
    var countLine = el("p", { "class": "count-line" });
    var wordCount = el("strong", { id: "word-count" });
    var countMessage = el("span", { id: "count-message" });
    countLine.appendChild(wordCount);
    countLine.appendChild(countMessage);
    right.appendChild(countLine);
    var allowedWrong = el("p", { id: "allowed-wrong" });
    right.appendChild(allowedWrong);
    var table = el("table", { "class": "preview-table" });
    var head = el("tr");
    ["줄", "영어", "뜻", "안내"].forEach(function (h) { head.appendChild(el("th", {}, h)); });
    table.appendChild(el("thead")).appendChild(head);
    var tbody = el("tbody", { id: "preview-rows" });
    table.appendChild(tbody);
    right.appendChild(el("div", { "class": "preview" })).appendChild(table);

    layout.appendChild(left);
    layout.appendChild(right);
    screen.appendChild(layout);

    var saveMessage = el("p", { id: "save-message", "class": "message-error" });
    screen.appendChild(saveMessage);

    var actions = el("div", { "class": "actions" });
    var saveBtn = el("button", { id: "btn-save", "class": "btn btn-primary" }, "저장");
    var cancelBtn = el("button", { id: "btn-cancel", "class": "btn" }, "취소");
    actions.appendChild(saveBtn);
    actions.appendChild(cancelBtn);
    var deleteBtn = null;
    if (book) {
      deleteBtn = el("button", { id: "btn-delete", "class": "btn btn-danger" }, "삭제");
      actions.appendChild(deleteBtn);
    }
    screen.appendChild(actions);
    container.appendChild(screen);

    // 고른 학년의 과 목록: 과 없음 + 1~40과. 다른 단어장이 있는 과는 "· 단어장 있음"
    function fillLessons(keep) {
      lessonSelect.innerHTML = "";
      lessonSelect.appendChild(el("option", { value: "" }, "과 없음 (그 밖의 단어장)"));
      for (var n = 1; n <= Books.LESSON_COUNT; n++) {
        var taken = Books.inSlot(App.data, gradeSelect.value, n, bookId);
        lessonSelect.appendChild(el("option", { value: String(n) }, n + "과" + (taken ? " · 단어장 있음" : "")));
      }
      lessonSelect.value = keep === null ? "" : String(keep);
    }
    function chosenLesson() {
      return lessonSelect.value === "" ? null : parseInt(lessonSelect.value, 10);
    }
    fillLessons(initialLesson);

    // 미리보기 다시 그리기
    function updatePreview() {
      var result = Parser.parse(textArea.value);
      tbody.innerHTML = "";
      result.rows.forEach(function (row) { tbody.appendChild(previewRow(row)); });

      var n = result.words.length;
      var check = Rules.countCheck(n);
      wordCount.textContent = "단어 " + n + "개";
      countMessage.textContent = check.message || "";
      // 아직 아무것도 넣지 않았으면 빨강이 아니라 회색 안내
      countMessage.className = n === 0 && textArea.value.trim() === "" ? "count-info" : "count-" + check.level;
      allowedWrong.textContent = check.level === "block"
        ? ""
        : "이 단어장은 " + Rules.allowedWrong(n, "mcq") + "개까지 틀려도 통과해요";
      return result;
    }

    function onSave() {
      var name = nameInput.value.trim();
      var text = textArea.value;
      var grade = gradeSelect.value;
      var lesson = chosenLesson();
      var result = Parser.parse(text);
      var hasError = result.rows.some(function (r) { return r.status === "error"; });
      var check = Rules.countCheck(result.words.length);

      // 과를 고르면 이름은 안 써도 된다 (제목이 "중1 3과"). 과 없는 단어장은 이름이 있어야 홈에서 알아본다
      if (name === "" && lesson === null) { saveMessage.textContent = MSG.noName; return; }
      if (hasError) { saveMessage.textContent = MSG.hasError; return; }
      if (check.level === "block") { saveMessage.textContent = check.message; return; }

      // 저장 실패 뒤 되돌린 자료에서도 맞도록 단어장을 다시 찾는다
      var current = bookId ? Books.find(App.data, bookId) : null;
      var occupant = Books.inSlot(App.data, grade, lesson, current ? current.id : null);
      var target = current;
      if (occupant && current) { saveMessage.textContent = MSG.slotTaken(placeLabel(grade, lesson)); return; }
      if (occupant) {
        // 새 단어장인데 고른 칸에 단어장이 있다 → 덮어쓰면 그 단어장을 새 이름·단어로 고친다 (기록은 그 단어장에 남는다)
        if (!App.confirm(MSG.overwrite(placeLabel(grade, lesson), Books.needsResetConfirm(occupant, result.words)))) return;
        target = occupant;
      } else if (current && Books.needsResetConfirm(current, result.words) && !App.confirm(MSG.resetConfirm)) {
        return;
      }

      var saved = App.changeAndSave(function () {
        if (target) Books.update(App.data, target.id, name, text, result.words, grade, lesson);
        else Books.create(App.data, name, text, result.words, grade, lesson);
        App.data.settings.lastGrade = grade; // 홈은 저장한 단어장의 학년을 보여 준다
      });
      if (!saved) { saveMessage.textContent = saveFailMessage(); return; }
      if (Screens.home) Screens.home.grade = null;
      App.go("home");
    }

    function onDelete() {
      var current = Books.find(App.data, bookId);
      if (!App.confirm("'" + Books.title(current) + "' 단어장을 지울까요? 시험 기록은 남아요.")) return;
      var saved = App.changeAndSave(function () { Books.remove(App.data, bookId); });
      if (!saved) { saveMessage.textContent = saveFailMessage(); return; }
      App.go("home");
    }

    // 바뀐 것이 있는지 (이름·단어, 학년·과). F5·창 닫기와 [취소] 때 묻는다
    function changed() {
      return nameInput.value !== initialName || textArea.value !== initialText ||
        gradeSelect.value !== initialGrade || chosenLesson() !== initialLesson;
    }
    dirty = changed;

    function onCancel() {
      if (changed() && !App.confirm(MSG.leaveConfirm)) return;
      if (back) App.go(back.screen, back.params);
      else App.go("home");
    }

    // 입력을 고치면 지난번 저장 안내 문구는 지운다
    function clearSaveMessage() {
      saveMessage.textContent = "";
    }

    textArea.addEventListener("input", updatePreview);
    textArea.addEventListener("input", clearSaveMessage);
    nameInput.addEventListener("input", clearSaveMessage);
    gradeSelect.addEventListener("change", function () {
      fillLessons(chosenLesson()); // 학년을 바꾸면 과의 "단어장 있음" 표시를 다시 본다
      clearSaveMessage();
    });
    lessonSelect.addEventListener("change", clearSaveMessage);
    saveBtn.addEventListener("click", onSave);
    cancelBtn.addEventListener("click", onCancel);
    if (deleteBtn) deleteBtn.addEventListener("click", onDelete);
    updatePreview();
  }

  // 단어장 만들기 화면에서 바뀐 것이 있으면 F5·창 닫기 때 브라우저가 묻는다 (저장하지 않은 단어가 사라지지 않게)
  // 결과: 물었으면 true
  var dirty = function () { return false; };
  function beforeUnload(e) {
    if (App.currentScreen !== "bookEdit" || !dirty()) return false;
    e.preventDefault();
    e.returnValue = "";
    return true;
  }
  if (typeof window !== "undefined") window.addEventListener("beforeunload", beforeUnload);

  return { render: render, beforeUnload: beforeUnload };
})();
