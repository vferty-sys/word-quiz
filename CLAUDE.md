# CLAUDE.md — 영어 단어 암기 앱

## 프로젝트 한 줄 소개
중학생(지금 중1)이 학년별 영어 단어를 외우고, 문법·영작도 공부할 수 있게 돕는 학습 앱.
단어시험은 "플래시카드 학습 → 단계별 시험" 순서로 진행한다. 문법은 "개념 카드 → 10문제 시험"으로 진행한다.
**백백시험은 폐기했다 (2026-12-18, 그 학원을 그만둠).**

## 작업 전에 반드시 읽을 문서 (이 순서대로)
1. `docs/00_UPGRADE_OVERVIEW.md` — 2026-12-18 업그레이드 결정 (학년별 단어장, 문법, 영작, 백백시험 폐기). **가장 먼저 읽는다**
2. `docs/01_PRD.md` — 앱의 목적, 사용자, 기능 범위
3. `docs/02_MODE_WORD.md` — 단어시험 흐름
4. `docs/04_QUIZ_RULES.md` — 단어시험 출제·채점·통과 규칙 (**단어시험 로직의 기준**)
5. `docs/05_DATA_SCREENS.md` — 데이터 구조와 화면 목록
6. `docs/07_GRADE_BOOKS.md` — 학년(중1~고3) × 1~40과 단어장, CSV 넣기
7. `docs/08_MODE_GRAMMAR.md` — 문법 모드 (`grammar/README.md`와 함께 읽는다)
8. `docs/09_WRITING_AI_GRADING.md` — 영작 AI 채점
9. `docs/10_ROADMAP_UPGRADE.md` — 업그레이드 순서 U1~U5. **지금 몇 단계인지 확인하고 그 단계만 작업한다**
10. `docs/science/README.md`, `S1_OVERVIEW.md`~`S6_ROADMAP.md` — 과학 칸 (SC1~SC7). 과학 일을 할 때 S1부터 읽는다
- 참고: `docs/06_ROADMAP.md`(지난 개발 순서, 1~12단계 완료), `docs/03_MODE_BAEKBAEK.md`(폐기, 기록용), `docs/00_REVIEW_2026-11-27.md`(결정 기록)

문서끼리 내용이 다르면: 단어시험 규칙은 `04_QUIZ_RULES.md`, 문법·영작은 `08`·`09`가 우선이다. 문법 문제 내용과 파일 형식은 `grammar/README.md`가 기준이다. 과학은 `docs/science/`가 기준이고, 공통 기능(하트·진행도 칸·캡슐 뽑기·오답 졸업·자동 백업)은 지금 앱이 기준이다. 문서에 없는 결정이 필요하면 임의로 정하지 말고 사용자에게 질문한다.

## 기술 스택
- HTML + CSS + 순수 JavaScript (프레임워크 없음, 빌드 도구 없음)
- 실행: 두 가지 모두 되어야 한다
  - 웹 주소: GitHub Pages(`gh-pages` 브랜치)로 배포한 주소
  - PC 파일: `index.html`을 더블클릭해서 크롬/엣지에서 연다
  - `file://`에서는 ES 모듈(`type="module"`)과 `fetch()`로 파일 읽기가 막히므로 **일반 `<script>` 태그를 순서대로** 불러오고, 새 자료(문법 문제은행 등)도 **JS 파일**로 넣는다
- 저장: 브라우저 `localStorage` (지정된 PC 한 대에서만 사용)
- 백업: JSON 파일 내보내기/가져오기
- 발음: 브라우저 내장 `speechSynthesis` (영어 음성, 무료)
- 효과음: Web Audio API로 코드에서 만든다 (음원 파일 없음)
- AI 채점 도우미: 부모님이 구글 클라우드 VM에 띄운 중간 서버(`server/word_quiz_ai.py`)가 Gemini에게 묻는다. 앱에는 Gemini 키를 두지 않는다. 서버 주소·비밀번호는 [설정]에서 넣고 백업 파일에 넣지 않는다
- 인터넷 연결은 필수 조건이 아니다 (2026-11-27 사용자 결정). 인터넷이 없으면 AI 채점만 "부모님 확인 필요"(단어)나 "채점 보류"(영작)로 넘어간다
  - 외부 CDN·라이브러리·폰트는 꼭 필요할 때만 쓴다
- 글꼴: Pretendard (무료 OFL 글꼴, `fonts/` 안에 넣어 둠 — 인터넷 없이도, PC 파일로 열어도 보인다. 2026-12-23 새 디자인)

## 폴더 구조
```
word-quiz/
├── index.html
├── manifest.webmanifest // (U18) 앱으로 설치: 이름·아이콘 (웹 주소로 열 때만 붙인다)
├── sw.js               // (U18) 서비스 워커: 앱 파일 저장, 인터넷 없이 열기
├── img/                // (U18) 앱 아이콘
├── fonts/              // (새 디자인) Pretendard 글꼴 4가지 굵기 + OFL 라이선스 (고치지 않고 그대로 둔다)
├── css/style.css
├── js/
│   ├── install.js      // (U18) 앱으로 설치: manifest 붙이기·서비스 워커 등록·설치 창
│   ├── storage.js      // localStorage 읽기/쓰기, 백업
│   ├── parser.js       // 단어 입력 줄 해석
│   ├── builtin-words.js// 내장 중학 기본 단어
│   ├── builtin-words-high.js // (U11) 내장 고등 기본 단어 (고1~고3 단어장 오답 보기)
│   ├── arrange.js      // (U12) 영작 연습: 단어 카드 만들기·섞기·순서 채점
│   ├── distractor.js   // 5지선다 오답 보기 생성
│   ├── grader.js       // 주관식 채점
│   ├── rules.js        // 단어 수 규칙, 허용 오답 수 계산
│   ├── csv.js          // (U3) CSV로 단어장 한 번에 넣기·내보내기
│   ├── special-tests.js// (U14) 오답 시험·전체 랜덤 시험: 모든 학년 1~40과 단어 모으기·뽑기
│   ├── rewards.js      // (U17) 진행도 칸·선물 상자·캡슐 뽑기 선물 고르기
│   ├── auto-backup.js  // (U16) 클리어하면 하루 한 번 백업 파일 저절로 받기
│   ├── ai-check.js     // AI 채점 도우미 (서버에 묻기)
│   ├── settings-lock.js// [설정] 부모님 비밀번호
│   ├── sound.js        // 효과음, 발음(TTS)
│   ├── grammar-data.js // (U4) grammar/*.json을 묶은 파일, tools/로 다시 만든다
│   ├── science-data.js // (SC1) science/*.json을 묶은 파일, tools/build_science_data.py로 다시 만든다
│   ├── science.js      // (SC2) 과학 목차 로직: 교과서 순서·이름, 열린 레슨 / (SC3) 개념카드: 굵게·형광펜, 사진 숨김 규칙
│   ├── science-quiz.js // (SC4) 과학 레슨 시험 출제·채점·점수·출제 기록 로직 / (SC5) 기록·점수·오답·오답 다시 풀기·출제 기록 초기화 / (SC6) 중단원 시험 / (SC7) 종합 시험
│   ├── grammar.js      // (U4) 문법 출제·채점·점수·오답·판정 로직
│   ├── screens/*.js    // 화면별 코드 (U4 문법: grammar-unit.js 개념 카드, grammar-test.js 시험, grammar-result.js 결과·판정, U8 grammar-final.js 종합 시험 단원 고르기, U12 grammar-arrange.js 영작 연습, U17 prize.js 캡슐 뽑기, SC2 science-home.js 과학 다락방·science-unit.js 과학 단원·science-lesson.js 과학 레슨, SC3 science-cards.js 과학 개념카드, SC4 science-test.js 과학 시험·science-result.js 과학 결과, SC7 science-final.js 과학 종합 시험 중단원 고르기)
│   └── app.js          // 화면 전환, 시작점
├── grammar/            // 문법 문제은행 JSON + README (문제 내용은 고치지 않음). advanced/ 고난이도(U6), final/ 종합 시험(U8)
├── science/            // (SC1) 과학 자료: index.json 목차, 레슨 JSON, img/ 그림 (카드·문제 내용은 고치지 않음). final/ 종합 시험 문제은행(SC7)
├── tools/              // (U4) 문법 문제은행 묶는 스크립트 (python3 tools/build_grammar_data.py, --check는 확인만), 겹치는 문제 찾기 (python3 tools/check_grammar_similar.py m1), (SC1) 과학 자료 묶기 (python3 tools/build_science_data.py), (SC7) 과학 겹치는 문제 찾기 (python3 tools/check_science_similar.py final)
├── server/             // AI 채점 중간 서버 (VM에서 실행, 설치 안내 README)
├── docs/ (md 문서들)
└── CLAUDE.md
```

## 코딩 규칙
- 주석과 화면 문구는 **한국어**
- 시험 로직(출제·채점·통과 판정)은 화면 코드와 분리한다 (`distractor.js`, `grader.js`, `rules.js`, 문법은 새 로직 파일)
- 무작위 섞기는 Fisher–Yates 방식으로 한다
- 저장 데이터에는 `version` 필드를 넣어 나중에 구조가 바뀌어도 옛 데이터를 읽을 수 있게 한다. 구조를 바꿀 때 옛 자료를 지우지 않는다
- 함수는 작게 나누고, 채점·오답 보기 함수는 예시 입력과 기대 결과를 주석으로 남긴다

## UI 원칙 (중학생용)
- 마우스 클릭 중심, PC 전체화면에 맞춘 큰 화면
- 기본 글자 크기 20px 이상, 문제 글자 40px 이상, 버튼은 크고 간격을 넉넉하게
- 정답은 초록, 오답은 빨강, 한 화면에 한 문제만
- 지금 어느 단계의 몇 번째 문제인지 늘 보이게 한다 (예: `5지선다 12 / 40`)
- 주관식 입력칸은 Enter로 제출한다

## 작업 방식
1. `10_ROADMAP_UPGRADE.md`에서 현재 단계를 확인한다
2. 그 단계만 구현한다. 다음 단계 기능을 미리 만들지 않는다
3. 단계가 끝나면 **사용자가 직접 확인할 방법**(어떤 화면에서 무엇을 눌러 보면 되는지)을 알려 주고 멈춘다
4. 사용자가 확인하면 로드맵 체크박스를 체크하고 다음 단계로 간다

## 하지 말 것
- 로그인, 회원 기능, 데이터베이스 추가
- AI 채점 중간 서버 말고 다른 서버·외부 API 추가 (앱에서 Gemini 등 외부 API를 바로 부르지 않는다)
- 비밀번호·API 키·서버 주소를 코드, 문서, 커밋에 넣기 (이 저장소는 공개다)
- 문서에 없는 기능을 임의로 추가
- 통과 조건 완화 (예: "90%면 통과" 같은 임의 변경)
- 문법 문제은행의 문제·정답·해설 고치기 (틀린 문제를 찾으면 고치지 말고 사용자에게 알린다. 부모님이 고치라고 정한 것만 고친다)
- 과학 자료(`science/`)의 카드·문제 내용(글·정답·해설·그림) 고치기 (문법과 같다)
- 백백시험 기능을 새로 만들거나 고치기 (U1에서 정리만 한다)
