// 플래시카드 화면 (S5) — docs/02_MODE_WORD.md [1]
// 카드를 누르면 뒤집힌다. 영어 면이 보이는 순간 자동으로 읽어 준다(🔊로 다시 듣기).
// 처음 뒤집은 뒤 [알아요]/[몰라요]. 모든 카드를 [알아요]로 끝내면 다음 단계(5지선다)가 열린다.

Screens.flashcard = (function () {
  var QUIT_CONFIRM = "그만할까요? 지금까지 넘긴 카드는 저장되지 않아요.";
  var TITLE = "플래시카드"; // 위 표시

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  // 카드의 한 면. side가 "en"이면 영어 + 🔊, "ko"면 뜻 전체
  // 예: big 영어 면 → "big" + 🔊 / 뜻 면 → "큰"
  function face(word, side, className) {
    var node = el("div", "card-face " + className);
    if (side === "en") {
      node.appendChild(el("div", "card-en", word.en));
      if (Sound.enabled() && Sound.status() !== "none") {
        var speakBtn = el("button", "btn btn-speak", "🔊");
        speakBtn.setAttribute("aria-label", "발음 듣기");
        speakBtn.addEventListener("click", function (e) {
          e.stopPropagation(); // 카드가 뒤집히지 않게
          Sound.speak(word.en);
        });
        node.appendChild(speakBtn);
      }
    } else {
      node.appendChild(el("div", "card-ko", word.meanings.join(", ")));
    }
    return node;
  }

  function render(container, params) {
    var mode = params.mode || "word";
    var studentId = App.data.currentStudentId;
    var book = Books.find(App.data, params.bookId);
    var screen = el("div", "screen");

    if (!book) {
      screen.appendChild(el("p", "notice", "단어장을 찾을 수 없어요"));
      container.appendChild(screen);
      return;
    }

    var bookId = book.id;
    var wasDone = Progress.of(book, studentId)[mode].flashcardDone;
    var title = TITLE;
    var deck = Flashcard.createDeck(book.words, api.rng);

    // 위쪽: [그만하기] + 진행
    var topBar = el("div", "top-bar");
    var quitBtn = el("button", "btn", "그만하기");
    quitBtn.id = "btn-quit";
    var progress = el("div", "progress-text");
    progress.id = "card-progress";
    topBar.appendChild(quitBtn);
    topBar.appendChild(progress);
    screen.appendChild(topBar);

    var area = el("div", "flash-area");
    screen.appendChild(area);
    container.appendChild(screen);

    // 카드 한 장 보여 주기
    function showCard() {
      Sound.stop(); // 앞 카드의 발음은 멈춘다
      var card = Flashcard.current(deck);
      if (!card) {
        finish();
        return;
      }
      var flipped = false;
      var backSide = card.front === "en" ? "ko" : "en";

      area.innerHTML = "";
      progress.textContent = title + " · 남은 카드 " + Flashcard.remaining(deck) + " / " + deck.total;

      var cardEl = el("div", "card");
      cardEl.id = "card";
      var inner = el("div", "card-inner");
      inner.appendChild(face(card.word, card.front, "card-front"));
      inner.appendChild(face(card.word, backSide, "card-back"));
      cardEl.appendChild(inner);

      var actions = el("div", "card-actions");
      actions.id = "card-actions";
      actions.hidden = true;
      var knowBtn = el("button", "btn btn-know", "알아요");
      knowBtn.id = "btn-know";
      var dontBtn = el("button", "btn btn-dont-know", "몰라요");
      dontBtn.id = "btn-dont-know";
      actions.appendChild(knowBtn);
      actions.appendChild(dontBtn);

      area.appendChild(cardEl);
      area.appendChild(actions);

      // 보이는 면이 영어면 읽어 준다
      function speakIfEnglish() {
        var visible = flipped ? backSide : card.front;
        if (visible === "en") Sound.speak(card.word.en);
      }

      cardEl.addEventListener("click", function () {
        flipped = !flipped;
        cardEl.classList.toggle("flipped", flipped);
        actions.hidden = false;
        speakIfEnglish();
      });
      knowBtn.addEventListener("click", function () {
        Flashcard.know(deck);
        showCard();
      });
      dontBtn.addEventListener("click", function () {
        Flashcard.dontKnow(deck, api.rng);
        showCard();
      });

      speakIfEnglish();
    }

    // 모든 카드를 [알아요]로 끝냈다: 진행을 저장하고 끝 화면
    function finish() {
      var saved = App.changeAndSave(function () {
        Progress.markFlashcardDone(Books.find(App.data, bookId), studentId, mode);
      });

      quitBtn.hidden = true;
      progress.textContent = title + " · 끝";
      area.innerHTML = "";

      var done = el("div", "flash-done");
      done.id = "flash-done";
      done.appendChild(el("p", "done-title", "다 외웠어요! 🎉"));
      if (saved && !wasDone) done.appendChild(el("p", "done-sub", "5지선다가 열렸어요!"));
      if (!saved) {
        var message = el("p", "message-error", App.saveFailMessage());
        message.id = "save-message";
        done.appendChild(message);
      }
      // 5지선다가 열려 있고 그 화면이 있으면 바로 시작하는 버튼 (02 문서 [1])
      var mcqOpen = saved || wasDone;
      if (mcqOpen && App.canOpen("mcq", mode)) {
        var startBtn = el("button", "btn btn-primary", "5지선다 시작하기");
        startBtn.id = "btn-start-mcq";
        startBtn.addEventListener("click", function () {
          App.go("mcq", { bookId: bookId, mode: mode });
        });
        done.appendChild(startBtn);
      }
      var backBtn = el("button", mcqOpen ? "btn" : "btn btn-primary", "시험 선택으로");
      backBtn.id = "btn-back";
      backBtn.addEventListener("click", function () {
        App.go("testSelect", { bookId: bookId });
      });
      done.appendChild(backBtn);
      area.appendChild(done);
    }

    quitBtn.addEventListener("click", function () {
      if (!App.confirm(QUIT_CONFIRM)) return;
      Sound.stop();
      App.go("testSelect", { bookId: bookId });
    });

    showCard();
  }

  var api = {
    render: render,
    modes: ["word"], // 지원하는 시험
    rng: Math.random // 테스트에서 정해진 값을 주는 함수로 바꿔 끼운다
  };
  return api;
})();
