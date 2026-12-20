// grammar-data.js — 문법 문제은행(grammar/*.json)을 묶은 파일. 손으로 고치지 마세요
// 문제은행을 고쳤으면 저장소 맨 위 폴더에서 다시 만든다: python3 tools/build_grammar_data.py
// PC 파일(file://)에서도 열리게 fetch 대신 <script>로 읽는다 (docs/08_MODE_GRAMMAR.md 2장)
window.GRAMMAR_BANK = {
 "indexes": [
  {
   "version": 1,
   "grade": "중1",
   "testPlan": {
    "mc": 6,
    "short": 2,
    "writing": 2
   },
   "units": [
    {
     "id": "m1-g01",
     "order": 1,
     "title": "be동사",
     "topics": [
      "be동사 현재형 am/are/is",
      "be동사 부정문·의문문",
      "There is / There are"
     ],
     "file": "m1-g01.json",
     "counts": {
      "mc": 30,
      "short": 10,
      "writing": 10
     }
    },
    {
     "id": "m1-g02",
     "order": 2,
     "title": "일반동사 현재형",
     "topics": [
      "3인칭 단수 현재형 -s/-es",
      "일반동사 부정문 don't/doesn't",
      "일반동사 의문문 Do/Does"
     ],
     "file": "m1-g02.json",
     "counts": {
      "mc": 30,
      "short": 10,
      "writing": 10
     }
    },
    {
     "id": "m1-g03",
     "order": 3,
     "title": "명사와 관사",
     "topics": [
      "셀 수 있는 명사의 복수형",
      "셀 수 없는 명사와 세는 단위",
      "부정관사 a/an과 정관사 the"
     ],
     "file": "m1-g03.json",
     "counts": {
      "mc": 30,
      "short": 10,
      "writing": 10
     }
    },
    {
     "id": "m1-g04",
     "order": 4,
     "title": "대명사",
     "topics": [
      "인칭대명사의 격(주격·소유격·목적격)",
      "소유대명사 mine/yours",
      "지시대명사 this/that/these/those",
      "비인칭 주어 it"
     ],
     "file": "m1-g04.json",
     "counts": {
      "mc": 30,
      "short": 10,
      "writing": 10
     }
    },
    {
     "id": "m1-g05",
     "order": 5,
     "title": "형용사와 부사",
     "topics": [
      "형용사와 부사의 쓰임",
      "부사 만드는 법",
      "빈도부사의 위치",
      "수량 형용사 many/much/a few/a little, some/any"
     ],
     "file": "m1-g05.json",
     "counts": {
      "mc": 30,
      "short": 10,
      "writing": 10
     }
    },
    {
     "id": "m1-g06",
     "order": 6,
     "title": "현재진행형",
     "topics": [
      "be동사 + -ing",
      "-ing형 만드는 법",
      "현재진행형 부정문·의문문",
      "진행형으로 쓰지 않는 동사"
     ],
     "file": "m1-g06.json",
     "counts": {
      "mc": 30,
      "short": 10,
      "writing": 10
     }
    },
    {
     "id": "m1-g07",
     "order": 7,
     "title": "과거시제",
     "topics": [
      "be동사 과거 was/were",
      "일반동사 과거형(규칙·불규칙)",
      "과거 부정문 didn't",
      "과거 의문문 Did"
     ],
     "file": "m1-g07.json",
     "counts": {
      "mc": 30,
      "short": 10,
      "writing": 10
     }
    },
    {
     "id": "m1-g08",
     "order": 8,
     "title": "미래 표현",
     "topics": [
      "will + 동사원형",
      "will 부정문 won't·의문문",
      "be going to + 동사원형",
      "미래를 나타내는 말"
     ],
     "file": "m1-g08.json",
     "counts": {
      "mc": 30,
      "short": 10,
      "writing": 10
     }
    },
    {
     "id": "m1-g09",
     "order": 9,
     "title": "조동사",
     "topics": [
      "can / be able to (능력·허락)",
      "may (허락·추측)",
      "must / have to (의무)",
      "must not vs don't have to",
      "should (충고)"
     ],
     "file": "m1-g09.json",
     "counts": {
      "mc": 30,
      "short": 10,
      "writing": 10
     }
    },
    {
     "id": "m1-g10",
     "order": 10,
     "title": "의문사 의문문",
     "topics": [
      "who, what, which, whose",
      "when, where, why, how",
      "how many / how much / how old / how often",
      "의문사 의문문의 어순"
     ],
     "file": "m1-g10.json",
     "counts": {
      "mc": 30,
      "short": 10,
      "writing": 10
     }
    }
   ]
  },
  {
   "version": 1,
   "grade": "중2",
   "testPlan": {
    "mc": 6,
    "short": 2,
    "writing": 2
   },
   "units": [
    {
     "id": "m2-g01",
     "order": 1,
     "title": "to부정사",
     "topics": [
      "to부정사의 명사적 용법 (주어·목적어·보어, 가주어 it)",
      "to부정사의 형용사적 용법",
      "to부정사의 부사적 용법 (목적·감정의 원인)",
      "의문사 + to부정사 (how to, what to, where to)"
     ],
     "file": "m2-g01.json",
     "counts": {
      "mc": 30,
      "short": 10,
      "writing": 10
     }
    }
   ]
  }
 ],
 "units": {
  "m1-g01": {
   "id": "m1-g01",
   "grade": "중1",
   "order": 1,
   "title": "be동사",
   "topics": [
    "be동사 현재형 am/are/is",
    "be동사 부정문·의문문",
    "There is / There are"
   ],
   "concept": {
    "summary": "be동사는 '~이다, ~에 있다'라는 뜻이고, 주어에 따라 am, are, is로 모양이 바뀌어요.",
    "points": [
     "I → am / you, we, they, 복수 주어 → are / he, she, it, 단수 주어 → is",
     "부정문: be동사 뒤에 not (am not, isn't, aren't)",
     "의문문: be동사를 주어 앞으로 (Are you ~? Is he ~?)",
     "대답할 때 Yes 뒤에는 줄임말을 쓰지 않아요 (Yes, it is. ○ / Yes, it's. ×)",
     "There is + 단수 명사·셀 수 없는 명사 / There are + 복수 명사 (~이 있다)"
    ],
    "examples": [
     {
      "en": "I am a student.",
      "ko": "나는 학생이다."
     },
     {
      "en": "They aren't at home.",
      "ko": "그들은 집에 없다."
     },
     {
      "en": "Is she your sister?",
      "ko": "그녀는 너의 언니(누나)니?"
     },
     {
      "en": "There are two cats on the sofa.",
      "ko": "소파 위에 고양이 두 마리가 있다."
     }
    ]
   },
   "questions": [
    {
     "id": "m1-g01-mc01",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "I ___ a middle school student.",
     "options": [
      "am",
      "is",
      "are",
      "be"
     ],
     "answer": 0,
     "explanation": "주어가 I이면 be동사는 am이에요."
    },
    {
     "id": "m1-g01-mc02",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "My sister ___ very kind.",
     "options": [
      "is",
      "be",
      "are",
      "am"
     ],
     "answer": 0,
     "explanation": "My sister는 3인칭 단수라서 is를 써요."
    },
    {
     "id": "m1-g01-mc03",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "Tom and Jerry ___ good friends.",
     "options": [
      "is",
      "are",
      "be",
      "am"
     ],
     "answer": 1,
     "explanation": "Tom and Jerry는 두 명(복수)이라서 are를 써요."
    },
    {
     "id": "m1-g01-mc04",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "You ___ late again!",
     "options": [
      "are",
      "be",
      "am",
      "is"
     ],
     "answer": 0,
     "explanation": "주어가 you이면 are를 써요."
    },
    {
     "id": "m1-g01-mc05",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "The books ___ on the desk.",
     "options": [
      "be",
      "are",
      "is",
      "am"
     ],
     "answer": 1,
     "explanation": "The books는 복수라서 are를 써요."
    },
    {
     "id": "m1-g01-mc06",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "It ___ cold today.",
     "options": [
      "am",
      "is",
      "are",
      "be"
     ],
     "answer": 1,
     "explanation": "주어가 it이면 is를 써요."
    },
    {
     "id": "m1-g01-mc07",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "He ___ hungry. (그는 배고프지 않다.)",
     "options": [
      "isn't",
      "doesn't",
      "don't",
      "aren't"
     ],
     "answer": 0,
     "explanation": "be동사 문장의 부정은 is not = isn't예요. don't, doesn't는 일반동사에 써요."
    },
    {
     "id": "m1-g01-mc08",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "We ___ in the same class. (우리는 같은 반이 아니다.)",
     "options": [
      "aren't",
      "don't",
      "isn't",
      "doesn't"
     ],
     "answer": 0,
     "explanation": "주어가 we이므로 are not = aren't예요."
    },
    {
     "id": "m1-g01-mc09",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "I ___ tired. (나는 피곤하지 않다.)",
     "options": [
      "don't",
      "not am",
      "am not",
      "isn't"
     ],
     "answer": 2,
     "explanation": "I의 부정은 am not이에요. not은 be동사 뒤에 와요."
    },
    {
     "id": "m1-g01-mc10",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "___ your brother tall?",
     "options": [
      "Am",
      "Is",
      "Does",
      "Are"
     ],
     "answer": 1,
     "explanation": "your brother는 3인칭 단수, be동사 의문문이므로 Is를 맨 앞에 써요."
    },
    {
     "id": "m1-g01-mc11",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "___ you from Korea?",
     "options": [
      "Are",
      "Is",
      "Do",
      "Am"
     ],
     "answer": 0,
     "explanation": "주어 you의 be동사 의문문은 Are you ~?예요."
    },
    {
     "id": "m1-g01-mc12",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "A: Is this your bag?\nB: Yes, ___.",
     "options": [
      "it is",
      "it are",
      "this is",
      "it's"
     ],
     "answer": 0,
     "explanation": "this로 물으면 it으로 대답해요. Yes 대답에서는 줄임말 it's를 쓰지 않아요."
    },
    {
     "id": "m1-g01-mc13",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "A: Are you a student?\nB: No, ___.",
     "options": [
      "I don't",
      "I amn't",
      "you aren't",
      "I'm not"
     ],
     "answer": 3,
     "explanation": "you로 물으면 I로 대답해요. I am not의 줄임말은 I'm not이에요(amn't는 없어요)."
    },
    {
     "id": "m1-g01-mc14",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "A: Are Mina and Jisu sisters?\nB: Yes, ___.",
     "options": [
      "they are",
      "she is",
      "they're",
      "we are"
     ],
     "answer": 0,
     "explanation": "두 사람은 they로 받고, Yes 대답에서는 they're처럼 줄이지 않아요."
    },
    {
     "id": "m1-g01-mc15",
     "type": "mc",
     "instruction": "다음 중 줄임말이 바르지 않은 것을 고르세요.",
     "text": "",
     "options": [
      "they're",
      "you're",
      "I'am",
      "he's"
     ],
     "answer": 2,
     "explanation": "I am의 줄임말은 I'm이에요."
    },
    {
     "id": "m1-g01-mc16",
     "type": "mc",
     "instruction": "다음 중 어법상 올바른 문장을 고르세요.",
     "text": "",
     "options": [
      "My parents be teachers.",
      "My parents am teachers.",
      "My parents are teachers.",
      "My parents is teachers."
     ],
     "answer": 2,
     "explanation": "My parents는 복수라서 are를 써요."
    },
    {
     "id": "m1-g01-mc17",
     "type": "mc",
     "instruction": "다음 중 어법상 틀린 문장을 고르세요.",
     "text": "",
     "options": [
      "I am their nephew.",
      "They are my cousins.",
      "She is my aunt.",
      "He are my uncle."
     ],
     "answer": 3,
     "explanation": "He 뒤에는 is를 써야 해요. (He is my uncle.)"
    },
    {
     "id": "m1-g01-mc18",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "There ___ a cat under the table.",
     "options": [
      "is",
      "am",
      "be",
      "are"
     ],
     "answer": 0,
     "explanation": "a cat은 단수라서 There is를 써요."
    },
    {
     "id": "m1-g01-mc19",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "There ___ many students in the classroom.",
     "options": [
      "is",
      "are",
      "am",
      "be"
     ],
     "answer": 1,
     "explanation": "many students는 복수라서 There are를 써요."
    },
    {
     "id": "m1-g01-mc20",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "There ___ some milk in the bottle.",
     "options": [
      "are",
      "am",
      "is",
      "be"
     ],
     "answer": 2,
     "explanation": "milk는 셀 수 없는 명사라서 There is를 써요."
    },
    {
     "id": "m1-g01-mc21",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "___ there a bank near here?",
     "options": [
      "Are",
      "Does",
      "Is",
      "Do"
     ],
     "answer": 2,
     "explanation": "a bank는 단수이므로 Is there ~?로 물어요."
    },
    {
     "id": "m1-g01-mc22",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "A: Are there any eggs in the fridge?\nB: No, ___.",
     "options": [
      "it isn't",
      "there isn't",
      "there aren't",
      "they aren't"
     ],
     "answer": 2,
     "explanation": "Are there ~?로 물으면 there are로 대답하고, 부정은 there aren't예요."
    },
    {
     "id": "m1-g01-mc23",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "Your shoes ___ under the bed.",
     "options": [
      "is",
      "are",
      "be",
      "am"
     ],
     "answer": 1,
     "explanation": "shoes는 복수라서 are를 써요."
    },
    {
     "id": "m1-g01-mc24",
     "type": "mc",
     "instruction": "빈칸에 들어갈 be동사가 나머지 셋과 다른 것을 고르세요.",
     "text": "",
     "options": [
      "My dog ___ cute.",
      "The weather ___ nice.",
      "Math ___ difficult.",
      "My friends ___ smart."
     ],
     "answer": 3,
     "explanation": "My friends는 복수라서 are, 나머지는 모두 is예요."
    },
    {
     "id": "m1-g01-mc25",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "Where ___ my glasses?",
     "options": [
      "is",
      "are",
      "be",
      "am"
     ],
     "answer": 1,
     "explanation": "glasses(안경)는 항상 복수로 쓰여서 are를 써요."
    },
    {
     "id": "m1-g01-mc26",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "Everyone ___ here today.",
     "options": [
      "am",
      "are",
      "be",
      "is"
     ],
     "answer": 3,
     "explanation": "everyone은 '모두'라는 뜻이지만 단수로 취급해서 is를 써요."
    },
    {
     "id": "m1-g01-mc27",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "My mom and I ___ at home.",
     "options": [
      "are",
      "be",
      "is",
      "am"
     ],
     "answer": 0,
     "explanation": "My mom and I는 두 사람(복수)이라서 are를 써요."
    },
    {
     "id": "m1-g01-mc28",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "Kevin ___ not in his room. He ___ in the kitchen.",
     "options": [
      "am - is",
      "is - are",
      "are - is",
      "is - is"
     ],
     "answer": 3,
     "explanation": "Kevin과 He는 모두 3인칭 단수라서 둘 다 is예요."
    },
    {
     "id": "m1-g01-mc29",
     "type": "mc",
     "instruction": "다음 문장을 의문문으로 바르게 바꾼 것을 고르세요.\nThey are busy.",
     "text": "",
     "options": [
      "Do they busy?",
      "They are busy?",
      "Is they busy?",
      "Are they busy?"
     ],
     "answer": 3,
     "explanation": "be동사 Are를 주어 they 앞으로 옮겨요."
    },
    {
     "id": "m1-g01-mc30",
     "type": "mc",
     "instruction": "다음 문장을 부정문으로 바르게 바꾼 것을 고르세요.\nJenny is a singer.",
     "text": "",
     "options": [
      "Jenny is not a singer.",
      "Jenny does not a singer.",
      "Jenny doesn't is a singer.",
      "Jenny not is a singer."
     ],
     "answer": 0,
     "explanation": "be동사 부정문은 be동사 뒤에 not을 붙여요."
    },
    {
     "id": "m1-g01-sa01",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "Ms. Kim ___ our English teacher. (be동사)",
     "answers": [
      "is"
     ],
     "explanation": "Ms. Kim은 3인칭 단수라서 is예요."
    },
    {
     "id": "m1-g01-sa02",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "My cats ___ very small. (be동사)",
     "answers": [
      "are"
     ],
     "explanation": "My cats는 복수라서 are예요."
    },
    {
     "id": "m1-g01-sa03",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "I ___ thirteen years old. (be동사)",
     "answers": [
      "am"
     ],
     "explanation": "주어가 I이면 am이에요."
    },
    {
     "id": "m1-g01-sa04",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "Junho ___ at school now. (be동사의 부정형)",
     "answers": [
      "isn't",
      "is not"
     ],
     "explanation": "Junho는 3인칭 단수라서 is not(isn't)이에요."
    },
    {
     "id": "m1-g01-sa05",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "___ they your classmates? (be동사)",
     "answers": [
      "Are"
     ],
     "explanation": "주어 they의 be동사 의문문은 Are they ~?예요."
    },
    {
     "id": "m1-g01-sa06",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "There ___ two parks in my town. (be동사)",
     "answers": [
      "are"
     ],
     "explanation": "two parks는 복수라서 There are예요."
    },
    {
     "id": "m1-g01-sa07",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "There ___ a lot of water in the cup. (be동사)",
     "answers": [
      "is"
     ],
     "explanation": "water는 셀 수 없는 명사라서 There is예요."
    },
    {
     "id": "m1-g01-sa08",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "A: Is he your teacher?\nB: No, he ___. (be동사의 부정형)",
     "answers": [
      "isn't",
      "is not"
     ],
     "explanation": "Is he ~?에 대한 부정 대답은 No, he isn't.예요."
    },
    {
     "id": "m1-g01-sa09",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "We ___ hungry. (be동사의 부정형)",
     "answers": [
      "aren't",
      "are not"
     ],
     "explanation": "주어 we의 부정은 are not(aren't)이에요."
    },
    {
     "id": "m1-g01-sa10",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "A: ___ there a pen in your bag?\nB: Yes, there is. (be동사)",
     "answers": [
      "Is"
     ],
     "explanation": "a pen은 단수라서 Is there ~?로 물어요."
    },
    {
     "id": "m1-g01-wr01",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "나는 행복하다.",
     "hint": "happy",
     "modelAnswers": [
      "I am happy.",
      "I'm happy."
     ],
     "explanation": "주어 I에 맞는 be동사 am을 써야 해요."
    },
    {
     "id": "m1-g01-wr02",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "그들은 내 친구들이다.",
     "hint": "friends",
     "modelAnswers": [
      "They are my friends.",
      "They're my friends."
     ],
     "explanation": "They 뒤에 are, friends는 복수형이어야 해요."
    },
    {
     "id": "m1-g01-wr03",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "그녀는 지금 집에 없다.",
     "hint": "at home, now",
     "modelAnswers": [
      "She is not at home now.",
      "She isn't at home now.",
      "She's not at home now."
     ],
     "explanation": "be동사의 부정 is not(isn't)과 at home을 써야 해요."
    },
    {
     "id": "m1-g01-wr04",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "너는 키가 크니?",
     "hint": "tall",
     "modelAnswers": [
      "Are you tall?"
     ],
     "explanation": "be동사 의문문은 Are를 주어 you 앞에 써요."
    },
    {
     "id": "m1-g01-wr05",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "책상 위에 사과 한 개가 있다.",
     "hint": "There, on the desk",
     "modelAnswers": [
      "There is an apple on the desk.",
      "There's an apple on the desk."
     ],
     "explanation": "단수 명사는 There is를 쓰고, apple 앞에는 an을 써야 해요."
    },
    {
     "id": "m1-g01-wr06",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "공원에 많은 아이들이 있다.",
     "hint": "There, many children, in the park",
     "modelAnswers": [
      "There are many children in the park."
     ],
     "explanation": "children은 복수라서 There are를 써야 해요."
    },
    {
     "id": "m1-g01-wr07",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "이것은 내 가방이 아니다.",
     "hint": "This, bag",
     "modelAnswers": [
      "This is not my bag.",
      "This isn't my bag."
     ],
     "explanation": "This 뒤에 is not(isn't)을 써야 해요."
    },
    {
     "id": "m1-g01-wr08",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "네 부모님은 선생님이시니?",
     "hint": "parents, teachers",
     "modelAnswers": [
      "Are your parents teachers?"
     ],
     "explanation": "your parents는 복수라서 Are로 시작하고, teachers도 복수형이어야 해요."
    },
    {
     "id": "m1-g01-wr09",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "그 영화는 재미있다.",
     "hint": "The movie, interesting",
     "modelAnswers": [
      "The movie is interesting."
     ],
     "explanation": "The movie는 단수라서 is를 써요."
    },
    {
     "id": "m1-g01-wr10",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "냉장고에 우유가 조금 있니?",
     "hint": "there, any milk, in the fridge",
     "modelAnswers": [
      "Is there any milk in the fridge?"
     ],
     "explanation": "milk는 셀 수 없는 명사라서 Is there ~?로 물어요."
    }
   ]
  },
  "m1-g02": {
   "id": "m1-g02",
   "grade": "중1",
   "order": 2,
   "title": "일반동사 현재형",
   "topics": [
    "3인칭 단수 현재형 -s/-es",
    "일반동사 부정문 don't/doesn't",
    "일반동사 의문문 Do/Does"
   ],
   "concept": {
    "summary": "주어가 3인칭 단수(he, she, it, Tom 등)이면 현재형 동사 끝에 -s나 -es를 붙여요.",
    "points": [
     "대부분 +s: play → plays, like → likes",
     "-s, -sh, -ch, -x, -o로 끝나면 +es: watch → watches, go → goes",
     "자음 + y로 끝나면 y를 i로 바꾸고 +es: study → studies (모음 + y는 +s: play → plays)",
     "have는 has로 바뀌어요",
     "부정문: don't / doesn't + 동사원형 (He doesn't like it.)",
     "의문문: Do / Does + 주어 + 동사원형 ~? (Does she play tennis?)"
    ],
    "examples": [
     {
      "en": "She watches TV every evening.",
      "ko": "그녀는 매일 저녁 TV를 본다."
     },
     {
      "en": "My dad has a car.",
      "ko": "우리 아빠는 차를 가지고 계신다."
     },
     {
      "en": "He doesn't eat meat.",
      "ko": "그는 고기를 먹지 않는다."
     },
     {
      "en": "Do you like music?",
      "ko": "너는 음악을 좋아하니?"
     }
    ]
   },
   "questions": [
    {
     "id": "m1-g02-mc01",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "My brother ___ soccer every day.",
     "options": [
      "playes",
      "play",
      "playing",
      "plays"
     ],
     "answer": 3,
     "explanation": "주어가 3인칭 단수이고, 모음+y로 끝나는 play는 s만 붙여요."
    },
    {
     "id": "m1-g02-mc02",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "She ___ to school by bus.",
     "options": [
      "going",
      "go",
      "gos",
      "goes"
     ],
     "answer": 3,
     "explanation": "-o로 끝나는 go는 es를 붙여 goes가 돼요."
    },
    {
     "id": "m1-g02-mc03",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "Tom ___ his homework after dinner.",
     "options": [
      "does",
      "dos",
      "doing",
      "do"
     ],
     "answer": 0,
     "explanation": "do는 3인칭 단수에서 does가 돼요."
    },
    {
     "id": "m1-g02-mc04",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "The baby ___ a lot at night.",
     "options": [
      "cry",
      "crys",
      "cries",
      "cryes"
     ],
     "answer": 2,
     "explanation": "자음+y로 끝나는 cry는 y를 i로 바꾸고 es를 붙여요."
    },
    {
     "id": "m1-g02-mc05",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "My dad ___ the dishes on weekends.",
     "options": [
      "wash",
      "washes",
      "washing",
      "washs"
     ],
     "answer": 1,
     "explanation": "-sh로 끝나는 wash는 es를 붙여요."
    },
    {
     "id": "m1-g02-mc06",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "Mina ___ a new phone.",
     "options": [
      "having",
      "haves",
      "have",
      "has"
     ],
     "answer": 3,
     "explanation": "have의 3인칭 단수 현재형은 has예요."
    },
    {
     "id": "m1-g02-mc07",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "My friends ___ to K-pop every day.",
     "options": [
      "listenes",
      "listen",
      "listens",
      "is listen"
     ],
     "answer": 1,
     "explanation": "My friends는 복수라서 동사원형 listen을 그대로 써요."
    },
    {
     "id": "m1-g02-mc08",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "The store ___ at 9 a.m. every day.",
     "options": [
      "to open",
      "open",
      "opens",
      "opening"
     ],
     "answer": 2,
     "explanation": "The store는 3인칭 단수라서 opens예요."
    },
    {
     "id": "m1-g02-mc09",
     "type": "mc",
     "instruction": "다음 중 3인칭 단수 현재형이 바르지 않은 것을 고르세요.",
     "text": "",
     "options": [
      "study - studys",
      "fly - flies",
      "fix - fixes",
      "watch - watches"
     ],
     "answer": 0,
     "explanation": "study는 자음+y로 끝나서 studies가 맞아요."
    },
    {
     "id": "m1-g02-mc10",
     "type": "mc",
     "instruction": "다음 중 3인칭 단수 현재형이 바르지 않은 것을 고르세요.",
     "text": "",
     "options": [
      "play - plays",
      "have - haves",
      "teach - teaches",
      "go - goes"
     ],
     "answer": 1,
     "explanation": "have의 3인칭 단수형은 has예요."
    },
    {
     "id": "m1-g02-mc11",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "He ___ like carrots. (그는 당근을 좋아하지 않는다.)",
     "options": [
      "isn't",
      "not",
      "don't",
      "doesn't"
     ],
     "answer": 3,
     "explanation": "주어가 3인칭 단수인 일반동사 부정문은 doesn't + 동사원형이에요."
    },
    {
     "id": "m1-g02-mc12",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "I ___ eat breakfast. (나는 아침을 먹지 않는다.)",
     "options": [
      "doesn't",
      "not",
      "am not",
      "don't"
     ],
     "answer": 3,
     "explanation": "주어가 I인 일반동사 부정문은 don't + 동사원형이에요."
    },
    {
     "id": "m1-g02-mc13",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "My parents ___ watch TV at night.",
     "options": [
      "doesn't",
      "aren't",
      "don't",
      "isn't"
     ],
     "answer": 2,
     "explanation": "My parents는 복수라서 don't를 써요."
    },
    {
     "id": "m1-g02-mc14",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "Jisu doesn't ___ coffee.",
     "options": [
      "drinks",
      "drinking",
      "drank",
      "drink"
     ],
     "answer": 3,
     "explanation": "doesn't 뒤에는 항상 동사원형이 와요."
    },
    {
     "id": "m1-g02-mc15",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "___ your sister play the piano?",
     "options": [
      "Do",
      "Are",
      "Is",
      "Does"
     ],
     "answer": 3,
     "explanation": "your sister는 3인칭 단수, 일반동사 의문문이라 Does를 써요."
    },
    {
     "id": "m1-g02-mc16",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "___ you know his name?",
     "options": [
      "Is",
      "Are",
      "Do",
      "Does"
     ],
     "answer": 2,
     "explanation": "주어 you의 일반동사 의문문은 Do you ~?예요."
    },
    {
     "id": "m1-g02-mc17",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "Does he ___ in Seoul?",
     "options": [
      "living",
      "lives",
      "live",
      "lived"
     ],
     "answer": 2,
     "explanation": "Does 의문문에서 동사는 원형으로 써요."
    },
    {
     "id": "m1-g02-mc18",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "A: Do you like cats?\nB: Yes, ___.",
     "options": [
      "I do",
      "I does",
      "I like",
      "I am"
     ],
     "answer": 0,
     "explanation": "Do you ~?로 물으면 Yes, I do.로 대답해요."
    },
    {
     "id": "m1-g02-mc19",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "A: Does your mom work at a hospital?\nB: No, ___.",
     "options": [
      "she isn't",
      "she doesn't",
      "she don't",
      "she not"
     ],
     "answer": 1,
     "explanation": "Does ~?로 물으면 No, she doesn't.로 대답해요."
    },
    {
     "id": "m1-g02-mc20",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "A: Do your brothers play baseball?\nB: Yes, ___.",
     "options": [
      "he does",
      "they does",
      "they are",
      "they do"
     ],
     "answer": 3,
     "explanation": "your brothers는 they로 받고, Do로 물었으니 do로 대답해요."
    },
    {
     "id": "m1-g02-mc21",
     "type": "mc",
     "instruction": "다음 중 어법상 올바른 문장을 고르세요.",
     "text": "",
     "options": [
      "She doesn't has a pet.",
      "She not has a pet.",
      "She doesn't have a pet.",
      "She don't have a pet."
     ],
     "answer": 2,
     "explanation": "3인칭 단수 부정은 doesn't + 동사원형(have)이에요."
    },
    {
     "id": "m1-g02-mc22",
     "type": "mc",
     "instruction": "다음 중 어법상 틀린 문장을 고르세요.",
     "text": "",
     "options": [
      "We go to the library.",
      "The cat sleeps on the sofa.",
      "They study English.",
      "He watchs TV every night."
     ],
     "answer": 3,
     "explanation": "watch는 -ch로 끝나서 watches가 맞아요."
    },
    {
     "id": "m1-g02-mc23",
     "type": "mc",
     "instruction": "다음 문장을 의문문으로 바르게 바꾼 것을 고르세요.\nKevin speaks Korean.",
     "text": "",
     "options": [
      "Do Kevin speak Korean?",
      "Does Kevin speaks Korean?",
      "Does Kevin speak Korean?",
      "Is Kevin speak Korean?"
     ],
     "answer": 2,
     "explanation": "Does + 주어 + 동사원형으로 바꿔요. speaks는 speak로 돌아가요."
    },
    {
     "id": "m1-g02-mc24",
     "type": "mc",
     "instruction": "다음 문장을 부정문으로 바르게 바꾼 것을 고르세요.\nSora reads comic books.",
     "text": "",
     "options": [
      "Sora don't read comic books.",
      "Sora isn't read comic books.",
      "Sora doesn't read comic books.",
      "Sora doesn't reads comic books."
     ],
     "answer": 2,
     "explanation": "doesn't + 동사원형(read)으로 바꿔요."
    },
    {
     "id": "m1-g02-mc25",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "Water ___ at 100°C.",
     "options": [
      "boiling",
      "is boil",
      "boil",
      "boils"
     ],
     "answer": 3,
     "explanation": "변하지 않는 사실은 현재형으로 쓰고, Water는 단수라서 boils예요."
    },
    {
     "id": "m1-g02-mc26",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "Everybody ___ him.",
     "options": [
      "liking",
      "likes",
      "like",
      "are like"
     ],
     "answer": 1,
     "explanation": "everybody는 단수 취급해서 likes를 써요."
    },
    {
     "id": "m1-g02-mc27",
     "type": "mc",
     "instruction": "빈칸에 Does가 들어가야 하는 문장을 고르세요.",
     "text": "",
     "options": [
      "___ they live near here?",
      "___ your dad cook well?",
      "___ we need an umbrella?",
      "___ you have a pencil?"
     ],
     "answer": 1,
     "explanation": "your dad는 3인칭 단수라서 Does, 나머지는 Do예요."
    },
    {
     "id": "m1-g02-mc28",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "My cat and my dog ___ together.",
     "options": [
      "sleep",
      "sleepes",
      "is sleep",
      "sleeps"
     ],
     "answer": 0,
     "explanation": "My cat and my dog는 복수라서 sleep을 그대로 써요."
    },
    {
     "id": "m1-g02-mc29",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "He ___ his teeth after meals.",
     "options": [
      "brushs",
      "brushing",
      "brush",
      "brushes"
     ],
     "answer": 3,
     "explanation": "-sh로 끝나는 brush는 es를 붙여요."
    },
    {
     "id": "m1-g02-mc30",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "She ___ math at a middle school.",
     "options": [
      "is teach",
      "teaches",
      "teach",
      "teachs"
     ],
     "answer": 1,
     "explanation": "-ch로 끝나는 teach는 es를 붙여요."
    },
    {
     "id": "m1-g02-sa01",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "My mom ___ to work at 8. (go)",
     "answers": [
      "goes"
     ],
     "explanation": "3인칭 단수이고 -o로 끝나서 goes예요."
    },
    {
     "id": "m1-g02-sa02",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "Minho ___ English every day. (study)",
     "answers": [
      "studies"
     ],
     "explanation": "자음+y라서 y를 i로 바꾸고 es를 붙여요."
    },
    {
     "id": "m1-g02-sa03",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "The bus ___ here. (stop)",
     "answers": [
      "stops"
     ],
     "explanation": "The bus는 3인칭 단수라서 stops예요."
    },
    {
     "id": "m1-g02-sa04",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "He ___ two sisters. (have)",
     "answers": [
      "has"
     ],
     "explanation": "have의 3인칭 단수형은 has예요."
    },
    {
     "id": "m1-g02-sa05",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "She ___ computers. (fix)",
     "answers": [
      "fixes"
     ],
     "explanation": "-x로 끝나는 fix는 es를 붙여요."
    },
    {
     "id": "m1-g02-sa06",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "My sister ___ spicy food. (not, like)",
     "answers": [
      "doesn't like",
      "does not like"
     ],
     "explanation": "3인칭 단수 부정은 doesn't + 동사원형이에요."
    },
    {
     "id": "m1-g02-sa07",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "They ___ meat. (not, eat)",
     "answers": [
      "don't eat",
      "do not eat"
     ],
     "explanation": "They의 부정은 don't + 동사원형이에요."
    },
    {
     "id": "m1-g02-sa08",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "___ he walk to school? (do를 알맞은 형태로)",
     "answers": [
      "Does"
     ],
     "explanation": "he는 3인칭 단수라서 Does로 물어요."
    },
    {
     "id": "m1-g02-sa09",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "A: Do you play the guitar?\nB: No, I ___.",
     "answers": [
      "don't",
      "do not"
     ],
     "explanation": "Do you ~?에 대한 부정 대답은 No, I don't.예요."
    },
    {
     "id": "m1-g02-sa10",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "Does your brother ___ glasses? (wear)",
     "answers": [
      "wear"
     ],
     "explanation": "Does 의문문에서는 동사원형을 써요."
    },
    {
     "id": "m1-g02-wr01",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "그녀는 매일 아침 우유를 마신다.",
     "hint": "drink, every morning",
     "modelAnswers": [
      "She drinks milk every morning."
     ],
     "explanation": "주어 She에 맞게 drinks를 써야 해요."
    },
    {
     "id": "m1-g02-wr02",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "내 남동생은 컴퓨터 게임을 좋아한다.",
     "hint": "My brother, like, computer games",
     "modelAnswers": [
      "My brother likes computer games.",
      "My little brother likes computer games.",
      "My younger brother likes computer games."
     ],
     "explanation": "My brother는 3인칭 단수라서 likes를 써요."
    },
    {
     "id": "m1-g02-wr03",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "우리는 토요일에는 학교에 가지 않는다.",
     "hint": "go to school, on Saturdays",
     "modelAnswers": [
      "We don't go to school on Saturdays.",
      "We do not go to school on Saturdays."
     ],
     "explanation": "We의 부정은 don't + 동사원형이에요."
    },
    {
     "id": "m1-g02-wr04",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "그는 고양이를 키우지 않는다.",
     "hint": "have, a cat",
     "modelAnswers": [
      "He doesn't have a cat.",
      "He does not have a cat."
     ],
     "explanation": "doesn't 뒤에는 has가 아니라 have를 써요."
    },
    {
     "id": "m1-g02-wr05",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "너는 매일 영어를 공부하니?",
     "hint": "study, every day",
     "modelAnswers": [
      "Do you study English every day?"
     ],
     "explanation": "Do + you + 동사원형 순서로 물어요."
    },
    {
     "id": "m1-g02-wr06",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "네 아빠는 요리를 잘하시니?",
     "hint": "your dad, cook, well",
     "modelAnswers": [
      "Does your dad cook well?"
     ],
     "explanation": "your dad는 3인칭 단수라서 Does로 시작하고 cook은 원형이에요."
    },
    {
     "id": "m1-g02-wr07",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "민수는 버스를 타고 학교에 간다.",
     "hint": "Minsu, go to school, by bus",
     "modelAnswers": [
      "Minsu goes to school by bus."
     ],
     "explanation": "Minsu는 3인칭 단수라서 goes를 써요."
    },
    {
     "id": "m1-g02-wr08",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "그 가게는 10시에 문을 닫는다.",
     "hint": "The store, close, at 10",
     "modelAnswers": [
      "The store closes at 10.",
      "The store closes at ten.",
      "The store closes at 10 o'clock.",
      "The store closes at ten o'clock."
     ],
     "explanation": "The store는 3인칭 단수라서 closes를 써요."
    },
    {
     "id": "m1-g02-wr09",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "내 여동생은 수학을 공부하지 않는다.",
     "hint": "My sister, study, math",
     "modelAnswers": [
      "My sister doesn't study math.",
      "My sister does not study math.",
      "My little sister doesn't study math.",
      "My younger sister doesn't study math."
     ],
     "explanation": "doesn't + 동사원형 study를 써요."
    },
    {
     "id": "m1-g02-wr10",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "그들은 공원에서 축구를 하니?",
     "hint": "they, play soccer, in the park",
     "modelAnswers": [
      "Do they play soccer in the park?"
     ],
     "explanation": "they는 복수라서 Do로 물어요."
    }
   ]
  },
  "m1-g03": {
   "id": "m1-g03",
   "grade": "중1",
   "order": 3,
   "title": "명사와 관사",
   "topics": [
    "셀 수 있는 명사의 복수형",
    "셀 수 없는 명사와 세는 단위",
    "부정관사 a/an과 정관사 the"
   ],
   "concept": {
    "summary": "명사는 셀 수 있는 명사와 셀 수 없는 명사로 나뉘고, 명사 앞에 a/an이나 the를 써요.",
    "points": [
     "복수형: 대부분 +s, -s·-sh·-ch·-x·-o로 끝나면 +es, 자음+y는 -ies, -f(e)는 -ves (knife → knives)",
     "불규칙 복수형: child → children, man → men, woman → women, foot → feet, tooth → teeth, mouse → mice, sheep → sheep, fish → fish",
     "셀 수 없는 명사(water, milk, money, bread, information)는 a/an을 붙이지 않고 복수형도 없어요",
     "셀 수 없는 명사는 단위로 세요: a glass of water, two cups of tea, a piece of cake",
     "a/an은 철자가 아니라 첫 발음으로 정해요: an apple, an hour, a university",
     "the: 앞에서 말한 것, 하나뿐인 것(the sun, the moon), 악기(play the piano)",
     "관사를 쓰지 않는 경우: 운동(play soccer), 식사(have lunch), by + 교통수단(by bus), 나라·사람 이름"
    ],
    "examples": [
     {
      "en": "I have two brothers.",
      "ko": "나는 남자 형제가 두 명 있다."
     },
     {
      "en": "She drinks a glass of milk.",
      "ko": "그녀는 우유 한 잔을 마신다."
     },
     {
      "en": "It takes an hour.",
      "ko": "한 시간이 걸린다."
     },
     {
      "en": "He plays the piano.",
      "ko": "그는 피아노를 친다."
     }
    ]
   },
   "questions": [
    {
     "id": "m1-g03-mc01",
     "type": "mc",
     "instruction": "다음 중 단수형과 복수형이 바르게 짝지어지지 않은 것을 고르세요.",
     "text": "",
     "options": [
      "knife - knives",
      "child - childs",
      "box - boxes",
      "baby - babies"
     ],
     "answer": 1,
     "explanation": "child의 복수형은 children이에요."
    },
    {
     "id": "m1-g03-mc02",
     "type": "mc",
     "instruction": "다음 중 단수형과 복수형이 바르게 짝지어지지 않은 것을 고르세요.",
     "text": "",
     "options": [
      "woman - women",
      "tooth - tooths",
      "mouse - mice",
      "foot - feet"
     ],
     "answer": 1,
     "explanation": "tooth의 복수형은 teeth예요."
    },
    {
     "id": "m1-g03-mc03",
     "type": "mc",
     "instruction": "다음 중 단수형과 복수형이 바르게 짝지어지지 않은 것을 고르세요.",
     "text": "",
     "options": [
      "bus - buses",
      "potato - potatoes",
      "toy - toys",
      "leaf - leafs"
     ],
     "answer": 3,
     "explanation": "-f로 끝나는 leaf는 f를 v로 바꿔 leaves가 돼요."
    },
    {
     "id": "m1-g03-mc04",
     "type": "mc",
     "instruction": "다음 중 단수형과 복수형이 바르게 짝지어지지 않은 것을 고르세요.",
     "text": "",
     "options": [
      "fish - fish",
      "sheep - sheeps",
      "city - cities",
      "man - men"
     ],
     "answer": 1,
     "explanation": "sheep은 단수와 복수가 같아요."
    },
    {
     "id": "m1-g03-mc05",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "I need ___ umbrella.",
     "options": [
      "a",
      "two",
      "an",
      "many"
     ],
     "answer": 2,
     "explanation": "umbrella는 모음 발음으로 시작해서 an을 써요. two, many 뒤에는 복수형이 와야 해요."
    },
    {
     "id": "m1-g03-mc06",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "She is ___ honest girl.",
     "options": [
      "some",
      "a",
      "two",
      "an"
     ],
     "answer": 3,
     "explanation": "honest는 h가 소리 나지 않고 모음 발음 [어]로 시작해서 an을 써요."
    },
    {
     "id": "m1-g03-mc07",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "He is ___ university student.",
     "options": [
      "some",
      "a",
      "two",
      "an"
     ],
     "answer": 1,
     "explanation": "university는 [유]처럼 자음 발음으로 시작해서 a를 써요."
    },
    {
     "id": "m1-g03-mc08",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "It takes ___ hour to get there.",
     "options": [
      "a",
      "many",
      "two",
      "an"
     ],
     "answer": 3,
     "explanation": "hour는 h가 소리 나지 않아 모음 발음으로 시작해서 an을 써요."
    },
    {
     "id": "m1-g03-mc09",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "My dad plays ___ guitar. (우리 아빠는 기타를 연주하신다.)",
     "options": [
      "an",
      "two",
      "much",
      "the"
     ],
     "answer": 3,
     "explanation": "악기를 연주할 때는 악기 이름 앞에 the를 써요."
    },
    {
     "id": "m1-g03-mc10",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "Look at ___ moon! It's so bright.",
     "options": [
      "an",
      "a",
      "some",
      "the"
     ],
     "answer": 3,
     "explanation": "달처럼 세상에 하나뿐인 것 앞에는 the를 써요."
    },
    {
     "id": "m1-g03-mc11",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "I have a dog. ___ dog is very cute.",
     "options": [
      "A",
      "The",
      "An",
      "Some"
     ],
     "answer": 1,
     "explanation": "앞에서 이미 말한 명사를 다시 말할 때는 the를 써요."
    },
    {
     "id": "m1-g03-mc12",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "We play ___ soccer after school.",
     "options": [
      "필요 없음",
      "the",
      "a",
      "an"
     ],
     "answer": 0,
     "explanation": "운동 이름 앞에는 관사를 쓰지 않아요."
    },
    {
     "id": "m1-g03-mc13",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "I go to school by ___ bus.",
     "options": [
      "an",
      "the",
      "a",
      "필요 없음"
     ],
     "answer": 3,
     "explanation": "by + 교통수단에서는 관사를 쓰지 않아요."
    },
    {
     "id": "m1-g03-mc14",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "Let's have ___ lunch together.",
     "options": [
      "필요 없음",
      "the",
      "a",
      "an"
     ],
     "answer": 0,
     "explanation": "식사 이름(breakfast, lunch, dinner) 앞에는 보통 관사를 쓰지 않아요."
    },
    {
     "id": "m1-g03-mc15",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "I have two ___.",
     "options": [
      "brothers",
      "brotheres",
      "brother",
      "a brother"
     ],
     "answer": 0,
     "explanation": "two 뒤에는 복수형이 와야 해요."
    },
    {
     "id": "m1-g03-mc16",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "Please give me a glass of ___.",
     "options": [
      "waters",
      "an water",
      "a water",
      "water"
     ],
     "answer": 3,
     "explanation": "water는 셀 수 없는 명사라서 복수형도, a/an도 쓰지 않아요."
    },
    {
     "id": "m1-g03-mc17",
     "type": "mc",
     "instruction": "'물 두 잔'을 영어로 바르게 쓴 것을 고르세요.",
     "text": "",
     "options": [
      "two glass of water",
      "two glasses of water",
      "two waters glass",
      "two glasses of waters"
     ],
     "answer": 1,
     "explanation": "단위(glass)를 복수로 바꾸고 water는 그대로 써요."
    },
    {
     "id": "m1-g03-mc18",
     "type": "mc",
     "instruction": "'케이크 한 조각'을 영어로 바르게 쓴 것을 고르세요.",
     "text": "",
     "options": [
      "a pieces of cake",
      "an piece of cake",
      "a piece of cake",
      "a piece of cakes"
     ],
     "answer": 2,
     "explanation": "한 조각은 a piece of cake예요."
    },
    {
     "id": "m1-g03-mc19",
     "type": "mc",
     "instruction": "다음 중 셀 수 없는 명사가 아닌 것을 고르세요.",
     "text": "",
     "options": [
      "bread",
      "money",
      "milk",
      "apple"
     ],
     "answer": 3,
     "explanation": "apple은 셀 수 있는 명사예요 (an apple, two apples)."
    },
    {
     "id": "m1-g03-mc20",
     "type": "mc",
     "instruction": "다음 중 셀 수 없는 명사를 고르세요.",
     "text": "",
     "options": [
      "egg",
      "information",
      "friend",
      "pencil"
     ],
     "answer": 1,
     "explanation": "information(정보)은 셀 수 없는 명사예요."
    },
    {
     "id": "m1-g03-mc21",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "I need some ___ for the trip.",
     "options": [
      "an money",
      "moneys",
      "money",
      "a money"
     ],
     "answer": 2,
     "explanation": "money는 셀 수 없는 명사라서 복수형도, a도 쓰지 않아요."
    },
    {
     "id": "m1-g03-mc22",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "There are many ___ on the farm.",
     "options": [
      "sheep",
      "sheeps",
      "sheepes",
      "a sheep"
     ],
     "answer": 0,
     "explanation": "sheep은 복수형도 sheep이에요."
    },
    {
     "id": "m1-g03-mc23",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "My ___ are cold.",
     "options": [
      "foot",
      "feets",
      "foots",
      "feet"
     ],
     "answer": 3,
     "explanation": "foot의 복수형은 feet이에요. are가 있으니 복수형이 필요해요."
    },
    {
     "id": "m1-g03-mc24",
     "type": "mc",
     "instruction": "다음 중 어법상 올바른 문장을 고르세요.",
     "text": "",
     "options": [
      "Two woman are talking.",
      "Two women are talking.",
      "Two women is talking.",
      "Two womans are talking."
     ],
     "answer": 1,
     "explanation": "woman의 복수형은 women이고 복수 주어라서 are를 써요."
    },
    {
     "id": "m1-g03-mc25",
     "type": "mc",
     "instruction": "다음 중 어법상 틀린 문장을 고르세요.",
     "text": "",
     "options": [
      "I have an book.",
      "She has an apple.",
      "It is an old car.",
      "He is an actor."
     ],
     "answer": 0,
     "explanation": "book은 자음 발음으로 시작해서 a book이 맞아요."
    },
    {
     "id": "m1-g03-mc26",
     "type": "mc",
     "instruction": "다음 중 어법상 틀린 문장을 고르세요.",
     "text": "",
     "options": [
      "She eats an orange.",
      "I drink two glasses of milk every day.",
      "We have three classes today.",
      "I drink two milks every day."
     ],
     "answer": 3,
     "explanation": "milk는 셀 수 없어서 two glasses of milk처럼 단위로 세요."
    },
    {
     "id": "m1-g03-mc27",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "Mike is from ___ Canada.",
     "options": [
      "an",
      "필요 없음",
      "a",
      "the"
     ],
     "answer": 1,
     "explanation": "나라 이름(Canada, Korea) 앞에는 보통 관사를 쓰지 않아요."
    },
    {
     "id": "m1-g03-mc28",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "The ___ are playing in the playground.",
     "options": [
      "children",
      "childs",
      "child",
      "childrens"
     ],
     "answer": 0,
     "explanation": "child의 복수형은 children이에요. children 자체가 복수라 s를 더 붙이지 않아요."
    },
    {
     "id": "m1-g03-mc29",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "How many ___ do you have?",
     "options": [
      "pencil",
      "a pencil",
      "the pencil",
      "pencils"
     ],
     "answer": 3,
     "explanation": "How many 뒤에는 셀 수 있는 명사의 복수형이 와요."
    },
    {
     "id": "m1-g03-mc30",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "I saw two ___ in the kitchen.",
     "options": [
      "mices",
      "mouse",
      "mouses",
      "mice"
     ],
     "answer": 3,
     "explanation": "mouse(쥐)의 복수형은 mice예요."
    },
    {
     "id": "m1-g03-sa01",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "There are five ___ on the floor. (box)",
     "answers": [
      "boxes"
     ],
     "explanation": "-x로 끝나서 es를 붙여요."
    },
    {
     "id": "m1-g03-sa02",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "Look at those ___. (baby)",
     "answers": [
      "babies"
     ],
     "explanation": "자음+y라서 y를 i로 바꾸고 es를 붙여요."
    },
    {
     "id": "m1-g03-sa03",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "The ___ like ice cream. (child)",
     "answers": [
      "children"
     ],
     "explanation": "child의 복수형은 children이에요."
    },
    {
     "id": "m1-g03-sa04",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "I brush my ___ twice a day. (tooth)",
     "answers": [
      "teeth"
     ],
     "explanation": "tooth의 복수형은 teeth예요."
    },
    {
     "id": "m1-g03-sa05",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "We need three ___. (knife)",
     "answers": [
      "knives"
     ],
     "explanation": "-fe로 끝나서 fe를 v로 바꾸고 es를 붙여요."
    },
    {
     "id": "m1-g03-sa06",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "I eat ___ apple every day. (알맞은 관사)",
     "answers": [
      "an"
     ],
     "explanation": "apple은 모음 발음으로 시작해서 an이에요."
    },
    {
     "id": "m1-g03-sa07",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "She is ___ nurse. (알맞은 관사)",
     "answers": [
      "a"
     ],
     "explanation": "nurse는 자음 발음으로 시작해서 a예요."
    },
    {
     "id": "m1-g03-sa08",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "I play ___ violin. (알맞은 관사)",
     "answers": [
      "the"
     ],
     "explanation": "악기 앞에는 the를 써요."
    },
    {
     "id": "m1-g03-sa09",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "I drink two ___ of tea every day. (cup)",
     "answers": [
      "cups"
     ],
     "explanation": "셀 수 없는 tea는 cup으로 세고, 두 잔이니 cups예요."
    },
    {
     "id": "m1-g03-sa10",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "Ten ___ work in this office. (man)",
     "answers": [
      "men"
     ],
     "explanation": "man의 복수형은 men이에요."
    },
    {
     "id": "m1-g03-wr01",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "나는 매일 사과 한 개를 먹는다.",
     "hint": "eat, apple, every day",
     "modelAnswers": [
      "I eat an apple every day."
     ],
     "explanation": "apple 앞에는 a가 아니라 an을 써요."
    },
    {
     "id": "m1-g03-wr02",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "그녀는 피아노를 친다.",
     "hint": "play",
     "modelAnswers": [
      "She plays the piano."
     ],
     "explanation": "악기 앞에는 the를 쓰고, She에 맞게 plays를 써요."
    },
    {
     "id": "m1-g03-wr03",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "우리 반에는 학생이 스무 명 있다.",
     "hint": "There, twenty students, in my class",
     "modelAnswers": [
      "There are twenty students in my class.",
      "There are 20 students in my class."
     ],
     "explanation": "students는 복수라서 There are를 써요."
    },
    {
     "id": "m1-g03-wr04",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "그는 아침에 물 두 잔을 마신다.",
     "hint": "drink, two glasses of water, in the morning",
     "modelAnswers": [
      "He drinks two glasses of water in the morning."
     ],
     "explanation": "two glasses of water처럼 단위를 복수로 써요."
    },
    {
     "id": "m1-g03-wr05",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "내 여동생은 고양이 세 마리를 키운다.",
     "hint": "My sister, have, three cats",
     "modelAnswers": [
      "My sister has three cats.",
      "My little sister has three cats.",
      "My younger sister has three cats."
     ],
     "explanation": "My sister에 맞게 has를 쓰고 cats는 복수형이에요."
    },
    {
     "id": "m1-g03-wr06",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "그는 정직한 소년이다.",
     "hint": "honest, boy",
     "modelAnswers": [
      "He is an honest boy.",
      "He's an honest boy."
     ],
     "explanation": "honest는 모음 발음으로 시작해서 an을 써요."
    },
    {
     "id": "m1-g03-wr07",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "나는 지하철로 학교에 간다.",
     "hint": "go to school, by subway",
     "modelAnswers": [
      "I go to school by subway."
     ],
     "explanation": "by + 교통수단에는 관사를 쓰지 않아요."
    },
    {
     "id": "m1-g03-wr08",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "그 아이들은 우유를 좋아한다.",
     "hint": "The children, like, milk",
     "modelAnswers": [
      "The children like milk."
     ],
     "explanation": "The children은 복수라서 like를 그대로 쓰고, milk에는 관사를 붙이지 않아요."
    },
    {
     "id": "m1-g03-wr09",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "나는 케이크 한 조각을 원한다.",
     "hint": "want, a piece of",
     "modelAnswers": [
      "I want a piece of cake."
     ],
     "explanation": "케이크 한 조각은 a piece of cake예요."
    },
    {
     "id": "m1-g03-wr10",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "해가 밝다.",
     "hint": "The sun, bright",
     "modelAnswers": [
      "The sun is bright."
     ],
     "explanation": "하나뿐인 해 앞에는 the를 써요."
    }
   ]
  },
  "m1-g04": {
   "id": "m1-g04",
   "grade": "중1",
   "order": 4,
   "title": "대명사",
   "topics": [
    "인칭대명사의 격(주격·소유격·목적격)",
    "소유대명사 mine/yours",
    "지시대명사 this/that/these/those",
    "비인칭 주어 it"
   ],
   "concept": {
    "summary": "대명사는 명사를 대신하는 말이고, 문장에서 하는 역할에 따라 모양이 바뀌어요.",
    "points": [
     "주격(~은/는): I, you, he, she, it, we, they",
     "소유격(~의): my, your, his, her, its, our, their",
     "목적격(~을/를, ~에게): me, you, him, her, it, us, them",
     "소유대명사(~의 것): mine, yours, his, hers, ours, theirs",
     "사람 이름의 소유격은 's: Mina's bag",
     "this/these는 가까운 것, that/those는 먼 것 (these, those는 복수)",
     "시간·날씨·요일·날짜·거리를 말할 때는 뜻이 없는 주어 it을 써요 (It is sunny.)",
     "its(그것의)와 it's(it is의 줄임말)를 헷갈리지 마세요"
    ],
    "examples": [
     {
      "en": "This is my friend. His name is Jiho.",
      "ko": "이 아이는 내 친구야. 그의 이름은 지호야."
     },
     {
      "en": "I like her very much.",
      "ko": "나는 그녀를 아주 좋아한다."
     },
     {
      "en": "That pen is mine.",
      "ko": "저 펜은 내 것이다."
     },
     {
      "en": "It is rainy today.",
      "ko": "오늘은 비가 온다."
     }
    ]
   },
   "questions": [
    {
     "id": "m1-g04-mc01",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "This is my friend. ___ name is Jiho.",
     "options": [
      "Him",
      "He's",
      "His",
      "He"
     ],
     "answer": 2,
     "explanation": "'그의 이름'이므로 소유격 His를 써요."
    },
    {
     "id": "m1-g04-mc02",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "I like ___ very much. (그녀를)",
     "options": [
      "she",
      "her",
      "hers",
      "she's"
     ],
     "answer": 1,
     "explanation": "'그녀를'은 목적격 her예요."
    },
    {
     "id": "m1-g04-mc03",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "Mr. Park teaches ___. (우리를)",
     "options": [
      "our",
      "us",
      "we",
      "ours"
     ],
     "answer": 1,
     "explanation": "동사 뒤 '우리를'은 목적격 us예요."
    },
    {
     "id": "m1-g04-mc04",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "That pen is ___. (내 것)",
     "options": [
      "me",
      "my",
      "mine",
      "I"
     ],
     "answer": 2,
     "explanation": "'내 것'은 소유대명사 mine이에요."
    },
    {
     "id": "m1-g04-mc05",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "Is this bag ___? (너의 것)",
     "options": [
      "yours",
      "you",
      "you're",
      "your"
     ],
     "answer": 0,
     "explanation": "'너의 것'은 소유대명사 yours예요."
    },
    {
     "id": "m1-g04-mc06",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "The dog wags ___ tail.",
     "options": [
      "its",
      "it's",
      "their",
      "it"
     ],
     "answer": 0,
     "explanation": "'그것의 꼬리'이므로 소유격 its예요. it's는 it is의 줄임말이에요."
    },
    {
     "id": "m1-g04-mc07",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "___ are my shoes. (이것들은)",
     "options": [
      "This",
      "These",
      "That",
      "It"
     ],
     "answer": 1,
     "explanation": "가까이 있는 여러 개는 These예요. 동사도 are예요."
    },
    {
     "id": "m1-g04-mc08",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "Look at ___ birds over there.",
     "options": [
      "it",
      "that",
      "this",
      "those"
     ],
     "answer": 3,
     "explanation": "멀리 있는(over there) 여러 마리는 those예요."
    },
    {
     "id": "m1-g04-mc09",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "___ is Sunday today.",
     "options": [
      "It",
      "This",
      "There",
      "That"
     ],
     "answer": 0,
     "explanation": "요일을 말할 때는 비인칭 주어 It을 써요."
    },
    {
     "id": "m1-g04-mc10",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "___ is rainy today.",
     "options": [
      "That",
      "This",
      "It",
      "There"
     ],
     "answer": 2,
     "explanation": "날씨를 말할 때는 비인칭 주어 It을 써요."
    },
    {
     "id": "m1-g04-mc11",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "A: What time is it?\nB: ___ is 7 o'clock.",
     "options": [
      "That",
      "This",
      "There",
      "It"
     ],
     "answer": 3,
     "explanation": "시간을 말할 때는 비인칭 주어 It을 써요."
    },
    {
     "id": "m1-g04-mc12",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "A: How far is it to the station?\nB: ___ is 2 kilometers.",
     "options": [
      "That",
      "There",
      "It",
      "This"
     ],
     "answer": 2,
     "explanation": "거리를 말할 때도 비인칭 주어 It을 써요."
    },
    {
     "id": "m1-g04-mc13",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "These books are ___. (그들의 것)",
     "options": [
      "their",
      "they",
      "them",
      "theirs"
     ],
     "answer": 3,
     "explanation": "'그들의 것'은 소유대명사 theirs예요."
    },
    {
     "id": "m1-g04-mc14",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "My sister and I love ___ grandmother.",
     "options": [
      "we",
      "ours",
      "us",
      "our"
     ],
     "answer": 3,
     "explanation": "My sister and I는 '우리'이므로 '우리의 할머니'는 소유격 our예요."
    },
    {
     "id": "m1-g04-mc15",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "Please help ___. (나를)",
     "options": [
      "me",
      "my",
      "I",
      "mine"
     ],
     "answer": 0,
     "explanation": "동사 help 뒤 '나를'은 목적격 me예요."
    },
    {
     "id": "m1-g04-mc16",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "I know Tom and Amy. I like ___.",
     "options": [
      "they",
      "them",
      "their",
      "theirs"
     ],
     "answer": 1,
     "explanation": "Tom and Amy를 받는 목적격은 them이에요."
    },
    {
     "id": "m1-g04-mc17",
     "type": "mc",
     "instruction": "다음 중 대명사가 바르게 쓰이지 않은 문장을 고르세요.",
     "text": "",
     "options": [
      "She is my aunt.",
      "I love them.",
      "This is his room.",
      "Him is my brother."
     ],
     "answer": 3,
     "explanation": "주어 자리에는 주격 He를 써야 해요."
    },
    {
     "id": "m1-g04-mc18",
     "type": "mc",
     "instruction": "다음 중 어법상 올바른 문장을 고르세요.",
     "text": "",
     "options": [
      "Is this umbrella hers?",
      "Is this umbrella she?",
      "Is this umbrella her?",
      "Is this umbrella she's?"
     ],
     "answer": 0,
     "explanation": "'그녀의 것'은 소유대명사 hers예요."
    },
    {
     "id": "m1-g04-mc19",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "A: Whose cap is this?\nB: It's ___.",
     "options": [
      "he",
      "him",
      "he's",
      "his"
     ],
     "answer": 3,
     "explanation": "'그의 것'은 소유대명사 his예요. his는 소유격과 소유대명사 모양이 같아요."
    },
    {
     "id": "m1-g04-mc20",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "A: Is this your notebook?\nB: No, it isn't. It's ___. (내 남동생의 것)",
     "options": [
      "brother's my",
      "my brother",
      "my brothers",
      "my brother's"
     ],
     "answer": 3,
     "explanation": "명사의 소유는 's를 붙여 my brother's로 써요."
    },
    {
     "id": "m1-g04-mc21",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "This is ___ room. (미나의)",
     "options": [
      "Minas'",
      "Mina",
      "Mina of",
      "Mina's"
     ],
     "answer": 3,
     "explanation": "사람 이름의 소유격은 's를 붙여요."
    },
    {
     "id": "m1-g04-mc22",
     "type": "mc",
     "instruction": "다음 중 It의 쓰임이 나머지 셋과 다른 것을 고르세요.",
     "text": "",
     "options": [
      "It is 3 o'clock now.",
      "It is cold outside.",
      "It is my new bike.",
      "It is Monday today."
     ],
     "answer": 2,
     "explanation": "첫 문장의 It은 '그것'이라는 대명사이고, 나머지는 날씨·요일·시간을 나타내는 비인칭 주어예요."
    },
    {
     "id": "m1-g04-mc23",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "Those ___ my friends.",
     "options": [
      "be",
      "am",
      "is",
      "are"
     ],
     "answer": 3,
     "explanation": "Those는 복수라서 are를 써요."
    },
    {
     "id": "m1-g04-mc24",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "___ boy over there is my cousin.",
     "options": [
      "These",
      "That",
      "Those",
      "It"
     ],
     "answer": 1,
     "explanation": "멀리 있는 한 명(단수)이라서 That을 써요."
    },
    {
     "id": "m1-g04-mc25",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "We have a dog. ___ name is Max.",
     "options": [
      "Their",
      "It",
      "It's",
      "Its"
     ],
     "answer": 3,
     "explanation": "'그것의 이름'이므로 소유격 Its예요."
    },
    {
     "id": "m1-g04-mc26",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "Minho and ___ are classmates.",
     "options": [
      "mine",
      "my",
      "I",
      "me"
     ],
     "answer": 2,
     "explanation": "주어 자리이므로 주격 I를 써요."
    },
    {
     "id": "m1-g04-mc27",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "Your bag is blue, and ___ is red. (내 것)",
     "options": [
      "me",
      "my",
      "I",
      "mine"
     ],
     "answer": 3,
     "explanation": "'내 것(내 가방)'은 소유대명사 mine이에요."
    },
    {
     "id": "m1-g04-mc28",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "A: Are those your shoes?\nB: Yes, ___ are.",
     "options": [
      "it",
      "they",
      "those",
      "these"
     ],
     "answer": 1,
     "explanation": "those로 물으면 they로 대답해요."
    },
    {
     "id": "m1-g04-mc29",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "A: Is that your house?\nB: Yes, ___ is.",
     "options": [
      "that",
      "he",
      "this",
      "it"
     ],
     "answer": 3,
     "explanation": "that으로 물으면 it으로 대답해요."
    },
    {
     "id": "m1-g04-mc30",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "Please give ___ the book. (그에게)",
     "options": [
      "him",
      "he's",
      "his",
      "he"
     ],
     "answer": 0,
     "explanation": "'그에게'는 목적격 him이에요."
    },
    {
     "id": "m1-g04-sa01",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "I love my parents. I call ___ every day. (그들에게)",
     "answers": [
      "them"
     ],
     "explanation": "my parents를 받는 목적격은 them이에요."
    },
    {
     "id": "m1-g04-sa02",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "Sumi has a cat. ___ cat is white. (그녀의)",
     "answers": [
      "Her"
     ],
     "explanation": "'그녀의'는 소유격 Her예요."
    },
    {
     "id": "m1-g04-sa03",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "This is not my pencil. It's ___. (그의 것)",
     "answers": [
      "his"
     ],
     "explanation": "'그의 것'은 소유대명사 his예요."
    },
    {
     "id": "m1-g04-sa04",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "That house is ___. (우리의 것)",
     "answers": [
      "ours"
     ],
     "explanation": "'우리의 것'은 소유대명사 ours예요."
    },
    {
     "id": "m1-g04-sa05",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "___ are my cards. (이것들은)",
     "answers": [
      "These"
     ],
     "explanation": "가까이 있는 여러 개는 These예요."
    },
    {
     "id": "m1-g04-sa06",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "___ is windy today. (비인칭 주어)",
     "answers": [
      "It"
     ],
     "explanation": "날씨를 말할 때는 It을 써요."
    },
    {
     "id": "m1-g04-sa07",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "Do you know ___? (그녀를)",
     "answers": [
      "her"
     ],
     "explanation": "'그녀를'은 목적격 her예요."
    },
    {
     "id": "m1-g04-sa08",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "Is this ___ jacket? (너의)",
     "answers": [
      "your"
     ],
     "explanation": "'너의'는 소유격 your예요."
    },
    {
     "id": "m1-g04-sa09",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "The bird is in ___ nest. (그것의)",
     "answers": [
      "its"
     ],
     "explanation": "'그것의'는 소유격 its예요 (it's 아님)."
    },
    {
     "id": "m1-g04-sa10",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "This is ___ phone. (Tom의)",
     "answers": [
      "Tom's"
     ],
     "explanation": "사람 이름의 소유격은 's를 붙여요."
    },
    {
     "id": "m1-g04-wr01",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "이것은 그의 자전거이다.",
     "hint": "This, bike",
     "modelAnswers": [
      "This is his bike."
     ],
     "explanation": "'그의'는 소유격 his예요."
    },
    {
     "id": "m1-g04-wr02",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "그 공책은 그녀의 것이다.",
     "hint": "The notebook, hers",
     "modelAnswers": [
      "The notebook is hers."
     ],
     "explanation": "'그녀의 것'은 소유대명사 hers예요."
    },
    {
     "id": "m1-g04-wr03",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "저분들은 나의 선생님들이다.",
     "hint": "Those, teachers",
     "modelAnswers": [
      "Those are my teachers.",
      "Those people are my teachers."
     ],
     "explanation": "Those는 복수라서 are를 쓰고 teachers도 복수형이에요."
    },
    {
     "id": "m1-g04-wr04",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "오늘은 덥다.",
     "hint": "It, hot",
     "modelAnswers": [
      "It is hot today.",
      "It's hot today."
     ],
     "explanation": "날씨는 비인칭 주어 It으로 말해요."
    },
    {
     "id": "m1-g04-wr05",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "지금은 8시이다.",
     "hint": "It, eight o'clock, now",
     "modelAnswers": [
      "It is eight o'clock now.",
      "It's eight o'clock now.",
      "It is 8 o'clock now.",
      "It's 8 o'clock now."
     ],
     "explanation": "시간은 비인칭 주어 It으로 말해요."
    },
    {
     "id": "m1-g04-wr06",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "나는 그들을 잘 안다.",
     "hint": "know, well",
     "modelAnswers": [
      "I know them well."
     ],
     "explanation": "'그들을'은 목적격 them이에요."
    },
    {
     "id": "m1-g04-wr07",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "우리 엄마는 나를 사랑하신다.",
     "hint": "My mom, love",
     "modelAnswers": [
      "My mom loves me."
     ],
     "explanation": "My mom에 맞게 loves, '나를'은 목적격 me예요."
    },
    {
     "id": "m1-g04-wr08",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "이 신발은 내 것이다.",
     "hint": "These shoes, mine",
     "modelAnswers": [
      "These shoes are mine."
     ],
     "explanation": "shoes는 복수라서 These와 are를 쓰고, '내 것'은 mine이에요."
    },
    {
     "id": "m1-g04-wr09",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "그 개는 자기 장난감을 좋아한다.",
     "hint": "The dog, its toy",
     "modelAnswers": [
      "The dog likes its toy."
     ],
     "explanation": "개의 장난감은 소유격 its로 나타내요."
    },
    {
     "id": "m1-g04-wr10",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "오늘은 금요일이다.",
     "hint": "It, Friday",
     "modelAnswers": [
      "It is Friday today.",
      "It's Friday today.",
      "Today is Friday."
     ],
     "explanation": "요일은 비인칭 주어 It으로 말해요."
    }
   ]
  },
  "m1-g05": {
   "id": "m1-g05",
   "grade": "중1",
   "order": 5,
   "title": "형용사와 부사",
   "topics": [
    "형용사와 부사의 쓰임",
    "부사 만드는 법",
    "빈도부사의 위치",
    "수량 형용사 many/much/a few/a little, some/any"
   ],
   "concept": {
    "summary": "형용사는 명사를 꾸미거나 설명하고, 부사는 동사·형용사·다른 부사를 꾸며요.",
    "points": [
     "형용사: a kind girl (명사 꾸밈), She is kind. (주어 설명)",
     "부사 만들기: 대부분 +ly (quick → quickly), 자음+y → -ily (happy → happily), -le → -ly (gentle → gently)",
     "형용사와 모양이 같은 부사: fast, hard(열심히), early, late, high / good의 부사는 well",
     "빈도부사: always(항상) > usually(보통) > often(자주) > sometimes(가끔) > never(결코 ~않다)",
     "빈도부사 위치: be동사·조동사 뒤, 일반동사 앞 (She is always busy. / He often plays soccer.)",
     "many + 셀 수 있는 명사 복수, much + 셀 수 없는 명사, a lot of는 둘 다 가능",
     "a few(몇 개의) + 셀 수 있는 명사, a little(약간의) + 셀 수 없는 명사",
     "some은 주로 긍정문, any는 부정문·의문문에 써요"
    ],
    "examples": [
     {
      "en": "She is a good singer. She sings well.",
      "ko": "그녀는 노래를 잘하는 가수다. 그녀는 노래를 잘한다."
     },
     {
      "en": "He drives carefully.",
      "ko": "그는 조심스럽게 운전한다."
     },
     {
      "en": "I usually get up at seven.",
      "ko": "나는 보통 7시에 일어난다."
     },
     {
      "en": "I don't have much time.",
      "ko": "나는 시간이 많지 않다."
     }
    ]
   },
   "questions": [
    {
     "id": "m1-g05-mc01",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "She is a ___ singer.",
     "options": [
      "goodly",
      "good",
      "best",
      "well"
     ],
     "answer": 1,
     "explanation": "명사 singer를 꾸미는 말은 형용사 good이에요."
    },
    {
     "id": "m1-g05-mc02",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "She sings very ___.",
     "options": [
      "goodly",
      "good",
      "well",
      "nice"
     ],
     "answer": 2,
     "explanation": "동사 sings를 꾸미는 말은 부사 well이에요."
    },
    {
     "id": "m1-g05-mc03",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "He solves math problems ___.",
     "options": [
      "easy",
      "ease",
      "easier",
      "easily"
     ],
     "answer": 3,
     "explanation": "동사를 꾸미므로 부사 easily를 써요. easy는 y를 i로 바꿔 ily를 붙여요."
    },
    {
     "id": "m1-g05-mc04",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "He drives ___. (조심스럽게)",
     "options": [
      "carefully",
      "carefulness",
      "care",
      "careful"
     ],
     "answer": 0,
     "explanation": "동사 drives를 꾸미는 부사 carefully를 써요."
    },
    {
     "id": "m1-g05-mc05",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "He runs very ___. (빨리)",
     "options": [
      "fast",
      "fasting",
      "fastly",
      "faster"
     ],
     "answer": 0,
     "explanation": "fast는 형용사와 부사의 모양이 같아요. fastly라는 말은 없어요."
    },
    {
     "id": "m1-g05-mc06",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "Jinsu works ___. (열심히)",
     "options": [
      "hard",
      "hards",
      "hardness",
      "hardly"
     ],
     "answer": 0,
     "explanation": "'열심히'는 hard예요. hardly는 '거의 ~않다'라는 다른 뜻이에요."
    },
    {
     "id": "m1-g05-mc07",
     "type": "mc",
     "instruction": "다음 중 형용사와 부사가 바르게 짝지어지지 않은 것을 고르세요.",
     "text": "",
     "options": [
      "happy - happily",
      "gentle - gently",
      "easy - easyly",
      "quick - quickly"
     ],
     "answer": 2,
     "explanation": "easy의 부사는 easily예요."
    },
    {
     "id": "m1-g05-mc08",
     "type": "mc",
     "instruction": "다음 중 형용사와 부사가 바르게 짝지어지지 않은 것을 고르세요.",
     "text": "",
     "options": [
      "good - goodly",
      "slow - slowly",
      "kind - kindly",
      "early - early"
     ],
     "answer": 0,
     "explanation": "good의 부사는 well이에요."
    },
    {
     "id": "m1-g05-mc09",
     "type": "mc",
     "instruction": "'그는 항상 일찍 일어난다.'를 바르게 영작한 것을 고르세요.",
     "text": "",
     "options": [
      "He gets always up early.",
      "Always he gets up early.",
      "He always get up early.",
      "He always gets up early."
     ],
     "answer": 3,
     "explanation": "빈도부사는 일반동사 앞에 오고, He에 맞게 gets를 써요."
    },
    {
     "id": "m1-g05-mc10",
     "type": "mc",
     "instruction": "'그녀는 결코 늦지 않는다.'를 바르게 영작한 것을 고르세요.",
     "text": "",
     "options": [
      "She never late.",
      "Never she is late.",
      "She is late never.",
      "She is never late."
     ],
     "answer": 3,
     "explanation": "빈도부사 never는 be동사 뒤에 와요."
    },
    {
     "id": "m1-g05-mc11",
     "type": "mc",
     "instruction": "'나는 가끔 도서관에 간다.'를 바르게 영작한 것을 고르세요.",
     "text": "",
     "options": [
      "I go sometimes to the library.",
      "I sometimes go to the library.",
      "I sometimes goes to the library.",
      "Sometimes I goes to the library."
     ],
     "answer": 1,
     "explanation": "빈도부사는 일반동사 앞에 오고, 주어 I에는 go를 써요."
    },
    {
     "id": "m1-g05-mc12",
     "type": "mc",
     "instruction": "빈도부사의 위치가 바른 문장을 고르세요.",
     "text": "",
     "options": [
      "Tom is oftenly busy.",
      "Tom often is busy.",
      "Tom is often busy.",
      "Tom busy is often."
     ],
     "answer": 2,
     "explanation": "빈도부사는 be동사 뒤에 와요."
    },
    {
     "id": "m1-g05-mc13",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "There are ___ people in the park.",
     "options": [
      "many",
      "a",
      "a little",
      "much"
     ],
     "answer": 0,
     "explanation": "people은 셀 수 있는 복수 명사라서 many를 써요."
    },
    {
     "id": "m1-g05-mc14",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "I don't have ___ money.",
     "options": [
      "many",
      "much",
      "a few",
      "few"
     ],
     "answer": 1,
     "explanation": "money는 셀 수 없는 명사라서 much를 써요."
    },
    {
     "id": "m1-g05-mc15",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "She drinks ___ water every day.",
     "options": [
      "many",
      "a few",
      "few",
      "a lot of"
     ],
     "answer": 3,
     "explanation": "water는 셀 수 없어요. a lot of는 셀 수 있든 없든 쓸 수 있어요."
    },
    {
     "id": "m1-g05-mc16",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "I have ___ friends in this town. (몇 명의)",
     "options": [
      "much",
      "a few",
      "a lot",
      "a little"
     ],
     "answer": 1,
     "explanation": "셀 수 있는 friends 앞의 '몇 명의'는 a few예요."
    },
    {
     "id": "m1-g05-mc17",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "There is ___ milk in the glass. (약간의)",
     "options": [
      "a few",
      "a little",
      "few",
      "many"
     ],
     "answer": 1,
     "explanation": "셀 수 없는 milk 앞의 '약간의'는 a little이에요."
    },
    {
     "id": "m1-g05-mc18",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "I don't have ___ pets.",
     "options": [
      "some",
      "much",
      "any",
      "a"
     ],
     "answer": 2,
     "explanation": "부정문에서는 any를 써요."
    },
    {
     "id": "m1-g05-mc19",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "I want ___ cookies. (약간의)",
     "options": [
      "any",
      "much",
      "a",
      "some"
     ],
     "answer": 3,
     "explanation": "긍정문의 '약간의, 몇 개의'는 some이에요."
    },
    {
     "id": "m1-g05-mc20",
     "type": "mc",
     "instruction": "다음 중 어법상 틀린 문장을 고르세요.",
     "text": "",
     "options": [
      "He is very careful.",
      "He is a careful driver.",
      "He drives carefully.",
      "He is a carefully driver."
     ],
     "answer": 3,
     "explanation": "명사 driver를 꾸미려면 형용사 careful을 써야 해요."
    },
    {
     "id": "m1-g05-mc21",
     "type": "mc",
     "instruction": "다음 중 어법상 틀린 문장을 고르세요.",
     "text": "",
     "options": [
      "She speaks kindly.",
      "She is very kind.",
      "He is a kind boy.",
      "She is very kindly."
     ],
     "answer": 3,
     "explanation": "be동사 뒤에서 주어를 설명할 때는 형용사 kind를 써요."
    },
    {
     "id": "m1-g05-mc22",
     "type": "mc",
     "instruction": "다음 중 fast가 부사로 쓰인 문장을 고르세요.",
     "text": "",
     "options": [
      "He runs fast.",
      "This is a fast car.",
      "He is a fast runner.",
      "Cheetahs are fast."
     ],
     "answer": 0,
     "explanation": "runs(동사)를 꾸미는 fast는 부사예요. 나머지는 형용사예요."
    },
    {
     "id": "m1-g05-mc23",
     "type": "mc",
     "instruction": "다음 중 early가 형용사로 쓰인 문장을 고르세요.",
     "text": "",
     "options": [
      "I get up early.",
      "She came early.",
      "They left early.",
      "I take an early train."
     ],
     "answer": 3,
     "explanation": "명사 train을 꾸미는 early는 형용사예요. 나머지는 동사를 꾸미는 부사예요."
    },
    {
     "id": "m1-g05-mc24",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "This is an ___ question. (쉬운)",
     "options": [
      "easy",
      "easiness",
      "easily",
      "ease"
     ],
     "answer": 0,
     "explanation": "명사 question을 꾸미므로 형용사 easy예요."
    },
    {
     "id": "m1-g05-mc25",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "The test was very ___. (어려운)",
     "options": [
      "difficulty",
      "difficults",
      "difficult",
      "difficultly"
     ],
     "answer": 2,
     "explanation": "be동사 뒤에서 주어를 설명하므로 형용사 difficult예요."
    },
    {
     "id": "m1-g05-mc26",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "How ___ apples do you want?",
     "options": [
      "a lot of",
      "much",
      "many",
      "little"
     ],
     "answer": 2,
     "explanation": "셀 수 있는 apples의 개수를 물을 때는 How many예요."
    },
    {
     "id": "m1-g05-mc27",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "How ___ sugar do you need?",
     "options": [
      "many",
      "few",
      "much",
      "a few"
     ],
     "answer": 2,
     "explanation": "셀 수 없는 sugar의 양을 물을 때는 How much예요."
    },
    {
     "id": "m1-g05-mc28",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "She ___ goes to bed late. (결코 ~않다)",
     "options": [
      "usually",
      "often",
      "always",
      "never"
     ],
     "answer": 3,
     "explanation": "'결코 ~않다'는 never예요."
    },
    {
     "id": "m1-g05-mc29",
     "type": "mc",
     "instruction": "'그 영화는 정말 재미있다.'를 바르게 영작한 것을 고르세요.",
     "text": "",
     "options": [
      "The movie is really interestingly.",
      "The movie is interesting really much.",
      "The movie is really interesting.",
      "The movie is real interesting."
     ],
     "answer": 2,
     "explanation": "형용사 interesting을 꾸미는 말은 부사 really예요."
    },
    {
     "id": "m1-g05-mc30",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "I have ___ homework today.",
     "options": [
      "few",
      "a lot of",
      "a few",
      "many"
     ],
     "answer": 1,
     "explanation": "homework는 셀 수 없는 명사라서 many, a few, few는 쓸 수 없어요."
    },
    {
     "id": "m1-g05-sa01",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "She drives ___. (careful)",
     "answers": [
      "carefully"
     ],
     "explanation": "동사를 꾸미므로 부사 carefully예요."
    },
    {
     "id": "m1-g05-sa02",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "The children played ___. (happy)",
     "answers": [
      "happily"
     ],
     "explanation": "자음+y라서 y를 i로 바꾸고 ly를 붙여요."
    },
    {
     "id": "m1-g05-sa03",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "My dad speaks English ___. (good)",
     "answers": [
      "well"
     ],
     "explanation": "good의 부사는 well이에요."
    },
    {
     "id": "m1-g05-sa04",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "He studies ___. (hard: 열심히)",
     "answers": [
      "hard"
     ],
     "explanation": "'열심히'는 hard예요. hardly는 뜻이 달라요."
    },
    {
     "id": "m1-g05-sa05",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "This box is very ___. (heavy)",
     "answers": [
      "heavy"
     ],
     "explanation": "be동사 뒤에서 주어를 설명하므로 형용사 그대로 써요."
    },
    {
     "id": "m1-g05-sa06",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "Please listen ___. (quiet)",
     "answers": [
      "quietly"
     ],
     "explanation": "동사 listen을 꾸미므로 부사 quietly예요."
    },
    {
     "id": "m1-g05-sa07",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "There isn't ___ juice in the bottle. (many / much 중 하나)",
     "answers": [
      "much"
     ],
     "explanation": "juice는 셀 수 없는 명사라서 much예요."
    },
    {
     "id": "m1-g05-sa08",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "I have ___ books. (many / much 중 하나)",
     "answers": [
      "many"
     ],
     "explanation": "books는 셀 수 있는 복수 명사라서 many예요."
    },
    {
     "id": "m1-g05-sa09",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "Do you have ___ brothers? (some / any 중 하나)",
     "answers": [
      "any"
     ],
     "explanation": "의문문에서는 any를 써요."
    },
    {
     "id": "m1-g05-sa10",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "I ___ late for school. (sometimes, be를 알맞은 순서와 형태로)",
     "answers": [
      "am sometimes"
     ],
     "explanation": "빈도부사는 be동사 뒤에 와요: I am sometimes late."
    },
    {
     "id": "m1-g05-wr01",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "그는 아주 빨리 달린다.",
     "hint": "run, very fast",
     "modelAnswers": [
      "He runs very fast."
     ],
     "explanation": "fast는 부사로도 쓰고, He에 맞게 runs예요."
    },
    {
     "id": "m1-g05-wr02",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "그녀는 항상 친절하다.",
     "hint": "always, kind",
     "modelAnswers": [
      "She is always kind."
     ],
     "explanation": "빈도부사 always는 be동사 뒤에 와요."
    },
    {
     "id": "m1-g05-wr03",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "나는 보통 7시에 일어난다.",
     "hint": "usually, get up, at seven",
     "modelAnswers": [
      "I usually get up at seven.",
      "I usually get up at 7.",
      "I usually get up at seven o'clock.",
      "I usually get up at 7 o'clock."
     ],
     "explanation": "빈도부사 usually는 일반동사 앞에 와요."
    },
    {
     "id": "m1-g05-wr04",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "우리는 가끔 함께 영화를 본다.",
     "hint": "sometimes, watch movies, together",
     "modelAnswers": [
      "We sometimes watch movies together."
     ],
     "explanation": "빈도부사 sometimes는 일반동사 앞에 와요."
    },
    {
     "id": "m1-g05-wr05",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "그는 결코 아침을 거르지 않는다.",
     "hint": "never, skip breakfast",
     "modelAnswers": [
      "He never skips breakfast."
     ],
     "explanation": "never는 일반동사 앞에 오고, never 자체가 부정이라 doesn't를 쓰지 않아요."
    },
    {
     "id": "m1-g05-wr06",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "그녀는 노래를 잘한다.",
     "hint": "sing, well",
     "modelAnswers": [
      "She sings well."
     ],
     "explanation": "동사 sing을 꾸미는 부사 well을 써요."
    },
    {
     "id": "m1-g05-wr07",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "나는 친구가 많다.",
     "hint": "have, many",
     "modelAnswers": [
      "I have many friends.",
      "I have a lot of friends."
     ],
     "explanation": "셀 수 있는 friends 앞에는 many를 써요."
    },
    {
     "id": "m1-g05-wr08",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "병에 물이 조금 있다.",
     "hint": "There, a little water, in the bottle",
     "modelAnswers": [
      "There is a little water in the bottle."
     ],
     "explanation": "셀 수 없는 water는 a little과 There is를 써요."
    },
    {
     "id": "m1-g05-wr09",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "그것은 쉬운 문제이다.",
     "hint": "It, an easy question",
     "modelAnswers": [
      "It is an easy question.",
      "It's an easy question."
     ],
     "explanation": "명사를 꾸미는 형용사 easy를 써요."
    },
    {
     "id": "m1-g05-wr10",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "그는 그 문제를 쉽게 푼다.",
     "hint": "solve, the problem, easily",
     "modelAnswers": [
      "He solves the problem easily.",
      "He easily solves the problem."
     ],
     "explanation": "동사를 꾸미는 부사 easily를 써요."
    }
   ]
  },
  "m1-g06": {
   "id": "m1-g06",
   "grade": "중1",
   "order": 6,
   "title": "현재진행형",
   "topics": [
    "be동사 + -ing",
    "-ing형 만드는 법",
    "현재진행형 부정문·의문문",
    "진행형으로 쓰지 않는 동사"
   ],
   "concept": {
    "summary": "지금 하고 있는 일은 'be동사(am/are/is) + 동사-ing'로 나타내요. '~하고 있다'라는 뜻이에요.",
    "points": [
     "대부분 +ing: read → reading, play → playing",
     "-e로 끝나면 e를 빼고 +ing: make → making, come → coming",
     "-ie로 끝나면 ie를 y로 바꾸고 +ing: lie → lying, die → dying",
     "단모음 + 단자음으로 끝나면 자음을 한 번 더 쓰고 +ing: run → running, swim → swimming, sit → sitting",
     "부정문: be동사 + not + -ing (He isn't sleeping.)",
     "의문문: Be동사 + 주어 + -ing ~? (Are you listening?)",
     "Look!, Listen!, now가 있으면 진행형을 떠올려요",
     "소유·감정·생각을 나타내는 have(가지다), like, love, want, know는 진행형으로 쓰지 않아요 (have가 '먹다'일 때는 가능)"
    ],
    "examples": [
     {
      "en": "She is cooking dinner now.",
      "ko": "그녀는 지금 저녁을 요리하고 있다."
     },
     {
      "en": "They are swimming in the pool.",
      "ko": "그들은 수영장에서 수영하고 있다."
     },
     {
      "en": "He isn't watching TV.",
      "ko": "그는 TV를 보고 있지 않다."
     },
     {
      "en": "Is it raining outside?",
      "ko": "밖에 비가 오고 있니?"
     }
    ]
   },
   "questions": [
    {
     "id": "m1-g06-mc01",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "I ___ a book now.",
     "options": [
      "reading",
      "is reading",
      "am reading",
      "am read"
     ],
     "answer": 2,
     "explanation": "현재진행형은 be동사 + -ing예요. 주어 I에는 am을 써요."
    },
    {
     "id": "m1-g06-mc02",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "She ___ dinner now.",
     "options": [
      "is cook",
      "are cooking",
      "cooking",
      "is cooking"
     ],
     "answer": 3,
     "explanation": "She에는 is, 그 뒤에 cooking을 써요."
    },
    {
     "id": "m1-g06-mc03",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "They ___ in the pool.",
     "options": [
      "are swimming",
      "are swiming",
      "is swimming",
      "swimming"
     ],
     "answer": 0,
     "explanation": "swim은 단모음+단자음이라 m을 한 번 더 써서 swimming이에요."
    },
    {
     "id": "m1-g06-mc04",
     "type": "mc",
     "instruction": "다음 중 동사원형과 -ing형이 바르게 짝지어지지 않은 것을 고르세요.",
     "text": "",
     "options": [
      "make - making",
      "come - comeing",
      "lie - lying",
      "run - running"
     ],
     "answer": 1,
     "explanation": "-e로 끝나는 come은 e를 빼고 coming이 돼요."
    },
    {
     "id": "m1-g06-mc05",
     "type": "mc",
     "instruction": "다음 중 동사원형과 -ing형이 바르게 짝지어지지 않은 것을 고르세요.",
     "text": "",
     "options": [
      "study - studying",
      "sit - siting",
      "stop - stopping",
      "die - dying"
     ],
     "answer": 1,
     "explanation": "sit은 t를 한 번 더 써서 sitting이에요."
    },
    {
     "id": "m1-g06-mc06",
     "type": "mc",
     "instruction": "다음 중 동사원형과 -ing형이 바르게 짝지어지지 않은 것을 고르세요.",
     "text": "",
     "options": [
      "cut - cutting",
      "write - writing",
      "lie - lieing",
      "play - playing"
     ],
     "answer": 2,
     "explanation": "-ie로 끝나는 lie는 ie를 y로 바꿔 lying이에요."
    },
    {
     "id": "m1-g06-mc07",
     "type": "mc",
     "instruction": "다음 중 동사원형과 -ing형이 바르게 짝지어지지 않은 것을 고르세요.",
     "text": "",
     "options": [
      "eat - eating",
      "run - runing",
      "get - getting",
      "have - having"
     ],
     "answer": 1,
     "explanation": "run은 n을 한 번 더 써서 running이에요."
    },
    {
     "id": "m1-g06-mc08",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "Look! The dog ___.",
     "options": [
      "runs",
      "running",
      "is running",
      "run"
     ],
     "answer": 2,
     "explanation": "Look!은 지금 일어나는 일을 보라는 말이라 현재진행형을 써요."
    },
    {
     "id": "m1-g06-mc09",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "Listen! Someone ___ the piano.",
     "options": [
      "is playing",
      "plays",
      "playing",
      "play"
     ],
     "answer": 0,
     "explanation": "Listen!이 있으니 지금 일어나는 일, 현재진행형이에요. someone은 단수라 is예요."
    },
    {
     "id": "m1-g06-mc10",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "Be quiet. The baby ___.",
     "options": [
      "is sleeping",
      "are sleeping",
      "sleeps",
      "sleep"
     ],
     "answer": 0,
     "explanation": "지금 자고 있으니 조용히 하라는 뜻이라 현재진행형이에요."
    },
    {
     "id": "m1-g06-mc11",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "He ___ TV now. (그는 지금 TV를 보고 있지 않다.)",
     "options": [
      "isn't watching",
      "not watching",
      "doesn't watching",
      "isn't watch"
     ],
     "answer": 0,
     "explanation": "진행형의 부정은 be동사 + not + -ing예요."
    },
    {
     "id": "m1-g06-mc12",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "We ___ now. (우리는 지금 공부하고 있지 않다.)",
     "options": [
      "don't studying",
      "aren't studying",
      "isn't studying",
      "aren't study"
     ],
     "answer": 1,
     "explanation": "We에는 are not, 그 뒤에 studying이에요."
    },
    {
     "id": "m1-g06-mc13",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "___ you listening to me?",
     "options": [
      "Is",
      "Do",
      "Are",
      "Does"
     ],
     "answer": 2,
     "explanation": "진행형 의문문은 be동사로 시작해요. 주어 you에는 Are예요."
    },
    {
     "id": "m1-g06-mc14",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "___ Minji taking a shower?",
     "options": [
      "Does",
      "Is",
      "Do",
      "Are"
     ],
     "answer": 1,
     "explanation": "Minji는 3인칭 단수라서 Is로 시작해요."
    },
    {
     "id": "m1-g06-mc15",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "A: Are they playing soccer?\nB: Yes, ___.",
     "options": [
      "they playing",
      "they're",
      "they are",
      "they do"
     ],
     "answer": 2,
     "explanation": "Are로 물으면 are로 대답하고, Yes 대답에서는 줄임말을 쓰지 않아요."
    },
    {
     "id": "m1-g06-mc16",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "A: Is your mom working now?\nB: No, ___.",
     "options": [
      "she not",
      "she isn't",
      "she doesn't",
      "she aren't"
     ],
     "answer": 1,
     "explanation": "Is로 물었으니 No, she isn't.로 대답해요."
    },
    {
     "id": "m1-g06-mc17",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "A: What are you doing?\nB: I ___ my room.",
     "options": [
      "is cleaning",
      "clean",
      "am cleaning",
      "cleaning"
     ],
     "answer": 2,
     "explanation": "지금 하고 있는 일을 물었으니 현재진행형으로 대답해요."
    },
    {
     "id": "m1-g06-mc18",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "A: What is he doing?\nB: ___",
     "options": [
      "He is washing the dishes.",
      "He washing the dishes.",
      "He is wash the dishes.",
      "He washes the dishes."
     ],
     "answer": 0,
     "explanation": "What is he doing?에는 He is + -ing로 대답해요."
    },
    {
     "id": "m1-g06-mc19",
     "type": "mc",
     "instruction": "다음 중 어법상 틀린 문장을 고르세요.",
     "text": "",
     "options": [
      "I am eating lunch.",
      "They are dancing.",
      "I am knowing his name.",
      "She is drinking juice."
     ],
     "answer": 2,
     "explanation": "know(알다)는 진행형으로 쓰지 않아요. I know his name.이 맞아요."
    },
    {
     "id": "m1-g06-mc20",
     "type": "mc",
     "instruction": "다음 중 어법상 틀린 문장을 고르세요.",
     "text": "",
     "options": [
      "She is having a red bag.",
      "She is having lunch.",
      "We are making a cake.",
      "He is taking a walk."
     ],
     "answer": 0,
     "explanation": "have가 '가지고 있다'일 때는 진행형으로 쓰지 않아요. '먹다'일 때는 가능해요."
    },
    {
     "id": "m1-g06-mc21",
     "type": "mc",
     "instruction": "다음 중 어법상 올바른 문장을 고르세요.",
     "text": "",
     "options": [
      "The kids are flying kites.",
      "The kids is flying kites.",
      "The kids flying kites.",
      "The kids are fly kites."
     ],
     "answer": 0,
     "explanation": "복수 주어 + are + -ing가 맞아요."
    },
    {
     "id": "m1-g06-mc22",
     "type": "mc",
     "instruction": "다음 문장을 현재진행형으로 바르게 바꾼 것을 고르세요.\nHe writes a letter.",
     "text": "",
     "options": [
      "He writing a letter.",
      "He are writing a letter.",
      "He is writing a letter.",
      "He is writeing a letter."
     ],
     "answer": 2,
     "explanation": "write는 e를 빼고 writing이에요."
    },
    {
     "id": "m1-g06-mc23",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "Mom and Dad ___ coffee now.",
     "options": [
      "drinks",
      "are drinking",
      "is drinking",
      "drinking"
     ],
     "answer": 1,
     "explanation": "Mom and Dad는 복수라서 are drinking이에요."
    },
    {
     "id": "m1-g06-mc24",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "I ___ a pen. (나는 펜을 가지고 있다.)",
     "options": [
      "have",
      "having",
      "am having",
      "has"
     ],
     "answer": 0,
     "explanation": "소유의 have는 진행형으로 쓰지 않아요."
    },
    {
     "id": "m1-g06-mc25",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "She ___ ice cream very much.",
     "options": [
      "liking",
      "like",
      "likes",
      "is liking"
     ],
     "answer": 2,
     "explanation": "like는 진행형으로 쓰지 않고, She에 맞게 likes예요."
    },
    {
     "id": "m1-g06-mc26",
     "type": "mc",
     "instruction": "다음 문장을 의문문으로 바르게 바꾼 것을 고르세요.\nTom is riding a bike.",
     "text": "",
     "options": [
      "Does Tom riding a bike?",
      "Tom is riding a bike?",
      "Is Tom ride a bike?",
      "Is Tom riding a bike?"
     ],
     "answer": 3,
     "explanation": "be동사 Is를 주어 앞으로 옮기고 riding은 그대로 둬요."
    },
    {
     "id": "m1-g06-mc27",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "What ___ you looking at?",
     "options": [
      "do",
      "does",
      "are",
      "is"
     ],
     "answer": 2,
     "explanation": "looking이 있으니 진행형이고, you에는 are예요."
    },
    {
     "id": "m1-g06-mc28",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "Who ___ singing on the stage?",
     "options": [
      "do",
      "are",
      "is",
      "does"
     ],
     "answer": 2,
     "explanation": "의문사 who가 주어일 때는 단수로 취급해서 is를 써요."
    },
    {
     "id": "m1-g06-mc29",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "The birds ___ in the sky.",
     "options": [
      "flies",
      "are flying",
      "flying",
      "is flying"
     ],
     "answer": 1,
     "explanation": "The birds는 복수라서 are flying이에요."
    },
    {
     "id": "m1-g06-mc30",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "It ___ outside now. Take an umbrella.",
     "options": [
      "rain",
      "raining",
      "rains",
      "is raining"
     ],
     "answer": 3,
     "explanation": "now가 있고 지금 비가 오고 있으니 현재진행형이에요."
    },
    {
     "id": "m1-g06-sa01",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "She is ___ a sandwich. (make)",
     "answers": [
      "making"
     ],
     "explanation": "e로 끝나서 e를 빼고 ing를 붙여요."
    },
    {
     "id": "m1-g06-sa02",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "The boys are ___ in the river. (swim)",
     "answers": [
      "swimming"
     ],
     "explanation": "단모음+단자음이라 m을 한 번 더 써요."
    },
    {
     "id": "m1-g06-sa03",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "My cat is ___ on the sofa. (lie)",
     "answers": [
      "lying"
     ],
     "explanation": "ie를 y로 바꾸고 ing를 붙여요."
    },
    {
     "id": "m1-g06-sa04",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "Look! The bus is ___. (come)",
     "answers": [
      "coming"
     ],
     "explanation": "e를 빼고 ing를 붙여요."
    },
    {
     "id": "m1-g06-sa05",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "I ___ dinner now. (eat, 현재진행형으로)",
     "answers": [
      "am eating"
     ],
     "explanation": "I + am + eating이에요."
    },
    {
     "id": "m1-g06-sa06",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "They ___ games now. (not, play, 현재진행형으로)",
     "answers": [
      "aren't playing",
      "are not playing"
     ],
     "explanation": "They + are not + playing이에요."
    },
    {
     "id": "m1-g06-sa07",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "___ he sleeping now? (be동사)",
     "answers": [
      "Is"
     ],
     "explanation": "진행형 의문문은 be동사로 시작하고, he에는 Is예요."
    },
    {
     "id": "m1-g06-sa08",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "We are ___ on the bench. (sit)",
     "answers": [
      "sitting"
     ],
     "explanation": "sit은 t를 한 번 더 써요."
    },
    {
     "id": "m1-g06-sa09",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "A: Are you doing your homework?\nB: No, ___.",
     "answers": [
      "I'm not",
      "I am not"
     ],
     "explanation": "Are you ~?에 대한 부정 대답은 No, I'm not.이에요."
    },
    {
     "id": "m1-g06-sa10",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "Dad is ___ the cake. (cut)",
     "answers": [
      "cutting"
     ],
     "explanation": "cut은 t를 한 번 더 써요."
    },
    {
     "id": "m1-g06-wr01",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "나는 지금 음악을 듣고 있다.",
     "hint": "listen to music, now",
     "modelAnswers": [
      "I am listening to music now.",
      "I'm listening to music now."
     ],
     "explanation": "am + listening 형태로 써야 해요."
    },
    {
     "id": "m1-g06-wr02",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "그녀는 편지를 쓰고 있다.",
     "hint": "write, a letter",
     "modelAnswers": [
      "She is writing a letter.",
      "She's writing a letter."
     ],
     "explanation": "write는 e를 빼고 writing이에요."
    },
    {
     "id": "m1-g06-wr03",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "아이들이 공원에서 뛰고 있다.",
     "hint": "The children, run, in the park",
     "modelAnswers": [
      "The children are running in the park."
     ],
     "explanation": "복수 주어라서 are, run은 running이에요."
    },
    {
     "id": "m1-g06-wr04",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "그는 지금 자고 있지 않다.",
     "hint": "sleep, now",
     "modelAnswers": [
      "He is not sleeping now.",
      "He isn't sleeping now.",
      "He's not sleeping now."
     ],
     "explanation": "진행형 부정은 is not + -ing예요."
    },
    {
     "id": "m1-g06-wr05",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "너는 무엇을 하고 있니?",
     "hint": "What, do",
     "modelAnswers": [
      "What are you doing?"
     ],
     "explanation": "의문사 + be동사 + 주어 + -ing 순서예요."
    },
    {
     "id": "m1-g06-wr06",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "비가 오고 있니?",
     "hint": "it, rain",
     "modelAnswers": [
      "Is it raining?"
     ],
     "explanation": "날씨는 it을 주어로 쓰고, Is로 시작해요."
    },
    {
     "id": "m1-g06-wr07",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "우리는 저녁을 먹고 있다.",
     "hint": "have, dinner",
     "modelAnswers": [
      "We are having dinner.",
      "We're having dinner."
     ],
     "explanation": "have가 '먹다'일 때는 진행형으로 쓸 수 있어요."
    },
    {
     "id": "m1-g06-wr08",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "그들은 수영하고 있니?",
     "hint": "they, swim",
     "modelAnswers": [
      "Are they swimming?"
     ],
     "explanation": "Are로 시작하고 swim은 swimming이에요."
    },
    {
     "id": "m1-g06-wr09",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "엄마는 부엌에서 요리하고 계신다.",
     "hint": "Mom, cook, in the kitchen",
     "modelAnswers": [
      "Mom is cooking in the kitchen.",
      "My mom is cooking in the kitchen."
     ],
     "explanation": "Mom은 단수라 is cooking이에요."
    },
    {
     "id": "m1-g06-wr10",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "내 남동생은 TV를 보고 있지 않다.",
     "hint": "My brother, watch TV",
     "modelAnswers": [
      "My brother is not watching TV.",
      "My brother isn't watching TV.",
      "My little brother isn't watching TV.",
      "My younger brother isn't watching TV."
     ],
     "explanation": "is not + watching 형태예요."
    }
   ]
  },
  "m1-g07": {
   "id": "m1-g07",
   "grade": "중1",
   "order": 7,
   "title": "과거시제",
   "topics": [
    "be동사 과거 was/were",
    "일반동사 과거형(규칙·불규칙)",
    "과거 부정문 didn't",
    "과거 의문문 Did"
   ],
   "concept": {
    "summary": "이미 지난 일은 과거형으로 써요. yesterday, last ~, ~ ago 같은 말이 함께 자주 나와요.",
    "points": [
     "be동사 과거: am, is → was / are → were",
     "be동사 과거 부정·의문: wasn't, weren't / Was he ~? Were you ~?",
     "규칙 동사: +ed (play → played), -e로 끝나면 +d (live → lived)",
     "자음+y → -ied (study → studied), 단모음+단자음 → 자음 한 번 더 +ed (stop → stopped)",
     "불규칙 동사: go → went, come → came, eat → ate, see → saw, have → had, make → made, buy → bought, write → wrote, meet → met",
     "모양이 같은 동사: read → read [레드], cut → cut, put → put",
     "일반동사 과거 부정: didn't + 동사원형 (I didn't go.)",
     "일반동사 과거 의문: Did + 주어 + 동사원형 ~? (Did you see it?)"
    ],
    "examples": [
     {
      "en": "I was sick yesterday.",
      "ko": "나는 어제 아팠다."
     },
     {
      "en": "We went to the beach last summer.",
      "ko": "우리는 지난여름에 해변에 갔다."
     },
     {
      "en": "She didn't eat breakfast.",
      "ko": "그녀는 아침을 먹지 않았다."
     },
     {
      "en": "Did you call me?",
      "ko": "너 나한테 전화했니?"
     }
    ]
   },
   "questions": [
    {
     "id": "m1-g07-mc01",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "I ___ at home yesterday.",
     "options": [
      "were",
      "is",
      "was",
      "am"
     ],
     "answer": 2,
     "explanation": "yesterday가 있으니 과거이고, I의 be동사 과거형은 was예요."
    },
    {
     "id": "m1-g07-mc02",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "They ___ in Busan last week.",
     "options": [
      "was",
      "are",
      "were",
      "is"
     ],
     "answer": 2,
     "explanation": "They의 be동사 과거형은 were예요."
    },
    {
     "id": "m1-g07-mc03",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "We ___ late for school yesterday. (우리는 늦지 않았다.)",
     "options": [
      "didn't",
      "weren't",
      "wasn't",
      "aren't"
     ],
     "answer": 1,
     "explanation": "We의 be동사 과거 부정은 were not = weren't예요."
    },
    {
     "id": "m1-g07-mc04",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "___ you busy last night?",
     "options": [
      "Did",
      "Are",
      "Was",
      "Were"
     ],
     "answer": 3,
     "explanation": "busy는 형용사라 be동사가 필요해요. you의 과거형은 Were예요."
    },
    {
     "id": "m1-g07-mc05",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "A: Was the movie fun?\nB: Yes, ___.",
     "options": [
      "it were",
      "it is",
      "it was",
      "it did"
     ],
     "answer": 2,
     "explanation": "Was로 물으면 Yes, it was.로 대답해요."
    },
    {
     "id": "m1-g07-mc06",
     "type": "mc",
     "instruction": "다음 중 동사원형과 과거형이 바르게 짝지어지지 않은 것을 고르세요.",
     "text": "",
     "options": [
      "live - lived",
      "stop - stopped",
      "study - studyed",
      "play - played"
     ],
     "answer": 2,
     "explanation": "study는 자음+y라서 studied가 맞아요."
    },
    {
     "id": "m1-g07-mc07",
     "type": "mc",
     "instruction": "다음 중 동사원형과 과거형이 바르게 짝지어지지 않은 것을 고르세요.",
     "text": "",
     "options": [
      "come - came",
      "see - saw",
      "go - goed",
      "eat - ate"
     ],
     "answer": 2,
     "explanation": "go의 과거형은 went예요."
    },
    {
     "id": "m1-g07-mc08",
     "type": "mc",
     "instruction": "다음 중 동사원형과 과거형이 바르게 짝지어지지 않은 것을 고르세요.",
     "text": "",
     "options": [
      "make - made",
      "write - wrote",
      "take - took",
      "buy - buyed"
     ],
     "answer": 3,
     "explanation": "buy의 과거형은 bought예요."
    },
    {
     "id": "m1-g07-mc09",
     "type": "mc",
     "instruction": "다음 중 동사원형과 과거형이 바르게 짝지어지지 않은 것을 고르세요.",
     "text": "",
     "options": [
      "use - used",
      "drop - droped",
      "plan - planned",
      "cry - cried"
     ],
     "answer": 1,
     "explanation": "drop은 단모음+단자음이라 p를 한 번 더 써서 dropped예요."
    },
    {
     "id": "m1-g07-mc10",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "He ___ to the library yesterday.",
     "options": [
      "go",
      "goes",
      "went",
      "goed"
     ],
     "answer": 2,
     "explanation": "yesterday가 있으니 과거형 went예요."
    },
    {
     "id": "m1-g07-mc11",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "I ___ pizza for lunch two hours ago.",
     "options": [
      "eat",
      "eated",
      "eats",
      "ate"
     ],
     "answer": 3,
     "explanation": "two hours ago가 있으니 과거형 ate예요."
    },
    {
     "id": "m1-g07-mc12",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "She ___ a new bag last Saturday.",
     "options": [
      "buys",
      "bought",
      "buyed",
      "buy"
     ],
     "answer": 1,
     "explanation": "last Saturday가 있으니 과거형 bought예요."
    },
    {
     "id": "m1-g07-mc13",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "We ___ our grandparents last month.",
     "options": [
      "visited",
      "visitted",
      "visits",
      "visit"
     ],
     "answer": 0,
     "explanation": "visit은 규칙 동사라 visited예요."
    },
    {
     "id": "m1-g07-mc14",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "He ___ the game yesterday. (그는 그 경기를 보지 않았다.)",
     "options": [
      "didn't watched",
      "wasn't watch",
      "didn't watch",
      "doesn't watch"
     ],
     "answer": 2,
     "explanation": "과거 부정은 didn't + 동사원형이에요."
    },
    {
     "id": "m1-g07-mc15",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "Mina didn't ___ her homework.",
     "options": [
      "doing",
      "does",
      "did",
      "do"
     ],
     "answer": 3,
     "explanation": "didn't 뒤에는 동사원형이 와요."
    },
    {
     "id": "m1-g07-mc16",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "___ you see the news last night?",
     "options": [
      "Were",
      "Do",
      "Was",
      "Did"
     ],
     "answer": 3,
     "explanation": "see는 일반동사이고 과거라서 Did로 물어요."
    },
    {
     "id": "m1-g07-mc17",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "Did he ___ a letter to her?",
     "options": [
      "write",
      "writing",
      "wrote",
      "writes"
     ],
     "answer": 0,
     "explanation": "Did 의문문에서는 동사원형을 써요."
    },
    {
     "id": "m1-g07-mc18",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "A: Did you have fun?\nB: Yes, ___.",
     "options": [
      "I do",
      "I was",
      "I did",
      "I had"
     ],
     "answer": 2,
     "explanation": "Did로 물으면 Yes, I did.로 대답해요."
    },
    {
     "id": "m1-g07-mc19",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "A: Did they go camping?\nB: No, ___.",
     "options": [
      "they didn't",
      "they don't",
      "they wasn't",
      "they weren't"
     ],
     "answer": 0,
     "explanation": "Did로 물으면 No, they didn't.로 대답해요."
    },
    {
     "id": "m1-g07-mc20",
     "type": "mc",
     "instruction": "다음 중 어법상 틀린 문장을 고르세요.",
     "text": "",
     "options": [
      "We had a party last week.",
      "I meet him yesterday.",
      "She came home late last night.",
      "I met him yesterday."
     ],
     "answer": 1,
     "explanation": "yesterday가 있으니 과거형 met을 써야 해요."
    },
    {
     "id": "m1-g07-mc21",
     "type": "mc",
     "instruction": "다음 중 어법상 틀린 문장을 고르세요.",
     "text": "",
     "options": [
      "She went to school.",
      "Did she go to school?",
      "Did she went to school?",
      "She didn't go to school."
     ],
     "answer": 2,
     "explanation": "Did 의문문에서는 동사원형 go를 써야 해요."
    },
    {
     "id": "m1-g07-mc22",
     "type": "mc",
     "instruction": "다음 중 어법상 올바른 문장을 고르세요.",
     "text": "",
     "options": [
      "He did read not the book last night.",
      "He reads the book last night.",
      "He read the book last night.",
      "He readed the book last night."
     ],
     "answer": 2,
     "explanation": "read의 과거형은 모양이 같은 read예요(발음은 [레드])."
    },
    {
     "id": "m1-g07-mc23",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "A: Where were you yesterday?\nB: I ___ at the park.",
     "options": [
      "did",
      "was",
      "were",
      "am"
     ],
     "answer": 1,
     "explanation": "I의 be동사 과거형은 was예요."
    },
    {
     "id": "m1-g07-mc24",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "Last summer, my family ___ to Jeju Island.",
     "options": [
      "traveling",
      "travel",
      "traveled",
      "travels"
     ],
     "answer": 2,
     "explanation": "Last summer가 있으니 과거형 traveled예요."
    },
    {
     "id": "m1-g07-mc25",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "I ___ my keys this morning. (잃어버렸다)",
     "options": [
      "losed",
      "lost",
      "lose",
      "loses"
     ],
     "answer": 1,
     "explanation": "lose의 과거형은 lost예요."
    },
    {
     "id": "m1-g07-mc26",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "She ___ very tired after work yesterday.",
     "options": [
      "did",
      "is",
      "were",
      "was"
     ],
     "answer": 3,
     "explanation": "She의 be동사 과거형은 was예요."
    },
    {
     "id": "m1-g07-mc27",
     "type": "mc",
     "instruction": "다음 문장을 과거형으로 바르게 바꾼 것을 고르세요.\nThey play tennis.",
     "text": "",
     "options": [
      "They plaied tennis.",
      "They did played tennis.",
      "They played tennis.",
      "They plays tennis."
     ],
     "answer": 2,
     "explanation": "play는 모음+y라서 ed만 붙여요."
    },
    {
     "id": "m1-g07-mc28",
     "type": "mc",
     "instruction": "다음 문장을 의문문으로 바르게 바꾼 것을 고르세요.\nHe cleaned his room.",
     "text": "",
     "options": [
      "Was he clean his room?",
      "Did he clean his room?",
      "Does he cleaned his room?",
      "Did he cleaned his room?"
     ],
     "answer": 1,
     "explanation": "Did + 주어 + 동사원형 순서이고 cleaned는 clean으로 돌아가요."
    },
    {
     "id": "m1-g07-mc29",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "My brother ___ his leg last week.",
     "options": [
      "cuting",
      "cut",
      "cutted",
      "cuts"
     ],
     "answer": 1,
     "explanation": "cut은 과거형도 cut이에요."
    },
    {
     "id": "m1-g07-mc30",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "Two days ___, I met my old friend.",
     "options": [
      "last",
      "ago",
      "yesterday",
      "next"
     ],
     "answer": 1,
     "explanation": "'~ 전에'는 시간 + ago예요."
    },
    {
     "id": "m1-g07-sa01",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "I ___ sick yesterday. (be)",
     "answers": [
      "was"
     ],
     "explanation": "I의 be동사 과거형은 was예요."
    },
    {
     "id": "m1-g07-sa02",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "We ___ to the zoo last Sunday. (go)",
     "answers": [
      "went"
     ],
     "explanation": "go의 과거형은 went예요."
    },
    {
     "id": "m1-g07-sa03",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "She ___ hard last night. (study)",
     "answers": [
      "studied"
     ],
     "explanation": "자음+y라서 y를 i로 바꾸고 ed를 붙여요."
    },
    {
     "id": "m1-g07-sa04",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "He ___ the car at the corner yesterday. (stop)",
     "answers": [
      "stopped"
     ],
     "explanation": "단모음+단자음이라 p를 한 번 더 써요."
    },
    {
     "id": "m1-g07-sa05",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "I ___ a rainbow yesterday. (see)",
     "answers": [
      "saw"
     ],
     "explanation": "see의 과거형은 saw예요."
    },
    {
     "id": "m1-g07-sa06",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "They ___ to the party last night. (not, come)",
     "answers": [
      "didn't come",
      "did not come"
     ],
     "explanation": "과거 부정은 didn't + 동사원형이에요."
    },
    {
     "id": "m1-g07-sa07",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "___ you call me last night? (조동사)",
     "answers": [
      "Did"
     ],
     "explanation": "과거 일반동사 의문문은 Did로 시작해요."
    },
    {
     "id": "m1-g07-sa08",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "The boys ___ at the gym an hour ago. (be)",
     "answers": [
      "were"
     ],
     "explanation": "복수 주어의 be동사 과거형은 were예요."
    },
    {
     "id": "m1-g07-sa09",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "My mom ___ cookies yesterday. (make)",
     "answers": [
      "made"
     ],
     "explanation": "make의 과거형은 made예요."
    },
    {
     "id": "m1-g07-sa10",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "A: Did she win the race?\nB: No, she ___.",
     "answers": [
      "didn't",
      "did not"
     ],
     "explanation": "Did로 물으면 No, she didn't.로 대답해요."
    },
    {
     "id": "m1-g07-wr01",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "나는 어제 피곤했다.",
     "hint": "tired, yesterday",
     "modelAnswers": [
      "I was tired yesterday."
     ],
     "explanation": "I의 be동사 과거형 was를 써요."
    },
    {
     "id": "m1-g07-wr02",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "우리는 지난 주말에 영화를 봤다.",
     "hint": "watch a movie, last weekend",
     "modelAnswers": [
      "We watched a movie last weekend.",
      "Last weekend, we watched a movie."
     ],
     "explanation": "watch의 과거형 watched를 써요."
    },
    {
     "id": "m1-g07-wr03",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "그는 오늘 아침에 아침을 먹지 않았다.",
     "hint": "eat breakfast, this morning",
     "modelAnswers": [
      "He didn't eat breakfast this morning.",
      "He did not eat breakfast this morning."
     ],
     "explanation": "didn't + 동사원형 eat을 써요."
    },
    {
     "id": "m1-g07-wr04",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "너는 어제 그를 만났니?",
     "hint": "meet, yesterday",
     "modelAnswers": [
      "Did you meet him yesterday?"
     ],
     "explanation": "Did + 주어 + 동사원형 meet 순서예요."
    },
    {
     "id": "m1-g07-wr05",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "그들은 작년에 캐나다에 있었다.",
     "hint": "in Canada, last year",
     "modelAnswers": [
      "They were in Canada last year."
     ],
     "explanation": "They의 be동사 과거형은 were예요."
    },
    {
     "id": "m1-g07-wr06",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "그녀는 3일 전에 새 신발을 샀다.",
     "hint": "buy, new shoes, three days ago",
     "modelAnswers": [
      "She bought new shoes three days ago.",
      "She bought new shoes 3 days ago."
     ],
     "explanation": "buy의 과거형은 bought예요."
    },
    {
     "id": "m1-g07-wr07",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "그 시험은 어렵지 않았다.",
     "hint": "The test, difficult",
     "modelAnswers": [
      "The test was not difficult.",
      "The test wasn't difficult."
     ],
     "explanation": "be동사 과거 부정 was not(wasn't)을 써요."
    },
    {
     "id": "m1-g07-wr08",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "너는 어젯밤에 집에 있었니?",
     "hint": "at home, last night",
     "modelAnswers": [
      "Were you at home last night?"
     ],
     "explanation": "you의 be동사 과거형 Were로 시작해요."
    },
    {
     "id": "m1-g07-wr09",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "나는 지난주에 할머니께 편지를 썼다.",
     "hint": "write, a letter, to my grandmother, last week",
     "modelAnswers": [
      "I wrote a letter to my grandmother last week.",
      "Last week, I wrote a letter to my grandmother."
     ],
     "explanation": "write의 과거형은 wrote예요."
    },
    {
     "id": "m1-g07-wr10",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "그들은 어제 학교에 걸어서 갔다.",
     "hint": "walk to school, yesterday",
     "modelAnswers": [
      "They walked to school yesterday."
     ],
     "explanation": "walk의 과거형은 walked예요."
    }
   ]
  },
  "m1-g08": {
   "id": "m1-g08",
   "grade": "중1",
   "order": 8,
   "title": "미래 표현",
   "topics": [
    "will + 동사원형",
    "will 부정문 won't·의문문",
    "be going to + 동사원형",
    "미래를 나타내는 말"
   ],
   "concept": {
    "summary": "앞으로 일어날 일은 will이나 be going to 뒤에 동사원형을 써서 나타내요.",
    "points": [
     "will + 동사원형: 주어가 무엇이든 will 모양은 그대로예요 (He will go. ○ / He wills go. ×)",
     "부정: will not = won't + 동사원형",
     "의문: Will + 주어 + 동사원형 ~? → Yes, I will. / No, I won't.",
     "be going to + 동사원형: 이미 정해 둔 계획이나 예정 (I'm going to visit my uncle.)",
     "be going to의 부정: be동사 + not + going to / 의문: Be동사 + 주어 + going to ~?",
     "미래를 나타내는 말: tomorrow, next week, next year, soon, someday",
     "Yes 대답에서는 I'll처럼 줄이지 않아요 (Yes, I will. ○)"
    ],
    "examples": [
     {
      "en": "I will call you tomorrow.",
      "ko": "내일 너에게 전화할게."
     },
     {
      "en": "It won't rain this weekend.",
      "ko": "이번 주말에는 비가 오지 않을 것이다."
     },
     {
      "en": "We are going to have a picnic.",
      "ko": "우리는 소풍을 갈 예정이다."
     },
     {
      "en": "Are you going to join the club?",
      "ko": "너는 그 동아리에 들어갈 거니?"
     }
    ]
   },
   "questions": [
    {
     "id": "m1-g08-mc01",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "I ___ you tomorrow.",
     "options": [
      "will calls",
      "will calling",
      "will call",
      "call will"
     ],
     "answer": 2,
     "explanation": "will 뒤에는 동사원형이 와요."
    },
    {
     "id": "m1-g08-mc02",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "She will ___ a doctor someday.",
     "options": [
      "is",
      "to be",
      "being",
      "be"
     ],
     "answer": 3,
     "explanation": "will 뒤에는 동사원형이 오니 be동사는 be를 써요."
    },
    {
     "id": "m1-g08-mc03",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "It ___ rain tomorrow.",
     "options": [
      "does",
      "was",
      "will",
      "is"
     ],
     "answer": 2,
     "explanation": "tomorrow가 있으니 미래, will + 동사원형이에요."
    },
    {
     "id": "m1-g08-mc04",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "They ___ come to the party. (오지 않을 것이다)",
     "options": [
      "won't",
      "willn't",
      "aren't",
      "don't"
     ],
     "answer": 0,
     "explanation": "will not의 줄임말은 won't예요."
    },
    {
     "id": "m1-g08-mc05",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "___ you help me tomorrow?",
     "options": [
      "Do",
      "Did",
      "Will",
      "Are"
     ],
     "answer": 2,
     "explanation": "tomorrow가 있으니 미래, Will로 물어요."
    },
    {
     "id": "m1-g08-mc06",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "Will he ___ the test?",
     "options": [
      "passing",
      "passed",
      "pass",
      "passes"
     ],
     "answer": 2,
     "explanation": "Will 의문문에서도 동사원형을 써요."
    },
    {
     "id": "m1-g08-mc07",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "A: Will you go to the concert?\nB: Yes, ___.",
     "options": [
      "I will",
      "I do",
      "I'll",
      "I am"
     ],
     "answer": 0,
     "explanation": "Will로 물으면 Yes, I will.로 대답해요. Yes 대답에서는 I'll로 줄이지 않아요."
    },
    {
     "id": "m1-g08-mc08",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "A: Will it be sunny tomorrow?\nB: No, ___.",
     "options": [
      "it doesn't",
      "it won't",
      "it willn't",
      "it isn't"
     ],
     "answer": 1,
     "explanation": "Will로 물으면 No, it won't.로 대답해요."
    },
    {
     "id": "m1-g08-mc09",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "I am going ___ visit my uncle.",
     "options": [
      "will",
      "at",
      "for",
      "to"
     ],
     "answer": 3,
     "explanation": "be going to + 동사원형이에요."
    },
    {
     "id": "m1-g08-mc10",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "We ___ going to have a picnic.",
     "options": [
      "will",
      "do",
      "are",
      "is"
     ],
     "answer": 2,
     "explanation": "We에 맞는 be동사 are를 써요."
    },
    {
     "id": "m1-g08-mc11",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "He is going to ___ a new computer.",
     "options": [
      "buy",
      "buys",
      "buying",
      "bought"
     ],
     "answer": 0,
     "explanation": "be going to 뒤에는 동사원형이 와요."
    },
    {
     "id": "m1-g08-mc12",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "She ___ going to take the bus. (타지 않을 예정이다)",
     "options": [
      "aren't",
      "won't",
      "doesn't",
      "isn't"
     ],
     "answer": 3,
     "explanation": "be going to의 부정은 be동사 + not이에요. She에는 isn't예요."
    },
    {
     "id": "m1-g08-mc13",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "___ you going to watch the game tonight?",
     "options": [
      "Is",
      "Will",
      "Are",
      "Do"
     ],
     "answer": 2,
     "explanation": "be going to 의문문은 be동사로 시작해요. you에는 Are예요."
    },
    {
     "id": "m1-g08-mc14",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "A: Is Jiho going to join the club?\nB: Yes, ___.",
     "options": [
      "he will",
      "he going",
      "he does",
      "he is"
     ],
     "answer": 3,
     "explanation": "Is로 물으면 Yes, he is.로 대답해요."
    },
    {
     "id": "m1-g08-mc15",
     "type": "mc",
     "instruction": "다음 중 어법상 틀린 문장을 고르세요.",
     "text": "",
     "options": [
      "He won't go to Seoul.",
      "He will go to Seoul.",
      "He is going to go to Seoul.",
      "He will goes to Seoul."
     ],
     "answer": 3,
     "explanation": "will 뒤에는 동사원형 go를 써야 해요."
    },
    {
     "id": "m1-g08-mc16",
     "type": "mc",
     "instruction": "다음 중 어법상 틀린 문장을 고르세요.",
     "text": "",
     "options": [
      "They will visit Paris.",
      "They won't visit Paris.",
      "They are going to visit Paris.",
      "They are going to visiting Paris."
     ],
     "answer": 3,
     "explanation": "be going to 뒤에는 동사원형 visit을 써야 해요."
    },
    {
     "id": "m1-g08-mc17",
     "type": "mc",
     "instruction": "다음 중 어법상 틀린 문장을 고르세요.",
     "text": "",
     "options": [
      "I will meet her tomorrow.",
      "I met her yesterday.",
      "I will meet her yesterday.",
      "I am going to meet her next week."
     ],
     "answer": 2,
     "explanation": "yesterday는 과거라서 will과 함께 쓸 수 없어요."
    },
    {
     "id": "m1-g08-mc18",
     "type": "mc",
     "instruction": "다음 문장과 뜻이 가장 가까운 것을 고르세요.\nI will study tonight.",
     "text": "",
     "options": [
      "I study every night.",
      "I'm going to study tonight.",
      "I studied last night.",
      "I'm studying last night."
     ],
     "answer": 1,
     "explanation": "will과 be going to는 둘 다 미래를 나타내요."
    },
    {
     "id": "m1-g08-mc19",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "Next year, my sister ___ 15 years old.",
     "options": [
      "be",
      "was",
      "is going be",
      "will be"
     ],
     "answer": 3,
     "explanation": "Next year가 있으니 will be예요. is going be는 to가 빠져서 틀려요."
    },
    {
     "id": "m1-g08-mc20",
     "type": "mc",
     "instruction": "다음 문장을 부정문으로 바르게 바꾼 것을 고르세요.\nHe will be late.",
     "text": "",
     "options": [
      "He won't be late.",
      "He will not is late.",
      "He willn't be late.",
      "He doesn't will be late."
     ],
     "answer": 0,
     "explanation": "will 부정은 won't + 동사원형이에요."
    },
    {
     "id": "m1-g08-mc21",
     "type": "mc",
     "instruction": "다음 문장을 의문문으로 바르게 바꾼 것을 고르세요.\nThey are going to move.",
     "text": "",
     "options": [
      "Will they going to move?",
      "Do they going to move?",
      "Are they go to move?",
      "Are they going to move?"
     ],
     "answer": 3,
     "explanation": "be동사 Are를 주어 앞으로 옮겨요."
    },
    {
     "id": "m1-g08-mc22",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "Look at those dark clouds. It ___ rain.",
     "options": [
      "will to",
      "is going",
      "is going to",
      "going to"
     ],
     "answer": 2,
     "explanation": "be going to + 동사원형이에요. to를 빠뜨리지 않아요."
    },
    {
     "id": "m1-g08-mc23",
     "type": "mc",
     "instruction": "빈칸에 들어갈 수 없는 것을 고르세요.\nI will visit my grandparents ___.",
     "text": "",
     "options": [
      "next Sunday",
      "this weekend",
      "last week",
      "tomorrow"
     ],
     "answer": 2,
     "explanation": "last week는 과거라서 will과 함께 쓸 수 없어요."
    },
    {
     "id": "m1-g08-mc24",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "A: What will you do this weekend?\nB: I ___ my room.",
     "options": [
      "will clean",
      "cleaned",
      "am clean",
      "clean will"
     ],
     "answer": 0,
     "explanation": "will로 물었으니 will + 동사원형으로 대답해요."
    },
    {
     "id": "m1-g08-mc25",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "He ___ here soon.",
     "options": [
      "is will",
      "will be",
      "will is",
      "be will"
     ],
     "answer": 1,
     "explanation": "will 뒤에는 be동사 원형 be를 써요."
    },
    {
     "id": "m1-g08-mc26",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "We are going to ___ dinner at 7.",
     "options": [
      "had",
      "have",
      "having",
      "has"
     ],
     "answer": 1,
     "explanation": "be going to 뒤에는 동사원형이 와요."
    },
    {
     "id": "m1-g08-mc27",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "I think she ___ like this gift.",
     "options": [
      "will",
      "is going",
      "is",
      "do"
     ],
     "answer": 0,
     "explanation": "앞으로의 일을 예상하므로 will + 동사원형이에요."
    },
    {
     "id": "m1-g08-mc28",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "A: Are you going to stay home?\nB: No, ___.",
     "options": [
      "I not",
      "I amn't",
      "I don't",
      "I'm not"
     ],
     "answer": 3,
     "explanation": "Are you ~?로 물으면 No, I'm not.으로 대답해요."
    },
    {
     "id": "m1-g08-mc29",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "My dad ___ going to buy a car next month.",
     "options": [
      "is",
      "will",
      "are",
      "does"
     ],
     "answer": 0,
     "explanation": "My dad에 맞는 be동사 is를 써요."
    },
    {
     "id": "m1-g08-mc30",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "Will they ___ us?",
     "options": [
      "visited",
      "visits",
      "visit",
      "to visit"
     ],
     "answer": 2,
     "explanation": "Will 의문문에서는 동사원형을 써요."
    },
    {
     "id": "m1-g08-sa01",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "I ___ 14 next year. (be, will을 써서)",
     "answers": [
      "will be"
     ],
     "explanation": "will + 동사원형 be예요."
    },
    {
     "id": "m1-g08-sa02",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "She will ___ back soon. (come)",
     "answers": [
      "come"
     ],
     "explanation": "will 뒤에는 동사원형이에요."
    },
    {
     "id": "m1-g08-sa03",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "We ___ late. (not, be, will을 써서)",
     "answers": [
      "won't be",
      "will not be"
     ],
     "explanation": "will not(won't) + be예요."
    },
    {
     "id": "m1-g08-sa04",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "___ you be at home tomorrow? (조동사)",
     "answers": [
      "Will"
     ],
     "explanation": "미래 의문문은 Will로 시작해요."
    },
    {
     "id": "m1-g08-sa05",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "He is going ___ play baseball.",
     "answers": [
      "to"
     ],
     "explanation": "be going to + 동사원형이에요."
    },
    {
     "id": "m1-g08-sa06",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "They ___ going to watch a movie. (be동사)",
     "answers": [
      "are"
     ],
     "explanation": "They에 맞는 be동사는 are예요."
    },
    {
     "id": "m1-g08-sa07",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "I ___ going to eat out tonight. (be동사의 부정형)",
     "answers": [
      "am not"
     ],
     "explanation": "I의 be동사 부정은 am not이에요."
    },
    {
     "id": "m1-g08-sa08",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "Is she going to ___ the test? (take)",
     "answers": [
      "take"
     ],
     "explanation": "be going to 뒤에는 동사원형이에요."
    },
    {
     "id": "m1-g08-sa09",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "A: Will you call him?\nB: Yes, I ___.",
     "answers": [
      "will"
     ],
     "explanation": "Will로 물으면 Yes, I will.로 대답해요."
    },
    {
     "id": "m1-g08-sa10",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "It ___ tomorrow. (snow, will을 써서)",
     "answers": [
      "will snow"
     ],
     "explanation": "will + 동사원형 snow예요."
    },
    {
     "id": "m1-g08-wr01",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "나는 내일 일찍 일어날 것이다.",
     "hint": "will, get up early, tomorrow",
     "modelAnswers": [
      "I will get up early tomorrow.",
      "I'll get up early tomorrow."
     ],
     "explanation": "will + 동사원형 get을 써요."
    },
    {
     "id": "m1-g08-wr02",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "그는 다음 주에 파리를 방문할 예정이다.",
     "hint": "be going to, visit Paris, next week",
     "modelAnswers": [
      "He is going to visit Paris next week.",
      "He's going to visit Paris next week."
     ],
     "explanation": "is going to + 동사원형 visit을 써요."
    },
    {
     "id": "m1-g08-wr03",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "나는 늦지 않을 것이다.",
     "hint": "will, late",
     "modelAnswers": [
      "I won't be late.",
      "I will not be late."
     ],
     "explanation": "won't 뒤에 be를 꼭 써요 (I won't late. ×)."
    },
    {
     "id": "m1-g08-wr04",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "너는 그 파티에 올 거니?",
     "hint": "will, come to the party",
     "modelAnswers": [
      "Will you come to the party?"
     ],
     "explanation": "Will + 주어 + 동사원형 순서예요."
    },
    {
     "id": "m1-g08-wr05",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "우리는 이번 주말에 캠핑을 갈 예정이다.",
     "hint": "be going to, go camping, this weekend",
     "modelAnswers": [
      "We are going to go camping this weekend.",
      "We're going to go camping this weekend."
     ],
     "explanation": "are going to + go camping이에요."
    },
    {
     "id": "m1-g08-wr06",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "내일은 추울 것이다.",
     "hint": "It, will, cold",
     "modelAnswers": [
      "It will be cold tomorrow.",
      "It'll be cold tomorrow."
     ],
     "explanation": "형용사 cold 앞에 be를 꼭 써요."
    },
    {
     "id": "m1-g08-wr07",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "그녀는 버스를 타지 않을 예정이다.",
     "hint": "be going to, take the bus",
     "modelAnswers": [
      "She is not going to take the bus.",
      "She isn't going to take the bus.",
      "She's not going to take the bus."
     ],
     "explanation": "be going to 부정은 is not going to예요."
    },
    {
     "id": "m1-g08-wr08",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "너는 새 휴대폰을 살 거니?",
     "hint": "be going to, buy a new phone",
     "modelAnswers": [
      "Are you going to buy a new phone?"
     ],
     "explanation": "Are + you + going to + 동사원형 순서예요."
    },
    {
     "id": "m1-g08-wr09",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "그들은 곧 여기에 도착할 것이다.",
     "hint": "will, arrive here, soon",
     "modelAnswers": [
      "They will arrive here soon.",
      "They'll arrive here soon."
     ],
     "explanation": "will + 동사원형 arrive예요."
    },
    {
     "id": "m1-g08-wr10",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "우리 형은 다음 달에 열여섯 살이 될 것이다.",
     "hint": "My brother, will, sixteen, next month",
     "modelAnswers": [
      "My brother will be sixteen next month.",
      "My brother will be 16 next month.",
      "My older brother will be sixteen next month.",
      "My older brother will be 16 next month."
     ],
     "explanation": "나이를 말할 때도 will 뒤에 be를 써요."
    }
   ]
  },
  "m1-g09": {
   "id": "m1-g09",
   "grade": "중1",
   "order": 9,
   "title": "조동사",
   "topics": [
    "can / be able to (능력·허락)",
    "may (허락·추측)",
    "must / have to (의무)",
    "must not vs don't have to",
    "should (충고)"
   ],
   "concept": {
    "summary": "조동사는 동사 앞에서 '~할 수 있다, ~해야 한다' 같은 뜻을 더해 주고, 뒤에는 항상 동사원형이 와요.",
    "points": [
     "조동사 + 동사원형, 주어가 3인칭 단수여도 모양이 바뀌지 않아요 (He can swim. ○ / He cans swim. ×)",
     "can: ~할 수 있다(능력) = be able to / ~해도 된다(허락) / 부정 can't(cannot)",
     "may: ~해도 된다(허락) / ~일지도 모른다(추측)",
     "must: ~해야 한다(의무) = have to (3인칭 단수는 has to, 과거는 had to)",
     "must not: ~하면 안 된다(금지) / don't have to: ~할 필요가 없다(불필요)",
     "should: ~하는 게 좋겠다(충고) / 부정 shouldn't",
     "의문문: 조동사 + 주어 + 동사원형 ~? (Can you swim? May I come in?)"
    ],
    "examples": [
     {
      "en": "She can speak three languages.",
      "ko": "그녀는 3개 국어를 할 수 있다."
     },
     {
      "en": "May I sit here?",
      "ko": "여기 앉아도 될까요?"
     },
     {
      "en": "You must not run in the hallway.",
      "ko": "복도에서 뛰면 안 된다."
     },
     {
      "en": "You don't have to hurry.",
      "ko": "서두를 필요 없다."
     }
    ]
   },
   "questions": [
    {
     "id": "m1-g09-mc01",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "She can ___ three languages.",
     "options": [
      "speak",
      "speaking",
      "to speak",
      "speaks"
     ],
     "answer": 0,
     "explanation": "can 뒤에는 동사원형이 와요."
    },
    {
     "id": "m1-g09-mc02",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "My dad can ___ very well.",
     "options": [
      "cook",
      "cooking",
      "cooks",
      "cooked"
     ],
     "answer": 0,
     "explanation": "조동사 뒤에는 주어와 상관없이 동사원형이에요."
    },
    {
     "id": "m1-g09-mc03",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "I ___ swim. (나는 수영할 수 없다.)",
     "options": [
      "can't to",
      "am not can",
      "can't",
      "don't can"
     ],
     "answer": 2,
     "explanation": "can의 부정은 can't(cannot)이고, 뒤에 동사원형이 와요."
    },
    {
     "id": "m1-g09-mc04",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "___ I use your pen?",
     "options": [
      "Can",
      "Have",
      "Am",
      "Does"
     ],
     "answer": 0,
     "explanation": "허락을 구할 때는 Can I ~?를 써요."
    },
    {
     "id": "m1-g09-mc05",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "A: May I come in?\nB: ___ Come in, please.",
     "options": [
      "No, you may not.",
      "Sure.",
      "Yes, I may.",
      "No, I can't."
     ],
     "answer": 1,
     "explanation": "뒤에 '들어오세요'라고 하니 허락하는 대답 Sure.가 알맞아요."
    },
    {
     "id": "m1-g09-mc06",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "You ___ wear a seat belt in the car. (반드시 ~해야 한다)",
     "options": [
      "must",
      "can",
      "will",
      "may"
     ],
     "answer": 0,
     "explanation": "'반드시 ~해야 한다'는 의무의 must예요."
    },
    {
     "id": "m1-g09-mc07",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "He ___ to finish his homework today. (해야 한다)",
     "options": [
      "must",
      "have",
      "has",
      "should"
     ],
     "answer": 2,
     "explanation": "He에는 has to를 써요. must나 should 뒤에는 to가 오지 않아요."
    },
    {
     "id": "m1-g09-mc08",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "We ___ run in the hallway. (뛰면 안 된다)",
     "options": [
      "must not",
      "don't have to",
      "may",
      "can"
     ],
     "answer": 0,
     "explanation": "금지는 must not이에요. don't have to는 '~할 필요 없다'예요."
    },
    {
     "id": "m1-g09-mc09",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "You ___ bring lunch. We will give you lunch. (가져올 필요 없다)",
     "options": [
      "don't have to",
      "must not",
      "should",
      "must"
     ],
     "answer": 0,
     "explanation": "'~할 필요 없다'는 don't have to예요."
    },
    {
     "id": "m1-g09-mc10",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "You look tired. You ___ go to bed early.",
     "options": [
      "shouldn't",
      "should",
      "can't",
      "must not"
     ],
     "answer": 1,
     "explanation": "피곤해 보이니 일찍 자는 게 좋겠다는 충고, should예요."
    },
    {
     "id": "m1-g09-mc11",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "You ___ eat too much fast food. It's bad for you.",
     "options": [
      "shouldn't",
      "must",
      "should",
      "have to"
     ],
     "answer": 0,
     "explanation": "몸에 나쁘니 먹지 않는 게 좋다는 충고, shouldn't예요."
    },
    {
     "id": "m1-g09-mc12",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "Can you ___ a bike?",
     "options": [
      "rode",
      "rides",
      "ride",
      "riding"
     ],
     "answer": 2,
     "explanation": "Can 의문문에서도 동사원형을 써요."
    },
    {
     "id": "m1-g09-mc13",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "A: Can your brother play chess?\nB: No, ___.",
     "options": [
      "he can't",
      "he can",
      "he doesn't",
      "he isn't"
     ],
     "answer": 0,
     "explanation": "Can으로 물으면 No, he can't.로 대답해요."
    },
    {
     "id": "m1-g09-mc14",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "She ___ able to drive a car.",
     "options": [
      "does",
      "can",
      "has",
      "is"
     ],
     "answer": 3,
     "explanation": "be able to에서 She에 맞는 be동사는 is예요."
    },
    {
     "id": "m1-g09-mc15",
     "type": "mc",
     "instruction": "다음 문장의 can과 바꿔 쓸 수 있는 것을 고르세요.\nHe can fix the computer.",
     "text": "",
     "options": [
      "is able to",
      "must",
      "has to",
      "should"
     ],
     "answer": 0,
     "explanation": "능력의 can은 be able to와 같은 뜻이에요."
    },
    {
     "id": "m1-g09-mc16",
     "type": "mc",
     "instruction": "다음 문장의 must와 바꿔 쓸 수 있는 것을 고르세요.\nYou must clean your room.",
     "text": "",
     "options": [
      "may",
      "have to",
      "can't",
      "are able to"
     ],
     "answer": 1,
     "explanation": "의무의 must는 have to와 같은 뜻이에요."
    },
    {
     "id": "m1-g09-mc17",
     "type": "mc",
     "instruction": "다음 중 어법상 틀린 문장을 고르세요.",
     "text": "",
     "options": [
      "He can't play the piano.",
      "He cans play the piano.",
      "He can play the piano.",
      "He is able to play the piano."
     ],
     "answer": 1,
     "explanation": "조동사 can에는 s를 붙이지 않아요."
    },
    {
     "id": "m1-g09-mc18",
     "type": "mc",
     "instruction": "다음 중 어법상 틀린 문장을 고르세요.",
     "text": "",
     "options": [
      "She must go home now.",
      "She should go home now.",
      "She has to go home now.",
      "She musts go home now."
     ],
     "answer": 3,
     "explanation": "조동사 must에는 s를 붙이지 않아요."
    },
    {
     "id": "m1-g09-mc19",
     "type": "mc",
     "instruction": "다음 중 어법상 틀린 문장을 고르세요.",
     "text": "",
     "options": [
      "You should to study harder.",
      "You must study harder.",
      "You have to study harder.",
      "You should study harder."
     ],
     "answer": 0,
     "explanation": "should 뒤에는 to 없이 동사원형이 와요."
    },
    {
     "id": "m1-g09-mc20",
     "type": "mc",
     "instruction": "다음 중 어법상 틀린 문장을 고르세요.",
     "text": "",
     "options": [
      "He has to wear a uniform.",
      "They have to wear uniforms.",
      "I have to wear a uniform.",
      "He have to wear a uniform."
     ],
     "answer": 3,
     "explanation": "He에는 has to를 써야 해요."
    },
    {
     "id": "m1-g09-mc21",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "Yesterday, I ___ to clean my room.",
     "options": [
      "has",
      "have",
      "had",
      "must"
     ],
     "answer": 2,
     "explanation": "have to의 과거는 had to예요."
    },
    {
     "id": "m1-g09-mc22",
     "type": "mc",
     "instruction": "다음 중 may의 뜻이 나머지 셋과 다른 것을 고르세요.",
     "text": "",
     "options": [
      "It may rain tonight.",
      "You may use my phone.",
      "May I sit here?",
      "You may go home now."
     ],
     "answer": 0,
     "explanation": "첫 문장의 may는 '~일지도 모른다(추측)', 나머지는 '~해도 된다(허락)'예요."
    },
    {
     "id": "m1-g09-mc23",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "A: Must I finish this today?\nB: No, you ___.",
     "options": [
      "shouldn't",
      "must not",
      "don't have to",
      "can't"
     ],
     "answer": 2,
     "explanation": "Must I ~?에 '아니, 그럴 필요 없어'라고 할 때는 don't have to예요."
    },
    {
     "id": "m1-g09-mc24",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "A: Do I have to wear a tie?\nB: Yes, you ___.",
     "options": [
      "does",
      "is",
      "are",
      "do"
     ],
     "answer": 3,
     "explanation": "Do I have to ~?로 물으면 Yes, you do.로 대답해요."
    },
    {
     "id": "m1-g09-mc25",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "You ___ park here. It's not allowed.",
     "options": [
      "should",
      "can",
      "can't",
      "may"
     ],
     "answer": 2,
     "explanation": "허락되지 않으니 '~하면 안 된다'는 can't예요."
    },
    {
     "id": "m1-g09-mc26",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "Should I ___ my umbrella?",
     "options": [
      "to take",
      "takes",
      "take",
      "took"
     ],
     "answer": 2,
     "explanation": "Should 의문문에서도 동사원형을 써요."
    },
    {
     "id": "m1-g09-mc27",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "A: Can I borrow your book?\nB: ___ I need it now.",
     "options": [
      "Yes, you can.",
      "Sure, here it is.",
      "Sorry, you can't.",
      "Of course."
     ],
     "answer": 2,
     "explanation": "지금 필요하다고 하니 거절하는 대답이 알맞아요."
    },
    {
     "id": "m1-g09-mc28",
     "type": "mc",
     "instruction": "'너는 거짓말을 해서는 안 된다.'를 바르게 영작한 것을 고르세요.",
     "text": "",
     "options": [
      "You must not lie.",
      "You must lie.",
      "You don't have to lie.",
      "You may lie."
     ],
     "answer": 0,
     "explanation": "금지는 must not이에요."
    },
    {
     "id": "m1-g09-mc29",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "My little sister ___ read yet. She is only three.",
     "options": [
      "can't",
      "can",
      "must",
      "should"
     ],
     "answer": 0,
     "explanation": "세 살이라 아직 읽을 수 없으니 can't예요."
    },
    {
     "id": "m1-g09-mc30",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "We will ___ able to see the stars tonight.",
     "options": [
      "are",
      "be",
      "is",
      "can"
     ],
     "answer": 1,
     "explanation": "will 뒤에는 동사원형이 와야 해서 will be able to예요."
    },
    {
     "id": "m1-g09-sa01",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "My grandma can ___ a smartphone. (use)",
     "answers": [
      "use"
     ],
     "explanation": "can 뒤에는 동사원형이에요."
    },
    {
     "id": "m1-g09-sa02",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "Minsu ___ study for the test. (have to를 주어에 맞게)",
     "answers": [
      "has to"
     ],
     "explanation": "3인칭 단수 주어에는 has to예요."
    },
    {
     "id": "m1-g09-sa03",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "You ___ go out now. It's late. (금지, must를 써서)",
     "answers": [
      "must not",
      "mustn't"
     ],
     "explanation": "금지는 must not이에요."
    },
    {
     "id": "m1-g09-sa04",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "You ___ hurry. We have time. (불필요, have to를 써서)",
     "answers": [
      "don't have to",
      "do not have to"
     ],
     "explanation": "'~할 필요 없다'는 don't have to예요."
    },
    {
     "id": "m1-g09-sa05",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "___ I open the window? (허락, may를 써서)",
     "answers": [
      "May"
     ],
     "explanation": "허락을 구할 때는 May I ~?예요."
    },
    {
     "id": "m1-g09-sa06",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "She is ___ to swim. (can과 같은 뜻이 되도록)",
     "answers": [
      "able"
     ],
     "explanation": "can = be able to예요."
    },
    {
     "id": "m1-g09-sa07",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "Last night, I ___ to wait for the bus. (have의 알맞은 형태)",
     "answers": [
      "had"
     ],
     "explanation": "have to의 과거는 had to예요."
    },
    {
     "id": "m1-g09-sa08",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "You ___ eat breakfast every day. (충고)",
     "answers": [
      "should"
     ],
     "explanation": "충고는 should예요."
    },
    {
     "id": "m1-g09-sa09",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "He ___ come to school today. He is sick. (can의 부정형)",
     "answers": [
      "can't",
      "cannot"
     ],
     "explanation": "can의 부정은 can't(cannot)이에요."
    },
    {
     "id": "m1-g09-sa10",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "A: Can you dance?\nB: Yes, I ___.",
     "answers": [
      "can"
     ],
     "explanation": "Can으로 물으면 Yes, I can.으로 대답해요."
    },
    {
     "id": "m1-g09-wr01",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "나는 기타를 칠 수 있다.",
     "hint": "can, play the guitar",
     "modelAnswers": [
      "I can play the guitar."
     ],
     "explanation": "can + 동사원형 play예요."
    },
    {
     "id": "m1-g09-wr02",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "그녀는 수영을 할 수 없다.",
     "hint": "can, swim",
     "modelAnswers": [
      "She can't swim.",
      "She cannot swim.",
      "She can not swim."
     ],
     "explanation": "can't + 동사원형이고, She여도 swim은 그대로예요."
    },
    {
     "id": "m1-g09-wr03",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "제가 창문을 열어도 될까요?",
     "hint": "May, open the window",
     "modelAnswers": [
      "May I open the window?"
     ],
     "explanation": "허락은 May I + 동사원형 ~?이에요."
    },
    {
     "id": "m1-g09-wr04",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "너는 숙제를 끝내야 한다.",
     "hint": "must, finish your homework",
     "modelAnswers": [
      "You must finish your homework."
     ],
     "explanation": "must + 동사원형 finish예요."
    },
    {
     "id": "m1-g09-wr05",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "그는 일찍 일어나야 한다.",
     "hint": "have to, get up early",
     "modelAnswers": [
      "He has to get up early."
     ],
     "explanation": "He에는 has to를 써요."
    },
    {
     "id": "m1-g09-wr06",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "너는 여기서 사진을 찍으면 안 된다.",
     "hint": "must not, take pictures, here",
     "modelAnswers": [
      "You must not take pictures here.",
      "You mustn't take pictures here."
     ],
     "explanation": "금지는 must not + 동사원형이에요."
    },
    {
     "id": "m1-g09-wr07",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "너는 걱정할 필요가 없다.",
     "hint": "don't have to, worry",
     "modelAnswers": [
      "You don't have to worry.",
      "You do not have to worry."
     ],
     "explanation": "불필요는 don't have to + 동사원형이에요."
    },
    {
     "id": "m1-g09-wr08",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "너는 물을 많이 마시는 게 좋겠다.",
     "hint": "should, drink, a lot of water",
     "modelAnswers": [
      "You should drink a lot of water."
     ],
     "explanation": "충고는 should + 동사원형이에요."
    },
    {
     "id": "m1-g09-wr09",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "우리는 어제 버스를 기다려야 했다.",
     "hint": "have to, wait for the bus, yesterday",
     "modelAnswers": [
      "We had to wait for the bus yesterday.",
      "Yesterday, we had to wait for the bus."
     ],
     "explanation": "과거의 의무는 had to예요."
    },
    {
     "id": "m1-g09-wr10",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "그는 그 문제를 풀 수 있다.",
     "hint": "be able to, solve the problem",
     "modelAnswers": [
      "He is able to solve the problem.",
      "He's able to solve the problem."
     ],
     "explanation": "He에 맞게 is able to + 동사원형이에요."
    }
   ]
  },
  "m1-g10": {
   "id": "m1-g10",
   "grade": "중1",
   "order": 10,
   "title": "의문사 의문문",
   "topics": [
    "who, what, which, whose",
    "when, where, why, how",
    "how many / how much / how old / how often",
    "의문사 의문문의 어순"
   ],
   "concept": {
    "summary": "의문사는 '누가, 무엇을, 언제, 어디서, 왜, 어떻게'를 묻는 말이고, 문장 맨 앞에 와요.",
    "points": [
     "who 누구 / what 무엇 / which 어느 것 / whose 누구의",
     "when 언제 / where 어디서 / why 왜(대답은 Because ~) / how 어떻게, 어떤",
     "how many + 셀 수 있는 명사 복수(개수) / how much(양, 가격)",
     "how old 몇 살 / how tall 키가 얼마 / how often 얼마나 자주 / how long 얼마나 오래",
     "be동사: 의문사 + be동사 + 주어 ~? (Where is the bathroom?)",
     "일반동사: 의문사 + do/does/did + 주어 + 동사원형 ~? (What did you eat?)",
     "의문사가 주어일 때: 의문사 + 동사 ~? (Who lives here?) — who는 단수로 취급해요",
     "의문사 의문문은 Yes나 No로 대답하지 않아요"
    ],
    "examples": [
     {
      "en": "Where do you live?",
      "ko": "너는 어디에 사니?"
     },
     {
      "en": "What did you do yesterday?",
      "ko": "너는 어제 무엇을 했니?"
     },
     {
      "en": "How many brothers do you have?",
      "ko": "너는 남자 형제가 몇 명이니?"
     },
     {
      "en": "Who broke the window?",
      "ko": "누가 창문을 깼니?"
     }
    ]
   },
   "questions": [
    {
     "id": "m1-g10-mc01",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "A: ___ is your name?\nB: My name is Jiho.",
     "options": [
      "How",
      "Where",
      "Who",
      "What"
     ],
     "answer": 3,
     "explanation": "이름은 What으로 물어요."
    },
    {
     "id": "m1-g10-mc02",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "A: ___ is that man?\nB: He is my uncle.",
     "options": [
      "Why",
      "When",
      "Where",
      "Who"
     ],
     "answer": 3,
     "explanation": "사람이 누구인지는 Who로 물어요."
    },
    {
     "id": "m1-g10-mc03",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "A: ___ do you live?\nB: I live in Daegu.",
     "options": [
      "When",
      "Who",
      "What",
      "Where"
     ],
     "answer": 3,
     "explanation": "사는 곳은 Where로 물어요."
    },
    {
     "id": "m1-g10-mc04",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "A: ___ is your birthday?\nB: It's May 5th.",
     "options": [
      "How",
      "Where",
      "When",
      "Who"
     ],
     "answer": 2,
     "explanation": "날짜, 때는 When으로 물어요."
    },
    {
     "id": "m1-g10-mc05",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "A: ___ are you sad?\nB: Because I lost my dog.",
     "options": [
      "Why",
      "Where",
      "What",
      "How"
     ],
     "answer": 0,
     "explanation": "Because로 이유를 말하니 Why로 물어요."
    },
    {
     "id": "m1-g10-mc06",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "A: ___ do you go to school?\nB: By bus.",
     "options": [
      "When",
      "How",
      "Why",
      "Where"
     ],
     "answer": 1,
     "explanation": "교통수단(방법)은 How로 물어요."
    },
    {
     "id": "m1-g10-mc07",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "A: How ___ brothers do you have?\nB: I have two.",
     "options": [
      "much",
      "many",
      "long",
      "old"
     ],
     "answer": 1,
     "explanation": "셀 수 있는 brothers의 개수는 How many로 물어요."
    },
    {
     "id": "m1-g10-mc08",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "A: How ___ is this shirt?\nB: It's 20 dollars.",
     "options": [
      "old",
      "long",
      "much",
      "many"
     ],
     "answer": 2,
     "explanation": "가격은 How much로 물어요."
    },
    {
     "id": "m1-g10-mc09",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "A: How ___ are you?\nB: I'm 13 years old.",
     "options": [
      "many",
      "much",
      "old",
      "tall"
     ],
     "answer": 2,
     "explanation": "나이는 How old로 물어요."
    },
    {
     "id": "m1-g10-mc10",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "A: How ___ do you play tennis?\nB: Twice a week.",
     "options": [
      "often",
      "much",
      "long",
      "old"
     ],
     "answer": 0,
     "explanation": "얼마나 자주 하는지는 How often으로 물어요."
    },
    {
     "id": "m1-g10-mc11",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "A: ___ bag is this?\nB: It's Mina's.",
     "options": [
      "Who's",
      "Who",
      "Whose",
      "Where"
     ],
     "answer": 2,
     "explanation": "'누구의 가방'은 Whose bag이에요. Who's는 Who is의 줄임말이에요."
    },
    {
     "id": "m1-g10-mc12",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "A: ___ do you like better, apples or bananas?\nB: I like apples better.",
     "options": [
      "Which",
      "Why",
      "Where",
      "Who"
     ],
     "answer": 0,
     "explanation": "정해진 것 중에서 고를 때는 Which를 써요."
    },
    {
     "id": "m1-g10-mc13",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "A: What time is it?\nB: ___",
     "options": [
      "It's 3:30.",
      "I'm fine.",
      "It's Monday.",
      "Yes, it is."
     ],
     "answer": 0,
     "explanation": "시각을 물었으니 It's 3:30.이 알맞아요."
    },
    {
     "id": "m1-g10-mc14",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "A: Where is the bathroom?\nB: ___",
     "options": [
      "Yes, it is.",
      "Because it's clean.",
      "It's 5 o'clock.",
      "It's next to the kitchen."
     ],
     "answer": 3,
     "explanation": "장소를 물었으니 위치로 대답해요."
    },
    {
     "id": "m1-g10-mc15",
     "type": "mc",
     "instruction": "다음 중 어순이 바른 문장을 고르세요.",
     "text": "",
     "options": [
      "Where does she work?",
      "Where does she works?",
      "Where she does work?",
      "Where she works does?"
     ],
     "answer": 0,
     "explanation": "의문사 + does + 주어 + 동사원형 순서예요."
    },
    {
     "id": "m1-g10-mc16",
     "type": "mc",
     "instruction": "다음 중 어순이 바른 문장을 고르세요.",
     "text": "",
     "options": [
      "What do you ate for lunch?",
      "What did you eat for lunch?",
      "What you did eat for lunch?",
      "What did you ate for lunch?"
     ],
     "answer": 1,
     "explanation": "의문사 + did + 주어 + 동사원형 순서예요."
    },
    {
     "id": "m1-g10-mc17",
     "type": "mc",
     "instruction": "다음 중 어법상 틀린 문장을 고르세요.",
     "text": "",
     "options": [
      "Where you are going?",
      "Where are you going?",
      "What are you doing?",
      "Who is singing?"
     ],
     "answer": 0,
     "explanation": "be동사 의문문은 의문사 + be동사 + 주어 순서라서 Where are you going?이 맞아요."
    },
    {
     "id": "m1-g10-mc18",
     "type": "mc",
     "instruction": "다음 중 어법상 틀린 문장을 고르세요.",
     "text": "",
     "options": [
      "When did you come home?",
      "When did you came home?",
      "When is the party?",
      "When do you get up?"
     ],
     "answer": 1,
     "explanation": "did 뒤에는 동사원형 come을 써야 해요."
    },
    {
     "id": "m1-g10-mc19",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "A: ___ teaches you English?\nB: Ms. Lee does.",
     "options": [
      "Who",
      "What",
      "Where",
      "Whose"
     ],
     "answer": 0,
     "explanation": "가르치는 사람(주어)을 물으니 Who예요. Who가 주어라 teaches가 바로 와요."
    },
    {
     "id": "m1-g10-mc20",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "A: What ___ your favorite subject?\nB: It's music.",
     "options": [
      "do",
      "does",
      "is",
      "are"
     ],
     "answer": 2,
     "explanation": "your favorite subject는 단수라서 is를 써요."
    },
    {
     "id": "m1-g10-mc21",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "A: Where ___ your parents from?\nB: They're from Canada.",
     "options": [
      "is",
      "does",
      "are",
      "do"
     ],
     "answer": 2,
     "explanation": "your parents는 복수라서 are를 써요."
    },
    {
     "id": "m1-g10-mc22",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "A: What does your dad do?\nB: ___",
     "options": [
      "Yes, he does.",
      "He is 45 years old.",
      "He is a pilot.",
      "He is fine, thanks."
     ],
     "answer": 2,
     "explanation": "What does ~ do?는 직업을 묻는 말이에요."
    },
    {
     "id": "m1-g10-mc23",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "A: How is the weather today?\nB: ___",
     "options": [
      "It's 10 o'clock.",
      "Yes, it is.",
      "It's sunny.",
      "It's Monday."
     ],
     "answer": 2,
     "explanation": "날씨를 물었으니 It's sunny.가 알맞아요."
    },
    {
     "id": "m1-g10-mc24",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "A: Why did you go to the store?\nB: ___",
     "options": [
      "Yesterday.",
      "By bike.",
      "Because I needed some milk.",
      "With my mom."
     ],
     "answer": 2,
     "explanation": "Why로 물으면 Because로 이유를 말해요."
    },
    {
     "id": "m1-g10-mc25",
     "type": "mc",
     "instruction": "대답으로 알맞지 않은 것을 고르세요.\nA: How was your trip?",
     "text": "",
     "options": [
      "It was great.",
      "It was fun.",
      "It was a little boring.",
      "Yes, it was."
     ],
     "answer": 3,
     "explanation": "의문사 의문문에는 Yes나 No로 대답하지 않아요."
    },
    {
     "id": "m1-g10-mc26",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "A: How ___ does it take to get there?\nB: About 30 minutes.",
     "options": [
      "much",
      "long",
      "often",
      "many"
     ],
     "answer": 1,
     "explanation": "걸리는 시간은 How long으로 물어요."
    },
    {
     "id": "m1-g10-mc27",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "A: How ___ is your brother?\nB: He is 170 cm tall.",
     "options": [
      "many",
      "much",
      "tall",
      "old"
     ],
     "answer": 2,
     "explanation": "키는 How tall로 물어요."
    },
    {
     "id": "m1-g10-mc28",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "A: ___ time do you go to bed?\nB: At 11 p.m.",
     "options": [
      "Who",
      "What",
      "How",
      "When"
     ],
     "answer": 1,
     "explanation": "몇 시인지는 What time으로 물어요."
    },
    {
     "id": "m1-g10-mc29",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "A: ___ did you meet yesterday?\nB: I met Junho.",
     "options": [
      "Who",
      "Where",
      "Whose",
      "When"
     ],
     "answer": 0,
     "explanation": "만난 사람을 물으니 Who예요."
    },
    {
     "id": "m1-g10-mc30",
     "type": "mc",
     "instruction": "다음 대답에 알맞은 질문을 고르세요.\nB: I'm reading a book.",
     "text": "",
     "options": [
      "Who are you?",
      "Where are you going?",
      "What are you doing?",
      "How are you?"
     ],
     "answer": 2,
     "explanation": "하고 있는 일을 말하니 What are you doing?이 알맞아요."
    },
    {
     "id": "m1-g10-sa01",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "A: ___ is your teacher?\nB: Mr. Kim is. (의문사)",
     "answers": [
      "Who"
     ],
     "explanation": "사람을 물으니 Who예요."
    },
    {
     "id": "m1-g10-sa02",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "A: ___ are you from?\nB: I'm from Korea. (의문사)",
     "answers": [
      "Where"
     ],
     "explanation": "출신지는 Where로 물어요."
    },
    {
     "id": "m1-g10-sa03",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "A: ___ is the concert?\nB: It's next Friday. (의문사)",
     "answers": [
      "When"
     ],
     "explanation": "때는 When으로 물어요."
    },
    {
     "id": "m1-g10-sa04",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "A: ___ were you late?\nB: Because I missed the bus. (의문사)",
     "answers": [
      "Why"
     ],
     "explanation": "이유는 Why로 물어요."
    },
    {
     "id": "m1-g10-sa05",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "A: How ___ pencils do you need?\nB: Five.",
     "answers": [
      "many"
     ],
     "explanation": "개수는 How many예요."
    },
    {
     "id": "m1-g10-sa06",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "A: How ___ is this cap?\nB: It's 10,000 won.",
     "answers": [
      "much"
     ],
     "explanation": "가격은 How much예요."
    },
    {
     "id": "m1-g10-sa07",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "A: ___ book is this?\nB: It's mine. (의문사)",
     "answers": [
      "Whose"
     ],
     "explanation": "'누구의 책'은 Whose book이에요."
    },
    {
     "id": "m1-g10-sa08",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "A: What ___ you do last weekend?\nB: I went fishing. (do를 알맞은 형태로)",
     "answers": [
      "did"
     ],
     "explanation": "과거의 일을 물으니 did예요."
    },
    {
     "id": "m1-g10-sa09",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "A: Where ___ he live?\nB: He lives in Seoul. (do를 알맞은 형태로)",
     "answers": [
      "does"
     ],
     "explanation": "he는 3인칭 단수이고 현재라서 does예요."
    },
    {
     "id": "m1-g10-sa10",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "A: How ___ is your grandfather?\nB: He is 70 years old.",
     "answers": [
      "old"
     ],
     "explanation": "나이는 How old예요."
    },
    {
     "id": "m1-g10-wr01",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "너는 어디에 사니?",
     "hint": "Where, live",
     "modelAnswers": [
      "Where do you live?"
     ],
     "explanation": "의문사 + do + 주어 + 동사원형 순서예요."
    },
    {
     "id": "m1-g10-wr02",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "그녀는 언제 일어나니?",
     "hint": "When, get up",
     "modelAnswers": [
      "When does she get up?"
     ],
     "explanation": "she는 3인칭 단수라서 does를 쓰고 get은 원형이에요."
    },
    {
     "id": "m1-g10-wr03",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "너는 왜 화가 났니?",
     "hint": "Why, angry",
     "modelAnswers": [
      "Why are you angry?",
      "Why were you angry?"
     ],
     "explanation": "angry는 형용사라서 be동사를 써요."
    },
    {
     "id": "m1-g10-wr04",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "너는 점심으로 무엇을 먹었니?",
     "hint": "What, eat, for lunch",
     "modelAnswers": [
      "What did you eat for lunch?"
     ],
     "explanation": "과거라서 did를 쓰고 eat은 원형이에요."
    },
    {
     "id": "m1-g10-wr05",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "이 가방은 얼마니?",
     "hint": "How much, this bag",
     "modelAnswers": [
      "How much is this bag?"
     ],
     "explanation": "가격은 How much is ~?로 물어요."
    },
    {
     "id": "m1-g10-wr06",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "너는 연필을 몇 자루 가지고 있니?",
     "hint": "How many, pencils",
     "modelAnswers": [
      "How many pencils do you have?"
     ],
     "explanation": "How many + 복수 명사 + do you have 순서예요."
    },
    {
     "id": "m1-g10-wr07",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "이것은 누구의 자전거니?",
     "hint": "Whose, bike",
     "modelAnswers": [
      "Whose bike is this?"
     ],
     "explanation": "Whose + 명사 + is this? 순서예요."
    },
    {
     "id": "m1-g10-wr08",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "너는 얼마나 자주 운동하니?",
     "hint": "How often, exercise",
     "modelAnswers": [
      "How often do you exercise?"
     ],
     "explanation": "How often + do + 주어 + 동사원형이에요."
    },
    {
     "id": "m1-g10-wr09",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "누가 그 창문을 깼니?",
     "hint": "Who, break, the window",
     "modelAnswers": [
      "Who broke the window?"
     ],
     "explanation": "Who가 주어라서 did 없이 과거형 broke를 바로 써요."
    },
    {
     "id": "m1-g10-wr10",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "너는 어떻게 학교에 가니?",
     "hint": "How, go to school",
     "modelAnswers": [
      "How do you go to school?"
     ],
     "explanation": "방법은 How + do + 주어 + 동사원형이에요."
    }
   ]
  },
  "m2-g01": {
   "id": "m2-g01",
   "grade": "중2",
   "order": 1,
   "title": "to부정사",
   "topics": [
    "to부정사의 명사적 용법 (주어·목적어·보어, 가주어 it)",
    "to부정사의 형용사적 용법",
    "to부정사의 부사적 용법 (목적·감정의 원인)",
    "의문사 + to부정사 (how to, what to, where to)"
   ],
   "concept": {
    "summary": "to부정사(to + 동사원형)는 문장에서 명사·형용사·부사처럼 쓰여요.",
    "points": [
     "모양: to + 동사원형 (to go, to be). 부정은 to 앞에 not을 써요 (not to go)",
     "명사적 용법(~하는 것): 주어·목적어·보어 자리에 와요. To swim is fun. / I want to swim. / My hobby is to swim.",
     "주어 자리의 to부정사가 길면 가주어 It을 앞에 두고 to부정사는 뒤로 보내요: It is fun to swim.",
     "want, hope, plan, decide, need, promise, learn 뒤에는 to부정사가 와요",
     "형용사적 용법(~할, ~하는): 명사 뒤에서 명사를 꾸며요. a book to read, something to eat",
     "-thing으로 끝나는 말은 형용사가 먼저, to부정사가 뒤: something cold to drink",
     "부사적 용법: 목적(~하기 위해) I went there to see her. / 감정의 원인(~해서) I'm glad to see you.",
     "의문사 + to부정사: how to(~하는 방법), what to(무엇을 ~할지), where to(어디로 ~할지)"
    ],
    "examples": [
     {
      "en": "I want to visit London.",
      "ko": "나는 런던을 방문하고 싶다."
     },
     {
      "en": "It is fun to learn English.",
      "ko": "영어를 배우는 것은 재미있다."
     },
     {
      "en": "I have a lot of homework to do.",
      "ko": "나는 해야 할 숙제가 많다."
     },
     {
      "en": "She went to the library to study.",
      "ko": "그녀는 공부하기 위해 도서관에 갔다."
     },
     {
      "en": "Do you know how to make kimchi?",
      "ko": "너는 김치 만드는 법을 아니?"
     }
    ]
   },
   "questions": [
    {
     "id": "m2-g01-mc01",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "I want ___ a doctor in the future.",
     "options": [
      "be",
      "to be",
      "being",
      "to being"
     ],
     "answer": 1,
     "explanation": "want 뒤에는 to부정사(to + 동사원형)가 와요."
    },
    {
     "id": "m2-g01-mc02",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "She hopes ___ to Canada next year.",
     "options": [
      "travel",
      "traveling",
      "to travel",
      "to traveling"
     ],
     "answer": 2,
     "explanation": "hope 뒤에는 to부정사가 와요. to 뒤에는 동사원형이에요."
    },
    {
     "id": "m2-g01-mc03",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "We decided ___ a new car.",
     "options": [
      "to buy",
      "buy",
      "buying",
      "bought"
     ],
     "answer": 0,
     "explanation": "decide 뒤에는 to부정사가 와요."
    },
    {
     "id": "m2-g01-mc04",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "___ is fun to play board games with friends.",
     "options": [
      "This",
      "That",
      "There",
      "It"
     ],
     "answer": 3,
     "explanation": "진짜 주어 to play ~가 길어서 뒤로 보내고, 앞에 가주어 It을 써요."
    },
    {
     "id": "m2-g01-mc05",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "My plan is ___ English every day.",
     "options": [
      "study",
      "studies",
      "to study",
      "studied"
     ],
     "answer": 2,
     "explanation": "be동사 뒤 보어 자리에 '~하는 것'이 오면 to부정사를 써요."
    },
    {
     "id": "m2-g01-mc06",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "I need some water ___.",
     "options": [
      "to drink",
      "drink",
      "drinking",
      "drank"
     ],
     "answer": 0,
     "explanation": "'마실 물'처럼 명사를 뒤에서 꾸밀 때 to부정사를 써요(형용사적 용법)."
    },
    {
     "id": "m2-g01-mc07",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "He has a lot of homework ___ today.",
     "options": [
      "do",
      "to do",
      "doing",
      "does"
     ],
     "answer": 1,
     "explanation": "'해야 할 숙제'처럼 명사 homework를 뒤에서 꾸미는 to부정사예요."
    },
    {
     "id": "m2-g01-mc08",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "She went to the library ___ some books.",
     "options": [
      "borrow",
      "borrowed",
      "borrows",
      "to borrow"
     ],
     "answer": 3,
     "explanation": "'책을 빌리기 위해' 갔으니 목적을 나타내는 to부정사예요."
    },
    {
     "id": "m2-g01-mc09",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "I was glad ___ my old friend.",
     "options": [
      "meet",
      "to meet",
      "met",
      "meets"
     ],
     "answer": 1,
     "explanation": "glad 뒤의 to부정사는 '~해서 기쁜'처럼 감정의 원인을 나타내요."
    },
    {
     "id": "m2-g01-mc10",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "Do you know how ___ kimchi?",
     "options": [
      "to make",
      "make",
      "making",
      "made"
     ],
     "answer": 0,
     "explanation": "how to + 동사원형은 '~하는 방법'이에요."
    },
    {
     "id": "m2-g01-mc11",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "I need a pen to write ___.",
     "options": [
      "on",
      "in",
      "with",
      "at"
     ],
     "answer": 2,
     "explanation": "'펜을 가지고 쓰다'는 write with a pen이라서 a pen to write with예요."
    },
    {
     "id": "m2-g01-mc12",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "There are many places ___ in Seoul.",
     "options": [
      "visit",
      "visits",
      "to visiting",
      "to visit"
     ],
     "answer": 3,
     "explanation": "'방문할 장소'처럼 명사 places를 뒤에서 꾸미는 to부정사예요."
    },
    {
     "id": "m2-g01-mc13",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "He studied hard ___ the exam.",
     "options": [
      "pass",
      "to pass",
      "passed",
      "passes"
     ],
     "answer": 1,
     "explanation": "'시험에 통과하기 위해' 공부했으니 목적의 to부정사예요."
    },
    {
     "id": "m2-g01-mc14",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "I'm sorry ___ that.",
     "options": [
      "to hear",
      "hear",
      "heard",
      "hears"
     ],
     "answer": 0,
     "explanation": "sorry 뒤의 to부정사는 '~해서 유감인'처럼 감정의 원인이에요."
    },
    {
     "id": "m2-g01-mc15",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "Tell me what ___ next.",
     "options": [
      "do",
      "did",
      "to do",
      "doing"
     ],
     "answer": 2,
     "explanation": "what to + 동사원형은 '무엇을 ~할지'예요."
    },
    {
     "id": "m2-g01-mc16",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "I don't know where ___ the key.",
     "options": [
      "put",
      "to put",
      "putting",
      "puts"
     ],
     "answer": 1,
     "explanation": "where to + 동사원형은 '어디에 ~할지'예요."
    },
    {
     "id": "m2-g01-mc17",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "She promised ___ late again.",
     "options": [
      "not be",
      "to be not",
      "not being",
      "not to be"
     ],
     "answer": 3,
     "explanation": "to부정사의 부정은 to 앞에 not을 써서 not to be예요."
    },
    {
     "id": "m2-g01-mc18",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "It is important ___ breakfast every day.",
     "options": [
      "eat",
      "eats",
      "ate",
      "to eat"
     ],
     "answer": 3,
     "explanation": "가주어 It ~ to부정사 구문이에요. 진짜 주어는 to eat breakfast예요."
    },
    {
     "id": "m2-g01-mc19",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "Would you like something ___?",
     "options": [
      "cold to drink",
      "to drink cold",
      "drink cold",
      "cold drinking"
     ],
     "answer": 0,
     "explanation": "-thing으로 끝나는 말은 형용사가 먼저, to부정사가 뒤에 와요."
    },
    {
     "id": "m2-g01-mc20",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "Minho saved money ___ a new bike.",
     "options": [
      "buy",
      "buys",
      "to buy",
      "to buying"
     ],
     "answer": 2,
     "explanation": "'새 자전거를 사기 위해' 돈을 모았으니 목적의 to부정사예요."
    },
    {
     "id": "m2-g01-mc21",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "The man was surprised ___ the letter.",
     "options": [
      "to read",
      "read",
      "reads",
      "to reading"
     ],
     "answer": 0,
     "explanation": "surprised 뒤의 to부정사는 '~해서 놀란'처럼 감정의 원인이에요."
    },
    {
     "id": "m2-g01-mc22",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "My brother learned ___ when he was six.",
     "options": [
      "swim",
      "to swim",
      "swam",
      "swims"
     ],
     "answer": 1,
     "explanation": "learn 뒤에는 to부정사가 와요. learn to swim은 '수영하는 것을 배우다'예요."
    },
    {
     "id": "m2-g01-mc23",
     "type": "mc",
     "instruction": "다음 문장의 to read와 쓰임이 같은 것을 고르세요.\nI have many books to read.",
     "text": "",
     "options": [
      "I want to read comic books.",
      "She has no time to sleep.",
      "He went to the park to run.",
      "It is easy to cook ramyeon."
     ],
     "answer": 1,
     "explanation": "to read는 books를 꾸미는 형용사적 용법이에요. time을 꾸미는 to sleep도 같아요."
    },
    {
     "id": "m2-g01-mc24",
     "type": "mc",
     "instruction": "다음 문장의 to buy와 쓰임이 같은 것을 고르세요.\nI went to the market to buy some fruit.",
     "text": "",
     "options": [
      "I hope to buy a new phone.",
      "We need a bag to carry the books.",
      "She got up early to catch the first bus.",
      "My wish is to buy a big house."
     ],
     "answer": 2,
     "explanation": "to buy는 '~하기 위해'라는 목적이에요. to catch도 '첫 버스를 타기 위해'라는 목적이에요."
    },
    {
     "id": "m2-g01-mc25",
     "type": "mc",
     "instruction": "다음 문장의 to be와 쓰임이 같은 것을 고르세요.\nHer dream is to be a singer.",
     "text": "",
     "options": [
      "I need a friend to talk with.",
      "To learn Chinese is not easy.",
      "He was happy to win the game.",
      "I came here to see you."
     ],
     "answer": 1,
     "explanation": "to be는 보어(~하는 것)로 쓴 명사적 용법이에요. 주어로 쓴 To learn도 명사적 용법이에요."
    },
    {
     "id": "m2-g01-mc26",
     "type": "mc",
     "instruction": "다음 중 어법상 틀린 문장을 고르세요.",
     "text": "",
     "options": [
      "I want to visit Paris.",
      "She decided to learn the piano.",
      "He hopes seeing you soon.",
      "We plan to have a party."
     ],
     "answer": 2,
     "explanation": "hope 뒤에는 to부정사가 와서 hopes to see가 맞아요."
    },
    {
     "id": "m2-g01-mc27",
     "type": "mc",
     "instruction": "다음 중 어법상 틀린 문장을 고르세요.",
     "text": "",
     "options": [
      "It is easy to make pancakes.",
      "I need something to eat.",
      "She came here to meeting me.",
      "Do you know how to swim?"
     ],
     "answer": 2,
     "explanation": "to 뒤에는 동사원형이 와서 to meet가 맞아요."
    },
    {
     "id": "m2-g01-mc28",
     "type": "mc",
     "instruction": "다음 중 어법상 바른 문장을 고르세요.",
     "text": "",
     "options": [
      "I have nothing do today.",
      "It is fun play soccer.",
      "She went out buy some bread.",
      "He wants to be a cook."
     ],
     "answer": 3,
     "explanation": "want 뒤 to be가 맞아요. 나머지는 nothing to do, to play, to buy처럼 to가 빠졌어요."
    },
    {
     "id": "m2-g01-mc29",
     "type": "mc",
     "instruction": "'나는 너를 다시 만나서 기쁘다.'를 바르게 영작한 것을 고르세요.",
     "text": "",
     "options": [
      "I'm happy meet you again.",
      "I'm happy to meet you again.",
      "I'm happy to meeting you again.",
      "I'm happy for meet you again."
     ],
     "answer": 1,
     "explanation": "감정의 원인 '~해서'는 happy to + 동사원형이에요."
    },
    {
     "id": "m2-g01-mc30",
     "type": "mc",
     "instruction": "두 문장이 같은 뜻이 되도록 빈칸에 알맞은 말을 고르세요.\nI don't know what I should say.",
     "text": "I don't know ___ say.",
     "options": [
      "how to",
      "what to",
      "to what",
      "what for"
     ],
     "answer": 1,
     "explanation": "'무엇을 말해야 할지'는 what to say예요."
    },
    {
     "id": "m2-g01-sa01",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "I hope ___ you again soon. (see)",
     "answers": [
      "to see"
     ],
     "explanation": "hope 뒤에는 to부정사가 와요."
    },
    {
     "id": "m2-g01-sa02",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "We decided ___ the bus to school. (take)",
     "answers": [
      "to take"
     ],
     "explanation": "decide 뒤에는 to부정사가 와요."
    },
    {
     "id": "m2-g01-sa03",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "She went to the store ___ some milk. (buy)",
     "answers": [
      "to buy"
     ],
     "explanation": "'우유를 사기 위해'라는 목적을 to부정사로 나타내요."
    },
    {
     "id": "m2-g01-sa04",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "There is nothing ___ in the fridge. (eat)",
     "answers": [
      "to eat"
     ],
     "explanation": "'먹을 것'처럼 nothing을 뒤에서 꾸미는 to부정사예요."
    },
    {
     "id": "m2-g01-sa05",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "It is hard ___ a new language. (learn)",
     "answers": [
      "to learn"
     ],
     "explanation": "가주어 It ~ to부정사 구문이에요."
    },
    {
     "id": "m2-g01-sa06",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "I was surprised ___ the news. (hear)",
     "answers": [
      "to hear"
     ],
     "explanation": "surprised 뒤의 to부정사는 감정의 원인이에요."
    },
    {
     "id": "m2-g01-sa07",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "My dream is ___ a pilot. (be)",
     "answers": [
      "to be"
     ],
     "explanation": "보어 자리의 '~하는 것'은 to부정사예요."
    },
    {
     "id": "m2-g01-sa08",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "Do you know how ___ this machine? (use)",
     "answers": [
      "to use"
     ],
     "explanation": "how to + 동사원형은 '~하는 방법'이에요."
    },
    {
     "id": "m2-g01-sa09",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "I don't know what ___ for my mom's birthday. (buy)",
     "answers": [
      "to buy"
     ],
     "explanation": "what to + 동사원형은 '무엇을 ~할지'예요."
    },
    {
     "id": "m2-g01-sa10",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "Would you like something ___? (hot, drink를 이용해)",
     "answers": [
      "hot to drink"
     ],
     "explanation": "-thing 뒤에는 형용사가 먼저, 그다음 to부정사가 와요."
    },
    {
     "id": "m2-g01-wr01",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "나는 미래에 과학자가 되고 싶다.",
     "hint": "want, be, a scientist, in the future",
     "modelAnswers": [
      "I want to be a scientist in the future.",
      "In the future, I want to be a scientist.",
      "In the future I want to be a scientist."
     ],
     "explanation": "want 뒤에 to be를 써요."
    },
    {
     "id": "m2-g01-wr02",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "영어를 배우는 것은 재미있다.",
     "hint": "It, fun, learn English",
     "modelAnswers": [
      "It is fun to learn English.",
      "It's fun to learn English."
     ],
     "explanation": "가주어 It을 앞에 두고 진짜 주어 to learn English를 뒤에 써요."
    },
    {
     "id": "m2-g01-wr03",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "그는 시험에 통과하기 위해 열심히 공부했다.",
     "hint": "study hard, pass the test",
     "modelAnswers": [
      "He studied hard to pass the test.",
      "He studied hard in order to pass the test."
     ],
     "explanation": "목적(~하기 위해)은 to부정사로 나타내요. 과거라서 studied예요."
    },
    {
     "id": "m2-g01-wr04",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "나는 읽을 책이 한 권 필요하다.",
     "hint": "need, a book, read",
     "modelAnswers": [
      "I need a book to read."
     ],
     "explanation": "'읽을 책'은 a book 뒤에 to read를 써요."
    },
    {
     "id": "m2-g01-wr05",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "그녀는 그 소식을 듣고 슬펐다.",
     "hint": "sad, hear the news",
     "modelAnswers": [
      "She was sad to hear the news."
     ],
     "explanation": "감정의 원인(~해서)은 sad 뒤에 to부정사를 써요."
    },
    {
     "id": "m2-g01-wr06",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "너는 자전거 타는 법을 아니?",
     "hint": "know, how, ride a bike",
     "modelAnswers": [
      "Do you know how to ride a bike?"
     ],
     "explanation": "'~하는 방법'은 how to + 동사원형이에요."
    },
    {
     "id": "m2-g01-wr07",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "우리는 이번 여름에 제주도를 방문할 계획이다.",
     "hint": "plan, visit Jeju Island, this summer",
     "modelAnswers": [
      "We plan to visit Jeju Island this summer.",
      "We are planning to visit Jeju Island this summer.",
      "We're planning to visit Jeju Island this summer."
     ],
     "explanation": "plan 뒤에는 to부정사가 와요."
    },
    {
     "id": "m2-g01-wr08",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "나는 차가운 마실 것을 원한다.",
     "hint": "want, something cold, drink",
     "modelAnswers": [
      "I want something cold to drink."
     ],
     "explanation": "something 뒤에 형용사 cold, 그다음 to drink 순서예요."
    },
    {
     "id": "m2-g01-wr09",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "그는 다시는 늦지 않겠다고 약속했다.",
     "hint": "promise, not, be late again",
     "modelAnswers": [
      "He promised not to be late again."
     ],
     "explanation": "to부정사의 부정은 not to + 동사원형이에요."
    },
    {
     "id": "m2-g01-wr10",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "나는 무엇을 입어야 할지 모르겠다.",
     "hint": "know, what, wear",
     "modelAnswers": [
      "I don't know what to wear.",
      "I do not know what to wear."
     ],
     "explanation": "'무엇을 ~할지'는 what to + 동사원형이에요."
    }
   ]
  }
 },
 "advanced": {
  "m1-g01": {
   "unitId": "m1-g01",
   "level": "advanced",
   "grade": "중1",
   "title": "be동사 · 고난이도",
   "questions": [
    {
     "id": "m1-g01-amc01",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "The key to the classroom doors ___ on my desk.",
     "options": [
      "is",
      "are",
      "am",
      "be"
     ],
     "answer": 0,
     "explanation": "주어는 doors가 아니라 The key(열쇠 하나)라서 is예요. 빈칸 바로 앞 doors에 속지 마세요.",
     "trap": "빈칸 바로 앞 복수 명사 doors에 맞춰 are를 고르기"
    },
    {
     "id": "m1-g01-amc02",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "The students in my class ___ very kind.",
     "options": [
      "is",
      "are",
      "am",
      "be"
     ],
     "answer": 1,
     "explanation": "주어는 my class가 아니라 The students(복수)라서 are예요.",
     "trap": "빈칸 바로 앞 my class(단수)에 맞춰 is를 고르기"
    },
    {
     "id": "m1-g01-amc03",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "One of my friends ___ from Canada.",
     "options": [
      "are",
      "is",
      "am",
      "be"
     ],
     "answer": 1,
     "explanation": "'one of + 복수 명사'는 '~ 중 한 명'이라 단수예요. 그래서 is를 써요.",
     "trap": "friends(복수)를 주어로 착각해 are를 고르기"
    },
    {
     "id": "m1-g01-amc04",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "My best friend and I ___ in the same class.",
     "options": [
      "am",
      "is",
      "are",
      "be"
     ],
     "answer": 2,
     "explanation": "My best friend and I는 두 사람(복수)이라서 are예요. 바로 앞 I만 보고 am을 쓰면 안 돼요.",
     "trap": "빈칸 바로 앞 I에 맞춰 am을 고르기"
    },
    {
     "id": "m1-g01-amc05",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "There ___ a lot of snow on the road.",
     "options": [
      "are",
      "is",
      "am",
      "be"
     ],
     "answer": 1,
     "explanation": "snow는 셀 수 없는 명사라서 a lot of가 있어도 There is를 써요.",
     "trap": "a lot of(많은)를 보고 복수로 생각해 are를 고르기"
    },
    {
     "id": "m1-g01-amc06",
     "type": "mc",
     "instruction": "빈칸에 들어갈 be동사가 나머지 셋과 다른 것을 고르세요.",
     "text": "",
     "options": [
      "There ___ a lot of juice in the glass.",
      "There ___ some bread on the plate.",
      "There ___ a lot of people in the park.",
      "Everyone in my family ___ tall."
     ],
     "answer": 2,
     "explanation": "people은 -s가 없어도 복수라서 are예요. juice·bread는 셀 수 없어서, Everyone은 단수라서 is예요.",
     "trap": "people이 -s가 없어서 단수로 착각하기, a lot of·some·Everyone을 복수로 착각하기"
    },
    {
     "id": "m1-g01-amc07",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "A: Are you and Mina classmates?\nB: Yes, ___.",
     "options": [
      "we are",
      "I am",
      "we're",
      "you are"
     ],
     "answer": 0,
     "explanation": "you and Mina(너와 미나)는 두 사람이라 we로 대답해요. Yes 대답에서는 we're처럼 줄이지 않아요.",
     "trap": "you를 보고 I로 대답하기, Yes 뒤에 줄임말 we're 쓰기"
    },
    {
     "id": "m1-g01-amc08",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "A: Is there a lot of food in the fridge?\nB: Yes, ___.",
     "options": [
      "there is",
      "there are",
      "it's",
      "there's"
     ],
     "answer": 0,
     "explanation": "Is there ~?에는 there is로 대답해요. food는 셀 수 없고, Yes 대답에서는 there's로 줄이지 않아요.",
     "trap": "a lot of를 보고 there are 고르기, Yes 뒤에 줄임말 there's 쓰기"
    },
    {
     "id": "m1-g01-amc09",
     "type": "mc",
     "instruction": "다음 중 어법상 올바른 문장을 고르세요.",
     "text": "",
     "options": [
      "My glasses is on the table.",
      "Everyone in this room are happy.",
      "There is two bananas on the plate.",
      "Mina and her brother are at the library."
     ],
     "answer": 3,
     "explanation": "Mina and her brother는 복수라서 are가 맞아요. glasses는 복수(are), Everyone은 단수(is), two bananas는 There are예요.",
     "trap": "glasses를 안경 하나라서 단수로, Everyone을 '모두'라서 복수로 착각하기"
    },
    {
     "id": "m1-g01-amc10",
     "type": "mc",
     "instruction": "다음 중 어법상 틀린 문장을 고르세요.",
     "text": "",
     "options": [
      "Is your mom a nurse?",
      "Are there any cookies in the box?",
      "The boys in the picture is my cousins.",
      "My new shoes are too small."
     ],
     "answer": 2,
     "explanation": "주어는 the picture가 아니라 The boys(복수)라서 are를 써야 해요.",
     "trap": "주어 뒤의 in the picture가 길어서 주어를 놓치기"
    },
    {
     "id": "m1-g01-amc11",
     "type": "mc",
     "instruction": "다음 문장을 부정문으로 바르게 바꾼 것을 고르세요.\nMy brother and sister are at school.",
     "text": "",
     "options": [
      "My brother and sister isn't at school.",
      "My brother and sister aren't at school.",
      "My brother and sister don't at school.",
      "My brother and sister not are at school."
     ],
     "answer": 1,
     "explanation": "My brother and sister는 두 사람(복수)이라 are not(aren't)이에요. be동사 문장에는 don't를 쓰지 않아요.",
     "trap": "sister만 보고 isn't, be동사 문장인데 don't 쓰기"
    },
    {
     "id": "m1-g01-amc12",
     "type": "mc",
     "instruction": "다음 문장을 의문문으로 바르게 바꾼 것을 고르세요.\nThere is a big park near your house.",
     "text": "",
     "options": [
      "Are there a big park near your house?",
      "Is there a big park near your house?",
      "Does there is a big park near your house?",
      "Is there a park big near your house?"
     ],
     "answer": 1,
     "explanation": "a big park는 단수라서 Is there ~?예요. 형용사 big은 명사 park 앞에 와요.",
     "trap": "There를 복수 주어로 생각해 Are there, 일반동사처럼 Does 쓰기"
    },
    {
     "id": "m1-g01-asa01",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "The color of the flowers ___ beautiful. (be동사)",
     "answers": [
      "is"
     ],
     "explanation": "주어는 the flowers가 아니라 The color(색깔 하나)라서 is예요.",
     "trap": "빈칸 바로 앞 the flowers(복수)에 맞춰 are 쓰기"
    },
    {
     "id": "m1-g01-asa02",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "My friends and I ___ late for school today. (be동사의 부정형)",
     "answers": [
      "aren't",
      "are not"
     ],
     "explanation": "My friends and I는 복수라서 are not(aren't)이에요. I만 보고 am not을 쓰면 안 돼요.",
     "trap": "빈칸 바로 앞 I에 맞춰 am not 쓰기"
    },
    {
     "id": "m1-g01-asa03",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "___ the boy and the girl in the picture your cousins? (be동사)",
     "answers": [
      "Are"
     ],
     "explanation": "주어 the boy and the girl은 두 사람(복수)이라서 Are로 물어요.",
     "trap": "the boy나 the picture만 보고 Is 쓰기"
    },
    {
     "id": "m1-g01-asa04",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "A: Are there a lot of people at the bus stop?\nB: No, there ___. (be동사의 부정형)",
     "answers": [
      "aren't",
      "are not"
     ],
     "explanation": "people은 복수라서 Are there ~?로 묻고, 부정 대답은 No, there aren't.예요.",
     "trap": "people에 -s가 없어서 단수로 생각해 isn't 쓰기"
    },
    {
     "id": "m1-g01-awr01",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "내 친구와 나는 같은 동아리에 있다.",
     "hint": "My friend and I, in the same club",
     "modelAnswers": [
      "My friend and I are in the same club."
     ],
     "explanation": "My friend and I는 두 사람(복수)이라서 are를 써요.",
     "trap": "바로 앞 I에 맞춰 am 쓰기"
    },
    {
     "id": "m1-g01-awr02",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "이 공원에 있는 나무들은 키가 크지 않다.",
     "hint": "The trees in this park, tall",
     "modelAnswers": [
      "The trees in this park are not tall.",
      "The trees in this park aren't tall."
     ],
     "explanation": "주어는 this park가 아니라 The trees(복수)라서 are not(aren't)이에요.",
     "trap": "주어 뒤의 this park(단수)에 맞춰 isn't 쓰기"
    },
    {
     "id": "m1-g01-awr03",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "그릇에 수프가 많이 있니?",
     "hint": "there, a lot of soup, in the bowl",
     "modelAnswers": [
      "Is there a lot of soup in the bowl?",
      "Is there lots of soup in the bowl?"
     ],
     "explanation": "soup는 셀 수 없는 명사라서 a lot of가 있어도 Is there ~?로 물어요.",
     "trap": "a lot of(많은)를 보고 Are there로 묻기"
    },
    {
     "id": "m1-g01-awr04",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "네 새 청바지는 너무 기니?",
     "hint": "your new jeans, too long",
     "modelAnswers": [
      "Are your new jeans too long?"
     ],
     "explanation": "jeans(청바지)는 한 벌이어도 늘 복수로 써서 Are로 물어요.",
     "trap": "청바지 한 벌이라 단수로 생각해 Is로 묻기"
    }
   ]
  },
  "m1-g02": {
   "unitId": "m1-g02",
   "level": "advanced",
   "grade": "중1",
   "title": "일반동사 현재형 · 고난이도",
   "questions": [
    {
     "id": "m1-g02-amc01",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "Each room in this hotel ___ a TV.",
     "options": [
      "have",
      "has",
      "haves",
      "having"
     ],
     "answer": 1,
     "explanation": "each(각각의) 뒤에는 단수 명사가 와서 동사도 3인칭 단수 has를 써요.",
     "trap": "'방마다'를 여러 개로 생각해 have 고르기, haves 같은 없는 모양"
    },
    {
     "id": "m1-g02-amc02",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "The boy between the two girls ___ English very well.",
     "options": [
      "speak",
      "speaks",
      "speaking",
      "is speak"
     ],
     "answer": 1,
     "explanation": "주어는 the two girls가 아니라 The boy(단수)라서 speaks예요.",
     "trap": "빈칸 바로 앞 the two girls(복수)에 맞춰 speak 고르기"
    },
    {
     "id": "m1-g02-amc03",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "My uncle and my aunt ___ in Busan.",
     "options": [
      "lives",
      "live",
      "living",
      "is live"
     ],
     "answer": 1,
     "explanation": "My uncle and my aunt는 두 사람(복수)이라 -s를 붙이지 않은 live예요.",
     "trap": "빈칸 바로 앞 my aunt(단수)에 맞춰 lives 고르기"
    },
    {
     "id": "m1-g02-amc04",
     "type": "mc",
     "instruction": "다음 중 3인칭 단수 현재형이 둘 다 바른 것을 고르세요.",
     "text": "",
     "options": [
      "buy - buys, fly - flies",
      "stay - staies, try - tries",
      "enjoy - enjoys, carry - carrys",
      "pay - paies, worry - worries"
     ],
     "answer": 0,
     "explanation": "모음+y(buy, stay, enjoy, pay)는 s만, 자음+y(fly, try, carry, worry)는 y를 i로 바꾸고 es예요.",
     "trap": "모음+y와 자음+y를 헷갈려 staies·paies·carrys로 쓰기"
    },
    {
     "id": "m1-g02-amc05",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "Does she ___ her homework after school?",
     "options": [
      "does",
      "do",
      "doing",
      "to do"
     ],
     "answer": 1,
     "explanation": "Does 뒤에는 동사원형이 와요. 여기서 do는 '(숙제를) 하다'라는 일반동사라서 do 그대로 써요.",
     "trap": "앞의 Does를 따라 does를 한 번 더 쓰기"
    },
    {
     "id": "m1-g02-amc06",
     "type": "mc",
     "instruction": "다음 중 어법상 올바른 문장을 고르세요.",
     "text": "",
     "options": [
      "Does your sister happy today?",
      "Is your brother like soccer?",
      "My uncle doesn't has a car.",
      "Do your parents work on Saturdays?"
     ],
     "answer": 3,
     "explanation": "your parents는 복수라 Do로 묻고 work는 원형이에요. happy 앞엔 Is, like 앞엔 Does, doesn't 뒤엔 have예요.",
     "trap": "보기1 happy(형용사) 앞인데 Does 쓰기(→Is), 보기2 일반동사 like인데 Is 쓰기(→Does), 보기3 doesn't 뒤에 has 쓰기(→have)"
    },
    {
     "id": "m1-g02-amc07",
     "type": "mc",
     "instruction": "다음 중 어법상 틀린 문장을 고르세요.",
     "text": "",
     "options": [
      "My dog and cat don't sleep in my room.",
      "He doesn't do his homework at night.",
      "She watches TV and studies after dinner.",
      "Jun fixs bikes in his free time."
     ],
     "answer": 3,
     "explanation": "x로 끝나는 fix는 es를 붙여 fixes예요. dog and cat은 복수라 don't가 맞고, doesn't do도 맞는 표현이에요.",
     "trap": "doesn't do를 틀렸다고 생각하기, fix에 s만 붙이기"
    },
    {
     "id": "m1-g02-amc08",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "A: Do you and your brother walk to school?\nB: Yes, ___.",
     "options": [
      "we do",
      "I do",
      "we are",
      "he does"
     ],
     "answer": 0,
     "explanation": "you and your brother(너와 네 형)는 두 사람이라 we로, Do로 물었으니 do로 대답해요.",
     "trap": "you를 보고 I로 대답하기, 일반동사 질문에 be동사로 대답하기"
    },
    {
     "id": "m1-g02-amc09",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "A: Does your brother like math?\nB: No, he doesn't. He ___ science.",
     "options": [
      "like",
      "likes",
      "liking",
      "is like"
     ],
     "answer": 1,
     "explanation": "He likes science.는 긍정문이라 3인칭 단수 likes예요. 앞 문장의 doesn't는 여기까지 이어지지 않아요.",
     "trap": "앞 문장 doesn't에 이끌려 동사원형 like 고르기"
    },
    {
     "id": "m1-g02-amc10",
     "type": "mc",
     "instruction": "빈칸에 들어갈 말이 나머지 셋과 다른 것을 고르세요.",
     "text": "",
     "options": [
      "___ your parents speak English?",
      "___ Mina and Jisu go to the same school?",
      "___ everyone in your family like pizza?",
      "___ you and your friends play games?"
     ],
     "answer": 2,
     "explanation": "everyone은 단수라서 Does예요. 나머지는 모두 복수 주어라서 Do예요.",
     "trap": "everyone을 '모두'라서 복수로 생각하기, and로 이은 주어를 단수로 생각하기"
    },
    {
     "id": "m1-g02-amc11",
     "type": "mc",
     "instruction": "다음 문장을 의문문으로 바르게 바꾼 것을 고르세요.\nYour aunt has a big dog.",
     "text": "",
     "options": [
      "Does your aunt has a big dog?",
      "Does your aunt have a big dog?",
      "Do your aunt have a big dog?",
      "Is your aunt have a big dog?"
     ],
     "answer": 1,
     "explanation": "Does로 물으면 동사는 원형이 돼서 has가 have로 바뀌어요.",
     "trap": "Does를 붙이고도 has를 그대로 두기"
    },
    {
     "id": "m1-g02-amc12",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "Mina's brothers ___ soccer after school.",
     "options": [
      "plays",
      "play",
      "playing",
      "is play"
     ],
     "answer": 1,
     "explanation": "주어는 Mina가 아니라 Mina's brothers(미나의 오빠들, 복수)라서 play예요.",
     "trap": "Mina's를 보고 주어를 Mina(단수)로 착각해 plays 고르기"
    },
    {
     "id": "m1-g02-asa01",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "My mom ___ about me every day. (worry)",
     "answers": [
      "worries"
     ],
     "explanation": "worry는 자음+y로 끝나서 y를 i로 바꾸고 es를 붙여 worries예요.",
     "trap": "worrys처럼 s만 붙이기"
    },
    {
     "id": "m1-g02-asa02",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "Tom ___ at his grandma's house on weekends. (stay)",
     "answers": [
      "stays"
     ],
     "explanation": "stay는 모음+y로 끝나서 s만 붙여 stays예요.",
     "trap": "study처럼 생각해 staies로 쓰기"
    },
    {
     "id": "m1-g02-asa03",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "Each child ___ home at three o'clock. (go)",
     "answers": [
      "goes"
     ],
     "explanation": "each 뒤는 단수라서 3인칭 단수이고, o로 끝나는 go는 es를 붙여 goes예요.",
     "trap": "'아이들마다'를 복수로 생각해 go 쓰기, gos로 쓰기"
    },
    {
     "id": "m1-g02-asa04",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "My friends and I ___ to the park on Sundays. (not, go)",
     "answers": [
      "don't go",
      "do not go"
     ],
     "explanation": "My friends and I는 복수라서 don't를 쓰고, 그 뒤에는 동사원형 go가 와요.",
     "trap": "바로 앞 I만 보고 am not 쓰기, doesn't 쓰기"
    },
    {
     "id": "m1-g02-awr01",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "우리 학교의 모든 학생은 영어를 공부한다.",
     "hint": "Every student, study, English",
     "modelAnswers": [
      "Every student in our school studies English.",
      "Every student in my school studies English."
     ],
     "explanation": "every 뒤는 단수라서 3인칭 단수예요. study는 자음+y라서 studies로 써요.",
     "trap": "'모든'을 복수로 생각해 study 쓰기, studys로 쓰기"
    },
    {
     "id": "m1-g02-awr02",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "아들이 셋 있는 그 남자는 큰 차를 가지고 있다.",
     "hint": "The man with three sons, have, a big car",
     "modelAnswers": [
      "The man with three sons has a big car."
     ],
     "explanation": "주어는 three sons가 아니라 The man(단수)이라서 has를 써요.",
     "trap": "바로 앞 three sons(복수)에 맞춰 have 쓰기"
    },
    {
     "id": "m1-g02-awr03",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "너와 네 여동생은 같은 방을 쓰니?",
     "hint": "you and your sister, use, the same room",
     "modelAnswers": [
      "Do you and your sister use the same room?",
      "Do you and your little sister use the same room?",
      "Do you and your younger sister use the same room?",
      "Do you and your sister share the same room?"
     ],
     "explanation": "you and your sister는 복수라서 Do로 묻고, Do 뒤에는 동사원형 use를 써요.",
     "trap": "be동사로 Are you ~ use? 만들기, sister를 보고 Does 쓰기"
    },
    {
     "id": "m1-g02-awr04",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "우리 할머니는 휴대 전화를 가지고 계시지 않다.",
     "hint": "My grandma, have, a cell phone",
     "modelAnswers": [
      "My grandma doesn't have a cell phone.",
      "My grandma does not have a cell phone.",
      "My grandmother doesn't have a cell phone.",
      "My grandmother does not have a cell phone."
     ],
     "explanation": "주어가 3인칭 단수라 doesn't를 쓰고, doesn't 뒤에는 has가 아니라 have를 써요.",
     "trap": "doesn't has처럼 has를 그대로 쓰기"
    }
   ]
  },
  "m1-g03": {
   "unitId": "m1-g03",
   "level": "advanced",
   "grade": "중1",
   "title": "명사와 관사 · 고난이도",
   "questions": [
    {
     "id": "m1-g03-amc01",
     "type": "mc",
     "instruction": "다음 중 관사가 바르게 쓰인 것을 고르세요.",
     "text": "",
     "options": [
      "a hour",
      "an uniform",
      "a useful book",
      "an university"
     ],
     "answer": 2,
     "explanation": "a/an은 철자가 아니라 첫소리로 정해요. useful·uniform·university는 [유] 소리라 a, hour는 [아] 소리라 an이에요.",
     "trap": "u·h 철자만 보고 an/a를 고르기"
    },
    {
     "id": "m1-g03-amc02",
     "type": "mc",
     "instruction": "빈칸에 들어갈 말이 나머지 셋과 다른 것을 고르세요.",
     "text": "",
     "options": [
      "I walk for ___ hour every day.",
      "She has ___ uncle in Canada.",
      "He is ___ honest man.",
      "We need ___ uniform for the club."
     ],
     "answer": 3,
     "explanation": "uniform은 [유] 소리라 a예요. hour·honest는 h가 소리 나지 않아 [아] 소리로, uncle은 [어] 소리로 시작해서 an이에요.",
     "trap": "u로 시작하는 uniform에 an, h로 시작하는 hour·honest에 a 쓰기"
    },
    {
     "id": "m1-g03-amc03",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "I need some ___ about this city.",
     "options": [
      "informations",
      "information",
      "an information",
      "a information"
     ],
     "answer": 1,
     "explanation": "information은 셀 수 없는 명사라서 a/an도 붙이지 않고 -s도 붙이지 않아요.",
     "trap": "some을 보고 복수형 informations 고르기"
    },
    {
     "id": "m1-g03-amc04",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "Two bottles of juice ___ in the fridge.",
     "options": [
      "is",
      "are",
      "am",
      "be"
     ],
     "answer": 1,
     "explanation": "juice는 셀 수 없지만 주어는 Two bottles(병 두 개, 복수)라서 are예요.",
     "trap": "셀 수 없는 juice만 보고 is 고르기"
    },
    {
     "id": "m1-g03-amc05",
     "type": "mc",
     "instruction": "다음 중 단수형과 복수형이 둘 다 바르게 짝지어진 것을 고르세요.",
     "text": "",
     "options": [
      "potato - potatoes, piano - pianos",
      "photo - photoes, tomato - tomatoes",
      "leaf - leafs, knife - knives",
      "tooth - teeth, child - childs"
     ],
     "answer": 0,
     "explanation": "potato·tomato는 -es, piano·photo는 예외로 -s만 붙여요. leaf는 leaves, child는 children이에요.",
     "trap": "o로 끝나면 늘 -es라고 생각하기(photoes), -f를 -ves로 안 바꾸기, child에 -s 붙이기"
    },
    {
     "id": "m1-g03-amc06",
     "type": "mc",
     "instruction": "빈칸에 관사(a, an, the)가 꼭 들어가야 하는 문장을 고르세요.",
     "text": "",
     "options": [
      "We play ___ basketball after school.",
      "I have ___ dinner at seven.",
      "She goes to work by ___ taxi.",
      "My brother plays ___ drums in his free time."
     ],
     "answer": 3,
     "explanation": "악기 앞에는 the를 써요(play the drums). 운동, 식사, by + 교통수단 앞에는 관사를 쓰지 않아요.",
     "trap": "운동·악기를 똑같이 생각하기, by the taxi·have the dinner처럼 관사 붙이기"
    },
    {
     "id": "m1-g03-amc07",
     "type": "mc",
     "instruction": "다음 중 어법상 틀린 문장을 고르세요.",
     "text": "",
     "options": [
      "I drink a glass of milk every morning.",
      "There are two pieces of bread on the plate.",
      "I have a lot of homeworks today.",
      "The sun is very hot today."
     ],
     "answer": 2,
     "explanation": "homework(숙제)는 셀 수 없는 명사라서 -s를 붙이지 않아요. a lot of homework가 맞아요.",
     "trap": "a lot of를 보고 homework에 -s 붙이기"
    },
    {
     "id": "m1-g03-amc08",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "The bread on the plates ___ fresh.",
     "options": [
      "are",
      "is",
      "am",
      "be"
     ],
     "answer": 1,
     "explanation": "주어는 the plates가 아니라 The bread예요. bread는 셀 수 없는 명사라서 is를 써요.",
     "trap": "빈칸 바로 앞 the plates(복수)에 맞춰 are 고르기"
    },
    {
     "id": "m1-g03-amc09",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "It is ___ old uniform.",
     "options": [
      "a",
      "an",
      "two",
      "many"
     ],
     "answer": 1,
     "explanation": "관사는 바로 뒤 단어의 첫소리로 정해요. 바로 뒤가 old[오]라서 an이에요.",
     "trap": "명사 uniform만 보고 a 고르기"
    },
    {
     "id": "m1-g03-amc10",
     "type": "mc",
     "instruction": "다음 중 어법상 올바른 문장을 고르세요.",
     "text": "",
     "options": [
      "The womans in the picture are my aunts.",
      "There are three fishs in the pond.",
      "The children in my class like science.",
      "My dog has white tooths."
     ],
     "answer": 2,
     "explanation": "children은 child의 복수형이라 like가 맞아요. women, fish(복수도 fish), teeth가 바른 모양이에요.",
     "trap": "불규칙 복수형에 -s 붙이기(womans, fishs, tooths)"
    },
    {
     "id": "m1-g03-amc11",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "Every ___ in this school wears a uniform.",
     "options": [
      "students",
      "student",
      "a student",
      "the students"
     ],
     "answer": 1,
     "explanation": "every 뒤에는 관사 없이 단수 명사가 와요. 그래서 동사도 wears예요.",
     "trap": "'모든'이라서 복수형 students 고르기, every 뒤에 a를 또 붙이기"
    },
    {
     "id": "m1-g03-amc12",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "Her hair ___ very long.",
     "options": [
      "are",
      "is",
      "am",
      "be"
     ],
     "answer": 1,
     "explanation": "머리카락 전체를 말하는 hair는 셀 수 없는 명사로 써서 is예요.",
     "trap": "머리카락이 많으니 복수로 생각해 are 고르기"
    },
    {
     "id": "m1-g03-asa01",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "Two ___ of water are on the table. (glass)",
     "answers": [
      "glasses"
     ],
     "explanation": "glass는 s로 끝나서 -es를 붙여 glasses예요. water는 셀 수 없어서 잔을 복수로 세요.",
     "trap": "glasss처럼 s만 붙이기, waters로 쓰기"
    },
    {
     "id": "m1-g03-asa02",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "There are a lot of ___ on the ground. (leaf)",
     "answers": [
      "leaves"
     ],
     "explanation": "-f로 끝나는 leaf는 f를 v로 바꾸고 -es를 붙여 leaves예요.",
     "trap": "leafs처럼 s만 붙이기"
    },
    {
     "id": "m1-g03-asa03",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "This is ___ useful map. (알맞은 관사)",
     "answers": [
      "a"
     ],
     "explanation": "useful은 u로 시작하지만 [유] 소리라서 a를 써요.",
     "trap": "u 철자만 보고 an 쓰기"
    },
    {
     "id": "m1-g03-asa04",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "My mom buys five ___ every week. (potato)",
     "answers": [
      "potatoes"
     ],
     "explanation": "자음 + o로 끝나는 potato는 -es를 붙여 potatoes예요.",
     "trap": "potatos처럼 s만 붙이기"
    },
    {
     "id": "m1-g03-awr01",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "나는 매일 아침 물 두 병을 마신다.",
     "hint": "two bottles, water, every morning",
     "modelAnswers": [
      "I drink two bottles of water every morning."
     ],
     "explanation": "water는 셀 수 없어서 bottle(병)을 복수로 세요. two bottles of water가 맞아요.",
     "trap": "two bottles of waters처럼 water에 -s 붙이기, two bottle 쓰기"
    },
    {
     "id": "m1-g03-awr02",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "그는 한 시간 동안 피아노를 친다.",
     "hint": "play, piano, for, hour",
     "modelAnswers": [
      "He plays the piano for an hour.",
      "He plays the piano for one hour."
     ],
     "explanation": "악기 앞에는 the를 써요. hour는 h 소리가 안 나서 an hour예요.",
     "trap": "play piano처럼 the 빼기, a hour 쓰기"
    },
    {
     "id": "m1-g03-awr03",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "우리는 버스를 타고 학교에 가고, 점심을 함께 먹는다.",
     "hint": "go to school, bus, have, lunch, together",
     "modelAnswers": [
      "We go to school by bus and have lunch together.",
      "We go to school by bus and eat lunch together."
     ],
     "explanation": "by + 교통수단(by bus)과 식사(have lunch) 앞에는 관사를 쓰지 않아요.",
     "trap": "by the bus, have a lunch처럼 관사 붙이기"
    },
    {
     "id": "m1-g03-awr04",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "그 정보는 아주 유용하다.",
     "hint": "information, useful",
     "modelAnswers": [
      "The information is very useful.",
      "That information is very useful."
     ],
     "explanation": "information은 셀 수 없는 명사라서 is를 쓰고 -s를 붙이지 않아요.",
     "trap": "informations are처럼 복수로 쓰기"
    }
   ]
  },
  "m1-g04": {
   "unitId": "m1-g04",
   "level": "advanced",
   "grade": "중1",
   "title": "대명사 · 고난이도",
   "questions": [
    {
     "id": "m1-g04-amc01",
     "type": "mc",
     "instruction": "빈칸에 들어갈 말이 나머지 셋과 다른 것을 고르세요.",
     "text": "",
     "options": [
      "___ is very hot today.",
      "___ is ten o'clock now.",
      "___ is Saturday today.",
      "The baby bird is in ___ nest."
     ],
     "answer": 3,
     "explanation": "날씨·시간·요일은 비인칭 주어 It, 둥지 앞은 소유격 its예요.",
     "trap": "its(그것의)와 it·it's를 같은 말로 생각하기"
    },
    {
     "id": "m1-g04-amc02",
     "type": "mc",
     "instruction": "다음 중 어법상 틀린 문장을 고르세요.",
     "text": "",
     "options": [
      "These are my sister's dolls.",
      "Those boxes are very heavy.",
      "This cookies are delicious.",
      "That is our new teacher."
     ],
     "answer": 2,
     "explanation": "cookies는 복수라서 This가 아니라 These를 써야 해요. this·that은 단수, these·those는 복수예요.",
     "trap": "복수 명사 앞에 단수 This 쓰기"
    },
    {
     "id": "m1-g04-amc03",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "This present is for you and ___. (나)",
     "options": [
      "I",
      "me",
      "my",
      "mine"
     ],
     "answer": 1,
     "explanation": "for(~을 위해) 뒤에는 목적격이 와요. you and 뒤라도 I가 아니라 me예요.",
     "trap": "and 뒤라서 주격 I를 고르기"
    },
    {
     "id": "m1-g04-amc04",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "Your hair is long, but ___ is short. (그녀의 것)",
     "options": [
      "her",
      "she",
      "hers",
      "she's"
     ],
     "answer": 2,
     "explanation": "'그녀의 것'은 소유대명사 hers예요. her는 뒤에 명사가 있어야 해요(her hair).",
     "trap": "her(그녀의)와 hers(그녀의 것)를 헷갈리기"
    },
    {
     "id": "m1-g04-amc05",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "My parents love ___ garden.",
     "options": [
      "there",
      "their",
      "they're",
      "them"
     ],
     "answer": 1,
     "explanation": "'그들의'는 their예요. there(거기)와 they're(they are)는 소리만 같아요.",
     "trap": "소리가 같은 there·they're 고르기"
    },
    {
     "id": "m1-g04-amc06",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "These are not your socks. Yours ___ in the drawer.",
     "options": [
      "is",
      "are",
      "am",
      "be"
     ],
     "answer": 1,
     "explanation": "Yours는 '너의 양말들'을 뜻해서 복수예요. 그래서 are를 써요.",
     "trap": "Yours를 한 단어라서 단수로 생각해 is 고르기"
    },
    {
     "id": "m1-g04-amc07",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "I have two new books. I like ___ a lot.",
     "options": [
      "it",
      "them",
      "they",
      "their"
     ],
     "answer": 1,
     "explanation": "two new books(복수)를 받는 목적격은 them이에요. 물건이라도 여러 개면 it이 아니에요.",
     "trap": "물건이라서 it 고르기, 주격 they 고르기"
    },
    {
     "id": "m1-g04-amc08",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "The trees lose ___ leaves in fall.",
     "options": [
      "its",
      "their",
      "it's",
      "they"
     ],
     "answer": 1,
     "explanation": "The trees는 복수라서 '그것들의'인 their를 써요.",
     "trap": "나무는 물건이라 its 고르기"
    },
    {
     "id": "m1-g04-amc09",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "A: Is this your umbrella?\nB: No, it isn't. ___ is over there. (내 것)",
     "options": [
      "My",
      "Mine",
      "Me",
      "I"
     ],
     "answer": 1,
     "explanation": "'내 것'은 mine이에요. 문장 맨 앞이라 Mine으로 써요. My는 뒤에 명사가 있어야 해요.",
     "trap": "My와 Mine을 헷갈리기"
    },
    {
     "id": "m1-g04-amc10",
     "type": "mc",
     "instruction": "다음 중 어법상 올바른 문장을 고르세요.",
     "text": "",
     "options": [
      "Him is my best friend.",
      "This book is her.",
      "Mina and he are in the same class.",
      "Please tell they the news."
     ],
     "answer": 2,
     "explanation": "주어 자리에는 주격(he), '그녀의 것'은 hers, tell 뒤에는 목적격(them)을 써요.",
     "trap": "and 뒤 주어를 목적격 him으로 바꿔 생각하기"
    },
    {
     "id": "m1-g04-amc11",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "Mina and Jisu are sisters. ___ mom is a doctor.",
     "options": [
      "Her",
      "Their",
      "They're",
      "Theirs"
     ],
     "answer": 1,
     "explanation": "Mina and Jisu 두 사람의 엄마라서 their를 써요.",
     "trap": "바로 앞 Jisu(한 사람)에 맞춰 Her 고르기"
    },
    {
     "id": "m1-g04-amc12",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "___ water is very cold. (이)",
     "options": [
      "This",
      "These",
      "Those",
      "They"
     ],
     "answer": 0,
     "explanation": "water는 셀 수 없어서 단수로 써요. 그래서 '이'는 This예요.",
     "trap": "물은 양이 많으니 복수로 생각해 These 고르기"
    },
    {
     "id": "m1-g04-asa01",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "My sister and I share a room. It is ___ room. (우리의)",
     "answers": [
      "our"
     ],
     "explanation": "'우리의'는 소유격 our예요. 뒤에 room이 있어서 ours가 아니에요.",
     "trap": "ours(우리의 것)나 we 쓰기"
    },
    {
     "id": "m1-g04-asa02",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "This is not your umbrella. ___ is blue. (너의 것)",
     "answers": [
      "Yours"
     ],
     "explanation": "'너의 것'은 소유대명사 yours예요. 뒤에 명사가 없어서 your가 아니에요.",
     "trap": "your(너의)를 쓰기"
    },
    {
     "id": "m1-g04-asa03",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "The tree is very old. ___ leaves are yellow. (그것의)",
     "answers": [
      "Its"
     ],
     "explanation": "'그것의'는 its예요. it's는 it is의 줄임말이라 여기에 쓸 수 없어요.",
     "trap": "it's(it is)를 쓰기"
    },
    {
     "id": "m1-g04-asa04",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "I don't know those girls. Do you know ___? (그들을)",
     "answers": [
      "them"
     ],
     "explanation": "know 뒤 '그들을'은 목적격 them이에요.",
     "trap": "앞의 those를 따라 쓰기, 주격 they 쓰기"
    },
    {
     "id": "m1-g04-awr01",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "이 신발은 너의 것이니?",
     "hint": "shoes, yours",
     "modelAnswers": [
      "Are these shoes yours?",
      "Are these yours?"
     ],
     "explanation": "shoes는 복수라서 these와 Are를 써요. '너의 것'은 yours예요.",
     "trap": "Is this shoes ~?처럼 단수로 쓰기, your 쓰기"
    },
    {
     "id": "m1-g04-awr02",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "그 새들은 자기 둥지에 있다.",
     "hint": "The birds, in, nests",
     "modelAnswers": [
      "The birds are in their nests.",
      "The birds are in their nest."
     ],
     "explanation": "The birds는 복수라서 their를 써요. are도 복수 주어에 맞춰요.",
     "trap": "새는 동물이라 its 쓰기, is 쓰기"
    },
    {
     "id": "m1-g04-awr03",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "미나와 그는 내 가장 친한 친구들이다.",
     "hint": "Mina, he, best friends",
     "modelAnswers": [
      "Mina and he are my best friends.",
      "He and Mina are my best friends."
     ],
     "explanation": "주어 자리라서 주격 he를 써요. 두 사람이라 are예요.",
     "trap": "Mina and him처럼 목적격 쓰기"
    },
    {
     "id": "m1-g04-awr04",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "지금 밖은 춥고 어둡다.",
     "hint": "cold, dark, outside",
     "modelAnswers": [
      "It is cold and dark outside now.",
      "It's cold and dark outside now.",
      "It is cold and dark outside.",
      "It's cold and dark outside."
     ],
     "explanation": "날씨나 밝기를 말할 때는 뜻이 없는 주어 It을 써요.",
     "trap": "주어 없이 Is cold ~ 쓰기, This/That을 주어로 쓰기"
    }
   ]
  },
  "m1-g05": {
   "unitId": "m1-g05",
   "level": "advanced",
   "grade": "중1",
   "title": "형용사와 부사 · 고난이도",
   "questions": [
    {
     "id": "m1-g05-amc01",
     "type": "mc",
     "instruction": "다음 중 부사를 고르세요.",
     "text": "",
     "options": [
      "friendly",
      "lovely",
      "ugly",
      "slowly"
     ],
     "answer": 3,
     "explanation": "slowly만 부사예요. friendly·lovely·ugly는 -ly로 끝나도 형용사예요(a friendly boy).",
     "trap": "-ly로 끝나면 모두 부사라고 생각하기"
    },
    {
     "id": "m1-g05-amc02",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "He works ___, so he is tired every evening. (열심히)",
     "options": [
      "hardly",
      "hard",
      "hardy",
      "hards"
     ],
     "answer": 1,
     "explanation": "'열심히'는 hard예요. hardly는 '거의 ~않다'라는 전혀 다른 뜻이에요.",
     "trap": "부사니까 -ly를 붙여 hardly 고르기"
    },
    {
     "id": "m1-g05-amc03",
     "type": "mc",
     "instruction": "다음 중 어법상 올바른 문장을 고르세요.",
     "text": "",
     "options": [
      "Mina always walks to school.",
      "Mina walks always to school.",
      "Mina always walk to school.",
      "Mina is always walks to school."
     ],
     "answer": 0,
     "explanation": "빈도부사는 일반동사 앞에 와요. 주어가 3인칭 단수라 walks예요.",
     "trap": "빈도부사를 동사 뒤에 두기, always 뒤라고 동사원형 쓰기, is를 넣기"
    },
    {
     "id": "m1-g05-amc04",
     "type": "mc",
     "instruction": "빈칸에 들어갈 be동사가 나머지 셋과 다른 것을 고르세요.",
     "text": "",
     "options": [
      "There ___ a few apples in the box.",
      "There ___ many people in the room.",
      "There ___ a little water in the glass.",
      "There ___ some eggs in the fridge."
     ],
     "answer": 2,
     "explanation": "a little 뒤의 water는 셀 수 없어서 is예요. 나머지는 복수 명사라 are예요.",
     "trap": "'조금'이라는 뜻만 보고 a few와 a little을 같게 생각하기"
    },
    {
     "id": "m1-g05-amc05",
     "type": "mc",
     "instruction": "다음 중 어법상 틀린 문장을 고르세요.",
     "text": "",
     "options": [
      "I need a little sugar.",
      "He has a few good friends.",
      "There is a little bread on the table.",
      "She drinks a few water every day."
     ],
     "answer": 3,
     "explanation": "water는 셀 수 없는 명사라서 a few가 아니라 a little을 써요.",
     "trap": "a few와 a little을 '조금'이라는 뜻으로만 생각하기"
    },
    {
     "id": "m1-g05-amc06",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "There aren't ___ chairs in this room.",
     "options": [
      "some",
      "any",
      "much",
      "a little"
     ],
     "answer": 1,
     "explanation": "부정문에는 any를 써요. chairs는 셀 수 있어서 much·a little도 쓸 수 없어요.",
     "trap": "부정문에 some 쓰기, 셀 수 있는 명사에 much 쓰기"
    },
    {
     "id": "m1-g05-amc07",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "Be ___! The floor is wet.",
     "options": [
      "careful",
      "carefully",
      "care",
      "carefulness"
     ],
     "answer": 0,
     "explanation": "be 뒤에는 상태를 말하는 형용사가 와요. Be careful!(조심해!)이 맞아요.",
     "trap": "조심해서 '행동하라'는 뜻이라 부사 carefully 고르기"
    },
    {
     "id": "m1-g05-amc08",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "He goes to bed ___ on weekends. (늦게)",
     "options": [
      "lately",
      "late",
      "lateness",
      "lated"
     ],
     "answer": 1,
     "explanation": "'늦게'는 형용사와 모양이 같은 부사 late예요. lately는 '최근에'라는 다른 뜻이에요.",
     "trap": "부사니까 -ly를 붙여 lately 고르기"
    },
    {
     "id": "m1-g05-amc09",
     "type": "mc",
     "instruction": "다음 중 어법상 틀린 문장을 고르세요.",
     "text": "",
     "options": [
      "He is a good swimmer.",
      "He swims well.",
      "She speaks English good.",
      "The weather is good today."
     ],
     "answer": 2,
     "explanation": "speaks(동사)를 꾸미는 말은 부사라서 good이 아니라 well을 써요.",
     "trap": "'잘'이라는 뜻이라 형용사 good을 동사 뒤에 쓰기"
    },
    {
     "id": "m1-g05-amc10",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "A few students ___ in the classroom.",
     "options": [
      "is",
      "are",
      "am",
      "be"
     ],
     "answer": 1,
     "explanation": "a few students는 '몇 명의 학생들', 복수라서 are예요.",
     "trap": "'적은'이라는 뜻만 보고 단수 is 고르기"
    },
    {
     "id": "m1-g05-amc11",
     "type": "mc",
     "instruction": "다음 중 형용사와 부사가 둘 다 바르게 짝지어진 것을 고르세요.",
     "text": "",
     "options": [
      "easy - easily, gentle - gently",
      "happy - happyly, simple - simply",
      "busy - busily, true - truely",
      "heavy - heavily, terrible - terribley"
     ],
     "answer": 0,
     "explanation": "자음+y는 y를 i로 바꾸고 ly(easily), -le는 e를 y로 바꿔요(gently). true는 truly예요.",
     "trap": "자음+y에 그냥 ly 붙이기(happyly), -le·-e에 ly를 그대로 붙이기(terribley, truely)"
    },
    {
     "id": "m1-g05-amc12",
     "type": "mc",
     "instruction": "다음 중 어법상 올바른 문장을 고르세요.",
     "text": "",
     "options": [
      "Do you usually walk to school?",
      "Usually do you walk to school?",
      "Do usually you walk to school?",
      "Do you walk usually to school?"
     ],
     "answer": 0,
     "explanation": "의문문에서도 빈도부사는 일반동사(walk) 바로 앞에 와요.",
     "trap": "빈도부사를 문장 맨 앞이나 주어 앞, 동사 뒤에 두기"
    },
    {
     "id": "m1-g05-asa01",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "My sister ___ her room. (often, clean을 알맞은 순서와 형태로)",
     "answers": [
      "often cleans"
     ],
     "explanation": "빈도부사 often은 일반동사 앞에 오고, 주어가 3인칭 단수라 cleans예요.",
     "trap": "cleans often처럼 동사 뒤에 두기, often clean처럼 -s 빼기"
    },
    {
     "id": "m1-g05-asa02",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "Please close the door ___. (gentle)",
     "answers": [
      "gently"
     ],
     "explanation": "-le로 끝나는 형용사는 e를 y로 바꿔 부사를 만들어요. gentle → gently예요.",
     "trap": "gentlely처럼 ly를 그대로 붙이기"
    },
    {
     "id": "m1-g05-asa03",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "I have ___ questions for you. (a few / a little 중 하나)",
     "answers": [
      "a few"
     ],
     "explanation": "questions는 셀 수 있는 명사의 복수라서 a few를 써요.",
     "trap": "'조금'이라는 뜻만 보고 a little 쓰기"
    },
    {
     "id": "m1-g05-asa04",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "She is a very ___ person. (friend를 형용사로)",
     "answers": [
      "friendly"
     ],
     "explanation": "friend의 형용사는 friendly(친절한)예요. -ly로 끝나지만 형용사예요.",
     "trap": "friendlily처럼 부사로 바꾸기, friend를 그대로 쓰기"
    },
    {
     "id": "m1-g05-awr01",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "그녀는 보통 일요일에 늦게 일어난다.",
     "hint": "usually, get up, late, Sundays",
     "modelAnswers": [
      "She usually gets up late on Sundays.",
      "She usually wakes up late on Sundays.",
      "She usually gets up late on Sunday."
     ],
     "explanation": "usually는 일반동사 앞, 주어가 3인칭 단수라 gets, '늦게'는 late예요.",
     "trap": "lately 쓰기, usually를 동사 뒤에 두기, get에 -s 빼기"
    },
    {
     "id": "m1-g05-awr02",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "나는 이 도시에 친구가 몇 명 있다.",
     "hint": "a few, friends, this city",
     "modelAnswers": [
      "I have a few friends in this city."
     ],
     "explanation": "friends는 셀 수 있는 명사의 복수라서 a few를 써요.",
     "trap": "a little friends처럼 쓰기"
    },
    {
     "id": "m1-g05-awr03",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "그 아기는 조용히 잔다.",
     "hint": "The baby, sleep, quiet",
     "modelAnswers": [
      "The baby sleeps quietly."
     ],
     "explanation": "동사 sleeps를 꾸미니까 부사 quietly를 써요. 주어가 3인칭 단수라 sleeps예요.",
     "trap": "형용사 quiet를 그대로 쓰기, sleep에 -s 빼기"
    },
    {
     "id": "m1-g05-awr04",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "우리 집에는 의자가 하나도 없다.",
     "hint": "There, any, chairs, my house",
     "modelAnswers": [
      "There aren't any chairs in my house.",
      "There are not any chairs in my house.",
      "There are no chairs in my house.",
      "There aren't any chairs in our house.",
      "There are no chairs in our house."
     ],
     "explanation": "부정문이라 any를 쓰고, chairs가 복수라서 There aren't예요.",
     "trap": "부정문에 some 쓰기, There isn't 쓰기"
    }
   ]
  },
  "m1-g06": {
   "unitId": "m1-g06",
   "level": "advanced",
   "grade": "중1",
   "title": "현재진행형 · 고난이도",
   "questions": [
    {
     "id": "m1-g06-amc01",
     "type": "mc",
     "instruction": "다음 중 -ing형이 둘 다 바르게 짝지어진 것을 고르세요.",
     "text": "",
     "options": [
      "lie - lying, swim - swimming",
      "die - dieing, run - running",
      "tie - tying, sit - siting",
      "come - comming, play - playing"
     ],
     "answer": 0,
     "explanation": "-ie는 y로 바꾸고 ing(lying, dying, tying), 단모음+단자음은 자음을 겹쳐요(swimming, sitting). come은 e를 빼요.",
     "trap": "-ie에 그냥 ing 붙이기, 자음 겹치기를 빼먹거나 필요 없는 곳에 겹치기"
    },
    {
     "id": "m1-g06-amc02",
     "type": "mc",
     "instruction": "다음 중 어법상 틀린 문장을 고르세요.",
     "text": "",
     "options": [
      "She is having breakfast now.",
      "He is having a big house.",
      "They are lying on the grass.",
      "We are making cookies now."
     ],
     "answer": 1,
     "explanation": "have가 '가지고 있다'일 때는 진행형으로 쓰지 않아요(He has a big house.). '먹다'일 때는 써도 돼요.",
     "trap": "have는 늘 진행형이 안 된다고 생각해 having breakfast를 고르기"
    },
    {
     "id": "m1-g06-amc03",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "My dad ___ to work by car every day, but today he is walking.",
     "options": [
      "is going",
      "goes",
      "go",
      "going"
     ],
     "answer": 1,
     "explanation": "every day(매일)는 늘 하는 일이라 현재형 goes예요. 오늘만 하는 일은 뒤에서 진행형으로 말했어요.",
     "trap": "뒤의 is walking에 이끌려 진행형 is going 고르기"
    },
    {
     "id": "m1-g06-amc04",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "Look! The children ___ a snowman.",
     "options": [
      "make",
      "are making",
      "is making",
      "are makeing"
     ],
     "answer": 1,
     "explanation": "Look!은 지금 일어나는 일이라 진행형이에요. children은 복수라 are, make는 e를 빼고 making이에요.",
     "trap": "children을 단수로 생각해 is, e를 안 빼고 makeing 쓰기"
    },
    {
     "id": "m1-g06-amc05",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "___ your brothers playing games now?",
     "options": [
      "Is",
      "Are",
      "Do",
      "Does"
     ],
     "answer": 1,
     "explanation": "진행형 의문문은 be동사로 시작해요. your brothers는 복수라 Are예요.",
     "trap": "일반동사 의문문처럼 Do를 쓰기, your를 보고 Is 쓰기"
    },
    {
     "id": "m1-g06-amc06",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "A: Is Minsu doing his homework now?\nB: No, he isn't. He ___ a game.",
     "options": [
      "plays",
      "is playing",
      "playing",
      "isn't playing"
     ],
     "answer": 1,
     "explanation": "지금 하고 있는 일을 묻는 대화라서 He is playing a game.(게임을 하고 있어)이 맞아요.",
     "trap": "앞의 No에 이끌려 isn't playing 고르기, 현재형 plays 고르기"
    },
    {
     "id": "m1-g06-amc07",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "A: Do you know that girl?\nB: Yes, I ___ her.",
     "options": [
      "am knowing",
      "know",
      "knowing",
      "knows"
     ],
     "answer": 1,
     "explanation": "know(알다)는 진행형으로 쓰지 않아요. 주어가 I라서 know예요.",
     "trap": "-ing를 붙이면 더 자연스럽다고 생각해 am knowing 고르기"
    },
    {
     "id": "m1-g06-amc08",
     "type": "mc",
     "instruction": "괄호 안의 동사를 알맞게 바꿀 때, 빈칸에 들어갈 말이 나머지 셋과 다른 것을 고르세요.",
     "text": "",
     "options": [
      "She ___ lunch with her friends now. (have)",
      "He ___ two cats. (have)",
      "My sister ___ long hair. (have)",
      "Tom ___ a new bike. (have)"
     ],
     "answer": 0,
     "explanation": "'먹다'라는 뜻의 have는 진행형을 써서 is having이에요. 나머지는 '가지고 있다'라서 has예요.",
     "trap": "have의 두 가지 뜻(먹다·가지고 있다)을 구별하지 않기"
    },
    {
     "id": "m1-g06-amc09",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "My parents ___ TV now. They are reading books.",
     "options": [
      "don't watch",
      "isn't watching",
      "aren't watching",
      "aren't watch"
     ],
     "answer": 2,
     "explanation": "now가 있어서 진행형 부정 be + not + -ing예요. My parents는 복수라 aren't watching이에요.",
     "trap": "현재형 부정 don't watch 고르기, 단수 isn't 고르기"
    },
    {
     "id": "m1-g06-amc10",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "The boy with the two dogs ___ along the river now.",
     "options": [
      "are walking",
      "is walking",
      "walk",
      "is walk"
     ],
     "answer": 1,
     "explanation": "주어는 the two dogs가 아니라 The boy(단수)라서 is walking이에요.",
     "trap": "빈칸 바로 앞 the two dogs(복수)에 맞춰 are walking 고르기"
    },
    {
     "id": "m1-g06-amc11",
     "type": "mc",
     "instruction": "다음 문장을 의문문으로 바르게 바꾼 것을 고르세요.\nYour sister is lying on the sofa.",
     "text": "",
     "options": [
      "Does your sister lying on the sofa?",
      "Is your sister lying on the sofa?",
      "Is your sister lie on the sofa?",
      "Is your sister lieing on the sofa?"
     ],
     "answer": 1,
     "explanation": "진행형 의문문은 Is를 주어 앞으로 옮기고 -ing는 그대로 둬요. lie의 -ing형은 lying이에요.",
     "trap": "Does를 쓰기, lie를 원형으로 바꾸기, lieing으로 쓰기"
    },
    {
     "id": "m1-g06-amc12",
     "type": "mc",
     "instruction": "다음 중 어법상 올바른 문장을 고르세요.",
     "text": "",
     "options": [
      "I am having a brother.",
      "Look! It is snowing outside.",
      "She is knowing the answer.",
      "They are siting on the bench."
     ],
     "answer": 1,
     "explanation": "Look!이 있고 지금 눈이 오는 중이라 진행형이 맞아요. have(가지다)·know는 진행형을 쓰지 않고, sit은 sitting이에요.",
     "trap": "have(가지다)·know를 진행형으로 쓰기, sit의 t를 안 겹치기"
    },
    {
     "id": "m1-g06-asa01",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "The girl is ___ her shoes. (tie)",
     "answers": [
      "tying"
     ],
     "explanation": "-ie로 끝나는 tie는 ie를 y로 바꾸고 -ing를 붙여 tying이에요.",
     "trap": "tieing처럼 그냥 ing 붙이기"
    },
    {
     "id": "m1-g06-asa02",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "Look! The sun ___. (rise, 현재진행형으로)",
     "answers": [
      "is rising"
     ],
     "explanation": "The sun은 단수라 is, -e로 끝나는 rise는 e를 빼고 rising이에요.",
     "trap": "riseing으로 쓰기, is를 빼기"
    },
    {
     "id": "m1-g06-asa03",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "They ___ dinner now. (not, have, 현재진행형으로)",
     "answers": [
      "aren't having",
      "are not having"
     ],
     "explanation": "'먹다'라는 뜻의 have는 진행형으로 쓸 수 있어요. They는 복수라 aren't having이에요.",
     "trap": "have는 진행형이 안 된다고 생각해 don't have 쓰기, haveing 쓰기"
    },
    {
     "id": "m1-g06-asa04",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "___ Mina and her sister swimming now? (be동사)",
     "answers": [
      "Are"
     ],
     "explanation": "Mina and her sister는 두 사람(복수)이라서 Are로 물어요.",
     "trap": "바로 앞 her sister만 보고 Is 쓰기"
    },
    {
     "id": "m1-g06-awr01",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "그는 지금 강에서 수영하고 있다.",
     "hint": "swim, river, now",
     "modelAnswers": [
      "He is swimming in the river now.",
      "He's swimming in the river now."
     ],
     "explanation": "지금 하는 일이라 is + -ing예요. swim은 m을 한 번 더 써서 swimming이에요.",
     "trap": "swiming처럼 m을 한 번만 쓰기"
    },
    {
     "id": "m1-g06-awr02",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "나는 지금 새 자전거를 원한다.",
     "hint": "want, a new bike, now",
     "modelAnswers": [
      "I want a new bike now."
     ],
     "explanation": "want(원하다)는 진행형으로 쓰지 않아요. now가 있어도 I want예요.",
     "trap": "now를 보고 I am wanting으로 쓰기"
    },
    {
     "id": "m1-g06-awr03",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "우리 엄마는 지금 부엌에서 점심을 드시고 계시지 않다.",
     "hint": "not, have, lunch, kitchen, now",
     "modelAnswers": [
      "My mom isn't having lunch in the kitchen now.",
      "My mom is not having lunch in the kitchen now.",
      "My mom isn't eating lunch in the kitchen now.",
      "My mom is not eating lunch in the kitchen now."
     ],
     "explanation": "'먹다'라는 뜻의 have는 진행형이 돼요. 부정은 is not(isn't) + having이에요.",
     "trap": "doesn't have로 쓰기, isn't have처럼 -ing 빼기"
    },
    {
     "id": "m1-g06-awr04",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "그 아이들은 지금 나무 아래에 앉아 있니?",
     "hint": "the children, sit, under the tree, now",
     "modelAnswers": [
      "Are the children sitting under the tree now?",
      "Are the kids sitting under the tree now?"
     ],
     "explanation": "children은 복수라 Are로 묻고, sit은 t를 한 번 더 써서 sitting이에요.",
     "trap": "Is로 묻기, siting으로 쓰기"
    }
   ]
  },
  "m1-g07": {
   "unitId": "m1-g07",
   "level": "advanced",
   "grade": "중1",
   "title": "과거시제 · 고난이도",
   "questions": [
    {
     "id": "m1-g07-amc01",
     "type": "mc",
     "instruction": "다음 중 과거형이 둘 다 바르게 짝지어진 것을 고르세요.",
     "text": "",
     "options": [
      "stay - stayed, cry - cried",
      "enjoy - enjoied, plan - planned",
      "stop - stoped, try - tried",
      "study - studied, hope - hopeed"
     ],
     "answer": 0,
     "explanation": "모음+y는 ed만(stayed, enjoyed), 자음+y는 -ied(cried), 단모음+단자음은 자음을 겹쳐요(stopped). -e로 끝나면 d만 붙여요.",
     "trap": "모음+y와 자음+y 헷갈리기, 자음 겹치기 빼먹기, -e 뒤에 ed 붙이기"
    },
    {
     "id": "m1-g07-amc02",
     "type": "mc",
     "instruction": "빈칸에 들어갈 be동사가 나머지 셋과 다른 것을 고르세요.",
     "text": "",
     "options": [
      "My grandparents ___ in Jeju last summer.",
      "You ___ late for the class yesterday.",
      "Everyone in my class ___ happy last Friday.",
      "Tom and his sister ___ at the park an hour ago."
     ],
     "answer": 2,
     "explanation": "Everyone은 단수라서 was예요. 나머지(복수 주어, you)는 모두 were예요.",
     "trap": "Everyone을 '모두'라서 복수로 생각하기, you에 was 쓰기"
    },
    {
     "id": "m1-g07-amc03",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "We ___ any fish in the river yesterday.",
     "options": [
      "didn't caught",
      "didn't catch",
      "don't catch",
      "weren't catch"
     ],
     "answer": 1,
     "explanation": "과거 부정은 didn't + 동사원형이에요. caught(과거형)가 아니라 catch예요.",
     "trap": "yesterday라서 didn't 뒤에도 과거형 caught 쓰기"
    },
    {
     "id": "m1-g07-amc04",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "Last night, my sister ___ a book and went to bed early.",
     "options": [
      "reads",
      "read",
      "readed",
      "is reading"
     ],
     "answer": 1,
     "explanation": "어젯밤 일이라 과거예요. read의 과거형은 모양이 같은 read[레드]예요.",
     "trap": "read를 현재형으로만 생각해 reads 고르기, readed 쓰기"
    },
    {
     "id": "m1-g07-amc05",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "The flowers in the garden ___ very pretty last spring.",
     "options": [
      "was",
      "were",
      "are",
      "did"
     ],
     "answer": 1,
     "explanation": "주어는 the garden이 아니라 The flowers(복수)이고 지난봄 일이라 were예요.",
     "trap": "빈칸 바로 앞 the garden(단수)에 맞춰 was 고르기"
    },
    {
     "id": "m1-g07-amc06",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "A: Did you and Mina go to the concert?\nB: Yes, ___.",
     "options": [
      "we did",
      "I did",
      "we were",
      "we do"
     ],
     "answer": 0,
     "explanation": "you and Mina는 두 사람이라 we로, Did로 물었으니 did로 대답해요.",
     "trap": "you를 보고 I로 대답하기, Did 질문에 were·do로 대답하기"
    },
    {
     "id": "m1-g07-amc07",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "___ your parents at home last night?",
     "options": [
      "Did",
      "Were",
      "Was",
      "Do"
     ],
     "answer": 1,
     "explanation": "at home(집에 있다)은 be동사 문장이에요. 과거이고 your parents가 복수라 Were예요.",
     "trap": "과거 의문문은 늘 Did라고 생각하기, your를 보고 Was 쓰기"
    },
    {
     "id": "m1-g07-amc08",
     "type": "mc",
     "instruction": "다음 중 어법상 틀린 문장을 고르세요.",
     "text": "",
     "options": [
      "I put my bag on the desk yesterday.",
      "She didn't come to school yesterday.",
      "My dad cutted the cake last night.",
      "They were very hungry after the game."
     ],
     "answer": 2,
     "explanation": "cut은 과거형도 cut이에요. put도 과거형이 put이라서 첫 번째 문장은 맞아요.",
     "trap": "put을 현재형으로 생각해 틀렸다고 고르기, cut에 -ed 붙이기"
    },
    {
     "id": "m1-g07-amc09",
     "type": "mc",
     "instruction": "다음 문장을 부정문으로 바르게 바꾼 것을 고르세요.\nHe went to the library yesterday.",
     "text": "",
     "options": [
      "He didn't went to the library yesterday.",
      "He didn't go to the library yesterday.",
      "He wasn't go to the library yesterday.",
      "He doesn't go to the library yesterday."
     ],
     "answer": 1,
     "explanation": "과거 부정은 didn't + 동사원형이라 went가 go로 바뀌어요.",
     "trap": "didn't 뒤에 과거형 went를 그대로 두기, wasn't 쓰기"
    },
    {
     "id": "m1-g07-amc10",
     "type": "mc",
     "instruction": "다음 문장을 의문문으로 바르게 바꾼 것을 고르세요.\nThe test was easy.",
     "text": "",
     "options": [
      "Did the test easy?",
      "Was the test easy?",
      "Did the test was easy?",
      "Were the test easy?"
     ],
     "answer": 1,
     "explanation": "be동사 문장은 Did가 아니라 be동사를 주어 앞으로 옮겨요. the test는 단수라 Was예요.",
     "trap": "과거 의문문은 늘 Did라고 생각하기, Were 쓰기"
    },
    {
     "id": "m1-g07-amc11",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "Yesterday, my sister ___ for the test until midnight.",
     "options": [
      "studies",
      "studied",
      "studyed",
      "study"
     ],
     "answer": 1,
     "explanation": "어제 일이라 과거형이고, 자음+y로 끝나는 study는 y를 i로 바꿔 studied예요.",
     "trap": "my sister를 보고 현재형 studies 고르기, studyed 쓰기"
    },
    {
     "id": "m1-g07-amc12",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "___ you have a good time at the party last night?",
     "options": [
      "Were",
      "Did",
      "Do",
      "Was"
     ],
     "answer": 1,
     "explanation": "have는 일반동사라서 과거 의문문은 Did + 주어 + 동사원형이에요.",
     "trap": "과거라서 Were를 고르기, have가 있으니 Do 쓰기"
    },
    {
     "id": "m1-g07-asa01",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "I ___ my bag on the chair an hour ago. (put)",
     "answers": [
      "put"
     ],
     "explanation": "put은 과거형도 put이에요. an hour ago(한 시간 전)라서 과거예요.",
     "trap": "putted처럼 -ed 붙이기"
    },
    {
     "id": "m1-g07-asa02",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "We ___ a party for Mom last week. (plan)",
     "answers": [
      "planned"
     ],
     "explanation": "단모음 + 단자음으로 끝나는 plan은 n을 한 번 더 쓰고 -ed를 붙여 planned예요.",
     "trap": "planed처럼 n을 한 번만 쓰기"
    },
    {
     "id": "m1-g07-asa03",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "My friends and I ___ at the beach last summer. (be)",
     "answers": [
      "were"
     ],
     "explanation": "My friends and I는 복수라서 was가 아니라 were예요.",
     "trap": "바로 앞 I에 맞춰 was 쓰기"
    },
    {
     "id": "m1-g07-asa04",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "She ___ anything at the store yesterday. (not, buy)",
     "answers": [
      "didn't buy",
      "did not buy"
     ],
     "explanation": "과거 부정은 didn't + 동사원형이라 didn't buy예요.",
     "trap": "didn't bought처럼 과거형 쓰기"
    },
    {
     "id": "m1-g07-awr01",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "그 영화는 재미있었고, 우리는 팝콘을 많이 먹었다.",
     "hint": "The movie, fun, eat, a lot of popcorn",
     "modelAnswers": [
      "The movie was fun, and we ate a lot of popcorn.",
      "The movie was fun and we ate a lot of popcorn.",
      "The movie was interesting, and we ate a lot of popcorn."
     ],
     "explanation": "지난 일이라 was와 eat의 과거형 ate를 써요.",
     "trap": "eated처럼 -ed 붙이기, is 쓰기"
    },
    {
     "id": "m1-g07-awr02",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "너는 어제 그 책을 읽었니?",
     "hint": "read, the book, yesterday",
     "modelAnswers": [
      "Did you read the book yesterday?"
     ],
     "explanation": "과거 의문문은 Did + 주어 + 동사원형이에요. 원형 read를 써요.",
     "trap": "Did you readed ~?처럼 과거형 쓰기"
    },
    {
     "id": "m1-g07-awr03",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "내 남동생과 나는 지난 주말에 집에 없었다.",
     "hint": "My brother and I, at home, last weekend",
     "modelAnswers": [
      "My brother and I were not at home last weekend.",
      "My brother and I weren't at home last weekend.",
      "My little brother and I weren't at home last weekend.",
      "My younger brother and I weren't at home last weekend."
     ],
     "explanation": "My brother and I는 복수라서 were not(weren't)이에요.",
     "trap": "바로 앞 I에 맞춰 wasn't 쓰기, didn't 쓰기"
    },
    {
     "id": "m1-g07-awr04",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "그녀는 어젯밤에 숙제를 하지 않았다.",
     "hint": "do, homework, last night",
     "modelAnswers": [
      "She didn't do her homework last night.",
      "She did not do her homework last night."
     ],
     "explanation": "과거 부정은 didn't + 동사원형이라 didn't do예요.",
     "trap": "didn't did처럼 과거형 쓰기"
    }
   ]
  },
  "m1-g08": {
   "unitId": "m1-g08",
   "level": "advanced",
   "grade": "중1",
   "title": "미래 표현 · 고난이도",
   "questions": [
    {
     "id": "m1-g08-amc01",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "There will ___ a school festival next week.",
     "options": [
      "is",
      "be",
      "are",
      "being"
     ],
     "answer": 1,
     "explanation": "will 뒤에는 동사원형이 와요. There is의 is도 will 뒤에서는 be가 돼요.",
     "trap": "There is에 익숙해서 will is·will are로 쓰기"
    },
    {
     "id": "m1-g08-amc02",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "The students in my class ___ going to clean the park this Saturday.",
     "options": [
      "is",
      "are",
      "will",
      "do"
     ],
     "answer": 1,
     "explanation": "주어는 my class가 아니라 The students(복수)라서 are going to예요.",
     "trap": "빈칸 바로 앞 my class(단수)에 맞춰 is 고르기, will going to 쓰기"
    },
    {
     "id": "m1-g08-amc03",
     "type": "mc",
     "instruction": "다음 중 어법상 올바른 문장을 고르세요.",
     "text": "",
     "options": [
      "She will happy at the party.",
      "She will be happy at the party.",
      "She wills be happy at the party.",
      "She will is happy at the party."
     ],
     "answer": 1,
     "explanation": "happy(형용사) 앞에는 be동사가 필요해요. will 뒤라서 원형 be를 써요.",
     "trap": "will 뒤에 be를 빼먹기, will is로 쓰기"
    },
    {
     "id": "m1-g08-amc04",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "Tomorrow, Minsu ___ his grandmother in Busan.",
     "options": [
      "visited",
      "will visit",
      "will visits",
      "is going visit"
     ],
     "answer": 1,
     "explanation": "내일 일이라 will + 동사원형이에요. 주어가 3인칭 단수여도 will 뒤에 -s를 붙이지 않아요.",
     "trap": "Minsu를 보고 will visits 쓰기, going 뒤에 to 빼기"
    },
    {
     "id": "m1-g08-amc05",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "I ___ late for the meeting tomorrow.",
     "options": [
      "won't be",
      "won't",
      "won't am",
      "am not will"
     ],
     "answer": 0,
     "explanation": "late(형용사) 앞에는 be가 필요하고, won't 뒤에는 원형 be가 와요.",
     "trap": "won't late처럼 be를 빼기, won't am 쓰기"
    },
    {
     "id": "m1-g08-amc06",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "A: Will you and your sister come to my birthday party?\nB: Yes, ___.",
     "options": [
      "we will",
      "I will",
      "we'll",
      "we are"
     ],
     "answer": 0,
     "explanation": "you and your sister는 두 사람이라 we로, Will로 물었으니 will로 대답해요. Yes 대답은 줄이지 않아요.",
     "trap": "you를 보고 I로 대답하기, Yes 뒤에 we'll로 줄이기"
    },
    {
     "id": "m1-g08-amc07",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "A: Are your parents going to buy a new car?\nB: No, ___.",
     "options": [
      "they not",
      "they aren't",
      "they don't",
      "they isn't"
     ],
     "answer": 1,
     "explanation": "Are ~ going to?로 물으면 be동사로 대답해요. your parents는 they이고 부정은 aren't예요.",
     "trap": "일반동사처럼 don't로 대답하기, isn't 쓰기"
    },
    {
     "id": "m1-g08-amc08",
     "type": "mc",
     "instruction": "다음 중 어법상 틀린 문장을 고르세요.",
     "text": "",
     "options": [
      "We are going to have lunch at one.",
      "It will be sunny this afternoon.",
      "He is going to plays tennis tomorrow.",
      "I won't watch TV tonight."
     ],
     "answer": 2,
     "explanation": "be going to 뒤에는 동사원형이 와요. plays가 아니라 play예요.",
     "trap": "주어 He를 보고 going to 뒤에 plays 쓰기"
    },
    {
     "id": "m1-g08-amc09",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "There ___ going to be a big concert in the park.",
     "options": [
      "is",
      "are",
      "will",
      "be"
     ],
     "answer": 0,
     "explanation": "There is going to be ~(~이 있을 예정이다)예요. a big concert가 단수라 is를 써요.",
     "trap": "will going to처럼 섞어 쓰기, are 쓰기"
    },
    {
     "id": "m1-g08-amc10",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "___ your brother be at home this evening?",
     "options": [
      "Is",
      "Will",
      "Does",
      "Do"
     ],
     "answer": 1,
     "explanation": "뒤에 동사원형 be가 있으니 Will로 물어요. Is·Does 뒤에는 be가 올 수 없어요.",
     "trap": "your brother를 보고 Is·Does 고르기"
    },
    {
     "id": "m1-g08-amc11",
     "type": "mc",
     "instruction": "다음 문장을 부정문으로 바르게 바꾼 것을 고르세요.\nMy dad will come home early tonight.",
     "text": "",
     "options": [
      "My dad won't comes home early tonight.",
      "My dad won't come home early tonight.",
      "My dad doesn't will come home early tonight.",
      "My dad will don't come home early tonight."
     ],
     "answer": 1,
     "explanation": "will의 부정은 will not(won't) + 동사원형이에요. comes가 아니라 come이에요.",
     "trap": "My dad를 보고 comes 쓰기, doesn't·don't를 will과 같이 쓰기"
    },
    {
     "id": "m1-g08-amc12",
     "type": "mc",
     "instruction": "빈칸에 들어갈 be동사가 나머지 셋과 다른 것을 고르세요.",
     "text": "",
     "options": [
      "My mom ___ going to cook dinner.",
      "The weather ___ going to be cold.",
      "Everyone in my family ___ going to go camping.",
      "My friends ___ going to play soccer."
     ],
     "answer": 3,
     "explanation": "My friends는 복수라 are예요. 나머지는 모두 단수라 is예요(Everyone도 단수).",
     "trap": "Everyone을 복수로 생각하기, my family를 보고 헷갈리기"
    },
    {
     "id": "m1-g08-asa01",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "He ___ his homework after dinner. (do, be going to를 써서)",
     "answers": [
      "is going to do"
     ],
     "explanation": "be going to 뒤에는 동사원형이 와요. He라서 is going to do예요.",
     "trap": "is going to does처럼 -es 붙이기, is 빼기"
    },
    {
     "id": "m1-g08-asa02",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "We ___ TV tonight. (not, watch, be going to를 써서)",
     "answers": [
      "aren't going to watch",
      "are not going to watch"
     ],
     "explanation": "be going to의 부정은 be동사 + not + going to예요. We라서 aren't going to watch예요.",
     "trap": "don't going to처럼 don't 쓰기"
    },
    {
     "id": "m1-g08-asa03",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "A: Will your parents come to the school concert?\nB: No, they ___.",
     "answers": [
      "won't",
      "will not"
     ],
     "explanation": "Will로 물으면 will로 대답해요. 부정은 won't(will not)예요.",
     "trap": "don't·aren't로 대답하기"
    },
    {
     "id": "m1-g08-asa04",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "The new library ___ next month. (open, will을 써서)",
     "answers": [
      "will open"
     ],
     "explanation": "will 뒤에는 동사원형이에요. 주어가 단수여도 will opens가 아니에요.",
     "trap": "will opens처럼 -s 붙이기"
    },
    {
     "id": "m1-g08-awr01",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "내일 운동장에서 축구 시합이 있을 것이다.",
     "hint": "There, will, a soccer game, playground, tomorrow",
     "modelAnswers": [
      "There will be a soccer game on the playground tomorrow.",
      "There will be a soccer game in the playground tomorrow.",
      "Tomorrow there will be a soccer game on the playground."
     ],
     "explanation": "There is의 미래는 There will be예요. will 뒤에는 원형 be를 써요.",
     "trap": "There will is처럼 쓰기, be 빼기"
    },
    {
     "id": "m1-g08-awr02",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "우리 부모님은 이번 주말에 할머니를 찾아뵐 예정이다.",
     "hint": "My parents, be going to, visit, grandmother, this weekend",
     "modelAnswers": [
      "My parents are going to visit my grandmother this weekend.",
      "My parents are going to visit my grandma this weekend."
     ],
     "explanation": "My parents는 복수라 are going to이고, 뒤에 동사원형 visit을 써요.",
     "trap": "is going to 쓰기, going to visiting 쓰기"
    },
    {
     "id": "m1-g08-awr03",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "그는 내일 바쁘지 않을 것이다.",
     "hint": "busy, tomorrow",
     "modelAnswers": [
      "He won't be busy tomorrow.",
      "He will not be busy tomorrow."
     ],
     "explanation": "busy(형용사) 앞에는 be가 필요해요. won't 뒤라서 원형 be를 써요.",
     "trap": "He won't busy처럼 be 빼기"
    },
    {
     "id": "m1-g08-awr04",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "너의 언니는 내년에 대학생이 될 거니?",
     "hint": "your sister, be, a college student, next year",
     "modelAnswers": [
      "Will your sister be a college student next year?",
      "Will your sister be a university student next year?",
      "Will your older sister be a college student next year?",
      "Will your older sister be a university student next year?"
     ],
     "explanation": "Will + 주어 + 동사원형이라 Will your sister be ~?예요.",
     "trap": "Will your sister is ~?·Is your sister will ~?처럼 쓰기"
    }
   ]
  },
  "m1-g09": {
   "unitId": "m1-g09",
   "level": "advanced",
   "grade": "중1",
   "title": "조동사 · 고난이도",
   "questions": [
    {
     "id": "m1-g09-amc01",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "My sister ___ have to wear a uniform at her school.",
     "options": [
      "don't",
      "doesn't",
      "isn't",
      "hasn't"
     ],
     "answer": 1,
     "explanation": "have to의 부정은 don't/doesn't have to예요. My sister는 3인칭 단수라 doesn't예요.",
     "trap": "have to 앞이라 don't 고르기, has를 떠올려 hasn't 고르기"
    },
    {
     "id": "m1-g09-amc02",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "Next year, my little brother ___ swim.",
     "options": [
      "will can",
      "will be able to",
      "will able to",
      "can will"
     ],
     "answer": 1,
     "explanation": "조동사 두 개(will can)는 같이 못 써요. 미래의 능력은 will be able to예요.",
     "trap": "will can처럼 조동사를 겹쳐 쓰기, be를 빼고 will able to 쓰기"
    },
    {
     "id": "m1-g09-amc03",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "Mina ___ cook dinner tonight. Her mom will cook. (요리할 필요가 없다)",
     "options": [
      "must not",
      "don't have to",
      "doesn't have to",
      "doesn't has to"
     ],
     "answer": 2,
     "explanation": "'~할 필요가 없다'는 don't have to예요. Mina는 3인칭 단수라 doesn't have to예요.",
     "trap": "must not(하면 안 된다)과 헷갈리기, doesn't has to 쓰기"
    },
    {
     "id": "m1-g09-amc04",
     "type": "mc",
     "instruction": "다음 중 우리말과 뜻이 같은 문장을 고르세요.\n너는 여기에서 수영하면 안 된다.",
     "text": "",
     "options": [
      "You don't have to swim here.",
      "You must not swim here.",
      "You must swim here.",
      "You can swim here."
     ],
     "answer": 1,
     "explanation": "'~하면 안 된다'(금지)는 must not이에요. don't have to는 '~할 필요가 없다'예요.",
     "trap": "don't have to를 '하면 안 된다'로 생각하기"
    },
    {
     "id": "m1-g09-amc05",
     "type": "mc",
     "instruction": "다음 중 어법상 올바른 문장을 고르세요.",
     "text": "",
     "options": [
      "She can speaks Chinese.",
      "They are able to fix the car.",
      "He is able fix the car.",
      "We can to go now."
     ],
     "answer": 1,
     "explanation": "be able to + 동사원형이에요. can 뒤에는 동사원형만 오고 to를 쓰지 않아요.",
     "trap": "can 뒤에 -s나 to 붙이기, able 뒤에 to 빼기"
    },
    {
     "id": "m1-g09-amc06",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "Last Sunday, we ___ go to school because it was a holiday.",
     "options": [
      "don't have to",
      "didn't have to",
      "must not",
      "didn't had to"
     ],
     "answer": 1,
     "explanation": "지난 일요일 일이라 과거예요. didn't 뒤에는 원형 have가 와서 didn't have to예요.",
     "trap": "didn't had to처럼 과거형을 두 번 쓰기, 현재형 don't have to 고르기"
    },
    {
     "id": "m1-g09-amc07",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "A: Does Tom have to take the test again?\nB: No, he ___.",
     "options": [
      "doesn't",
      "don't",
      "isn't",
      "mustn't"
     ],
     "answer": 0,
     "explanation": "Does로 물었으니 doesn't로 대답해요. mustn't는 '하면 안 된다'라는 다른 뜻이에요.",
     "trap": "have to 질문에 mustn't로 대답하기, don't 쓰기"
    },
    {
     "id": "m1-g09-amc08",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "___ your sister able to ride a horse?",
     "options": [
      "Can",
      "Is",
      "Does",
      "Are"
     ],
     "answer": 1,
     "explanation": "be able to의 의문문은 be동사를 앞으로 옮겨요. your sister는 단수라 Is예요.",
     "trap": "can과 같은 뜻이라 Can 고르기, Does 고르기"
    },
    {
     "id": "m1-g09-amc09",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "Take an umbrella. It ___ rain this afternoon. (~일지도 모른다)",
     "options": [
      "may",
      "must",
      "has to",
      "is able to"
     ],
     "answer": 0,
     "explanation": "'~일지도 모른다'(추측)는 may예요. must·has to는 '~해야 한다'예요.",
     "trap": "may를 '~해도 된다'로만 알고 다른 것 고르기"
    },
    {
     "id": "m1-g09-amc10",
     "type": "mc",
     "instruction": "빈칸에 have와 has 중 알맞은 것을 넣을 때, 나머지 셋과 다른 것을 고르세요.",
     "text": "",
     "options": [
      "My parents ___ to work on Saturdays.",
      "I ___ to finish my homework first.",
      "You ___ to wear a helmet on a bike.",
      "Each student ___ to bring a notebook."
     ],
     "answer": 3,
     "explanation": "Each student는 단수라 has to예요. 나머지는 모두 have to예요.",
     "trap": "each를 복수로 생각하기, I·You에 has 쓰기"
    },
    {
     "id": "m1-g09-amc11",
     "type": "mc",
     "instruction": "다음 문장을 부정문으로 바르게 바꾼 것을 고르세요.\nHe has to wear glasses.",
     "text": "",
     "options": [
      "He doesn't has to wear glasses.",
      "He doesn't have to wear glasses.",
      "He don't have to wear glasses.",
      "He isn't have to wear glasses."
     ],
     "answer": 1,
     "explanation": "has to의 부정은 doesn't have to예요. doesn't 뒤에는 원형 have가 와요.",
     "trap": "doesn't has to처럼 has 그대로 두기, don't·isn't 쓰기"
    },
    {
     "id": "m1-g09-amc12",
     "type": "mc",
     "instruction": "다음 문장을 의문문으로 바르게 바꾼 것을 고르세요.\nYour brother can drive a car.",
     "text": "",
     "options": [
      "Does your brother can drive a car?",
      "Can your brother drive a car?",
      "Can your brother drives a car?",
      "Is your brother can drive a car?"
     ],
     "answer": 1,
     "explanation": "can 의문문은 Can을 주어 앞으로 옮기고 동사는 원형 그대로예요.",
     "trap": "Does·Is를 붙이기, drives처럼 -s 붙이기"
    },
    {
     "id": "m1-g09-asa01",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "Jisu and her brother ___ help their mom today. (have to를 주어에 맞게)",
     "answers": [
      "have to"
     ],
     "explanation": "Jisu and her brother는 두 사람(복수)이라 have to예요.",
     "trap": "바로 앞 her brother만 보고 has to 쓰기"
    },
    {
     "id": "m1-g09-asa02",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "We ___ see the stars tomorrow night. (can과 같은 뜻, will을 써서)",
     "answers": [
      "will be able to"
     ],
     "explanation": "조동사 will과 can은 같이 못 써요. will be able to로 써요.",
     "trap": "will can처럼 쓰기"
    },
    {
     "id": "m1-g09-asa03",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "___ she have to leave now? (have to의 의문문)",
     "answers": [
      "Does"
     ],
     "explanation": "have to의 의문문은 Do/Does로 만들어요. she라서 Does예요.",
     "trap": "Has·Is·Do 쓰기"
    },
    {
     "id": "m1-g09-asa04",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "You ___ use your phone during the test. (허락하지 않음, may를 써서)",
     "answers": [
      "may not"
     ],
     "explanation": "'~하면 안 된다'(허락하지 않음)는 may not이에요.",
     "trap": "don't may처럼 쓰기"
    },
    {
     "id": "m1-g09-awr01",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "그는 내년에 혼자 여행을 할 수 있을 것이다.",
     "hint": "will, be able to, travel, alone, next year",
     "modelAnswers": [
      "He will be able to travel alone next year.",
      "He'll be able to travel alone next year.",
      "He will be able to travel by himself next year."
     ],
     "explanation": "미래의 능력은 will be able to + 동사원형이에요.",
     "trap": "He will can travel처럼 조동사 겹쳐 쓰기"
    },
    {
     "id": "m1-g09-awr02",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "내 여동생은 오늘 학교에 갈 필요가 없다.",
     "hint": "My sister, have to, go to school, today",
     "modelAnswers": [
      "My sister doesn't have to go to school today.",
      "My sister does not have to go to school today.",
      "My little sister doesn't have to go to school today.",
      "My younger sister doesn't have to go to school today."
     ],
     "explanation": "'~할 필요가 없다'는 don't have to예요. 3인칭 단수라 doesn't have to예요.",
     "trap": "must not 쓰기, don't have to·doesn't has to 쓰기"
    },
    {
     "id": "m1-g09-awr03",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "너는 그 책을 읽어야 하니?",
     "hint": "have to, read, the book",
     "modelAnswers": [
      "Do you have to read the book?",
      "Do you have to read that book?"
     ],
     "explanation": "have to의 의문문은 Do + 주어 + have to + 동사원형이에요.",
     "trap": "Have you to read ~?·Are you have to ~?처럼 쓰기"
    },
    {
     "id": "m1-g09-awr04",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "그 아이들은 영어로 말할 수 있니?",
     "hint": "the children, speak, English",
     "modelAnswers": [
      "Can the children speak English?",
      "Are the children able to speak English?",
      "Can the kids speak English?",
      "Are the kids able to speak English?",
      "Can the children speak in English?"
     ],
     "explanation": "Can + 주어 + 동사원형 ~?이에요. be able to로 쓰면 children이 복수라 Are예요.",
     "trap": "Can the children speaks ~?, Is the children able to ~?처럼 쓰기"
    }
   ]
  },
  "m1-g10": {
   "unitId": "m1-g10",
   "level": "advanced",
   "grade": "중1",
   "title": "의문사 의문문 · 고난이도",
   "questions": [
    {
     "id": "m1-g10-amc01",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "A: Who ___ the piano in your family?\nB: My sister does.",
     "options": [
      "play",
      "plays",
      "do play",
      "playing"
     ],
     "answer": 1,
     "explanation": "who가 주어일 때는 3인칭 단수로 봐서 plays예요. do/does를 따로 쓰지 않아요.",
     "trap": "의문문이라 do를 넣기, who를 복수로 생각해 play 쓰기"
    },
    {
     "id": "m1-g10-amc02",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "A: Who ___ yesterday?\nB: I called my grandma.",
     "options": [
      "called you",
      "did you call",
      "you called",
      "did you called"
     ],
     "answer": 1,
     "explanation": "'네가 누구에게 전화했니?'라서 who가 목적어예요. 그래서 did you call이에요.",
     "trap": "who가 주어인 질문(Who called you?)과 헷갈리기, did 뒤에 called 쓰기"
    },
    {
     "id": "m1-g10-amc03",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "A: How ___ milk do you drink every day?\nB: Two glasses.",
     "options": [
      "many",
      "much",
      "often",
      "long"
     ],
     "answer": 1,
     "explanation": "milk는 셀 수 없는 명사라서 how much예요. 대답의 glasses(잔)는 세는 단위일 뿐이에요.",
     "trap": "대답의 Two glasses만 보고 how many 고르기"
    },
    {
     "id": "m1-g10-amc04",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "A: How many students ___ in your class?\nB: There are 25.",
     "options": [
      "is there",
      "are there",
      "there are",
      "do there"
     ],
     "answer": 1,
     "explanation": "how many students(복수)를 묻고 There are로 대답하니 are there예요. 의문문이라 순서가 바뀌어요.",
     "trap": "평서문 순서 there are 쓰기, is 쓰기"
    },
    {
     "id": "m1-g10-amc05",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "A: ___ shoes are these?\nB: They're my brother's.",
     "options": [
      "Who's",
      "Whose",
      "Who",
      "Which's"
     ],
     "answer": 1,
     "explanation": "'누구의'는 whose예요. who's는 who is의 줄임말이에요.",
     "trap": "소리가 같은 Who's 고르기"
    },
    {
     "id": "m1-g10-amc06",
     "type": "mc",
     "instruction": "다음 중 어법상 올바른 문장을 고르세요.",
     "text": "",
     "options": [
      "What time does your dad gets up?",
      "What time your dad gets up?",
      "What time does your dad get up?",
      "What time do your dad get up?"
     ],
     "answer": 2,
     "explanation": "의문사 + does + 주어 + 동사원형이에요. does 뒤라서 gets가 아니라 get이에요.",
     "trap": "does 뒤에 gets 쓰기, does를 빼기, do 쓰기"
    },
    {
     "id": "m1-g10-amc07",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "Where ___ the keys to my room?",
     "options": [
      "is",
      "are",
      "do",
      "does"
     ],
     "answer": 1,
     "explanation": "주어는 my room이 아니라 the keys(복수)라서 are예요.",
     "trap": "빈칸에서 먼 주어 대신 my room(단수)에 맞춰 is 고르기"
    },
    {
     "id": "m1-g10-amc08",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "A: How long did you stay in Busan?\nB: ___",
     "options": [
      "By train.",
      "For three days.",
      "Last summer.",
      "Yes, I did."
     ],
     "answer": 1,
     "explanation": "how long은 '얼마나 오래'라서 기간(for three days)으로 대답해요.",
     "trap": "how(어떻게)·when(언제)으로 생각하기, 의문사 질문에 Yes로 대답하기"
    },
    {
     "id": "m1-g10-amc09",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "A: Why didn't you come to the party?\nB: ___",
     "options": [
      "Yes, I did.",
      "Because I was sick.",
      "At my house.",
      "With my friends."
     ],
     "answer": 1,
     "explanation": "why로 물으면 이유(Because ~)로 대답해요. 의문사 의문문에는 Yes/No로 대답하지 않아요.",
     "trap": "didn't를 보고 Yes/No로 대답하기"
    },
    {
     "id": "m1-g10-amc10",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "A: How ___ is the river?\nB: It's 500 kilometers long.",
     "options": [
      "many",
      "long",
      "far",
      "often"
     ],
     "answer": 1,
     "explanation": "길이가 '얼마나 긴지'는 how long으로 물어요. 대답의 long이 힌트예요.",
     "trap": "kilometers를 보고 how far 고르기"
    },
    {
     "id": "m1-g10-amc11",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "A: Who ___ this cake? It's delicious.\nB: My mom did.",
     "options": [
      "is made",
      "made",
      "did made",
      "make"
     ],
     "answer": 1,
     "explanation": "who가 주어인 과거 질문이라 Who made ~?예요. 대답도 My mom did.(과거)예요.",
     "trap": "did를 넣어 did made 쓰기, 현재형 make 쓰기"
    },
    {
     "id": "m1-g10-amc12",
     "type": "mc",
     "instruction": "빈칸에 do와 does 중 알맞은 것을 넣을 때, 나머지 셋과 다른 것을 고르세요.",
     "text": "",
     "options": [
      "Where ___ your sister work?",
      "What ___ Tom want for his birthday?",
      "How ___ you get to school?",
      "When ___ the bus leave?"
     ],
     "answer": 2,
     "explanation": "주어가 you라서 do예요. 나머지는 모두 3인칭 단수 주어라 does예요.",
     "trap": "주어를 보지 않고 의문사만 보고 고르기"
    },
    {
     "id": "m1-g10-asa01",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "A: Who ___ next to you in class?\nB: Jisu sits next to me. (sit)",
     "answers": [
      "sits"
     ],
     "explanation": "who가 주어일 때는 단수로 봐서 sits예요.",
     "trap": "의문문이라 동사원형 sit 쓰기"
    },
    {
     "id": "m1-g10-asa02",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "A: How ___ times a week do you swim?\nB: Three times. (의문사와 함께 쓰는 말)",
     "answers": [
      "many"
     ],
     "explanation": "times(횟수)는 셀 수 있는 명사의 복수라서 how many times예요.",
     "trap": "'얼마나 자주'라서 often 쓰기"
    },
    {
     "id": "m1-g10-asa03",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "A: Where ___ you and your sister last night?\nB: We were at the library. (be동사)",
     "answers": [
      "were"
     ],
     "explanation": "you and your sister는 복수이고 어젯밤 일이라 were예요.",
     "trap": "바로 앞 your sister만 보고 was 쓰기"
    },
    {
     "id": "m1-g10-asa04",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "A: ___ is your cat?\nB: She is two years old. (How를 포함한 두 단어)",
     "answers": [
      "How old"
     ],
     "explanation": "나이는 how old로 물어요.",
     "trap": "two를 보고 How many 쓰기"
    },
    {
     "id": "m1-g10-awr01",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "누가 이 방을 청소하니?",
     "hint": "Who, clean, this room",
     "modelAnswers": [
      "Who cleans this room?"
     ],
     "explanation": "who가 주어일 때는 단수로 봐서 cleans예요. do/does를 쓰지 않아요.",
     "trap": "Who clean ~?, Who does clean ~?처럼 쓰기"
    },
    {
     "id": "m1-g10-awr02",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "너의 남동생은 몇 시에 자니?",
     "hint": "What time, your brother, go to bed",
     "modelAnswers": [
      "What time does your brother go to bed?",
      "What time does your little brother go to bed?",
      "What time does your younger brother go to bed?"
     ],
     "explanation": "의문사 + does + 주어 + 동사원형이라 does your brother go예요.",
     "trap": "does 뒤에 goes 쓰기, do 쓰기"
    },
    {
     "id": "m1-g10-awr03",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "너는 어제 왜 학교에 늦었니?",
     "hint": "Why, late for school, yesterday",
     "modelAnswers": [
      "Why were you late for school yesterday?"
     ],
     "explanation": "late는 형용사라서 be동사 문장이에요. 과거이고 you라서 were예요.",
     "trap": "Why did you late ~?처럼 did 쓰기"
    },
    {
     "id": "m1-g10-awr04",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "그 박물관에는 그림이 몇 점 있니?",
     "hint": "How many, paintings, there, the museum",
     "modelAnswers": [
      "How many paintings are there in the museum?",
      "How many pictures are there in the museum?"
     ],
     "explanation": "how many + 복수 명사이고, 복수라서 are there예요.",
     "trap": "How much paintings, is there처럼 쓰기"
    }
   ]
  }
 }
};
