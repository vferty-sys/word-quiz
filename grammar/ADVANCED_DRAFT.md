# 문법 고난이도 문제 만들기 설명서 (2026-12-19)

> 아래 "0. 정한 것" 네 가지는 부모님이 정했어요 (2026-12-19). 이 설명서대로 문제를 만들기 시작해요.
> 이 문서는 **문제를 만드는 AI**와 **검토하는 AI**가 읽는 설명서예요. 앱 코드는 아직 바꾸지 않았어요. 앱은 문제가 다 만들어지고 검토가 끝난 뒤에 따로 고쳐요 (로드맵에 새 단계로 적고 시작).
> 지금 있는 문제은행(`grammar/m1-gNN.json`)과 그 설명서(`grammar/README.md`)는 고치지 않아요. 고난이도 문제는 **새 파일**로 따로 만들어요.

## 0. 정한 것 (부모님, 2026-12-19)

| 번호 | 정할 것 | 정한 것 | 이유 |
|---|---|---|---|
| 1 | 단원당 고난이도 문제 수 | **20문제** | 시험 한 번에 10문제라서, 20문제면 두 번 연속 봐도 같은 문제가 안 나와요. 10문제만 있으면 다시 볼 때마다 같은 문제예요 |
| 2 | 시험 한 번의 유형 구성 | **객관식 6 · 주관식 2 · 영작 2** (기본 시험과 같게) | 아이가 같은 모양에 익숙해요. 20문제면 객관식 12 · 주관식 4 · 영작 4 |
| 3 | 섞어도 되는 문법 범위 | **그 단원 + 앞 단원 문법까지** | 예: 7단원(과거시제) 고난이도에 3인칭 단수(2단원)를 함정으로 섞을 수 있어요. 뒤 단원 문법은 아직 안 배웠으니 안 써요 |
| 4 | 단어 수준 | **그 단원 학년에 맞는 단어** — 중1 단원은 중1 단어, 중2 단원은 중2 단어 … 고3 단원은 고3 단어 | 학년이 올라가면 단어도 그 학년 수준으로 올라가요. 다만 그 학년보다 어려운 단어는 쓰지 않아요 (단어를 몰라서 틀리면 문법 고난이도 문제가 아니라서) |

앱에 넣을 때 정한 것 (부모님, 2026-12-19): 기본 시험을 통과(⭐)하면 고난이도가 열린다 (오답노트가 비어 있지 않아도 된다). 고난이도는 90점 이상(10문제 중 9개)이면 통과이고 단원 줄에 🏆가 붙는다. 고난이도 틀린 문제는 기본 오답과 따로 모은다. 자세한 것은 `docs/08_MODE_GRAMMAR.md` 11장.

## 1. 만들 것

- 지금 있는 중1 10단원 각각에 고난이도 문제 파일 하나씩, 모두 10개.
- 파일 자리와 이름: `grammar/advanced/m1-g01.json` ~ `grammar/advanced/m1-g10.json`
- 나중에 중2~고3 문법 단원이 생기면 같은 방법으로 만들어요 (예: `grammar/advanced/m2-g01.json`, `grammar/advanced/h1-g01.json`). 단어 수준은 그 학년에 맞춰요 (0장 4번).
- 단원 목록과 다루는 내용은 `grammar/README.md` 2장과 같아요. 각 단원 파일의 `concept`(요약·핵심·예문)도 꼭 읽고 만들어요.

## 2. 고난이도 문제란

지금 문제보다 한 단계 어려운 문제예요. 아래 가운데 하나 이상이 들어가요.

- **함정:** 겉보기에 맞아 보이지만 틀린 보기, 또는 실수하기 쉬운 자리.
  - 예: 주어가 길어서 수 일치를 놓치기 쉬운 문장 (`The girl with two brothers ___ tall.`)
  - 예: `My friend and I` 처럼 복수인데 단수로 착각하기 쉬운 주어
  - 예: `doesn't` 뒤에 `-s`가 붙은 동사를 그럴듯하게 넣은 보기
- **두 가지 규칙을 한 문제에:** 예: 3인칭 단수 + 빈도부사 위치를 함께 맞혀야 하는 문장.
- **고르는 방법이 어려운 객관식:** "어법상 틀린 것을 **모두** 고르세요"는 쓰지 않아요 (정답이 하나인 문제만, 3장). 대신 "어법상 **올바른** 문장을 고르세요", "빈칸에 들어갈 말이 **나머지와 다른** 것을 고르세요" 처럼 정답이 하나인 모양으로 만들어요.
- **바꿔 쓰기:** 긍정문 → 부정문·의문문으로 바꿀 때 동사 모양까지 바뀌는 문장.

단원별 함정 아이디어 (참고용, 그대로 쓰지 않아도 돼요).
아래 표는 중1 단원 것이에요. 다른 학년은 그 학년 단원 파일의 `topics`와 `concept`를 보고 같은 방식으로 함정을 찾아요.

| 단원 | 함정 아이디어 |
|---|---|
| 1 be동사 | 긴 주어의 수 일치, `There is/are` + 셀 수 없는 명사·`a lot of`, `my friend and I` |
| 2 일반동사 현재형 | `doesn't`/`Does` 뒤 동사원형, `Each`·`Every` + 단수, `-y` 앞 모음/자음 구별 (`plays`/`studies`) |
| 3 명사와 관사 | 셀 수 없는 명사의 복수형 함정 (`informations`), 모음 소리 vs 모음 글자 (`an hour`, `a uniform`), 단위 표현 |
| 4 대명사 | 소유격 vs 소유대명사 (`hers`/`her`), `its`/`it's`, `these`/`those` + 복수 |
| 5 형용사와 부사 | 형용사인데 `-ly`로 끝나는 말 (`friendly`), `hard`/`hardly`, 빈도부사 위치(be동사 뒤·일반동사 앞), `much`/`many`, `some`/`any` (권유 의문문의 `some`) |
| 6 현재진행형 | 진행형으로 안 쓰는 동사 (`know`, `like`, `have`(가지다)), `-ing` 철자 (`lying`, `running`) |
| 7 과거시제 | `didn't`/`Did` 뒤 동사원형, 불규칙 과거형, `was`/`were` 수 일치, 과거 시간 표현과 시제 맞추기 |
| 8 미래 표현 | `will` 뒤 동사원형 (`will goes`), `be going to`의 be동사 수 일치, 미래 시간 표현 |
| 9 조동사 | 조동사 뒤 동사원형, `must not` vs `don't have to`의 뜻 차이, `can` → `will be able to` |
| 10 의문사 의문문 | 의문사가 주어일 때 (`Who knows?`), `How many` + 복수 / `How much` + 셀 수 없는 명사, 의문사 + do/does/did |

## 3. 꼭 지킬 것

1. **정답은 하나뿐이어야 해요.** 객관식은 맞는 보기가 정확히 하나. 다른 보기는 **누가 봐도 틀린** 것이어야 해요. "상황에 따라 맞을 수도 있는" 보기는 넣지 않아요.
2. **영국식·미국식, 말투에 따라 달라지는 문법은 쓰지 않아요.** (예: `have got`, `shall`, 집합명사 수 일치 `My family is/are`)
3. **문맥이 없으면 답이 둘이 되는 문제는 쓰지 않아요.** (예: 현재형·현재진행형이 둘 다 되는 빈칸은 시간 표현을 꼭 넣어요)
4. **주관식 `answers`에는 맞는 모양을 모두 넣어요.** 줄임말과 안 줄인 말 둘 다 (`doesn't watch`, `does not watch`). 앱은 `answers`와 똑같아야만 맞다고 해요 (AI를 안 써요).
5. **영작 `modelAnswers`에는 흔히 쓸 맞는 문장을 넣어요.** 첫 번째가 대표 답안이고, 5개까지, 각 200자 안쪽. 줄임말·어순 변형처럼 자주 나올 답을 넣어 두면 AI에게 묻는 횟수가 줄어요. 그 밖의 맞는 답은 AI가 채점해요.
6. **`explanation`(해설)은 함정을 짚어 줘요.** 왜 정답인지와 함께 "많이 틀리는 이유"를 한 줄로. 100자 안쪽, 중학생이 읽기 쉬운 말.
7. **새로 만들어요.** 지금 문제은행의 문제, 시중 문제집·교과서·기출 문제를 그대로 옮기거나 단어만 바꾸지 않아요.
8. **개인 정보나 실제 사람 이름을 쓰지 않아요.** 이름이 필요하면 흔한 영어 이름(Tom, Mina 같은)을 써요.
9. **단어는 그 단원 학년 수준까지만 써요.** 중1 단원은 중1 단어, 고2 단원은 고2 단어까지예요. 어려운 건 문법이어야 하고, 그 학년보다 어려운 단어 때문에 틀리게 만들지 않아요 (0장 4번).

## 4. 파일 형식

지금 문제은행(`grammar/README.md` 3장)과 같은 모양이에요. 다른 점만 적어요.

- 파일 맨 위에 `"unitId"`(어느 단원의 고난이도인지)와 `"level": "advanced"`.
- `concept`는 넣지 않아요 (개념 카드는 지금 단원 파일 것을 써요).
- 문제 `id`: `m1-g02-amc01`(객관식), `m1-g02-asa01`(주관식), `m1-g02-awr01`(영작). 앞에 `a`를 붙여 지금 문제 id와 겹치지 않게 해요.
- 문제마다 `"trap"`: 이 문제의 함정을 한 줄로 (검토하는 AI와 부모님이 보려고. 아이에게는 보여 주지 않아요).

```json
{
  "unitId": "m1-g02",
  "level": "advanced",
  "grade": "중1",
  "title": "일반동사 현재형 · 고난이도",
  "questions": [
    {
      "id": "m1-g02-amc01", "type": "mc",
      "instruction": "다음 중 어법상 올바른 문장을 고르세요.",
      "text": "",
      "options": ["My brother and I plays soccer.", "Each student has a locker.", "She don't like carrots.", "Does he likes music?"],
      "answer": 1,
      "explanation": "Each 뒤에는 단수가 와서 has가 맞아요. My brother and I는 복수라 play예요.",
      "trap": "My brother and I를 단수로 착각, Each를 복수로 착각"
    },
    {
      "id": "m1-g02-asa01", "type": "short",
      "instruction": "괄호 안의 말을 이용해 빈칸에 알맞은 말을 쓰세요.",
      "text": "My sister ___ TV on weekdays. (not, watch)",
      "answers": ["doesn't watch", "does not watch"],
      "explanation": "주어가 3인칭 단수라 doesn't를 쓰고, doesn't 뒤에는 동사원형 watch가 와요.",
      "trap": "doesn't watches처럼 -es를 두 번 붙이기"
    },
    {
      "id": "m1-g02-awr01", "type": "writing",
      "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
      "korean": "우리 반 학생은 모두 교복을 입는다.",
      "hint": "every student, wear, a school uniform",
      "modelAnswers": ["Every student in our class wears a school uniform.", "Every student in my class wears a school uniform."],
      "explanation": "every 뒤에는 단수 명사가 오고, 동사도 3인칭 단수 wears를 써요.",
      "trap": "'모두'라서 복수로 생각해 wear를 쓰기"
    }
  ]
}
```

형식 규칙 (지금 문제은행과 같아요):
- 객관식: `options` 4개, 서로 달라야 해요. `answer`는 0부터 세는 번호.
- 빈칸은 `___`(밑줄 세 개). 한 문제에 빈칸 하나.
- `instruction`에 줄바꿈(`\n`)을 넣으면 둘째 줄부터 제시문으로 보여요.
- 글자 수: `korean`, `hint`, `explanation`은 각 200자 안쪽 (영작 AI 채점 서버 한도).
- 파일은 UTF-8 JSON. 끝에 쉼표 없이, 그대로 JSON 검사기를 통과해야 해요.

## 5. 만드는 순서

1. 단원마다 파일 하나를 만들어요. 1·2단원은 한 단원씩 만들고 검토했어요. 3~10단원은 부모님이 정한 대로 한꺼번에 만든 뒤 검토받아요 (2026-12-19).
2. 만든 파일을 **다른 AI**에게 6장 방법으로 검토받아요.
3. 검토에서 나온 문제를 고쳐요. 고칠지 말지는 부모님이 정해요.
4. 10단원이 다 끝나면 코딩 AI에게 앱 고치기를 부탁해요 (그때 0장의 "앱을 고칠 때 정할 것"을 정해요).

## 6. 검토하는 AI가 할 일

검토하는 AI에게는 이 설명서, 그 단원의 지금 파일(`grammar/m1-gNN.json`, 개념 카드 참고용), 만든 고난이도 파일을 함께 줘요.

검토 방법:
1. **정답을 보지 않고 먼저 풀어 봐요.** 내 답과 `answer`/`answers`/`modelAnswers`가 다르면 적어요.
2. 객관식: **다른 보기 3개가 모두 확실히 틀린지** 하나씩 확인해요. 맞을 수도 있는 보기가 있으면 적어요.
3. 주관식: 맞는데 `answers`에 빠진 모양(줄임말 등)이 있으면 적어요.
4. 영작: `korean`과 `modelAnswers`의 뜻이 같은지, `modelAnswers`에 틀린 문장이 없는지 봐요.
5. `explanation`이 맞는 말인지, 함정을 짚어 주는지 봐요.
6. 3장 "꼭 지킬 것"과 0장에서 정한 것을 어긴 문제를 적어요 (그 학년보다 어려운 단어, 뒤 단원 문법, 정답 둘 등).
7. 4장 형식 규칙 (id 겹침, 보기 4개, 글자 수, JSON)을 확인해요.

검토 결과는 **고친 파일이 아니라 목록**으로 내요. 고치는 건 부모님이 정해요.

```
m1-g02-amc03 | 정답이 둘 | 보기 2 "He usually goes …"도 맞음 | 고칠 안: 보기 2를 "He goes usually …"로
m1-g02-asa02 | answers 빠짐 | "does not watch" 없음 | 고칠 안: answers에 더하기
```

문제가 하나도 없으면 "문제 없음"이라고만 적어요.

## 7. 그대로 붙여 넣는 부탁 글

**문제를 만드는 AI에게**

```
첨부한 "문법 고난이도 문제 만들기 설명서"와 중1 문법 단원 파일 m1-g02.json을 읽어 주세요.
설명서대로 m1-g02(일반동사 현재형)의 고난이도 문제 20개(객관식 12, 주관식 4, 영작 4)를 만들어
grammar/advanced/m1-g02.json 파일 하나로 주세요.
정답이 하나뿐인지, 단어가 그 학년(중1) 수준을 넘지 않는지, 앞 단원(1~2단원) 문법만 썼는지 스스로 한 번 더 확인해 주세요.
```

**검토하는 AI에게**

```
첨부한 "문법 고난이도 문제 만들기 설명서" 6장대로 grammar/advanced/m1-g02.json을 검토해 주세요.
참고용으로 원래 단원 파일 m1-g02.json도 함께 드려요.
파일을 고치지 말고, 문제가 있는 문항만 "id | 문제 종류 | 이유 | 고칠 안" 목록으로 주세요.
```

(학년·단원 번호와 문제 수는 0장에서 정한 대로 바꿔 넣어요. 예: 중2 3단원이면 m2-g03, "그 학년(중2) 수준")

## 8. 진행 상황

| 단원 | 파일 | 만든 AI | 검토한 AI | 검토 결과 |
|---|---|---|---|---|
| 1 be동사 | `grammar/advanced/m1-g01.json` (20문제) | Claude (2026-12-19) | Gemini (2026-12-19) | 문제 없음 |
| 2 일반동사 현재형 | `grammar/advanced/m1-g02.json` (20문제) | Claude (2026-12-19) | Gemini (2026-12-19) | 5개 의견 중 3곳 고침 (amc06 trap, amc07 해설, awr03 모범답안 추가). 문제·정답은 그대로 |
| 3 명사와 관사 | `grammar/advanced/m1-g03.json` (20문제) | Claude (2026-12-19) | Gemini·GPT (2026-12-19) | Gemini·GPT 모두 정답 오류 없음. 해설 2곳 고침 (amc02, amc05) |
| 4 대명사 | `grammar/advanced/m1-g04.json` (20문제) | Claude (2026-12-19) | Gemini·GPT (2026-12-19) | Gemini·GPT 모두 정답 오류 없음. 해설 1곳 고침 (amc01) |
| 5 형용사와 부사 | `grammar/advanced/m1-g05.json` (20문제) | Claude (2026-12-19) | Gemini·GPT (2026-12-19) | Gemini·GPT 모두 문제 없음 |
| 6 현재진행형 | `grammar/advanced/m1-g06.json` (20문제) | Claude (2026-12-19) | Gemini·GPT (2026-12-19) | Gemini·GPT 모두 문제 없음 |
| 7 과거시제 | `grammar/advanced/m1-g07.json` (20문제) | Claude (2026-12-19) | Gemini·GPT (2026-12-19) | Gemini·GPT 모두 문제 없음 |
| 8 미래 표현 | `grammar/advanced/m1-g08.json` (20문제) | Claude (2026-12-19) | Gemini·GPT (2026-12-19) | GPT 의견으로 awr02 모범답안 2개 뺌 (할머니 "댁"이라 뜻이 달라서). 정답 오류 없음 |
| 9 조동사 | `grammar/advanced/m1-g09.json` (20문제) | Claude (2026-12-19) | Gemini·GPT (2026-12-19) | Gemini·GPT 모두 문제 없음 |
| 10 의문사 의문문 | `grammar/advanced/m1-g10.json` (20문제) | Claude (2026-12-19) | Gemini·GPT (2026-12-19) | Gemini·GPT 모두 문제 없음 |
| 중2 1 to부정사 | `grammar/advanced/m2-g01.json` (20문제) | Claude (2026-12-20) | Gemini·GPT (2026-12-20) | 문제 없음 |
| 중2 2 동명사 | `grammar/advanced/m2-g02.json` (20문제) | Claude (2026-12-20) | Gemini·GPT (2026-12-20) | GPT 의견 1개 반영: awr01 모범답안에 I've finished 추가 |
| 중2 3 비교 표현 | `grammar/advanced/m2-g03.json` (20문제) | Claude (2026-12-20) | Gemini·GPT (2026-12-20) | 문제 없음 |
| 중2 4 문장의 형식 | `grammar/advanced/m2-g04.json` (20문제) | Claude (2026-12-20) | Gemini·GPT (2026-12-20) | GPT 의견 1개 반영: amc10 보기 4를 I gave the card ___ my teacher.로 (해설 give로) |
| 중2 5 접속사 | `grammar/advanced/m2-g05.json` (20문제) | Claude (2026-12-20) | Gemini·GPT (2026-12-20) | 문제 없음 |
| 중2 6 현재완료 | `grammar/advanced/m2-g06.json` (20문제) | Claude (2026-12-20) | Gemini·GPT (2026-12-20) | 문제 없음 |
| 중2 7 수동태 | `grammar/advanced/m2-g07.json` (20문제) | Claude (2026-12-20) | Gemini·GPT (2026-12-20) | 문제 없음 |
| 중2 8 관계대명사 | `grammar/advanced/m2-g08.json` (20문제) | Claude (2026-12-20) | Gemini·GPT (2026-12-20) | 문제 없음 |
| 중2 9 분사 | `grammar/advanced/m2-g09.json` (20문제) | Claude (2026-12-20) | Gemini·GPT (2026-12-20) | 문제 없음 |
| 중2 10 간접의문문 | `grammar/advanced/m2-g10.json` (20문제) | Claude (2026-12-20) | Gemini·GPT (2026-12-20) | 문제 없음 (Claude가 덧붙임: awr03 모범답안에 he'll 추가) |
| 중3 1 과거완료 | `grammar/advanced/m3-g01.json` (20문제) | Claude (2026-12-20) | | |
| 중3 2 관계대명사 what | `grammar/advanced/m3-g02.json` (20문제) | Claude (2026-12-20) | | |
| 중3 3 관계부사 | `grammar/advanced/m3-g03.json` (20문제) | Claude (2026-12-20) | | |
| 중3 4 관계사 심화 | `grammar/advanced/m3-g04.json` (20문제) | Claude (2026-12-20) | | |
| 중3 5 분사구문 | `grammar/advanced/m3-g05.json` (20문제) | Claude (2026-12-20) | | |
| 중3 6 가정법 | `grammar/advanced/m3-g06.json` (20문제) | Claude (2026-12-20) | | |
| 중3 7 to부정사 심화 | `grammar/advanced/m3-g07.json` (20문제) | Claude (2026-12-20) | | |
| 중3 8 지각동사·사역동사 | `grammar/advanced/m3-g08.json` (20문제) | Claude (2026-12-20) | | |
| 중3 9 접속사 심화 | `grammar/advanced/m3-g09.json` (20문제) | Claude (2026-12-20) | | |
| 중3 10 수동태 심화 | `grammar/advanced/m3-g10.json` (20문제) | Claude (2026-12-20) | | |

중2 고난이도는 검토를 마친 뒤(2026-12-20), 기본 문제와 영어 문장이 거의 같은 34문제(`m2-g01-amc03` 등)를 부모님이 정한 대로 새 문장으로 바꿨어요. 이어서 단어 몇 개만 다른 문제와 보기까지 거의 같은 문제 42개를 같은 기준으로 더 바꿨어요(앞의 34문제 중 2개도 한 번 더 고쳤어요). 모두 76문제이고, 함정과 문법은 그대로예요. 바꾼 76문제는 중3과 함께 다시 검토받아요.
