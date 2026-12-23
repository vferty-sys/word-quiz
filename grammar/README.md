# 단어시험 앱 — 중1 문법·영작 모드 추가 설명서 (코딩 AI용)

이 문서는 기존 단어시험 앱(바닐라 JS, gh-pages 배포, file://로도 실행)에 **문법·영작 시험 모드**를 추가하기 위한 설명서입니다. 문제은행 JSON은 이미 만들어져 있으니, 앱은 이 파일을 읽어서 출제·채점·기록만 하면 됩니다.

## 0. 작업 원칙

- 기존 단어시험 기능(단어장, 단어 채점, 기존 화면)은 건드리지 마세요. 문법 모드는 새 메뉴/새 화면으로 추가합니다.
- 문제은행 파일 내용(문제·정답·해설)은 고치지 마세요. 내용 수정은 사람이 JSON을 직접 고칩니다. 부모님이 고치라고 정한 것만 예외예요 (2026-12-20: 기본 문제 중 다른 문제와 겹치는 중1 39문제·중2 56문제·중3 111문제를 새 문장으로 바꾸고, 보기 순서를 말하던 해설 4개를 고침. 최종 검토 의견대로 22문제를 고침, `docs/08_MODE_GRAMMAR.md` 14장).
- 기존 Gemini 중간 서버(구글 클라우드 VM)를 그대로 쓰고, 새 엔드포인트만 하나 추가합니다(5장).
- "백백시험"(이전 학원 대비용 기능)은 폐기 예정이지만, 이번 작업과는 **별도 작업**입니다. 이번에는 손대지 마세요.

## 1. 파일 구성

```
grammar/
  index.json        ← 단원 목록과 시험 구성
  m1-g01.json       ← 단원별 문제 파일 (m1 = 중1, g01 = 문법 1단원)
  ...
  m1-g10.json
```

앱 저장소에 `grammar/` 폴더를 만들고 위 파일 11개를 그대로 넣으세요. (`source/` 폴더는 문제를 만든 원본과 빌드 스크립트라 앱에는 넣지 않아도 됩니다.)

**file:// 실행 주의:** file://에서는 `fetch()`로 JSON을 못 읽는 브라우저가 많습니다. file://로도 써야 하면 빌드 단계에서 JSON을 `grammar-data.js`(예: `window.GRAMMAR_BANK = {...}`)로 묶어 `<script>`로 읽는 방식을 함께 지원하세요. gh-pages에서는 `fetch()`로 읽어도 됩니다.

## 2. 단원 목록 (중1, 중학 문법 기본 순서)

| 순서 | id | 단원 | 다루는 내용 |
|---|---|---|---|
| 1 | m1-g01 | be동사 | am/are/is, 부정·의문, There is/are |
| 2 | m1-g02 | 일반동사 현재형 | 3인칭 단수 -s/-es, don't/doesn't, Do/Does |
| 3 | m1-g03 | 명사와 관사 | 복수형, 셀 수 없는 명사와 단위, a/an/the |
| 4 | m1-g04 | 대명사 | 격 변화, 소유대명사, this/that/these/those, 비인칭 it |
| 5 | m1-g05 | 형용사와 부사 | 부사 만들기, 빈도부사 위치, many/much/a few/a little, some/any |
| 6 | m1-g06 | 현재진행형 | be + -ing, -ing 만드는 법, 부정·의문, 진행형 불가 동사 |
| 7 | m1-g07 | 과거시제 | was/were, 규칙·불규칙 과거형, didn't, Did |
| 8 | m1-g08 | 미래 표현 | will / won't, be going to, 미래 시간 표현 |
| 9 | m1-g09 | 조동사 | can/be able to, may, must/have to, must not vs don't have to, should |
| 10 | m1-g10 | 의문사 의문문 | who/what/which/whose, when/where/why/how, how many/much/often |

단원당 문제 수: **객관식 30, 주관식 10, 영작 10 (총 50문제)**, 10단원 합계 500문제.
(예외: 중2 2단원 동명사는 부모님 결정으로 60문제 — 객관식 36, 주관식 12, 영작 12. `docs/08_MODE_GRAMMAR.md` 16장, 2026-12-21)
시험 1회 기본 구성은 **객관식 6 + 주관식 2 + 영작 2 = 10문제**라서, 한 단원을 **5번 연속으로 봐도 같은 문제가 한 번도 안 나옵니다**(5장 출제 규칙 기준).

## 3. JSON 형식

### index.json

```json
{
  "version": 1,
  "grade": "중1",
  "testPlan": { "mc": 6, "short": 2, "writing": 2 },
  "units": [
    { "id": "m1-g01", "order": 1, "title": "be동사",
      "topics": ["be동사 현재형 am/are/is", "..."],
      "file": "m1-g01.json",
      "counts": { "mc": 30, "short": 10, "writing": 10 } }
  ]
}
```

### 단원 파일 (m1-gNN.json)

```json
{
  "id": "m1-g02",
  "grade": "중1",
  "order": 2,
  "title": "일반동사 현재형",
  "topics": ["..."],
  "concept": {
    "summary": "한 줄 핵심 설명",
    "formula": ["he / she / it / Tom + 동사-s / -es", "I / you / we / they + 동사원형"],
    "sections": [
      { "title": "모양",
        "table": { "head": ["동사 끝", "붙이는 법", "예"],
                   "rows": [["대부분", "+s", "play → plays, like → likes"],
                            ["자음 + y", "y를 i로 + es", "study → studies"]] } },
      { "title": "부정·의문",
        "points": ["부정문: don't / doesn't + 동사원형 (He doesn't like it.)"] },
      { "title": "헷갈리는 것",
        "mistakes": [ { "wrong": "He doesn't likes it.", "right": "He doesn't like it.", "why": "doesn't 뒤에는 동사원형" } ] }
    ],
    "examples": [ { "en": "She watches TV every evening.", "ko": "그녀는 매일 저녁 TV를 본다.", "mark": "watches", "tag": "+es" } ]
  },
  "questions": [ ... ]
}
```

**개념 카드 `concept` (U10에서 다시 씀, 2026-12-20, `docs/08_MODE_GRAMMAR.md` 15장)**
- `summary`: 한 줄 핵심 설명. 카드 맨 위 분홍 상자에 굵게 나옵니다.
- `formula`: 핵심 공식 1~3줄. ` + `로 이어진 말은 `+`만 색을 달리해서 보여 줍니다. `→ 예`를 붙여도 됩니다.
- `sections`: 소제목 묶음. `title`은 **모양 · 부정·의문 · 쓰임 · 헷갈리는 것** 중에서 이 순서대로 씁니다(필요 없는 것은 뺍니다). 한 묶음 안에는 `table`(표) → `points`(규칙 줄) → `mistakes`(자주 하는 실수) 순서로 나옵니다.
  - `table`: `head`(머리 칸 글자 목록)와 `rows`(줄마다 칸 글자 목록). 줄마다 칸 수가 `head`와 같아야 합니다. 칸 안의 `\n`은 그 자리에서 줄을 바꿉니다.
  - `mistakes`: `wrong`(× 틀린 문장) · `right`(○ 바른 문장) · `why`(짧은 이유).
- `examples`: 예문. `en`·`ko`는 예전 그대로이고 **예문 수도 그대로**입니다(중1 4개, 중2·중3 5개). `mark`는 밑줄 칠 말로, `en` 안에 그대로 들어 있어야 합니다. `tag`는 예문 앞에 붙는 작은 꼬리표입니다.
- `tips` (U19, 2026-12-22): 💡 팁. 외우기 쉽게 하거나 문제를 풀 때 빨리 구별하게 돕는 짧은 요령을 글 목록으로 씁니다. **단원마다 2~3줄, 한 줄 80자 안쪽**이고, 그 단원 범위와 학년 수준을 벗어나지 않습니다. 화면에서는 소제목 묶음 다음, 예문 앞에 노란 상자로 나옵니다. 없으면 상자를 그리지 않습니다.
- 예전 형식(`points`만 있는 카드)도 앱이 그대로 보여 줍니다. `sections`가 있으면 `points`는 쓰지 않습니다.
- U10에서 카드를 다시 쓰는 것은 부모님이 허락했습니다(중1 포함). 카드를 고칠 때도 `questions`(문제·정답·해설)는 그대로 둡니다. 카드를 고치면 `python3 tools/build_grammar_data.py`로 다시 묶고, 묶기 도구가 위 규칙(밑줄 말이 예문 안에 있는지, 표 칸 수 등)을 검사합니다.

문제 `id`는 전체에서 겹치지 않습니다(예: `m1-g02-mc01`, `m1-g02-sa03`, `m1-g02-wr10`). 출제 기록과 오답 기록은 이 `id`로 저장하세요.

### 문제 유형 3가지

**객관식 (type: "mc")**
```json
{
  "id": "m1-g02-mc01", "type": "mc",
  "instruction": "빈칸에 알맞은 말을 고르세요.",
  "text": "My brother ___ soccer every day.",
  "options": ["playes", "play", "playing", "plays"],
  "answer": 3,
  "explanation": "주어가 3인칭 단수이고, 모음+y로 끝나는 play는 s만 붙여요."
}
```
- `answer`는 `options`의 **0부터 세는 번호**입니다.
- `text`가 빈 문자열인 문제가 있습니다(예: "다음 중 어법상 틀린 문장을 고르세요."). 이때는 `instruction`만 보여 주면 됩니다.
- `instruction` 안에 줄바꿈(`\n`)이 있으면 둘째 줄은 제시문이니 줄을 나눠서 보여 주세요(예: "다음 문장을 의문문으로 바르게 바꾼 것을 고르세요.\nThey are busy.").
- `___`는 빈칸입니다. 밑줄 칸처럼 보이게 표시해 주세요.

**주관식 (type: "short")**
```json
{
  "id": "m1-g02-sa01", "type": "short",
  "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
  "text": "My mom ___ to work at 8. (go)",
  "answers": ["goes"],
  "explanation": "3인칭 단수이고 -o로 끝나서 goes예요."
}
```
- `answers`는 정답으로 인정하는 모든 형태입니다(예: `["doesn't like", "does not like"]`).

**영작 (type: "writing")**
```json
{
  "id": "m1-g02-wr01", "type": "writing",
  "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
  "korean": "그녀는 매일 아침 우유를 마신다.",
  "hint": "drink, every morning",
  "modelAnswers": ["She drinks milk every morning."],
  "explanation": "주어 She에 맞게 drinks를 써야 해요."
}
```
- `modelAnswers`는 모범답안과 허용 가능한 변형(줄임말 등)입니다. 첫 번째가 대표 답안입니다.

## 4. 화면 흐름

1. **문법 메뉴** → 학년(지금은 중1) → 단원 목록(제목, topics, 지난 점수 표시).
2. **개념 카드**: 단원을 고르면 `concept`(summary, formula, sections, examples)를 먼저 보여 주고 "시험 시작" 버튼.
3. **시험**: 10문제를 한 문제씩. 객관식은 보기 버튼, 주관식·영작은 입력칸.
4. **결과**: 점수, 문제별 정답/오답, 내 답, 정답(영작은 대표 모범답안), `explanation`, 영작은 AI 피드백 한 줄.
5. **오답 다시 풀기**: 틀린 문제만 모아 다시 풀기(6장).
6. (선택) **섞어서 시험**: 여러 단원을 골라 같은 비율(6·2·2)로 섞어서 출제.

## 5. 출제 규칙 — 같은 문제가 잘 안 나오게

### 5-1. 출제 기록 저장

`localStorage`에 단원별로 문제 id와 마지막 출제 시각을 저장합니다.

```js
// key: "grammarHistory"
{
  "m1-g02": {
    "m1-g02-mc01": { "lastShown": 1734500000000, "shownCount": 2 },
    "m1-g02-sa03": { "lastShown": 1734400000000, "shownCount": 1 }
  }
}
```

### 5-2. 고르는 방법 (유형별로 따로)

시험을 만들 때 유형(mc / short / writing)마다 필요한 개수(`testPlan`)를 이렇게 고릅니다.

1. 그 유형의 문제 중 **한 번도 안 나온 문제**를 먼저 후보로 모읍니다.
2. 후보가 필요한 개수보다 많으면 그중에서 **무작위**로 고릅니다.
3. 후보가 모자라면, 나머지는 **오래전에 나온 문제 쪽에서 무작위로** 채웁니다. 이미 나온 문제를 `lastShown`이 작은 순(오래된 순, 같으면 무작위)으로 세우고, 앞에서부터 **모자란 수의 2배**를 후보로 둡니다(다만 가장 최근에 나온 "모자란 수"만큼은 늘 뺍니다). 그 후보 중에서 무작위로 고릅니다. 후보가 모자란 수보다 적으면 오래된 순서대로 채웁니다.
   - (2026-12-23 부모님 결정) 전에는 "가장 오래전에 나온 문제부터" 그대로 채워서, 한 바퀴를 다 본 뒤에는 1번째 시험과 똑같은 묶음이 6번째에 다시 나오는 식으로 같은 묶음이 차례로 되풀이됐습니다. 이제는 한 바퀴 뒤에 새로 섞입니다.
4. 고른 문제의 순서도 섞어서 보여 줍니다(객관식 → 주관식 → 영작 순서로 묶고, 묶음 안에서는 무작위).

이렇게 하면 한 단원의 문제를 다 한 번씩 볼 때까지(객관식 30문제 기준 5회) 같은 문제가 나오지 않고, 그 뒤에는 오래된 문제 쪽에서 새로 섞여 나옵니다 (객관식 30문제·6개씩이면 6번째 시험은 1·2번째에 나온 12문제 중 무작위 6개. 최근 3번 시험에 나온 문제는 나오지 않습니다).

```js
function pickQuestions(pool, n, unitHistory) {
  const fresh = shuffle(pool.filter(q => !unitHistory[q.id]));
  if (fresh.length >= n) return fresh.slice(0, n);
  const need = n - fresh.length;
  const seen = shuffle(pool.filter(q => unitHistory[q.id]))
    .sort((a, b) => unitHistory[a.id].lastShown - unitHistory[b.id].lastShown);
  const window = Math.max(need, Math.min(2 * need, seen.length - need)); // 오래된 쪽 후보 수
  return fresh.concat(shuffle(seen.slice(0, window)).slice(0, need));
}
// 앱에서는 js/random.js의 Random.pickFresh (문법·과학 같이 씀)
```
(`shuffle` 뒤에 `sort`를 하면 JS의 sort가 안정 정렬이라 같은 시각끼리는 무작위 순서가 유지됩니다.)

### 5-3. 보기 순서도 매번 섞기

객관식은 보여 줄 때마다 `options` 순서를 섞고, 섞인 뒤의 정답 위치를 다시 계산하세요. 같은 문제가 다시 나와도 "정답은 3번"처럼 위치로 외우지 못하게 하기 위해서입니다.

```js
const order = shuffle([0, 1, 2, 3]);
const shownOptions = order.map(i => q.options[i]);
const shownAnswer = order.indexOf(q.answer);
```

### 5-4. 기록 시점

시험 결과 화면이 나올 때(제출 시) 출제된 10문제의 `lastShown`을 현재 시각으로, `shownCount`를 +1 합니다. 중간에 나간 시험은 기록하지 않아도 됩니다.

### 5-5. 기록 초기화

설정에 "문법 출제 기록 초기화" 버튼을 두세요(단원별 또는 전체).

## 6. 채점 규칙

### 6-1. 정규화 (주관식·영작 공통)

비교하기 전에 내 답과 정답을 똑같이 정리합니다.

1. 앞뒤 공백 제거, 여러 칸 공백은 한 칸으로.
2. 소문자로 바꾸기.
3. 둥근 따옴표(’ ‘ “ ”)는 곧은 따옴표(' ")로 바꾸기.
4. 끝의 마침표 `.` 하나는 지우기(물음표·느낌표는 남김).

```js
function norm(s) {
  return s.trim().replace(/\s+/g, ' ').toLowerCase()
    .replace(/[’‘]/g, "'").replace(/[“”]/g, '"').replace(/\.$/, '');
}
```

### 6-2. 객관식

고른 보기 번호 === 섞인 뒤의 정답 번호 이면 정답. AI를 쓰지 않습니다.

### 6-3. 주관식

`answers` 중 하나와 정규화한 값이 똑같으면 정답, 아니면 오답. AI를 쓰지 않습니다. (단어시험의 정확 일치 채점과 같은 방식)

### 6-4. 영작

1. 먼저 `modelAnswers` 중 하나와 정규화 값이 똑같으면 **바로 정답**(AI 호출 안 함, 무료 한도 절약).
2. 아니면 VM 중간 서버의 새 엔드포인트(예: `POST /grade-writing`)로 보냅니다. 앱에서 Gemini API 키를 직접 쓰지 마세요(키는 VM에만).

요청:
```json
{
  "korean": "그녀는 매일 아침 우유를 마신다.",
  "hint": "drink, every morning",
  "modelAnswers": ["She drinks milk every morning."],
  "grammarPoint": "주어 She에 맞게 drinks를 써야 해요.",
  "studentAnswer": "She drink milk every morning."
}
```

VM이 Gemini에 보낼 프롬프트 예시:
```
너는 중학교 1학년 영어 선생님이야. 학생의 영작을 채점해.
우리말: {korean}
주어진 말: {hint}
모범답안: {modelAnswers}
이 문제의 문법 포인트: {grammarPoint}
학생 답: {studentAnswer}

규칙:
- 우리말 뜻이 같고, 문법 포인트를 맞게 썼고, 문법·철자 오류가 없으면 정답.
- 모범답안과 단어가 조금 달라도 뜻과 문법이 맞으면 정답 (예: a lot of ↔ many).
- 주어진 말을 쓰지 않았어도 뜻과 문법 포인트가 맞으면 정답으로 하되 feedback에 적어.
- 대소문자, 끝의 마침표 빠짐은 감점하지 마.
- 철자가 하나라도 틀리면 오답.
반드시 JSON만 답해: {"correct": true/false, "feedback": "한국어 한 문장"}
```

VM 응답: `{"correct": true, "feedback": "..."}` 를 그대로 앱에 돌려줍니다. Gemini 응답이 JSON이 아니면 한 번 다시 시도하고, 그래도 실패하면 아래 오프라인 처리로.

3. **오프라인·서버 오류일 때**: 그 문제는 "채점 보류"로 표시하고 모범답안을 보여 준 뒤, "맞음 / 틀림" 버튼으로 직접 판정할 수 있게 하세요(부모가 확인). 점수에서는 판정 전까지 빼 둡니다.

### 6-5. 점수

10문제 기준 맞은 개수 × 10점. 결과는 단원별로 `localStorage`의 `grammarScores`에 날짜와 함께 저장하고, 단원 목록에 최근 점수를 보여 주세요.

## 7. 오답 노트

- 틀린 문제 id를 `localStorage`의 `grammarWrong`에 단원별로 저장합니다(`{ "m1-g02": ["m1-g02-mc05", ...] }`).
- "오답 다시 풀기"는 이 목록에서만 출제합니다(개수 제한 없이 전부, 또는 최대 10문제).
- 오답 다시 풀기에서 맞히면 목록에서 지웁니다.
- 오답 다시 풀기는 5장의 출제 기록(`lastShown`)을 바꾸지 않아도 됩니다.

## 8. 나중에 단원 추가하기 (중2, 중3, 고등)

- 같은 형식으로 `m2-g01.json`(중2 1단원)처럼 파일을 만들고 `index.json`의 `units`에 넣으면 됩니다. 학년이 늘면 `index.json`을 학년별로 나누거나(`index-m2.json`), 단원에 `grade` 값으로 묶어 보여 주세요.
- 앱 코드는 단원 수·문제 수를 고정하지 말고 파일에 있는 만큼 읽도록 만드세요.
- 단어시험 쪽의 "중1 단어 1~40과 / 중2 단어 1~40과 / 고1 단어 1~40과" 구조와 같은 모양으로 학년 → 단원(과) 메뉴를 맞추면 아이가 헷갈리지 않습니다.

## 9. 확인할 것 (완료 기준)

- [ ] 10개 단원이 목록에 나오고, 개념 카드 → 시험 → 결과가 이어진다.
- [ ] 한 단원을 5번 연속 시험 봐도 같은 문제가 안 나온다(출제 기록 확인).
- [ ] 객관식 보기 순서가 매번 바뀌고, 정답 판정이 맞다.
- [ ] 주관식 `doesn't like` / `does not like` 둘 다 정답 처리된다(m1-g02-sa06).
- [ ] 영작이 모범답안과 똑같으면 AI 호출 없이 정답 처리된다.
- [ ] 영작 AI 채점이 되고, 서버가 꺼져 있으면 "채점 보류 + 직접 판정"으로 동작한다.
- [ ] 오답 다시 풀기가 동작한다.
- [ ] 기존 단어시험 기능이 그대로 동작한다.
- [ ] gh-pages와 file:// 양쪽에서 열린다.
