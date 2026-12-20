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
    },
    {
     "id": "m2-g02",
     "order": 2,
     "title": "동명사",
     "topics": [
      "동명사의 쓰임 (주어·목적어·보어)",
      "동명사를 목적어로 쓰는 동사와 to부정사를 쓰는 동사",
      "전치사 뒤의 동명사와 go -ing",
      "stop·remember 뒤의 동명사와 to부정사"
     ],
     "file": "m2-g02.json",
     "counts": {
      "mc": 30,
      "short": 10,
      "writing": 10
     }
    },
    {
     "id": "m2-g03",
     "order": 3,
     "title": "비교 표현",
     "topics": [
      "비교급·최상급 만드는 법 (-er/-est, more/most, 불규칙)",
      "비교급 + than, 비교급 강조 much",
      "the + 최상급, one of the + 최상급 + 복수 명사",
      "as + 원급 + as, not as + 원급 + as"
     ],
     "file": "m2-g03.json",
     "counts": {
      "mc": 30,
      "short": 10,
      "writing": 10
     }
    },
    {
     "id": "m2-g04",
     "order": 4,
     "title": "문장의 형식",
     "topics": [
      "감각동사 + 형용사 (look, sound, smell, taste, feel)",
      "4형식: 수여동사 + 간접목적어 + 직접목적어",
      "4형식을 3형식으로 바꾸기 (to / for)",
      "5형식: 목적어 + 명사·형용사, 목적어 + to부정사"
     ],
     "file": "m2-g04.json",
     "counts": {
      "mc": 30,
      "short": 10,
      "writing": 10
     }
    },
    {
     "id": "m2-g05",
     "order": 5,
     "title": "접속사",
     "topics": [
      "시간 접속사 when, while, before, after, until",
      "이유 because와 because of, 결과 so",
      "조건 if와 시간·조건 부사절의 현재시제",
      "명사절 that, both A and B, either A or B"
     ],
     "file": "m2-g05.json",
     "counts": {
      "mc": 30,
      "short": 10,
      "writing": 10
     }
    },
    {
     "id": "m2-g06",
     "order": 6,
     "title": "현재완료",
     "topics": [
      "have/has + 과거분사",
      "경험 (ever, never, before)",
      "계속 (for, since)",
      "완료 (just, already, yet)",
      "have been to와 have gone to",
      "현재완료와 함께 쓰지 않는 말 (yesterday, ago, last, when)"
     ],
     "file": "m2-g06.json",
     "counts": {
      "mc": 30,
      "short": 10,
      "writing": 10
     }
    },
    {
     "id": "m2-g07",
     "order": 7,
     "title": "수동태",
     "topics": [
      "be동사 + 과거분사 (+ by 행위자)",
      "능동태를 수동태로 바꾸기",
      "과거·미래 수동태 (was/were p.p., will be p.p.)",
      "수동태의 부정문과 의문문",
      "by 말고 다른 전치사를 쓰는 수동태"
     ],
     "file": "m2-g07.json",
     "counts": {
      "mc": 30,
      "short": 10,
      "writing": 10
     }
    },
    {
     "id": "m2-g08",
     "order": 8,
     "title": "관계대명사",
     "topics": [
      "주격 관계대명사 who, which, that",
      "목적격 관계대명사 who(m), which, that과 생략",
      "소유격 관계대명사 whose",
      "선행사와 동사의 수 일치"
     ],
     "file": "m2-g08.json",
     "counts": {
      "mc": 30,
      "short": 10,
      "writing": 10
     }
    },
    {
     "id": "m2-g09",
     "order": 9,
     "title": "분사",
     "topics": [
      "현재분사(-ing)와 과거분사(p.p.)",
      "명사 앞에서 꾸미기와 명사 뒤에서 꾸미기",
      "감정을 나타내는 분사 (exciting / excited)",
      "현재분사와 동명사 구별"
     ],
     "file": "m2-g09.json",
     "counts": {
      "mc": 30,
      "short": 10,
      "writing": 10
     }
    },
    {
     "id": "m2-g10",
     "order": 10,
     "title": "간접의문문",
     "topics": [
      "의문사 + 주어 + 동사",
      "의문사가 주어인 간접의문문",
      "의문사가 없을 때 if / whether + 주어 + 동사",
      "do, does, did가 빠지는 간접의문문"
     ],
     "file": "m2-g10.json",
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
   "grade": "중3",
   "testPlan": {
    "mc": 6,
    "short": 2,
    "writing": 2
   },
   "units": [
    {
     "id": "m3-g01",
     "order": 1,
     "title": "과거완료",
     "topics": [
      "had + 과거분사",
      "과거보다 더 먼저 일어난 일 (대과거)",
      "과거의 한 때까지의 경험·계속·완료·결과",
      "과거완료의 부정문과 의문문",
      "현재완료와 과거완료 구별"
     ],
     "file": "m3-g01.json",
     "counts": {
      "mc": 30,
      "short": 10,
      "writing": 10
     }
    },
    {
     "id": "m3-g02",
     "order": 2,
     "title": "관계대명사 what",
     "topics": [
      "what = the thing(s) which (~하는 것)",
      "what이 이끄는 말의 자리 (주어·목적어·보어)",
      "what과 that·which 구별",
      "what을 쓴 표현"
     ],
     "file": "m3-g02.json",
     "counts": {
      "mc": 30,
      "short": 10,
      "writing": 10
     }
    },
    {
     "id": "m3-g03",
     "order": 3,
     "title": "관계부사",
     "topics": [
      "시간 when, 장소 where, 이유 why, 방법 how",
      "관계부사 = 전치사 + which",
      "관계부사와 관계대명사 구별",
      "the way와 how는 함께 쓰지 않기"
     ],
     "file": "m3-g03.json",
     "counts": {
      "mc": 30,
      "short": 10,
      "writing": 10
     }
    },
    {
     "id": "m3-g04",
     "order": 4,
     "title": "관계사 심화",
     "topics": [
      "계속적 용법 (, who / , which / , where / , when)",
      "앞 문장 전체를 받는 , which",
      "전치사 + 관계대명사 (in which, with whom)",
      "생략할 수 있는 관계대명사와 없는 관계대명사"
     ],
     "file": "m3-g04.json",
     "counts": {
      "mc": 30,
      "short": 10,
      "writing": 10
     }
    },
    {
     "id": "m3-g05",
     "order": 5,
     "title": "분사구문",
     "topics": [
      "분사구문 만드는 법 (접속사·같은 주어 빼고 -ing)",
      "분사구문의 뜻 (때, 이유, 동시동작, 조건)",
      "부정 분사구문 (Not + -ing)",
      "수동의 분사구문 ((Being) + 과거분사)"
     ],
     "file": "m3-g05.json",
     "counts": {
      "mc": 30,
      "short": 10,
      "writing": 10
     }
    },
    {
     "id": "m3-g06",
     "order": 6,
     "title": "가정법",
     "topics": [
      "가정법 과거 (If + 과거형, would/could + 동사원형)",
      "가정법의 be동사 were",
      "I wish + 과거형",
      "as if + 과거형",
      "가정법과 조건문(현재형) 구별"
     ],
     "file": "m3-g06.json",
     "counts": {
      "mc": 30,
      "short": 10,
      "writing": 10
     }
    },
    {
     "id": "m3-g07",
     "order": 7,
     "title": "to부정사 심화",
     "topics": [
      "to부정사의 의미상 주어 (for + 목적격)",
      "사람의 성격을 나타내는 형용사 + of + 목적격",
      "too + 형용사 + to부정사",
      "형용사 + enough + to부정사, enough + 명사",
      "so ~ that 문장으로 바꾸기"
     ],
     "file": "m3-g07.json",
     "counts": {
      "mc": 30,
      "short": 10,
      "writing": 10
     }
    },
    {
     "id": "m3-g08",
     "order": 8,
     "title": "지각동사·사역동사",
     "topics": [
      "사역동사 make, have, let + 목적어 + 동사원형",
      "help + 목적어 + 동사원형 / to부정사, get + 목적어 + to부정사",
      "지각동사 see, watch, hear, feel + 목적어 + 동사원형 / -ing",
      "목적어가 '~되는' 쪽이면 과거분사",
      "want, ask, tell + 목적어 + to부정사와 구별"
     ],
     "file": "m3-g08.json",
     "counts": {
      "mc": 30,
      "short": 10,
      "writing": 10
     }
    },
    {
     "id": "m3-g09",
     "order": 9,
     "title": "접속사 심화",
     "topics": [
      "so ~ that / such ~ that (너무 ~해서 …하다)",
      "so that (~하기 위해서, ~하도록)",
      "though / although (비록 ~이지만)",
      "not only A but also B, neither A nor B와 동사의 수"
     ],
     "file": "m3-g09.json",
     "counts": {
      "mc": 30,
      "short": 10,
      "writing": 10
     }
    },
    {
     "id": "m3-g10",
     "order": 10,
     "title": "수동태 심화",
     "topics": [
      "조동사 + be + 과거분사",
      "4형식 수동태 (사람 주어, 물건 주어 + to/for)",
      "5형식 수동태 (목적격보어는 그대로)",
      "사역·지각동사의 수동태 (동사원형 → to부정사)"
     ],
     "file": "m3-g10.json",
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
     "text": "Your pencil and eraser ___ on the floor.",
     "options": [
      "is",
      "are",
      "be",
      "am"
     ],
     "answer": 1,
     "explanation": "pencil과 eraser 두 개(복수)라서 are를 써요."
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
     "korean": "그들은 지금 도서관에 있다.",
     "hint": "in the library, now",
     "modelAnswers": [
      "They are in the library now.",
      "They're in the library now."
     ],
     "explanation": "They 뒤에는 are를 써요."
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
     "korean": "그 시계는 아주 비싸다.",
     "hint": "The watch, very, expensive",
     "modelAnswers": [
      "The watch is very expensive."
     ],
     "explanation": "The watch는 단수라서 is를 써요."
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
      "___ your uncle drive a truck?",
      "___ we have a test today?",
      "___ you want some water?"
     ],
     "answer": 1,
     "explanation": "your uncle은 3인칭 단수라서 Does, 나머지는 Do예요."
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
     "korean": "그는 주말에 일하지 않는다.",
     "hint": "work, on weekends",
     "modelAnswers": [
      "He doesn't work on weekends.",
      "He does not work on weekends."
     ],
     "explanation": "doesn't 뒤에는 동사원형 work를 써요."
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
     "korean": "민수는 매일 아침 첫 버스를 탄다.",
     "hint": "Minsu, catch, the first bus, every morning",
     "modelAnswers": [
      "Minsu catches the first bus every morning."
     ],
     "explanation": "Minsu는 3인칭 단수이고 ch로 끝나서 es를 붙여 catches예요."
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
     "korean": "우리 삼촌은 엔지니어이다.",
     "hint": "My uncle, engineer",
     "modelAnswers": [
      "My uncle is an engineer."
     ],
     "explanation": "engineer는 모음 발음으로 시작해서 a가 아니라 an을 써요."
    },
    {
     "id": "m1-g03-wr02",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "우리 언니는 첼로를 연주한다.",
     "hint": "My sister, play, cello",
     "modelAnswers": [
      "My sister plays the cello."
     ],
     "explanation": "악기 앞에는 the를 쓰고, My sister에 맞게 plays를 써요."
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
     "text": "___ is very dark in this room.",
     "options": [
      "It",
      "They",
      "There",
      "Its"
     ],
     "answer": 0,
     "explanation": "밝고 어두운 것을 말할 때는 비인칭 주어 It을 써요."
    },
    {
     "id": "m1-g04-mc10",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "___ is foggy this morning.",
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
      "We like our new teacher.",
      "Can you help me?",
      "Their house is very big.",
      "Us walk to school together."
     ],
     "answer": 3,
     "explanation": "주어 자리에는 주격 We를 써야 해요."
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
      "It is 7:30 now.",
      "It is very hot in August.",
      "It is my favorite song.",
      "It is far from my house to the park."
     ],
     "answer": 2,
     "explanation": "It is my favorite song.의 It은 '그것'이라는 대명사이고, 나머지는 시간·날씨·거리를 나타내는 비인칭 주어예요."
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
     "text": "___ is spring in Korea now. (비인칭 주어)",
     "answers": [
      "It"
     ],
     "explanation": "계절을 말할 때는 비인칭 주어 It을 써요."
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
     "text": "We have ___ tests this week.",
     "options": [
      "many",
      "a",
      "a little",
      "much"
     ],
     "answer": 0,
     "explanation": "tests는 셀 수 있는 복수 명사라서 many를 써요."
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
     "instruction": "'그 노래는 정말 아름답다.'를 바르게 영작한 것을 고르세요.",
     "text": "",
     "options": [
      "The song is really beautifully.",
      "The song is beautiful really much.",
      "The song is really beautiful.",
      "The song is real beautiful."
     ],
     "answer": 2,
     "explanation": "형용사 beautiful을 꾸미는 말은 부사 really예요."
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
     "text": "Please write your name ___. (clear)",
     "answers": [
      "clearly"
     ],
     "explanation": "동사 write를 꾸미므로 부사 clearly예요."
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
     "text": "She reads ___ books every month. (many / much 중 하나)",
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
     "korean": "그 개는 밤에 크게 짖는다.",
     "hint": "The dog, bark, loudly, at night",
     "modelAnswers": [
      "The dog barks loudly at night."
     ],
     "explanation": "동사 barks를 꾸미는 부사 loudly를 써요."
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
     "korean": "그것은 무거운 가방이다.",
     "hint": "It, a heavy bag",
     "modelAnswers": [
      "It is a heavy bag.",
      "It's a heavy bag."
     ],
     "explanation": "명사 bag을 꾸미는 형용사 heavy를 써요."
    },
    {
     "id": "m1-g05-wr10",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "그 달팽이는 천천히 움직인다.",
     "hint": "The snail, move, slowly",
     "modelAnswers": [
      "The snail moves slowly."
     ],
     "explanation": "동사를 꾸미는 부사 slowly를 써요."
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
     "text": "A: Is your grandpa taking a nap?\nB: No, ___. He is in the garden.",
     "options": [
      "he not",
      "he isn't",
      "he doesn't",
      "he aren't"
     ],
     "answer": 1,
     "explanation": "Is로 물었으니 No, he isn't.로 대답해요."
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
     "text": "It's windy. Mom is ___ the windows. (shut)",
     "answers": [
      "shutting"
     ],
     "explanation": "단모음+단자음이라 t를 한 번 더 써요."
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
     "korean": "그녀는 사진을 찍고 있다.",
     "hint": "take, pictures",
     "modelAnswers": [
      "She is taking pictures.",
      "She's taking pictures."
     ],
     "explanation": "take는 e를 빼고 taking이에요."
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
      "They visit their grandma yesterday.",
      "She came home late last night.",
      "I found a coin on the street."
     ],
     "answer": 1,
     "explanation": "yesterday가 있으니 과거형 visited를 써야 해요."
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
     "korean": "그 방은 깨끗하지 않았다.",
     "hint": "The room, clean",
     "modelAnswers": [
      "The room was not clean.",
      "The room wasn't clean."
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
     "instruction": "다음 문장을 부정문으로 바르게 바꾼 것을 고르세요.\nJiho will play the drums.",
     "text": "",
     "options": [
      "Jiho won't play the drums.",
      "Jiho will not plays the drums.",
      "Jiho willn't play the drums.",
      "Jiho doesn't will play the drums."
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
     "text": "A: What will you do after school?\nB: I ___ basketball with my friends.",
     "options": [
      "will play",
      "played",
      "am play",
      "play will"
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
     "text": "A: ___ you going to wear a jacket?\nB: Yes, I am. It's cold outside.",
     "options": [
      "Do",
      "Will",
      "Are",
      "Is"
     ],
     "answer": 2,
     "explanation": "be going to 의문문은 be동사로 시작해요. you에는 Are예요."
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
     "text": "We ___ there by train. (go, will을 써서)",
     "answers": [
      "will go"
     ],
     "explanation": "will + 동사원형 go예요."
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
     "korean": "나는 그것을 잊지 않을 것이다.",
     "hint": "will, forget, it",
     "modelAnswers": [
      "I won't forget it.",
      "I will not forget it."
     ],
     "explanation": "will not(won't) 뒤에는 동사원형 forget을 써요."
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
     "korean": "나는 이번 여름에 머리를 자르지 않을 예정이다.",
     "hint": "be going to, cut my hair, this summer",
     "modelAnswers": [
      "I am not going to cut my hair this summer.",
      "I'm not going to cut my hair this summer."
     ],
     "explanation": "be going to 부정은 be동사 뒤에 not이에요. I에는 am not이에요."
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
     "explanation": "It may rain tonight.의 may는 '~일지도 모른다(추측)', 나머지는 '~해도 된다(허락)'예요."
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
     "korean": "제가 질문을 하나 해도 될까요?",
     "hint": "May, ask, a question",
     "modelAnswers": [
      "May I ask a question?",
      "May I ask you a question?"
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
     "text": "A: ___ dog is that?\nB: It's our neighbor's.",
     "options": [
      "Who's",
      "Who",
      "Whose",
      "Where"
     ],
     "answer": 2,
     "explanation": "'누구의 개'는 Whose dog예요. Who's는 Who is의 줄임말이에요."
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
      "Where do you went yesterday?",
      "Where did you go yesterday?",
      "Where you did go yesterday?",
      "Where did you went yesterday?"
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
      "Why your sister is sad?",
      "Where is the post office?",
      "Who is your best friend?",
      "What is your hobby?"
     ],
     "answer": 0,
     "explanation": "be동사 의문문은 의문사 + be동사 + 주어 순서라서 Why is your sister sad?가 맞아요."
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
     "instruction": "다음 대답에 알맞은 질문을 고르세요.\nB: I'm going to the library.",
     "text": "",
     "options": [
      "Who is she?",
      "Where are you going?",
      "What do you want?",
      "How old are you?"
     ],
     "answer": 1,
     "explanation": "가고 있는 곳을 말하니 Where are you going?이 알맞아요."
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
     "korean": "너는 그 책을 어디에서 샀니?",
     "hint": "Where, buy, the book",
     "modelAnswers": [
      "Where did you buy the book?"
     ],
     "explanation": "과거라서 did를 쓰고 buy는 원형이에요."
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
     "korean": "너는 하루에 몇 시간 자니?",
     "hint": "How many, hours, sleep, a day",
     "modelAnswers": [
      "How many hours do you sleep a day?"
     ],
     "explanation": "How many + 복수 명사(hours) + do you ~ 순서예요."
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
     "korean": "누가 그 노래를 불렀니?",
     "hint": "Who, sing, the song",
     "modelAnswers": [
      "Who sang the song?"
     ],
     "explanation": "Who가 주어라서 did 없이 과거형 sang을 바로 써요."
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
     "text": "She was excited ___ her favorite singer. (see)",
     "answers": [
      "to see"
     ],
     "explanation": "excited 뒤의 to부정사는 감정의 원인이에요."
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
     "text": "I want something ___ for dinner. (special, eat를 이용해)",
     "answers": [
      "special to eat"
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
     "korean": "그녀는 영어를 연습하기 위해 매일 일기를 쓴다.",
     "hint": "keep a diary, every day, practice English",
     "modelAnswers": [
      "She keeps a diary every day to practice English.",
      "She keeps a diary every day in order to practice English.",
      "She keeps a diary to practice English every day."
     ],
     "explanation": "목적(~하기 위해)은 to부정사로 나타내요."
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
     "korean": "나는 그에게 거짓말하지 않기로 결심했다.",
     "hint": "decide, not, lie to him",
     "modelAnswers": [
      "I decided not to lie to him."
     ],
     "explanation": "to부정사의 부정은 not to + 동사원형이에요."
    },
    {
     "id": "m2-g01-wr10",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "그녀는 누구를 초대해야 할지 정하지 못했다.",
     "hint": "couldn't decide, who, invite",
     "modelAnswers": [
      "She couldn't decide who to invite.",
      "She could not decide who to invite.",
      "She couldn't decide whom to invite.",
      "She could not decide whom to invite."
     ],
     "explanation": "'누구를 ~할지'는 who(m) to + 동사원형이에요."
    }
   ]
  },
  "m2-g02": {
   "id": "m2-g02",
   "grade": "중2",
   "order": 2,
   "title": "동명사",
   "topics": [
    "동명사의 쓰임 (주어·목적어·보어)",
    "동명사를 목적어로 쓰는 동사와 to부정사를 쓰는 동사",
    "전치사 뒤의 동명사와 go -ing",
    "stop·remember 뒤의 동명사와 to부정사"
   ],
   "concept": {
    "summary": "동명사(동사원형 + -ing)는 '~하는 것'이라는 뜻으로 명사처럼 쓰여요.",
    "points": [
     "주어: Swimming is fun. (동명사 주어는 하나로 보아서 is를 써요)",
     "목적어: I enjoy swimming. / 보어: My hobby is swimming.",
     "동명사만 목적어로 쓰는 동사: enjoy, finish, mind, give up, keep, avoid, practice",
     "to부정사만 목적어로 쓰는 동사: want, hope, plan, decide, promise",
     "둘 다 쓰는 동사: like, love, hate, start, begin (I like to swim. = I like swimming.)",
     "전치사 뒤에는 동명사: be good at -ing, be interested in -ing, Thank you for -ing, How about -ing?",
     "go + -ing(~하러 가다): go swimming, go shopping, go camping",
     "뜻이 달라져요: stop -ing(~하던 것을 멈추다) / stop to(~하려고 멈추다), remember -ing(~했던 것을 기억하다) / remember to(~할 것을 기억하다)"
    ],
    "examples": [
     {
      "en": "I enjoy reading comic books.",
      "ko": "나는 만화책 읽는 것을 즐긴다."
     },
     {
      "en": "Eating breakfast is important.",
      "ko": "아침을 먹는 것은 중요하다."
     },
     {
      "en": "She is good at drawing.",
      "ko": "그녀는 그림을 잘 그린다."
     },
     {
      "en": "Thank you for inviting me.",
      "ko": "초대해 줘서 고마워."
     },
     {
      "en": "He stopped playing games.",
      "ko": "그는 게임하던 것을 멈췄다."
     }
    ]
   },
   "questions": [
    {
     "id": "m2-g02-mc01",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "I enjoy ___ to K-pop.",
     "options": [
      "listen",
      "to listen",
      "listening",
      "listened"
     ],
     "answer": 2,
     "explanation": "enjoy 뒤에는 동명사(-ing)가 와요."
    },
    {
     "id": "m2-g02-mc02",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "She finished ___ her homework.",
     "options": [
      "doing",
      "to do",
      "do",
      "does"
     ],
     "answer": 0,
     "explanation": "finish 뒤에는 동명사가 와요."
    },
    {
     "id": "m2-g02-mc03",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "Do you mind ___ the window?",
     "options": [
      "open",
      "opening",
      "to open",
      "opened"
     ],
     "answer": 1,
     "explanation": "mind 뒤에는 동명사가 와요. '창문 좀 열어 줄래?'라는 뜻이에요."
    },
    {
     "id": "m2-g02-mc04",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "He gave up ___ computer games.",
     "options": [
      "play",
      "to play",
      "plays",
      "playing"
     ],
     "answer": 3,
     "explanation": "give up(포기하다) 뒤에는 동명사가 와요."
    },
    {
     "id": "m2-g02-mc05",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "Thank you for ___ me.",
     "options": [
      "help",
      "to help",
      "helping",
      "helped"
     ],
     "answer": 2,
     "explanation": "전치사 for 뒤에는 동명사가 와요."
    },
    {
     "id": "m2-g02-mc06",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "How about ___ to the movies tonight?",
     "options": [
      "going",
      "go",
      "to go",
      "went"
     ],
     "answer": 0,
     "explanation": "How about 뒤에는 동명사가 와요. '~하는 게 어때?'라는 뜻이에요."
    },
    {
     "id": "m2-g02-mc07",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "I'm interested in ___ pictures.",
     "options": [
      "take",
      "taking",
      "to take",
      "took"
     ],
     "answer": 1,
     "explanation": "전치사 in 뒤에는 동명사가 와요."
    },
    {
     "id": "m2-g02-mc08",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "She is good at ___ the piano.",
     "options": [
      "play",
      "to play",
      "played",
      "playing"
     ],
     "answer": 3,
     "explanation": "be good at(~을 잘하다)의 at은 전치사라서 뒤에 동명사가 와요."
    },
    {
     "id": "m2-g02-mc09",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "___ vegetables is good for your health.",
     "options": [
      "Eat",
      "Eating",
      "Ate",
      "Eats"
     ],
     "answer": 1,
     "explanation": "주어 자리에 '~하는 것'이 오면 동명사를 써요."
    },
    {
     "id": "m2-g02-mc10",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "My hobby is ___ old coins.",
     "options": [
      "collecting",
      "collect",
      "collected",
      "collects"
     ],
     "answer": 0,
     "explanation": "be동사 뒤 보어 자리의 '~하는 것'은 동명사로 쓸 수 있어요."
    },
    {
     "id": "m2-g02-mc11",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "We kept ___ for two hours.",
     "options": [
      "walk",
      "to walk",
      "walking",
      "walked"
     ],
     "answer": 2,
     "explanation": "keep(계속 ~하다) 뒤에는 동명사가 와요."
    },
    {
     "id": "m2-g02-mc12",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "She avoids ___ junk food.",
     "options": [
      "eat",
      "eating",
      "to eat",
      "ate"
     ],
     "answer": 1,
     "explanation": "avoid(피하다) 뒤에는 동명사가 와요."
    },
    {
     "id": "m2-g02-mc13",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "Let's go ___ this weekend.",
     "options": [
      "camp",
      "to camp",
      "camping",
      "camped"
     ],
     "answer": 2,
     "explanation": "'~하러 가다'는 go + -ing예요. go camping(캠핑하러 가다)"
    },
    {
     "id": "m2-g02-mc14",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "I'm sorry for ___ late.",
     "options": [
      "be",
      "being",
      "to be",
      "was"
     ],
     "answer": 1,
     "explanation": "전치사 for 뒤에는 동명사가 와요. be의 동명사는 being이에요."
    },
    {
     "id": "m2-g02-mc15",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "Stop ___! The baby is sleeping.",
     "options": [
      "talking",
      "to talk",
      "talk",
      "talked"
     ],
     "answer": 0,
     "explanation": "아기가 자고 있으니 '떠들던 것을 멈춰'예요. stop -ing는 '~하던 것을 멈추다'예요."
    },
    {
     "id": "m2-g02-mc16",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "He stopped ___ a picture of the flowers. (꽃 사진을 찍으려고 멈췄다)",
     "options": [
      "taking",
      "take",
      "to take",
      "took"
     ],
     "answer": 2,
     "explanation": "stop to + 동사원형은 '~하려고 멈추다'예요."
    },
    {
     "id": "m2-g02-mc17",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "Remember ___ the door when you go out. (나갈 때 문을 잠글 것을 기억해)",
     "options": [
      "locking",
      "to lock",
      "lock",
      "locked"
     ],
     "answer": 1,
     "explanation": "앞으로 할 일을 기억할 때는 remember to + 동사원형이에요."
    },
    {
     "id": "m2-g02-mc18",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "I remember ___ him at the party last year. (작년 파티에서 그를 만났던 것을 기억한다)",
     "options": [
      "to meet",
      "meet",
      "meeting",
      "met"
     ],
     "answer": 2,
     "explanation": "이미 했던 일을 기억할 때는 remember -ing예요."
    },
    {
     "id": "m2-g02-mc19",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "She is busy ___ for the exam.",
     "options": [
      "study",
      "studying",
      "to study",
      "studied"
     ],
     "answer": 1,
     "explanation": "'~하느라 바쁘다'는 be busy -ing예요."
    },
    {
     "id": "m2-g02-mc20",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "I want ___ a new bike.",
     "options": [
      "buying",
      "to buy",
      "buy",
      "bought"
     ],
     "answer": 1,
     "explanation": "want 뒤에는 동명사가 아니라 to부정사가 와요."
    },
    {
     "id": "m2-g02-mc21",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "We practiced ___ English every day.",
     "options": [
      "speak",
      "to speak",
      "speaking",
      "spoke"
     ],
     "answer": 2,
     "explanation": "practice 뒤에는 동명사가 와요."
    },
    {
     "id": "m2-g02-mc22",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "Playing soccer ___ my favorite activity.",
     "options": [
      "is",
      "are",
      "am",
      "be"
     ],
     "answer": 0,
     "explanation": "동명사 주어(Playing soccer)는 하나로 보아서 is를 써요."
    },
    {
     "id": "m2-g02-mc23",
     "type": "mc",
     "instruction": "빈칸에 괄호 안 동사의 -ing 형태가 들어갈 수 없는 것을 고르세요.",
     "text": "",
     "options": [
      "We finished ___ the room. (clean)",
      "I'm good at ___ pictures. (draw)",
      "She decided ___ abroad. (study)",
      "He enjoys ___ with his dog. (walk)"
     ],
     "answer": 2,
     "explanation": "decide 뒤에는 to부정사(to study)가 와요. 나머지는 cleaning, drawing, walking이에요."
    },
    {
     "id": "m2-g02-mc24",
     "type": "mc",
     "instruction": "다음 중 어법상 틀린 문장을 고르세요.",
     "text": "",
     "options": [
      "I enjoy cooking for my family.",
      "She finished writing the report.",
      "He wants going to the concert.",
      "Swimming in the sea is exciting."
     ],
     "answer": 2,
     "explanation": "want 뒤에는 to부정사가 와서 wants to go가 맞아요."
    },
    {
     "id": "m2-g02-mc25",
     "type": "mc",
     "instruction": "다음 중 어법상 틀린 문장을 고르세요.",
     "text": "",
     "options": [
      "Thank you for invite me.",
      "I'm tired of waiting.",
      "How about having lunch together?",
      "She is good at dancing."
     ],
     "answer": 0,
     "explanation": "전치사 for 뒤에는 동명사가 와서 for inviting이 맞아요."
    },
    {
     "id": "m2-g02-mc26",
     "type": "mc",
     "instruction": "다음 중 어법상 바른 문장을 고르세요.",
     "text": "",
     "options": [
      "I gave up to eat fast food.",
      "Do you mind closing the door?",
      "She is interested in learn Spanish.",
      "We enjoyed to play badminton."
     ],
     "answer": 1,
     "explanation": "mind 뒤 closing이 맞아요. 나머지는 gave up eating, in learning, enjoyed playing이어야 해요."
    },
    {
     "id": "m2-g02-mc27",
     "type": "mc",
     "instruction": "다음 중 뒤에 to부정사와 동명사가 모두 올 수 있는 동사를 고르세요.",
     "text": "",
     "options": [
      "enjoy",
      "want",
      "like",
      "finish"
     ],
     "answer": 2,
     "explanation": "like는 to부정사와 동명사를 모두 목적어로 써요. enjoy·finish는 동명사만, want는 to부정사만 써요."
    },
    {
     "id": "m2-g02-mc28",
     "type": "mc",
     "instruction": "'나는 일기 쓰는 것을 끝냈다.'를 바르게 영작한 것을 고르세요.",
     "text": "",
     "options": [
      "I finished to write in my diary.",
      "I finished writing in my diary.",
      "I finished write in my diary.",
      "I finished wrote in my diary."
     ],
     "answer": 1,
     "explanation": "finish 뒤에는 동명사가 와요."
    },
    {
     "id": "m2-g02-mc29",
     "type": "mc",
     "instruction": "'산책하는 게 어때?'를 바르게 영작한 것을 고르세요.",
     "text": "",
     "options": [
      "How about take a walk?",
      "How about to take a walk?",
      "How about taking a walk?",
      "How about took a walk?"
     ],
     "answer": 2,
     "explanation": "How about 뒤에는 동명사가 와요."
    },
    {
     "id": "m2-g02-mc30",
     "type": "mc",
     "instruction": "두 문장의 뜻을 바르게 설명한 것을 고르세요.\nA: He stopped eating.  B: He stopped to eat.",
     "text": "",
     "options": [
      "A와 B 모두 '먹으려고 멈췄다'예요.",
      "A는 '먹던 것을 멈췄다', B는 '먹으려고 멈췄다'예요.",
      "A는 '먹으려고 멈췄다', B는 '먹던 것을 멈췄다'예요.",
      "A와 B 모두 '먹던 것을 멈췄다'예요."
     ],
     "answer": 1,
     "explanation": "stop -ing는 '~하던 것을 멈추다', stop to + 동사원형은 '~하려고 멈추다'예요."
    },
    {
     "id": "m2-g02-sa01",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "I enjoy ___ to music after school. (listen)",
     "answers": [
      "listening"
     ],
     "explanation": "enjoy 뒤에는 동명사가 와요."
    },
    {
     "id": "m2-g02-sa02",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "Thank you for ___ me a birthday card. (send)",
     "answers": [
      "sending"
     ],
     "explanation": "전치사 for 뒤에는 동명사가 와요."
    },
    {
     "id": "m2-g02-sa03",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "She finished ___ the dishes. (wash)",
     "answers": [
      "washing"
     ],
     "explanation": "finish 뒤에는 동명사가 와요."
    },
    {
     "id": "m2-g02-sa04",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "Do you mind ___ the music down? (turn)",
     "answers": [
      "turning"
     ],
     "explanation": "mind 뒤에는 동명사가 와요."
    },
    {
     "id": "m2-g02-sa05",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "He is good at ___ funny stories. (tell)",
     "answers": [
      "telling"
     ],
     "explanation": "be good at 뒤에는 동명사가 와요."
    },
    {
     "id": "m2-g02-sa06",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "How about ___ a picnic this Saturday? (have)",
     "answers": [
      "having"
     ],
     "explanation": "How about 뒤에는 동명사가 와요. have는 e를 빼고 having이에요."
    },
    {
     "id": "m2-g02-sa07",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "We went ___ in the river last summer. (swim)",
     "answers": [
      "swimming"
     ],
     "explanation": "'~하러 가다'는 go -ing예요. swim은 m을 한 번 더 써서 swimming이에요."
    },
    {
     "id": "m2-g02-sa08",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "My dream is ___ every country in Asia. (visit를 동명사로)",
     "answers": [
      "visiting"
     ],
     "explanation": "보어 자리의 '~하는 것'을 동명사로 쓰면 visiting이에요."
    },
    {
     "id": "m2-g02-sa09",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "Stop ___ your phone in class. (use)",
     "answers": [
      "using"
     ],
     "explanation": "'~하던 것을 멈추다'는 stop -ing예요. use는 e를 빼고 using이에요."
    },
    {
     "id": "m2-g02-sa10",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "I'm looking forward to ___ you. (see)",
     "answers": [
      "seeing"
     ],
     "explanation": "look forward to의 to는 전치사라서 뒤에 동명사가 와요."
    },
    {
     "id": "m2-g02-wr01",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "나는 사진 찍는 것을 즐긴다.",
     "hint": "enjoy, take pictures",
     "modelAnswers": [
      "I enjoy taking pictures."
     ],
     "explanation": "enjoy 뒤에는 동명사 taking을 써요."
    },
    {
     "id": "m2-g02-wr02",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "그는 아침을 먹지 않고 학교에 갔다.",
     "hint": "without, eat breakfast",
     "modelAnswers": [
      "He went to school without eating breakfast.",
      "He went to school without having breakfast."
     ],
     "explanation": "전치사 without 뒤에는 동명사가 와요."
    },
    {
     "id": "m2-g02-wr03",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "그 아기는 갑자기 울기 시작했다.",
     "hint": "start, cry, suddenly",
     "modelAnswers": [
      "The baby suddenly started crying.",
      "The baby started crying suddenly.",
      "The baby suddenly started to cry.",
      "Suddenly, the baby started crying."
     ],
     "explanation": "start 뒤에는 동명사와 to부정사가 둘 다 올 수 있어요."
    },
    {
     "id": "m2-g02-wr04",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "영어로 말하는 것은 어렵지 않다.",
     "hint": "speaking English, not, difficult",
     "modelAnswers": [
      "Speaking English is not difficult.",
      "Speaking English isn't difficult."
     ],
     "explanation": "동명사 주어는 하나로 보아서 is를 써요."
    },
    {
     "id": "m2-g02-wr05",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "나는 요리하는 것에 관심이 있다.",
     "hint": "be interested in, cook",
     "modelAnswers": [
      "I am interested in cooking.",
      "I'm interested in cooking."
     ],
     "explanation": "전치사 in 뒤에는 동명사 cooking이에요."
    },
    {
     "id": "m2-g02-wr06",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "그녀는 그림을 그리면서 주말을 보낸다.",
     "hint": "spend, her weekends, draw",
     "modelAnswers": [
      "She spends her weekends drawing pictures.",
      "She spends her weekends drawing."
     ],
     "explanation": "spend + 시간 + -ing는 '~하면서 시간을 보내다'예요."
    },
    {
     "id": "m2-g02-wr07",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "그녀는 단것을 먹는 것을 포기했다.",
     "hint": "give up, eat sweets",
     "modelAnswers": [
      "She gave up eating sweets."
     ],
     "explanation": "give up 뒤에는 동명사, 과거라서 gave up이에요."
    },
    {
     "id": "m2-g02-wr08",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "우리는 지난 주말에 낚시하러 갔다.",
     "hint": "go fishing, last weekend",
     "modelAnswers": [
      "We went fishing last weekend.",
      "Last weekend, we went fishing.",
      "Last weekend we went fishing."
     ],
     "explanation": "'~하러 가다'는 go -ing, 과거라서 went예요."
    },
    {
     "id": "m2-g02-wr09",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "나는 그 영화를 봤던 것을 기억한다.",
     "hint": "remember, watch the movie",
     "modelAnswers": [
      "I remember watching the movie."
     ],
     "explanation": "이미 했던 일을 기억할 때는 remember -ing예요."
    },
    {
     "id": "m2-g02-wr10",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "그는 휴대폰을 보던 것을 멈췄다.",
     "hint": "stop, look at his phone",
     "modelAnswers": [
      "He stopped looking at his phone."
     ],
     "explanation": "'~하던 것을 멈추다'는 stop -ing예요."
    }
   ]
  },
  "m2-g03": {
   "id": "m2-g03",
   "grade": "중2",
   "order": 3,
   "title": "비교 표현",
   "topics": [
    "비교급·최상급 만드는 법 (-er/-est, more/most, 불규칙)",
    "비교급 + than, 비교급 강조 much",
    "the + 최상급, one of the + 최상급 + 복수 명사",
    "as + 원급 + as, not as + 원급 + as"
   ],
   "concept": {
    "summary": "둘을 비교할 때는 비교급(-er, more), 셋 이상에서 가장 ~할 때는 최상급(-est, most), 같을 때는 as ~ as를 써요.",
    "points": [
     "대부분 -er / -est: tall - taller - tallest, -e로 끝나면 -r / -st: large - larger - largest",
     "단모음 + 단자음은 자음을 한 번 더: big - bigger - biggest, hot - hotter - hottest",
     "자음 + y는 y를 i로: easy - easier - easiest, heavy - heavier - heaviest",
     "긴 말(3음절 이상과 -ful, -ous 등)은 more / most: more beautiful, the most famous",
     "불규칙: good/well - better - best, bad - worse - worst, many/much - more - most, little - less - least",
     "비교급 + than(~보다 더): He is taller than me. 비교급을 강조할 때는 much(훨씬)를 써요 (very는 안 돼요)",
     "the + 최상급 + in(장소·집단) / of(복수): the tallest in my class, the tallest of the three",
     "one of the + 최상급 + 복수 명사: one of the best players / as + 원급 + as(~만큼 …한), not as ~ as(~만큼 …하지 않은)"
    ],
    "examples": [
     {
      "en": "My brother is taller than me.",
      "ko": "우리 형은 나보다 키가 크다."
     },
     {
      "en": "This bag is much heavier than that one.",
      "ko": "이 가방은 저것보다 훨씬 더 무겁다."
     },
     {
      "en": "She is the smartest student in our class.",
      "ko": "그녀는 우리 반에서 가장 똑똑한 학생이다."
     },
     {
      "en": "Soccer is one of the most popular sports.",
      "ko": "축구는 가장 인기 있는 스포츠 중 하나이다."
     },
     {
      "en": "Today is not as cold as yesterday.",
      "ko": "오늘은 어제만큼 춥지 않다."
     }
    ]
   },
   "questions": [
    {
     "id": "m2-g03-mc01",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "My father is ___ than my uncle.",
     "options": [
      "tall",
      "taller",
      "tallest",
      "more tall"
     ],
     "answer": 1,
     "explanation": "than 앞에는 비교급을 써요. tall의 비교급은 taller예요."
    },
    {
     "id": "m2-g03-mc02",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "Jisu looks ___ than before.",
     "options": [
      "happyer",
      "more happy",
      "happier",
      "happiest"
     ],
     "answer": 2,
     "explanation": "자음 + y로 끝나면 y를 i로 바꾸고 -er을 붙여요."
    },
    {
     "id": "m2-g03-mc03",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "My pencil is ___ than yours.",
     "options": [
      "thiner",
      "thinner",
      "more thin",
      "thinnest"
     ],
     "answer": 1,
     "explanation": "thin처럼 단모음 + 단자음으로 끝나면 자음을 한 번 더 쓰고 -er을 붙여요."
    },
    {
     "id": "m2-g03-mc04",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "This movie is ___ than the book.",
     "options": [
      "interestinger",
      "most interesting",
      "more interesting",
      "the more interesting"
     ],
     "answer": 2,
     "explanation": "interesting처럼 긴 말은 앞에 more를 붙여 비교급을 만들어요."
    },
    {
     "id": "m2-g03-mc05",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "Your English is ___ than mine.",
     "options": [
      "better",
      "gooder",
      "more good",
      "best"
     ],
     "answer": 0,
     "explanation": "good의 비교급은 better예요(불규칙)."
    },
    {
     "id": "m2-g03-mc06",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "My cold is ___ today than yesterday.",
     "options": [
      "bad",
      "badder",
      "worse",
      "worst"
     ],
     "answer": 2,
     "explanation": "bad의 비교급은 worse예요(불규칙)."
    },
    {
     "id": "m2-g03-mc07",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "Mt. Everest is ___ mountain in the world.",
     "options": [
      "higher",
      "the highest",
      "highest",
      "the higher"
     ],
     "answer": 1,
     "explanation": "'세상에서 가장 높은'은 the + 최상급이에요."
    },
    {
     "id": "m2-g03-mc08",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "She is the smartest student ___ our class.",
     "options": [
      "of",
      "than",
      "in",
      "as"
     ],
     "answer": 2,
     "explanation": "최상급 뒤에 장소·집단(our class)이 오면 in을 써요."
    },
    {
     "id": "m2-g03-mc09",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "Minsu is the tallest ___ the three boys.",
     "options": [
      "of",
      "in",
      "than",
      "at"
     ],
     "answer": 0,
     "explanation": "최상급 뒤에 복수(the three boys)가 오면 of를 써요."
    },
    {
     "id": "m2-g03-mc10",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "This is the ___ restaurant in town.",
     "options": [
      "more famous",
      "famousest",
      "most famous",
      "much famous"
     ],
     "answer": 2,
     "explanation": "famous처럼 -ous로 끝나는 말은 most를 붙여 최상급을 만들어요."
    },
    {
     "id": "m2-g03-mc11",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "He is one of the best ___ in Korea.",
     "options": [
      "singer",
      "singers",
      "a singer",
      "the singer"
     ],
     "answer": 1,
     "explanation": "one of the + 최상급 뒤에는 복수 명사가 와요."
    },
    {
     "id": "m2-g03-mc12",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "Tom is as tall ___ his father.",
     "options": [
      "than",
      "so",
      "as",
      "that"
     ],
     "answer": 2,
     "explanation": "'~만큼 …한'은 as + 원급 + as예요."
    },
    {
     "id": "m2-g03-mc13",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "My room is as ___ as yours.",
     "options": [
      "big",
      "bigger",
      "biggest",
      "more big"
     ],
     "answer": 0,
     "explanation": "as와 as 사이에는 원급(형용사 그대로)을 써요."
    },
    {
     "id": "m2-g03-mc14",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "This question is ___ easier than that one.",
     "options": [
      "very",
      "much",
      "more",
      "most"
     ],
     "answer": 1,
     "explanation": "비교급을 강조할 때는 much(훨씬)를 써요. very는 비교급 앞에 쓰지 않아요."
    },
    {
     "id": "m2-g03-mc15",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "I have ___ books than my sister.",
     "options": [
      "many",
      "much",
      "more",
      "most"
     ],
     "answer": 2,
     "explanation": "than 앞에는 비교급이에요. many의 비교급은 more예요."
    },
    {
     "id": "m2-g03-mc16",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "Seoul is one of the ___ cities in the world.",
     "options": [
      "big",
      "bigger",
      "biggest",
      "most big"
     ],
     "answer": 2,
     "explanation": "one of the + 최상급 + 복수 명사예요. big은 g를 한 번 더 써서 biggest예요."
    },
    {
     "id": "m2-g03-mc17",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "Which is ___, the sun or the moon?",
     "options": [
      "big",
      "bigger",
      "biggest",
      "the biggest"
     ],
     "answer": 1,
     "explanation": "둘(the sun, the moon) 중에서 고를 때는 비교급을 써요."
    },
    {
     "id": "m2-g03-mc18",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "She sings ___ than her sister.",
     "options": [
      "good",
      "well",
      "better",
      "best"
     ],
     "answer": 2,
     "explanation": "than 앞에는 비교급이에요. well(잘)의 비교급도 better예요."
    },
    {
     "id": "m2-g03-mc19",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "Today is not as ___ as yesterday.",
     "options": [
      "colder",
      "coldest",
      "cold",
      "more cold"
     ],
     "answer": 2,
     "explanation": "not as ~ as 사이에도 원급을 써요."
    },
    {
     "id": "m2-g03-mc20",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "He runs ___ in his class. (반에서 가장 빨리)",
     "options": [
      "fast",
      "faster",
      "the fastest",
      "more fast"
     ],
     "answer": 2,
     "explanation": "'반에서 가장 빨리'는 최상급이에요. fast의 최상급은 fastest예요."
    },
    {
     "id": "m2-g03-mc21",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "This is the ___ day of my life.",
     "options": [
      "happiest",
      "happier",
      "most happy",
      "happyest"
     ],
     "answer": 0,
     "explanation": "happy는 y를 i로 바꾸고 -est를 붙여 happiest예요."
    },
    {
     "id": "m2-g03-mc22",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "Water is ___ important than money.",
     "options": [
      "much",
      "most",
      "very",
      "more"
     ],
     "answer": 3,
     "explanation": "important처럼 긴 말은 more를 붙여 비교급(more important)을 만들어요."
    },
    {
     "id": "m2-g03-mc23",
     "type": "mc",
     "instruction": "다음 중 원급 - 비교급 - 최상급이 잘못 짝지어진 것을 고르세요.",
     "text": "",
     "options": [
      "big - bigger - biggest",
      "easy - easier - easiest",
      "good - better - best",
      "beautiful - beautifuler - beautifulest"
     ],
     "answer": 3,
     "explanation": "beautiful은 more beautiful - most beautiful이에요."
    },
    {
     "id": "m2-g03-mc24",
     "type": "mc",
     "instruction": "다음 중 어법상 틀린 문장을 고르세요.",
     "text": "",
     "options": [
      "She is taller than her mom.",
      "This is the most expensive watch.",
      "He is very taller than me.",
      "My bag is as heavy as yours."
     ],
     "answer": 2,
     "explanation": "비교급은 very로 강조하지 않아요. much taller가 맞아요."
    },
    {
     "id": "m2-g03-mc25",
     "type": "mc",
     "instruction": "다음 중 어법상 틀린 문장을 고르세요.",
     "text": "",
     "options": [
      "This pen is cheaper than that one.",
      "She is one of the best student in school.",
      "It is the coldest day of the year.",
      "My dog is bigger than yours."
     ],
     "answer": 1,
     "explanation": "one of the + 최상급 뒤에는 복수 명사가 와서 best students가 맞아요."
    },
    {
     "id": "m2-g03-mc26",
     "type": "mc",
     "instruction": "다음 중 어법상 바른 문장을 고르세요.",
     "text": "",
     "options": [
      "He is the more famous actor in Korea.",
      "Today is hoter than yesterday.",
      "This book is more interesting than that one.",
      "My sister is youngest than me."
     ],
     "answer": 2,
     "explanation": "interesting의 비교급은 more interesting이 맞아요."
    },
    {
     "id": "m2-g03-mc27",
     "type": "mc",
     "instruction": "다음 내용과 맞는 문장을 고르세요.\n민지는 13살이고, 소라는 14살이다.",
     "text": "",
     "options": [
      "Minji is younger than Sora.",
      "Minji is as old as Sora.",
      "Minji is older than Sora.",
      "Minji is the oldest of the two."
     ],
     "answer": 0,
     "explanation": "민지가 소라보다 나이가 적으니(13 < 14) Minji is younger than Sora.예요."
    },
    {
     "id": "m2-g03-mc28",
     "type": "mc",
     "instruction": "'내 휴대폰은 네 것만큼 새것이 아니다.'를 바르게 영작한 것을 고르세요.",
     "text": "",
     "options": [
      "My phone is as new as yours.",
      "My phone is newer than yours.",
      "My phone is not as new as yours.",
      "My phone is the newest."
     ],
     "answer": 2,
     "explanation": "'~만큼 …하지 않다'는 not as + 원급 + as예요."
    },
    {
     "id": "m2-g03-mc29",
     "type": "mc",
     "instruction": "다음 내용과 맞는 문장을 고르세요.\n키: 지호 170cm, 민수 165cm, 하나 160cm",
     "text": "",
     "options": [
      "Jiho is the tallest of the three.",
      "Minsu is taller than Jiho.",
      "Jiho is as tall as Hana.",
      "Hana is taller than Jiho."
     ],
     "answer": 0,
     "explanation": "지호가 셋 중 가장 크니 the tallest of the three가 맞아요."
    },
    {
     "id": "m2-g03-mc30",
     "type": "mc",
     "instruction": "다음 문장과 뜻이 같은 것을 고르세요.\nMath is more difficult than English.",
     "text": "",
     "options": [
      "Math is easier than English.",
      "English is more difficult than math.",
      "Math is as difficult as English.",
      "English is easier than math."
     ],
     "answer": 3,
     "explanation": "'수학이 영어보다 어렵다'와 같은 뜻은 '영어가 수학보다 쉽다'예요."
    },
    {
     "id": "m2-g03-sa01",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "This box is ___ than that one. (heavy)",
     "answers": [
      "heavier"
     ],
     "explanation": "자음 + y는 y를 i로 바꾸고 -er을 붙여요."
    },
    {
     "id": "m2-g03-sa02",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "It is ___ in summer than in spring. (hot)",
     "answers": [
      "hotter"
     ],
     "explanation": "hot은 t를 한 번 더 쓰고 -er을 붙여요."
    },
    {
     "id": "m2-g03-sa03",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "My bag is ___ than yours. (expensive)",
     "answers": [
      "more expensive"
     ],
     "explanation": "expensive처럼 긴 말은 more를 앞에 붙여요."
    },
    {
     "id": "m2-g03-sa04",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "She speaks Chinese ___ than I do. (well)",
     "answers": [
      "better"
     ],
     "explanation": "well의 비교급도 better예요."
    },
    {
     "id": "m2-g03-sa05",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "He is the ___ player on our team. (good)",
     "answers": [
      "best"
     ],
     "explanation": "good의 최상급은 best예요."
    },
    {
     "id": "m2-g03-sa06",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "His grades got ___ this year. (bad)",
     "answers": [
      "worse"
     ],
     "explanation": "bad의 비교급은 worse예요."
    },
    {
     "id": "m2-g03-sa07",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "My room is ___ than my brother's room. (dirty)",
     "answers": [
      "dirtier"
     ],
     "explanation": "dirty는 y를 i로 바꾸고 -er을 붙여요."
    },
    {
     "id": "m2-g03-sa08",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "We need ___ chairs for the party. (many)",
     "answers": [
      "more"
     ],
     "explanation": "many의 비교급은 more예요."
    },
    {
     "id": "m2-g03-sa09",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "Jupiter is the ___ planet in our solar system. (big)",
     "answers": [
      "biggest"
     ],
     "explanation": "big은 g를 한 번 더 쓰고 -est를 붙여요."
    },
    {
     "id": "m2-g03-sa10",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "She is the ___ person in my family. (funny)",
     "answers": [
      "funniest"
     ],
     "explanation": "funny는 y를 i로 바꾸고 -est를 붙여요."
    },
    {
     "id": "m2-g03-wr01",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "우리 형은 나보다 키가 크다.",
     "hint": "my brother, taller, than",
     "modelAnswers": [
      "My brother is taller than me.",
      "My brother is taller than I am.",
      "My older brother is taller than me.",
      "My older brother is taller than I am."
     ],
     "explanation": "비교급 taller + than을 써요."
    },
    {
     "id": "m2-g03-wr02",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "이것은 그 가게에서 가장 비싼 가방이다.",
     "hint": "the most expensive, bag, in the store",
     "modelAnswers": [
      "This is the most expensive bag in the store."
     ],
     "explanation": "expensive의 최상급은 the most expensive예요."
    },
    {
     "id": "m2-g03-wr03",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "그 영화는 그 책만큼 재미있다.",
     "hint": "as, interesting, the book",
     "modelAnswers": [
      "The movie is as interesting as the book."
     ],
     "explanation": "'~만큼 …한'은 as + 원급 + as예요."
    },
    {
     "id": "m2-g03-wr04",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "이 버스는 지하철만큼 빠르지 않다.",
     "hint": "not as, fast, the subway",
     "modelAnswers": [
      "This bus is not as fast as the subway.",
      "This bus isn't as fast as the subway."
     ],
     "explanation": "'~만큼 …하지 않은'은 not as + 원급 + as예요."
    },
    {
     "id": "m2-g03-wr05",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "그 시험은 내 생각보다 훨씬 더 어려웠다.",
     "hint": "much, harder, I thought",
     "modelAnswers": [
      "The test was much harder than I thought.",
      "The test was much more difficult than I thought.",
      "The exam was much harder than I thought."
     ],
     "explanation": "비교급을 much로 강조해요."
    },
    {
     "id": "m2-g03-wr06",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "그는 우리 가족 중에서 가장 일찍 일어난다.",
     "hint": "get up, the earliest, in my family",
     "modelAnswers": [
      "He gets up the earliest in my family.",
      "He gets up earliest in my family.",
      "He gets up the earliest in our family."
     ],
     "explanation": "early의 최상급 earliest에 '우리 가족 중에서'는 in my family예요."
    },
    {
     "id": "m2-g03-wr07",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "축구는 한국에서 가장 인기 있는 스포츠 중 하나이다.",
     "hint": "one of, the most popular, sports",
     "modelAnswers": [
      "Soccer is one of the most popular sports in Korea."
     ],
     "explanation": "one of the + 최상급 + 복수 명사(sports)예요."
    },
    {
     "id": "m2-g03-wr08",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "축구는 야구보다 더 신난다.",
     "hint": "more exciting, baseball",
     "modelAnswers": [
      "Soccer is more exciting than baseball."
     ],
     "explanation": "exciting은 긴 단어라 more exciting이에요."
    },
    {
     "id": "m2-g03-wr09",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "기차가 버스보다 더 빠르다.",
     "hint": "faster, the bus",
     "modelAnswers": [
      "The train is faster than the bus.",
      "Trains are faster than buses."
     ],
     "explanation": "fast의 비교급은 faster예요."
    },
    {
     "id": "m2-g03-wr10",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "내 고양이는 개만큼 영리하다.",
     "hint": "as smart as, a dog",
     "modelAnswers": [
      "My cat is as smart as a dog.",
      "My cat is as clever as a dog."
     ],
     "explanation": "'~만큼 …한'은 as + 원급 + as예요."
    }
   ]
  },
  "m2-g04": {
   "id": "m2-g04",
   "grade": "중2",
   "order": 4,
   "title": "문장의 형식",
   "topics": [
    "감각동사 + 형용사 (look, sound, smell, taste, feel)",
    "4형식: 수여동사 + 간접목적어 + 직접목적어",
    "4형식을 3형식으로 바꾸기 (to / for)",
    "5형식: 목적어 + 명사·형용사, 목적어 + to부정사"
   ],
   "concept": {
    "summary": "동사에 따라 뒤에 오는 말의 모양이 달라요. 감각동사 뒤에는 형용사, 수여동사 뒤에는 '사람 + 물건', 5형식 동사 뒤에는 '목적어 + 보어'가 와요.",
    "points": [
     "감각동사(look, sound, smell, taste, feel) 뒤에는 형용사: You look happy. (happily ✗)",
     "감각동사 + like + 명사: It looks like a cat. / That sounds like a good idea.",
     "4형식: 동사 + 사람(~에게) + 물건(~을) → He gave me a book.",
     "3형식으로 바꾸기: 물건을 먼저 쓰고 사람 앞에 전치사 → He gave a book to me.",
     "to를 쓰는 동사: give, send, show, tell, teach, write, lend / for를 쓰는 동사: buy, make, cook, get",
     "5형식(목적어 + 명사·형용사): We call him Max. / The news made me sad. / Keep your room clean.",
     "5형식(목적어 + to부정사): want, ask, tell, advise + 사람 + to + 동사원형 → Mom wants me to study."
    ],
    "examples": [
     {
      "en": "This soup tastes good.",
      "ko": "이 수프는 맛이 좋다."
     },
     {
      "en": "My uncle sent me a letter.",
      "ko": "삼촌이 나에게 편지를 보내 주셨다."
     },
     {
      "en": "She made a cake for her mom.",
      "ko": "그녀는 엄마를 위해 케이크를 만들었다."
     },
     {
      "en": "The movie made me happy.",
      "ko": "그 영화는 나를 행복하게 했다."
     },
     {
      "en": "My teacher told us to be quiet.",
      "ko": "선생님께서 우리에게 조용히 하라고 말씀하셨다."
     }
    ]
   },
   "questions": [
    {
     "id": "m2-g04-mc01",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "You look ___ today.",
     "options": [
      "happy",
      "happily",
      "happiness",
      "to happy"
     ],
     "answer": 0,
     "explanation": "look(~해 보이다) 같은 감각동사 뒤에는 형용사가 와요."
    },
    {
     "id": "m2-g04-mc02",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "This cake tastes ___.",
     "options": [
      "sweetly",
      "sweet",
      "sweetness",
      "to sweet"
     ],
     "answer": 1,
     "explanation": "taste(~한 맛이 나다) 뒤에는 형용사가 와요."
    },
    {
     "id": "m2-g04-mc03",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "That sounds ___ a good idea.",
     "options": [
      "as",
      "to",
      "like",
      "for"
     ],
     "answer": 2,
     "explanation": "감각동사 뒤에 명사가 오면 like를 써요. sound like + 명사(~처럼 들리다)"
    },
    {
     "id": "m2-g04-mc04",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "The flowers smell ___.",
     "options": [
      "nicely",
      "niceness",
      "to nice",
      "nice"
     ],
     "answer": 3,
     "explanation": "smell(~한 냄새가 나다) 뒤에는 형용사가 와요."
    },
    {
     "id": "m2-g04-mc05",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "I feel ___ after a long walk.",
     "options": [
      "tired",
      "tiredly",
      "tire",
      "to tire"
     ],
     "answer": 0,
     "explanation": "feel(~하게 느끼다) 뒤에는 형용사가 와요."
    },
    {
     "id": "m2-g04-mc06",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "He looks ___ a famous actor.",
     "options": [
      "as",
      "like",
      "alike",
      "likes"
     ],
     "answer": 1,
     "explanation": "look 뒤에 명사(a famous actor)가 오면 look like예요."
    },
    {
     "id": "m2-g04-mc07",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "My grandmother gave ___ a nice watch.",
     "options": [
      "my",
      "I",
      "me",
      "mine"
     ],
     "answer": 2,
     "explanation": "give + 사람 + 물건에서 사람 자리에는 목적격(me)이 와요."
    },
    {
     "id": "m2-g04-mc08",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "He showed ___ his new phone.",
     "options": [
      "our",
      "we",
      "ours",
      "us"
     ],
     "answer": 3,
     "explanation": "show + 사람 + 물건에서 사람 자리에는 목적격(us)이 와요."
    },
    {
     "id": "m2-g04-mc09",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "She sent a postcard ___ her friend. (친구에게)",
     "options": [
      "to",
      "for",
      "of",
      "at"
     ],
     "answer": 0,
     "explanation": "send는 3형식으로 바꿀 때 사람 앞에 to를 써요."
    },
    {
     "id": "m2-g04-mc10",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "My dad bought a new bike ___ me. (나에게)",
     "options": [
      "to",
      "for",
      "of",
      "at"
     ],
     "answer": 1,
     "explanation": "buy는 3형식으로 바꿀 때 사람 앞에 for를 써요."
    },
    {
     "id": "m2-g04-mc11",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "Mr. Kim teaches English ___ us. (우리에게)",
     "options": [
      "for",
      "of",
      "to",
      "with"
     ],
     "answer": 2,
     "explanation": "teach는 3형식으로 바꿀 때 사람 앞에 to를 써요."
    },
    {
     "id": "m2-g04-mc12",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "Mom made some cookies ___ us. (우리에게)",
     "options": [
      "to",
      "of",
      "at",
      "for"
     ],
     "answer": 3,
     "explanation": "make는 3형식으로 바꿀 때 사람 앞에 for를 써요."
    },
    {
     "id": "m2-g04-mc13",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "Can you lend ___ your pen?",
     "options": [
      "me",
      "my",
      "I",
      "mine"
     ],
     "answer": 0,
     "explanation": "lend + 사람 + 물건(~에게 …을 빌려주다)에서 사람 자리는 목적격이에요."
    },
    {
     "id": "m2-g04-mc14",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "We call our dog ___.",
     "options": [
      "to Bobo",
      "Bobo",
      "as Bobo",
      "for Bobo"
     ],
     "answer": 1,
     "explanation": "call + 목적어 + 이름(~를 …라고 부르다)에는 전치사를 쓰지 않아요."
    },
    {
     "id": "m2-g04-mc15",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "The news made me ___.",
     "options": [
      "sadly",
      "sadness",
      "sad",
      "to sad"
     ],
     "answer": 2,
     "explanation": "make + 목적어 + 형용사(~를 …하게 만들다)예요."
    },
    {
     "id": "m2-g04-mc16",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "Please keep your room ___.",
     "options": [
      "cleanly",
      "cleaning",
      "to clean",
      "clean"
     ],
     "answer": 3,
     "explanation": "keep + 목적어 + 형용사(~를 …하게 유지하다)예요."
    },
    {
     "id": "m2-g04-mc17",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "My mom wants me ___ my room.",
     "options": [
      "to clean",
      "clean",
      "cleaning",
      "cleaned"
     ],
     "answer": 0,
     "explanation": "want + 사람 + to부정사(~가 …하기를 원하다)예요."
    },
    {
     "id": "m2-g04-mc18",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "The teacher told us ___ quiet.",
     "options": [
      "be",
      "to be",
      "being",
      "are"
     ],
     "answer": 1,
     "explanation": "tell + 사람 + to부정사(~에게 …하라고 말하다)예요."
    },
    {
     "id": "m2-g04-mc19",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "I asked him ___ me.",
     "options": [
      "help",
      "helping",
      "to help",
      "helped"
     ],
     "answer": 2,
     "explanation": "ask + 사람 + to부정사(~에게 …해 달라고 부탁하다)예요."
    },
    {
     "id": "m2-g04-mc20",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "Doctors advise us ___ enough sleep.",
     "options": [
      "get",
      "getting",
      "got",
      "to get"
     ],
     "answer": 3,
     "explanation": "advise + 사람 + to부정사(~에게 …하라고 충고하다)예요."
    },
    {
     "id": "m2-g04-mc21",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "This blanket feels ___.",
     "options": [
      "soft",
      "softly",
      "softness",
      "to soft"
     ],
     "answer": 0,
     "explanation": "feel(~한 느낌이 나다) 뒤에는 형용사가 와요."
    },
    {
     "id": "m2-g04-mc22",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "Can you tell ___ the way to the station?",
     "options": [
      "to me",
      "me",
      "my",
      "for me"
     ],
     "answer": 1,
     "explanation": "tell + 사람 + 물건(4형식)에서는 사람 앞에 전치사를 쓰지 않아요."
    },
    {
     "id": "m2-g04-mc23",
     "type": "mc",
     "instruction": "다음 중 어법상 틀린 문장을 고르세요.",
     "text": "",
     "options": [
      "The pizza smells good.",
      "You look tiredly.",
      "This music sounds great.",
      "The water feels cold."
     ],
     "answer": 1,
     "explanation": "look 뒤에는 형용사가 와서 You look tired.가 맞아요."
    },
    {
     "id": "m2-g04-mc24",
     "type": "mc",
     "instruction": "다음 중 어법상 틀린 문장을 고르세요.",
     "text": "",
     "options": [
      "He gave me a present.",
      "She bought a hat for me.",
      "Dad made a kite to me.",
      "I sent an email to him."
     ],
     "answer": 2,
     "explanation": "make는 사람 앞에 for를 써서 made a kite for me가 맞아요."
    },
    {
     "id": "m2-g04-mc25",
     "type": "mc",
     "instruction": "다음 중 어법상 바른 문장을 고르세요.",
     "text": "",
     "options": [
      "My mom told me clean my room.",
      "He asked me helping him.",
      "She wants me go home.",
      "I want you to come to my party."
     ],
     "answer": 3,
     "explanation": "want + 사람 + to부정사가 맞아요. 나머지는 to clean, to help, to go여야 해요."
    },
    {
     "id": "m2-g04-mc26",
     "type": "mc",
     "instruction": "다음 문장을 3형식으로 바르게 바꾼 것을 고르세요.\nShe told me a funny story.",
     "text": "",
     "options": [
      "She told a funny story to me.",
      "She told a funny story for me.",
      "She told to me a funny story.",
      "She told me to a funny story."
     ],
     "answer": 0,
     "explanation": "tell은 3형식으로 바꿀 때 '물건 + to + 사람' 순서예요."
    },
    {
     "id": "m2-g04-mc27",
     "type": "mc",
     "instruction": "다음 문장을 3형식으로 바르게 바꾼 것을 고르세요.\nMy uncle bought me a soccer ball.",
     "text": "",
     "options": [
      "My uncle bought a soccer ball to me.",
      "My uncle bought for me a soccer ball.",
      "My uncle bought a soccer ball for me.",
      "My uncle bought me for a soccer ball."
     ],
     "answer": 2,
     "explanation": "buy는 3형식으로 바꿀 때 '물건 + for + 사람' 순서예요."
    },
    {
     "id": "m2-g04-mc28",
     "type": "mc",
     "instruction": "빈칸에 들어갈 전치사가 나머지 셋과 다른 것을 고르세요.",
     "text": "",
     "options": [
      "He gave the book ___ me.",
      "She showed her pictures ___ us.",
      "I cooked dinner ___ my family.",
      "Please send this letter ___ Tom."
     ],
     "answer": 2,
     "explanation": "cook은 사람 앞에 for를 써요. give, show, send는 to를 써요."
    },
    {
     "id": "m2-g04-mc29",
     "type": "mc",
     "instruction": "'나는 그 책이 재미있다는 것을 알았다.'를 바르게 영작한 것을 고르세요.",
     "text": "",
     "options": [
      "I found the book interestingly.",
      "I found the book interesting.",
      "I found interesting the book.",
      "I found the book to interesting."
     ],
     "answer": 1,
     "explanation": "find + 목적어 + 형용사 순서예요. 부사는 쓰지 않아요."
    },
    {
     "id": "m2-g04-mc30",
     "type": "mc",
     "instruction": "'선생님은 우리에게 숙제를 하라고 말씀하셨다.'를 바르게 영작한 것을 고르세요.",
     "text": "",
     "options": [
      "The teacher told us do our homework.",
      "The teacher told us doing our homework.",
      "The teacher told to us do our homework.",
      "The teacher told us to do our homework."
     ],
     "answer": 3,
     "explanation": "tell + 사람 + to부정사예요."
    },
    {
     "id": "m2-g04-sa01",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "The song sounds ___. (beautiful, beautifully 중 하나)",
     "answers": [
      "beautiful"
     ],
     "explanation": "sound 뒤에는 형용사가 와요."
    },
    {
     "id": "m2-g04-sa02",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "He gave ___ some advice. (I를 알맞은 형태로)",
     "answers": [
      "me"
     ],
     "explanation": "give + 사람에서 사람 자리는 목적격 me예요."
    },
    {
     "id": "m2-g04-sa03",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "She sent a message ___ her mom. (엄마에게, 알맞은 전치사)",
     "answers": [
      "to"
     ],
     "explanation": "send는 사람 앞에 to를 써요."
    },
    {
     "id": "m2-g04-sa04",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "My dad cooked dinner ___ us. (우리에게, 알맞은 전치사)",
     "answers": [
      "for"
     ],
     "explanation": "cook은 사람 앞에 for를 써요."
    },
    {
     "id": "m2-g04-sa05",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "My parents want me ___ a doctor. (be)",
     "answers": [
      "to be"
     ],
     "explanation": "want + 사람 + to부정사예요."
    },
    {
     "id": "m2-g04-sa06",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "The teacher asked us ___ our names. (write)",
     "answers": [
      "to write"
     ],
     "explanation": "ask + 사람 + to부정사예요."
    },
    {
     "id": "m2-g04-sa07",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "The story made him ___. (angry, angrily 중 하나)",
     "answers": [
      "angry"
     ],
     "explanation": "make + 목적어 + 형용사예요."
    },
    {
     "id": "m2-g04-sa08",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "This bread tastes ___ cheese. (치즈 같은 맛이 난다)",
     "answers": [
      "like"
     ],
     "explanation": "감각동사 뒤에 명사가 오면 like를 써요."
    },
    {
     "id": "m2-g04-sa09",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "Could you show ___ your ticket? (we를 알맞은 형태로)",
     "answers": [
      "us"
     ],
     "explanation": "show + 사람에서 사람 자리는 목적격 us예요."
    },
    {
     "id": "m2-g04-sa10",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "Mom told me ___ my hands. (wash)",
     "answers": [
      "to wash"
     ],
     "explanation": "tell + 사람 + to부정사예요."
    },
    {
     "id": "m2-g04-wr01",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "너 오늘 피곤해 보인다.",
     "hint": "look, tired, today",
     "modelAnswers": [
      "You look tired today.",
      "Today you look tired.",
      "Today, you look tired."
     ],
     "explanation": "look 뒤에 형용사 tired를 써요."
    },
    {
     "id": "m2-g04-wr02",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "이 꽃은 좋은 냄새가 난다.",
     "hint": "this flower, smell, good",
     "modelAnswers": [
      "This flower smells good."
     ],
     "explanation": "smell 뒤에는 형용사 good을 써요."
    },
    {
     "id": "m2-g04-wr03",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "할머니께서 나에게 목도리를 사 주셨다.",
     "hint": "my grandmother, buy, me, a scarf",
     "modelAnswers": [
      "My grandmother bought me a scarf.",
      "My grandmother bought a scarf for me.",
      "My grandma bought me a scarf.",
      "My grandma bought a scarf for me."
     ],
     "explanation": "buy + 사람 + 물건, 또는 buy + 물건 + for + 사람이에요."
    },
    {
     "id": "m2-g04-wr04",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "그는 나에게 그의 사진들을 보여 주었다.",
     "hint": "show, me, his pictures",
     "modelAnswers": [
      "He showed me his pictures.",
      "He showed his pictures to me.",
      "He showed me his photos.",
      "He showed his photos to me."
     ],
     "explanation": "show + 사람 + 물건, 또는 show + 물건 + to + 사람이에요."
    },
    {
     "id": "m2-g04-wr05",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "우리는 그 고양이를 나비라고 부른다.",
     "hint": "call, the cat, Nabi",
     "modelAnswers": [
      "We call the cat Nabi."
     ],
     "explanation": "call + 목적어 + 이름이에요."
    },
    {
     "id": "m2-g04-wr06",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "그 소식은 우리를 행복하게 만들었다.",
     "hint": "the news, make, us, happy",
     "modelAnswers": [
      "The news made us happy."
     ],
     "explanation": "make + 목적어 + 형용사예요."
    },
    {
     "id": "m2-g04-wr07",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "선생님은 우리가 매일 책을 읽기를 원하신다.",
     "hint": "our teacher, want, us, read books",
     "modelAnswers": [
      "Our teacher wants us to read books every day.",
      "The teacher wants us to read books every day."
     ],
     "explanation": "want + 사람 + to부정사예요."
    },
    {
     "id": "m2-g04-wr08",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "그는 나에게 그 상자를 옮겨 달라고 부탁했다.",
     "hint": "ask, me, carry the box",
     "modelAnswers": [
      "He asked me to carry the box."
     ],
     "explanation": "ask + 사람 + to부정사예요."
    },
    {
     "id": "m2-g04-wr09",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "그녀의 목소리는 천사처럼 들린다.",
     "hint": "voice, sound like, an angel",
     "modelAnswers": [
      "Her voice sounds like an angel.",
      "Her voice sounds like an angel's."
     ],
     "explanation": "sound 뒤에 명사가 오면 sound like예요."
    },
    {
     "id": "m2-g04-wr10",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "선생님은 우리에게 수학을 가르쳐 주신다.",
     "hint": "the teacher, teach, us, math",
     "modelAnswers": [
      "The teacher teaches us math.",
      "Our teacher teaches us math.",
      "The teacher teaches math to us.",
      "Our teacher teaches math to us."
     ],
     "explanation": "teach + 사람 + 물건, 또는 teach + 물건 + to + 사람이에요."
    }
   ]
  },
  "m2-g05": {
   "id": "m2-g05",
   "grade": "중2",
   "order": 5,
   "title": "접속사",
   "topics": [
    "시간 접속사 when, while, before, after, until",
    "이유 because와 because of, 결과 so",
    "조건 if와 시간·조건 부사절의 현재시제",
    "명사절 that, both A and B, either A or B"
   ],
   "concept": {
    "summary": "접속사는 두 문장을 이어 줘요. 시간·이유·조건·결과를 나타내는 접속사와 '~라는 것'을 나타내는 that이 있어요.",
    "points": [
     "시간: when(~할 때), while(~하는 동안), before(~하기 전에), after(~한 후에), until(~할 때까지)",
     "이유: because + 주어 + 동사 / because of + 명사 → because it rained / because of the rain",
     "결과: so(그래서) → It rained, so I stayed home.",
     "조건: if(만약 ~하면) → If you hurry, you can catch the bus.",
     "시간·조건을 나타내는 when, if, before, after 뒤에서는 미래의 일도 현재시제: If it rains tomorrow, I will stay home. (will rain ✗)",
     "that + 주어 + 동사(~라는 것): I think that he is kind. 이때 that은 생략할 수 있어요",
     "while(접속사) + 주어 + 동사 / during(전치사) + 명사 → while I was sleeping / during the night",
     "both A and B(A와 B 둘 다)는 복수 동사, either A or B는 'A나 B 둘 중 하나'"
    ],
    "examples": [
     {
      "en": "When I was young, I lived in Busan.",
      "ko": "나는 어렸을 때 부산에 살았다."
     },
     {
      "en": "I stayed home because I was sick.",
      "ko": "나는 아파서 집에 있었다."
     },
     {
      "en": "If it snows tomorrow, we will make a snowman.",
      "ko": "내일 눈이 오면 우리는 눈사람을 만들 것이다."
     },
     {
      "en": "I think that she is right.",
      "ko": "나는 그녀가 옳다고 생각한다."
     },
     {
      "en": "Both Tom and Jerry are my friends.",
      "ko": "Tom과 Jerry 둘 다 내 친구다."
     }
    ]
   },
   "questions": [
    {
     "id": "m2-g05-mc01",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "___ I was five years old, I lived in Busan.",
     "options": [
      "When",
      "So",
      "That",
      "Or"
     ],
     "answer": 0,
     "explanation": "'~할 때'는 when이에요."
    },
    {
     "id": "m2-g05-mc02",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "I stayed home ___ I was sick.",
     "options": [
      "so",
      "because",
      "or",
      "that"
     ],
     "answer": 1,
     "explanation": "아팠던 것이 집에 있은 이유라서 because예요."
    },
    {
     "id": "m2-g05-mc03",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "It was raining, ___ we didn't go out.",
     "options": [
      "because",
      "if",
      "so",
      "when"
     ],
     "answer": 2,
     "explanation": "비가 온 결과로 나가지 않았으니 so(그래서)예요."
    },
    {
     "id": "m2-g05-mc04",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "We couldn't play soccer ___ the rain.",
     "options": [
      "because",
      "so",
      "when",
      "because of"
     ],
     "answer": 3,
     "explanation": "뒤에 명사(the rain)가 오면 because of를 써요."
    },
    {
     "id": "m2-g05-mc05",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "If you ___ me the truth, I will forgive you.",
     "options": [
      "tell",
      "will tell",
      "told",
      "telling"
     ],
     "answer": 0,
     "explanation": "조건을 나타내는 if 뒤에서는 미래의 일도 현재시제로 써요."
    },
    {
     "id": "m2-g05-mc06",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "I'll call you when I ___ home.",
     "options": [
      "will get",
      "get",
      "got",
      "getting"
     ],
     "answer": 1,
     "explanation": "시간을 나타내는 when 뒤에서는 미래의 일도 현재시제로 써요."
    },
    {
     "id": "m2-g05-mc07",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "I think ___ he is honest.",
     "options": [
      "what",
      "because",
      "that",
      "if"
     ],
     "answer": 2,
     "explanation": "'~라는 것'을 나타내는 접속사는 that이에요."
    },
    {
     "id": "m2-g05-mc08",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "Wash your hands ___ you eat.",
     "options": [
      "so",
      "that",
      "but",
      "before"
     ],
     "answer": 3,
     "explanation": "'먹기 전에'는 before예요."
    },
    {
     "id": "m2-g05-mc09",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "Don't use your phone ___ you are driving.",
     "options": [
      "while",
      "during",
      "that",
      "so"
     ],
     "answer": 0,
     "explanation": "뒤에 주어 + 동사가 오면 while을 써요. during 뒤에는 명사가 와요."
    },
    {
     "id": "m2-g05-mc10",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "I waited for her ___ she came.",
     "options": [
      "during",
      "until",
      "that",
      "because of"
     ],
     "answer": 1,
     "explanation": "'~할 때까지'는 until이에요."
    },
    {
     "id": "m2-g05-mc11",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "Both Tom and Jerry ___ my friends.",
     "options": [
      "is",
      "am",
      "are",
      "be"
     ],
     "answer": 2,
     "explanation": "both A and B가 주어면 복수라서 are를 써요."
    },
    {
     "id": "m2-g05-mc12",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "You can have either tea ___ coffee.",
     "options": [
      "and",
      "but",
      "nor",
      "or"
     ],
     "answer": 3,
     "explanation": "either A or B는 'A나 B 둘 중 하나'예요."
    },
    {
     "id": "m2-g05-mc13",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "If you ___ hurry, you will miss the bus.",
     "options": [
      "don't",
      "won't",
      "didn't",
      "aren't"
     ],
     "answer": 0,
     "explanation": "조건을 나타내는 if 뒤에서는 미래의 일도 현재시제로 써서 don't예요."
    },
    {
     "id": "m2-g05-mc14",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "I know ___ you are busy.",
     "options": [
      "what",
      "that",
      "because of",
      "so"
     ],
     "answer": 1,
     "explanation": "'네가 바쁘다는 것'을 아니까 that이에요."
    },
    {
     "id": "m2-g05-mc15",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "After he ___ dinner, he watched TV.",
     "options": [
      "eats",
      "will eat",
      "ate",
      "eating"
     ],
     "answer": 2,
     "explanation": "TV를 본 것(watched)보다 먼저 지난 일이라 과거형 ate예요."
    },
    {
     "id": "m2-g05-mc16",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "When she ___ tomorrow, I will give her this gift.",
     "options": [
      "will come",
      "came",
      "come",
      "comes"
     ],
     "answer": 3,
     "explanation": "시간을 나타내는 when 뒤에서는 미래의 일도 현재시제로 써요. 주어 she라서 comes예요."
    },
    {
     "id": "m2-g05-mc17",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "I was late for school ___ I missed the bus.",
     "options": [
      "because",
      "because of",
      "that",
      "during"
     ],
     "answer": 0,
     "explanation": "뒤에 주어 + 동사(I missed)가 오면 because를 써요."
    },
    {
     "id": "m2-g05-mc18",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "He is ___ smart and kind.",
     "options": [
      "either",
      "both",
      "neither",
      "or"
     ],
     "answer": 1,
     "explanation": "'A와 B 둘 다'는 both A and B예요."
    },
    {
     "id": "m2-g05-mc19",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "I hope ___ you get well soon.",
     "options": [
      "what",
      "if",
      "that",
      "because"
     ],
     "answer": 2,
     "explanation": "'~하기를 바라다'는 hope that + 주어 + 동사예요."
    },
    {
     "id": "m2-g05-mc20",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "The game was canceled ___ the heavy snow.",
     "options": [
      "because",
      "so",
      "while",
      "because of"
     ],
     "answer": 3,
     "explanation": "뒤에 명사(the heavy snow)가 오면 because of예요."
    },
    {
     "id": "m2-g05-mc21",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "Call me ___ you need help.",
     "options": [
      "if",
      "so",
      "that",
      "but"
     ],
     "answer": 0,
     "explanation": "'도움이 필요하면'이라는 조건이라 if예요."
    },
    {
     "id": "m2-g05-mc22",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "I didn't go to the party ___ I was tired.",
     "options": [
      "so",
      "because",
      "that",
      "during"
     ],
     "answer": 1,
     "explanation": "피곤했던 것이 파티에 안 간 이유라서 because예요."
    },
    {
     "id": "m2-g05-mc23",
     "type": "mc",
     "instruction": "다음 중 어법상 틀린 문장을 고르세요.",
     "text": "",
     "options": [
      "If it snows tomorrow, we will make a snowman.",
      "I will call you when I arrive.",
      "If it will rain tomorrow, I will stay home.",
      "I think that she is right."
     ],
     "answer": 2,
     "explanation": "조건의 if 뒤에서는 미래도 현재시제라서 If it rains tomorrow가 맞아요."
    },
    {
     "id": "m2-g05-mc24",
     "type": "mc",
     "instruction": "다음 중 어법상 틀린 문장을 고르세요.",
     "text": "",
     "options": [
      "I was late because of the traffic.",
      "It was cold, so I wore a coat.",
      "Both my sister and I like pizza.",
      "We stayed inside because the rain."
     ],
     "answer": 3,
     "explanation": "뒤에 명사(the rain)가 오면 because of를 써야 해요."
    },
    {
     "id": "m2-g05-mc25",
     "type": "mc",
     "instruction": "다음 중 어법상 바른 문장을 고르세요.",
     "text": "",
     "options": [
      "She was happy because she passed the test.",
      "Both Mina and Jisu is in my class.",
      "I will wait here until you will come back.",
      "During I was sleeping, it snowed."
     ],
     "answer": 0,
     "explanation": "because + 주어 + 동사가 맞아요. 나머지는 are, until you come back, While I was sleeping이어야 해요."
    },
    {
     "id": "m2-g05-mc26",
     "type": "mc",
     "instruction": "두 문장을 뜻에 맞게 한 문장으로 바르게 이은 것을 고르세요.\nI was hungry. + I ate a sandwich.",
     "text": "",
     "options": [
      "I was hungry because I ate a sandwich.",
      "I was hungry, so I ate a sandwich.",
      "I was hungry, but I ate a sandwich.",
      "I was hungry because of I ate a sandwich."
     ],
     "answer": 1,
     "explanation": "배가 고팠던 결과로 샌드위치를 먹었으니 so로 이어요."
    },
    {
     "id": "m2-g05-mc27",
     "type": "mc",
     "instruction": "다음 문장과 뜻이 같은 것을 고르세요.\nI turned on the fan because it was hot.",
     "text": "",
     "options": [
      "I turned on the fan, so it was hot.",
      "It was hot because I turned on the fan.",
      "It was hot, so I turned on the fan.",
      "I turned on the fan, but it was hot."
     ],
     "answer": 2,
     "explanation": "더워서(이유) 선풍기를 켰으니(결과) 'It was hot, so ~'와 뜻이 같아요."
    },
    {
     "id": "m2-g05-mc28",
     "type": "mc",
     "instruction": "'나는 그가 곧 돌아올 거라고 생각한다.'를 바르게 영작한 것을 고르세요.",
     "text": "",
     "options": [
      "I think what he will come back soon.",
      "I think because he will come back soon.",
      "I think if he comes back soon.",
      "I think that he will come back soon."
     ],
     "answer": 3,
     "explanation": "'~라고 생각하다'는 think that + 주어 + 동사예요."
    },
    {
     "id": "m2-g05-mc29",
     "type": "mc",
     "instruction": "'나는 집에 도착했을 때 매우 배가 고팠다.'를 바르게 영작한 것을 고르세요.",
     "text": "",
     "options": [
      "When I arrived home, I was very hungry.",
      "When I arrive home, I was very hungry.",
      "When I will arrive home, I was very hungry.",
      "Because I arrived home, I was very hungry."
     ],
     "answer": 0,
     "explanation": "지난 일이라 When I arrived home(과거)이에요."
    },
    {
     "id": "m2-g05-mc30",
     "type": "mc",
     "instruction": "'만약 내일 날씨가 좋으면, 우리는 소풍을 갈 것이다.'를 바르게 영작한 것을 고르세요.",
     "text": "",
     "options": [
      "If the weather will be nice tomorrow, we will go on a picnic.",
      "If the weather is nice tomorrow, we will go on a picnic.",
      "If the weather is nice tomorrow, we went on a picnic.",
      "When the weather was nice tomorrow, we will go on a picnic."
     ],
     "answer": 1,
     "explanation": "조건의 if 뒤는 현재시제(is), 앞으로 할 일은 will go예요."
    },
    {
     "id": "m2-g05-sa01",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "If it ___ tomorrow, we will cancel the game. (rain)",
     "answers": [
      "rains"
     ],
     "explanation": "조건의 if 뒤에서는 미래의 일도 현재시제로 써요."
    },
    {
     "id": "m2-g05-sa02",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "I will call you when I ___ at the station. (arrive)",
     "answers": [
      "arrive"
     ],
     "explanation": "시간의 when 뒤에서는 미래의 일도 현재시제로 써요."
    },
    {
     "id": "m2-g05-sa03",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "We stayed home ___ the storm. (because를 알맞게)",
     "answers": [
      "because of"
     ],
     "explanation": "뒤에 명사(the storm)가 오면 because of예요."
    },
    {
     "id": "m2-g05-sa04",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "I think ___ the movie will be fun. (알맞은 접속사)",
     "answers": [
      "that"
     ],
     "explanation": "'~라는 것'은 접속사 that이에요."
    },
    {
     "id": "m2-g05-sa05",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "Both my mom and my dad ___ teachers. (be)",
     "answers": [
      "are"
     ],
     "explanation": "both A and B는 복수라서 are예요."
    },
    {
     "id": "m2-g05-sa06",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "I was tired, ___ I went to bed early. (결과를 나타내는 접속사)",
     "answers": [
      "so"
     ],
     "explanation": "결과(그래서)를 나타내는 접속사는 so예요."
    },
    {
     "id": "m2-g05-sa07",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "Don't talk ___ you are eating. (~하는 동안)",
     "answers": [
      "while"
     ],
     "explanation": "'~하는 동안'은 while + 주어 + 동사예요."
    },
    {
     "id": "m2-g05-sa08",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "Let's wait here ___ the rain stops. (~할 때까지)",
     "answers": [
      "until",
      "till"
     ],
     "explanation": "'~할 때까지'는 until이에요."
    },
    {
     "id": "m2-g05-sa09",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "Brush your teeth ___ you go to bed. (~하기 전에)",
     "answers": [
      "before"
     ],
     "explanation": "'~하기 전에'는 before예요."
    },
    {
     "id": "m2-g05-sa10",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "You can choose either pizza ___ pasta. (알맞은 접속사)",
     "answers": [
      "or"
     ],
     "explanation": "either A or B예요."
    },
    {
     "id": "m2-g05-wr01",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "나는 어렸을 때 키가 작았다.",
     "hint": "when, young, short",
     "modelAnswers": [
      "When I was young, I was short.",
      "I was short when I was young.",
      "When I was young I was short."
     ],
     "explanation": "'~할 때'는 when + 주어 + 동사예요."
    },
    {
     "id": "m2-g05-wr02",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "나는 배가 아팠기 때문에 학교에 가지 않았다.",
     "hint": "because, have a stomachache, go to school",
     "modelAnswers": [
      "I didn't go to school because I had a stomachache.",
      "I did not go to school because I had a stomachache.",
      "Because I had a stomachache, I didn't go to school."
     ],
     "explanation": "이유는 because + 주어 + 동사예요."
    },
    {
     "id": "m2-g05-wr03",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "비가 와서 우리는 집에 있었다.",
     "hint": "rain, so, stay home",
     "modelAnswers": [
      "It rained, so we stayed home.",
      "It was raining, so we stayed home."
     ],
     "explanation": "결과는 so로 이어요."
    },
    {
     "id": "m2-g05-wr04",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "네가 열심히 연습하면 시합에서 이길 것이다.",
     "hint": "if, practice hard, win the game",
     "modelAnswers": [
      "If you practice hard, you will win the game.",
      "If you practice hard, you'll win the game.",
      "You will win the game if you practice hard.",
      "You'll win the game if you practice hard."
     ],
     "explanation": "if 뒤는 현재시제(practice), 앞으로 일어날 일은 will이에요."
    },
    {
     "id": "m2-g05-wr05",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "그 소문이 사실이 아니라는 것을 모두가 안다.",
     "hint": "Everyone, know, that, the rumor, not true",
     "modelAnswers": [
      "Everyone knows that the rumor is not true.",
      "Everyone knows that the rumor isn't true.",
      "Everyone knows the rumor is not true.",
      "Everyone knows the rumor isn't true."
     ],
     "explanation": "know that + 주어 + 동사예요. that은 생략할 수 있어요."
    },
    {
     "id": "m2-g05-wr06",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "우리는 저녁을 먹은 후에 산책을 했다.",
     "hint": "after, have dinner, take a walk",
     "modelAnswers": [
      "We took a walk after we had dinner.",
      "After we had dinner, we took a walk.",
      "After we had dinner we took a walk."
     ],
     "explanation": "'~한 후에'는 after + 주어 + 동사예요."
    },
    {
     "id": "m2-g05-wr07",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "민수와 지호 둘 다 축구를 좋아한다.",
     "hint": "both, and, like soccer",
     "modelAnswers": [
      "Both Minsu and Jiho like soccer."
     ],
     "explanation": "both A and B는 복수라서 like예요."
    },
    {
     "id": "m2-g05-wr08",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "나는 그 소식이 사실이기를 바란다.",
     "hint": "hope, that, the news, true",
     "modelAnswers": [
      "I hope that the news is true.",
      "I hope the news is true."
     ],
     "explanation": "hope that + 주어 + 동사예요."
    },
    {
     "id": "m2-g05-wr09",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "숙제하는 동안 음악을 듣지 마라.",
     "hint": "while, do your homework, listen to music",
     "modelAnswers": [
      "Don't listen to music while you do your homework.",
      "Don't listen to music while you are doing your homework.",
      "Do not listen to music while you do your homework.",
      "While you do your homework, don't listen to music."
     ],
     "explanation": "'~하는 동안'은 while + 주어 + 동사예요."
    },
    {
     "id": "m2-g05-wr10",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "나는 시끄러운 소음 때문에 잠을 잘 수 없었다.",
     "hint": "because of, the loud noise, sleep",
     "modelAnswers": [
      "I couldn't sleep because of the loud noise.",
      "I could not sleep because of the loud noise.",
      "Because of the loud noise, I couldn't sleep.",
      "Because of the loud noise, I could not sleep."
     ],
     "explanation": "뒤에 명사(the loud noise)가 오면 because of예요."
    }
   ]
  },
  "m2-g06": {
   "id": "m2-g06",
   "grade": "중2",
   "order": 6,
   "title": "현재완료",
   "topics": [
    "have/has + 과거분사",
    "경험 (ever, never, before)",
    "계속 (for, since)",
    "완료 (just, already, yet)",
    "have been to와 have gone to",
    "현재완료와 함께 쓰지 않는 말 (yesterday, ago, last, when)"
   ],
   "concept": {
    "summary": "현재완료(have/has + 과거분사)는 과거에 시작한 일이 지금과 이어져 있을 때 써요. 경험·계속·완료·결과의 뜻이 있어요.",
    "points": [
     "모양: have/has + 과거분사(p.p.) → I have finished. / She has lived here.",
     "부정: have/has + not + p.p. (haven't, hasn't) / 의문: Have/Has + 주어 + p.p. ~?",
     "경험(~해 본 적 있다): ever, never, before, once, twice → Have you ever been to Jeju?",
     "계속(~해 왔다): for + 기간(for three years), since + 시작 시점(since 2020)",
     "완료(막 ~했다): just, already(긍정문), yet(부정문·의문문)",
     "have been to(~에 가 본 적 있다) / have gone to(~에 가 버리고 지금 여기 없다)",
     "yesterday, ago, last ~, when처럼 지난 때를 딱 집는 말은 현재완료와 쓰지 않고 과거형과 써요"
    ],
    "examples": [
     {
      "en": "I have lived in Seoul for five years.",
      "ko": "나는 5년 동안 서울에 살아 왔다."
     },
     {
      "en": "Have you ever seen a panda?",
      "ko": "너는 판다를 본 적이 있니?"
     },
     {
      "en": "She has just finished her homework.",
      "ko": "그녀는 막 숙제를 끝냈다."
     },
     {
      "en": "He has gone to London.",
      "ko": "그는 런던에 가 버렸다. (지금 여기 없다)"
     },
     {
      "en": "I haven't eaten lunch yet.",
      "ko": "나는 아직 점심을 먹지 않았다."
     }
    ]
   },
   "questions": [
    {
     "id": "m2-g06-mc01",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "I have ___ this movie before.",
     "options": [
      "see",
      "saw",
      "seen",
      "seeing"
     ],
     "answer": 2,
     "explanation": "현재완료는 have + 과거분사예요. see의 과거분사는 seen이에요."
    },
    {
     "id": "m2-g06-mc02",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "She ___ in Busan since 2020.",
     "options": [
      "lives",
      "has lived",
      "lived",
      "is live"
     ],
     "answer": 1,
     "explanation": "since 2020(2020년부터 지금까지)는 현재완료 has lived와 써요."
    },
    {
     "id": "m2-g06-mc03",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "They have known each other ___ ten years.",
     "options": [
      "since",
      "ago",
      "for",
      "during"
     ],
     "answer": 2,
     "explanation": "기간(ten years) 앞에는 for를 써요."
    },
    {
     "id": "m2-g06-mc04",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "I have studied English ___ I was eight.",
     "options": [
      "for",
      "ago",
      "during",
      "since"
     ],
     "answer": 3,
     "explanation": "시작한 때(I was eight) 앞에는 since를 써요."
    },
    {
     "id": "m2-g06-mc05",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "Have you ___ been to Jeju Island?",
     "options": [
      "ever",
      "yet",
      "ago",
      "since"
     ],
     "answer": 0,
     "explanation": "경험을 물을 때는 Have you ever ~?를 써요."
    },
    {
     "id": "m2-g06-mc06",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "I haven't finished my homework ___.",
     "options": [
      "already",
      "yet",
      "ago",
      "since"
     ],
     "answer": 1,
     "explanation": "부정문에서 '아직'은 yet이에요."
    },
    {
     "id": "m2-g06-mc07",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "He has ___ arrived. He is here now.",
     "options": [
      "yet",
      "ago",
      "just",
      "ever"
     ],
     "answer": 2,
     "explanation": "'막 ~했다'는 have/has just + 과거분사예요."
    },
    {
     "id": "m2-g06-mc08",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "We ___ to Japan last year.",
     "options": [
      "have gone",
      "have been",
      "has gone",
      "went"
     ],
     "answer": 3,
     "explanation": "last year처럼 지난 때를 딱 집는 말은 과거형과 써요."
    },
    {
     "id": "m2-g06-mc09",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "My brother ___ to Canada. He isn't here now.",
     "options": [
      "has gone",
      "has been",
      "have gone",
      "have been"
     ],
     "answer": 0,
     "explanation": "가 버려서 지금 여기 없으면 has gone to예요."
    },
    {
     "id": "m2-g06-mc10",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "I have ___ to Paris twice.",
     "options": [
      "gone",
      "been",
      "go",
      "went"
     ],
     "answer": 1,
     "explanation": "'~에 가 본 적 있다'는 have been to예요."
    },
    {
     "id": "m2-g06-mc11",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "___ she finished her work yet?",
     "options": [
      "Have",
      "Did",
      "Has",
      "Is"
     ],
     "answer": 2,
     "explanation": "주어가 she라서 Has + 주어 + 과거분사 ~?예요."
    },
    {
     "id": "m2-g06-mc12",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "I ___ my keys. I can't find them.",
     "options": [
      "lose",
      "am losing",
      "was lost",
      "have lost"
     ],
     "answer": 3,
     "explanation": "잃어버려서 지금도 없다는 결과라 have lost예요."
    },
    {
     "id": "m2-g06-mc13",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "They ___ the game an hour ago.",
     "options": [
      "finished",
      "have finished",
      "has finished",
      "finish"
     ],
     "answer": 0,
     "explanation": "an hour ago(한 시간 전)는 과거형과 써요."
    },
    {
     "id": "m2-g06-mc14",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "Tom has ___ his homework already.",
     "options": [
      "do",
      "done",
      "did",
      "doing"
     ],
     "answer": 1,
     "explanation": "has + 과거분사라서 do의 과거분사 done이에요."
    },
    {
     "id": "m2-g06-mc15",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "I have never ___ a horse.",
     "options": [
      "rode",
      "rides",
      "ridden",
      "ride"
     ],
     "answer": 2,
     "explanation": "ride의 과거분사는 ridden이에요."
    },
    {
     "id": "m2-g06-mc16",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "We have ___ each other since we were kids.",
     "options": [
      "know",
      "knew",
      "knowing",
      "known"
     ],
     "answer": 3,
     "explanation": "know의 과거분사는 known이에요."
    },
    {
     "id": "m2-g06-mc17",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "How long ___ you lived here?",
     "options": [
      "have",
      "did",
      "are",
      "do"
     ],
     "answer": 0,
     "explanation": "'얼마나 오래 ~해 왔니?'는 How long have you + 과거분사 ~?예요."
    },
    {
     "id": "m2-g06-mc18",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "She ___ a letter to her friend yesterday.",
     "options": [
      "has written",
      "wrote",
      "have written",
      "writes"
     ],
     "answer": 1,
     "explanation": "yesterday는 과거형과 써요."
    },
    {
     "id": "m2-g06-mc19",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "Have you eaten lunch? — No, I ___.",
     "options": [
      "don't",
      "didn't",
      "haven't",
      "hasn't"
     ],
     "answer": 2,
     "explanation": "Have you ~?에는 Yes, I have. / No, I haven't.로 답해요."
    },
    {
     "id": "m2-g06-mc20",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "It ___ for three days.",
     "options": [
      "rains",
      "rained since",
      "is raining since",
      "has rained"
     ],
     "answer": 3,
     "explanation": "for three days(사흘 동안 지금까지)는 현재완료 has rained와 써요."
    },
    {
     "id": "m2-g06-mc21",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "I've ___ read that book. I read it last week.",
     "options": [
      "already",
      "yet",
      "ever",
      "since"
     ],
     "answer": 0,
     "explanation": "긍정문에서 '이미'는 already예요."
    },
    {
     "id": "m2-g06-mc22",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "Has he ___ to school? — Yes, he left ten minutes ago.",
     "options": [
      "been",
      "gone",
      "go",
      "went"
     ],
     "answer": 1,
     "explanation": "학교에 가 버려서 지금 여기 없는지 물으니 gone이에요."
    },
    {
     "id": "m2-g06-mc23",
     "type": "mc",
     "instruction": "다음 중 어법상 틀린 문장을 고르세요.",
     "text": "",
     "options": [
      "I have lived here for a long time.",
      "She has just come home.",
      "I have seen him yesterday.",
      "Have you ever tried kimchi?"
     ],
     "answer": 2,
     "explanation": "yesterday는 현재완료와 쓰지 않아요. I saw him yesterday.가 맞아요."
    },
    {
     "id": "m2-g06-mc24",
     "type": "mc",
     "instruction": "다음 중 어법상 틀린 문장을 고르세요.",
     "text": "",
     "options": [
      "He has gone to the library.",
      "We have known her since 2019.",
      "I haven't cleaned my room yet.",
      "She has lived here since three years."
     ],
     "answer": 3,
     "explanation": "기간(three years) 앞에는 for를 써서 for three years예요."
    },
    {
     "id": "m2-g06-mc25",
     "type": "mc",
     "instruction": "다음 중 어법상 바른 문장을 고르세요.",
     "text": "",
     "options": [
      "I have been to Jeju Island three times.",
      "When have you met him?",
      "He has finished his work two hours ago.",
      "Did you ever been to London?"
     ],
     "answer": 0,
     "explanation": "횟수(three times)로 경험을 말하는 현재완료예요. when·ago는 과거형과 써요."
    },
    {
     "id": "m2-g06-mc26",
     "type": "mc",
     "instruction": "다음 문장의 뜻을 가장 잘 나타낸 것을 고르세요.\nJisu has gone to Japan.",
     "text": "",
     "options": [
      "Jisu went to Japan, and she is back now.",
      "Jisu has been to Japan.",
      "Jisu has gone to Japan, so she isn't here now.",
      "Jisu goes to Japan every year."
     ],
     "answer": 2,
     "explanation": "has gone to는 '가 버려서 지금 여기 없다'는 뜻이에요."
    },
    {
     "id": "m2-g06-mc27",
     "type": "mc",
     "instruction": "'너는 태국 음식을 먹어 본 적이 있니?'를 바르게 영작한 것을 고르세요.",
     "text": "",
     "options": [
      "Have you ever eaten Thai food?",
      "Do you ever eat Thai food?",
      "Did you ever eaten Thai food?",
      "Have you ever ate Thai food?"
     ],
     "answer": 0,
     "explanation": "경험은 Have you ever + 과거분사 ~?예요. eat의 과거분사는 eaten이에요."
    },
    {
     "id": "m2-g06-mc28",
     "type": "mc",
     "instruction": "'나는 5년 동안 피아노를 배워 왔다.'를 바르게 영작한 것을 고르세요.",
     "text": "",
     "options": [
      "I am learning the piano for five years.",
      "I have learned the piano for five years.",
      "I learned the piano since five years.",
      "I have learned the piano since five years."
     ],
     "answer": 1,
     "explanation": "기간(five years) 동안 지금까지 이어진 일은 현재완료 + for예요."
    },
    {
     "id": "m2-g06-mc29",
     "type": "mc",
     "instruction": "'그녀가 창문을 깨뜨렸다(그래서 지금 깨져 있다).'를 바르게 영작한 것을 고르세요.",
     "text": "",
     "options": [
      "She has broken the window last night.",
      "She has broke the window.",
      "She broken the window.",
      "She has broken the window."
     ],
     "answer": 3,
     "explanation": "has + 과거분사(broken)예요. last night는 현재완료와 쓰지 않아요."
    },
    {
     "id": "m2-g06-mc30",
     "type": "mc",
     "instruction": "현재완료의 쓰임이 '계속'인 것을 고르세요.",
     "text": "",
     "options": [
      "I have been to Busan before.",
      "He has already left.",
      "They have lived here since 2015.",
      "I have never seen snow."
     ],
     "answer": 2,
     "explanation": "since 2015는 지금까지 이어지는 '계속'이에요. 나머지는 경험이나 완료예요."
    },
    {
     "id": "m2-g06-sa01",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "I have ___ him for three years. (know)",
     "answers": [
      "known"
     ],
     "explanation": "know의 과거분사는 known이에요."
    },
    {
     "id": "m2-g06-sa02",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "She ___ already finished her lunch. (have를 알맞은 형태로)",
     "answers": [
      "has"
     ],
     "explanation": "주어가 she라서 has예요."
    },
    {
     "id": "m2-g06-sa03",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "I have had this bike ___ I was ten. (for, since 중 하나)",
     "answers": [
      "since"
     ],
     "explanation": "시작한 때(I was ten) 앞에는 since예요."
    },
    {
     "id": "m2-g06-sa04",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "He has studied Chinese ___ two years. (for, since 중 하나)",
     "answers": [
      "for"
     ],
     "explanation": "기간(two years) 앞에는 for예요."
    },
    {
     "id": "m2-g06-sa05",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "Have you ever ___ a ghost? (see)",
     "answers": [
      "seen"
     ],
     "explanation": "see의 과거분사는 seen이에요."
    },
    {
     "id": "m2-g06-sa06",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "I haven't called her ___. (아직)",
     "answers": [
      "yet"
     ],
     "explanation": "부정문에서 '아직'은 yet이에요."
    },
    {
     "id": "m2-g06-sa07",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "My dad has ___ to Seoul. He will come back tomorrow. (가 버렸다)",
     "answers": [
      "gone"
     ],
     "explanation": "가 버려서 지금 없으면 has gone to예요."
    },
    {
     "id": "m2-g06-sa08",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "I ___ him two days ago. (meet)",
     "answers": [
      "met"
     ],
     "explanation": "two days ago는 과거형 met과 써요."
    },
    {
     "id": "m2-g06-sa09",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "She has ___ written a letter. (막)",
     "answers": [
      "just"
     ],
     "explanation": "'막 ~했다'는 has just + 과거분사예요."
    },
    {
     "id": "m2-g06-sa10",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "Have you finished your homework? — Yes, I ___.",
     "answers": [
      "have"
     ],
     "explanation": "Have you ~?에 긍정으로 답할 때는 Yes, I have.예요."
    },
    {
     "id": "m2-g06-wr01",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "나는 전에 그 박물관을 방문한 적이 있다.",
     "hint": "visit, the museum, before",
     "modelAnswers": [
      "I have visited the museum before.",
      "I've visited the museum before."
     ],
     "explanation": "경험은 have + 과거분사(visited)예요."
    },
    {
     "id": "m2-g06-wr02",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "그녀는 3년 동안 영어를 가르쳐 왔다.",
     "hint": "teach, English, for",
     "modelAnswers": [
      "She has taught English for three years.",
      "She's taught English for three years.",
      "She has taught English for 3 years.",
      "She has been teaching English for three years."
     ],
     "explanation": "계속은 has + 과거분사(taught) + for + 기간이에요."
    },
    {
     "id": "m2-g06-wr03",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "너는 기린을 본 적이 있니?",
     "hint": "ever, see, a giraffe",
     "modelAnswers": [
      "Have you ever seen a giraffe?"
     ],
     "explanation": "경험을 물을 때는 Have you ever + 과거분사 ~?예요."
    },
    {
     "id": "m2-g06-wr04",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "나는 아직 점심을 먹지 않았다.",
     "hint": "eat, lunch, yet",
     "modelAnswers": [
      "I haven't eaten lunch yet.",
      "I have not eaten lunch yet.",
      "I haven't had lunch yet.",
      "I have not had lunch yet."
     ],
     "explanation": "부정문의 '아직'은 yet이고 문장 끝에 와요."
    },
    {
     "id": "m2-g06-wr05",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "그는 방금 집에 도착했다.",
     "hint": "just, arrive, home",
     "modelAnswers": [
      "He has just arrived home.",
      "He's just arrived home.",
      "He just arrived home."
     ],
     "explanation": "'막 ~했다'는 has just + 과거분사예요."
    },
    {
     "id": "m2-g06-wr06",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "우리는 2020년부터 이 마을에 살아 왔다.",
     "hint": "live, in this town, since",
     "modelAnswers": [
      "We have lived in this town since 2020.",
      "We've lived in this town since 2020.",
      "We have been living in this town since 2020."
     ],
     "explanation": "시작한 때 앞에는 since를 써요."
    },
    {
     "id": "m2-g06-wr07",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "나는 이 노래를 여러 번 들어 본 적이 있다.",
     "hint": "hear, this song, many times",
     "modelAnswers": [
      "I have heard this song many times.",
      "I've heard this song many times."
     ],
     "explanation": "경험은 have + 과거분사(heard)예요."
    },
    {
     "id": "m2-g06-wr08",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "엄마는 시장에 가셔서 지금 안 계신다.",
     "hint": "go to, the market",
     "modelAnswers": [
      "My mom has gone to the market.",
      "Mom has gone to the market.",
      "My mother has gone to the market."
     ],
     "explanation": "가 버려서 지금 없으면 has gone to예요."
    },
    {
     "id": "m2-g06-wr09",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "나는 어제 그 책을 다 읽었다.",
     "hint": "finish, the book, yesterday",
     "modelAnswers": [
      "I finished the book yesterday.",
      "I finished reading the book yesterday.",
      "Yesterday I finished the book.",
      "Yesterday, I finished the book."
     ],
     "explanation": "yesterday는 현재완료가 아니라 과거형과 써요."
    },
    {
     "id": "m2-g06-wr10",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "너는 얼마나 오래 그녀를 알아 왔니?",
     "hint": "how long, know, her",
     "modelAnswers": [
      "How long have you known her?"
     ],
     "explanation": "How long have you + 과거분사 ~?예요."
    }
   ]
  },
  "m2-g07": {
   "id": "m2-g07",
   "grade": "중2",
   "order": 7,
   "title": "수동태",
   "topics": [
    "be동사 + 과거분사 (+ by 행위자)",
    "능동태를 수동태로 바꾸기",
    "과거·미래 수동태 (was/were p.p., will be p.p.)",
    "수동태의 부정문과 의문문",
    "by 말고 다른 전치사를 쓰는 수동태"
   ],
   "concept": {
    "summary": "수동태(be동사 + 과거분사)는 '~되다, ~받다'라는 뜻으로, 행동을 하는 쪽보다 행동을 받는 쪽이 중요할 때 써요.",
    "points": [
     "모양: be동사 + 과거분사 (+ by 행위자) → The window was broken by Tom.",
     "능동태 → 수동태: 목적어를 주어로, 동사를 be + p.p.로, 원래 주어는 by + 목적격으로",
     "be동사는 새 주어와 시제에 맞춰요: is/are(현재), was/were(과거), will be(미래)",
     "부정문: be동사 + not + p.p. / 의문문: be동사 + 주어 + p.p. ~?",
     "행위자가 누구인지 모르거나 중요하지 않으면 by ~를 빼요 → English is spoken in Canada.",
     "by 말고 다른 전치사: be interested in, be covered with, be filled with, be made of(재료가 그대로), be made from(재료가 바뀜), be known to"
    ],
    "examples": [
     {
      "en": "This house was built in 1990.",
      "ko": "이 집은 1990년에 지어졌다."
     },
     {
      "en": "The song is loved by many people.",
      "ko": "그 노래는 많은 사람에게 사랑받는다."
     },
     {
      "en": "The letter will be sent tomorrow.",
      "ko": "그 편지는 내일 보내질 것이다."
     },
     {
      "en": "Was the cake made by your mom?",
      "ko": "그 케이크는 너희 엄마가 만드셨니?"
     },
     {
      "en": "The mountain is covered with snow.",
      "ko": "그 산은 눈으로 덮여 있다."
     }
    ]
   },
   "questions": [
    {
     "id": "m2-g07-mc01",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "This book was ___ by a famous writer.",
     "options": [
      "write",
      "wrote",
      "written",
      "writing"
     ],
     "answer": 2,
     "explanation": "수동태는 be동사 + 과거분사예요. write의 과거분사는 written이에요."
    },
    {
     "id": "m2-g07-mc02",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "English ___ in many countries.",
     "options": [
      "speaks",
      "is spoken",
      "is speaking",
      "spoke"
     ],
     "answer": 1,
     "explanation": "영어는 '말해지는' 것이라 수동태 is spoken이에요."
    },
    {
     "id": "m2-g07-mc03",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "The window was broken ___ Minho.",
     "options": [
      "by",
      "to",
      "with",
      "of"
     ],
     "answer": 0,
     "explanation": "행동을 한 사람 앞에는 by를 써요."
    },
    {
     "id": "m2-g07-mc04",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "These pictures ___ by my sister last year.",
     "options": [
      "is taken",
      "was taken",
      "took",
      "were taken"
     ],
     "answer": 3,
     "explanation": "주어가 복수(These pictures)이고 last year라서 were taken이에요."
    },
    {
     "id": "m2-g07-mc05",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "The bridge ___ in 1995.",
     "options": [
      "built",
      "was built",
      "is built",
      "has built"
     ],
     "answer": 1,
     "explanation": "다리는 '지어진' 것이고 1995년은 지난 때라 was built예요."
    },
    {
     "id": "m2-g07-mc06",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "A new bridge will ___ here next year.",
     "options": [
      "build",
      "be built",
      "built",
      "is built"
     ],
     "answer": 1,
     "explanation": "미래 수동태는 will be + 과거분사예요."
    },
    {
     "id": "m2-g07-mc07",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "Many trees ___ by the strong wind yesterday.",
     "options": [
      "were knocked down",
      "knocked down",
      "are knocked down",
      "was knocked down"
     ],
     "answer": 0,
     "explanation": "주어가 복수(Many trees)이고 yesterday라서 were + 과거분사예요."
    },
    {
     "id": "m2-g07-mc08",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "Was this cake ___ by your dad?",
     "options": [
      "make",
      "makes",
      "made",
      "making"
     ],
     "answer": 2,
     "explanation": "수동태 의문문은 be동사 + 주어 + 과거분사 ~?예요."
    },
    {
     "id": "m2-g07-mc09",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "The room ___ cleaned yesterday.",
     "options": [
      "isn't",
      "wasn't",
      "didn't",
      "doesn't"
     ],
     "answer": 1,
     "explanation": "과거 수동태의 부정은 was not(wasn't) + 과거분사예요."
    },
    {
     "id": "m2-g07-mc10",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "I am interested ___ science.",
     "options": [
      "by",
      "at",
      "with",
      "in"
     ],
     "answer": 3,
     "explanation": "be interested in(~에 관심이 있다)이에요."
    },
    {
     "id": "m2-g07-mc11",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "The top of the mountain is covered ___ snow.",
     "options": [
      "with",
      "of",
      "to",
      "at"
     ],
     "answer": 0,
     "explanation": "be covered with(~으로 덮여 있다)예요."
    },
    {
     "id": "m2-g07-mc12",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "The box is filled ___ toys.",
     "options": [
      "of",
      "with",
      "by",
      "on"
     ],
     "answer": 1,
     "explanation": "be filled with(~으로 가득 차 있다)예요."
    },
    {
     "id": "m2-g07-mc13",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "This table is made ___ wood.",
     "options": [
      "at",
      "by",
      "of",
      "in"
     ],
     "answer": 2,
     "explanation": "나무가 모양만 바뀌고 그대로 보이면 be made of예요."
    },
    {
     "id": "m2-g07-mc14",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "Cheese is made ___ milk.",
     "options": [
      "at",
      "by",
      "in",
      "from"
     ],
     "answer": 3,
     "explanation": "우유가 치즈로 완전히 바뀌면 be made from이에요."
    },
    {
     "id": "m2-g07-mc15",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "The singer is known ___ everyone.",
     "options": [
      "to",
      "at",
      "of",
      "with"
     ],
     "answer": 0,
     "explanation": "be known to(~에게 알려져 있다)예요."
    },
    {
     "id": "m2-g07-mc16",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "The letter ___ by Jane.",
     "options": [
      "wrote",
      "was written",
      "was wrote",
      "written"
     ],
     "answer": 1,
     "explanation": "be동사 + 과거분사라서 was written이에요."
    },
    {
     "id": "m2-g07-mc17",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "Rice ___ in many Asian countries.",
     "options": [
      "grows",
      "is growing",
      "is grown",
      "grew"
     ],
     "answer": 2,
     "explanation": "쌀은 사람들이 '기르는' 것이라 수동태 is grown이에요."
    },
    {
     "id": "m2-g07-mc18",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "Our classroom ___ by us every day.",
     "options": [
      "cleans",
      "is cleaning",
      "cleaned",
      "is cleaned"
     ],
     "answer": 3,
     "explanation": "교실은 '청소되는' 것이라 is cleaned예요."
    },
    {
     "id": "m2-g07-mc19",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "The thief ___ by the police last night.",
     "options": [
      "was caught",
      "caught",
      "is caught",
      "catches"
     ],
     "answer": 0,
     "explanation": "도둑은 '잡힌' 것이고 last night라서 was caught예요."
    },
    {
     "id": "m2-g07-mc20",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "When ___ this temple built?",
     "options": [
      "did",
      "was",
      "is",
      "has"
     ],
     "answer": 1,
     "explanation": "지난 때를 묻는 수동태 의문문이라 When was + 주어 + 과거분사예요."
    },
    {
     "id": "m2-g07-mc21",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "The flowers ___ every morning.",
     "options": [
      "water",
      "waters",
      "are watered",
      "is watered"
     ],
     "answer": 2,
     "explanation": "꽃은 '물을 받는' 것이고 주어가 복수라서 are watered예요."
    },
    {
     "id": "m2-g07-mc22",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "This song is loved ___ many teenagers.",
     "options": [
      "to",
      "with",
      "in",
      "by"
     ],
     "answer": 3,
     "explanation": "'~에게 사랑받다'는 be loved by예요."
    },
    {
     "id": "m2-g07-mc23",
     "type": "mc",
     "instruction": "다음 중 어법상 틀린 문장을 고르세요.",
     "text": "",
     "options": [
      "The car was washed by my dad.",
      "This bag was made in Italy.",
      "The cookies were baked by Mom.",
      "The museum visited by many people."
     ],
     "answer": 3,
     "explanation": "be동사가 빠졌어요. The museum is(was) visited by many people.이 맞아요."
    },
    {
     "id": "m2-g07-mc24",
     "type": "mc",
     "instruction": "다음 중 어법상 틀린 문장을 고르세요.",
     "text": "",
     "options": [
      "He is interested in music.",
      "The bottle is filled with water.",
      "The ground is covered by with snow.",
      "The book was written by her."
     ],
     "answer": 2,
     "explanation": "be covered with예요. by와 with를 함께 쓰지 않아요."
    },
    {
     "id": "m2-g07-mc25",
     "type": "mc",
     "instruction": "다음 문장을 수동태로 바르게 바꾼 것을 고르세요.\nTom washed the dishes.",
     "text": "",
     "options": [
      "The dishes were washed by Tom.",
      "The dishes washed by Tom.",
      "The dishes was washed by Tom.",
      "The dishes were washed to Tom."
     ],
     "answer": 0,
     "explanation": "목적어(the dishes)를 주어로, 복수 과거라 were washed, Tom 앞에 by예요."
    },
    {
     "id": "m2-g07-mc26",
     "type": "mc",
     "instruction": "다음 문장을 수동태로 바르게 바꾼 것을 고르세요.\nMany students love Ms. Park.",
     "text": "",
     "options": [
      "Many students is loved by Ms. Park.",
      "Ms. Park is loved by many students.",
      "Ms. Park loves by many students.",
      "Ms. Park is loving by many students."
     ],
     "answer": 1,
     "explanation": "목적어 Ms. Park을 주어로, is loved, 원래 주어 앞에 by예요."
    },
    {
     "id": "m2-g07-mc27",
     "type": "mc",
     "instruction": "'그 파티는 다음 주 금요일에 열릴 것이다.'를 바르게 영작한 것을 고르세요.",
     "text": "",
     "options": [
      "The party will hold next Friday.",
      "The party will held next Friday.",
      "The party will be held next Friday.",
      "The party is will held next Friday."
     ],
     "answer": 2,
     "explanation": "미래 수동태는 will be + 과거분사(held)예요."
    },
    {
     "id": "m2-g07-mc28",
     "type": "mc",
     "instruction": "'그 창문은 그에 의해 깨졌니?'를 바르게 영작한 것을 고르세요.",
     "text": "",
     "options": [
      "Did the window broken by him?",
      "Is the window broke by him?",
      "Was the window broke by him?",
      "Was the window broken by him?"
     ],
     "answer": 3,
     "explanation": "과거 수동태 의문문은 Was + 주어 + 과거분사 ~?예요."
    },
    {
     "id": "m2-g07-mc29",
     "type": "mc",
     "instruction": "'종이는 나무로 만들어진다.'를 바르게 영작한 것을 고르세요.",
     "text": "",
     "options": [
      "Paper is made from wood.",
      "Paper is made by wood.",
      "Paper made from wood.",
      "Paper is making from wood."
     ],
     "answer": 0,
     "explanation": "나무가 종이로 완전히 바뀌니까 be made from이에요."
    },
    {
     "id": "m2-g07-mc30",
     "type": "mc",
     "instruction": "'그 도둑은 잡히지 않았다.'를 바르게 영작한 것을 고르세요.",
     "text": "",
     "options": [
      "The thief was not catch.",
      "The thief was not caught.",
      "The thief did not caught.",
      "The thief not was caught."
     ],
     "answer": 1,
     "explanation": "수동태 부정문은 be동사 + not + 과거분사예요."
    },
    {
     "id": "m2-g07-sa01",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "The museum ___ built in 2010. (be를 알맞은 형태로)",
     "answers": [
      "was"
     ],
     "explanation": "2010년은 지난 때이고 주어가 단수라 was예요."
    },
    {
     "id": "m2-g07-sa02",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "This letter was ___ by my grandma. (write)",
     "answers": [
      "written"
     ],
     "explanation": "write의 과거분사는 written이에요."
    },
    {
     "id": "m2-g07-sa03",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "These cars ___ made in Korea. (be를 알맞은 형태로, 현재)",
     "answers": [
      "are"
     ],
     "explanation": "주어가 복수(These cars)이고 현재라 are예요."
    },
    {
     "id": "m2-g07-sa04",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "The work will be ___ tomorrow. (finish)",
     "answers": [
      "finished"
     ],
     "explanation": "will be + 과거분사예요."
    },
    {
     "id": "m2-g07-sa05",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "I am interested ___ drawing.",
     "answers": [
      "in"
     ],
     "explanation": "be interested in이에요."
    },
    {
     "id": "m2-g07-sa06",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "The basket is filled ___ apples.",
     "answers": [
      "with"
     ],
     "explanation": "be filled with예요."
    },
    {
     "id": "m2-g07-sa07",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "The song was sung ___ the children.",
     "answers": [
      "by"
     ],
     "explanation": "행동을 한 사람 앞에는 by예요."
    },
    {
     "id": "m2-g07-sa08",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "Spanish is ___ in Mexico. (speak)",
     "answers": [
      "spoken"
     ],
     "explanation": "speak의 과거분사는 spoken이에요."
    },
    {
     "id": "m2-g07-sa09",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "The dog ___ fed yesterday. (be + not을 줄인 형태로)",
     "answers": [
      "wasn't"
     ],
     "explanation": "과거 수동태 부정은 wasn't + 과거분사예요."
    },
    {
     "id": "m2-g07-sa10",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "Butter is made ___ milk.",
     "answers": [
      "from"
     ],
     "explanation": "우유가 버터로 완전히 바뀌니까 be made from이에요."
    },
    {
     "id": "m2-g07-wr01",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "이 사진은 우리 아빠가 찍으셨다.",
     "hint": "this picture, take, by my dad",
     "modelAnswers": [
      "This picture was taken by my dad.",
      "This photo was taken by my dad.",
      "This picture was taken by my father."
     ],
     "explanation": "수동태 was + 과거분사(taken) + by예요."
    },
    {
     "id": "m2-g07-wr02",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "그 집은 100년 전에 지어졌다.",
     "hint": "the house, build, 100 years ago",
     "modelAnswers": [
      "The house was built 100 years ago.",
      "The house was built a hundred years ago.",
      "The house was built one hundred years ago."
     ],
     "explanation": "수동태 was built예요."
    },
    {
     "id": "m2-g07-wr03",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "영어는 전 세계에서 말해진다.",
     "hint": "English, speak, all over the world",
     "modelAnswers": [
      "English is spoken all over the world."
     ],
     "explanation": "현재 수동태 is spoken이에요."
    },
    {
     "id": "m2-g07-wr04",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "그 편지는 내일 보내질 것이다.",
     "hint": "the letter, send, tomorrow",
     "modelAnswers": [
      "The letter will be sent tomorrow."
     ],
     "explanation": "미래 수동태는 will be + 과거분사예요."
    },
    {
     "id": "m2-g07-wr05",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "그 정원은 아름다운 꽃들로 가득 차 있다.",
     "hint": "the garden, fill, beautiful flowers",
     "modelAnswers": [
      "The garden is filled with beautiful flowers.",
      "The garden is full of beautiful flowers."
     ],
     "explanation": "be filled with예요."
    },
    {
     "id": "m2-g07-wr06",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "그녀는 그 시험에 대해 걱정한다.",
     "hint": "worried, the test",
     "modelAnswers": [
      "She is worried about the test.",
      "She's worried about the test."
     ],
     "explanation": "be worried about이에요."
    },
    {
     "id": "m2-g07-wr07",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "그 케이크는 지호가 만들었니?",
     "hint": "the cake, make, by Jiho",
     "modelAnswers": [
      "Was the cake made by Jiho?"
     ],
     "explanation": "과거 수동태 의문문은 Was + 주어 + 과거분사 ~?예요."
    },
    {
     "id": "m2-g07-wr08",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "그 문은 어젯밤에 잠기지 않았다.",
     "hint": "the door, lock, last night",
     "modelAnswers": [
      "The door wasn't locked last night.",
      "The door was not locked last night."
     ],
     "explanation": "수동태 부정문은 wasn't + 과거분사예요."
    },
    {
     "id": "m2-g07-wr09",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "그 도시는 눈으로 덮여 있었다.",
     "hint": "the city, cover, snow",
     "modelAnswers": [
      "The city was covered with snow.",
      "The city was covered in snow."
     ],
     "explanation": "be covered with예요."
    },
    {
     "id": "m2-g07-wr10",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "이 빵은 매일 아침 구워진다.",
     "hint": "this bread, bake, every morning",
     "modelAnswers": [
      "This bread is baked every morning."
     ],
     "explanation": "현재 수동태 is baked예요."
    }
   ]
  },
  "m2-g08": {
   "id": "m2-g08",
   "grade": "중2",
   "order": 8,
   "title": "관계대명사",
   "topics": [
    "주격 관계대명사 who, which, that",
    "목적격 관계대명사 who(m), which, that과 생략",
    "소유격 관계대명사 whose",
    "선행사와 동사의 수 일치"
   ],
   "concept": {
    "summary": "관계대명사는 앞의 명사(선행사)를 뒤에서 꾸며 주는 문장을 이어 줘요. 선행사가 사람인지 사물인지, 뒤 문장에서 어떤 자리인지에 따라 골라요.",
    "points": [
     "사람 선행사: who (주격), who(m) (목적격) / 사물·동물 선행사: which / that은 사람·사물 모두 가능",
     "주격: 관계대명사 + 동사 → I have a friend who lives in Jeju.",
     "주격 관계대명사 뒤의 동사는 선행사에 수를 맞춰요 → the boy who plays / the boys who play",
     "목적격: 관계대명사 + 주어 + 동사 → This is the bag which I bought. 목적격은 생략할 수 있어요",
     "소유격 whose + 명사(~의) → I know a girl whose father is a pilot.",
     "관계대명사 뒤 문장에는 선행사를 가리키는 말을 다시 쓰지 않아요 → the book which I read (it ✗)"
    ],
    "examples": [
     {
      "en": "I have a friend who lives in Jeju.",
      "ko": "나에게는 제주에 사는 친구가 있다."
     },
     {
      "en": "This is the cake which my mom made.",
      "ko": "이것은 엄마가 만드신 케이크다."
     },
     {
      "en": "The man that I met yesterday was kind.",
      "ko": "내가 어제 만난 그 남자는 친절했다."
     },
     {
      "en": "I know a girl whose brother is a singer.",
      "ko": "나는 오빠가 가수인 여자아이를 안다."
     },
     {
      "en": "The dog that is running is mine.",
      "ko": "달리고 있는 그 개는 내 개다."
     }
    ]
   },
   "questions": [
    {
     "id": "m2-g08-mc01",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "The woman ___ works at the bank is my aunt.",
     "options": [
      "which",
      "who",
      "whose",
      "what"
     ],
     "answer": 1,
     "explanation": "선행사가 사람(The woman)이고 뒤에 동사가 오니 주격 who예요."
    },
    {
     "id": "m2-g08-mc02",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "This is the book ___ I bought yesterday.",
     "options": [
      "who",
      "whose",
      "which",
      "what"
     ],
     "answer": 2,
     "explanation": "선행사가 사물(the book)이니 which예요."
    },
    {
     "id": "m2-g08-mc03",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "I know a girl ___ father is a pilot.",
     "options": [
      "who",
      "which",
      "that",
      "whose"
     ],
     "answer": 3,
     "explanation": "'그녀의 아버지'처럼 '~의'를 나타내니 소유격 whose예요."
    },
    {
     "id": "m2-g08-mc04",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "The dog ___ is sleeping on the sofa is Max.",
     "options": [
      "which",
      "who",
      "whose",
      "what"
     ],
     "answer": 0,
     "explanation": "선행사가 동물(The dog)이니 which예요."
    },
    {
     "id": "m2-g08-mc05",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "The boy who ___ next to me is my cousin.",
     "options": [
      "sit",
      "sits",
      "sitting",
      "are sitting"
     ],
     "answer": 1,
     "explanation": "선행사 The boy가 단수라서 sits예요."
    },
    {
     "id": "m2-g08-mc06",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "I like people who ___ kind to others.",
     "options": [
      "is",
      "was",
      "are",
      "be"
     ],
     "answer": 2,
     "explanation": "선행사 people이 복수라서 are예요."
    },
    {
     "id": "m2-g08-mc07",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "The cookies which Mom made ___ delicious.",
     "options": [
      "is",
      "was",
      "has",
      "were"
     ],
     "answer": 3,
     "explanation": "문장 전체의 주어는 The cookies(복수)라서 were예요."
    },
    {
     "id": "m2-g08-mc08",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "Look at the house ___ roof is red.",
     "options": [
      "whose",
      "which",
      "who",
      "that"
     ],
     "answer": 0,
     "explanation": "'그 집의 지붕'이니 소유격 whose예요."
    },
    {
     "id": "m2-g08-mc09",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "She is the teacher ___ I respect most.",
     "options": [
      "which",
      "whom",
      "whose",
      "what"
     ],
     "answer": 1,
     "explanation": "선행사가 사람이고 respect의 목적어 자리라 whom이에요."
    },
    {
     "id": "m2-g08-mc10",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "He bought a phone ___ has a big screen.",
     "options": [
      "who",
      "whose",
      "which",
      "whom"
     ],
     "answer": 2,
     "explanation": "선행사가 사물(a phone)이고 뒤에 동사가 오니 which예요."
    },
    {
     "id": "m2-g08-mc11",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "Do you know the man ___ is talking to Jisu?",
     "options": [
      "which",
      "whose",
      "whom",
      "that"
     ],
     "answer": 3,
     "explanation": "that은 사람 선행사에도 쓸 수 있어요. 뒤에 동사가 오니 주격이에요."
    },
    {
     "id": "m2-g08-mc12",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "This is the movie ___ I told you about.",
     "options": [
      "that",
      "who",
      "whose",
      "whom"
     ],
     "answer": 0,
     "explanation": "선행사가 사물(the movie)이니 that이에요."
    },
    {
     "id": "m2-g08-mc13",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "The students who ___ in the library are quiet.",
     "options": [
      "studies",
      "study",
      "is studying",
      "studied by"
     ],
     "answer": 1,
     "explanation": "선행사 The students가 복수라서 study예요."
    },
    {
     "id": "m2-g08-mc14",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "I met a woman ___ son is a soccer player.",
     "options": [
      "who",
      "that",
      "whose",
      "which"
     ],
     "answer": 2,
     "explanation": "'그녀의 아들'이니 소유격 whose예요."
    },
    {
     "id": "m2-g08-mc15",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "The pen ___ is on the desk is mine.",
     "options": [
      "who",
      "whose",
      "whom",
      "which"
     ],
     "answer": 3,
     "explanation": "선행사가 사물(The pen)이고 뒤에 동사가 오니 which예요."
    },
    {
     "id": "m2-g08-mc16",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "Mina is the girl ___ won the race.",
     "options": [
      "who",
      "which",
      "whose",
      "whom"
     ],
     "answer": 0,
     "explanation": "선행사가 사람이고 뒤에 동사(won)가 오니 주격 who예요."
    },
    {
     "id": "m2-g08-mc17",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "The bag that I lost ___ found yesterday.",
     "options": [
      "is",
      "was",
      "were",
      "has"
     ],
     "answer": 1,
     "explanation": "문장의 주어는 The bag(단수)이고 yesterday라서 was예요."
    },
    {
     "id": "m2-g08-mc18",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "I have a cat ___ eyes are blue.",
     "options": [
      "which",
      "who",
      "whose",
      "that"
     ],
     "answer": 2,
     "explanation": "'고양이의 눈'이니 소유격 whose예요."
    },
    {
     "id": "m2-g08-mc19",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "This is the song which ___.",
     "options": [
      "I like it",
      "like I",
      "it I like",
      "I like"
     ],
     "answer": 3,
     "explanation": "관계대명사 뒤에는 선행사를 가리키는 it을 다시 쓰지 않아요."
    },
    {
     "id": "m2-g08-mc20",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "The man ___ you saw is my uncle.",
     "options": [
      "whom",
      "which",
      "whose",
      "what"
     ],
     "answer": 0,
     "explanation": "선행사가 사람이고 saw의 목적어 자리라 whom이에요."
    },
    {
     "id": "m2-g08-mc21",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "I want a friend ___ likes music.",
     "options": [
      "which",
      "who",
      "whose",
      "whom"
     ],
     "answer": 1,
     "explanation": "선행사가 사람이고 뒤에 동사가 오니 주격 who예요."
    },
    {
     "id": "m2-g08-mc22",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "The flowers ___ grow in my garden are roses.",
     "options": [
      "who",
      "whose",
      "which",
      "whom"
     ],
     "answer": 2,
     "explanation": "선행사가 사물(The flowers)이고 뒤에 동사가 오니 which예요."
    },
    {
     "id": "m2-g08-mc23",
     "type": "mc",
     "instruction": "다음 중 어법상 틀린 문장을 고르세요.",
     "text": "",
     "options": [
      "I have a friend who speaks Chinese.",
      "This is the pen which I lost.",
      "The girl who sing well is Jisu.",
      "I know a boy whose sister is a nurse."
     ],
     "answer": 2,
     "explanation": "선행사 The girl이 단수라서 sings예요."
    },
    {
     "id": "m2-g08-mc24",
     "type": "mc",
     "instruction": "다음 중 어법상 틀린 문장을 고르세요.",
     "text": "",
     "options": [
      "The bike which I bought is red.",
      "He is the man who helped me.",
      "Look at the dog which is running.",
      "This is the book which I read it."
     ],
     "answer": 3,
     "explanation": "관계대명사 뒤에 it을 다시 쓰지 않아요. which I read가 맞아요."
    },
    {
     "id": "m2-g08-mc25",
     "type": "mc",
     "instruction": "다음 중 어법상 바른 문장을 고르세요.",
     "text": "",
     "options": [
      "I know a man whose car is very old.",
      "I have a dog who name is Bori.",
      "The house which windows are big is mine.",
      "She is the singer which I like."
     ],
     "answer": 0,
     "explanation": "'그 남자의 차'라서 whose car가 맞아요."
    },
    {
     "id": "m2-g08-mc26",
     "type": "mc",
     "instruction": "다음 중 어법상 바른 문장을 고르세요.",
     "text": "",
     "options": [
      "The man who I met him yesterday is Mr. Lee.",
      "The pizza who we ordered was cold.",
      "The students who plays the drums are here.",
      "The girl whose hair is long is my sister."
     ],
     "answer": 3,
     "explanation": "'그 여자아이의 머리카락'이라 whose hair예요. 나머지는 him 빼기, which, play여야 해요."
    },
    {
     "id": "m2-g08-mc27",
     "type": "mc",
     "instruction": "두 문장을 관계대명사로 바르게 이은 것을 고르세요.\nI have a friend. + He lives in Busan.",
     "text": "",
     "options": [
      "I have a friend who he lives in Busan.",
      "I have a friend who lives in Busan.",
      "I have a friend which lives in Busan.",
      "I have a friend whose lives in Busan."
     ],
     "answer": 1,
     "explanation": "사람 선행사이고 he를 대신하는 주격이라 who lives예요."
    },
    {
     "id": "m2-g08-mc28",
     "type": "mc",
     "instruction": "두 문장을 관계대명사로 바르게 이은 것을 고르세요.\nThis is the cake. + My mom made it.",
     "text": "",
     "options": [
      "This is the cake who my mom made.",
      "This is the cake which my mom made it.",
      "This is the cake which my mom made.",
      "This is the cake whose my mom made."
     ],
     "answer": 2,
     "explanation": "사물 선행사이고 목적어 it을 대신하니 which이고, it은 다시 쓰지 않아요."
    },
    {
     "id": "m2-g08-mc29",
     "type": "mc",
     "instruction": "두 문장을 관계대명사로 바르게 이은 것을 고르세요.\nI know a boy. + His father is a doctor.",
     "text": "",
     "options": [
      "I know a boy who father is a doctor.",
      "I know a boy which father is a doctor.",
      "I know a boy his father is a doctor.",
      "I know a boy whose father is a doctor."
     ],
     "answer": 3,
     "explanation": "his(그의)를 대신하니 소유격 whose예요."
    },
    {
     "id": "m2-g08-mc30",
     "type": "mc",
     "instruction": "관계대명사를 생략할 수 있는 문장을 고르세요.",
     "text": "",
     "options": [
      "The man who I met yesterday was kind.",
      "The bag which is on the chair is mine.",
      "The girl who is singing is Mina.",
      "The cat which is sleeping is cute."
     ],
     "answer": 0,
     "explanation": "who가 met의 목적어 자리인 목적격이라 생략할 수 있어요. 나머지는 주격이에요."
    },
    {
     "id": "m2-g08-sa01",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "I have an uncle ___ lives in New York. (사람, 주격)",
     "answers": [
      "who",
      "that"
     ],
     "explanation": "사람 선행사의 주격은 who나 that이에요."
    },
    {
     "id": "m2-g08-sa02",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "This is the bike ___ my dad gave me. (사물, 목적격)",
     "answers": [
      "which",
      "that"
     ],
     "explanation": "사물 선행사의 목적격은 which나 that이에요."
    },
    {
     "id": "m2-g08-sa03",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "I know a girl ___ mother is a singer. (~의)",
     "answers": [
      "whose"
     ],
     "explanation": "'그녀의 엄마'이니 소유격 whose예요."
    },
    {
     "id": "m2-g08-sa04",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "The girl who ___ next to Tom is my sister. (stand, 현재진행형으로)",
     "answers": [
      "is standing"
     ],
     "explanation": "선행사 The girl이 단수라서 is standing이에요."
    },
    {
     "id": "m2-g08-sa05",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "The books which ___ on the desk are mine. (be를 알맞은 형태로, 현재)",
     "answers": [
      "are"
     ],
     "explanation": "선행사 The books가 복수라서 are예요."
    },
    {
     "id": "m2-g08-sa06",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "Look at the bird ___ wings are yellow. (~의)",
     "answers": [
      "whose"
     ],
     "explanation": "'그 새의 날개'이니 소유격 whose예요."
    },
    {
     "id": "m2-g08-sa07",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "The man ___ I saw at the park was a famous actor. (사람, 목적격)",
     "answers": [
      "whom",
      "who",
      "that"
     ],
     "explanation": "사람 선행사의 목적격은 who(m)나 that이에요."
    },
    {
     "id": "m2-g08-sa08",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "I like the boy who ___ the guitar well. (play, 현재)",
     "answers": [
      "plays"
     ],
     "explanation": "선행사 the boy가 단수라서 plays예요."
    },
    {
     "id": "m2-g08-sa09",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "The dog ___ is barking is my neighbor's. (동물, 주격)",
     "answers": [
      "which",
      "that"
     ],
     "explanation": "동물 선행사의 주격은 which나 that이에요."
    },
    {
     "id": "m2-g08-sa10",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "He is the person ___ helped me yesterday. (사람, 주격)",
     "answers": [
      "who",
      "that"
     ],
     "explanation": "사람 선행사의 주격은 who나 that이에요."
    },
    {
     "id": "m2-g08-wr01",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "나에게는 영어를 잘하는 친구가 있다.",
     "hint": "a friend, who, speak English well",
     "modelAnswers": [
      "I have a friend who speaks English well.",
      "I have a friend that speaks English well."
     ],
     "explanation": "사람 선행사 + who + 동사(단수라 speaks)예요."
    },
    {
     "id": "m2-g08-wr02",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "이것은 내가 어제 산 신발이다.",
     "hint": "the shoes, which, buy, yesterday",
     "modelAnswers": [
      "These are the shoes which I bought yesterday.",
      "These are the shoes that I bought yesterday.",
      "These are the shoes I bought yesterday."
     ],
     "explanation": "사물 선행사 + which + 주어 + 동사예요."
    },
    {
     "id": "m2-g08-wr03",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "나는 표지가 빨간 책을 샀다.",
     "hint": "a book, whose, cover, red",
     "modelAnswers": [
      "I bought a book whose cover is red.",
      "I bought a book whose cover was red."
     ],
     "explanation": "'그것의 표지'는 whose cover예요."
    },
    {
     "id": "m2-g08-wr04",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "탁자 위에서 울리고 있는 그 전화기는 내 것이다.",
     "hint": "the phone, which, ring, on the table, mine",
     "modelAnswers": [
      "The phone which is ringing on the table is mine.",
      "The phone that is ringing on the table is mine.",
      "The phone ringing on the table is mine."
     ],
     "explanation": "The phone + which is ringing ~ + is mine이에요."
    },
    {
     "id": "m2-g08-wr05",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "내가 공원에서 만난 그 여자는 선생님이었다.",
     "hint": "the woman, who(m), meet, at the park, a teacher",
     "modelAnswers": [
      "The woman who I met at the park was a teacher.",
      "The woman whom I met at the park was a teacher.",
      "The woman that I met at the park was a teacher.",
      "The woman I met at the park was a teacher."
     ],
     "explanation": "사람 선행사 + 목적격 who(m) + 주어 + 동사예요."
    },
    {
     "id": "m2-g08-wr06",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "그는 경주에서 이긴 그 남자아이이다.",
     "hint": "the boy, who, win the race",
     "modelAnswers": [
      "He is the boy who won the race.",
      "He is the boy that won the race."
     ],
     "explanation": "사람 선행사 + 주격 who + 동사예요."
    },
    {
     "id": "m2-g08-wr07",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "나는 엄마가 만들어 주신 쿠키를 좋아한다.",
     "hint": "the cookies, which, my mom, make",
     "modelAnswers": [
      "I like the cookies which my mom made.",
      "I like the cookies that my mom made.",
      "I like the cookies my mom made.",
      "I like the cookies which my mom made for me."
     ],
     "explanation": "사물 선행사 + which + 주어 + 동사예요."
    },
    {
     "id": "m2-g08-wr08",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "지붕이 파란 그 집은 우리 할머니 댁이다.",
     "hint": "the house, whose, roof, blue, my grandmother's",
     "modelAnswers": [
      "The house whose roof is blue is my grandmother's.",
      "The house whose roof is blue is my grandma's."
     ],
     "explanation": "'그 집의 지붕'은 whose roof예요."
    },
    {
     "id": "m2-g08-wr09",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "노래를 잘하는 그 학생들은 합창단에 있다.",
     "hint": "the students, who, sing well, in the choir",
     "modelAnswers": [
      "The students who sing well are in the choir.",
      "The students that sing well are in the choir."
     ],
     "explanation": "선행사가 복수라서 sing, are예요."
    },
    {
     "id": "m2-g08-wr10",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "이것은 우리 할머니가 만들어 주신 스웨터다.",
     "hint": "the sweater, which, my grandma, make",
     "modelAnswers": [
      "This is the sweater which my grandma made.",
      "This is the sweater that my grandma made.",
      "This is the sweater my grandma made.",
      "This is the sweater which my grandmother made.",
      "This is the sweater that my grandmother made."
     ],
     "explanation": "사물 선행사 + which + 주어 + 동사예요."
    }
   ]
  },
  "m2-g09": {
   "id": "m2-g09",
   "grade": "중2",
   "order": 9,
   "title": "분사",
   "topics": [
    "현재분사(-ing)와 과거분사(p.p.)",
    "명사 앞에서 꾸미기와 명사 뒤에서 꾸미기",
    "감정을 나타내는 분사 (exciting / excited)",
    "현재분사와 동명사 구별"
   ],
   "concept": {
    "summary": "분사는 동사를 형용사처럼 써서 명사를 꾸며요. 현재분사(-ing)는 '~하는, ~하고 있는', 과거분사(p.p.)는 '~된, ~당한'이라는 뜻이에요.",
    "points": [
     "현재분사(-ing): 능동·진행 → a sleeping baby(자고 있는 아기)",
     "과거분사(p.p.): 수동·완료 → a broken window(깨진 창문)",
     "분사 혼자 꾸미면 명사 앞, 뒤에 다른 말이 붙으면 명사 뒤 → the boy playing soccer / a car made in Korea",
     "감정 분사: 감정을 일으키는 쪽은 -ing, 감정을 느끼는 사람은 p.p. → The movie was boring. / I was bored.",
     "exciting/excited, interesting/interested, surprising/surprised, boring/bored, tiring/tired",
     "현재분사(~하는, ~하고 있는) vs 동명사(~하기, ~용): a sleeping baby(자고 있는 아기) / a sleeping bag(잠자기용 침낭)"
    ],
    "examples": [
     {
      "en": "Look at the smiling girl.",
      "ko": "웃고 있는 저 여자아이를 봐."
     },
     {
      "en": "I found a broken cup.",
      "ko": "나는 깨진 컵을 발견했다."
     },
     {
      "en": "The boy playing the piano is my brother.",
      "ko": "피아노를 치고 있는 남자아이는 내 남동생이다."
     },
     {
      "en": "This is a car made in Germany.",
      "ko": "이것은 독일에서 만들어진 차다."
     },
     {
      "en": "The game was exciting, so we were excited.",
      "ko": "경기가 신나서 우리는 신이 났다."
     }
    ]
   },
   "questions": [
    {
     "id": "m2-g09-mc01",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "Look at the ___ baby.",
     "options": [
      "sleep",
      "sleeping",
      "slept",
      "to sleep"
     ],
     "answer": 1,
     "explanation": "'자고 있는 아기'는 능동·진행이라 현재분사 sleeping이에요."
    },
    {
     "id": "m2-g09-mc02",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "Be careful with the ___ glass.",
     "options": [
      "break",
      "breaking",
      "broken",
      "to break"
     ],
     "answer": 2,
     "explanation": "'깨진 유리'는 수동이라 과거분사 broken이에요."
    },
    {
     "id": "m2-g09-mc03",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "The girl ___ a red hat is my sister.",
     "options": [
      "wore",
      "worn",
      "wears",
      "wearing"
     ],
     "answer": 3,
     "explanation": "'빨간 모자를 쓰고 있는'은 능동이라 현재분사 wearing이에요."
    },
    {
     "id": "m2-g09-mc04",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "I bought a car ___ in Korea.",
     "options": [
      "made",
      "making",
      "make",
      "makes"
     ],
     "answer": 0,
     "explanation": "'한국에서 만들어진'은 수동이라 과거분사 made예요."
    },
    {
     "id": "m2-g09-mc05",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "The movie was very ___.",
     "options": [
      "bored",
      "boring",
      "bore",
      "to bore"
     ],
     "answer": 1,
     "explanation": "영화가 지루함을 '일으키는' 쪽이라 boring이에요."
    },
    {
     "id": "m2-g09-mc06",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "I was ___ at the news.",
     "options": [
      "surprising",
      "surprise",
      "surprised",
      "to surprise"
     ],
     "answer": 2,
     "explanation": "내가 놀람을 '느끼는' 사람이라 surprised예요."
    },
    {
     "id": "m2-g09-mc07",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "The soccer game was really ___.",
     "options": [
      "excited",
      "excite",
      "to excite",
      "exciting"
     ],
     "answer": 3,
     "explanation": "경기가 신남을 '일으키는' 쪽이라 exciting이에요."
    },
    {
     "id": "m2-g09-mc08",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "He was ___ when he fell on the stage.",
     "options": [
      "embarrassed",
      "embarrassing",
      "embarrass",
      "to embarrass"
     ],
     "answer": 0,
     "explanation": "그가 창피함을 '느끼는' 사람이라 embarrassed예요."
    },
    {
     "id": "m2-g09-mc09",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "Who is the man ___ to your mom?",
     "options": [
      "talk",
      "talking",
      "talked",
      "talks"
     ],
     "answer": 1,
     "explanation": "'너희 엄마와 이야기하고 있는'은 능동·진행이라 talking이에요."
    },
    {
     "id": "m2-g09-mc10",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "This is a letter ___ by my grandfather.",
     "options": [
      "writing",
      "write",
      "written",
      "wrote"
     ],
     "answer": 2,
     "explanation": "'할아버지가 쓰신'은 수동이라 과거분사 written이에요."
    },
    {
     "id": "m2-g09-mc11",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "I'm ___ in Korean history.",
     "options": [
      "interesting",
      "interest",
      "to interest",
      "interested"
     ],
     "answer": 3,
     "explanation": "내가 관심을 '느끼는' 사람이라 interested예요."
    },
    {
     "id": "m2-g09-mc12",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "That was an ___ experience.",
     "options": [
      "amazing",
      "amazed",
      "amaze",
      "amazes"
     ],
     "answer": 0,
     "explanation": "경험이 놀라움을 '일으키는' 쪽이라 amazing이에요."
    },
    {
     "id": "m2-g09-mc13",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "There are some ___ leaves on the ground.",
     "options": [
      "fell",
      "fallen",
      "falls",
      "to fall"
     ],
     "answer": 1,
     "explanation": "'떨어진 잎'은 이미 떨어진 완료라 과거분사 fallen이에요."
    },
    {
     "id": "m2-g09-mc14",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "The dog ___ under the tree is Bori.",
     "options": [
      "lies",
      "lain",
      "lying",
      "lay"
     ],
     "answer": 2,
     "explanation": "'나무 아래 누워 있는'은 진행이라 lie의 현재분사 lying이에요."
    },
    {
     "id": "m2-g09-mc15",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "We need some ___ water.",
     "options": [
      "boil",
      "boils",
      "to boil",
      "boiled"
     ],
     "answer": 3,
     "explanation": "'끓인 물'은 수동·완료라 과거분사 boiled예요."
    },
    {
     "id": "m2-g09-mc16",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "The students were ___ by the result.",
     "options": [
      "shocked",
      "shocking",
      "shock",
      "shocks"
     ],
     "answer": 0,
     "explanation": "학생들이 충격을 '받은' 쪽이라 shocked예요."
    },
    {
     "id": "m2-g09-mc17",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "The news was ___ to everyone.",
     "options": [
      "shocked",
      "shocking",
      "shock",
      "to shock"
     ],
     "answer": 1,
     "explanation": "소식이 충격을 '주는' 쪽이라 shocking이에요."
    },
    {
     "id": "m2-g09-mc18",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "Do you know the boy ___ next to Jisu?",
     "options": [
      "stand",
      "stood",
      "standing",
      "stands"
     ],
     "answer": 2,
     "explanation": "'지수 옆에 서 있는'은 진행이라 현재분사 standing이에요."
    },
    {
     "id": "m2-g09-mc19",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "He showed me some pictures ___ in Paris.",
     "options": [
      "taking",
      "take",
      "took",
      "taken"
     ],
     "answer": 3,
     "explanation": "'파리에서 찍힌 사진'은 수동이라 과거분사 taken이에요."
    },
    {
     "id": "m2-g09-mc20",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "Look at the ___ leaves. They are red and yellow.",
     "options": [
      "changing",
      "change",
      "changes",
      "to change"
     ],
     "answer": 0,
     "explanation": "'변하고 있는 잎'은 진행이라 현재분사 changing이에요."
    },
    {
     "id": "m2-g09-mc21",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "I was ___ with the boring class.",
     "options": [
      "bored",
      "boring",
      "bore",
      "bores"
     ],
     "answer": 0,
     "explanation": "내가 지루함을 '느끼는' 사람이라 bored예요."
    },
    {
     "id": "m2-g09-mc22",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "The ___ window was fixed yesterday.",
     "options": [
      "breaking",
      "broke",
      "broken",
      "breaks"
     ],
     "answer": 2,
     "explanation": "'깨진 창문'은 수동이라 과거분사 broken이에요."
    },
    {
     "id": "m2-g09-mc23",
     "type": "mc",
     "instruction": "다음 중 어법상 틀린 문장을 고르세요.",
     "text": "",
     "options": [
      "The lecture was boring.",
      "My dad is interested in cars.",
      "The concert was excited.",
      "Everyone was pleased with the gift."
     ],
     "answer": 2,
     "explanation": "콘서트가 신남을 일으키니 The concert was exciting.이 맞아요."
    },
    {
     "id": "m2-g09-mc24",
     "type": "mc",
     "instruction": "다음 중 어법상 틀린 문장을 고르세요.",
     "text": "",
     "options": [
      "Look at the running dog.",
      "I have a car made in Japan.",
      "The girl dancing on the stage is Mina.",
      "I found a wallet losing on the street."
     ],
     "answer": 3,
     "explanation": "'잃어버린 지갑'은 수동이라 lost가 맞아요."
    },
    {
     "id": "m2-g09-mc25",
     "type": "mc",
     "instruction": "'책을 읽고 있는 그 남자는 우리 삼촌이다.'를 바르게 영작한 것을 고르세요.",
     "text": "",
     "options": [
      "The man reading a book is my uncle.",
      "The man read a book is my uncle.",
      "The man reads a book is my uncle.",
      "The man is reading a book is my uncle."
     ],
     "answer": 0,
     "explanation": "'책을 읽고 있는 남자'는 the man reading a book이에요."
    },
    {
     "id": "m2-g09-mc26",
     "type": "mc",
     "instruction": "'나는 중고차(사용된 차)를 샀다.'를 바르게 영작한 것을 고르세요.",
     "text": "",
     "options": [
      "I bought a used cars.",
      "I bought a used car.",
      "I bought a using car.",
      "I bought a car using."
     ],
     "answer": 1,
     "explanation": "'사용된(중고)'은 수동이라 과거분사 used가 명사 앞에 와요."
    },
    {
     "id": "m2-g09-mc27",
     "type": "mc",
     "instruction": "다음 중 어법상 바른 문장을 고르세요.",
     "text": "",
     "options": [
      "The trip was tired, so we were tiring.",
      "The trip was tired, so we were tired.",
      "The trip was tiring, so we were tired.",
      "The trip was tiring, so we were tiring."
     ],
     "answer": 2,
     "explanation": "여행은 피곤하게 만드는 쪽(tiring), 우리는 피곤함을 느끼는 쪽(tired)이에요."
    },
    {
     "id": "m2-g09-mc28",
     "type": "mc",
     "instruction": "-ing의 쓰임이 나머지 셋과 다른 것을 고르세요.",
     "text": "",
     "options": [
      "a sleeping baby",
      "a crying boy",
      "a dancing girl",
      "a sleeping bag"
     ],
     "answer": 3,
     "explanation": "a sleeping bag은 '잠자기 위한 가방'이라 동명사예요. 나머지는 '~하고 있는'이라 현재분사예요."
    },
    {
     "id": "m2-g09-mc29",
     "type": "mc",
     "instruction": "-ing가 '~하고 있는'이라는 뜻(현재분사)인 것을 고르세요.",
     "text": "",
     "options": [
      "the singing bird",
      "a swimming pool",
      "a waiting room",
      "a washing machine"
     ],
     "answer": 0,
     "explanation": "the singing bird는 '노래하고 있는 새'라 현재분사예요. 나머지는 '~하기 위한'이라 동명사예요."
    },
    {
     "id": "m2-g09-mc30",
     "type": "mc",
     "instruction": "'그 수업은 매우 흥미로웠다.'를 바르게 영작한 것을 고르세요.",
     "text": "",
     "options": [
      "The class was very interesting.",
      "The class was very interested.",
      "The class was very interest.",
      "The class very interesting."
     ],
     "answer": 0,
     "explanation": "수업이 흥미를 일으키는 쪽이라 interesting이에요."
    },
    {
     "id": "m2-g09-sa01",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "Look at the ___ sun. (rise)",
     "answers": [
      "rising"
     ],
     "explanation": "'떠오르고 있는 해'라 현재분사 rising이에요."
    },
    {
     "id": "m2-g09-sa02",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "I don't like ___ eggs. (boil, 삶은)",
     "answers": [
      "boiled"
     ],
     "explanation": "'삶은 달걀'은 수동이라 과거분사 boiled예요."
    },
    {
     "id": "m2-g09-sa03",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "The boy ___ in the pool is my friend. (swim)",
     "answers": [
      "swimming"
     ],
     "explanation": "'수영하고 있는'은 현재분사 swimming이에요."
    },
    {
     "id": "m2-g09-sa04",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "She has a bag ___ in Italy. (make)",
     "answers": [
      "made"
     ],
     "explanation": "'이탈리아에서 만들어진'은 과거분사 made예요."
    },
    {
     "id": "m2-g09-sa05",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "The story was very ___. (excite)",
     "answers": [
      "exciting"
     ],
     "explanation": "이야기가 신남을 일으키니 exciting이에요."
    },
    {
     "id": "m2-g09-sa06",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "We were ___ to hear the news. (surprise)",
     "answers": [
      "surprised"
     ],
     "explanation": "우리가 놀람을 느끼니 surprised예요."
    },
    {
     "id": "m2-g09-sa07",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "The man ___ a car is my dad. (drive)",
     "answers": [
      "driving"
     ],
     "explanation": "'차를 운전하고 있는'은 현재분사 driving이에요."
    },
    {
     "id": "m2-g09-sa08",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "The car ___ by my uncle is very fast. (drive)",
     "answers": [
      "driven"
     ],
     "explanation": "'삼촌이 운전하는(운전되는)' 차는 과거분사 driven이에요."
    },
    {
     "id": "m2-g09-sa09",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "I'm ___ in learning Japanese. (interest)",
     "answers": [
      "interested"
     ],
     "explanation": "내가 관심을 느끼니 interested예요."
    },
    {
     "id": "m2-g09-sa10",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "The movie was too long and ___. (bore)",
     "answers": [
      "boring"
     ],
     "explanation": "영화가 지루함을 일으키니 boring이에요."
    },
    {
     "id": "m2-g09-wr01",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "우는 아기를 봐.",
     "hint": "look at, cry, baby",
     "modelAnswers": [
      "Look at the crying baby.",
      "Look at that crying baby.",
      "Look at a crying baby."
     ],
     "explanation": "'울고 있는 아기'는 현재분사 crying이 명사 앞에 와요."
    },
    {
     "id": "m2-g09-wr02",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "나는 깨진 창문을 보았다.",
     "hint": "see, break, window",
     "modelAnswers": [
      "I saw a broken window.",
      "I saw the broken window."
     ],
     "explanation": "'깨진 창문'은 과거분사 broken이 명사 앞에 와요."
    },
    {
     "id": "m2-g09-wr03",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "기타를 치고 있는 그 남자아이는 내 친구다.",
     "hint": "the boy, play the guitar, my friend",
     "modelAnswers": [
      "The boy playing the guitar is my friend."
     ],
     "explanation": "분사 뒤에 다른 말이 붙으면 명사 뒤에서 꾸며요."
    },
    {
     "id": "m2-g09-wr04",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "이것은 영어로 쓰인 책이다.",
     "hint": "a book, write, in English",
     "modelAnswers": [
      "This is a book written in English."
     ],
     "explanation": "'영어로 쓰인'은 과거분사 written이 명사 뒤에서 꾸며요."
    },
    {
     "id": "m2-g09-wr05",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "그 영화는 정말 재미있었다.",
     "hint": "the movie, really, interest",
     "modelAnswers": [
      "The movie was really interesting."
     ],
     "explanation": "영화가 흥미를 일으키니 interesting이에요."
    },
    {
     "id": "m2-g09-wr06",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "나는 그 결과에 실망했다.",
     "hint": "disappoint, the result",
     "modelAnswers": [
      "I was disappointed with the result.",
      "I was disappointed by the result.",
      "I was disappointed at the result.",
      "I was disappointed in the result."
     ],
     "explanation": "내가 실망을 느끼니 disappointed예요."
    },
    {
     "id": "m2-g09-wr07",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "벤치에 앉아 있는 그 여자는 우리 선생님이다.",
     "hint": "the woman, sit on the bench, our teacher",
     "modelAnswers": [
      "The woman sitting on the bench is our teacher.",
      "The woman sitting on the bench is my teacher."
     ],
     "explanation": "'벤치에 앉아 있는'은 sitting on the bench로 명사 뒤에서 꾸며요."
    },
    {
     "id": "m2-g09-wr08",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "우리는 그 경기 때문에 신이 났다.",
     "hint": "excite, because of, the game",
     "modelAnswers": [
      "We were excited because of the game."
     ],
     "explanation": "우리가 신남을 느끼니 excited예요."
    },
    {
     "id": "m2-g09-wr09",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "그녀는 한국에서 만들어진 휴대폰을 가지고 있다.",
     "hint": "a phone, make, in Korea",
     "modelAnswers": [
      "She has a phone made in Korea.",
      "She has a cellphone made in Korea.",
      "She has a cell phone made in Korea."
     ],
     "explanation": "'한국에서 만들어진'은 과거분사 made가 명사 뒤에서 꾸며요."
    },
    {
     "id": "m2-g09-wr10",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "그 긴 여행은 피곤했다.",
     "hint": "the long trip, tire",
     "modelAnswers": [
      "The long trip was tiring."
     ],
     "explanation": "여행이 피곤함을 일으키니 tiring이에요."
    }
   ]
  },
  "m2-g10": {
   "id": "m2-g10",
   "grade": "중2",
   "order": 10,
   "title": "간접의문문",
   "topics": [
    "의문사 + 주어 + 동사",
    "의문사가 주어인 간접의문문",
    "의문사가 없을 때 if / whether + 주어 + 동사",
    "do, does, did가 빠지는 간접의문문"
   ],
   "concept": {
    "summary": "간접의문문은 의문문이 다른 문장 속에 들어간 거예요. 순서가 '의문사 + 주어 + 동사'로 바뀌어요.",
    "points": [
     "직접의문문: Where is he? → 간접의문문: I don't know where he is. (where is he ✗)",
     "do/does/did는 빼고 동사에 시제·수를 넣어요 → What does she like? → I know what she likes.",
     "의문사가 주어이면 순서 그대로 → Who broke the window? → Tell me who broke the window.",
     "의문사가 없는 의문문은 if나 whether를 써요 → Is he busy? → I wonder if he is busy.",
     "간접의문문이 들어간 문장이 의문문이면 끝에 물음표 → Do you know where she lives?",
     "how old, what time, how many처럼 의문사에 붙은 말은 함께 앞에 와요 → I don't know how old he is."
    ],
    "examples": [
     {
      "en": "I don't know where he lives.",
      "ko": "나는 그가 어디 사는지 모른다."
     },
     {
      "en": "Can you tell me what time it is?",
      "ko": "지금 몇 시인지 말해 줄 수 있니?"
     },
     {
      "en": "Do you know who made this cake?",
      "ko": "너는 누가 이 케이크를 만들었는지 아니?"
     },
     {
      "en": "I wonder if she likes flowers.",
      "ko": "나는 그녀가 꽃을 좋아하는지 궁금하다."
     },
     {
      "en": "Tell me why you were late.",
      "ko": "네가 왜 늦었는지 나에게 말해 줘."
     }
    ]
   },
   "questions": [
    {
     "id": "m2-g10-mc01",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "Tell me which subject ___.",
     "options": [
      "does he like",
      "he likes",
      "likes he",
      "is he like"
     ],
     "answer": 1,
     "explanation": "간접의문문은 의문사 + 주어 + 동사 순서예요. does는 빼고 likes로 써요."
    },
    {
     "id": "m2-g10-mc02",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "I don't know where ___.",
     "options": [
      "is she going",
      "she is going",
      "does she go",
      "she does go"
     ],
     "answer": 1,
     "explanation": "간접의문문은 where + 주어 + 동사 순서라 she is going이에요."
    },
    {
     "id": "m2-g10-mc03",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "Do you know who ___ this picture?",
     "options": [
      "draw",
      "did he draw",
      "drew did",
      "drew"
     ],
     "answer": 3,
     "explanation": "의문사(who)가 주어라서 who + 동사 순서 그대로예요."
    },
    {
     "id": "m2-g10-mc04",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "I wonder ___ she will come to the party.",
     "options": [
      "if",
      "which",
      "what",
      "who"
     ],
     "answer": 0,
     "explanation": "'~인지 아닌지'는 if예요."
    },
    {
     "id": "m2-g10-mc05",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "Please tell me why ___ late.",
     "options": [
      "were you",
      "you were",
      "did you",
      "you did"
     ],
     "answer": 1,
     "explanation": "간접의문문은 why + 주어 + 동사 순서예요."
    },
    {
     "id": "m2-g10-mc06",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "I want to know what ___ for her birthday.",
     "options": [
      "did she get",
      "does she get",
      "she got",
      "got she"
     ],
     "answer": 2,
     "explanation": "did는 빼고 동사를 과거형 got으로 써요."
    },
    {
     "id": "m2-g10-mc07",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "Do you know how old ___?",
     "options": [
      "is he",
      "does he",
      "he does",
      "he is"
     ],
     "answer": 3,
     "explanation": "how old가 함께 앞에 오고 그 뒤는 주어 + 동사예요."
    },
    {
     "id": "m2-g10-mc08",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "I'm not sure ___ he is at home now.",
     "options": [
      "whether",
      "who",
      "what",
      "which"
     ],
     "answer": 0,
     "explanation": "'~인지 아닌지'는 whether예요."
    },
    {
     "id": "m2-g10-mc09",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "Tell me ___ you are going.",
     "options": [
      "what",
      "where",
      "which",
      "whose"
     ],
     "answer": 1,
     "explanation": "'어디로 가는지'는 where + 주어 + 동사예요."
    },
    {
     "id": "m2-g10-mc10",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "I don't know what ___.",
     "options": [
      "does he want",
      "wants he",
      "he wants",
      "is he want"
     ],
     "answer": 2,
     "explanation": "does는 빼고 주어가 he라서 wants예요."
    },
    {
     "id": "m2-g10-mc11",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "Can you tell me how ___ to the station?",
     "options": [
      "can I get",
      "I get can",
      "do I get",
      "I can get"
     ],
     "answer": 3,
     "explanation": "간접의문문은 how + 주어 + 동사 순서라 I can get이에요."
    },
    {
     "id": "m2-g10-mc12",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "Do you know ___ made this cake?",
     "options": [
      "who",
      "if",
      "that",
      "whether"
     ],
     "answer": 0,
     "explanation": "'누가 만들었는지'라서 who예요. who가 주어 역할을 해요."
    },
    {
     "id": "m2-g10-mc13",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "I wonder ___ Jiho likes pizza.",
     "options": [
      "which",
      "if",
      "what",
      "who"
     ],
     "answer": 1,
     "explanation": "'좋아하는지 아닌지'라서 if예요."
    },
    {
     "id": "m2-g10-mc14",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "Do you know when ___?",
     "options": [
      "does the movie start",
      "starts the movie",
      "the movie starts",
      "the movie does start"
     ],
     "answer": 2,
     "explanation": "when + 주어 + 동사 순서이고 does는 빼고 starts로 써요."
    },
    {
     "id": "m2-g10-mc15",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "Let me know how many people ___ to the party.",
     "options": [
      "did they come",
      "came did",
      "did people come",
      "came"
     ],
     "answer": 3,
     "explanation": "how many people이 주어라서 그 뒤에 바로 동사 came이 와요."
    },
    {
     "id": "m2-g10-mc16",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "I don't remember where ___ my phone.",
     "options": [
      "I put",
      "did I put",
      "put I",
      "I putting"
     ],
     "answer": 0,
     "explanation": "where + 주어 + 동사 순서라 I put이에요."
    },
    {
     "id": "m2-g10-mc17",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "Ask him ___ he can help us.",
     "options": [
      "that",
      "if",
      "what",
      "who"
     ],
     "answer": 1,
     "explanation": "'도와줄 수 있는지 아닌지'라서 if예요."
    },
    {
     "id": "m2-g10-mc18",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "Do you know what her name ___?",
     "options": [
      "are",
      "does",
      "is",
      "be"
     ],
     "answer": 2,
     "explanation": "what + 주어(her name) + 동사(is) 순서예요."
    },
    {
     "id": "m2-g10-mc19",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "I can't understand why ___ so angry.",
     "options": [
      "is she",
      "does she",
      "she does",
      "she is"
     ],
     "answer": 3,
     "explanation": "why + 주어 + 동사 순서라 she is예요."
    },
    {
     "id": "m2-g10-mc20",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "Please tell me which bus ___ to the zoo.",
     "options": [
      "goes",
      "do go",
      "go does",
      "is going it"
     ],
     "answer": 0,
     "explanation": "which bus가 주어라서 바로 동사 goes가 와요."
    },
    {
     "id": "m2-g10-mc21",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "He asked me ___ I had a pen.",
     "options": [
      "that",
      "if",
      "what",
      "which"
     ],
     "answer": 1,
     "explanation": "'펜이 있는지 없는지'라서 if예요."
    },
    {
     "id": "m2-g10-mc22",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "I'm curious about who ___ the class president.",
     "options": [
      "will be",
      "will",
      "be will",
      "is will"
     ],
     "answer": 0,
     "explanation": "who가 주어라서 who + will be 순서예요."
    },
    {
     "id": "m2-g10-mc23",
     "type": "mc",
     "instruction": "다음 중 어법상 틀린 문장을 고르세요.",
     "text": "",
     "options": [
      "I know where she lives.",
      "Tell me what you want.",
      "Do you know where is the bank?",
      "I wonder if he is busy."
     ],
     "answer": 2,
     "explanation": "간접의문문은 주어 + 동사 순서라 where the bank is예요."
    },
    {
     "id": "m2-g10-mc24",
     "type": "mc",
     "instruction": "다음 중 어법상 틀린 문장을 고르세요.",
     "text": "",
     "options": [
      "Do you know who wrote this book?",
      "I don't know how old she is.",
      "Can you tell me where the station is?",
      "I wonder what does he like."
     ],
     "answer": 3,
     "explanation": "does는 빼고 what he likes로 써야 해요."
    },
    {
     "id": "m2-g10-mc25",
     "type": "mc",
     "instruction": "다음 중 어법상 바른 문장을 고르세요.",
     "text": "",
     "options": [
      "I don't know why she left early.",
      "Tell me what did you buy.",
      "I wonder if does he like me.",
      "Do you know where does Tom live?"
     ],
     "answer": 0,
     "explanation": "why + 주어 + 동사 순서예요. 나머지는 what you bought, if he likes me, where Tom lives여야 해요."
    },
    {
     "id": "m2-g10-mc26",
     "type": "mc",
     "instruction": "두 문장을 한 문장으로 바르게 바꾼 것을 고르세요.\nDo you know? + Where does he work?",
     "text": "",
     "options": [
      "Do you know where does he work?",
      "Do you know where he works?",
      "Do you know where he work?",
      "Do you know where works he?"
     ],
     "answer": 1,
     "explanation": "where + 주어 + 동사(works) 순서예요."
    },
    {
     "id": "m2-g10-mc27",
     "type": "mc",
     "instruction": "두 문장을 한 문장으로 바르게 바꾼 것을 고르세요.\nI wonder. + Is she a student?",
     "text": "",
     "options": [
      "I wonder is she a student.",
      "I wonder what she is a student.",
      "I wonder if she is a student.",
      "I wonder if is she a student."
     ],
     "answer": 2,
     "explanation": "의문사가 없으니 if + 주어 + 동사예요."
    },
    {
     "id": "m2-g10-mc28",
     "type": "mc",
     "instruction": "두 문장을 한 문장으로 바르게 바꾼 것을 고르세요.\nTell me. + Who broke the vase?",
     "text": "",
     "options": [
      "Tell me who did break the vase.",
      "Tell me who the vase broke.",
      "Tell me did who break the vase.",
      "Tell me who broke the vase."
     ],
     "answer": 3,
     "explanation": "who가 주어라서 who + 동사(broke) 순서 그대로예요."
    },
    {
     "id": "m2-g10-mc29",
     "type": "mc",
     "instruction": "'가게가 몇 시에 문을 여는지 말해 줄 수 있니?'를 바르게 영작한 것을 고르세요.",
     "text": "",
     "options": [
      "Can you tell me what time the store opens?",
      "Can you tell me what time does the store open?",
      "Can you tell me what time opens the store?",
      "Can you tell me the store what time opens?"
     ],
     "answer": 0,
     "explanation": "what time + 주어 + 동사(opens) 순서예요."
    },
    {
     "id": "m2-g10-mc30",
     "type": "mc",
     "instruction": "'나는 그가 언제 돌아왔는지 모른다.'를 바르게 영작한 것을 고르세요.",
     "text": "",
     "options": [
      "I don't know when did he come back.",
      "I don't know when he came back.",
      "I don't know he came back when.",
      "I don't know when came he back."
     ],
     "answer": 1,
     "explanation": "when + 주어 + 동사 순서이고 did는 빼고 came으로 써요."
    },
    {
     "id": "m2-g10-sa01",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "I wonder how ___ to school. (they, go를 알맞게, 현재)",
     "answers": [
      "they go"
     ],
     "explanation": "how + 주어 + 동사 순서예요."
    },
    {
     "id": "m2-g10-sa02",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "Can you tell me what ___? (this, be를 알맞게)",
     "answers": [
      "this is"
     ],
     "explanation": "what + 주어 + 동사 순서라 this is예요."
    },
    {
     "id": "m2-g10-sa03",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "I wonder ___ he will come. (~인지 아닌지)",
     "answers": [
      "if",
      "whether"
     ],
     "explanation": "'~인지 아닌지'는 if나 whether예요."
    },
    {
     "id": "m2-g10-sa04",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "Do you know who ___ the window? (break, 과거)",
     "answers": [
      "broke"
     ],
     "explanation": "who가 주어라서 who + 동사(broke)예요."
    },
    {
     "id": "m2-g10-sa05",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "Tell me why ___ angry. (you, be를 알맞게, 현재)",
     "answers": [
      "you are",
      "you're"
     ],
     "explanation": "why + 주어 + 동사 순서라 you are예요."
    },
    {
     "id": "m2-g10-sa06",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "I want to know when ___ home yesterday. (he, get을 알맞게)",
     "answers": [
      "he got"
     ],
     "explanation": "did를 빼고 동사를 과거형 got으로 써요."
    },
    {
     "id": "m2-g10-sa07",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "Do you know how old ___? (your teacher, be를 알맞게)",
     "answers": [
      "your teacher is"
     ],
     "explanation": "how old + 주어 + 동사 순서예요."
    },
    {
     "id": "m2-g10-sa08",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "Let me know ___ you can come to the party. (~인지 아닌지)",
     "answers": [
      "if",
      "whether"
     ],
     "explanation": "'~인지 아닌지'는 if나 whether예요."
    },
    {
     "id": "m2-g10-sa09",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "Please tell me what ___ for lunch. (you, want를 알맞게)",
     "answers": [
      "you want"
     ],
     "explanation": "what + 주어 + 동사 순서예요."
    },
    {
     "id": "m2-g10-sa10",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "Can you tell me how many books ___? (you, have를 알맞게)",
     "answers": [
      "you have"
     ],
     "explanation": "how many books + 주어 + 동사 순서예요."
    },
    {
     "id": "m2-g10-wr01",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "나는 누가 그 경기에서 이겼는지 모른다.",
     "hint": "know, who, win the game",
     "modelAnswers": [
      "I don't know who won the game.",
      "I do not know who won the game."
     ],
     "explanation": "who가 주어인 간접의문문은 who + 동사(won) 순서예요."
    },
    {
     "id": "m2-g10-wr02",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "너는 그녀의 생일이 언제인지 아니?",
     "hint": "know, when, her birthday",
     "modelAnswers": [
      "Do you know when her birthday is?"
     ],
     "explanation": "when + 주어(her birthday) + 동사(is) 순서예요."
    },
    {
     "id": "m2-g10-wr03",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "누가 이 그림을 그렸는지 나에게 말해 줘.",
     "hint": "tell, who, paint, this picture",
     "modelAnswers": [
      "Tell me who painted this picture.",
      "Please tell me who painted this picture."
     ],
     "explanation": "who가 주어라서 who + 동사 순서예요."
    },
    {
     "id": "m2-g10-wr04",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "나는 그가 내 이름을 기억하는지 궁금하다.",
     "hint": "wonder, if, remember, my name",
     "modelAnswers": [
      "I wonder if he remembers my name.",
      "I wonder whether he remembers my name."
     ],
     "explanation": "의문사가 없으니 if + 주어 + 동사예요."
    },
    {
     "id": "m2-g10-wr05",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "너는 왜 그가 화가 났는지 아니?",
     "hint": "know, why, angry",
     "modelAnswers": [
      "Do you know why he is angry?",
      "Do you know why he's angry?",
      "Do you know why he was angry?",
      "Do you know why he got angry?"
     ],
     "explanation": "why + 주어 + 동사 순서예요."
    },
    {
     "id": "m2-g10-wr06",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "너는 이 단어가 무슨 뜻인지 아니?",
     "hint": "know, what, this word, mean",
     "modelAnswers": [
      "Do you know what this word means?"
     ],
     "explanation": "what + 주어 + 동사(means) 순서예요."
    },
    {
     "id": "m2-g10-wr07",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "나는 그가 어떻게 그 문제를 풀었는지 모르겠다.",
     "hint": "know, how, solve the problem",
     "modelAnswers": [
      "I don't know how he solved the problem.",
      "I do not know how he solved the problem."
     ],
     "explanation": "간접의문문은 how + 주어 + 동사(solved) 순서예요."
    },
    {
     "id": "m2-g10-wr08",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "너는 그 버스가 어디로 가는지 아니?",
     "hint": "know, where, the bus, go",
     "modelAnswers": [
      "Do you know where the bus goes?",
      "Do you know where the bus is going?"
     ],
     "explanation": "where + 주어 + 동사 순서예요."
    },
    {
     "id": "m2-g10-wr09",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "나는 그 이야기가 사실인지 아닌지 확실하지 않다.",
     "hint": "sure, whether, the story, true",
     "modelAnswers": [
      "I'm not sure whether the story is true.",
      "I am not sure whether the story is true.",
      "I'm not sure if the story is true.",
      "I am not sure if the story is true."
     ],
     "explanation": "의문사가 없으니 whether(if) + 주어 + 동사예요."
    },
    {
     "id": "m2-g10-wr10",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "그녀가 어제 무엇을 샀는지 나에게 말해 줘.",
     "hint": "tell, what, buy, yesterday",
     "modelAnswers": [
      "Tell me what she bought yesterday.",
      "Please tell me what she bought yesterday."
     ],
     "explanation": "did를 빼고 what she bought로 써요."
    }
   ]
  },
  "m3-g01": {
   "id": "m3-g01",
   "grade": "중3",
   "order": 1,
   "title": "과거완료",
   "topics": [
    "had + 과거분사",
    "과거보다 더 먼저 일어난 일 (대과거)",
    "과거의 한 때까지의 경험·계속·완료·결과",
    "과거완료의 부정문과 의문문",
    "현재완료와 과거완료 구별"
   ],
   "concept": {
    "summary": "과거완료(had + 과거분사)는 과거의 어느 한 때보다 더 먼저 일어난 일이나, 그때까지 이어진 일을 말할 때 써요.",
    "points": [
     "모양: had + 과거분사 (주어가 무엇이든 had) → She had left.",
     "대과거: 과거의 일보다 더 먼저 일어난 일 → When I got to the station, the train had left. (기차가 먼저 떠났다)",
     "과거의 한 때까지의 경험·계속·완료·결과 → I had never seen snow before I went to Canada.",
     "부정: had not(hadn't) + 과거분사 / 의문: Had + 주어 + 과거분사 ~?",
     "by the time, before, after, when, already, never와 자주 함께 써요",
     "현재완료(have + p.p.)는 지금과 이어지고, 과거완료(had + p.p.)는 과거의 한 때와 이어져요"
    ],
    "examples": [
     {
      "en": "When I arrived, the movie had already started.",
      "ko": "내가 도착했을 때 영화는 이미 시작했었다."
     },
     {
      "en": "I lost the pen that my dad had given me.",
      "ko": "나는 아빠가 주셨던 펜을 잃어버렸다."
     },
     {
      "en": "She had never eaten sushi before she went to Japan.",
      "ko": "그녀는 일본에 가기 전에 초밥을 먹어 본 적이 없었다."
     },
     {
      "en": "They had lived in Seoul for ten years before they moved.",
      "ko": "그들은 이사하기 전에 10년 동안 서울에 살았었다."
     },
     {
      "en": "Had you finished your homework before you went out?",
      "ko": "너는 나가기 전에 숙제를 끝냈었니?"
     }
    ]
   },
   "questions": [
    {
     "id": "m3-g01-mc01",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "When I arrived at the station, the train ___ already left.",
     "options": [
      "had",
      "has",
      "have",
      "was"
     ],
     "answer": 0,
     "explanation": "과거(도착했을 때)보다 먼저 일어난 일이라 과거완료 had + 과거분사예요."
    },
    {
     "id": "m3-g01-mc02",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "She ___ never seen the sea before she visited Busan last year.",
     "options": [
      "has",
      "had",
      "have",
      "was"
     ],
     "answer": 1,
     "explanation": "작년에 부산에 가기 전까지의 경험이라 had never seen이에요."
    },
    {
     "id": "m3-g01-mc03",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "I lost the pen that my dad ___ me.",
     "options": [
      "has given",
      "gives",
      "had given",
      "give"
     ],
     "answer": 2,
     "explanation": "펜을 잃어버린 것(과거)보다 아빠가 주신 것이 먼저라 had given이에요."
    },
    {
     "id": "m3-g01-mc04",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "By the time we got there, the movie ___.",
     "options": [
      "has started",
      "starts",
      "is starting",
      "had started"
     ],
     "answer": 3,
     "explanation": "도착한 때(과거)까지 이미 시작한 일이라 had started예요."
    },
    {
     "id": "m3-g01-mc05",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "Mina was sad because she ___ her bag on the bus.",
     "options": [
      "had left",
      "has left",
      "leaves",
      "is leaving"
     ],
     "answer": 0,
     "explanation": "슬펐던 것(과거)보다 가방을 두고 내린 것이 먼저라 had left예요."
    },
    {
     "id": "m3-g01-mc06",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "They ___ in Seoul for five years before they moved to Jeju.",
     "options": [
      "have lived",
      "had lived",
      "live",
      "are living"
     ],
     "answer": 1,
     "explanation": "이사한 때(과거)까지 계속 산 것이라 had lived예요."
    },
    {
     "id": "m3-g01-mc07",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "I wasn't hungry because I ___ lunch.",
     "options": [
      "have eaten",
      "eat",
      "had eaten",
      "am eating"
     ],
     "answer": 2,
     "explanation": "배가 안 고팠던 것(과거)보다 먼저 먹었으니 had eaten이에요."
    },
    {
     "id": "m3-g01-mc08",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "___ you ever ridden a horse before you went to the farm?",
     "options": [
      "Have",
      "Did",
      "Were",
      "Had"
     ],
     "answer": 3,
     "explanation": "농장에 가기 전까지의 경험을 묻는 과거완료 의문문이라 Had예요."
    },
    {
     "id": "m3-g01-mc09",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "The thief ___ before the police arrived.",
     "options": [
      "had run away",
      "has run away",
      "runs away",
      "run away"
     ],
     "answer": 0,
     "explanation": "경찰이 오기 전에 이미 도망친 것이라 had run away예요."
    },
    {
     "id": "m3-g01-mc10",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "I couldn't open the door because I ___ my key.",
     "options": [
      "have lost",
      "had lost",
      "lose",
      "am losing"
     ],
     "answer": 1,
     "explanation": "문을 못 연 것(과거)보다 열쇠를 잃어버린 것이 먼저라 had lost예요."
    },
    {
     "id": "m3-g01-mc11",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "She ___ not finished her report when the meeting started.",
     "options": [
      "has",
      "did",
      "had",
      "was"
     ],
     "answer": 2,
     "explanation": "회의가 시작된 때(과거)까지 끝내지 못한 것이라 had not finished예요."
    },
    {
     "id": "m3-g01-mc12",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "Jiho knew the answer because he ___ the book before.",
     "options": [
      "has read",
      "reads",
      "is reading",
      "had read"
     ],
     "answer": 3,
     "explanation": "답을 안 것(과거)보다 책을 읽은 것이 먼저라 had read예요."
    },
    {
     "id": "m3-g01-mc13",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "When I woke up, my brother ___ to school.",
     "options": [
      "had gone",
      "has gone",
      "goes",
      "is going"
     ],
     "answer": 0,
     "explanation": "내가 깼을 때 이미 학교에 가 버린 것이라 had gone이에요."
    },
    {
     "id": "m3-g01-mc14",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "I recognized him because I ___ him at the party.",
     "options": [
      "have met",
      "had met",
      "meet",
      "am meeting"
     ],
     "answer": 1,
     "explanation": "알아본 것(과거)보다 파티에서 만난 것이 먼저라 had met이에요."
    },
    {
     "id": "m3-g01-mc15",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "Had she ___ the letter before you called her?",
     "options": [
      "reads",
      "reading",
      "read",
      "to read"
     ],
     "answer": 2,
     "explanation": "Had + 주어 + 과거분사라서 read(과거분사)예요."
    },
    {
     "id": "m3-g01-mc16",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "We arrived late. The game ___ by then.",
     "options": [
      "has ended",
      "ends",
      "is ending",
      "had ended"
     ],
     "answer": 3,
     "explanation": "도착한 그때(by then)까지 이미 끝난 것이라 had ended예요."
    },
    {
     "id": "m3-g01-mc17",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "Before he came to Korea, he ___ kimchi.",
     "options": [
      "had never tried",
      "has never tried",
      "never tries",
      "is never trying"
     ],
     "answer": 0,
     "explanation": "한국에 오기 전까지의 경험이라 had never tried예요."
    },
    {
     "id": "m3-g01-mc18",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "She wore the dress that her aunt ___ for her.",
     "options": [
      "has made",
      "had made",
      "makes",
      "is making"
     ],
     "answer": 1,
     "explanation": "입은 것(과거)보다 만들어 준 것이 먼저라 had made예요."
    },
    {
     "id": "m3-g01-mc19",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "My parents ___ married for ten years when I was born.",
     "options": [
      "have been",
      "are",
      "had been",
      "were being"
     ],
     "answer": 2,
     "explanation": "내가 태어난 때(과거)까지 이어진 일이라 had been이에요."
    },
    {
     "id": "m3-g01-mc20",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "The shop ___ when I got there, so I couldn't buy anything.",
     "options": [
      "has closed",
      "closes",
      "is closing",
      "had closed"
     ],
     "answer": 3,
     "explanation": "내가 도착하기 전에 이미 닫은 것이라 had closed예요."
    },
    {
     "id": "m3-g01-mc21",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "The ground was wet because it ___ all night.",
     "options": [
      "had rained",
      "has rained",
      "rains",
      "is raining"
     ],
     "answer": 0,
     "explanation": "땅이 젖어 있던 것(과거)보다 비가 온 것이 먼저라 had rained예요."
    },
    {
     "id": "m3-g01-mc22",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "She showed me the picture she ___.",
     "options": [
      "has drawn",
      "had drawn",
      "draws",
      "drawing"
     ],
     "answer": 1,
     "explanation": "보여 준 것(과거)보다 그린 것이 먼저라 had drawn이에요."
    },
    {
     "id": "m3-g01-mc23",
     "type": "mc",
     "instruction": "다음 중 어법상 틀린 문장을 고르세요.",
     "text": "",
     "options": [
      "When I got home, my sister had already eaten dinner.",
      "I had never seen snow before I moved to Canada.",
      "When I arrived, the bus has already left.",
      "The movie had started when we arrived."
     ],
     "answer": 2,
     "explanation": "도착한 때(과거)보다 먼저 떠난 것이라 had already left가 맞아요."
    },
    {
     "id": "m3-g01-mc24",
     "type": "mc",
     "instruction": "다음 중 어법상 틀린 문장을 고르세요.",
     "text": "",
     "options": [
      "She had finished her homework before dinner.",
      "We had lived there for three years before we moved.",
      "Had you ever been abroad before you went to Japan?",
      "He had not finish his work."
     ],
     "answer": 3,
     "explanation": "had 뒤에는 과거분사가 와서 had not finished가 맞아요."
    },
    {
     "id": "m3-g01-mc25",
     "type": "mc",
     "instruction": "다음 중 어법상 바른 문장을 고르세요.",
     "text": "",
     "options": [
      "When I called her, she had already gone to bed.",
      "By the time I got there, the party has ended.",
      "I had saw the movie before.",
      "I had went there before."
     ],
     "answer": 0,
     "explanation": "전화한 때(과거)보다 먼저 잠자리에 든 것이라 had gone이 맞아요."
    },
    {
     "id": "m3-g01-mc26",
     "type": "mc",
     "instruction": "다음 문장에서 먼저 일어난 일을 고르세요.\nWhen I got to school, the class had already started.",
     "text": "",
     "options": [
      "내가 학교에 도착했다",
      "수업이 시작되었다",
      "두 일이 동시에 일어났다",
      "알 수 없다"
     ],
     "answer": 1,
     "explanation": "had started(과거완료)가 arrived(과거)보다 먼저 일어난 일이에요."
    },
    {
     "id": "m3-g01-mc27",
     "type": "mc",
     "instruction": "'내가 교실에 들어갔을 때 수업은 이미 끝났었다.'를 바르게 영작한 것을 고르세요.",
     "text": "",
     "options": [
      "When I entered the classroom, the class has already ended.",
      "When I had entered the classroom, the class already ends.",
      "When I entered the classroom, the class had already ended.",
      "When I enter the classroom, the class had already ended."
     ],
     "answer": 2,
     "explanation": "들어간 것은 과거(entered), 그보다 먼저 끝난 것은 had ended예요."
    },
    {
     "id": "m3-g01-mc28",
     "type": "mc",
     "instruction": "두 문장을 한 문장으로 바르게 바꾼 것을 고르세요.\nI finished my homework. Then I watched TV.",
     "text": "",
     "options": [
      "I had watched TV after I finished my homework.",
      "I watched TV after I have finished my homework.",
      "I have watched TV after I had finished my homework.",
      "I watched TV after I had finished my homework."
     ],
     "answer": 3,
     "explanation": "먼저 한 일(숙제)을 had finished, 나중 일(TV)을 watched로 써요."
    },
    {
     "id": "m3-g01-mc29",
     "type": "mc",
     "instruction": "'그는 그때 전까지 비행기를 타 본 적이 없었다.'를 바르게 영작한 것을 고르세요.",
     "text": "",
     "options": [
      "He had never taken a plane before then.",
      "He has never taken a plane before then.",
      "He never takes a plane before then.",
      "He had never took a plane before then."
     ],
     "answer": 0,
     "explanation": "'그때 전까지' 과거의 한 때까지의 경험이라 had never taken이에요."
    },
    {
     "id": "m3-g01-mc30",
     "type": "mc",
     "instruction": "과거완료의 쓰임이 '계속'인 것을 고르세요.",
     "text": "",
     "options": [
      "I had never eaten sushi before then.",
      "She had lived in London for five years before she came to Korea.",
      "When I got there, he had already left.",
      "I lost the watch my dad had bought me."
     ],
     "answer": 1,
     "explanation": "for five years는 한국에 오기 전까지 이어진 '계속'이에요."
    },
    {
     "id": "m3-g01-sa01",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "When we arrived, the concert had already ___. (start)",
     "answers": [
      "started"
     ],
     "explanation": "had 뒤에는 과거분사 started예요."
    },
    {
     "id": "m3-g01-sa02",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "I ___ never seen a kangaroo before I went to Australia. (have를 알맞은 형태로)",
     "answers": [
      "had"
     ],
     "explanation": "호주에 가기 전까지의 경험이라 had예요."
    },
    {
     "id": "m3-g01-sa03",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "She was tired because she ___ all day. (work, 과거완료)",
     "answers": [
      "had worked"
     ],
     "explanation": "피곤했던 것보다 먼저 일한 것이라 had worked예요."
    },
    {
     "id": "m3-g01-sa04",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "He couldn't find the book that he ___. (buy, 과거완료)",
     "answers": [
      "had bought"
     ],
     "explanation": "못 찾은 것보다 산 것이 먼저라 had bought예요."
    },
    {
     "id": "m3-g01-sa05",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "___ you finished your homework before you went out? (have를 알맞은 형태로)",
     "answers": [
      "Had"
     ],
     "explanation": "과거완료 의문문은 Had + 주어 + 과거분사예요."
    },
    {
     "id": "m3-g01-sa06",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "I ___ not met him before the party. (have를 알맞은 형태로)",
     "answers": [
      "had"
     ],
     "explanation": "파티 전까지의 경험이라 had not met이에요."
    },
    {
     "id": "m3-g01-sa07",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "By the time I got up, my dad ___ to work. (go, 과거완료)",
     "answers": [
      "had gone"
     ],
     "explanation": "내가 일어나기 전에 가 버린 것이라 had gone이에요."
    },
    {
     "id": "m3-g01-sa08",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "The house was clean because Mom ___ it. (clean, 과거완료)",
     "answers": [
      "had cleaned"
     ],
     "explanation": "깨끗했던 것보다 청소한 것이 먼저라 had cleaned예요."
    },
    {
     "id": "m3-g01-sa09",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "They had lived in Busan ___ ten years before they moved. (for, since 중 하나)",
     "answers": [
      "for"
     ],
     "explanation": "기간(ten years) 앞에는 for예요."
    },
    {
     "id": "m3-g01-sa10",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "I realized that I ___ my phone at home. (leave, 과거완료)",
     "answers": [
      "had left"
     ],
     "explanation": "깨달은 것보다 두고 온 것이 먼저라 had left예요."
    },
    {
     "id": "m3-g01-wr01",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "우리가 공원에 갔을 때 비는 이미 그쳤었다.",
     "hint": "when, go to the park, the rain, already, stop",
     "modelAnswers": [
      "When we went to the park, the rain had already stopped.",
      "The rain had already stopped when we went to the park.",
      "When we went to the park, it had already stopped raining."
     ],
     "explanation": "먼저 그친 일을 had already stopped로 써요."
    },
    {
     "id": "m3-g01-wr02",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "나는 그 전에 눈을 본 적이 없었다.",
     "hint": "never, see, snow, before",
     "modelAnswers": [
      "I had never seen snow before."
     ],
     "explanation": "과거의 한 때까지의 경험이라 had never seen이에요."
    },
    {
     "id": "m3-g01-wr03",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "그 소년은 지갑을 잃어버렸기 때문에 울고 있었다.",
     "hint": "cry, because, lose, wallet",
     "modelAnswers": [
      "The boy was crying because he had lost his wallet.",
      "Because he had lost his wallet, the boy was crying."
     ],
     "explanation": "울고 있던 것보다 잃어버린 것이 먼저라 had lost예요."
    },
    {
     "id": "m3-g01-wr04",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "나는 친구가 빌려줬던 우산을 돌려주었다.",
     "hint": "return, the umbrella, my friend, lend",
     "modelAnswers": [
      "I returned the umbrella my friend had lent me.",
      "I returned the umbrella that my friend had lent me.",
      "I returned the umbrella which my friend had lent me.",
      "I gave back the umbrella my friend had lent me.",
      "I returned the umbrella my friend had lent to me."
     ],
     "explanation": "돌려준 것보다 빌려준 것이 먼저라 had lent예요."
    },
    {
     "id": "m3-g01-wr05",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "그녀가 집에 왔을 때 아기는 이미 잠들어 있었다.",
     "hint": "when, come home, the baby, already, fall asleep",
     "modelAnswers": [
      "When she came home, the baby had already fallen asleep.",
      "The baby had already fallen asleep when she came home.",
      "When she got home, the baby had already fallen asleep.",
      "The baby had already fallen asleep when she got home."
     ],
     "explanation": "fall의 과거분사는 fallen이라 had already fallen asleep이에요."
    },
    {
     "id": "m3-g01-wr06",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "그들은 그 캠프에 가기 전에 텐트에서 자 본 적이 없었다.",
     "hint": "never, sleep in a tent, before, go to the camp",
     "modelAnswers": [
      "They had never slept in a tent before they went to the camp.",
      "Before they went to the camp, they had never slept in a tent."
     ],
     "explanation": "캠프에 가기 전까지의 경험이라 had never slept예요."
    },
    {
     "id": "m3-g01-wr07",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "우리 할아버지는 은퇴하시기 전에 30년 동안 그 회사에서 일하셨었다.",
     "hint": "work for the company, for thirty years, before, retire",
     "modelAnswers": [
      "My grandfather had worked for the company for thirty years before he retired.",
      "My grandfather had worked for the company for 30 years before he retired.",
      "Before he retired, my grandfather had worked for the company for thirty years.",
      "Before he retired, my grandfather had worked for the company for 30 years.",
      "My grandfather had worked at the company for thirty years before he retired."
     ],
     "explanation": "은퇴할 때까지 이어진 일이라 had worked예요."
    },
    {
     "id": "m3-g01-wr08",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "너는 그 전에 그를 만난 적이 있었니?",
     "hint": "ever, meet, him, before",
     "modelAnswers": [
      "Had you ever met him before?"
     ],
     "explanation": "과거완료 의문문은 Had + 주어 + 과거분사 ~?예요."
    },
    {
     "id": "m3-g01-wr09",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "내가 일어났을 때 아빠는 이미 출근하셨었다.",
     "hint": "when, get up, already, go to work",
     "modelAnswers": [
      "When I got up, my dad had already gone to work.",
      "When I got up, Dad had already gone to work.",
      "My dad had already gone to work when I got up.",
      "When I got up, my father had already gone to work."
     ],
     "explanation": "내가 일어나기 전에 가 버린 일이라 had already gone이에요."
    },
    {
     "id": "m3-g01-wr10",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "나는 그 책을 읽었었기 때문에 그 이야기를 알고 있었다.",
     "hint": "know the story, because, read the book",
     "modelAnswers": [
      "I knew the story because I had read the book.",
      "Because I had read the book, I knew the story.",
      "I knew the story because I had read the book before.",
      "Because I had read the book before, I knew the story."
     ],
     "explanation": "알고 있던 것보다 읽은 것이 먼저라 had read예요."
    }
   ]
  },
  "m3-g02": {
   "id": "m3-g02",
   "grade": "중3",
   "order": 2,
   "title": "관계대명사 what",
   "topics": [
    "what = the thing(s) which (~하는 것)",
    "what이 이끄는 말의 자리 (주어·목적어·보어)",
    "what과 that·which 구별",
    "what을 쓴 표현"
   ],
   "concept": {
    "summary": "관계대명사 what은 선행사를 품고 있어서 '~하는 것'이라는 뜻이에요. what = the thing(s) which(that)로 바꿀 수 있어요.",
    "points": [
     "what = the thing(s) which → What I want is a new bike. (= The thing which I want)",
     "what 앞에는 선행사(명사)가 없어요. 선행사가 있으면 which나 that을 써요 → the book which I read / what I read",
     "what이 이끄는 말은 문장에서 주어·목적어·보어가 돼요 → What he said is true. / I believe what he said. / This is what I need.",
     "what이 주어로 쓰이면 동사는 보통 단수 → What I need is your help.",
     "that은 '~라는 것'(접속사)으로 뒤에 빠진 것 없는 문장, what은 뒤 문장에 목적어나 주어가 빠져 있어요 → I know that he is kind. / I know what he wants.",
     "의문사 what(무엇)과 모양이 같아요. '~하는 것'으로 풀리면 관계대명사예요"
    ],
    "examples": [
     {
      "en": "What I want is a cup of hot chocolate.",
      "ko": "내가 원하는 것은 뜨거운 코코아 한 잔이다."
     },
     {
      "en": "Don't believe what he says.",
      "ko": "그가 말하는 것을 믿지 마라."
     },
     {
      "en": "This is what I bought yesterday.",
      "ko": "이것이 내가 어제 산 것이다."
     },
     {
      "en": "Show me what you have in your hand.",
      "ko": "네가 손에 가진 것을 나에게 보여 줘."
     },
     {
      "en": "What she told me was surprising.",
      "ko": "그녀가 나에게 말한 것은 놀라웠다."
     }
    ]
   },
   "questions": [
    {
     "id": "m3-g02-mc01",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "___ I want is a new bike.",
     "options": [
      "What",
      "That",
      "Which",
      "Who"
     ],
     "answer": 0,
     "explanation": "'내가 원하는 것'이라 선행사를 품은 what이에요."
    },
    {
     "id": "m3-g02-mc02",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "This is ___ I bought at the market.",
     "options": [
      "that",
      "what",
      "which",
      "who"
     ],
     "answer": 1,
     "explanation": "앞에 선행사가 없고 '내가 산 것'이라 what이에요."
    },
    {
     "id": "m3-g02-mc03",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "Where is the cap ___ I put on the table?",
     "options": [
      "what",
      "who",
      "which",
      "whose"
     ],
     "answer": 2,
     "explanation": "선행사 the cap이 있으니 what이 아니라 which예요."
    },
    {
     "id": "m3-g02-mc04",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "Don't believe ___ he says.",
     "options": [
      "that",
      "which",
      "who",
      "what"
     ],
     "answer": 3,
     "explanation": "believe의 목적어 '그가 말하는 것'이라 what이에요."
    },
    {
     "id": "m3-g02-mc05",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "___ she said was true.",
     "options": [
      "What",
      "That",
      "Which",
      "Whose"
     ],
     "answer": 0,
     "explanation": "'그녀가 말한 것'이 주어라 What이에요. said의 목적어가 빠져 있어요."
    },
    {
     "id": "m3-g02-mc06",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "I can't understand ___ you mean.",
     "options": [
      "that",
      "what",
      "which",
      "whom"
     ],
     "answer": 1,
     "explanation": "mean의 목적어가 빠져 있고 '네가 뜻하는 것'이라 what이에요."
    },
    {
     "id": "m3-g02-mc07",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "We all hope ___ it will be sunny tomorrow.",
     "options": [
      "what",
      "which",
      "that",
      "who"
     ],
     "answer": 2,
     "explanation": "뒤 문장에 빠진 것이 없으니 '~라는 것'의 접속사 that이에요."
    },
    {
     "id": "m3-g02-mc08",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "What I need ___ a good rest.",
     "options": [
      "are",
      "be",
      "am",
      "is"
     ],
     "answer": 3,
     "explanation": "what이 이끄는 주어는 단수로 받아서 is예요."
    },
    {
     "id": "m3-g02-mc09",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "Let's talk about ___ we learned in class today.",
     "options": [
      "what",
      "that",
      "which",
      "who"
     ],
     "answer": 0,
     "explanation": "learned의 목적어가 빠져 있고 '우리가 배운 것'이라 what이에요."
    },
    {
     "id": "m3-g02-mc10",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "The thing ___ I like most is music.",
     "options": [
      "what",
      "that",
      "who",
      "whose"
     ],
     "answer": 1,
     "explanation": "선행사 The thing이 있으니 what이 아니라 that이에요."
    },
    {
     "id": "m3-g02-mc11",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "Thank you for ___ you did for me.",
     "options": [
      "that",
      "which",
      "what",
      "who"
     ],
     "answer": 2,
     "explanation": "전치사 for 뒤의 '네가 해 준 것'이라 what이에요."
    },
    {
     "id": "m3-g02-mc12",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "___ made me happy was her smile.",
     "options": [
      "That",
      "Who",
      "Whose",
      "What"
     ],
     "answer": 3,
     "explanation": "'나를 행복하게 한 것'이라 What이에요. what이 made의 주어 역할을 해요."
    },
    {
     "id": "m3-g02-mc13",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "He gave me ___ I wanted.",
     "options": [
      "what",
      "that",
      "which",
      "who"
     ],
     "answer": 0,
     "explanation": "gave의 직접목적어 '내가 원한 것'이라 what이에요."
    },
    {
     "id": "m3-g02-mc14",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "I believe ___ you are right.",
     "options": [
      "what",
      "that",
      "which",
      "who"
     ],
     "answer": 1,
     "explanation": "뒤 문장(you are right)에 빠진 것이 없으니 that이에요."
    },
    {
     "id": "m3-g02-mc15",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "Did you hear ___ the teacher said?",
     "options": [
      "that",
      "which",
      "what",
      "whom"
     ],
     "answer": 2,
     "explanation": "said의 목적어가 빠져 있고 '선생님이 말씀하신 것'이라 what이에요."
    },
    {
     "id": "m3-g02-mc16",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "These are the cookies ___ my sister baked.",
     "options": [
      "what",
      "who",
      "whose",
      "that"
     ],
     "answer": 3,
     "explanation": "선행사 the cookies가 있으니 that이에요."
    },
    {
     "id": "m3-g02-mc17",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "___ you need is more sleep.",
     "options": [
      "What",
      "That",
      "Which",
      "Who"
     ],
     "answer": 0,
     "explanation": "'네가 필요한 것'이 주어라 What이에요."
    },
    {
     "id": "m3-g02-mc18",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "She showed me ___ was in the box.",
     "options": [
      "that",
      "what",
      "which",
      "who"
     ],
     "answer": 1,
     "explanation": "선행사가 없고 '상자 안에 있던 것'이라 what이에요."
    },
    {
     "id": "m3-g02-mc19",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "Everything ___ he said was true.",
     "options": [
      "what",
      "whose",
      "that",
      "who"
     ],
     "answer": 2,
     "explanation": "선행사 Everything이 있으니 that이에요."
    },
    {
     "id": "m3-g02-mc20",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "This is not ___ I ordered.",
     "options": [
      "that",
      "which",
      "who",
      "what"
     ],
     "answer": 3,
     "explanation": "'내가 주문한 것'이라 보어 자리에 what이에요."
    },
    {
     "id": "m3-g02-mc21",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "I'm sorry for ___ I said yesterday.",
     "options": [
      "what",
      "that",
      "which",
      "who"
     ],
     "answer": 0,
     "explanation": "전치사 for 뒤의 '내가 어제 말한 것'이라 what이에요."
    },
    {
     "id": "m3-g02-mc22",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "What they want ___ a bigger house.",
     "options": [
      "are",
      "is",
      "were",
      "be"
     ],
     "answer": 1,
     "explanation": "what이 이끄는 주어는 단수로 받아서 is예요."
    },
    {
     "id": "m3-g02-mc23",
     "type": "mc",
     "instruction": "다음 중 어법상 틀린 문장을 고르세요.",
     "text": "",
     "options": [
      "What he found was an old map.",
      "I can't remember what I wrote.",
      "He told me the story what he heard.",
      "Write down what you heard."
     ],
     "answer": 2,
     "explanation": "선행사 the story가 있으니 what이 아니라 that(which)이에요."
    },
    {
     "id": "m3-g02-mc24",
     "type": "mc",
     "instruction": "다음 중 어법상 틀린 문장을 고르세요.",
     "text": "",
     "options": [
      "What she drew was a cat.",
      "This is what we planned.",
      "He ate what was on the plate.",
      "I heard what she won the prize."
     ],
     "answer": 3,
     "explanation": "뒤 문장(she won the prize)에 빠진 것이 없으니 what이 아니라 that이에요."
    },
    {
     "id": "m3-g02-mc25",
     "type": "mc",
     "instruction": "'내가 필요한 것은 너의 도움이다.'를 바르게 영작한 것을 고르세요.",
     "text": "",
     "options": [
      "What I need is your help.",
      "What I need are your help.",
      "That I need is your help.",
      "Which I need is your help."
     ],
     "answer": 0,
     "explanation": "'내가 필요한 것'은 What I need이고 단수로 받아 is예요."
    },
    {
     "id": "m3-g02-mc26",
     "type": "mc",
     "instruction": "'네가 가진 것을 나에게 보여 줘.'를 바르게 영작한 것을 고르세요.",
     "text": "",
     "options": [
      "Show me that you have.",
      "Show me what you have.",
      "Show me which you have.",
      "Show me what do you have."
     ],
     "answer": 1,
     "explanation": "'네가 가진 것'은 what + 주어 + 동사예요."
    },
    {
     "id": "m3-g02-mc27",
     "type": "mc",
     "instruction": "관계대명사 what과 바꿔 쓸 수 있는 말을 고르세요.",
     "text": "",
     "options": [
      "the person who",
      "the reason why",
      "the thing which",
      "the place where"
     ],
     "answer": 2,
     "explanation": "what = the thing(s) which(that)예요."
    },
    {
     "id": "m3-g02-mc28",
     "type": "mc",
     "instruction": "what이 '~하는 것'이라는 뜻(관계대명사)으로 쓰인 문장을 고르세요.",
     "text": "",
     "options": [
      "What is your name?",
      "What time is it now?",
      "What do you want for lunch?",
      "What you said made me sad."
     ],
     "answer": 3,
     "explanation": "What you said made me sad.의 What은 '네가 말한 것'이라 관계대명사예요. 나머지는 '무엇'이라는 의문사예요."
    },
    {
     "id": "m3-g02-mc29",
     "type": "mc",
     "instruction": "선행사 없이 관계대명사 what을 쓴 문장을 고르세요.",
     "text": "",
     "options": [
      "She bought what she wanted.",
      "She bought the dress which she wanted.",
      "She bought the dress that she wanted.",
      "She bought the dress she wanted."
     ],
     "answer": 0,
     "explanation": "선행사 없이 what만으로 '그녀가 원한 것'을 나타내요. 나머지는 선행사 the dress가 있어요."
    },
    {
     "id": "m3-g02-mc30",
     "type": "mc",
     "instruction": "다음 문장과 뜻이 같은 것을 고르세요.\nWhat I lost was my wallet.",
     "text": "",
     "options": [
      "The thing what I lost was my wallet.",
      "The thing that I lost was my wallet.",
      "What I lost were my wallet.",
      "That I lost was my wallet."
     ],
     "answer": 1,
     "explanation": "What I lost = The thing that I lost예요."
    },
    {
     "id": "m3-g02-sa01",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "___ I want for my birthday is a camera. (~하는 것)",
     "answers": [
      "What"
     ],
     "explanation": "'내가 원하는 것'은 What이에요."
    },
    {
     "id": "m3-g02-sa02",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "I don't remember ___ she said. (~하는 것)",
     "answers": [
      "what"
     ],
     "explanation": "'그녀가 말한 것'은 what이에요."
    },
    {
     "id": "m3-g02-sa03",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "This is ___ I made for you. (~하는 것)",
     "answers": [
      "what"
     ],
     "explanation": "'내가 만든 것'은 what이에요."
    },
    {
     "id": "m3-g02-sa04",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "What he needs ___ some water. (be를 알맞은 형태로, 현재)",
     "answers": [
      "is"
     ],
     "explanation": "what이 이끄는 주어는 단수라 is예요."
    },
    {
     "id": "m3-g02-sa05",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "The present ___ I got from Grandma was a scarf. (관계대명사, what 말고)",
     "answers": [
      "that",
      "which"
     ],
     "explanation": "선행사 The present가 있으니 that(which)이에요."
    },
    {
     "id": "m3-g02-sa06",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "I think ___ she is very kind. (~라는 것)",
     "answers": [
      "that"
     ],
     "explanation": "뒤 문장에 빠진 것이 없으니 접속사 that이에요."
    },
    {
     "id": "m3-g02-sa07",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "Thank you for ___ you have done for us. (~하는 것)",
     "answers": [
      "what"
     ],
     "explanation": "'네가 우리에게 해 준 것'은 what이에요."
    },
    {
     "id": "m3-g02-sa08",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "Tell me ___ happened yesterday. (~하는 것)",
     "answers": [
      "what"
     ],
     "explanation": "'어제 일어난 일'은 what이에요. what이 주어 역할을 해요."
    },
    {
     "id": "m3-g02-sa09",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "What you said ___ me angry yesterday. (make를 알맞은 형태로)",
     "answers": [
      "made"
     ],
     "explanation": "어제 일이라 과거형 made예요."
    },
    {
     "id": "m3-g02-sa10",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "I'll do ___ I can. (~하는 것)",
     "answers": [
      "what"
     ],
     "explanation": "'내가 할 수 있는 것'은 what이에요."
    },
    {
     "id": "m3-g02-wr01",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "내가 원하는 것은 새 노트북이다.",
     "hint": "what, want, a new laptop",
     "modelAnswers": [
      "What I want is a new laptop."
     ],
     "explanation": "'내가 원하는 것'은 What I want이고 단수로 받아 is예요."
    },
    {
     "id": "m3-g02-wr02",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "우리가 그 섬에서 본 것은 정말 아름다웠다.",
     "hint": "what, see, on the island, beautiful",
     "modelAnswers": [
      "What we saw on the island was really beautiful.",
      "What we saw on the island was very beautiful."
     ],
     "explanation": "'우리가 본 것'은 What we saw예요."
    },
    {
     "id": "m3-g02-wr03",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "내가 들은 것을 너에게 말해 줄게.",
     "hint": "tell, what, hear",
     "modelAnswers": [
      "I will tell you what I heard.",
      "I'll tell you what I heard."
     ],
     "explanation": "'내가 들은 것'은 what I heard예요."
    },
    {
     "id": "m3-g02-wr04",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "이것이 내가 생일 선물로 받은 것이다.",
     "hint": "this, what, get, for my birthday",
     "modelAnswers": [
      "This is what I got for my birthday.",
      "This is what I received for my birthday.",
      "This is what I got as a birthday present.",
      "This is what I received as a birthday present."
     ],
     "explanation": "'내가 받은 것'은 what I got이에요."
    },
    {
     "id": "m3-g02-wr05",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "네가 손에 가진 것을 나에게 보여 줘.",
     "hint": "show, what, have, in your hand",
     "modelAnswers": [
      "Show me what you have in your hand.",
      "Please show me what you have in your hand."
     ],
     "explanation": "'네가 가진 것'은 what you have예요."
    },
    {
     "id": "m3-g02-wr06",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "나를 놀라게 한 것은 그의 목소리였다.",
     "hint": "what, surprise, his voice",
     "modelAnswers": [
      "What surprised me was his voice."
     ],
     "explanation": "what이 surprised의 주어 역할을 해요."
    },
    {
     "id": "m3-g02-wr07",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "나는 내가 한 것이 자랑스럽다.",
     "hint": "proud of, what, do",
     "modelAnswers": [
      "I'm proud of what I did.",
      "I am proud of what I did.",
      "I'm proud of what I have done.",
      "I am proud of what I have done."
     ],
     "explanation": "전치사 of 뒤에 what + 주어 + 동사예요."
    },
    {
     "id": "m3-g02-wr08",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "네가 필요한 것은 휴식이다.",
     "hint": "what, need, rest",
     "modelAnswers": [
      "What you need is rest.",
      "What you need is a rest.",
      "What you need is some rest."
     ],
     "explanation": "'네가 필요한 것'은 What you need예요."
    },
    {
     "id": "m3-g02-wr09",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "그녀는 내가 그녀에게 준 것을 좋아했다.",
     "hint": "like, what, give her",
     "modelAnswers": [
      "She liked what I gave her.",
      "She liked what I had given her."
     ],
     "explanation": "'내가 그녀에게 준 것'은 what I gave her예요."
    },
    {
     "id": "m3-g02-wr10",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "오늘 할 수 있는 일을 내일로 미루지 마라.",
     "hint": "put off, what, can do today, until tomorrow",
     "modelAnswers": [
      "Don't put off until tomorrow what you can do today.",
      "Do not put off until tomorrow what you can do today.",
      "Don't put off what you can do today until tomorrow.",
      "Do not put off what you can do today until tomorrow."
     ],
     "explanation": "'오늘 할 수 있는 것'은 what you can do today예요."
    }
   ]
  },
  "m3-g03": {
   "id": "m3-g03",
   "grade": "중3",
   "order": 3,
   "title": "관계부사",
   "topics": [
    "시간 when, 장소 where, 이유 why, 방법 how",
    "관계부사 = 전치사 + which",
    "관계부사와 관계대명사 구별",
    "the way와 how는 함께 쓰지 않기"
   ],
   "concept": {
    "summary": "관계부사(when, where, why, how)는 앞의 명사(시간·장소·이유·방법)를 뒤에서 꾸며 주는 문장을 이어 줘요. 뒤 문장에는 빠진 말이 없어요.",
    "points": [
     "시간(the day, the time, the year …) + when → I remember the day when we first met.",
     "장소(the place, the house, the city …) + where → This is the house where I was born.",
     "이유(the reason) + why → Tell me the reason why you were late.",
     "방법: the way 또는 how 중 하나만 써요 → This is how I solved it. / This is the way I solved it. (the way how ✗)",
     "관계부사 = 전치사 + which → the house where I live = the house in which I live",
     "관계부사 뒤 문장은 빠진 것이 없어요. 뒤 문장에 주어·목적어가 빠져 있으면 관계대명사(which, that)를 써요 → the house which I bought (bought의 목적어가 빠짐)"
    ],
    "examples": [
     {
      "en": "I remember the day when we first met.",
      "ko": "나는 우리가 처음 만난 날을 기억한다."
     },
     {
      "en": "This is the park where I play soccer.",
      "ko": "이곳은 내가 축구를 하는 공원이다."
     },
     {
      "en": "I don't know the reason why she left.",
      "ko": "나는 그녀가 떠난 이유를 모른다."
     },
     {
      "en": "Show me how you made this cake.",
      "ko": "네가 이 케이크를 만든 방법을 보여 줘."
     },
     {
      "en": "Seoul is the city in which I grew up.",
      "ko": "서울은 내가 자란 도시다."
     }
    ]
   },
   "questions": [
    {
     "id": "m3-g03-mc01",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "This is the house ___ I was born.",
     "options": [
      "where",
      "when",
      "why",
      "which"
     ],
     "answer": 0,
     "explanation": "장소(the house) 뒤에 빠진 것 없는 문장이 오니 where예요."
    },
    {
     "id": "m3-g03-mc02",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "I remember the day ___ we first met.",
     "options": [
      "where",
      "when",
      "why",
      "how"
     ],
     "answer": 1,
     "explanation": "시간(the day)을 꾸미니 when이에요."
    },
    {
     "id": "m3-g03-mc03",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "Tell me the reason ___ you were late.",
     "options": [
      "when",
      "where",
      "why",
      "which"
     ],
     "answer": 2,
     "explanation": "이유(the reason)를 꾸미니 why예요."
    },
    {
     "id": "m3-g03-mc04",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "This is ___ I solved the problem.",
     "options": [
      "why",
      "when",
      "which",
      "how"
     ],
     "answer": 3,
     "explanation": "'내가 문제를 푼 방법'이라 how예요."
    },
    {
     "id": "m3-g03-mc05",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "This is the restaurant ___ we had dinner last night.",
     "options": [
      "where",
      "which",
      "when",
      "why"
     ],
     "answer": 0,
     "explanation": "장소 뒤에 빠진 것 없는 문장(we had dinner)이 오니 where예요."
    },
    {
     "id": "m3-g03-mc06",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "I want to visit the castle ___ the king built.",
     "options": [
      "where",
      "which",
      "when",
      "why"
     ],
     "answer": 1,
     "explanation": "built의 목적어가 빠져 있으니 관계대명사 which예요."
    },
    {
     "id": "m3-g03-mc07",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "Summer is the season ___ many people go to the beach.",
     "options": [
      "where",
      "why",
      "when",
      "how"
     ],
     "answer": 2,
     "explanation": "시간(the season)을 꾸미니 when이에요."
    },
    {
     "id": "m3-g03-mc08",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "Do you know the place ___ she lives?",
     "options": [
      "when",
      "which",
      "why",
      "where"
     ],
     "answer": 3,
     "explanation": "장소 뒤에 빠진 것 없는 문장(she lives)이 오니 where예요."
    },
    {
     "id": "m3-g03-mc09",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "I don't know the reason ___ he got angry.",
     "options": [
      "why",
      "how",
      "where",
      "who"
     ],
     "answer": 0,
     "explanation": "이유(the reason)를 꾸미니 why예요."
    },
    {
     "id": "m3-g03-mc10",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "Can you show me ___ this machine works?",
     "options": [
      "why",
      "how",
      "where",
      "which"
     ],
     "answer": 1,
     "explanation": "'이 기계가 작동하는 방법'이라 how예요."
    },
    {
     "id": "m3-g03-mc11",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "2020 was the year ___ my sister was born.",
     "options": [
      "where",
      "which",
      "when",
      "why"
     ],
     "answer": 2,
     "explanation": "시간(the year) 뒤에 빠진 것 없는 문장이 오니 when이에요."
    },
    {
     "id": "m3-g03-mc12",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "This is the town in ___ I grew up.",
     "options": [
      "where",
      "that",
      "when",
      "which"
     ],
     "answer": 3,
     "explanation": "전치사 in 뒤에는 관계대명사 which만 와요. (in that ✗)"
    },
    {
     "id": "m3-g03-mc13",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "The library is a place ___ you can read many books.",
     "options": [
      "where",
      "which",
      "when",
      "how"
     ],
     "answer": 0,
     "explanation": "장소 뒤에 빠진 것 없는 문장이 오니 where예요."
    },
    {
     "id": "m3-g03-mc14",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "Sunday is the day ___ I can sleep late.",
     "options": [
      "where",
      "when",
      "why",
      "what"
     ],
     "answer": 1,
     "explanation": "시간(the day)을 꾸미니 when이에요."
    },
    {
     "id": "m3-g03-mc15",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "That's the reason ___ I called you.",
     "options": [
      "where",
      "when",
      "why",
      "what"
     ],
     "answer": 2,
     "explanation": "이유(the reason)를 꾸미니 why예요."
    },
    {
     "id": "m3-g03-mc16",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "This is ___ he cooks pasta. (그가 파스타를 요리하는 방법)",
     "options": [
      "the way how",
      "where",
      "why",
      "the way"
     ],
     "answer": 3,
     "explanation": "방법은 the way나 how 하나만 써요. the way how는 틀려요."
    },
    {
     "id": "m3-g03-mc17",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "I visited the museum ___ my friend works.",
     "options": [
      "where",
      "which",
      "when",
      "why"
     ],
     "answer": 0,
     "explanation": "장소 뒤에 빠진 것 없는 문장(my friend works)이 오니 where예요."
    },
    {
     "id": "m3-g03-mc18",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "We crossed the bridge ___ connects the two towns.",
     "options": [
      "where",
      "which",
      "when",
      "why"
     ],
     "answer": 1,
     "explanation": "connects의 주어가 빠져 있으니 관계대명사 which예요."
    },
    {
     "id": "m3-g03-mc19",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "Christmas is the day ___ people give presents to each other.",
     "options": [
      "where",
      "why",
      "when",
      "which"
     ],
     "answer": 2,
     "explanation": "시간(the day) 뒤에 빠진 것 없는 문장이 오니 when이에요."
    },
    {
     "id": "m3-g03-mc20",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "I want to know ___ you learned English so well.",
     "options": [
      "what",
      "which",
      "who",
      "how"
     ],
     "answer": 3,
     "explanation": "'네가 영어를 그렇게 잘 배운 방법'이라 how예요."
    },
    {
     "id": "m3-g03-mc21",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "The hotel ___ we stayed was very clean.",
     "options": [
      "where",
      "which",
      "when",
      "how"
     ],
     "answer": 0,
     "explanation": "장소 뒤에 빠진 것 없는 문장(we stayed)이 오니 where예요."
    },
    {
     "id": "m3-g03-mc22",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "Do you remember the time ___ we went camping?",
     "options": [
      "where",
      "when",
      "why",
      "how"
     ],
     "answer": 1,
     "explanation": "시간(the time)을 꾸미니 when이에요."
    },
    {
     "id": "m3-g03-mc23",
     "type": "mc",
     "instruction": "다음 중 어법상 틀린 문장을 고르세요.",
     "text": "",
     "options": [
      "This is the way I made it.",
      "This is how I made it.",
      "This is the way how I made it.",
      "I remember the day when I met her."
     ],
     "answer": 2,
     "explanation": "the way와 how는 함께 쓰지 않아요."
    },
    {
     "id": "m3-g03-mc24",
     "type": "mc",
     "instruction": "다음 중 어법상 틀린 문장을 고르세요.",
     "text": "",
     "options": [
      "This is the house where my grandmother lives.",
      "This is the house which my grandmother built.",
      "I know the reason why he cried.",
      "This is the house where my grandmother built."
     ],
     "answer": 3,
     "explanation": "built의 목적어가 빠져 있으니 where가 아니라 which(that)예요."
    },
    {
     "id": "m3-g03-mc25",
     "type": "mc",
     "instruction": "다음 중 어법상 바른 문장을 고르세요.",
     "text": "",
     "options": [
      "Busan is the city where I was born.",
      "Busan is the city which I was born.",
      "Busan is the city when I was born.",
      "Busan is the city how I was born."
     ],
     "answer": 0,
     "explanation": "장소(the city) 뒤에 빠진 것 없는 문장이 오니 where예요."
    },
    {
     "id": "m3-g03-mc26",
     "type": "mc",
     "instruction": "빈칸에 들어갈 말로 알맞은 것을 고르세요.\nThis is the house where I live. = This is the house ___ I live.",
     "text": "",
     "options": [
      "on which",
      "in which",
      "for which",
      "of which"
     ],
     "answer": 1,
     "explanation": "the house where I live = the house in which I live예요."
    },
    {
     "id": "m3-g03-mc27",
     "type": "mc",
     "instruction": "빈칸에 들어갈 말로 알맞은 것을 고르세요.\nTell me the reason why you left. = Tell me the reason ___ you left.",
     "text": "",
     "options": [
      "in which",
      "on which",
      "for which",
      "at which"
     ],
     "answer": 2,
     "explanation": "이유의 관계부사 why = for which예요."
    },
    {
     "id": "m3-g03-mc28",
     "type": "mc",
     "instruction": "'6월은 우리 학교 축제가 열리는 달이다.'를 바르게 영작한 것을 고르세요.",
     "text": "",
     "options": [
      "June is the month where our school festival is held.",
      "June is the month why our school festival is held.",
      "June is the month how our school festival is held.",
      "June is the month when our school festival is held."
     ],
     "answer": 3,
     "explanation": "시간(the month)을 꾸미니 when이에요."
    },
    {
     "id": "m3-g03-mc29",
     "type": "mc",
     "instruction": "'네가 자전거를 고친 방법을 말해 줘.'를 바르게 영작한 것을 고르세요.",
     "text": "",
     "options": [
      "Tell me how you fixed the bike.",
      "Tell me the way how you fixed the bike.",
      "Tell me why you fixed the bike how.",
      "Tell me what way how you fixed the bike."
     ],
     "answer": 0,
     "explanation": "방법은 how 하나만 써요. the way how는 틀려요."
    },
    {
     "id": "m3-g03-mc30",
     "type": "mc",
     "instruction": "관계부사가 쓰인 문장을 고르세요.",
     "text": "",
     "options": [
      "This is the school which I visited.",
      "This is the school where I studied.",
      "This is the school that has a big gym.",
      "This is the school which is near my house."
     ],
     "answer": 1,
     "explanation": "where는 관계부사예요. 나머지는 뒤에 목적어·주어가 빠진 관계대명사예요."
    },
    {
     "id": "m3-g03-sa01",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "I'll never forget the day ___ I won the prize. (시간)",
     "answers": [
      "when"
     ],
     "explanation": "시간(the day)을 꾸미니 when이에요."
    },
    {
     "id": "m3-g03-sa02",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "This is the café ___ we first met. (장소)",
     "answers": [
      "where"
     ],
     "explanation": "장소(the café) 뒤라 where예요."
    },
    {
     "id": "m3-g03-sa03",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "I don't understand the reason ___ she said no. (이유)",
     "answers": [
      "why"
     ],
     "explanation": "이유(the reason) 뒤라 why예요."
    },
    {
     "id": "m3-g03-sa04",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "Please tell me ___ you solved this puzzle. (방법)",
     "answers": [
      "how"
     ],
     "explanation": "'푼 방법'이라 how예요."
    },
    {
     "id": "m3-g03-sa05",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "This is the park in ___ I often walk my dog. (관계대명사)",
     "answers": [
      "which"
     ],
     "explanation": "전치사 in 뒤에는 which예요."
    },
    {
     "id": "m3-g03-sa06",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "Jeju is the island ___ my grandparents live. (장소)",
     "answers": [
      "where"
     ],
     "explanation": "장소(the island) 뒤라 where예요."
    },
    {
     "id": "m3-g03-sa07",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "Spring is the season ___ flowers bloom. (시간)",
     "answers": [
      "when"
     ],
     "explanation": "시간(the season) 뒤라 when이에요."
    },
    {
     "id": "m3-g03-sa08",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "This is the book ___ I told you about. (관계대명사, 사물)",
     "answers": [
      "which",
      "that"
     ],
     "explanation": "about의 목적어가 빠져 있으니 관계대명사 which(that)예요."
    },
    {
     "id": "m3-g03-sa09",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "That is ___ I lost weight. (방법)",
     "answers": [
      "how"
     ],
     "explanation": "'내가 살을 뺀 방법'이라 how예요."
    },
    {
     "id": "m3-g03-sa10",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "Can you tell me the reason ___ you are crying? (이유)",
     "answers": [
      "why"
     ],
     "explanation": "이유(the reason) 뒤라 why예요."
    },
    {
     "id": "m3-g03-wr01",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "이곳은 내가 매일 아침 버스를 타는 정류장이다.",
     "hint": "this, the bus stop, where, take the bus, every morning",
     "modelAnswers": [
      "This is the bus stop where I take the bus every morning.",
      "This is the bus stop where I get on the bus every morning.",
      "This is the bus stop at which I take the bus every morning."
     ],
     "explanation": "장소 뒤에 where + 주어 + 동사예요."
    },
    {
     "id": "m3-g03-wr02",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "그녀는 아기가 태어난 순간을 기억한다.",
     "hint": "remember, the moment, when, be born",
     "modelAnswers": [
      "She remembers the moment when her baby was born.",
      "She remembers the moment her baby was born."
     ],
     "explanation": "시간 뒤에 when + 주어 + 동사예요."
    },
    {
     "id": "m3-g03-wr03",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "나는 그가 이사 간 이유를 알고 싶다.",
     "hint": "want to know, the reason, why, move",
     "modelAnswers": [
      "I want to know the reason why he moved.",
      "I want to know why he moved.",
      "I want to know the reason he moved."
     ],
     "explanation": "이유 뒤에 why + 주어 + 동사예요."
    },
    {
     "id": "m3-g03-wr04",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "이것이 내가 영어 단어를 외우는 방법이다.",
     "hint": "how, memorize, English words",
     "modelAnswers": [
      "This is how I memorize English words.",
      "This is the way I memorize English words.",
      "This is how I remember English words.",
      "This is the way I remember English words."
     ],
     "explanation": "방법은 how 하나만 쓰거나 the way만 써요."
    },
    {
     "id": "m3-g03-wr05",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "토요일 밤은 우리 가족이 함께 영화를 보는 시간이다.",
     "hint": "Saturday night, the time, when, watch movies together",
     "modelAnswers": [
      "Saturday night is the time when my family watches movies together.",
      "Saturday night is the time my family watches movies together.",
      "Saturday night is when my family watches movies together."
     ],
     "explanation": "시간 뒤에 when + 주어 + 동사예요."
    },
    {
     "id": "m3-g03-wr06",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "이곳은 내가 매일 공부하는 도서관이다.",
     "hint": "the library, where, study, every day",
     "modelAnswers": [
      "This is the library where I study every day.",
      "This is the library in which I study every day."
     ],
     "explanation": "장소 뒤에 where + 주어 + 동사예요."
    },
    {
     "id": "m3-g03-wr07",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "그녀는 자신이 그 시험에 떨어진 이유를 알게 되었다.",
     "hint": "find out, the reason, why, fail the test",
     "modelAnswers": [
      "She found out the reason why she failed the test.",
      "She found out why she failed the test.",
      "She found out the reason she failed the test."
     ],
     "explanation": "이유 뒤에 why + 주어 + 동사예요."
    },
    {
     "id": "m3-g03-wr08",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "나는 그가 어떻게 그렇게 빨리 달리는지 궁금하다.",
     "hint": "wonder, how, run so fast",
     "modelAnswers": [
      "I wonder how he runs so fast.",
      "I wonder how he can run so fast."
     ],
     "explanation": "'달리는 방법'은 how + 주어 + 동사예요."
    },
    {
     "id": "m3-g03-wr09",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "서울은 내가 자란 도시다.",
     "hint": "Seoul, the city, where, grow up",
     "modelAnswers": [
      "Seoul is the city where I grew up.",
      "Seoul is the city in which I grew up."
     ],
     "explanation": "장소 뒤에 where + 주어 + 동사예요."
    },
    {
     "id": "m3-g03-wr10",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "우리 할머니는 휴대전화가 없던 시절을 기억하신다.",
     "hint": "remember, the days, when, there were no cell phones",
     "modelAnswers": [
      "My grandmother remembers the days when there were no cell phones.",
      "My grandmother remembers the days when there were no mobile phones.",
      "My grandma remembers the days when there were no cell phones.",
      "My grandmother remembers the time when there were no cell phones.",
      "My grandmother remembers the days there were no cell phones."
     ],
     "explanation": "시간 뒤에 when + 주어 + 동사예요."
    }
   ]
  },
  "m3-g04": {
   "id": "m3-g04",
   "grade": "중3",
   "order": 4,
   "title": "관계사 심화",
   "topics": [
    "계속적 용법 (, who / , which / , where / , when)",
    "앞 문장 전체를 받는 , which",
    "전치사 + 관계대명사 (in which, with whom)",
    "생략할 수 있는 관계대명사와 없는 관계대명사"
   ],
   "concept": {
    "summary": "관계사 앞에 쉼표(,)를 쓰면 앞의 말에 대해 덧붙여 설명하는 계속적 용법이 돼요. 관계대명사 앞에 전치사를 둘 수도 있어요.",
    "points": [
     "계속적 용법: 명사 + , who/which → I have an uncle, who lives in Canada. (삼촌이 있는데, 그는 캐나다에 산다)",
     "계속적 용법에는 that을 쓰지 않아요 → I have a cat, which is cute. (, that ✗)",
     ", which는 앞 문장 전체를 받을 수 있어요 → He passed the test, which surprised everyone.",
     "관계부사도 계속적 용법이 있어요 → We visited Gyeongju, where we saw old temples.",
     "전치사 + 관계대명사: 사람은 whom, 사물은 which → the girl with whom I talked / the house in which I live (in that ✗, with who ✗)",
     "전치사를 문장 끝에 두면 관계대명사를 생략할 수 있어요 → the girl (whom) I talked with",
     "계속적 용법의 관계대명사와 전치사 바로 뒤의 관계대명사는 생략할 수 없어요"
    ],
    "examples": [
     {
      "en": "I have a sister, who is a nurse.",
      "ko": "나에게는 누나가 있는데, 그녀는 간호사다."
     },
     {
      "en": "She lent me her umbrella, which was kind of her.",
      "ko": "그녀는 나에게 우산을 빌려주었는데, 그것은 친절한 일이었다."
     },
     {
      "en": "This is the house in which I was born.",
      "ko": "이곳은 내가 태어난 집이다."
     },
     {
      "en": "The boy with whom I play soccer is Jiho.",
      "ko": "나와 함께 축구를 하는 남자아이는 지호다."
     },
     {
      "en": "We went to Jeju, where we rode horses.",
      "ko": "우리는 제주에 갔는데, 거기에서 말을 탔다."
     }
    ]
   },
   "questions": [
    {
     "id": "m3-g04-mc01",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "I have an uncle, ___ lives in Canada.",
     "options": [
      "who",
      "that",
      "which",
      "whom"
     ],
     "answer": 0,
     "explanation": "사람 뒤 계속적 용법의 주격은 who예요. 쉼표 뒤에는 that을 쓰지 않아요."
    },
    {
     "id": "m3-g04-mc02",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "He bought a new car, ___ was very expensive.",
     "options": [
      "that",
      "which",
      "who",
      "what"
     ],
     "answer": 1,
     "explanation": "사물 뒤 계속적 용법은 which예요. 쉼표 뒤에는 that을 쓰지 않아요."
    },
    {
     "id": "m3-g04-mc03",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "She passed the exam, ___ made her parents happy.",
     "options": [
      "that",
      "what",
      "which",
      "who"
     ],
     "answer": 2,
     "explanation": "앞 문장 전체(시험에 합격한 것)를 받는 , which예요."
    },
    {
     "id": "m3-g04-mc04",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "This is the house in ___ he lives.",
     "options": [
      "that",
      "where",
      "who",
      "which"
     ],
     "answer": 3,
     "explanation": "전치사 in 뒤의 사물은 which예요. in that은 쓰지 않아요."
    },
    {
     "id": "m3-g04-mc05",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "The girl with ___ I talked is my classmate.",
     "options": [
      "whom",
      "that",
      "which",
      "whose"
     ],
     "answer": 0,
     "explanation": "전치사 with 뒤의 사람은 whom이에요."
    },
    {
     "id": "m3-g04-mc06",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "I met Tom, ___ told me the news.",
     "options": [
      "that",
      "who",
      "which",
      "whom"
     ],
     "answer": 1,
     "explanation": "told의 주어 역할을 하는 사람이라 who예요."
    },
    {
     "id": "m3-g04-mc07",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "The chair on ___ you are sitting is very old.",
     "options": [
      "that",
      "who",
      "which",
      "what"
     ],
     "answer": 2,
     "explanation": "전치사 on 뒤의 사물은 which예요."
    },
    {
     "id": "m3-g04-mc08",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "My sister, ___ is a nurse, works at night.",
     "options": [
      "that",
      "which",
      "whom",
      "who"
     ],
     "answer": 3,
     "explanation": "사람 뒤 계속적 용법의 주격은 who예요."
    },
    {
     "id": "m3-g04-mc09",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "He said nothing, ___ made me angry.",
     "options": [
      "which",
      "that",
      "what",
      "who"
     ],
     "answer": 0,
     "explanation": "앞 문장 전체(아무 말도 안 한 것)를 받는 , which예요."
    },
    {
     "id": "m3-g04-mc10",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "This is the friend about ___ I told you.",
     "options": [
      "that",
      "whom",
      "which",
      "whose"
     ],
     "answer": 1,
     "explanation": "전치사 about 뒤의 사람은 whom이에요."
    },
    {
     "id": "m3-g04-mc11",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "I read the book, ___ was written by my favorite writer.",
     "options": [
      "that",
      "who",
      "which",
      "what"
     ],
     "answer": 2,
     "explanation": "사물 뒤 계속적 용법은 which예요."
    },
    {
     "id": "m3-g04-mc12",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "The topic in ___ I am interested is history.",
     "options": [
      "that",
      "what",
      "who",
      "which"
     ],
     "answer": 3,
     "explanation": "전치사 in 뒤의 사물은 which예요."
    },
    {
     "id": "m3-g04-mc13",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "We visited Gyeongju, ___ is famous for its old temples.",
     "options": [
      "which",
      "where",
      "that",
      "what"
     ],
     "answer": 0,
     "explanation": "is의 주어가 빠져 있으니 관계대명사 which예요."
    },
    {
     "id": "m3-g04-mc14",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "My family stayed in Gangneung, ___ we watched the sunrise.",
     "options": [
      "which",
      "where",
      "that",
      "what"
     ],
     "answer": 1,
     "explanation": "뒤 문장에 빠진 것이 없고 장소라 관계부사 , where예요."
    },
    {
     "id": "m3-g04-mc15",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "Mr. Kim, ___ I respect very much, is my English teacher.",
     "options": [
      "that",
      "which",
      "whom",
      "whose"
     ],
     "answer": 2,
     "explanation": "respect의 목적어인 사람이라 whom이에요. 쉼표 뒤에는 that을 쓰지 않아요."
    },
    {
     "id": "m3-g04-mc16",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "The pen with ___ I wrote the letter was my dad's.",
     "options": [
      "that",
      "whom",
      "what",
      "which"
     ],
     "answer": 3,
     "explanation": "전치사 with 뒤의 사물은 which예요."
    },
    {
     "id": "m3-g04-mc17",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "I have two sons, ___ became doctors.",
     "options": [
      "who",
      "that",
      "which",
      "whose"
     ],
     "answer": 0,
     "explanation": "사람 뒤 계속적 용법의 주격은 who예요."
    },
    {
     "id": "m3-g04-mc18",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "He told me a joke, ___ I didn't understand.",
     "options": [
      "that",
      "which",
      "what",
      "who"
     ],
     "answer": 1,
     "explanation": "understand의 목적어인 사물이라 , which예요."
    },
    {
     "id": "m3-g04-mc19",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "The city in ___ I was born is very small.",
     "options": [
      "that",
      "where",
      "which",
      "who"
     ],
     "answer": 2,
     "explanation": "전치사 in 뒤의 사물은 which예요."
    },
    {
     "id": "m3-g04-mc20",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "She lent me her umbrella, ___ was very kind of her.",
     "options": [
      "that",
      "what",
      "who",
      "which"
     ],
     "answer": 3,
     "explanation": "앞 문장 전체(우산을 빌려준 것)를 받는 , which예요."
    },
    {
     "id": "m3-g04-mc21",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "The man to ___ I sent the email didn't answer.",
     "options": [
      "whom",
      "that",
      "which",
      "whose"
     ],
     "answer": 0,
     "explanation": "전치사 to 뒤의 사람은 whom이에요."
    },
    {
     "id": "m3-g04-mc22",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "We stayed at my aunt's house, ___ we had a great time.",
     "options": [
      "which",
      "where",
      "that",
      "when"
     ],
     "answer": 1,
     "explanation": "뒤 문장에 빠진 것이 없고 장소라 , where예요."
    },
    {
     "id": "m3-g04-mc23",
     "type": "mc",
     "instruction": "다음 중 어법상 틀린 문장을 고르세요.",
     "text": "",
     "options": [
      "I have a cat, which is very cute.",
      "This is the box in which I keep my toys.",
      "I have a cat, that is very cute.",
      "He is the boy with whom I play soccer."
     ],
     "answer": 2,
     "explanation": "쉼표 뒤 계속적 용법에는 that을 쓰지 않아요. , which가 맞아요."
    },
    {
     "id": "m3-g04-mc24",
     "type": "mc",
     "instruction": "다음 중 어법상 틀린 문장을 고르세요.",
     "text": "",
     "options": [
      "This is the hall in which we had the concert.",
      "This is the hall which we had the concert in.",
      "This is the hall where we had the concert.",
      "This is the hall in that we had the concert."
     ],
     "answer": 3,
     "explanation": "전치사 바로 뒤에는 that을 쓰지 않아요. in which가 맞아요."
    },
    {
     "id": "m3-g04-mc25",
     "type": "mc",
     "instruction": "다음 문장의 뜻으로 알맞은 것을 고르세요.\nI have a brother, who is a pilot.",
     "text": "",
     "options": [
      "나에게는 형이 있는데, 그는 비행기 조종사다.",
      "나는 비행기 조종사가 될 형을 찾고 있다.",
      "나는 형에게 비행기를 사 주었다.",
      "나의 형은 비행기 조종사를 좋아한다."
     ],
     "answer": 0,
     "explanation": ", who는 앞의 형에 대해 덧붙여 설명해요. '형이 있는데, 그는 ~'으로 풀어요."
    },
    {
     "id": "m3-g04-mc26",
     "type": "mc",
     "instruction": "다음 문장과 뜻이 같은 것을 고르세요.\nI met a boy, and he helped me.",
     "text": "",
     "options": [
      "I met a boy, that helped me.",
      "I met a boy, who helped me.",
      "I met a boy, which helped me.",
      "I met a boy, whom helped me."
     ],
     "answer": 1,
     "explanation": ", and he = , who예요. 쉼표 뒤에 that은 쓰지 않아요."
    },
    {
     "id": "m3-g04-mc27",
     "type": "mc",
     "instruction": "다음 문장과 뜻이 같은 것을 고르세요.\nThis is the girl whom I talked with.",
     "text": "",
     "options": [
      "This is the girl whom I talked.",
      "This is the girl with that I talked.",
      "This is the girl with whom I talked.",
      "This is the girl with which I talked."
     ],
     "answer": 2,
     "explanation": "전치사를 관계대명사 앞으로 옮기면 with whom이에요."
    },
    {
     "id": "m3-g04-mc28",
     "type": "mc",
     "instruction": "'그는 시험에 떨어졌는데, 그것이 그를 슬프게 했다.'를 바르게 영작한 것을 고르세요.",
     "text": "",
     "options": [
      "He failed the test, that made him sad.",
      "He failed the test, what made him sad.",
      "He failed the test, who made him sad.",
      "He failed the test, which made him sad."
     ],
     "answer": 3,
     "explanation": "앞 문장 전체를 받는 , which예요."
    },
    {
     "id": "m3-g04-mc29",
     "type": "mc",
     "instruction": "'이것이 내가 그 편지를 쓴 펜이다.'를 바르게 영작한 것을 고르세요.",
     "text": "",
     "options": [
      "This is the pen with which I wrote the letter.",
      "This is the pen with that I wrote the letter.",
      "This is the pen which I wrote the letter.",
      "This is the pen with whom I wrote the letter."
     ],
     "answer": 0,
     "explanation": "사물 앞 전치사는 with which예요. 전치사를 빼면 틀려요."
    },
    {
     "id": "m3-g04-mc30",
     "type": "mc",
     "instruction": "관계대명사를 생략할 수 있는 문장을 고르세요.",
     "text": "",
     "options": [
      "Jisu, whom I met yesterday, is kind.",
      "The girl whom I met yesterday is Jisu.",
      "That is the bed on which my cat sleeps.",
      "He passed the test, which surprised me."
     ],
     "answer": 1,
     "explanation": "쉼표 없는 목적격 whom만 생략할 수 있어요. 계속적 용법과 전치사 뒤는 생략하지 않아요."
    },
    {
     "id": "m3-g04-sa01",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "I have a cousin, ___ lives in Jeju. (사람, 계속적 용법)",
     "answers": [
      "who"
     ],
     "explanation": "사람 뒤 계속적 용법의 주격은 who예요."
    },
    {
     "id": "m3-g04-sa02",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "She bought a dress, ___ was too big for her. (사물, 계속적 용법)",
     "answers": [
      "which"
     ],
     "explanation": "사물 뒤 계속적 용법은 which예요."
    },
    {
     "id": "m3-g04-sa03",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "He won the game, ___ surprised everyone. (앞 문장 전체)",
     "answers": [
      "which"
     ],
     "explanation": "앞 문장 전체를 받는 , which예요."
    },
    {
     "id": "m3-g04-sa04",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "The tree under ___ we rested was very tall. (관계대명사)",
     "answers": [
      "which"
     ],
     "explanation": "전치사 under 뒤의 사물은 which예요."
    },
    {
     "id": "m3-g04-sa05",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "The teacher to ___ I spoke was very kind. (관계대명사)",
     "answers": [
      "whom"
     ],
     "explanation": "전치사 to 뒤의 사람은 whom이에요."
    },
    {
     "id": "m3-g04-sa06",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "I visited Paris, ___ I saw the Eiffel Tower. (장소, 계속적 용법)",
     "answers": [
      "where"
     ],
     "explanation": "뒤 문장에 빠진 것이 없고 장소라 , where예요."
    },
    {
     "id": "m3-g04-sa07",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "Mr. Park, ___ I met yesterday, is a doctor. (사람, 목적격, 계속적 용법)",
     "answers": [
      "whom",
      "who"
     ],
     "explanation": "met의 목적어인 사람이라 whom(who)이에요."
    },
    {
     "id": "m3-g04-sa08",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "The bus on ___ I left my bag has gone. (관계대명사)",
     "answers": [
      "which"
     ],
     "explanation": "전치사 on 뒤의 사물은 which예요."
    },
    {
     "id": "m3-g04-sa09",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "I called Jiho, ___ didn't answer. (사람, 계속적 용법)",
     "answers": [
      "who"
     ],
     "explanation": "사람 뒤 계속적 용법의 주격은 who예요."
    },
    {
     "id": "m3-g04-sa10",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "The music to ___ we listened was beautiful. (관계대명사)",
     "answers": [
      "which"
     ],
     "explanation": "전치사 to 뒤의 사물은 which예요."
    },
    {
     "id": "m3-g04-wr01",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "나에게는 삼촌이 한 분 계신데, 그는 요리사다.",
     "hint": "have, an uncle, who, a cook",
     "modelAnswers": [
      "I have an uncle, who is a cook.",
      "I have an uncle, who is a chef."
     ],
     "explanation": "사람 뒤 계속적 용법은 , who예요."
    },
    {
     "id": "m3-g04-wr02",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "그녀는 나에게 책 한 권을 주었는데, 그것은 아주 재미있었다.",
     "hint": "give me a book, which, very interesting",
     "modelAnswers": [
      "She gave me a book, which was very interesting.",
      "She gave me a book, which was really interesting."
     ],
     "explanation": "사물 뒤 계속적 용법은 , which예요."
    },
    {
     "id": "m3-g04-wr03",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "그 버스는 30분 늦게 왔는데, 그것이 나를 짜증 나게 했다.",
     "hint": "the bus, thirty minutes late, which, annoy",
     "modelAnswers": [
      "The bus came thirty minutes late, which annoyed me.",
      "The bus came 30 minutes late, which annoyed me."
     ],
     "explanation": "앞 문장 전체를 받는 , which예요."
    },
    {
     "id": "m3-g04-wr04",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "우리가 휴가를 보낸 그 마을은 조용했다.",
     "hint": "the village, in which, spend our vacation, quiet",
     "modelAnswers": [
      "The village in which we spent our vacation was quiet.",
      "The village where we spent our vacation was quiet.",
      "The village which we spent our vacation in was quiet.",
      "The village that we spent our vacation in was quiet.",
      "The village we spent our vacation in was quiet."
     ],
     "explanation": "전치사 + 관계대명사 in which예요."
    },
    {
     "id": "m3-g04-wr05",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "내가 함께 축구를 한 그 소년들은 우리 학교 학생들이다.",
     "hint": "the boys, with whom, play soccer, students at my school",
     "modelAnswers": [
      "The boys with whom I played soccer are students at my school.",
      "The boys whom I played soccer with are students at my school.",
      "The boys who I played soccer with are students at my school.",
      "The boys that I played soccer with are students at my school.",
      "The boys I played soccer with are students at my school."
     ],
     "explanation": "사람 앞 전치사는 with whom이에요."
    },
    {
     "id": "m3-g04-wr06",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "우리는 경주를 방문했는데, 거기에서 오래된 절을 많이 보았다.",
     "hint": "visit Gyeongju, where, see, many old temples",
     "modelAnswers": [
      "We visited Gyeongju, where we saw many old temples."
     ],
     "explanation": "장소 뒤 계속적 용법은 , where예요."
    },
    {
     "id": "m3-g04-wr07",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "우리는 한 여행 가이드를 만났는데, 그녀는 우리에게 그 도시를 안내해 주었다.",
     "hint": "meet a tour guide, who, show us around the city",
     "modelAnswers": [
      "We met a tour guide, who showed us around the city."
     ],
     "explanation": "사람 뒤 계속적 용법은 , who예요."
    },
    {
     "id": "m3-g04-wr08",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "그는 내 숙제를 도와주었는데, 그것은 큰 도움이 되었다.",
     "hint": "help me with my homework, which, a great help",
     "modelAnswers": [
      "He helped me with my homework, which was a great help.",
      "He helped me with my homework, which was a big help.",
      "He helped me with my homework, which helped me a lot."
     ],
     "explanation": "앞 문장 전체를 받는 , which예요."
    },
    {
     "id": "m3-g04-wr09",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "이것이 내가 관심 있는 주제다.",
     "hint": "the topic, in which, interested",
     "modelAnswers": [
      "This is the topic in which I am interested.",
      "This is the topic in which I'm interested.",
      "This is the topic which I am interested in.",
      "This is the topic that I am interested in.",
      "This is the topic I am interested in."
     ],
     "explanation": "be interested in의 in을 앞으로 옮겨 in which예요."
    },
    {
     "id": "m3-g04-wr10",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "우리 반 모두가 좋아하는 Brown 선생님은 캐나다 출신이다.",
     "hint": "Mr. Brown, whom, everyone in our class, like, from Canada",
     "modelAnswers": [
      "Mr. Brown, whom everyone in our class likes, is from Canada.",
      "Mr. Brown, who everyone in our class likes, is from Canada.",
      "Mr. Brown, whom everybody in our class likes, is from Canada."
     ],
     "explanation": "사람 뒤 계속적 용법의 목적격은 , whom이에요."
    }
   ]
  },
  "m3-g05": {
   "id": "m3-g05",
   "grade": "중3",
   "order": 5,
   "title": "분사구문",
   "topics": [
    "분사구문 만드는 법 (접속사·같은 주어 빼고 -ing)",
    "분사구문의 뜻 (때, 이유, 동시동작, 조건)",
    "부정 분사구문 (Not + -ing)",
    "수동의 분사구문 ((Being) + 과거분사)"
   ],
   "concept": {
    "summary": "분사구문은 '접속사 + 주어 + 동사'를 분사(-ing)로 짧게 줄인 말이에요. 때, 이유, 동시동작(~하면서), 조건의 뜻으로 써요.",
    "points": [
     "만드는 법: ① 접속사를 지우고 ② 뒤 문장과 같은 주어를 지우고 ③ 동사를 -ing로 → When I walked home, I met Tom. → Walking home, I met Tom.",
     "be동사는 Being이 되고, Being은 자주 생략해요 → Because I was sick → Being sick",
     "뜻: 때(~할 때), 이유(~해서), 동시동작(~하면서), 조건(~하면) → 앞뒤 뜻을 보고 풀어요",
     "부정은 분사 앞에 Not → Not knowing the answer, I kept quiet. (Don't knowing ✗)",
     "주어가 '~되는' 쪽이면 과거분사로 시작해요 → (Being) Written in English, the book was hard.",
     "분사구문의 주어는 뒤 문장의 주어와 같아요 → Seen from the sky, the island looks like a heart. (섬이 '보이는' 것)"
    ],
    "examples": [
     {
      "en": "Walking home, I met an old friend.",
      "ko": "집에 걸어가다가 나는 옛 친구를 만났다."
     },
     {
      "en": "Feeling tired, she went to bed early.",
      "ko": "피곤해서 그녀는 일찍 잤다."
     },
     {
      "en": "Listening to music, he did his homework.",
      "ko": "음악을 들으면서 그는 숙제를 했다."
     },
     {
      "en": "Not knowing what to say, I just smiled.",
      "ko": "무슨 말을 할지 몰라서 나는 그냥 웃었다."
     },
     {
      "en": "Written in easy English, the book is easy to read.",
      "ko": "쉬운 영어로 쓰여 있어서 그 책은 읽기 쉽다."
     }
    ]
   },
   "questions": [
    {
     "id": "m3-g05-mc01",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "___ home, I met an old friend.",
     "options": [
      "Walking",
      "Walked",
      "Walk",
      "To walking"
     ],
     "answer": 0,
     "explanation": "'내가 걸어가다가'라 능동이고 -ing로 시작해요."
    },
    {
     "id": "m3-g05-mc02",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "___ tired, I went to bed early.",
     "options": [
      "Felt",
      "Feeling",
      "Feel",
      "Feels"
     ],
     "answer": 1,
     "explanation": "'내가 피곤함을 느껴서'라 능동이고 -ing로 시작해요."
    },
    {
     "id": "m3-g05-mc03",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "___ in easy English, the book is easy to read.",
     "options": [
      "Writing",
      "Write",
      "Written",
      "Wrote"
     ],
     "answer": 2,
     "explanation": "책이 '쓰인' 것이라 과거분사 Written이에요."
    },
    {
     "id": "m3-g05-mc04",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "___ the answer, I kept quiet.",
     "options": [
      "Knowing not",
      "Don't knowing",
      "Not known",
      "Not knowing"
     ],
     "answer": 3,
     "explanation": "부정 분사구문은 Not + -ing예요."
    },
    {
     "id": "m3-g05-mc05",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "She sat on the sofa, ___ a book.",
     "options": [
      "reading",
      "read",
      "reads",
      "to reading"
     ],
     "answer": 0,
     "explanation": "'책을 읽으면서'라 동시동작의 -ing예요."
    },
    {
     "id": "m3-g05-mc06",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "___ the window, he saw a rainbow.",
     "options": [
      "Opened",
      "Opening",
      "Open",
      "Opens"
     ],
     "answer": 1,
     "explanation": "'그가 창문을 열었을 때'라 능동이고 -ing예요."
    },
    {
     "id": "m3-g05-mc07",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "___ from the mountain, the city looks beautiful.",
     "options": [
      "Seeing",
      "See",
      "Seen",
      "Saw"
     ],
     "answer": 2,
     "explanation": "도시가 '보이는' 것이라 과거분사 Seen이에요."
    },
    {
     "id": "m3-g05-mc08",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "___ sick, he didn't go to school.",
     "options": [
      "Been",
      "Be",
      "Is",
      "Being"
     ],
     "answer": 3,
     "explanation": "Because he was sick에서 was가 Being이 돼요."
    },
    {
     "id": "m3-g05-mc09",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "___ the bus, I called my mom.",
     "options": [
      "Getting off",
      "Got off",
      "Get off",
      "Gets off"
     ],
     "answer": 0,
     "explanation": "'버스에서 내리면서(내린 뒤)'라 능동이고 -ing예요."
    },
    {
     "id": "m3-g05-mc10",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "___ to music, she cleaned her room.",
     "options": [
      "Listened",
      "Listening",
      "Listen",
      "Listens"
     ],
     "answer": 1,
     "explanation": "'음악을 들으면서'라 동시동작의 -ing예요."
    },
    {
     "id": "m3-g05-mc11",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "___ by many people, the singer is very famous.",
     "options": [
      "Loving",
      "Love",
      "Loved",
      "Loves"
     ],
     "answer": 2,
     "explanation": "가수가 '사랑받는' 것이라 과거분사 Loved예요."
    },
    {
     "id": "m3-g05-mc12",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "He walked into the room, ___ a song.",
     "options": [
      "sang",
      "sung",
      "sings",
      "singing"
     ],
     "answer": 3,
     "explanation": "'노래를 부르면서'라 동시동작의 -ing예요."
    },
    {
     "id": "m3-g05-mc13",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "___ hard, you will pass the test.",
     "options": [
      "Studying",
      "Studied",
      "Study",
      "Studies"
     ],
     "answer": 0,
     "explanation": "'열심히 공부하면'이라 조건의 -ing예요."
    },
    {
     "id": "m3-g05-mc14",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "___ what to say, I just smiled.",
     "options": [
      "Knowing not",
      "Not knowing",
      "Not knew",
      "Don't know"
     ],
     "answer": 1,
     "explanation": "부정 분사구문은 Not + -ing예요."
    },
    {
     "id": "m3-g05-mc15",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "___ the news, she started to cry.",
     "options": [
      "Heard",
      "Hear",
      "Hearing",
      "Hears"
     ],
     "answer": 2,
     "explanation": "'그녀가 소식을 듣고'라 능동이고 -ing예요."
    },
    {
     "id": "m3-g05-mc16",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "___ in 1990, the building is very old.",
     "options": [
      "Building",
      "Build",
      "Builds",
      "Built"
     ],
     "answer": 3,
     "explanation": "건물이 '지어진' 것이라 과거분사 Built예요."
    },
    {
     "id": "m3-g05-mc17",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "___ home, I found the door open.",
     "options": [
      "Arriving",
      "Arrived",
      "Arrive",
      "To arriving"
     ],
     "answer": 0,
     "explanation": "When I arrived home을 줄이면 Arriving home이에요."
    },
    {
     "id": "m3-g05-mc18",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "___ hungry, he ate two sandwiches.",
     "options": [
      "Been",
      "Being",
      "Be",
      "Was"
     ],
     "answer": 1,
     "explanation": "Because he was hungry에서 was가 Being이 돼요."
    },
    {
     "id": "m3-g05-mc19",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "___ right, you will see the post office.",
     "options": [
      "Turned",
      "Turn to",
      "Turning",
      "Turns"
     ],
     "answer": 2,
     "explanation": "If you turn right를 줄이면 Turning right예요."
    },
    {
     "id": "m3-g05-mc20",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "Smiling brightly, she ___ hello.",
     "options": [
      "saying",
      "to say",
      "said to",
      "said"
     ],
     "answer": 3,
     "explanation": "분사구문 뒤에는 주어 + 동사(said)가 와요."
    },
    {
     "id": "m3-g05-mc21",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "___ in a hurry, the letter had many mistakes.",
     "options": [
      "Written",
      "Writing",
      "Write",
      "Wrote"
     ],
     "answer": 0,
     "explanation": "편지가 '쓰인' 것이라 과거분사 Written이에요."
    },
    {
     "id": "m3-g05-mc22",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "___ dinner, we talked about the trip.",
     "options": [
      "Had",
      "Having",
      "Have",
      "Has"
     ],
     "answer": 1,
     "explanation": "'저녁을 먹으면서'라 동시동작의 -ing예요."
    },
    {
     "id": "m3-g05-mc23",
     "type": "mc",
     "instruction": "다음 문장과 뜻이 같은 것을 고르세요.\nWhen I opened the box, I found a letter.",
     "text": "",
     "options": [
      "Opened the box, I found a letter.",
      "I opening the box, I found a letter.",
      "Opening the box, I found a letter.",
      "Open the box, I found a letter."
     ],
     "answer": 2,
     "explanation": "접속사 When과 같은 주어 I를 지우고 opened를 Opening으로 바꿔요."
    },
    {
     "id": "m3-g05-mc24",
     "type": "mc",
     "instruction": "다음 문장과 뜻이 같은 것을 고르세요.\nBecause I didn't have money, I couldn't buy it.",
     "text": "",
     "options": [
      "Having not money, I couldn't buy it.",
      "Didn't having money, I couldn't buy it.",
      "Not had money, I couldn't buy it.",
      "Not having money, I couldn't buy it."
     ],
     "answer": 3,
     "explanation": "부정 분사구문은 Not을 분사 앞에 써요."
    },
    {
     "id": "m3-g05-mc25",
     "type": "mc",
     "instruction": "다음 중 어법상 틀린 문장을 고르세요.",
     "text": "",
     "options": [
      "Felt sick, I stayed home.",
      "Watching TV, he fell asleep.",
      "Written in French, the book was hard to read.",
      "Smiling, she waved her hand."
     ],
     "answer": 0,
     "explanation": "능동이라 Feeling sick이 맞아요."
    },
    {
     "id": "m3-g05-mc26",
     "type": "mc",
     "instruction": "다음 중 어법상 틀린 문장을 고르세요.",
     "text": "",
     "options": [
      "Walking along the beach, I found a shell.",
      "Seeing from the sky, the island looks like a heart.",
      "Not feeling well, she left early.",
      "Born in Busan, he loves the sea."
     ],
     "answer": 1,
     "explanation": "섬이 '보이는' 것이라 Seen from the sky가 맞아요."
    },
    {
     "id": "m3-g05-mc27",
     "type": "mc",
     "instruction": "다음 문장의 뜻으로 알맞은 것을 고르세요.\nListening to music, he did his homework.",
     "text": "",
     "options": [
      "그는 음악을 들은 후에 숙제를 하지 않았다.",
      "그는 숙제를 하기 위해 음악을 들었다.",
      "그는 음악을 들으면서 숙제를 했다.",
      "그는 음악을 듣고 싶어서 숙제를 했다."
     ],
     "answer": 2,
     "explanation": "-ing 분사구문이 동시동작(~하면서)을 나타내요."
    },
    {
     "id": "m3-g05-mc28",
     "type": "mc",
     "instruction": "다음 문장의 뜻으로 알맞은 것을 고르세요.\nBeing tired, I went to bed early.",
     "text": "",
     "options": [
      "나는 피곤했지만 늦게 잤다.",
      "나는 일찍 자서 피곤하지 않았다.",
      "나는 피곤하면 일찍 잘 것이다.",
      "나는 피곤해서 일찍 잤다."
     ],
     "answer": 3,
     "explanation": "Being tired는 이유(~해서)를 나타내요."
    },
    {
     "id": "m3-g05-mc29",
     "type": "mc",
     "instruction": "'시험 결과를 보고, 그는 크게 웃었다.'를 바르게 영작한 것을 고르세요.",
     "text": "",
     "options": [
      "Seeing the test result, he laughed loudly.",
      "Seen the test result, he laughed loudly.",
      "See the test result, he laughed loudly.",
      "He seeing the test result, laughed loudly."
     ],
     "answer": 0,
     "explanation": "'그가 결과를 보고'라 능동이고 Seeing으로 시작해요."
    },
    {
     "id": "m3-g05-mc30",
     "type": "mc",
     "instruction": "'눈으로 덮여 있어서, 그 길은 매우 미끄러웠다.'를 바르게 영작한 것을 고르세요.",
     "text": "",
     "options": [
      "Covering with snow, the road was very slippery.",
      "Covered with snow, the road was very slippery.",
      "Covers with snow, the road was very slippery.",
      "Cover with snow, the road was very slippery."
     ],
     "answer": 1,
     "explanation": "길이 '덮인' 것이라 과거분사 Covered로 시작해요."
    },
    {
     "id": "m3-g05-sa01",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "___ down the street, I met my teacher. (walk)",
     "answers": [
      "Walking"
     ],
     "explanation": "'길을 걸어가다가'라 능동이고 Walking이에요."
    },
    {
     "id": "m3-g05-sa02",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "___ by the noise, the dog started barking. (surprise)",
     "answers": [
      "Surprised"
     ],
     "explanation": "개가 '놀란' 것이라 과거분사 Surprised예요."
    },
    {
     "id": "m3-g05-sa03",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "___ the answer, he raised his hand. (know)",
     "answers": [
      "Knowing"
     ],
     "explanation": "'답을 알아서'라 능동이고 Knowing이에요."
    },
    {
     "id": "m3-g05-sa04",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "___ what to do, I asked my mom for help. (know, 부정으로)",
     "answers": [
      "Not knowing"
     ],
     "explanation": "부정 분사구문은 Not + -ing예요."
    },
    {
     "id": "m3-g05-sa05",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "The kids ran to the playground, ___ loudly. (shout)",
     "answers": [
      "shouting"
     ],
     "explanation": "'소리치면서'라 shouting이에요."
    },
    {
     "id": "m3-g05-sa06",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "___ in Italy, this car is very fast. (make)",
     "answers": [
      "Made"
     ],
     "explanation": "차가 '만들어진' 것이라 Made예요."
    },
    {
     "id": "m3-g05-sa07",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "___ sick, I stayed in bed all day. (be)",
     "answers": [
      "Being"
     ],
     "explanation": "Because I was sick에서 was가 Being이 돼요."
    },
    {
     "id": "m3-g05-sa08",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "___ the door, I saw a cat. (open)",
     "answers": [
      "Opening"
     ],
     "explanation": "'내가 문을 열었을 때'라 Opening이에요."
    },
    {
     "id": "m3-g05-sa09",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "___ from here, the tower looks small. (see)",
     "answers": [
      "Seen"
     ],
     "explanation": "탑이 '보이는' 것이라 Seen이에요."
    },
    {
     "id": "m3-g05-sa10",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "___ his homework, he went out to play. (finish)",
     "answers": [
      "Finishing",
      "Having finished"
     ],
     "explanation": "'숙제를 끝내고'라 능동이고 Finishing이에요."
    },
    {
     "id": "m3-g05-wr01",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "도서관에서 공부하다가, 나는 잠이 들었다.",
     "hint": "study in the library, fall asleep",
     "modelAnswers": [
      "Studying in the library, I fell asleep.",
      "While studying in the library, I fell asleep."
     ],
     "explanation": "While I was studying ~을 Studying ~으로 줄여요."
    },
    {
     "id": "m3-g05-wr02",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "목이 말라서, 그녀는 물을 두 잔 마셨다.",
     "hint": "be thirsty, drink, two glasses of water",
     "modelAnswers": [
      "Being thirsty, she drank two glasses of water.",
      "Feeling thirsty, she drank two glasses of water."
     ],
     "explanation": "이유를 나타내는 분사구문 Being thirsty예요."
    },
    {
     "id": "m3-g05-wr03",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "그녀의 이름이 기억나지 않아서, 나는 당황했다.",
     "hint": "not remember, her name, embarrassed",
     "modelAnswers": [
      "Not remembering her name, I was embarrassed.",
      "Not remembering her name, I felt embarrassed."
     ],
     "explanation": "부정 분사구문은 Not + -ing예요."
    },
    {
     "id": "m3-g05-wr04",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "그는 휘파람을 불면서 개를 산책시켰다.",
     "hint": "whistle, walk his dog",
     "modelAnswers": [
      "Whistling, he walked his dog.",
      "He walked his dog, whistling.",
      "He walked his dog whistling.",
      "He walked his dog while whistling."
     ],
     "explanation": "동시동작(~하면서)은 -ing 분사구문이에요."
    },
    {
     "id": "m3-g05-wr05",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "유명한 화가가 그려서, 그 그림은 매우 비싸다.",
     "hint": "paint, by a famous artist, the picture, very expensive",
     "modelAnswers": [
      "Painted by a famous artist, the picture is very expensive.",
      "Painted by a famous artist, the painting is very expensive.",
      "Painted by a famous painter, the picture is very expensive.",
      "Painted by a famous painter, the painting is very expensive."
     ],
     "explanation": "그림이 '그려진' 것이라 Painted로 시작해요."
    },
    {
     "id": "m3-g05-wr06",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "역에 도착하자마자, 우리는 기차에 올라탔다.",
     "hint": "arrive at the station, get on the train",
     "modelAnswers": [
      "Arriving at the station, we got on the train."
     ],
     "explanation": "When we arrived at the station을 Arriving ~으로 줄여요."
    },
    {
     "id": "m3-g05-wr07",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "그 소식을 듣고, 그는 매우 기뻐했다.",
     "hint": "hear the news, very happy",
     "modelAnswers": [
      "Hearing the news, he was very happy.",
      "Hearing the news, he became very happy.",
      "Hearing the news, he felt very happy."
     ],
     "explanation": "'그가 소식을 듣고'라 Hearing으로 시작해요."
    },
    {
     "id": "m3-g05-wr08",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "인터넷으로 주문된 그 책은 이틀 만에 도착했다.",
     "hint": "order online, the book, arrive, in two days",
     "modelAnswers": [
      "Ordered online, the book arrived in two days.",
      "Ordered on the Internet, the book arrived in two days.",
      "Ordered on the internet, the book arrived in two days."
     ],
     "explanation": "책이 '주문된' 것이라 Ordered로 시작해요."
    },
    {
     "id": "m3-g05-wr09",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "바빠서, 그녀는 점심을 걸렀다.",
     "hint": "be busy, skip lunch",
     "modelAnswers": [
      "Being busy, she skipped lunch.",
      "Being busy, she didn't eat lunch.",
      "Being busy, she did not eat lunch.",
      "Being busy, she didn't have lunch."
     ],
     "explanation": "Because she was busy를 Being busy로 줄여요."
    },
    {
     "id": "m3-g05-wr10",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "그는 손을 흔들면서 방에서 나갔다.",
     "hint": "leave the room, wave his hand",
     "modelAnswers": [
      "He left the room, waving his hand.",
      "Waving his hand, he left the room.",
      "He left the room waving his hand."
     ],
     "explanation": "동시동작(~하면서)은 -ing 분사구문이에요."
    }
   ]
  },
  "m3-g06": {
   "id": "m3-g06",
   "grade": "중3",
   "order": 6,
   "title": "가정법",
   "topics": [
    "가정법 과거 (If + 과거형, would/could + 동사원형)",
    "가정법의 be동사 were",
    "I wish + 과거형",
    "as if + 과거형",
    "가정법과 조건문(현재형) 구별"
   ],
   "concept": {
    "summary": "가정법 과거는 지금 사실과 반대되거나 일어나기 힘든 일을 상상할 때 써요. 지금 이야기지만 동사는 과거형을 써요.",
    "points": [
     "가정법 과거: If + 주어 + 과거형, 주어 + would/could + 동사원형 → If I had wings, I could fly.",
     "be동사는 주어와 상관없이 were를 써요 → If I were you, I would study harder.",
     "실제 뜻은 반대 → If I had money, I could buy it. = As I don't have money, I can't buy it.",
     "I wish + 과거형(~라면 좋을 텐데) → I wish I had a dog. = I'm sorry I don't have a dog.",
     "as if + 과거형(마치 ~인 것처럼) → He talks as if he knew everything. (사실은 다 알지 못함)",
     "일어날 수 있는 일의 조건은 현재형 → If it rains tomorrow, I will stay home. (가정법 아님)"
    ],
    "examples": [
     {
      "en": "If I were rich, I would travel around the world.",
      "ko": "내가 부자라면 세계 여행을 할 텐데."
     },
     {
      "en": "If I had more time, I could help you.",
      "ko": "시간이 더 있다면 너를 도울 수 있을 텐데."
     },
     {
      "en": "I wish I could speak French.",
      "ko": "내가 프랑스어를 할 수 있으면 좋을 텐데."
     },
     {
      "en": "She acts as if she were a queen.",
      "ko": "그녀는 마치 여왕인 것처럼 행동한다."
     },
     {
      "en": "If it snows tomorrow, we will make a snowman.",
      "ko": "내일 눈이 오면 우리는 눈사람을 만들 것이다."
     }
    ]
   },
   "questions": [
    {
     "id": "m3-g06-mc01",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "If I ___ rich, I would buy a big house.",
     "options": [
      "were",
      "am",
      "be",
      "will be"
     ],
     "answer": 0,
     "explanation": "지금 사실의 반대라 가정법 과거, be동사는 were예요."
    },
    {
     "id": "m3-g06-mc02",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "If I had wings, I ___ fly to you.",
     "options": [
      "can",
      "could",
      "will",
      "am"
     ],
     "answer": 1,
     "explanation": "가정법 과거의 뒷부분은 would/could + 동사원형이에요."
    },
    {
     "id": "m3-g06-mc03",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "I wish I ___ a dog.",
     "options": [
      "have",
      "has",
      "had",
      "having"
     ],
     "answer": 2,
     "explanation": "I wish 뒤에는 과거형을 써요."
    },
    {
     "id": "m3-g06-mc04",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "He talks as if he ___ everything.",
     "options": [
      "know",
      "knowing",
      "to know",
      "knew"
     ],
     "answer": 3,
     "explanation": "as if 뒤에는 과거형을 써서 사실과 반대를 나타내요."
    },
    {
     "id": "m3-g06-mc05",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "If I ___ you, I would study harder.",
     "options": [
      "were",
      "am",
      "be",
      "is"
     ],
     "answer": 0,
     "explanation": "'내가 너라면'은 If I were you예요."
    },
    {
     "id": "m3-g06-mc06",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "If you ___ him nicely, he will help you.",
     "options": [
      "asked",
      "ask",
      "will ask",
      "asking"
     ],
     "answer": 1,
     "explanation": "일어날 수 있는 일의 조건이라 현재형 ask예요. (뒤가 will)"
    },
    {
     "id": "m3-g06-mc07",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "If she ___ here, she would help us.",
     "options": [
      "is",
      "be",
      "were",
      "will be"
     ],
     "answer": 2,
     "explanation": "뒤가 would라 가정법 과거, be동사는 were예요."
    },
    {
     "id": "m3-g06-mc08",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "If I knew his number, I ___ call him.",
     "options": [
      "will",
      "can",
      "am going to",
      "would"
     ],
     "answer": 3,
     "explanation": "앞이 과거형(knew)인 가정법이라 would예요."
    },
    {
     "id": "m3-g06-mc09",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "I wish I ___ speak English well.",
     "options": [
      "could",
      "can",
      "will",
      "am"
     ],
     "answer": 0,
     "explanation": "I wish 뒤에는 과거형이라 can이 could가 돼요."
    },
    {
     "id": "m3-g06-mc10",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "She acts as if she ___ a queen.",
     "options": [
      "be",
      "were",
      "are",
      "being"
     ],
     "answer": 1,
     "explanation": "as if 뒤 be동사는 were예요."
    },
    {
     "id": "m3-g06-mc11",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "If I ___ more time, I could help you.",
     "options": [
      "have",
      "has",
      "had",
      "having"
     ],
     "answer": 2,
     "explanation": "뒤가 could라 가정법 과거, 앞은 과거형 had예요."
    },
    {
     "id": "m3-g06-mc12",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "What ___ you do if you won the lottery?",
     "options": [
      "will",
      "do",
      "did",
      "would"
     ],
     "answer": 3,
     "explanation": "if 뒤가 과거형(won)인 가정법이라 would예요."
    },
    {
     "id": "m3-g06-mc13",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "If he studied harder, he ___ pass the exam.",
     "options": [
      "could",
      "can",
      "will",
      "is"
     ],
     "answer": 0,
     "explanation": "앞이 과거형(studied)인 가정법이라 could예요."
    },
    {
     "id": "m3-g06-mc14",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "The weather is bad today. If the weather ___ nice, we would go on a picnic.",
     "options": [
      "is",
      "were",
      "be",
      "will be"
     ],
     "answer": 1,
     "explanation": "오늘 날씨가 나쁜데 반대를 상상하니 가정법 과거 were예요."
    },
    {
     "id": "m3-g06-mc15",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "If I were a bird, I ___ to you.",
     "options": [
      "will fly",
      "fly",
      "would fly",
      "flew"
     ],
     "answer": 2,
     "explanation": "가정법 과거의 뒷부분은 would + 동사원형이에요."
    },
    {
     "id": "m3-g06-mc16",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "I wish my sister ___ here now.",
     "options": [
      "is",
      "be",
      "will be",
      "were"
     ],
     "answer": 3,
     "explanation": "I wish 뒤 be동사는 were예요."
    },
    {
     "id": "m3-g06-mc17",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "If you ___ a million dollars, what would you buy?",
     "options": [
      "had",
      "have",
      "has",
      "will have"
     ],
     "answer": 0,
     "explanation": "뒤가 would라 가정법 과거, 앞은 과거형 had예요."
    },
    {
     "id": "m3-g06-mc18",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "If I ___ his address, I would send him a card.",
     "options": [
      "know",
      "knew",
      "knows",
      "will know"
     ],
     "answer": 1,
     "explanation": "뒤가 would라 가정법 과거, 앞은 과거형 knew예요."
    },
    {
     "id": "m3-g06-mc19",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "I don't have a smartphone. I wish I ___ one.",
     "options": [
      "have",
      "has",
      "had",
      "having"
     ],
     "answer": 2,
     "explanation": "지금 없는 것을 바라니 I wish + 과거형 had예요."
    },
    {
     "id": "m3-g06-mc20",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "He looks as if he ___ sick.",
     "options": [
      "be",
      "are",
      "being",
      "were"
     ],
     "answer": 3,
     "explanation": "as if 뒤 be동사는 were예요."
    },
    {
     "id": "m3-g06-mc21",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "If I lived near the sea, I ___ swim every day.",
     "options": [
      "would",
      "will",
      "can",
      "am"
     ],
     "answer": 0,
     "explanation": "앞이 과거형(lived)인 가정법이라 would예요."
    },
    {
     "id": "m3-g06-mc22",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "If it ___ sunny tomorrow, I will go hiking.",
     "options": [
      "were",
      "is",
      "will be",
      "be"
     ],
     "answer": 1,
     "explanation": "내일 일어날 수 있는 일의 조건이라 현재형 is예요. (뒤가 will)"
    },
    {
     "id": "m3-g06-mc23",
     "type": "mc",
     "instruction": "다음 중 어법상 틀린 문장을 고르세요.",
     "text": "",
     "options": [
      "If I had time, I would read more.",
      "I wish I could fly.",
      "If I were you, I will help him.",
      "He talks as if he were a teacher."
     ],
     "answer": 2,
     "explanation": "가정법 과거의 뒷부분은 would라서 I would help him이 맞아요."
    },
    {
     "id": "m3-g06-mc24",
     "type": "mc",
     "instruction": "다음 중 어법상 틀린 문장을 고르세요.",
     "text": "",
     "options": [
      "If we had a boat, we could cross the river.",
      "If you mix red and blue, you get purple.",
      "She acts as if she knew me.",
      "I wish I have a brother."
     ],
     "answer": 3,
     "explanation": "I wish 뒤에는 과거형이라 I wish I had a brother.가 맞아요."
    },
    {
     "id": "m3-g06-mc25",
     "type": "mc",
     "instruction": "다음 문장과 뜻이 같은 것을 고르세요.\nAs I don't have money, I can't buy the bike.",
     "text": "",
     "options": [
      "If I had money, I could buy the bike.",
      "If I have money, I could buy the bike.",
      "If I had money, I can buy the bike.",
      "If I didn't have money, I could buy the bike."
     ],
     "answer": 0,
     "explanation": "지금 사실(돈이 없다)의 반대를 가정법 과거로 나타내요."
    },
    {
     "id": "m3-g06-mc26",
     "type": "mc",
     "instruction": "다음 문장과 뜻이 같은 것을 고르세요.\nI'm sorry that I can't sing well.",
     "text": "",
     "options": [
      "I wish I can sing well.",
      "I wish I could sing well.",
      "I wish I couldn't sing well.",
      "I wish I sing well."
     ],
     "answer": 1,
     "explanation": "지금 못 하는 것을 아쉬워하니 I wish I could ~예요."
    },
    {
     "id": "m3-g06-mc27",
     "type": "mc",
     "instruction": "다음 문장의 실제 뜻으로 알맞은 것을 고르세요.\nIf I were taller, I could play basketball better.",
     "text": "",
     "options": [
      "나는 키가 커서 농구를 잘한다.",
      "나는 키가 크면 농구를 그만둘 것이다.",
      "나는 키가 크지 않아서 농구를 더 잘할 수 없다.",
      "나는 키가 컸었지만 농구를 못했다."
     ],
     "answer": 2,
     "explanation": "가정법 과거는 지금 사실과 반대예요. 실제로는 키가 크지 않아요."
    },
    {
     "id": "m3-g06-mc28",
     "type": "mc",
     "instruction": "'내가 너라면, 나는 그에게 사과할 텐데.'를 바르게 영작한 것을 고르세요.",
     "text": "",
     "options": [
      "If I am you, I will apologize to him.",
      "If I were you, I will apologize to him.",
      "If I be you, I would apologize to him.",
      "If I were you, I would apologize to him."
     ],
     "answer": 3,
     "explanation": "If I were you, I would + 동사원형이에요."
    },
    {
     "id": "m3-g06-mc29",
     "type": "mc",
     "instruction": "'내가 하늘을 날 수 있으면 좋을 텐데.'를 바르게 영작한 것을 고르세요.",
     "text": "",
     "options": [
      "I wish I could fly in the sky.",
      "I wish I can fly in the sky.",
      "I wish I will fly in the sky.",
      "I wish I flying in the sky."
     ],
     "answer": 0,
     "explanation": "I wish 뒤에는 과거형이라 could예요."
    },
    {
     "id": "m3-g06-mc30",
     "type": "mc",
     "instruction": "'그는 마치 부자인 것처럼 돈을 쓴다.'를 바르게 영작한 것을 고르세요.",
     "text": "",
     "options": [
      "He spends money as if he be rich.",
      "He spends money as if he were rich.",
      "He spends money as if being he rich.",
      "He spends money if as he were rich."
     ],
     "answer": 1,
     "explanation": "as if + 주어 + were예요."
    },
    {
     "id": "m3-g06-sa01",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "If I ___ taller, I could reach the top shelf. (be)",
     "answers": [
      "were"
     ],
     "explanation": "가정법 과거의 be동사는 were예요."
    },
    {
     "id": "m3-g06-sa02",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "I wish I ___ a little sister. (have)",
     "answers": [
      "had"
     ],
     "explanation": "I wish 뒤에는 과거형 had예요."
    },
    {
     "id": "m3-g06-sa03",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "If I had a car, I ___ drive you home. (will을 알맞은 형태로)",
     "answers": [
      "would"
     ],
     "explanation": "가정법 과거의 뒷부분은 would예요."
    },
    {
     "id": "m3-g06-sa04",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "He talks as if he ___ a famous singer. (be)",
     "answers": [
      "were"
     ],
     "explanation": "as if 뒤 be동사는 were예요."
    },
    {
     "id": "m3-g06-sa05",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "If my mom ___ me, I will go to the party. (let)",
     "answers": [
      "lets"
     ],
     "explanation": "실제로 일어날 수 있는 일의 조건이라 현재형 lets예요."
    },
    {
     "id": "m3-g06-sa06",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "If you ___ harder, you could win. (try)",
     "answers": [
      "tried"
     ],
     "explanation": "뒤가 could라 가정법 과거, 앞은 과거형 tried예요."
    },
    {
     "id": "m3-g06-sa07",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "I wish I ___ play the guitar. (can을 알맞은 형태로)",
     "answers": [
      "could"
     ],
     "explanation": "I wish 뒤에는 과거형이라 could예요."
    },
    {
     "id": "m3-g06-sa08",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "If I ___ his name, I would tell you. (know)",
     "answers": [
      "knew"
     ],
     "explanation": "뒤가 would라 가정법 과거, 앞은 과거형 knew예요."
    },
    {
     "id": "m3-g06-sa09",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "What would you do if you ___ a ghost? (see)",
     "answers": [
      "saw"
     ],
     "explanation": "앞이 would라 if 뒤는 과거형 saw예요."
    },
    {
     "id": "m3-g06-sa10",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "My cat sleeps as if it ___ the king of the house. (be)",
     "answers": [
      "were"
     ],
     "explanation": "as if 뒤 be동사는 were예요."
    },
    {
     "id": "m3-g06-wr01",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "내가 부자라면 세계 여행을 할 텐데.",
     "hint": "if, rich, travel around the world",
     "modelAnswers": [
      "If I were rich, I would travel around the world.",
      "If I were rich, I'd travel around the world.",
      "I would travel around the world if I were rich."
     ],
     "explanation": "가정법 과거는 If + were, would + 동사원형이에요."
    },
    {
     "id": "m3-g06-wr02",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "내가 너라면 그 일을 하지 않을 텐데.",
     "hint": "if, you, do it",
     "modelAnswers": [
      "If I were you, I wouldn't do it.",
      "If I were you, I would not do it.",
      "I wouldn't do it if I were you.",
      "I would not do it if I were you."
     ],
     "explanation": "'내가 너라면'은 If I were you예요."
    },
    {
     "id": "m3-g06-wr03",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "내 방이 더 크면 좋을 텐데.",
     "hint": "wish, my room, bigger",
     "modelAnswers": [
      "I wish my room were bigger.",
      "I wish that my room were bigger."
     ],
     "explanation": "I wish 뒤 be동사는 were예요."
    },
    {
     "id": "m3-g06-wr04",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "내가 그 콘서트에 갈 수 있으면 좋을 텐데.",
     "hint": "wish, could, go to the concert",
     "modelAnswers": [
      "I wish I could go to the concert.",
      "I wish that I could go to the concert."
     ],
     "explanation": "I wish 뒤에는 could + 동사원형이에요."
    },
    {
     "id": "m3-g06-wr05",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "그 소년은 마치 어른인 것처럼 행동한다.",
     "hint": "act, as if, an adult",
     "modelAnswers": [
      "The boy acts as if he were an adult.",
      "The boy behaves as if he were an adult.",
      "The boy acts as if he were a grown-up."
     ],
     "explanation": "as if 뒤 be동사는 were예요."
    },
    {
     "id": "m3-g06-wr06",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "내가 자전거가 있다면, 그것을 타고 학교에 갈 텐데.",
     "hint": "if, have a bike, would, ride, to school",
     "modelAnswers": [
      "If I had a bike, I would ride it to school.",
      "If I had a bike, I would ride to school.",
      "If I had a bicycle, I would ride it to school.",
      "I would ride it to school if I had a bike.",
      "If I had a bike, I'd ride it to school."
     ],
     "explanation": "If + 과거형, would + 동사원형이에요."
    },
    {
     "id": "m3-g06-wr07",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "내가 마법을 쓸 수 있다면, 나는 투명 인간이 될 텐데.",
     "hint": "if, could, use magic, would, become invisible",
     "modelAnswers": [
      "If I could use magic, I would become invisible.",
      "I would become invisible if I could use magic.",
      "If I could do magic, I would become invisible."
     ],
     "explanation": "If + could, would + 동사원형이에요."
    },
    {
     "id": "m3-g06-wr08",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "네가 그 버튼을 누르면, 문이 열릴 거야.",
     "hint": "if, press the button, the door, open",
     "modelAnswers": [
      "If you press the button, the door will open.",
      "The door will open if you press the button."
     ],
     "explanation": "일어날 수 있는 일의 조건이라 현재형 press, 뒤는 will이에요."
    },
    {
     "id": "m3-g06-wr09",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "네가 날 수 있다면 어디에 가겠니?",
     "hint": "where, would, if, could fly",
     "modelAnswers": [
      "Where would you go if you could fly?",
      "If you could fly, where would you go?"
     ],
     "explanation": "if 뒤는 could fly, 앞은 would예요."
    },
    {
     "id": "m3-g06-wr10",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "우리 할머니가 여기 계시면 좋을 텐데.",
     "hint": "wish, my grandmother, here",
     "modelAnswers": [
      "I wish my grandmother were here.",
      "I wish my grandma were here."
     ],
     "explanation": "I wish 뒤 be동사는 were예요."
    }
   ]
  },
  "m3-g07": {
   "id": "m3-g07",
   "grade": "중3",
   "order": 7,
   "title": "to부정사 심화",
   "topics": [
    "to부정사의 의미상 주어 (for + 목적격)",
    "사람의 성격을 나타내는 형용사 + of + 목적격",
    "too + 형용사 + to부정사",
    "형용사 + enough + to부정사, enough + 명사",
    "so ~ that 문장으로 바꾸기"
   ],
   "concept": {
    "summary": "to부정사의 행동을 누가 하는지 밝힐 때는 to 앞에 for(또는 of) + 목적격을 써요. too ~ to와 ~ enough to로 정도를 나타낼 수 있어요.",
    "points": [
     "의미상 주어: It is + 형용사 + for + 목적격 + to부정사 → It is easy for me to swim.",
     "사람의 성격·태도를 말하는 형용사(kind, nice, wise, careless, rude, foolish, polite) 뒤에는 of → It is kind of you to help me.",
     "too + 형용사 + to부정사: 너무 ~해서 …할 수 없다 → He is too young to drive. = He is so young that he can't drive.",
     "형용사 + enough + to부정사: …할 만큼 충분히 ~하다 → She is old enough to drive. = She is so old that she can drive.",
     "enough는 형용사·부사 뒤(tall enough), 명사 앞(enough money)에 와요",
     "문장의 주어가 to부정사의 목적어이면 다시 쓰지 않아요 → The box is too heavy for me to carry. (carry it ✗)"
    ],
    "examples": [
     {
      "en": "It is hard for me to get up early.",
      "ko": "내가 일찍 일어나는 것은 어렵다."
     },
     {
      "en": "It was nice of you to call me.",
      "ko": "나에게 전화해 주다니 너는 친절했다."
     },
     {
      "en": "The coffee is too hot to drink.",
      "ko": "그 커피는 너무 뜨거워서 마실 수 없다."
     },
     {
      "en": "He is tall enough to touch the ceiling.",
      "ko": "그는 천장에 닿을 만큼 충분히 키가 크다."
     },
     {
      "en": "I don't have enough time to rest.",
      "ko": "나는 쉴 충분한 시간이 없다."
     }
    ]
   },
   "questions": [
    {
     "id": "m3-g07-mc01",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "It is easy ___ me to ride a bike.",
     "options": [
      "for",
      "of",
      "at",
      "with"
     ],
     "answer": 0,
     "explanation": "easy는 성격을 말하는 형용사가 아니라서 for + 목적격이에요."
    },
    {
     "id": "m3-g07-mc02",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "It was brave of ___ to save the child.",
     "options": [
      "she",
      "her",
      "hers",
      "herself"
     ],
     "answer": 1,
     "explanation": "of 뒤에는 목적격 her예요. brave는 성격 형용사라 of를 써요."
    },
    {
     "id": "m3-g07-mc03",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "He is too young ___ a car.",
     "options": [
      "driving",
      "drive",
      "to drive",
      "drives"
     ],
     "answer": 2,
     "explanation": "too + 형용사 + to부정사예요."
    },
    {
     "id": "m3-g07-mc04",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "She is old ___ to travel alone.",
     "options": [
      "too",
      "so",
      "very",
      "enough"
     ],
     "answer": 3,
     "explanation": "'혼자 여행할 만큼 충분히'라 형용사 + enough + to부정사예요."
    },
    {
     "id": "m3-g07-mc05",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "The music was ___ loud for us to hear each other.",
     "options": [
      "too",
      "enough",
      "so",
      "very much"
     ],
     "answer": 0,
     "explanation": "'너무 시끄러워서 ~할 수 없다'라 too + 형용사 + to부정사예요."
    },
    {
     "id": "m3-g07-mc06",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "It was careless ___ him to lose his key.",
     "options": [
      "for",
      "of",
      "to",
      "by"
     ],
     "answer": 1,
     "explanation": "careless는 사람의 태도를 말하는 형용사라 of예요."
    },
    {
     "id": "m3-g07-mc07",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "It is important ___ students to read books.",
     "options": [
      "of",
      "at",
      "for",
      "by"
     ],
     "answer": 2,
     "explanation": "important는 성격 형용사가 아니라서 for예요."
    },
    {
     "id": "m3-g07-mc08",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "He is tall ___ to reach the top shelf.",
     "options": [
      "too",
      "so",
      "such",
      "enough"
     ],
     "answer": 3,
     "explanation": "'닿을 만큼 충분히 키가 크다'라 tall enough예요."
    },
    {
     "id": "m3-g07-mc09",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "The water was too cold ___ swim in.",
     "options": [
      "for us to",
      "of us to",
      "us to",
      "for us"
     ],
     "answer": 0,
     "explanation": "의미상 주어는 for + 목적격이고 그 뒤에 to부정사가 와요."
    },
    {
     "id": "m3-g07-mc10",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "It is very nice ___ you to say so.",
     "options": [
      "for",
      "of",
      "to",
      "at"
     ],
     "answer": 1,
     "explanation": "nice는 사람의 태도를 말하는 형용사라 of예요."
    },
    {
     "id": "m3-g07-mc11",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "I was too tired ___ my homework.",
     "options": [
      "doing",
      "do",
      "to do",
      "did"
     ],
     "answer": 2,
     "explanation": "too + 형용사 + to부정사예요."
    },
    {
     "id": "m3-g07-mc12",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "She is smart ___ to solve the puzzle.",
     "options": [
      "too",
      "very",
      "so",
      "enough"
     ],
     "answer": 3,
     "explanation": "'풀 만큼 충분히 똑똑하다'라 smart enough예요."
    },
    {
     "id": "m3-g07-mc13",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "Is it possible ___ him to finish the work today?",
     "options": [
      "for",
      "of",
      "at",
      "with"
     ],
     "answer": 0,
     "explanation": "possible은 성격 형용사가 아니라서 for예요."
    },
    {
     "id": "m3-g07-mc14",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "It was rude ___ her to say that.",
     "options": [
      "for",
      "of",
      "to",
      "with"
     ],
     "answer": 1,
     "explanation": "rude는 사람의 태도를 말하는 형용사라 of예요."
    },
    {
     "id": "m3-g07-mc15",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "He didn't have ___ money to buy the shoes.",
     "options": [
      "too",
      "so",
      "enough",
      "such"
     ],
     "answer": 2,
     "explanation": "명사(money) 앞에는 enough가 와요."
    },
    {
     "id": "m3-g07-mc16",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "The soup is too hot ___.",
     "options": [
      "to eat it",
      "eating it",
      "eat",
      "to eat"
     ],
     "answer": 3,
     "explanation": "주어(The soup)가 eat의 목적어라 it을 다시 쓰지 않아요."
    },
    {
     "id": "m3-g07-mc17",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "This question is easy enough ___.",
     "options": [
      "for me to answer",
      "of me to answer",
      "me to answer",
      "for me answering"
     ],
     "answer": 0,
     "explanation": "형용사 + enough + for + 목적격 + to부정사예요."
    },
    {
     "id": "m3-g07-mc18",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "It is dangerous ___ children to play near the river.",
     "options": [
      "of",
      "for",
      "at",
      "by"
     ],
     "answer": 1,
     "explanation": "dangerous는 성격 형용사가 아니라서 for예요."
    },
    {
     "id": "m3-g07-mc19",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "It was wise ___ you to bring an umbrella.",
     "options": [
      "for",
      "to",
      "of",
      "by"
     ],
     "answer": 2,
     "explanation": "wise는 사람의 성격을 말하는 형용사라 of예요."
    },
    {
     "id": "m3-g07-mc20",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "My brother is ___ short to ride the roller coaster.",
     "options": [
      "enough",
      "so",
      "such",
      "too"
     ],
     "answer": 3,
     "explanation": "'너무 작아서 탈 수 없다'라 too예요."
    },
    {
     "id": "m3-g07-mc21",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "The room is big enough ___ ten people.",
     "options": [
      "to hold",
      "holding",
      "hold",
      "held"
     ],
     "answer": 0,
     "explanation": "형용사 + enough + to부정사예요."
    },
    {
     "id": "m3-g07-mc22",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "She spoke too fast ___ me to understand.",
     "options": [
      "of",
      "for",
      "at",
      "with"
     ],
     "answer": 1,
     "explanation": "fast는 성격 형용사가 아니라서 for + 목적격이에요."
    },
    {
     "id": "m3-g07-mc23",
     "type": "mc",
     "instruction": "다음 문장과 뜻이 같은 것을 고르세요.\nThe bag was so expensive that I couldn't buy it.",
     "text": "",
     "options": [
      "The bag was expensive enough to buy.",
      "The bag was too expensive not to buy.",
      "The bag was too expensive for me to buy.",
      "The bag was enough expensive for me to buy."
     ],
     "answer": 2,
     "explanation": "so ~ that + couldn't = too ~ to예요. 목적어 it은 빼요."
    },
    {
     "id": "m3-g07-mc24",
     "type": "mc",
     "instruction": "다음 문장과 뜻이 같은 것을 고르세요.\nShe is so tall that she can touch the ceiling.",
     "text": "",
     "options": [
      "She is too tall to touch the ceiling.",
      "She is enough tall to touch the ceiling.",
      "She is tall too to touch the ceiling.",
      "She is tall enough to touch the ceiling."
     ],
     "answer": 3,
     "explanation": "so ~ that + can = ~ enough to예요. enough는 형용사 뒤에 와요."
    },
    {
     "id": "m3-g07-mc25",
     "type": "mc",
     "instruction": "다음 중 어법상 틀린 문장을 고르세요.",
     "text": "",
     "options": [
      "It was generous for him to pay for us.",
      "It is fun for me to draw cartoons.",
      "The pool is deep enough to dive into.",
      "The cake is too sweet for me to eat."
     ],
     "answer": 0,
     "explanation": "generous는 성격 형용사라 of him이 맞아요."
    },
    {
     "id": "m3-g07-mc26",
     "type": "mc",
     "instruction": "다음 중 어법상 틀린 문장을 고르세요.",
     "text": "",
     "options": [
      "It was silly of me to believe him.",
      "She is enough old to vote.",
      "The map is too small for me to read.",
      "It is fun for us to play soccer."
     ],
     "answer": 1,
     "explanation": "enough는 형용사 뒤에 와서 old enough가 맞아요."
    },
    {
     "id": "m3-g07-mc27",
     "type": "mc",
     "instruction": "다음 중 어법상 틀린 문장을 고르세요.",
     "text": "",
     "options": [
      "The box was too heavy for me to carry.",
      "It was nice of him to call me.",
      "The box was too heavy for me to carry it.",
      "He has enough time to rest."
     ],
     "answer": 2,
     "explanation": "주어(The box)가 carry의 목적어라 it을 다시 쓰지 않아요."
    },
    {
     "id": "m3-g07-mc28",
     "type": "mc",
     "instruction": "'이 책은 너무 어려워서 내가 읽을 수 없다.'를 바르게 영작한 것을 고르세요.",
     "text": "",
     "options": [
      "This book is too difficult of me to read.",
      "This book is difficult enough for me to read.",
      "This book is too difficult me to read.",
      "This book is too difficult for me to read."
     ],
     "answer": 3,
     "explanation": "too + 형용사 + for + 목적격 + to부정사예요."
    },
    {
     "id": "m3-g07-mc29",
     "type": "mc",
     "instruction": "'나를 도와주다니 너는 정말 친절하구나.'를 바르게 영작한 것을 고르세요.",
     "text": "",
     "options": [
      "It is very kind of you to help me.",
      "It is very kind for you to help me.",
      "It is very kind you to help me.",
      "It is very kind of you help me."
     ],
     "answer": 0,
     "explanation": "kind는 성격 형용사라 of + 목적격 + to부정사예요."
    },
    {
     "id": "m3-g07-mc30",
     "type": "mc",
     "instruction": "'그녀는 그 경주에서 이길 만큼 충분히 빠르다.'를 바르게 영작한 것을 고르세요.",
     "text": "",
     "options": [
      "She is enough fast to win the race.",
      "She is fast enough to win the race.",
      "She is too fast to win the race.",
      "She is fast enough winning the race."
     ],
     "answer": 1,
     "explanation": "형용사 + enough + to부정사예요."
    },
    {
     "id": "m3-g07-sa01",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "It is hard ___ me to get up early. (for, of 중 하나)",
     "answers": [
      "for"
     ],
     "explanation": "hard는 성격 형용사가 아니라서 for예요."
    },
    {
     "id": "m3-g07-sa02",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "It is kind ___ you to carry my bag. (for, of 중 하나)",
     "answers": [
      "of"
     ],
     "explanation": "kind는 성격 형용사라 of예요."
    },
    {
     "id": "m3-g07-sa03",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "He is too sick ___ to school. (go)",
     "answers": [
      "to go"
     ],
     "explanation": "too + 형용사 + to부정사예요."
    },
    {
     "id": "m3-g07-sa04",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "She is rich ___ to buy the house. (충분히)",
     "answers": [
      "enough"
     ],
     "explanation": "형용사 뒤에 enough예요."
    },
    {
     "id": "m3-g07-sa05",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "This coffee is ___ hot to drink. (너무)",
     "answers": [
      "too"
     ],
     "explanation": "too + 형용사 + to부정사예요."
    },
    {
     "id": "m3-g07-sa06",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "It was foolish ___ him to believe the story. (for, of 중 하나)",
     "answers": [
      "of"
     ],
     "explanation": "foolish는 성격 형용사라 of예요."
    },
    {
     "id": "m3-g07-sa07",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "The river is too deep for us ___ across. (swim)",
     "answers": [
      "to swim"
     ],
     "explanation": "for + 목적격 뒤에 to부정사예요."
    },
    {
     "id": "m3-g07-sa08",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "I don't have ___ time to watch TV. (충분한)",
     "answers": [
      "enough"
     ],
     "explanation": "명사 앞에 enough예요."
    },
    {
     "id": "m3-g07-sa09",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "It is necessary ___ you to wear a helmet. (for, of 중 하나)",
     "answers": [
      "for"
     ],
     "explanation": "necessary는 성격 형용사가 아니라서 for예요."
    },
    {
     "id": "m3-g07-sa10",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "He is strong enough ___ the heavy box. (lift)",
     "answers": [
      "to lift"
     ],
     "explanation": "형용사 + enough + to부정사예요."
    },
    {
     "id": "m3-g07-wr01",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "내가 그 문제를 푸는 것은 쉽다.",
     "hint": "it, easy, for me, solve the problem",
     "modelAnswers": [
      "It is easy for me to solve the problem.",
      "It's easy for me to solve the problem."
     ],
     "explanation": "It is + 형용사 + for + 목적격 + to부정사예요."
    },
    {
     "id": "m3-g07-wr02",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "내 생일을 기억해 주다니 너는 참 다정하구나.",
     "hint": "it, sweet, of you, remember my birthday",
     "modelAnswers": [
      "It is sweet of you to remember my birthday.",
      "It's sweet of you to remember my birthday.",
      "It is very sweet of you to remember my birthday.",
      "It's very sweet of you to remember my birthday."
     ],
     "explanation": "sweet는 성격 형용사라 of you예요."
    },
    {
     "id": "m3-g07-wr03",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "그 소녀는 너무 수줍어서 무대에서 말할 수 없었다.",
     "hint": "too shy, speak on the stage",
     "modelAnswers": [
      "The girl was too shy to speak on the stage.",
      "The girl was too shy to speak on stage."
     ],
     "explanation": "too + 형용사 + to부정사예요."
    },
    {
     "id": "m3-g07-wr04",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "그 강아지는 그 계단을 오를 만큼 충분히 크지 않다.",
     "hint": "not big enough, climb the stairs",
     "modelAnswers": [
      "The puppy is not big enough to climb the stairs.",
      "The puppy isn't big enough to climb the stairs."
     ],
     "explanation": "형용사 + enough + to부정사예요."
    },
    {
     "id": "m3-g07-wr05",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "그 강물은 너무 더러워서 우리가 마실 수 없다.",
     "hint": "the river water, too dirty, for us, drink",
     "modelAnswers": [
      "The river water is too dirty for us to drink.",
      "The water in the river is too dirty for us to drink."
     ],
     "explanation": "too + 형용사 + for 목적격 + to부정사예요. it은 다시 쓰지 않아요."
    },
    {
     "id": "m3-g07-wr06",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "그것을 잊어버리다니 나는 부주의했다.",
     "hint": "it, careless, of me, forget",
     "modelAnswers": [
      "It was careless of me to forget it.",
      "It was careless of me to forget that."
     ],
     "explanation": "careless는 성격 형용사라 of me예요."
    },
    {
     "id": "m3-g07-wr07",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "외국인이 한국어를 배우는 것은 쉽지 않다.",
     "hint": "it, not easy, for foreigners, learn Korean",
     "modelAnswers": [
      "It is not easy for foreigners to learn Korean.",
      "It isn't easy for foreigners to learn Korean.",
      "It's not easy for foreigners to learn Korean."
     ],
     "explanation": "의미상 주어는 for foreigners예요."
    },
    {
     "id": "m3-g07-wr08",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "나는 새 자전거를 살 만큼 충분한 돈이 없다.",
     "hint": "enough money, buy a new bike",
     "modelAnswers": [
      "I don't have enough money to buy a new bike.",
      "I do not have enough money to buy a new bike.",
      "I don't have enough money to buy a new bicycle."
     ],
     "explanation": "명사 앞에 enough예요."
    },
    {
     "id": "m3-g07-wr09",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "그 영화는 너무 무서워서 나는 끝까지 볼 수 없었다.",
     "hint": "the movie, too scary, watch until the end",
     "modelAnswers": [
      "The movie was too scary for me to watch until the end.",
      "The movie was too scary for me to watch to the end.",
      "The movie was too scary for me to watch till the end."
     ],
     "explanation": "too + 형용사 + for 목적격 + to부정사예요."
    },
    {
     "id": "m3-g07-wr10",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "그는 모두가 들을 수 있을 만큼 충분히 크게 말했다.",
     "hint": "speak loudly enough, for everyone, hear",
     "modelAnswers": [
      "He spoke loudly enough for everyone to hear.",
      "He spoke loud enough for everyone to hear.",
      "He talked loudly enough for everyone to hear."
     ],
     "explanation": "부사 + enough + for 목적격 + to부정사예요."
    }
   ]
  },
  "m3-g08": {
   "id": "m3-g08",
   "grade": "중3",
   "order": 8,
   "title": "지각동사·사역동사",
   "topics": [
    "사역동사 make, have, let + 목적어 + 동사원형",
    "help + 목적어 + 동사원형 / to부정사, get + 목적어 + to부정사",
    "지각동사 see, watch, hear, feel + 목적어 + 동사원형 / -ing",
    "목적어가 '~되는' 쪽이면 과거분사",
    "want, ask, tell + 목적어 + to부정사와 구별"
   ],
   "concept": {
    "summary": "사역동사(시키다)와 지각동사(보다·듣다·느끼다) 뒤에는 '목적어 + 동사원형'이 와요. to를 쓰지 않는 것이 핵심이에요.",
    "points": [
     "사역동사 make(억지로 시키다), have(시키다), let(허락하다) + 목적어 + 동사원형 → Mom made me clean my room.",
     "help + 목적어 + 동사원형 또는 to부정사 → He helped me (to) carry the box.",
     "get은 사역의 뜻이어도 to부정사 → I got my friend to help me.",
     "지각동사 see, watch, hear, feel, smell + 목적어 + 동사원형 또는 -ing(하고 있는 중) → I saw him cross(crossing) the street.",
     "목적어가 '~되는' 쪽이면 과거분사 → I had my hair cut. / I heard my name called.",
     "want, ask, tell, advise + 목적어 + to부정사와 헷갈리지 마세요 → Mom told me to study."
    ],
    "examples": [
     {
      "en": "My dad made me wash the car.",
      "ko": "아빠는 나에게 세차를 시키셨다."
     },
     {
      "en": "The teacher let us leave early.",
      "ko": "선생님은 우리가 일찍 가도록 허락하셨다."
     },
     {
      "en": "I saw her dance on the stage.",
      "ko": "나는 그녀가 무대에서 춤추는 것을 보았다."
     },
     {
      "en": "We heard the birds singing.",
      "ko": "우리는 새들이 노래하고 있는 것을 들었다."
     },
     {
      "en": "I had my bike fixed.",
      "ko": "나는 내 자전거를 수리받았다."
     }
    ]
   },
   "questions": [
    {
     "id": "m3-g08-mc01",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "The joke made my sister ___ out loud.",
     "options": [
      "laugh",
      "to laugh",
      "laughing",
      "laughed"
     ],
     "answer": 0,
     "explanation": "사역동사 make + 목적어 + 동사원형이에요."
    },
    {
     "id": "m3-g08-mc02",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "My uncle let me ___ his camera.",
     "options": [
      "to borrow",
      "borrow",
      "borrowing",
      "borrowed"
     ],
     "answer": 1,
     "explanation": "사역동사 let + 목적어 + 동사원형이에요."
    },
    {
     "id": "m3-g08-mc03",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "I saw him ___ the street.",
     "options": [
      "to cross",
      "crossed",
      "cross",
      "crosses"
     ],
     "answer": 2,
     "explanation": "지각동사 see + 목적어 + 동사원형이에요."
    },
    {
     "id": "m3-g08-mc04",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "I heard someone ___ my name.",
     "options": [
      "to call",
      "called",
      "calls",
      "call"
     ],
     "answer": 3,
     "explanation": "지각동사 hear + 목적어 + 동사원형이에요. someone이 부르는 쪽이에요."
    },
    {
     "id": "m3-g08-mc05",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "She had her brother ___ the dishes.",
     "options": [
      "wash",
      "to wash",
      "washed",
      "washes"
     ],
     "answer": 0,
     "explanation": "사역동사 have + 목적어(사람) + 동사원형이에요."
    },
    {
     "id": "m3-g08-mc06",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "Dad wants me ___ a doctor.",
     "options": [
      "become",
      "to become",
      "becoming",
      "became"
     ],
     "answer": 1,
     "explanation": "want는 사역동사가 아니라 목적어 + to부정사예요."
    },
    {
     "id": "m3-g08-mc07",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "I had my hair ___ yesterday.",
     "options": [
      "cutting",
      "to cut",
      "cut",
      "cuts"
     ],
     "answer": 2,
     "explanation": "머리카락이 '잘리는' 쪽이라 과거분사 cut이에요."
    },
    {
     "id": "m3-g08-mc08",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "We watched the children ___ in the park.",
     "options": [
      "to play",
      "played",
      "plays",
      "playing"
     ],
     "answer": 3,
     "explanation": "지각동사 watch + 목적어 + -ing(하고 있는 중)예요."
    },
    {
     "id": "m3-g08-mc09",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "He felt the ground ___.",
     "options": [
      "shake",
      "to shake",
      "shook",
      "shaken"
     ],
     "answer": 0,
     "explanation": "지각동사 feel + 목적어 + 동사원형이에요."
    },
    {
     "id": "m3-g08-mc10",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "My parents don't let me ___ games at night.",
     "options": [
      "to play",
      "play",
      "playing",
      "played"
     ],
     "answer": 1,
     "explanation": "사역동사 let + 목적어 + 동사원형이에요."
    },
    {
     "id": "m3-g08-mc11",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "Can you help me ___ this box?",
     "options": [
      "moved",
      "moving",
      "move",
      "moves"
     ],
     "answer": 2,
     "explanation": "help + 목적어 + 동사원형(또는 to부정사)이에요."
    },
    {
     "id": "m3-g08-mc12",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "The movie made everyone ___.",
     "options": [
      "to cry",
      "crying",
      "cried",
      "cry"
     ],
     "answer": 3,
     "explanation": "사역동사 make + 목적어 + 동사원형이에요."
    },
    {
     "id": "m3-g08-mc13",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "I got my friend ___ me with my homework.",
     "options": [
      "to help",
      "help",
      "helping",
      "helped"
     ],
     "answer": 0,
     "explanation": "get은 사역의 뜻이어도 목적어 + to부정사예요."
    },
    {
     "id": "m3-g08-mc14",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "I heard my name ___ in the hall.",
     "options": [
      "call",
      "called",
      "calling",
      "to call"
     ],
     "answer": 1,
     "explanation": "내 이름이 '불리는' 쪽이라 과거분사 called예요."
    },
    {
     "id": "m3-g08-mc15",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "The doctor advised me ___ more vegetables.",
     "options": [
      "eat",
      "eating",
      "to eat",
      "ate"
     ],
     "answer": 2,
     "explanation": "advise는 목적어 + to부정사예요."
    },
    {
     "id": "m3-g08-mc16",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "Did you see the dog ___ the ball?",
     "options": [
      "to catch",
      "caught",
      "catches",
      "catch"
     ],
     "answer": 3,
     "explanation": "지각동사 see + 목적어 + 동사원형이에요."
    },
    {
     "id": "m3-g08-mc17",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "Let me ___ you something.",
     "options": [
      "show",
      "to show",
      "showing",
      "showed"
     ],
     "answer": 0,
     "explanation": "사역동사 let + 목적어 + 동사원형이에요."
    },
    {
     "id": "m3-g08-mc18",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "I smelled something ___ in the kitchen.",
     "options": [
      "to burn",
      "burning",
      "burns",
      "be burned"
     ],
     "answer": 1,
     "explanation": "지각동사 smell + 목적어 + -ing(타고 있는 중)예요."
    },
    {
     "id": "m3-g08-mc19",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "She had her bike ___ by her dad.",
     "options": [
      "fix",
      "to fix",
      "fixed",
      "fixes"
     ],
     "answer": 2,
     "explanation": "자전거가 '고쳐지는' 쪽이라 과거분사 fixed예요."
    },
    {
     "id": "m3-g08-mc20",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "Mom asked me ___ the window.",
     "options": [
      "close",
      "closing",
      "closed",
      "to close"
     ],
     "answer": 3,
     "explanation": "ask는 목적어 + to부정사예요."
    },
    {
     "id": "m3-g08-mc21",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "I'll have him ___ you back.",
     "options": [
      "call",
      "to call",
      "called",
      "calls"
     ],
     "answer": 0,
     "explanation": "사역동사 have + 목적어(사람) + 동사원형이에요."
    },
    {
     "id": "m3-g08-mc22",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "We heard the birds ___ in the morning.",
     "options": [
      "to sing",
      "singing",
      "sung",
      "sings"
     ],
     "answer": 1,
     "explanation": "지각동사 hear + 목적어 + -ing(노래하고 있는 중)예요."
    },
    {
     "id": "m3-g08-mc23",
     "type": "mc",
     "instruction": "다음 중 어법상 틀린 문장을 고르세요.",
     "text": "",
     "options": [
      "My dad made me wash the car.",
      "She let me use her phone.",
      "My dad made me to wash the car.",
      "I saw her dance on the stage."
     ],
     "answer": 2,
     "explanation": "사역동사 make 뒤에는 동사원형이라 made me wash가 맞아요."
    },
    {
     "id": "m3-g08-mc24",
     "type": "mc",
     "instruction": "다음 중 어법상 틀린 문장을 고르세요.",
     "text": "",
     "options": [
      "I had my hair cut.",
      "I heard him sing.",
      "He helped me carry the bag.",
      "I had my hair cutting."
     ],
     "answer": 3,
     "explanation": "머리카락이 '잘리는' 쪽이라 과거분사 cut이 맞아요."
    },
    {
     "id": "m3-g08-mc25",
     "type": "mc",
     "instruction": "다음 중 어법상 틀린 문장을 고르세요.",
     "text": "",
     "options": [
      "The teacher let us to leave early.",
      "I watched him play soccer.",
      "She had me clean the room.",
      "I felt something touch my arm."
     ],
     "answer": 0,
     "explanation": "let 뒤에는 동사원형이라 let us leave가 맞아요."
    },
    {
     "id": "m3-g08-mc26",
     "type": "mc",
     "instruction": "다음 중 어법상 바른 문장을 고르세요.",
     "text": "",
     "options": [
      "I saw a man to run in the rain.",
      "I saw a man running in the rain.",
      "I saw a man ran in the rain.",
      "I saw a man runs in the rain."
     ],
     "answer": 1,
     "explanation": "지각동사 see + 목적어 + -ing(또는 동사원형)예요."
    },
    {
     "id": "m3-g08-mc27",
     "type": "mc",
     "instruction": "'엄마는 나를 일찍 자게 하셨다.'를 바르게 영작한 것을 고르세요.",
     "text": "",
     "options": [
      "Mom made me to go to bed early.",
      "Mom made me going to bed early.",
      "Mom made me go to bed early.",
      "Mom made me went to bed early."
     ],
     "answer": 2,
     "explanation": "사역동사 make + 목적어 + 동사원형이에요."
    },
    {
     "id": "m3-g08-mc28",
     "type": "mc",
     "instruction": "'나는 누군가 문을 두드리는 것을 들었다.'를 바르게 영작한 것을 고르세요.",
     "text": "",
     "options": [
      "I heard someone to knock on the door.",
      "I heard someone knock on the door.",
      "I heard someone knocked the door on.",
      "I heard knock someone on the door."
     ],
     "answer": 1,
     "explanation": "지각동사 hear + 목적어 + 동사원형이에요."
    },
    {
     "id": "m3-g08-mc29",
     "type": "mc",
     "instruction": "'나는 내 컴퓨터를 수리받았다.'를 바르게 영작한 것을 고르세요.",
     "text": "",
     "options": [
      "I had my computer repaired.",
      "I had my computer repair.",
      "I had my computer repairing.",
      "I had my computer to repair."
     ],
     "answer": 0,
     "explanation": "컴퓨터가 '수리되는' 쪽이라 과거분사 repaired예요."
    },
    {
     "id": "m3-g08-mc30",
     "type": "mc",
     "instruction": "'아빠는 내가 그의 차를 운전하게 허락하셨다.'를 바르게 영작한 것을 고르세요.",
     "text": "",
     "options": [
      "Dad let me to drive his car.",
      "Dad let me drive his car.",
      "Dad let me driving his car.",
      "Dad let me drove his car."
     ],
     "answer": 1,
     "explanation": "사역동사 let + 목적어 + 동사원형이에요."
    },
    {
     "id": "m3-g08-sa01",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "My teacher made us ___ the poem. (memorize)",
     "answers": [
      "memorize"
     ],
     "explanation": "사역동사 make + 목적어 + 동사원형이에요."
    },
    {
     "id": "m3-g08-sa02",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "I saw her ___ the bus. (get on, 동사원형으로)",
     "answers": [
      "get on"
     ],
     "explanation": "지각동사 see + 목적어 + 동사원형이에요."
    },
    {
     "id": "m3-g08-sa03",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "Mom let me ___ to the concert. (go)",
     "answers": [
      "go"
     ],
     "explanation": "사역동사 let + 목적어 + 동사원형이에요."
    },
    {
     "id": "m3-g08-sa04",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "I heard the baby ___. (cry, 하고 있는 중인 모양으로)",
     "answers": [
      "crying"
     ],
     "explanation": "하고 있는 중이면 지각동사 + 목적어 + -ing예요."
    },
    {
     "id": "m3-g08-sa05",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "I had my car ___ yesterday. (wash)",
     "answers": [
      "washed"
     ],
     "explanation": "차가 '세차되는' 쪽이라 과거분사 washed예요."
    },
    {
     "id": "m3-g08-sa06",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "He wants me ___ him. (help)",
     "answers": [
      "to help"
     ],
     "explanation": "want는 목적어 + to부정사예요."
    },
    {
     "id": "m3-g08-sa07",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "She got her sister ___ the dishes. (do)",
     "answers": [
      "to do"
     ],
     "explanation": "get은 목적어 + to부정사예요."
    },
    {
     "id": "m3-g08-sa08",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "I felt someone ___ my shoulder. (touch, 동사원형으로)",
     "answers": [
      "touch"
     ],
     "explanation": "지각동사 feel + 목적어 + 동사원형이에요."
    },
    {
     "id": "m3-g08-sa09",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "Don't make me ___ it again. (say)",
     "answers": [
      "say"
     ],
     "explanation": "사역동사 make + 목적어 + 동사원형이에요."
    },
    {
     "id": "m3-g08-sa10",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "I heard my name ___ by someone. (call)",
     "answers": [
      "called"
     ],
     "explanation": "이름이 '불리는' 쪽이라 과거분사 called예요."
    },
    {
     "id": "m3-g08-wr01",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "아빠는 나에게 쓰레기를 내다 버리게 하셨다.",
     "hint": "make, take out the trash",
     "modelAnswers": [
      "Dad made me take out the trash.",
      "My dad made me take out the trash.",
      "Dad made me take out the garbage.",
      "My dad made me take out the garbage."
     ],
     "explanation": "사역동사 make + 목적어 + 동사원형이에요."
    },
    {
     "id": "m3-g08-wr02",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "엄마는 내가 친구 집에서 자고 오는 것을 허락하셨다.",
     "hint": "let, sleep over, at my friend's house",
     "modelAnswers": [
      "Mom let me sleep over at my friend's house.",
      "My mom let me sleep over at my friend's house.",
      "Mom let me stay over at my friend's house.",
      "My mom let me stay over at my friend's house."
     ],
     "explanation": "사역동사 let + 목적어 + 동사원형이에요."
    },
    {
     "id": "m3-g08-wr03",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "나는 그 비행기가 착륙하는 것을 보았다.",
     "hint": "see, the plane, land",
     "modelAnswers": [
      "I saw the plane land.",
      "I saw the plane landing.",
      "I watched the plane land.",
      "I watched the plane landing."
     ],
     "explanation": "지각동사 see + 목적어 + 동사원형(-ing)이에요."
    },
    {
     "id": "m3-g08-wr04",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "우리는 옆집 개가 짖는 것을 들었다.",
     "hint": "hear, the dog next door, bark",
     "modelAnswers": [
      "We heard the dog next door bark.",
      "We heard the dog next door barking.",
      "We heard the neighbor's dog bark.",
      "We heard the neighbor's dog barking."
     ],
     "explanation": "지각동사 hear + 목적어 + 동사원형(-ing)이에요."
    },
    {
     "id": "m3-g08-wr05",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "나는 내 코트를 세탁소에서 세탁했다. (세탁하게 했다)",
     "hint": "have, my coat, clean, at the laundry",
     "modelAnswers": [
      "I had my coat cleaned at the laundry.",
      "I got my coat cleaned at the laundry."
     ],
     "explanation": "코트가 '세탁되는' 쪽이라 have + 목적어 + 과거분사예요."
    },
    {
     "id": "m3-g08-wr06",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "그 영화는 나를 울게 만들었다.",
     "hint": "the movie, make, cry",
     "modelAnswers": [
      "The movie made me cry.",
      "That movie made me cry."
     ],
     "explanation": "사역동사 make + 목적어 + 동사원형이에요."
    },
    {
     "id": "m3-g08-wr07",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "그는 내가 이 상자를 옮기는 것을 도와주었다.",
     "hint": "help, move this box",
     "modelAnswers": [
      "He helped me move this box.",
      "He helped me to move this box."
     ],
     "explanation": "help + 목적어 + 동사원형(to부정사)이에요."
    },
    {
     "id": "m3-g08-wr08",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "선생님은 우리가 수업 중에 휴대폰을 쓰는 것을 허락하지 않으신다.",
     "hint": "let, use our phones, in class",
     "modelAnswers": [
      "Our teacher doesn't let us use our phones in class.",
      "Our teacher does not let us use our phones in class.",
      "Our teacher doesn't let us use phones in class.",
      "The teacher doesn't let us use our phones in class."
     ],
     "explanation": "사역동사 let + 목적어 + 동사원형이에요."
    },
    {
     "id": "m3-g08-wr09",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "나는 내 심장이 빠르게 뛰는 것을 느꼈다.",
     "hint": "feel, my heart, beat fast",
     "modelAnswers": [
      "I felt my heart beat fast.",
      "I felt my heart beating fast.",
      "I felt my heart beat quickly.",
      "I felt my heart beating quickly."
     ],
     "explanation": "지각동사 feel + 목적어 + 동사원형(-ing)이에요."
    },
    {
     "id": "m3-g08-wr10",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "우리는 해가 지는 것을 지켜보았다.",
     "hint": "watch, the sun, set",
     "modelAnswers": [
      "We watched the sun set.",
      "We watched the sun setting.",
      "We watched the sun go down.",
      "We watched the sun going down."
     ],
     "explanation": "지각동사 watch + 목적어 + 동사원형(-ing)이에요."
    }
   ]
  },
  "m3-g09": {
   "id": "m3-g09",
   "grade": "중3",
   "order": 9,
   "title": "접속사 심화",
   "topics": [
    "so ~ that / such ~ that (너무 ~해서 …하다)",
    "so that (~하기 위해서, ~하도록)",
    "though / although (비록 ~이지만)",
    "not only A but also B, neither A nor B와 동사의 수"
   ],
   "concept": {
    "summary": "결과(너무 ~해서), 목적(~하도록), 양보(비록 ~이지만)를 나타내는 접속사와 두 말을 짝지어 잇는 상관접속사를 배워요.",
    "points": [
     "so + 형용사/부사 + that: 너무 ~해서 …하다 → It was so cold that we stayed home.",
     "such + a(n) + 형용사 + 명사 + that → It was such a good movie that I saw it twice. (so a good movie ✗)",
     "so that + 주어 + can/could: ~하기 위해서, ~하도록 → I got up early so that I could catch the bus.",
     "though / although + 주어 + 동사: 비록 ~이지만. but과 함께 쓰지 않아요 → Though it rained, we went out. (Though ~, but ✗)",
     "not only A but also B: A뿐만 아니라 B도. 동사는 B에 맞춰요 → Not only Mina but also her friends are coming.",
     "neither A nor B: A도 B도 아닌. 동사는 B에 맞춰요 → Neither my sister nor my brothers are at home.",
     "too ~ to = so ~ that … can't → He is too weak to run. = He is so weak that he can't run."
    ],
    "examples": [
     {
      "en": "The test was so easy that everyone passed.",
      "ko": "시험이 너무 쉬워서 모두가 통과했다."
     },
     {
      "en": "It was such a hot day that we went swimming.",
      "ko": "너무 더운 날이어서 우리는 수영하러 갔다."
     },
     {
      "en": "I wrote it down so that I wouldn't forget it.",
      "ko": "나는 잊지 않도록 그것을 적어 두었다."
     },
     {
      "en": "Although he is young, he is very wise.",
      "ko": "그는 어리지만 매우 현명하다."
     },
     {
      "en": "She is not only smart but also kind.",
      "ko": "그녀는 똑똑할 뿐만 아니라 친절하다."
     }
    ]
   },
   "questions": [
    {
     "id": "m3-g09-mc01",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "It was ___ cold that we stayed home.",
     "options": [
      "so",
      "too",
      "very",
      "such"
     ],
     "answer": 0,
     "explanation": "so + 형용사 + that(너무 ~해서 …하다)이에요."
    },
    {
     "id": "m3-g09-mc02",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "It was ___ a good movie that I watched it twice.",
     "options": [
      "so",
      "such",
      "too",
      "very"
     ],
     "answer": 1,
     "explanation": "a + 형용사 + 명사 앞에는 such예요."
    },
    {
     "id": "m3-g09-mc03",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "I got up early ___ I could catch the first bus.",
     "options": [
      "because",
      "though",
      "so that",
      "if"
     ],
     "answer": 2,
     "explanation": "'첫 버스를 타기 위해서'라 목적의 so that이에요."
    },
    {
     "id": "m3-g09-mc04",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "___ it rained a lot, we went hiking.",
     "options": [
      "Because",
      "So",
      "That",
      "Though"
     ],
     "answer": 3,
     "explanation": "비가 많이 왔지만 등산을 갔으니 though(비록 ~이지만)예요."
    },
    {
     "id": "m3-g09-mc05",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "Not only Mina but also her friends ___ coming to the party.",
     "options": [
      "are",
      "is",
      "am",
      "be"
     ],
     "answer": 0,
     "explanation": "not only A but also B는 B(her friends)에 맞춰 are예요."
    },
    {
     "id": "m3-g09-mc06",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "Neither my sister nor my brothers ___ at home now.",
     "options": [
      "is",
      "are",
      "am",
      "be"
     ],
     "answer": 1,
     "explanation": "neither A nor B는 B(my brothers)에 맞춰 are예요."
    },
    {
     "id": "m3-g09-mc07",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "He is not only smart ___ kind.",
     "options": [
      "and also",
      "or",
      "but also",
      "nor"
     ],
     "answer": 2,
     "explanation": "not only A but also B예요."
    },
    {
     "id": "m3-g09-mc08",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "She spoke ___ quietly that I couldn't hear her.",
     "options": [
      "such",
      "too",
      "very",
      "so"
     ],
     "answer": 3,
     "explanation": "so + 부사 + that이에요."
    },
    {
     "id": "m3-g09-mc09",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "Take an umbrella ___ you don't get wet.",
     "options": [
      "so that",
      "though",
      "because",
      "unless"
     ],
     "answer": 0,
     "explanation": "'젖지 않도록'이라 목적의 so that이에요."
    },
    {
     "id": "m3-g09-mc10",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "___ he is young, he is very wise.",
     "options": [
      "Because",
      "Although",
      "So",
      "That"
     ],
     "answer": 1,
     "explanation": "어리지만 현명하니 although(비록 ~이지만)예요."
    },
    {
     "id": "m3-g09-mc11",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "I like neither coffee ___ tea.",
     "options": [
      "or",
      "and",
      "nor",
      "but"
     ],
     "answer": 2,
     "explanation": "neither A nor B예요."
    },
    {
     "id": "m3-g09-mc12",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "The box was so heavy that I ___ lift it.",
     "options": [
      "could",
      "can",
      "didn't can",
      "couldn't"
     ],
     "answer": 3,
     "explanation": "너무 무거워서 들 수 없었으니 couldn't예요."
    },
    {
     "id": "m3-g09-mc13",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "It was such ___ that everyone went to the beach.",
     "options": [
      "a hot day",
      "hot day",
      "a day hot",
      "so hot day"
     ],
     "answer": 0,
     "explanation": "such + a + 형용사 + 명사 순서예요."
    },
    {
     "id": "m3-g09-mc14",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "Speak louder ___ everyone can hear you.",
     "options": [
      "though",
      "so that",
      "unless",
      "because of"
     ],
     "answer": 1,
     "explanation": "'모두가 들을 수 있도록'이라 so that이에요."
    },
    {
     "id": "m3-g09-mc15",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "___ I was tired, I finished my homework.",
     "options": [
      "So",
      "That",
      "Although",
      "Or"
     ],
     "answer": 2,
     "explanation": "피곤했지만 숙제를 끝냈으니 although예요."
    },
    {
     "id": "m3-g09-mc16",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "She can speak not only English but also ___.",
     "options": [
      "to speak Chinese",
      "speaking Chinese",
      "speaks Chinese",
      "Chinese"
     ],
     "answer": 3,
     "explanation": "not only A but also B에서 A와 B는 같은 모양이라 Chinese예요."
    },
    {
     "id": "m3-g09-mc17",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "Either you or he ___ to clean the room.",
     "options": [
      "has",
      "have",
      "are",
      "be"
     ],
     "answer": 0,
     "explanation": "either A or B는 B(he)에 맞춰 has예요."
    },
    {
     "id": "m3-g09-mc18",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "The test was ___ easy that everyone passed.",
     "options": [
      "such",
      "so",
      "too",
      "enough"
     ],
     "answer": 1,
     "explanation": "so + 형용사 + that이에요."
    },
    {
     "id": "m3-g09-mc19",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "I'll write it down ___ I won't forget it.",
     "options": [
      "though",
      "because",
      "so that",
      "unless"
     ],
     "answer": 2,
     "explanation": "'잊지 않도록'이라 so that이에요."
    },
    {
     "id": "m3-g09-mc20",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "___ it was late, the children were still playing outside.",
     "options": [
      "Because of",
      "So",
      "Despite",
      "Although"
     ],
     "answer": 3,
     "explanation": "뒤에 주어 + 동사가 오고 '늦었지만'이라 Although예요."
    },
    {
     "id": "m3-g09-mc21",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "He was ___ tired to walk any more.",
     "options": [
      "too",
      "so",
      "such",
      "enough"
     ],
     "answer": 0,
     "explanation": "too + 형용사 + to부정사(너무 ~해서 …할 수 없다)예요."
    },
    {
     "id": "m3-g09-mc22",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "Neither Jisu nor her parents ___ meat.",
     "options": [
      "eats",
      "eat",
      "eating",
      "to eat"
     ],
     "answer": 1,
     "explanation": "neither A nor B는 B(her parents)에 맞춰 eat이에요."
    },
    {
     "id": "m3-g09-mc23",
     "type": "mc",
     "instruction": "다음 문장과 뜻이 같은 것을 고르세요.\nHe is too weak to carry the box.",
     "text": "",
     "options": [
      "He is so weak that he can carry the box.",
      "He is such weak that he can't carry the box.",
      "He is so weak that he can't carry the box.",
      "He is weak so that he can't carry the box."
     ],
     "answer": 2,
     "explanation": "too ~ to = so ~ that + can't예요."
    },
    {
     "id": "m3-g09-mc24",
     "type": "mc",
     "instruction": "다음 문장과 뜻이 같은 것을 고르세요.\nI studied hard to pass the test.",
     "text": "",
     "options": [
      "I studied hard though I could pass the test.",
      "I studied so hard that I couldn't pass the test.",
      "I studied hard because of I could pass the test.",
      "I studied hard so that I could pass the test."
     ],
     "answer": 3,
     "explanation": "목적의 to부정사는 so that + 주어 + could로 바꿀 수 있어요."
    },
    {
     "id": "m3-g09-mc25",
     "type": "mc",
     "instruction": "다음 문장과 뜻이 같은 것을 고르세요.\nTom doesn't like math, and Jane doesn't like math either.",
     "text": "",
     "options": [
      "Neither Tom nor Jane likes math.",
      "Either Tom or Jane likes math.",
      "Both Tom and Jane like math.",
      "Not only Tom but also Jane likes math."
     ],
     "answer": 0,
     "explanation": "둘 다 좋아하지 않으니 neither A nor B예요."
    },
    {
     "id": "m3-g09-mc26",
     "type": "mc",
     "instruction": "다음 중 어법상 틀린 문장을 고르세요.",
     "text": "",
     "options": [
      "It was such a nice day that we went on a picnic.",
      "It was so a nice day that we went on a picnic.",
      "It was so nice that we went on a picnic.",
      "The day was so nice that we went on a picnic."
     ],
     "answer": 1,
     "explanation": "a + 형용사 + 명사 앞에는 such를 써서 such a nice day예요."
    },
    {
     "id": "m3-g09-mc27",
     "type": "mc",
     "instruction": "다음 중 어법상 틀린 문장을 고르세요.",
     "text": "",
     "options": [
      "Although it was cold, we swam in the sea.",
      "It was cold, but we swam in the sea.",
      "Although it was cold, but we swam in the sea.",
      "Though it was cold, we swam in the sea."
     ],
     "answer": 2,
     "explanation": "although와 but은 함께 쓰지 않아요."
    },
    {
     "id": "m3-g09-mc28",
     "type": "mc",
     "instruction": "다음 중 어법상 틀린 문장을 고르세요.",
     "text": "",
     "options": [
      "Not only you but also he is wrong.",
      "She is not only kind but also funny.",
      "I like neither apples nor bananas.",
      "Not only you but also he are wrong."
     ],
     "answer": 3,
     "explanation": "not only A but also B는 B(he)에 맞춰 is예요."
    },
    {
     "id": "m3-g09-mc29",
     "type": "mc",
     "instruction": "'그 길은 너무 미끄러워서 우리는 천천히 걸었다.'를 바르게 영작한 것을 고르세요.",
     "text": "",
     "options": [
      "The road was so slippery that we walked slowly.",
      "The road was such slippery that we walked slowly.",
      "The road was too slippery that we walked slowly.",
      "The road was so slippery so that we walked slowly."
     ],
     "answer": 0,
     "explanation": "so + 형용사 + that이에요."
    },
    {
     "id": "m3-g09-mc30",
     "type": "mc",
     "instruction": "'그는 가난했지만 행복했다.'를 바르게 영작한 것을 고르세요.",
     "text": "",
     "options": [
      "Because he was poor, he was happy.",
      "Though he was poor, he was happy.",
      "Though he was poor, but he was happy.",
      "He was poor so that he was happy."
     ],
     "answer": 1,
     "explanation": "'가난했지만'은 though + 주어 + 동사예요. but은 함께 쓰지 않아요."
    },
    {
     "id": "m3-g09-sa01",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "The movie was ___ boring that I fell asleep. (so, such 중 하나)",
     "answers": [
      "so"
     ],
     "explanation": "형용사 앞에는 so예요."
    },
    {
     "id": "m3-g09-sa02",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "It was ___ a hot day that we went swimming. (so, such 중 하나)",
     "answers": [
      "such"
     ],
     "explanation": "a + 형용사 + 명사 앞에는 such예요."
    },
    {
     "id": "m3-g09-sa03",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "I saved money ___ that I could buy a new bike. (~하기 위해서)",
     "answers": [
      "so"
     ],
     "explanation": "목적은 so that이에요."
    },
    {
     "id": "m3-g09-sa04",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "___ it was raining, we played soccer. (비록 ~이지만)",
     "answers": [
      "Though",
      "Although",
      "Even though"
     ],
     "explanation": "'비가 오고 있었지만'이라 though(although)예요."
    },
    {
     "id": "m3-g09-sa05",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "Not only my mom but also my dad ___ cooking. (like를 알맞은 형태로, 현재)",
     "answers": [
      "likes"
     ],
     "explanation": "B(my dad)에 맞춰 likes예요."
    },
    {
     "id": "m3-g09-sa06",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "She can play not only the piano ___ the violin. (두 단어)",
     "answers": [
      "but also"
     ],
     "explanation": "not only A but also B예요."
    },
    {
     "id": "m3-g09-sa07",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "I have neither a cat ___ a dog.",
     "answers": [
      "nor"
     ],
     "explanation": "neither A nor B예요."
    },
    {
     "id": "m3-g09-sa08",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "He ran ___ fast that nobody could catch him. (so, such 중 하나)",
     "answers": [
      "so"
     ],
     "explanation": "부사 앞에는 so예요."
    },
    {
     "id": "m3-g09-sa09",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "Neither my brother nor my sisters ___ tall. (be를 알맞은 형태로, 현재)",
     "answers": [
      "are"
     ],
     "explanation": "B(my sisters)에 맞춰 are예요."
    },
    {
     "id": "m3-g09-sa10",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "Wear a coat so that you ___ catch a cold. (will not을 줄인 형태로)",
     "answers": [
      "won't"
     ],
     "explanation": "so that + 주어 + won't(will not)예요."
    },
    {
     "id": "m3-g09-wr01",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "교통이 너무 막혀서 우리는 회의에 늦었다.",
     "hint": "the traffic, so heavy, that, late for the meeting",
     "modelAnswers": [
      "The traffic was so heavy that we were late for the meeting.",
      "The traffic was so bad that we were late for the meeting."
     ],
     "explanation": "so + 형용사 + that이에요."
    },
    {
     "id": "m3-g09-wr02",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "그것은 정말 맛있는 피자여서 우리는 한 판 더 주문했다.",
     "hint": "such, a delicious pizza, that, order another one",
     "modelAnswers": [
      "It was such a delicious pizza that we ordered another one.",
      "It was such delicious pizza that we ordered another one."
     ],
     "explanation": "such + a + 형용사 + 명사 + that이에요."
    },
    {
     "id": "m3-g09-wr03",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "그는 더 잘 보기 위해 앞줄에 앉았다.",
     "hint": "sit in the front row, so that, could, see better",
     "modelAnswers": [
      "He sat in the front row so that he could see better.",
      "He sat in the front row so he could see better.",
      "He sat in the front so that he could see better."
     ],
     "explanation": "목적은 so that + 주어 + could예요."
    },
    {
     "id": "m3-g09-wr04",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "비가 왔지만 우리는 밖에 나갔다.",
     "hint": "though, rain, go out",
     "modelAnswers": [
      "Though it rained, we went out.",
      "Although it rained, we went out.",
      "Though it was raining, we went out.",
      "We went out though it rained.",
      "Although it was raining, we went out."
     ],
     "explanation": "though(although) + 주어 + 동사예요."
    },
    {
     "id": "m3-g09-wr05",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "이 식당은 값이 쌀 뿐만 아니라 깨끗하기도 하다.",
     "hint": "not only, but also, cheap, clean",
     "modelAnswers": [
      "This restaurant is not only cheap but also clean."
     ],
     "explanation": "not only A but also B예요."
    },
    {
     "id": "m3-g09-wr06",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "그 호텔에는 수영장도 헬스장도 없었다.",
     "hint": "neither, nor, a pool, a gym",
     "modelAnswers": [
      "The hotel had neither a pool nor a gym.",
      "The hotel had neither a swimming pool nor a gym."
     ],
     "explanation": "neither A nor B예요."
    },
    {
     "id": "m3-g09-wr07",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "그 노래는 너무 쉬워서 아이들도 따라 부를 수 있었다.",
     "hint": "so easy, that, even children, could sing along",
     "modelAnswers": [
      "The song was so easy that even children could sing along.",
      "The song was so easy that even kids could sing along.",
      "The song was so easy that even children could sing it."
     ],
     "explanation": "so + 형용사 + that + 주어 + could예요."
    },
    {
     "id": "m3-g09-wr08",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "식물들이 잘 자랄 수 있도록 매일 물을 줘라.",
     "hint": "water the plants, every day, so that, can grow well",
     "modelAnswers": [
      "Water the plants every day so that they can grow well.",
      "Water the plants every day so that they grow well.",
      "Water the plants every day so they can grow well."
     ],
     "explanation": "목적은 so that + 주어 + can이에요."
    },
    {
     "id": "m3-g09-wr09",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "내 남동생뿐만 아니라 내 부모님도 축구를 좋아하신다.",
     "hint": "not only, but also, my brother, my parents, like soccer",
     "modelAnswers": [
      "Not only my brother but also my parents like soccer."
     ],
     "explanation": "B(my parents)에 맞춰 like예요."
    },
    {
     "id": "m3-g09-wr10",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "비록 그 방은 작았지만, 매우 편안했다.",
     "hint": "although, the room, small, comfortable",
     "modelAnswers": [
      "Although the room was small, it was very comfortable.",
      "Though the room was small, it was very comfortable.",
      "The room was very comfortable although it was small.",
      "The room was very comfortable though it was small."
     ],
     "explanation": "although + 주어 + 동사예요."
    }
   ]
  },
  "m3-g10": {
   "id": "m3-g10",
   "grade": "중3",
   "order": 10,
   "title": "수동태 심화",
   "topics": [
    "조동사 + be + 과거분사",
    "4형식 수동태 (사람 주어, 물건 주어 + to/for)",
    "5형식 수동태 (목적격보어는 그대로)",
    "사역·지각동사의 수동태 (동사원형 → to부정사)"
   ],
   "concept": {
    "summary": "조동사가 있는 문장, 목적어가 둘인 문장(4형식), 목적격보어가 있는 문장(5형식)도 수동태로 바꿀 수 있어요.",
    "points": [
     "조동사 수동태: 조동사 + be + 과거분사 → The work must be finished today. / Stars can be seen at night.",
     "4형식(give, teach, send, show) 수동태는 두 가지: 사람 주어 → I was given a book by him. / 물건 주어 → A book was given to me by him.",
     "물건이 주어일 때 사람 앞에는 to(give, send, teach, show) 또는 for(make, buy, cook)를 써요 → A cake was made for me.",
     "5형식 수동태: 목적격보어는 be + 과거분사 뒤에 그대로 → He was called a hero. / She was told to wait.",
     "사역동사 make·지각동사 see, hear의 수동태에서는 동사원형이 to부정사가 돼요 → He was made to clean the room. / She was seen to enter the building."
    ],
    "examples": [
     {
      "en": "This rule should be followed by everyone.",
      "ko": "이 규칙은 모두에게 지켜져야 한다."
     },
     {
      "en": "I was given a watch by my uncle.",
      "ko": "나는 삼촌에게서 시계를 받았다."
     },
     {
      "en": "A letter was sent to me by Tom.",
      "ko": "편지 한 통이 Tom에 의해 나에게 보내졌다."
     },
     {
      "en": "The baby was named Hana.",
      "ko": "그 아기는 하나라고 이름 지어졌다."
     },
     {
      "en": "He was made to wait for an hour.",
      "ko": "그는 한 시간 동안 기다려야 했다."
     }
    ]
   },
   "questions": [
    {
     "id": "m3-g10-mc01",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "The work must ___ by tomorrow.",
     "options": [
      "be finished",
      "finish",
      "finished",
      "be finishing"
     ],
     "answer": 0,
     "explanation": "조동사 수동태는 조동사 + be + 과거분사예요."
    },
    {
     "id": "m3-g10-mc02",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "The stars can ___ at night.",
     "options": [
      "see",
      "be seen",
      "seen",
      "be seeing"
     ],
     "answer": 1,
     "explanation": "별은 '보이는' 것이라 can be seen이에요."
    },
    {
     "id": "m3-g10-mc03",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "I ___ a present by my aunt.",
     "options": [
      "gave",
      "was giving",
      "was given",
      "given"
     ],
     "answer": 2,
     "explanation": "4형식 수동태에서 사람이 주어면 be + given + 물건이에요."
    },
    {
     "id": "m3-g10-mc04",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "A present was given ___ me by my aunt.",
     "options": [
      "for",
      "of",
      "with",
      "to"
     ],
     "answer": 3,
     "explanation": "give는 물건이 주어일 때 사람 앞에 to를 써요."
    },
    {
     "id": "m3-g10-mc05",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "A cake was made ___ me by my mom.",
     "options": [
      "for",
      "to",
      "of",
      "with"
     ],
     "answer": 0,
     "explanation": "make는 물건이 주어일 때 사람 앞에 for를 써요."
    },
    {
     "id": "m3-g10-mc06",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "He was called 'Little Prince' ___ his friends.",
     "options": [
      "to",
      "by",
      "for",
      "with"
     ],
     "answer": 1,
     "explanation": "행동을 한 사람 앞에는 by예요. 목적격보어는 그대로 남아요."
    },
    {
     "id": "m3-g10-mc07",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "He was made ___ the room by his mother.",
     "options": [
      "clean",
      "cleaning",
      "to clean",
      "cleaned"
     ],
     "answer": 2,
     "explanation": "사역동사 make의 수동태에서는 동사원형이 to부정사가 돼요."
    },
    {
     "id": "m3-g10-mc08",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "This rule should ___ by everyone.",
     "options": [
      "follow",
      "followed",
      "be following",
      "be followed"
     ],
     "answer": 3,
     "explanation": "조동사 수동태는 should be + 과거분사예요."
    },
    {
     "id": "m3-g10-mc09",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "She was seen ___ the building.",
     "options": [
      "to enter",
      "enter",
      "entered",
      "enters"
     ],
     "answer": 0,
     "explanation": "지각동사 see의 수동태에서는 동사원형이 to부정사가 돼요."
    },
    {
     "id": "m3-g10-mc10",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "The song will ___ by many people.",
     "options": [
      "love",
      "be loved",
      "loved",
      "be loving"
     ],
     "answer": 1,
     "explanation": "조동사 수동태는 will be + 과거분사예요."
    },
    {
     "id": "m3-g10-mc11",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "We were told ___ quiet in the library.",
     "options": [
      "be",
      "being",
      "to be",
      "been"
     ],
     "answer": 2,
     "explanation": "tell의 수동태에서 to부정사는 그대로 남아요."
    },
    {
     "id": "m3-g10-mc12",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "English is taught ___ us by Ms. Lee.",
     "options": [
      "for",
      "of",
      "by",
      "to"
     ],
     "answer": 3,
     "explanation": "teach는 물건이 주어일 때 사람 앞에 to를 써요."
    },
    {
     "id": "m3-g10-mc13",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "The baby was named Hana ___ her grandfather.",
     "options": [
      "by",
      "to",
      "of",
      "with"
     ],
     "answer": 0,
     "explanation": "행동을 한 사람 앞에는 by예요."
    },
    {
     "id": "m3-g10-mc14",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "The door must not ___ open.",
     "options": [
      "leave",
      "be left",
      "left",
      "be leaving"
     ],
     "answer": 1,
     "explanation": "조동사 부정 수동태는 must not be + 과거분사예요."
    },
    {
     "id": "m3-g10-mc15",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "We were taught math ___ Mr. Park.",
     "options": [
      "to",
      "for",
      "by",
      "of"
     ],
     "answer": 2,
     "explanation": "가르친 사람 앞에는 by예요."
    },
    {
     "id": "m3-g10-mc16",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "She ___ sad by the news.",
     "options": [
      "made",
      "was making",
      "makes",
      "was made"
     ],
     "answer": 3,
     "explanation": "The news made her sad.의 수동태라 was made예요."
    },
    {
     "id": "m3-g10-mc17",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "Can this machine ___ easily?",
     "options": [
      "be used",
      "use",
      "used",
      "be using"
     ],
     "answer": 0,
     "explanation": "기계는 '사용되는' 것이라 can be used예요."
    },
    {
     "id": "m3-g10-mc18",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "The letter was sent ___ my grandmother.",
     "options": [
      "for",
      "to",
      "of",
      "at"
     ],
     "answer": 1,
     "explanation": "send는 물건이 주어일 때 사람 앞에 to를 써요."
    },
    {
     "id": "m3-g10-mc19",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "He was heard ___ a song in his room.",
     "options": [
      "sing",
      "sang",
      "to sing",
      "sung"
     ],
     "answer": 2,
     "explanation": "지각동사 hear의 수동태에서는 동사원형이 to부정사가 돼요."
    },
    {
     "id": "m3-g10-mc20",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "The car should ___ every month.",
     "options": [
      "wash",
      "washed",
      "be washing",
      "be washed"
     ],
     "answer": 3,
     "explanation": "차는 '세차되는' 것이라 should be washed예요."
    },
    {
     "id": "m3-g10-mc21",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "I was asked ___ a speech.",
     "options": [
      "to give",
      "give",
      "giving",
      "given"
     ],
     "answer": 0,
     "explanation": "ask의 수동태에서 to부정사는 그대로 남아요."
    },
    {
     "id": "m3-g10-mc22",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "Some cookies were bought ___ the children.",
     "options": [
      "to",
      "for",
      "of",
      "with"
     ],
     "answer": 1,
     "explanation": "buy는 물건이 주어일 때 사람 앞에 for를 써요."
    },
    {
     "id": "m3-g10-mc23",
     "type": "mc",
     "instruction": "다음 문장의 사람(me)을 주어로 하여 수동태로 바르게 바꾼 것을 고르세요.\nMy uncle gave me a watch.",
     "text": "",
     "options": [
      "I was gave a watch by my uncle.",
      "I given a watch by my uncle.",
      "I was given a watch by my uncle.",
      "I was given a watch to my uncle."
     ],
     "answer": 2,
     "explanation": "사람(me)을 주어로 하면 I was given + 물건 + by ~예요."
    },
    {
     "id": "m3-g10-mc24",
     "type": "mc",
     "instruction": "다음 문장의 물건(a watch)을 주어로 하여 수동태로 바르게 바꾼 것을 고르세요.\nMy uncle gave me a watch.",
     "text": "",
     "options": [
      "A watch was given for me by my uncle.",
      "A watch was given me to my uncle.",
      "A watch gave to me by my uncle.",
      "A watch was given to me by my uncle."
     ],
     "answer": 3,
     "explanation": "물건을 주어로 하면 give는 사람 앞에 to를 써요."
    },
    {
     "id": "m3-g10-mc25",
     "type": "mc",
     "instruction": "다음 문장을 수동태로 바르게 바꾼 것을 고르세요.\nYou must finish the work today.",
     "text": "",
     "options": [
      "The work must be finished today.",
      "The work must finished today.",
      "The work must is finished today.",
      "The work must be finish today."
     ],
     "answer": 0,
     "explanation": "조동사 수동태는 must be + 과거분사예요."
    },
    {
     "id": "m3-g10-mc26",
     "type": "mc",
     "instruction": "다음 문장을 수동태로 바르게 바꾼 것을 고르세요.\nThey made him wait for an hour.",
     "text": "",
     "options": [
      "He was made wait for an hour.",
      "He was made to wait for an hour.",
      "He was made waiting for an hour.",
      "He made to wait for an hour."
     ],
     "answer": 1,
     "explanation": "사역동사 make의 수동태에서는 동사원형이 to부정사가 돼요."
    },
    {
     "id": "m3-g10-mc27",
     "type": "mc",
     "instruction": "다음 중 어법상 틀린 문장을 고르세요.",
     "text": "",
     "options": [
      "The window can be opened easily.",
      "I was told to wait here.",
      "The window can opened easily.",
      "He was called a hero by the people."
     ],
     "answer": 2,
     "explanation": "조동사 수동태는 can be + 과거분사라서 can be opened가 맞아요."
    },
    {
     "id": "m3-g10-mc28",
     "type": "mc",
     "instruction": "다음 중 어법상 틀린 문장을 고르세요.",
     "text": "",
     "options": [
      "She was made to clean the kitchen.",
      "The kitchen was cleaned by her.",
      "The kitchen must be cleaned.",
      "She was made clean the kitchen."
     ],
     "answer": 3,
     "explanation": "make의 수동태에서는 to부정사라서 was made to clean이 맞아요."
    },
    {
     "id": "m3-g10-mc29",
     "type": "mc",
     "instruction": "'그 소식은 곧 발표될 것이다.'를 바르게 영작한 것을 고르세요.",
     "text": "",
     "options": [
      "The news will be announced soon.",
      "The news will announced soon.",
      "The news will be announce soon.",
      "The news is will be announced soon."
     ],
     "answer": 0,
     "explanation": "조동사 수동태는 will be + 과거분사예요."
    },
    {
     "id": "m3-g10-mc30",
     "type": "mc",
     "instruction": "'그는 친구들에게 천재라고 불린다.'를 바르게 영작한 것을 고르세요.",
     "text": "",
     "options": [
      "He calls a genius by his friends.",
      "He is called a genius by his friends.",
      "He is calling a genius by his friends.",
      "He is called to a genius by his friends."
     ],
     "answer": 1,
     "explanation": "5형식 수동태는 be + 과거분사 + 목적격보어(a genius)예요."
    },
    {
     "id": "m3-g10-sa01",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "The dishes must ___ washed now. (be)",
     "answers": [
      "be"
     ],
     "explanation": "조동사 뒤에는 be + 과거분사예요."
    },
    {
     "id": "m3-g10-sa02",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "I was given a book ___ my teacher. (알맞은 전치사)",
     "answers": [
      "by"
     ],
     "explanation": "행동을 한 사람 앞에는 by예요."
    },
    {
     "id": "m3-g10-sa03",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "A letter was written ___ me by Tom. (알맞은 전치사)",
     "answers": [
      "to"
     ],
     "explanation": "write는 물건이 주어일 때 사람 앞에 to를 써요."
    },
    {
     "id": "m3-g10-sa04",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "He was made ___ the window. (close)",
     "answers": [
      "to close"
     ],
     "explanation": "make의 수동태에서는 to부정사예요."
    },
    {
     "id": "m3-g10-sa05",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "This book can ___ read by children. (be)",
     "answers": [
      "be"
     ],
     "explanation": "조동사 뒤에는 be + 과거분사예요."
    },
    {
     "id": "m3-g10-sa06",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "She is called Queen ___ her fans. (알맞은 전치사)",
     "answers": [
      "by"
     ],
     "explanation": "행동을 한 사람 앞에는 by예요."
    },
    {
     "id": "m3-g10-sa07",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "A birthday card was chosen ___ me by my sister. (알맞은 전치사)",
     "answers": [
      "for"
     ],
     "explanation": "choose는 물건이 주어일 때 사람 앞에 for를 써요."
    },
    {
     "id": "m3-g10-sa08",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "The students were told ___ their names. (write)",
     "answers": [
      "to write"
     ],
     "explanation": "tell의 수동태에서 to부정사는 그대로 남아요."
    },
    {
     "id": "m3-g10-sa09",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "The problem will ___ solved soon. (be)",
     "answers": [
      "be"
     ],
     "explanation": "조동사 뒤에는 be + 과거분사예요."
    },
    {
     "id": "m3-g10-sa10",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "He was seen ___ the bus. (get on)",
     "answers": [
      "to get on",
      "getting on"
     ],
     "explanation": "지각동사 see의 수동태에서는 to부정사(또는 -ing)예요."
    },
    {
     "id": "m3-g10-wr01",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "그 숙제는 금요일까지 제출되어야 한다.",
     "hint": "the homework, must, hand in, by Friday",
     "modelAnswers": [
      "The homework must be handed in by Friday.",
      "The homework must be submitted by Friday.",
      "The homework has to be handed in by Friday.",
      "The homework has to be submitted by Friday."
     ],
     "explanation": "조동사 수동태는 must be + 과거분사예요."
    },
    {
     "id": "m3-g10-wr02",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "나는 할머니에게서 용돈을 받았다. (사람 주어 수동태)",
     "hint": "give, pocket money, by my grandmother",
     "modelAnswers": [
      "I was given pocket money by my grandmother.",
      "I was given pocket money by my grandma.",
      "I was given some pocket money by my grandmother.",
      "I was given some pocket money by my grandma."
     ],
     "explanation": "사람이 주어인 4형식 수동태예요."
    },
    {
     "id": "m3-g10-wr03",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "그 상은 교장 선생님에 의해 그녀에게 주어졌다.",
     "hint": "the prize, give, to her, by the principal",
     "modelAnswers": [
      "The prize was given to her by the principal.",
      "The award was given to her by the principal."
     ],
     "explanation": "물건이 주어면 give는 사람 앞에 to예요."
    },
    {
     "id": "m3-g10-wr04",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "이 사진들은 인터넷에서 찾을 수 있다. (수동태로)",
     "hint": "these pictures, can, find, on the Internet",
     "modelAnswers": [
      "These pictures can be found on the Internet.",
      "These pictures can be found on the internet.",
      "These photos can be found on the Internet.",
      "These photos can be found on the internet."
     ],
     "explanation": "조동사 수동태는 can be + 과거분사예요."
    },
    {
     "id": "m3-g10-wr05",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "그 학생들은 선생님 때문에 교실에 남아야 했다. (make의 수동태로)",
     "hint": "make, stay in the classroom, by the teacher",
     "modelAnswers": [
      "The students were made to stay in the classroom by the teacher.",
      "The students were made to stay in the classroom by their teacher."
     ],
     "explanation": "make의 수동태는 be made + to부정사예요."
    },
    {
     "id": "m3-g10-wr06",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "그는 반 친구들에 의해 반장으로 뽑혔다.",
     "hint": "elect, class president, by his classmates",
     "modelAnswers": [
      "He was elected class president by his classmates.",
      "He was elected class leader by his classmates."
     ],
     "explanation": "5형식 수동태는 be + 과거분사 + 목적격보어예요."
    },
    {
     "id": "m3-g10-wr07",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "그 선수들은 일찍 자라는 말을 들었다. (수동태로)",
     "hint": "tell, go to bed early",
     "modelAnswers": [
      "The players were told to go to bed early.",
      "The players were told to sleep early."
     ],
     "explanation": "tell의 수동태는 be told + to부정사예요."
    },
    {
     "id": "m3-g10-wr08",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "그 식물은 일주일에 한 번 물을 줘야 한다. (수동태로)",
     "hint": "the plant, should, water, once a week",
     "modelAnswers": [
      "The plant should be watered once a week.",
      "The plant must be watered once a week."
     ],
     "explanation": "조동사 수동태는 should be + 과거분사예요."
    },
    {
     "id": "m3-g10-wr09",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "푸짐한 식사가 할머니에 의해 손님들을 위해 요리되었다.",
     "hint": "a big meal, cook, for the guests, by my grandmother",
     "modelAnswers": [
      "A big meal was cooked for the guests by my grandmother.",
      "A big meal was cooked for the guests by my grandma."
     ],
     "explanation": "cook은 물건이 주어일 때 사람 앞에 for예요."
    },
    {
     "id": "m3-g10-wr10",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "그 경기는 비 때문에 취소될 것이다.",
     "hint": "the game, will, cancel, because of the rain",
     "modelAnswers": [
      "The game will be canceled because of the rain.",
      "The game will be cancelled because of the rain.",
      "The match will be canceled because of the rain.",
      "The match will be cancelled because of the rain."
     ],
     "explanation": "조동사 수동태는 will be + 과거분사예요."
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
     "korean": "우리 엄마와 나는 지금 부엌에 있다.",
     "hint": "My mom and I, in the kitchen, now",
     "modelAnswers": [
      "My mom and I are in the kitchen now.",
      "My mother and I are in the kitchen now.",
      "Now my mom and I are in the kitchen."
     ],
     "explanation": "My mom and I는 두 사람(복수)이라서 are를 써요.",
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
     "text": "Jisu's parents ___ in a bank.",
     "options": [
      "works",
      "work",
      "working",
      "is work"
     ],
     "answer": 1,
     "explanation": "주어는 Jisu가 아니라 Jisu's parents(지수의 부모님, 복수)라서 work예요.",
     "trap": "Jisu's를 보고 주어를 Jisu(단수)로 착각해 works 고르기"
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
      "Our teacher gives us a lot of homeworks.",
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
     "text": "My dad bought ___ used car. (알맞은 관사)",
     "answers": [
      "a"
     ],
     "explanation": "used는 u로 시작하지만 [유] 소리라서 a를 써요.",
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
     "korean": "나는 오늘 종이 세 장이 필요하다.",
     "hint": "need, three sheets of paper, today",
     "modelAnswers": [
      "I need three sheets of paper today.",
      "Today I need three sheets of paper."
     ],
     "explanation": "paper는 셀 수 없어서 sheet(장)를 복수로 세요. three sheets of paper가 맞아요.",
     "trap": "three sheets of papers처럼 paper에 -s 붙이기, three sheet 쓰기"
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
      "There ___ many students on the bus.",
      "There ___ a little time before the movie starts.",
      "There ___ some eggs in the fridge."
     ],
     "answer": 2,
     "explanation": "a little 뒤의 time은 셀 수 없어서 is예요. 나머지는 복수 명사라 are예요.",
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
      "My mom puts a few salt in the soup."
     ],
     "answer": 3,
     "explanation": "salt는 셀 수 없는 명사라서 a few가 아니라 a little을 써요.",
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
      "My aunt is a good dancer.",
      "She dances well.",
      "My brother draws pictures good.",
      "The pizza here is really good."
     ],
     "answer": 2,
     "explanation": "draws(동사)를 꾸미는 말은 부사라서 good이 아니라 well을 써요.",
     "trap": "'잘'이라는 뜻이라 형용사 good을 동사 뒤에 쓰기"
    },
    {
     "id": "m1-g05-amc10",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "A few students ___ absent today.",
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
     "korean": "내 필통에는 펜이 몇 개 있다.",
     "hint": "There, a few, pens, my pencil case",
     "modelAnswers": [
      "There are a few pens in my pencil case.",
      "I have a few pens in my pencil case."
     ],
     "explanation": "pens는 셀 수 있는 명사의 복수라서 a few를 써요.",
     "trap": "a little pens처럼 쓰기"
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
      "They are geting off the bus."
     ],
     "answer": 1,
     "explanation": "Look!이 있고 지금 눈이 오는 중이라 진행형이 맞아요. have(가지다)·know는 진행형을 쓰지 않고, get은 getting이에요.",
     "trap": "have(가지다)·know를 진행형으로 쓰기, get의 t를 안 겹치기"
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
     "text": "My parents ___ breakfast at the moment. (not, have, 현재진행형으로)",
     "answers": [
      "aren't having",
      "are not having"
     ],
     "explanation": "'먹다'라는 뜻의 have는 진행형으로 쓸 수 있어요. My parents는 복수라 aren't having이에요.",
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
     "text": "___ your grandparents tired after the trip?",
     "options": [
      "Did",
      "Were",
      "Was",
      "Do"
     ],
     "answer": 1,
     "explanation": "tired(피곤한)는 형용사라 be동사 문장이에요. 과거이고 your grandparents가 복수라 Were예요.",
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
     "explanation": "cut은 과거형도 cut이에요. put도 과거형이 put이라서 I put my bag on the desk yesterday.는 맞아요.",
     "trap": "put을 현재형으로 생각해 틀렸다고 고르기, cut에 -ed 붙이기"
    },
    {
     "id": "m1-g07-amc09",
     "type": "mc",
     "instruction": "다음 문장을 부정문으로 바르게 바꾼 것을 고르세요.\nShe bought a new hat last week.",
     "text": "",
     "options": [
      "She didn't bought a new hat last week.",
      "She didn't buy a new hat last week.",
      "She wasn't buy a new hat last week.",
      "She doesn't buy a new hat last week."
     ],
     "answer": 1,
     "explanation": "과거 부정은 didn't + 동사원형이라 bought가 buy로 바뀌어요.",
     "trap": "didn't 뒤에 과거형 bought를 그대로 두기, wasn't 쓰기"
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
     "korean": "너는 어젯밤에 그 편지를 읽었니?",
     "hint": "read, the letter, last night",
     "modelAnswers": [
      "Did you read the letter last night?"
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
     "text": "My brother ___ drive a car next year. (can과 같은 뜻, will을 써서)",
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
      "How ___ you usually spend your weekends?",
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
     "korean": "너는 어제 왜 그렇게 바빴니?",
     "hint": "Why, so busy, yesterday",
     "modelAnswers": [
      "Why were you so busy yesterday?"
     ],
     "explanation": "busy는 형용사라서 be동사 문장이에요. 과거이고 you라서 were예요.",
     "trap": "Why did you busy ~?처럼 did 쓰기"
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
  },
  "m2-g01": {
   "unitId": "m2-g01",
   "level": "advanced",
   "grade": "중2",
   "title": "to부정사 · 고난이도",
   "questions": [
    {
     "id": "m2-g01-amc01",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "It is not easy ___ a new language in a short time.",
     "options": [
      "to learn",
      "learn",
      "learned",
      "to learning"
     ],
     "answer": 0,
     "explanation": "가주어 It이 앞에 있으면 진짜 주어는 뒤의 to부정사(to learn)예요. to 뒤에는 동사원형이에요.",
     "trap": "가주어 It 뒤의 진주어 모양 헷갈리기, to + -ing"
    },
    {
     "id": "m2-g01-amc02",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "It's so hot today. I want ___.",
     "options": [
      "something cold to drink",
      "cold something to drink",
      "something to cold drink",
      "something cold drink"
     ],
     "answer": 0,
     "explanation": "-thing으로 끝나는 말은 형용사가 뒤에, to부정사는 그다음에 와요: something cold to drink.",
     "trap": "형용사를 something 앞에 두기"
    },
    {
     "id": "m2-g01-amc03",
     "type": "mc",
     "instruction": "다음 중 어법상 틀린 문장을 고르세요.",
     "text": "",
     "options": [
      "She decided to study abroad.",
      "They hope winning the contest this year.",
      "Her goal is to read fifty books this year.",
      "He saved his allowance to buy a new game."
     ],
     "answer": 1,
     "explanation": "hope 뒤에는 to부정사가 와서 hope to win이에요. 나머지는 모두 맞는 문장이에요.",
     "trap": "hope 뒤에 동명사 쓰기"
    },
    {
     "id": "m2-g01-amc04",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "It was too late, so I decided ___ to the party.",
     "options": [
      "not to go",
      "to go not",
      "not going",
      "don't go"
     ],
     "answer": 0,
     "explanation": "to부정사의 부정은 to 앞에 not을 써요: not to go.",
     "trap": "not을 to 뒤에 쓰거나 don't 쓰기"
    },
    {
     "id": "m2-g01-amc05",
     "type": "mc",
     "instruction": "to부정사의 쓰임이 나머지 셋과 다른 것을 고르세요.",
     "text": "",
     "options": [
      "We had no time to rest yesterday.",
      "She has no friends to help her.",
      "Do you have anything to read on the train?",
      "Mina turned on the light to find her glasses."
     ],
     "answer": 3,
     "explanation": "안경을 '찾기 위해' 불을 켠 것은 부사적 용법(목적)이에요. 나머지는 앞의 명사를 꾸미는 형용사적 용법이에요.",
     "trap": "to부정사가 모두 같은 쓰임이라고 생각하기"
    },
    {
     "id": "m2-g01-amc06",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "I don't know ___ next. Can you help me?",
     "options": [
      "what to do",
      "what do",
      "to do what",
      "what doing"
     ],
     "answer": 0,
     "explanation": "'무엇을 ~할지'는 의문사 + to부정사로 what to do예요.",
     "trap": "what 뒤에 동사원형만 쓰기"
    },
    {
     "id": "m2-g01-amc07",
     "type": "mc",
     "instruction": "to부정사가 '~하기 위해'(목적)의 뜻으로 쓰인 것을 고르세요.",
     "text": "",
     "options": [
      "I want to be a doctor.",
      "She saved money to buy a bike.",
      "It's time to go home.",
      "My dream is to travel the world."
     ],
     "answer": 1,
     "explanation": "자전거를 '사기 위해' 돈을 모았으니 목적이에요. 나머지는 '~하는 것'(명사적)이나 '~할'(형용사적)이에요.",
     "trap": "모든 to부정사를 '~하기 위해'로 해석하기"
    },
    {
     "id": "m2-g01-amc08",
     "type": "mc",
     "instruction": "다음 중 어법상 올바른 문장을 고르세요.",
     "text": "",
     "options": [
      "To exercise every day are good for your health.",
      "To exercise every day is good for your health.",
      "To exercising every day is good for your health.",
      "It is good for your health exercise every day."
     ],
     "answer": 1,
     "explanation": "to부정사 주어는 하나로 보아 is를 써요. day에 속아 are를 쓰지 마세요.",
     "trap": "to부정사 주어에 복수 동사 쓰기"
    },
    {
     "id": "m2-g01-amc09",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "We were sad ___ goodbye to our teacher.",
     "options": [
      "to say",
      "say",
      "to saying",
      "said"
     ],
     "answer": 0,
     "explanation": "감정(sad) 뒤의 to부정사는 '~해서'라는 원인이에요. to 뒤에는 동사원형 say예요.",
     "trap": "감정 형용사 뒤에 to + -ing 쓰기"
    },
    {
     "id": "m2-g01-amc10",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "We couldn't decide ___ for our trip.",
     "options": [
      "where to go",
      "where going",
      "to go where",
      "where go"
     ],
     "answer": 0,
     "explanation": "'어디로 ~할지'는 where to go예요. 의문사 바로 뒤에 to부정사가 와요.",
     "trap": "의문사 뒤에 동사원형이나 -ing 쓰기"
    },
    {
     "id": "m2-g01-amc11",
     "type": "mc",
     "instruction": "다음 문장과 뜻이 같은 것을 고르세요.\nTo ride a bike without a helmet is dangerous.",
     "text": "",
     "options": [
      "It is dangerous to ride a bike without a helmet.",
      "It is dangerous ride a bike without a helmet.",
      "That is dangerous to ride a bike without a helmet.",
      "It is dangerous to riding a bike without a helmet."
     ],
     "answer": 0,
     "explanation": "가주어는 It만 쓸 수 있어요(That ✗). 진짜 주어 to ride는 뒤로 보내요.",
     "trap": "가주어 자리에 That 쓰기, to 빼기"
    },
    {
     "id": "m2-g01-amc12",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "He promised ___ me with my homework.",
     "options": [
      "to help",
      "helping",
      "help",
      "to helping"
     ],
     "answer": 0,
     "explanation": "promise 뒤에는 to부정사가 와요: promised to help.",
     "trap": "promise 뒤에 동명사 쓰기"
    },
    {
     "id": "m2-g01-asa01",
     "type": "short",
     "instruction": "괄호 안의 말을 이용해 '~하기 위해'의 뜻이 되도록 빈칸에 쓰세요.",
     "text": "I went to the bakery ___ some bread. (buy)",
     "answers": [
      "to buy",
      "in order to buy"
     ],
     "explanation": "'빵을 사기 위해' 갔으니 목적의 to부정사 to buy예요.",
     "trap": "buying이나 for buy 쓰기"
    },
    {
     "id": "m2-g01-asa02",
     "type": "short",
     "instruction": "괄호 안의 말을 바르게 배열해 빈칸에 쓰세요.",
     "text": "Could you tell me ___ to the bus stop? (get, to, how)",
     "answers": [
      "how to get"
     ],
     "explanation": "'~하는 방법'은 how to + 동사원형이에요.",
     "trap": "to how get처럼 순서 바꾸기"
    },
    {
     "id": "m2-g01-asa03",
     "type": "short",
     "instruction": "괄호 안의 말을 바르게 배열해 빈칸에 쓰세요.",
     "text": "Do you have ___? (to, anything, read, interesting)",
     "answers": [
      "anything interesting to read"
     ],
     "explanation": "-thing 뒤에 형용사, 그다음 to부정사 순서예요.",
     "trap": "interesting을 anything 앞에 두기"
    },
    {
     "id": "m2-g01-asa04",
     "type": "short",
     "instruction": "빈칸에 알맞은 한 단어를 쓰세요.",
     "text": "___ is fun to play soccer with friends.",
     "answers": [
      "It"
     ],
     "explanation": "진짜 주어 to play ~가 뒤에 있으니 앞에는 가주어 It을 써요.",
     "trap": "This나 That 쓰기"
    },
    {
     "id": "m2-g01-awr01",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "나는 내일 입을 것이 없다.",
     "hint": "nothing, wear, tomorrow",
     "modelAnswers": [
      "I have nothing to wear tomorrow.",
      "I don't have anything to wear tomorrow.",
      "I do not have anything to wear tomorrow."
     ],
     "explanation": "'입을 것'은 nothing to wear처럼 명사 뒤에 to부정사를 써요.",
     "trap": "to wear를 nothing 앞에 두기"
    },
    {
     "id": "m2-g01-awr02",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "우리는 그 선물을 받고 기뻤다.",
     "hint": "happy, get, the gift",
     "modelAnswers": [
      "We were happy to get the gift.",
      "We were happy to receive the gift."
     ],
     "explanation": "감정의 원인 '~해서'는 감정 형용사 뒤에 to부정사예요.",
     "trap": "happy getting 쓰기"
    },
    {
     "id": "m2-g01-awr03",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "외국어를 배우는 것은 쉽지 않다.",
     "hint": "it, easy, learn, a foreign language",
     "modelAnswers": [
      "It is not easy to learn a foreign language.",
      "It isn't easy to learn a foreign language.",
      "It's not easy to learn a foreign language."
     ],
     "explanation": "가주어 It을 앞에 두고 진짜 주어 to learn ~을 뒤로 보내요.",
     "trap": "It is not easy learn 쓰기"
    },
    {
     "id": "m2-g01-awr04",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "나는 어느 것을 골라야 할지 몰랐다.",
     "hint": "know, which one, choose",
     "modelAnswers": [
      "I didn't know which one to choose.",
      "I did not know which one to choose."
     ],
     "explanation": "'어느 것을 ~할지'는 which one to + 동사원형이에요. 과거라서 didn't know예요.",
     "trap": "which one choose, don't know 쓰기"
    }
   ]
  },
  "m2-g02": {
   "unitId": "m2-g02",
   "level": "advanced",
   "grade": "중2",
   "title": "동명사 · 고난이도",
   "questions": [
    {
     "id": "m2-g02-amc01",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "Watching movies with friends ___ my favorite thing to do.",
     "options": [
      "is",
      "are",
      "be",
      "am"
     ],
     "answer": 0,
     "explanation": "동명사 주어(Watching ~)는 하나로 보아 is예요. movies·friends에 속지 마세요.",
     "trap": "가까운 복수 명사에 맞춰 are 쓰기"
    },
    {
     "id": "m2-g02-amc02",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "Would you mind ___ your bag from this seat?",
     "options": [
      "moving",
      "to move",
      "move",
      "moved"
     ],
     "answer": 0,
     "explanation": "mind 뒤에는 동명사가 와요: mind moving.",
     "trap": "mind 뒤에 to부정사 쓰기"
    },
    {
     "id": "m2-g02-amc03",
     "type": "mc",
     "instruction": "다음 중 어법상 틀린 문장을 고르세요.",
     "text": "",
     "options": [
      "She finished painting the fence.",
      "He gave up eating fast food.",
      "We decided going on a picnic.",
      "They kept talking during the movie."
     ],
     "answer": 2,
     "explanation": "decide 뒤에는 to부정사가 와서 decided to go예요.",
     "trap": "decide 뒤에 동명사 쓰기"
    },
    {
     "id": "m2-g02-amc04",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "Thank you for ___ me to your party.",
     "options": [
      "inviting",
      "invite",
      "to invite",
      "invited"
     ],
     "answer": 0,
     "explanation": "전치사 for 뒤에는 동명사 inviting이에요.",
     "trap": "전치사 뒤에 동사원형이나 to부정사 쓰기"
    },
    {
     "id": "m2-g02-amc05",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "Let's go ___ at the lake this weekend.",
     "options": [
      "fishing",
      "fish",
      "to fishing",
      "fished"
     ],
     "answer": 0,
     "explanation": "'~하러 가다'는 go + -ing로 go fishing이에요.",
     "trap": "go to fishing처럼 to 넣기"
    },
    {
     "id": "m2-g02-amc06",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "I was walking home. When I saw a cute cat, I stopped ___ a picture of it.",
     "options": [
      "to take",
      "taking",
      "take",
      "took"
     ],
     "answer": 0,
     "explanation": "걷다가 사진을 '찍으려고' 멈췄으니 stop to take예요. stop taking은 찍던 것을 멈추는 거예요.",
     "trap": "stop 뒤에 늘 동명사 쓰기"
    },
    {
     "id": "m2-g02-amc07",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "Please remember ___ your notebook tomorrow.",
     "options": [
      "to bring",
      "bringing",
      "bring",
      "brought"
     ],
     "answer": 0,
     "explanation": "앞으로 '할 일'을 기억하는 것은 remember to예요. remember -ing는 지난 일을 기억하는 거예요.",
     "trap": "remember 뒤에 늘 동명사 쓰기"
    },
    {
     "id": "m2-g02-amc08",
     "type": "mc",
     "instruction": "다음 중 어법상 올바른 문장을 고르세요.",
     "text": "",
     "options": [
      "My brother is interested in to make robots.",
      "My brother is interested in making robots.",
      "My brother is interested in make robots.",
      "My brother is interesting in making robots."
     ],
     "answer": 1,
     "explanation": "전치사 in 뒤에는 동명사 making, 사람이 흥미를 느끼면 interested예요.",
     "trap": "전치사 뒤 to부정사, interesting 쓰기"
    },
    {
     "id": "m2-g02-amc09",
     "type": "mc",
     "instruction": "빈칸에 go를 알맞은 모양으로 넣을 때, 모양이 나머지 셋과 다른 것을 고르세요.",
     "text": "",
     "options": [
      "I enjoy ___ to concerts.",
      "She is afraid of ___ out at night.",
      "How about ___ to the movies?",
      "We hope ___ to Jeju next year."
     ],
     "answer": 3,
     "explanation": "hope 뒤에는 to go, 나머지는 enjoy·전치사(of, about) 뒤라서 going이에요.",
     "trap": "모든 빈칸에 going 쓰기"
    },
    {
     "id": "m2-g02-amc10",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "My brother practices ___ the piano every day.",
     "options": [
      "playing",
      "to play",
      "play",
      "plays"
     ],
     "answer": 0,
     "explanation": "practice 뒤에는 동명사가 와요: practices playing.",
     "trap": "practice 뒤에 to부정사 쓰기"
    },
    {
     "id": "m2-g02-amc11",
     "type": "mc",
     "instruction": "빈칸에 to부정사와 동명사를 둘 다 쓸 수 있는 것을 고르세요.",
     "text": "",
     "options": [
      "I finished ___ the book.",
      "It started ___ heavily.",
      "He wants ___ a pilot.",
      "She avoided ___ him."
     ],
     "answer": 1,
     "explanation": "start는 to rain, raining 둘 다 돼요. finish·avoid는 동명사만, want는 to부정사만 돼요.",
     "trap": "start도 한쪽만 된다고 생각하기"
    },
    {
     "id": "m2-g02-amc12",
     "type": "mc",
     "instruction": "다음 중 어법상 올바른 문장을 고르세요.",
     "text": "",
     "options": [
      "Reading comic books are fun.",
      "Reading comic books is fun.",
      "Read comic books is fun.",
      "To reading comic books is fun."
     ],
     "answer": 1,
     "explanation": "동명사 주어 Reading ~은 하나로 보아 is예요. comic books에 속지 마세요.",
     "trap": "동명사 주어에 복수 동사 쓰기"
    },
    {
     "id": "m2-g02-asa01",
     "type": "short",
     "instruction": "괄호 안의 말을 알맞은 모양으로 바꿔 빈칸에 쓰세요.",
     "text": "My dad gave up ___ last year. (smoke)",
     "answers": [
      "smoking"
     ],
     "explanation": "give up 뒤에는 동명사가 와요. smoke는 e를 빼고 -ing를 붙여요.",
     "trap": "to smoke, smokeing 쓰기"
    },
    {
     "id": "m2-g02-asa02",
     "type": "short",
     "instruction": "괄호 안의 말을 알맞은 모양으로 바꿔 빈칸에 쓰세요.",
     "text": "She left without ___ goodbye. (say)",
     "answers": [
      "saying"
     ],
     "explanation": "전치사 without 뒤에는 동명사 saying이에요.",
     "trap": "without 뒤에 to say 쓰기"
    },
    {
     "id": "m2-g02-asa03",
     "type": "short",
     "instruction": "괄호 안의 말을 알맞은 모양으로 바꿔 빈칸에 쓰세요.",
     "text": "Remember ___ your umbrella tomorrow. It will rain. (bring)",
     "answers": [
      "to bring"
     ],
     "explanation": "내일 '할 일'을 기억하라는 뜻이라 remember to bring이에요.",
     "trap": "remember 뒤에 bringing 쓰기"
    },
    {
     "id": "m2-g02-asa04",
     "type": "short",
     "instruction": "괄호 안의 말을 알맞은 모양으로 바꿔 빈칸에 쓰세요.",
     "text": "I'm sorry for not ___ you earlier. (call)",
     "answers": [
      "calling"
     ],
     "explanation": "전치사 for 뒤 동명사의 부정은 not + -ing예요: for not calling.",
     "trap": "not 뒤에 to call 쓰기"
    },
    {
     "id": "m2-g02-awr01",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "나는 이 책을 다 읽었다.",
     "hint": "finish, read, this book",
     "modelAnswers": [
      "I finished reading this book.",
      "I have finished reading this book.",
      "I've finished reading this book."
     ],
     "explanation": "finish 뒤에는 동명사가 와서 finished reading이에요.",
     "trap": "finished to read 쓰기"
    },
    {
     "id": "m2-g02-awr02",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "나는 지난여름 그 박물관에 갔던 것을 기억한다.",
     "hint": "remember, visit, the museum, last summer",
     "modelAnswers": [
      "I remember visiting the museum last summer.",
      "I remember going to the museum last summer."
     ],
     "explanation": "지난 일을 기억하는 것은 remember + -ing예요.",
     "trap": "remember to visit 쓰기"
    },
    {
     "id": "m2-g02-awr03",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "우리 아빠는 일요일마다 등산하러 가신다.",
     "hint": "go hiking, every Sunday",
     "modelAnswers": [
      "My dad goes hiking every Sunday.",
      "My father goes hiking every Sunday.",
      "Every Sunday, my dad goes hiking."
     ],
     "explanation": "'~하러 가다'는 go + -ing, 아빠는 3인칭 단수라 goes hiking이에요.",
     "trap": "goes to hiking 쓰기"
    },
    {
     "id": "m2-g02-awr04",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "외국어를 공부하는 것은 재미있다.",
     "hint": "studying, foreign languages, fun",
     "modelAnswers": [
      "Studying foreign languages is fun.",
      "Studying a foreign language is fun."
     ],
     "explanation": "동명사 주어는 하나로 보아 is예요.",
     "trap": "languages에 맞춰 are 쓰기"
    }
   ]
  },
  "m2-g03": {
   "unitId": "m2-g03",
   "level": "advanced",
   "grade": "중2",
   "title": "비교 표현 · 고난이도",
   "questions": [
    {
     "id": "m2-g03-amc01",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "My new phone is ___ lighter than my old one.",
     "options": [
      "much",
      "very",
      "more",
      "most"
     ],
     "answer": 0,
     "explanation": "비교급을 강조할 때는 much(훨씬)를 써요. very는 비교급 앞에 못 써요.",
     "trap": "비교급 앞에 very 쓰기"
    },
    {
     "id": "m2-g03-amc02",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "This is one of the ___ in our town.",
     "options": [
      "oldest buildings",
      "oldest building",
      "most oldest buildings",
      "most old building"
     ],
     "answer": 0,
     "explanation": "one of the + 최상급 + 복수 명사예요: the oldest buildings.",
     "trap": "one of 뒤에 단수 명사, most + -est 함께 쓰기"
    },
    {
     "id": "m2-g03-amc03",
     "type": "mc",
     "instruction": "다음 중 어법상 틀린 문장을 고르세요.",
     "text": "",
     "options": [
      "My bag is lighter than yours.",
      "He is more taller than his father.",
      "She runs faster than her brother.",
      "This test was easier than the last one."
     ],
     "answer": 1,
     "explanation": "taller가 이미 비교급이라 more를 또 쓰지 않아요.",
     "trap": "more와 -er을 함께 쓰기"
    },
    {
     "id": "m2-g03-amc04",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "This year's winter is not as ___ as last year's.",
     "options": [
      "cold",
      "colder",
      "coldest",
      "more cold"
     ],
     "answer": 0,
     "explanation": "as와 as 사이에는 원급(cold)이 와요. not이 있어도 같아요.",
     "trap": "not이 있으면 비교급을 쓴다고 생각하기"
    },
    {
     "id": "m2-g03-amc05",
     "type": "mc",
     "instruction": "다음 중 어법상 올바른 문장을 고르세요.",
     "text": "",
     "options": [
      "My English is gooder than before.",
      "My English is better than before.",
      "My English is more good than before.",
      "My English is best than before."
     ],
     "answer": 1,
     "explanation": "good의 비교급은 불규칙 better예요.",
     "trap": "good에 -er이나 more 붙이기"
    },
    {
     "id": "m2-g03-amc06",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "Of the three boys, Minho is ___.",
     "options": [
      "the tallest",
      "the taller",
      "taller",
      "most tall"
     ],
     "answer": 0,
     "explanation": "셋 이상 중에서 '가장'은 the + 최상급이에요.",
     "trap": "셋을 비교할 때 비교급 쓰기"
    },
    {
     "id": "m2-g03-amc07",
     "type": "mc",
     "instruction": "비교급이 둘 다 바르게 짝지어진 것을 고르세요.",
     "text": "",
     "options": [
      "big - biger, happy - happier",
      "hot - hoter, large - larger",
      "thin - thinner, busy - busier",
      "famous - famouser, sad - sadder"
     ],
     "answer": 2,
     "explanation": "thin은 단모음 + 단자음이라 n을 한 번 더, busy는 y를 i로 바꿔 -er이에요.",
     "trap": "자음 두 번 쓰기, -ous 말에 -er 붙이기"
    },
    {
     "id": "m2-g03-amc08",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "The weather today is ___ than yesterday.",
     "options": [
      "worse",
      "badder",
      "more bad",
      "worst"
     ],
     "answer": 0,
     "explanation": "bad의 비교급은 불규칙 worse예요. than이 있으니 최상급 worst는 안 돼요.",
     "trap": "bad에 -er 붙이기, 최상급 쓰기"
    },
    {
     "id": "m2-g03-amc09",
     "type": "mc",
     "instruction": "빈칸에 more를 쓸 수 없는 것을 고르세요.",
     "text": "",
     "options": [
      "This movie is ___ exciting than that one.",
      "He can run ___ fast than me.",
      "She is ___ famous than her sister.",
      "Math is ___ difficult than science."
     ],
     "answer": 1,
     "explanation": "fast는 짧은 말이라 faster예요. 나머지는 긴 말이라 more를 써요.",
     "trap": "모든 비교급에 more 쓰기"
    },
    {
     "id": "m2-g03-amc10",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "I have ___ money than you, so I can't buy it.",
     "options": [
      "less",
      "fewer",
      "little",
      "least"
     ],
     "answer": 0,
     "explanation": "money는 셀 수 없어서 little의 비교급 less예요. than이 있으니 비교급이에요.",
     "trap": "셀 수 없는 명사에 fewer 쓰기"
    },
    {
     "id": "m2-g03-amc11",
     "type": "mc",
     "instruction": "다음 중 어법상 올바른 문장을 고르세요.",
     "text": "",
     "options": [
      "Her voice is as softer as her mother's.",
      "Her voice is as soft as her mother's.",
      "Her voice is so soft as her mother's.",
      "Her voice is as soft than her mother's."
     ],
     "answer": 1,
     "explanation": "as + 원급 + as예요. as 사이에 비교급을 쓰거나 than을 쓰지 않아요.",
     "trap": "as ~ as에 비교급이나 than 섞기"
    },
    {
     "id": "m2-g03-amc12",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "It is one of the ___ places in this city.",
     "options": [
      "most beautiful",
      "beautifulest",
      "most beautifulest",
      "much beautiful"
     ],
     "answer": 0,
     "explanation": "beautiful은 긴 말이라 most beautiful이에요. one of the 뒤에는 최상급이에요.",
     "trap": "beautiful에 -est 붙이기"
    },
    {
     "id": "m2-g03-asa01",
     "type": "short",
     "instruction": "괄호 안의 말을 알맞은 모양으로 바꿔 빈칸에 쓰세요.",
     "text": "My dad is much ___ this week than last week. (busy)",
     "answers": [
      "busier"
     ],
     "explanation": "자음 + y는 y를 i로 바꿔 busier예요. much가 있어도 비교급이에요.",
     "trap": "more busy, busyer 쓰기"
    },
    {
     "id": "m2-g03-asa02",
     "type": "short",
     "instruction": "괄호 안의 말을 알맞은 모양으로 바꿔 빈칸에 쓰세요.",
     "text": "Summer is the ___ season of the year. (hot)",
     "answers": [
      "hottest"
     ],
     "explanation": "hot은 단모음 + 단자음이라 t를 한 번 더 써서 hottest예요.",
     "trap": "hotest 쓰기"
    },
    {
     "id": "m2-g03-asa03",
     "type": "short",
     "instruction": "괄호 안의 말을 알맞은 모양으로 바꿔 빈칸에 쓰세요.",
     "text": "My sister is not as ___ as me. (busy)",
     "answers": [
      "busy"
     ],
     "explanation": "as ~ as 사이에는 원급이라 busy 그대로예요.",
     "trap": "busier로 바꾸기"
    },
    {
     "id": "m2-g03-asa04",
     "type": "short",
     "instruction": "빈칸에 알맞은 한 단어를 쓰세요.",
     "text": "Health is the ___ important thing in life.",
     "answers": [
      "most"
     ],
     "explanation": "important는 긴 말이라 최상급이 the most important예요.",
     "trap": "more나 much 쓰기"
    },
    {
     "id": "m2-g03-awr01",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "내 남동생은 나보다 훨씬 더 빨리 먹는다.",
     "hint": "much, fast, than",
     "modelAnswers": [
      "My brother eats much faster than me.",
      "My brother eats much faster than I do.",
      "My little brother eats much faster than me.",
      "My younger brother eats much faster than me."
     ],
     "explanation": "비교급 강조는 much + faster than이에요.",
     "trap": "very faster, more faster 쓰기"
    },
    {
     "id": "m2-g03-awr02",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "그녀는 우리 반에서 가장 친절한 학생 중 한 명이다.",
     "hint": "one of, kind, student, our class",
     "modelAnswers": [
      "She is one of the kindest students in our class.",
      "She's one of the kindest students in our class."
     ],
     "explanation": "one of the + 최상급 + 복수 명사(students)예요. 반이나 학교 앞에는 in이에요.",
     "trap": "student를 단수로 쓰기"
    },
    {
     "id": "m2-g03-awr03",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "이 휴대폰은 저 휴대폰만큼 비싸지 않다.",
     "hint": "this phone, not as, expensive, that one",
     "modelAnswers": [
      "This phone is not as expensive as that one.",
      "This phone isn't as expensive as that one.",
      "This phone is not as expensive as that phone."
     ],
     "explanation": "not as + 원급 + as예요. expensive 그대로 써요.",
     "trap": "as more expensive as 쓰기"
    },
    {
     "id": "m2-g03-awr04",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "이 상자는 넷 중에서 가장 무겁다.",
     "hint": "heavy, of the four",
     "modelAnswers": [
      "This box is the heaviest of the four.",
      "This box is the heaviest of the four boxes."
     ],
     "explanation": "최상급 앞에는 the, '넷 중에서'는 of the four예요.",
     "trap": "the 빼기, in the four 쓰기"
    }
   ]
  },
  "m2-g04": {
   "unitId": "m2-g04",
   "level": "advanced",
   "grade": "중2",
   "title": "문장의 형식 · 고난이도",
   "questions": [
    {
     "id": "m2-g04-amc01",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "This soup smells ___. Can I have some?",
     "options": [
      "good",
      "well",
      "goodly",
      "nicely"
     ],
     "answer": 0,
     "explanation": "감각동사 smell 뒤에는 형용사 good이에요. 부사 well·nicely는 안 돼요.",
     "trap": "감각동사 뒤에 부사 쓰기"
    },
    {
     "id": "m2-g04-amc02",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "This candy tastes ___ strawberries.",
     "options": [
      "like",
      "as",
      "to",
      "with"
     ],
     "answer": 0,
     "explanation": "감각동사 뒤에 명사(strawberries)가 오면 taste like예요.",
     "trap": "명사 앞에 like 빼거나 다른 말 쓰기"
    },
    {
     "id": "m2-g04-amc03",
     "type": "mc",
     "instruction": "다음 중 어법상 올바른 문장을 고르세요.",
     "text": "",
     "options": [
      "She looks happily today.",
      "She looks happy today.",
      "She looks like happy today.",
      "She looks happiness today."
     ],
     "answer": 1,
     "explanation": "look 뒤에는 형용사 happy예요. 형용사 앞에는 like를 쓰지 않아요.",
     "trap": "부사 happily, look like + 형용사 쓰기"
    },
    {
     "id": "m2-g04-amc04",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "My uncle bought a nice watch ___ me.",
     "options": [
      "for",
      "to",
      "of",
      "with"
     ],
     "answer": 0,
     "explanation": "buy는 3형식으로 바꿀 때 for를 써요.",
     "trap": "모든 수여동사에 to 쓰기"
    },
    {
     "id": "m2-g04-amc05",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "Can you lend your notebook ___ me?",
     "options": [
      "to",
      "for",
      "of",
      "at"
     ],
     "answer": 0,
     "explanation": "lend는 3형식으로 바꿀 때 to를 써요.",
     "trap": "lend에 for 쓰기"
    },
    {
     "id": "m2-g04-amc06",
     "type": "mc",
     "instruction": "다음 중 어법상 틀린 문장을 고르세요.",
     "text": "",
     "options": [
      "He showed me his new bike.",
      "My mom made a cake to me.",
      "I sent a letter to my grandma.",
      "Mr. Kim teaches us English."
     ],
     "answer": 1,
     "explanation": "make는 for를 써서 made a cake for me예요.",
     "trap": "make에 to 쓰기"
    },
    {
     "id": "m2-g04-amc07",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "My parents want me ___ harder.",
     "options": [
      "to study",
      "study",
      "studying",
      "studied"
     ],
     "answer": 0,
     "explanation": "want + 사람 + to부정사예요: want me to study.",
     "trap": "want 뒤 사람 다음에 동사원형 쓰기"
    },
    {
     "id": "m2-g04-amc08",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "Her kind words made me ___.",
     "options": [
      "happy",
      "happily",
      "to happy",
      "happiness"
     ],
     "answer": 0,
     "explanation": "make + 목적어 + 형용사는 '~을 …하게 만들다'예요. 부사 happily는 안 돼요.",
     "trap": "목적어 뒤에 부사 쓰기"
    },
    {
     "id": "m2-g04-amc09",
     "type": "mc",
     "instruction": "다음 중 어법상 올바른 문장을 고르세요.",
     "text": "",
     "options": [
      "He showed to the teacher his drawing.",
      "He showed his drawing to the teacher.",
      "He showed his drawing the teacher.",
      "He showed the teacher to his drawing."
     ],
     "answer": 1,
     "explanation": "3형식은 물건(his drawing)을 먼저 쓰고 사람 앞에 to를 붙여요.",
     "trap": "to를 사람이 아닌 곳에 쓰거나 빼기"
    },
    {
     "id": "m2-g04-amc10",
     "type": "mc",
     "instruction": "빈칸에 들어갈 말이 나머지 셋과 다른 것을 고르세요.",
     "text": "",
     "options": [
      "She told the story ___ us.",
      "He passed the ball ___ me.",
      "Dad cooked pasta ___ us.",
      "I gave the card ___ my teacher."
     ],
     "answer": 2,
     "explanation": "cook은 for, 나머지 tell·pass·give는 to를 써요.",
     "trap": "모든 동사에 to 쓰기"
    },
    {
     "id": "m2-g04-amc11",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "Open the window to keep the air ___.",
     "options": [
      "fresh",
      "freshly",
      "to fresh",
      "freshing"
     ],
     "answer": 0,
     "explanation": "keep + 목적어 + 형용사예요: keep the air fresh.",
     "trap": "목적어 뒤에 부사 쓰기"
    },
    {
     "id": "m2-g04-amc12",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "The teacher told us ___ in the library.",
     "options": [
      "not to run",
      "don't run",
      "not run",
      "running not"
     ],
     "answer": 0,
     "explanation": "tell + 사람 + not to + 동사원형이에요.",
     "trap": "told us don't run처럼 쓰기"
    },
    {
     "id": "m2-g04-asa01",
     "type": "short",
     "instruction": "괄호 안의 말을 알맞은 모양으로 바꿔 빈칸에 쓰세요.",
     "text": "This milk tastes ___. Don't drink it. (strange)",
     "answers": [
      "strange"
     ],
     "explanation": "감각동사 taste 뒤에는 형용사라서 strange 그대로예요.",
     "trap": "strangely로 바꾸기"
    },
    {
     "id": "m2-g04-asa02",
     "type": "short",
     "instruction": "두 문장의 뜻이 같도록 빈칸에 알맞은 한 단어를 쓰세요.",
     "text": "Mina showed me her photos.\n= Mina showed her photos ___ me.",
     "answers": [
      "to"
     ],
     "explanation": "show는 3형식으로 바꿀 때 to를 써요.",
     "trap": "for 쓰기"
    },
    {
     "id": "m2-g04-asa03",
     "type": "short",
     "instruction": "두 문장의 뜻이 같도록 빈칸에 알맞은 한 단어를 쓰세요.",
     "text": "Grandma bought me a scarf.\n= Grandma bought a scarf ___ me.",
     "answers": [
      "for"
     ],
     "explanation": "buy는 3형식으로 바꿀 때 for를 써요.",
     "trap": "to 쓰기"
    },
    {
     "id": "m2-g04-asa04",
     "type": "short",
     "instruction": "괄호 안의 말을 알맞은 모양으로 바꿔 빈칸에 쓰세요.",
     "text": "The doctor advised him ___ more water. (drink)",
     "answers": [
      "to drink"
     ],
     "explanation": "advise + 사람 + to부정사예요.",
     "trap": "drink, drinking 쓰기"
    },
    {
     "id": "m2-g04-awr01",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "이 담요는 너를 따뜻하게 해 줄 것이다.",
     "hint": "this blanket, keep, warm",
     "modelAnswers": [
      "This blanket will keep you warm.",
      "This blanket is going to keep you warm."
     ],
     "explanation": "keep + 목적어 + 형용사예요. warmly(부사)가 아니라 warm이에요.",
     "trap": "warmly 쓰기"
    },
    {
     "id": "m2-g04-awr02",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "의사는 그에게 설탕을 덜 먹으라고 말했다.",
     "hint": "the doctor, tell, eat less sugar",
     "modelAnswers": [
      "The doctor told him to eat less sugar."
     ],
     "explanation": "tell + 사람 + to부정사예요.",
     "trap": "told him eat 쓰기"
    },
    {
     "id": "m2-g04-awr03",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "그는 나에게 수학을 가르쳐 준다.",
     "hint": "teach, math",
     "modelAnswers": [
      "He teaches me math.",
      "He teaches math to me."
     ],
     "explanation": "teach + 사람 + 물건, 또는 teach + 물건 + to + 사람이에요. 3인칭 단수라 teaches예요.",
     "trap": "teaches to me math 쓰기"
    },
    {
     "id": "m2-g04-awr04",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "이 케이크는 맛있어 보인다.",
     "hint": "look, delicious",
     "modelAnswers": [
      "This cake looks delicious."
     ],
     "explanation": "look 뒤에는 형용사 delicious예요.",
     "trap": "looks deliciously, looks like delicious 쓰기"
    }
   ]
  },
  "m2-g05": {
   "unitId": "m2-g05",
   "level": "advanced",
   "grade": "중2",
   "title": "접속사 · 고난이도",
   "questions": [
    {
     "id": "m2-g05-amc01",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "If the bus ___ late again, I will walk to school.",
     "options": [
      "is",
      "will be",
      "be",
      "was"
     ],
     "answer": 0,
     "explanation": "조건의 if 뒤에서는 앞으로의 일도 현재시제 is를 써요.",
     "trap": "앞으로의 일이라 will be 쓰기"
    },
    {
     "id": "m2-g05-amc02",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "We couldn't play outside ___ the fine dust.",
     "options": [
      "because of",
      "because",
      "so",
      "while"
     ],
     "answer": 0,
     "explanation": "뒤에 명사(the fine dust)가 오니 because of예요.",
     "trap": "명사 앞에 because 쓰기"
    },
    {
     "id": "m2-g05-amc03",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "I fell asleep ___ the movie.",
     "options": [
      "during",
      "while",
      "when",
      "because"
     ],
     "answer": 0,
     "explanation": "명사(the movie) 앞에는 전치사 during이에요. while 뒤에는 주어 + 동사가 와요.",
     "trap": "명사 앞에 while 쓰기"
    },
    {
     "id": "m2-g05-amc04",
     "type": "mc",
     "instruction": "다음 중 어법상 틀린 문장을 고르세요.",
     "text": "",
     "options": [
      "I'll text you when I get to the station.",
      "I'll call you after I will finish my homework.",
      "Wait here until I come back.",
      "She was cooking while I was reading."
     ],
     "answer": 1,
     "explanation": "시간의 after 뒤에서는 미래도 현재시제라 after I finish예요.",
     "trap": "after 뒤에 will 쓰기"
    },
    {
     "id": "m2-g05-amc05",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "Both my brother and my sister ___ good at math.",
     "options": [
      "are",
      "is",
      "am",
      "be"
     ],
     "answer": 0,
     "explanation": "both A and B는 둘이라서 복수 동사 are예요.",
     "trap": "가까운 my sister에 맞춰 is 쓰기"
    },
    {
     "id": "m2-g05-amc06",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "It was very cold, ___ I wore a thick coat.",
     "options": [
      "so",
      "because",
      "if",
      "until"
     ],
     "answer": 0,
     "explanation": "추워서 '그래서' 코트를 입었으니 결과의 so예요.",
     "trap": "원인과 결과 접속사 헷갈리기"
    },
    {
     "id": "m2-g05-amc07",
     "type": "mc",
     "instruction": "다음 중 어법상 올바른 문장을 고르세요.",
     "text": "",
     "options": [
      "Because of it was late, I took a taxi.",
      "Because it was late, I took a taxi.",
      "Because late, I took a taxi.",
      "So it was late, I took a taxi."
     ],
     "answer": 1,
     "explanation": "뒤에 주어 + 동사(it was)가 오니 because예요.",
     "trap": "주어 + 동사 앞에 because of 쓰기"
    },
    {
     "id": "m2-g05-amc08",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "We can go there either by bus ___ by subway.",
     "options": [
      "or",
      "and",
      "nor",
      "but"
     ],
     "answer": 0,
     "explanation": "either A or B(A나 B 둘 중 하나)예요.",
     "trap": "either와 and 짝짓기"
    },
    {
     "id": "m2-g05-amc09",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "I hope ___ our team wins the final.",
     "options": [
      "that",
      "what",
      "if",
      "because"
     ],
     "answer": 0,
     "explanation": "'~라는 것'을 바라니 that + 주어 + 동사예요.",
     "trap": "what이나 if 쓰기"
    },
    {
     "id": "m2-g05-amc10",
     "type": "mc",
     "instruction": "빈칸에 들어갈 말이 나머지 셋과 다른 것을 고르세요.",
     "text": "",
     "options": [
      "I was late ___ the traffic jam.",
      "I was late ___ I missed the bus.",
      "The game was canceled ___ the snow.",
      "We couldn't sleep ___ the noise."
     ],
     "answer": 1,
     "explanation": "주어 + 동사(I missed) 앞은 because, 나머지는 명사 앞이라 because of예요.",
     "trap": "모든 이유에 because 쓰기"
    },
    {
     "id": "m2-g05-amc11",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "I will wait for you until you ___ back.",
     "options": [
      "come",
      "will come",
      "came",
      "coming"
     ],
     "answer": 0,
     "explanation": "시간의 until 뒤에서는 미래도 현재시제 come이에요.",
     "trap": "until 뒤에 will 쓰기"
    },
    {
     "id": "m2-g05-amc12",
     "type": "mc",
     "instruction": "다음 중 어법상 올바른 문장을 고르세요.",
     "text": "",
     "options": [
      "Both Tom and Mina like pizza.",
      "Both Tom and Mina likes pizza.",
      "Both Tom or Mina like pizza.",
      "Both Tom and Mina is like pizza."
     ],
     "answer": 0,
     "explanation": "both A and B예요. 두 사람이라 복수 동사 like를 써요.",
     "trap": "both와 or 짝짓기, 3인칭 단수 동사 쓰기"
    },
    {
     "id": "m2-g05-asa01",
     "type": "short",
     "instruction": "우리말 뜻에 맞게 빈칸에 알맞은 접속사를 쓰세요.",
     "text": "___ I was walking home, I saw an old friend. (집에 걸어가는 동안)",
     "answers": [
      "While",
      "As"
     ],
     "explanation": "'~하는 동안'은 while + 주어 + 동사예요.",
     "trap": "During 쓰기"
    },
    {
     "id": "m2-g05-asa02",
     "type": "short",
     "instruction": "괄호 안의 말을 알맞은 모양으로 바꿔 빈칸에 쓰세요.",
     "text": "If it ___ sunny tomorrow, we will go on a picnic. (be)",
     "answers": [
      "is"
     ],
     "explanation": "조건의 if 뒤에서는 미래도 현재시제라 is예요.",
     "trap": "will be 쓰기"
    },
    {
     "id": "m2-g05-asa03",
     "type": "short",
     "instruction": "빈칸에 because와 because of 중 알맞은 것을 쓰세요.",
     "text": "I didn't go out ___ the cold weather.",
     "answers": [
      "because of"
     ],
     "explanation": "뒤에 명사(the cold weather)가 오니 because of예요.",
     "trap": "because만 쓰기"
    },
    {
     "id": "m2-g05-asa04",
     "type": "short",
     "instruction": "빈칸에 알맞은 한 단어를 쓰세요.",
     "text": "I believe ___ she will keep her promise.",
     "answers": [
      "that"
     ],
     "explanation": "'~라는 것'을 생각하니 that + 주어 + 동사예요.",
     "trap": "what 쓰기"
    },
    {
     "id": "m2-g05-awr01",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "네가 서두르면, 그 기차를 탈 것이다.",
     "hint": "if, hurry, catch the train",
     "modelAnswers": [
      "If you hurry, you will catch the train.",
      "If you hurry, you'll catch the train.",
      "You will catch the train if you hurry.",
      "You'll catch the train if you hurry."
     ],
     "explanation": "조건의 if 뒤에서는 현재시제 hurry, 주절은 will catch예요.",
     "trap": "If you will hurry 쓰기"
    },
    {
     "id": "m2-g05-awr02",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "나는 감기 때문에 학교에 가지 못했다.",
     "hint": "because of, a cold, couldn't",
     "modelAnswers": [
      "I couldn't go to school because of a cold.",
      "I could not go to school because of a cold.",
      "I couldn't go to school because of my cold."
     ],
     "explanation": "명사 a cold 앞이라 because of예요.",
     "trap": "because a cold 쓰기"
    },
    {
     "id": "m2-g05-awr03",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "내 고양이와 개 둘 다 겨울을 좋아한다.",
     "hint": "both, like, winter",
     "modelAnswers": [
      "Both my cat and my dog like winter.",
      "Both my cat and dog like winter."
     ],
     "explanation": "both A and B는 복수라서 likes가 아니라 like예요.",
     "trap": "likes 쓰기"
    },
    {
     "id": "m2-g05-awr04",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "나는 비가 그친 후에 나갈 것이다.",
     "hint": "after, the rain, stop, go out",
     "modelAnswers": [
      "I will go out after the rain stops.",
      "After the rain stops, I will go out.",
      "I'll go out after the rain stops.",
      "After the rain stops, I'll go out."
     ],
     "explanation": "시간의 after 뒤에서는 미래도 현재시제 stops예요.",
     "trap": "after the rain will stop 쓰기"
    }
   ]
  },
  "m2-g06": {
   "unitId": "m2-g06",
   "level": "advanced",
   "grade": "중2",
   "title": "현재완료 · 고난이도",
   "questions": [
    {
     "id": "m2-g06-amc01",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "I ___ in this town since I was five.",
     "options": [
      "have lived",
      "lived",
      "live",
      "am living"
     ],
     "answer": 0,
     "explanation": "since(~ 이후로) + 시작 시점이 있으면 지금까지 계속된 일이라 현재완료예요.",
     "trap": "since가 있는데 과거형이나 현재형 쓰기"
    },
    {
     "id": "m2-g06-amc02",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "She ___ her homework yesterday.",
     "options": [
      "finished",
      "has finished",
      "have finished",
      "finishes"
     ],
     "answer": 0,
     "explanation": "yesterday처럼 지난 때를 딱 집는 말은 현재완료와 못 쓰고 과거형과 써요.",
     "trap": "yesterday와 현재완료 함께 쓰기"
    },
    {
     "id": "m2-g06-amc03",
     "type": "mc",
     "instruction": "다음 중 어법상 틀린 문장을 고르세요.",
     "text": "",
     "options": [
      "My sister has played the violin since she was six.",
      "I have seen the movie last week.",
      "Have you ever tried Mexican food?",
      "She hasn't arrived yet."
     ],
     "answer": 1,
     "explanation": "last week는 지난 때를 딱 집는 말이라 과거형 saw를 써요.",
     "trap": "last week와 현재완료 함께 쓰기"
    },
    {
     "id": "m2-g06-amc04",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "We have been friends ___ ten years.",
     "options": [
      "for",
      "since",
      "during",
      "ago"
     ],
     "answer": 0,
     "explanation": "기간(ten years) 앞에는 for예요. since 뒤에는 시작 시점이 와요.",
     "trap": "기간 앞에 since 쓰기"
    },
    {
     "id": "m2-g06-amc05",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "My uncle ___ to Australia, so we can't see him these days.",
     "options": [
      "has gone",
      "has been",
      "have gone",
      "has went"
     ],
     "answer": 0,
     "explanation": "가 버려서 지금 볼 수 없으면 has gone to예요. has been to는 가 본 적이 있다는 뜻이에요.",
     "trap": "have been to와 have gone to 헷갈리기"
    },
    {
     "id": "m2-g06-amc06",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "A: Have you finished your homework ___?\nB: No, not yet.",
     "options": [
      "yet",
      "ago",
      "since",
      "for"
     ],
     "answer": 0,
     "explanation": "현재완료 의문문에서 '벌써, 이제'는 yet이에요. ago는 과거형과 써요.",
     "trap": "현재완료에 ago 쓰기"
    },
    {
     "id": "m2-g06-amc07",
     "type": "mc",
     "instruction": "다음 중 어법상 올바른 문장을 고르세요.",
     "text": "",
     "options": [
      "Has she ever visit Paris?",
      "Has she ever visited Paris?",
      "Have she ever visited Paris?",
      "Did she ever visited Paris?"
     ],
     "answer": 1,
     "explanation": "현재완료 의문문은 Has + 주어 + 과거분사예요. she는 has를 써요.",
     "trap": "has 뒤에 동사원형, she에 have 쓰기"
    },
    {
     "id": "m2-g06-amc08",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "I have ___ eaten Mexican food. I want to try it.",
     "options": [
      "never",
      "ever",
      "yet",
      "already"
     ],
     "answer": 0,
     "explanation": "먹어 보고 싶다고 하니 '한 번도 ~한 적 없다'는 never예요.",
     "trap": "긍정문에 ever 쓰기, 뜻을 안 보고 already 쓰기"
    },
    {
     "id": "m2-g06-amc09",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "When ___ the letter?",
     "options": [
      "did you get",
      "have you gotten",
      "has you gotten",
      "you have gotten"
     ],
     "answer": 0,
     "explanation": "When(언제)은 지난 때를 묻는 말이라 현재완료와 못 쓰고 과거형 did를 써요.",
     "trap": "When과 현재완료 함께 쓰기"
    },
    {
     "id": "m2-g06-amc10",
     "type": "mc",
     "instruction": "빈칸에 들어갈 말이 나머지 셋과 다른 것을 고르세요.",
     "text": "",
     "options": [
      "I have lived here ___ 2020.",
      "She has been sick ___ last Monday.",
      "They have known each other ___ a long time.",
      "He has worked here ___ he finished school."
     ],
     "answer": 2,
     "explanation": "a long time은 기간이라 for, 나머지는 시작 시점이라 since예요.",
     "trap": "모든 빈칸에 since 쓰기"
    },
    {
     "id": "m2-g06-amc11",
     "type": "mc",
     "instruction": "현재완료가 '경험'의 뜻으로 쓰인 것을 고르세요.",
     "text": "",
     "options": [
      "I have visited London twice.",
      "She has just left.",
      "We have lived here for ten years.",
      "He has lost his key."
     ],
     "answer": 0,
     "explanation": "twice(두 번)는 경험이에요. just는 완료, for ~는 계속, lost his key는 결과예요.",
     "trap": "현재완료의 뜻을 모두 같다고 생각하기"
    },
    {
     "id": "m2-g06-amc12",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "A: How long have you studied English?\nB: ___",
     "options": [
      "For three years.",
      "Three years ago.",
      "Since three years.",
      "Last year."
     ],
     "answer": 0,
     "explanation": "How long(얼마 동안)에는 기간 for three years로 대답해요. since 뒤에는 시작 시점이 와요.",
     "trap": "since + 기간, ago로 대답하기"
    },
    {
     "id": "m2-g06-asa01",
     "type": "short",
     "instruction": "괄호 안의 말을 이용해 현재완료로 빈칸에 쓰세요.",
     "text": "He ___ his wallet. He can't find it now. (lose)",
     "answers": [
      "has lost"
     ],
     "explanation": "잃어버려서 지금도 없으니 결과의 현재완료 has lost예요.",
     "trap": "lost(과거형)만 쓰기, have lost 쓰기"
    },
    {
     "id": "m2-g06-asa02",
     "type": "short",
     "instruction": "괄호 안의 말을 이용해 현재완료로 빈칸에 쓰세요.",
     "text": "I ___ the movie yet. (not, see)",
     "answers": [
      "haven't seen",
      "have not seen"
     ],
     "explanation": "yet이 있는 부정문은 haven't + 과거분사 seen이에요.",
     "trap": "didn't see, haven't saw 쓰기"
    },
    {
     "id": "m2-g06-asa03",
     "type": "short",
     "instruction": "빈칸에 알맞은 한 단어를 쓰세요.",
     "text": "She has worked at the hospital ___ 2019.",
     "answers": [
      "since"
     ],
     "explanation": "2019는 시작 시점이라 since예요.",
     "trap": "for 쓰기"
    },
    {
     "id": "m2-g06-asa04",
     "type": "short",
     "instruction": "괄호 안의 말을 알맞은 모양으로 바꿔 빈칸에 쓰세요.",
     "text": "I ___ my homework two hours ago. (finish)",
     "answers": [
      "finished"
     ],
     "explanation": "ago는 지난 때를 딱 집는 말이라 과거형 finished예요.",
     "trap": "has finished 쓰기"
    },
    {
     "id": "m2-g06-awr01",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "그는 외국에 가 본 적이 한 번도 없다.",
     "hint": "never, be, abroad",
     "modelAnswers": [
      "He has never been abroad.",
      "He's never been abroad.",
      "He has never been to a foreign country.",
      "He has never been to another country."
     ],
     "explanation": "가 본 경험은 have been이에요. abroad 앞에는 to를 쓰지 않아요.",
     "trap": "been to abroad 쓰기"
    },
    {
     "id": "m2-g06-awr02",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "그는 3년 동안 피아노를 쳐 왔다.",
     "hint": "play the piano, for, three years",
     "modelAnswers": [
      "He has played the piano for three years.",
      "He's played the piano for three years.",
      "He has been playing the piano for three years."
     ],
     "explanation": "계속은 has + 과거분사, 기간 앞에는 for예요.",
     "trap": "since three years, have played 쓰기"
    },
    {
     "id": "m2-g06-awr03",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "너는 바다에서 수영해 본 적이 있니?",
     "hint": "ever, swim, in the sea",
     "modelAnswers": [
      "Have you ever swum in the sea?",
      "Have you ever swum in the ocean?"
     ],
     "explanation": "경험을 묻는 말은 Have you ever + 과거분사예요. swim의 과거분사는 swum이에요.",
     "trap": "Did you ever swam, Have you ever swam 쓰기"
    },
    {
     "id": "m2-g06-awr04",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "기차가 막 떠났다.",
     "hint": "the train, just, leave",
     "modelAnswers": [
      "The train has just left.",
      "The train's just left."
     ],
     "explanation": "막 끝난 일은 has just + 과거분사예요. leave의 과거분사는 left예요.",
     "trap": "have just left, has just leave 쓰기"
    }
   ]
  },
  "m2-g07": {
   "unitId": "m2-g07",
   "level": "advanced",
   "grade": "중2",
   "title": "수동태 · 고난이도",
   "questions": [
    {
     "id": "m2-g07-amc01",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "This letter ___ in 1950.",
     "options": [
      "was written",
      "wrote",
      "is written",
      "was write"
     ],
     "answer": 0,
     "explanation": "편지는 쓰이는 것이라 수동태, 1950년은 과거라서 was written이에요.",
     "trap": "능동태 wrote나 현재 is written 쓰기"
    },
    {
     "id": "m2-g07-amc02",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "Soccer ___ all over the world.",
     "options": [
      "is played",
      "plays",
      "is playing",
      "played"
     ],
     "answer": 0,
     "explanation": "축구는 스스로 하는 게 아니라 사람들이 하는 것이라 수동태 is played예요.",
     "trap": "사물 주어에 능동태 쓰기"
    },
    {
     "id": "m2-g07-amc03",
     "type": "mc",
     "instruction": "다음 중 어법상 틀린 문장을 고르세요.",
     "text": "",
     "options": [
      "The cake was made by my sister.",
      "The vase was broke by the cat.",
      "The letters were sent yesterday.",
      "The bridge was painted last month."
     ],
     "answer": 1,
     "explanation": "수동태는 be + 과거분사라서 was broken이에요. broke는 과거형이에요.",
     "trap": "과거형과 과거분사 헷갈리기"
    },
    {
     "id": "m2-g07-amc04",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "This town is known ___ its beautiful beaches.",
     "options": [
      "for",
      "by",
      "with",
      "at"
     ],
     "answer": 0,
     "explanation": "be known for(~로 유명하다)예요.",
     "trap": "수동태에는 늘 by를 쓴다고 생각하기"
    },
    {
     "id": "m2-g07-amc05",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "My grandfather has been interested ___ old stamps for years.",
     "options": [
      "in",
      "by",
      "at",
      "with"
     ],
     "answer": 0,
     "explanation": "be interested in(~에 관심이 있다)예요.",
     "trap": "수동태에는 늘 by를 쓴다고 생각하기"
    },
    {
     "id": "m2-g07-amc06",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "The song ___ by a famous singer next month.",
     "options": [
      "will be sung",
      "will sing",
      "will be sang",
      "will sung"
     ],
     "answer": 0,
     "explanation": "다음 달이라 미래 수동태 will be + 과거분사 sung이에요.",
     "trap": "will 뒤에 과거형 sang 쓰기"
    },
    {
     "id": "m2-g07-amc07",
     "type": "mc",
     "instruction": "다음 중 어법상 올바른 문장을 고르세요.",
     "text": "",
     "options": [
      "Was the car wash by your dad?",
      "Was the car washed by your dad?",
      "Did the car washed by your dad?",
      "Was washed the car by your dad?"
     ],
     "answer": 1,
     "explanation": "수동태 의문문은 be동사 + 주어 + 과거분사예요.",
     "trap": "수동태 의문문에 Did 쓰기"
    },
    {
     "id": "m2-g07-amc08",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "These pictures ___ by my grandfather a long time ago.",
     "options": [
      "were taken",
      "was taken",
      "were took",
      "took"
     ],
     "answer": 0,
     "explanation": "주어가 복수(These pictures)이고 과거라서 were taken이에요.",
     "trap": "복수 주어에 was, 과거분사 자리에 took 쓰기"
    },
    {
     "id": "m2-g07-amc09",
     "type": "mc",
     "instruction": "다음 문장을 수동태로 바르게 바꾼 것을 고르세요.\nHe washes the car every Sunday.",
     "text": "",
     "options": [
      "The car is washed by him every Sunday.",
      "The car is washed by he every Sunday.",
      "The car was washed by him every Sunday.",
      "The car is wash by him every Sunday."
     ],
     "answer": 0,
     "explanation": "현재(washes)라서 is washed, by 뒤에는 목적격 him이에요.",
     "trap": "by 뒤에 주격, 시제 바꾸기"
    },
    {
     "id": "m2-g07-amc10",
     "type": "mc",
     "instruction": "빈칸에 들어갈 말이 나머지 셋과 다른 것을 고르세요.",
     "text": "",
     "options": [
      "The mountain is covered ___ snow.",
      "The parking lot is filled ___ cars.",
      "This story is known ___ every child in Korea.",
      "The room was filled ___ people."
     ],
     "answer": 2,
     "explanation": "be known to(~에게 알려져 있다)는 to, 나머지는 with예요.",
     "trap": "모든 빈칸에 with 쓰기"
    },
    {
     "id": "m2-g07-amc11",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "The lost dog ___ by a kind neighbor last week.",
     "options": [
      "was found",
      "found",
      "was finded",
      "is found"
     ],
     "answer": 0,
     "explanation": "개는 발견된 것이라 수동태, find의 과거분사는 found예요.",
     "trap": "finded처럼 -ed 붙이기"
    },
    {
     "id": "m2-g07-amc12",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "Many trees ___ in the park every year.",
     "options": [
      "are planted",
      "is planted",
      "are plant",
      "plant"
     ],
     "answer": 0,
     "explanation": "나무는 심어지는 것이고 복수라서 are planted예요.",
     "trap": "Many trees에 is 쓰기, 과거분사 빼기"
    },
    {
     "id": "m2-g07-asa01",
     "type": "short",
     "instruction": "괄호 안의 말을 이용해 수동태로 빈칸에 쓰세요.",
     "text": "This book ___ by many students these days. (read)",
     "answers": [
      "is read"
     ],
     "explanation": "요즘 읽히는 것이라 현재 수동태 is read예요. read의 과거분사는 read예요.",
     "trap": "is readed 쓰기"
    },
    {
     "id": "m2-g07-asa02",
     "type": "short",
     "instruction": "괄호 안의 말을 이용해 수동태로 빈칸에 쓰세요.",
     "text": "The cookies ___ by my sister yesterday. (bake)",
     "answers": [
      "were baked"
     ],
     "explanation": "주어가 복수이고 과거라서 were baked예요.",
     "trap": "was baked 쓰기"
    },
    {
     "id": "m2-g07-asa03",
     "type": "short",
     "instruction": "괄호 안의 말을 이용해 수동태로 빈칸에 쓰세요.",
     "text": "The room ___ tomorrow. (clean)",
     "answers": [
      "will be cleaned"
     ],
     "explanation": "내일이라 미래 수동태 will be cleaned예요.",
     "trap": "will cleaned 쓰기"
    },
    {
     "id": "m2-g07-asa04",
     "type": "short",
     "instruction": "괄호 안의 말을 이용해 수동태로 빈칸에 쓰세요.",
     "text": "The window ___ by Tom. Someone else broke it. (not, break)",
     "answers": [
      "wasn't broken",
      "was not broken"
     ],
     "explanation": "과거 수동태의 부정은 was not + 과거분사 broken이에요.",
     "trap": "didn't broken 쓰기"
    },
    {
     "id": "m2-g07-awr01",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "이 노래는 한 유명한 가수가 불렀다.",
     "hint": "this song, sing, a famous singer",
     "modelAnswers": [
      "This song was sung by a famous singer."
     ],
     "explanation": "노래는 불린 것이라 수동태 was sung, sing의 과거분사는 sung이에요.",
     "trap": "was sang 쓰기"
    },
    {
     "id": "m2-g07-awr02",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "그 책상은 먼지로 덮여 있다.",
     "hint": "the desk, cover, dust",
     "modelAnswers": [
      "The desk is covered with dust.",
      "The desk is covered in dust."
     ],
     "explanation": "be covered with(~로 덮여 있다)예요.",
     "trap": "covered by dust 쓰기"
    },
    {
     "id": "m2-g07-awr03",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "이 게임은 전 세계 아이들에게 사랑받는다.",
     "hint": "this game, love, children, around the world",
     "modelAnswers": [
      "This game is loved by children around the world.",
      "This game is loved by children all over the world.",
      "This game is loved by kids around the world."
     ],
     "explanation": "게임은 사랑받는 것이라 is loved by예요.",
     "trap": "This game loves 쓰기"
    },
    {
     "id": "m2-g07-awr04",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "그 편지는 영어로 쓰였니?",
     "hint": "the letter, write, in English",
     "modelAnswers": [
      "Was the letter written in English?"
     ],
     "explanation": "수동태 의문문은 Was + 주어 + 과거분사 written이에요.",
     "trap": "Did the letter written 쓰기"
    }
   ]
  },
  "m2-g08": {
   "unitId": "m2-g08",
   "level": "advanced",
   "grade": "중2",
   "title": "관계대명사 · 고난이도",
   "questions": [
    {
     "id": "m2-g08-amc01",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "The doctor ___ helped my grandma was very kind.",
     "options": [
      "who",
      "which",
      "whose",
      "what"
     ],
     "answer": 0,
     "explanation": "선행사가 사람(The doctor)이고 뒤에 동사가 오니 주격 who예요.",
     "trap": "사람 선행사에 which 쓰기"
    },
    {
     "id": "m2-g08-amc02",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "The people who ___ in this town are very friendly.",
     "options": [
      "live",
      "lives",
      "living",
      "is living"
     ],
     "answer": 0,
     "explanation": "주격 관계대명사 뒤 동사는 선행사(The people, 복수)에 맞춰 live예요.",
     "trap": "town에 맞추거나 3인칭 단수 쓰기"
    },
    {
     "id": "m2-g08-amc03",
     "type": "mc",
     "instruction": "다음 중 어법상 틀린 문장을 고르세요.",
     "text": "",
     "options": [
      "The shoes which I bought online were too small.",
      "The movie which we watched it yesterday was fun.",
      "I know a woman whose son is a firefighter.",
      "The man who called me is my uncle."
     ],
     "answer": 1,
     "explanation": "관계대명사 뒤 문장에는 선행사를 가리키는 it을 다시 쓰지 않아요.",
     "trap": "목적어 it을 한 번 더 쓰기"
    },
    {
     "id": "m2-g08-amc04",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "This is the tree ___ leaves turn red in fall.",
     "options": [
      "whose",
      "who",
      "which",
      "who's"
     ],
     "answer": 0,
     "explanation": "'그 나무의' 잎이라 소유격 whose + 명사예요. who's는 who is예요.",
     "trap": "whose와 who's 헷갈리기"
    },
    {
     "id": "m2-g08-amc05",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "The cake ___ my mom made was delicious.",
     "options": [
      "which",
      "who",
      "whose",
      "what"
     ],
     "answer": 0,
     "explanation": "사물 선행사(The cake)이고 뒤에 주어 + 동사가 오니 목적격 which예요.",
     "trap": "선행사가 있는데 what 쓰기"
    },
    {
     "id": "m2-g08-amc06",
     "type": "mc",
     "instruction": "관계대명사를 생략할 수 있는 것을 고르세요.",
     "text": "",
     "options": [
      "The movie that I watched last night was fun.",
      "The boy who sings well is my brother.",
      "I have a cat which has blue eyes.",
      "She is the girl whose bag is red."
     ],
     "answer": 0,
     "explanation": "목적격 관계대명사(that I watched)는 생략할 수 있어요. 주격·소유격은 생략하지 않아요.",
     "trap": "주격 관계대명사도 생략된다고 생각하기"
    },
    {
     "id": "m2-g08-amc07",
     "type": "mc",
     "instruction": "다음 중 어법상 올바른 문장을 고르세요.",
     "text": "",
     "options": [
      "The students who study hard get good grades.",
      "The students who studies hard get good grades.",
      "The students which study hard get good grades.",
      "The students who study hard gets good grades."
     ],
     "answer": 0,
     "explanation": "사람은 who, 동사 study·get은 복수 선행사 The students에 맞춰요.",
     "trap": "관계대명사 뒤 동사 수 일치, 사람에 which 쓰기"
    },
    {
     "id": "m2-g08-amc08",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "This is the house ___ I lived in when I was young.",
     "options": [
      "which",
      "who",
      "whose",
      "what"
     ],
     "answer": 0,
     "explanation": "사물 선행사(the house)이고 in의 목적어 자리라 which예요.",
     "trap": "선행사가 있는데 what 쓰기"
    },
    {
     "id": "m2-g08-amc09",
     "type": "mc",
     "instruction": "빈칸에 들어갈 말이 나머지 셋과 다른 것을 고르세요.",
     "text": "",
     "options": [
      "I have a friend ___ mother is a cook.",
      "This is the boy ___ dog is very big.",
      "She is the teacher ___ teaches us science.",
      "I know a girl ___ name is Mina."
     ],
     "answer": 2,
     "explanation": "teaches 앞은 주격 who(that), 나머지는 명사 앞 소유격 whose예요.",
     "trap": "모든 빈칸에 whose 쓰기"
    },
    {
     "id": "m2-g08-amc10",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "The man ___ you met yesterday is my teacher.",
     "options": [
      "who",
      "whose",
      "which",
      "what"
     ],
     "answer": 0,
     "explanation": "사람 선행사이고 met의 목적어 자리라 who(m)예요.",
     "trap": "사람 선행사에 which 쓰기"
    },
    {
     "id": "m2-g08-amc11",
     "type": "mc",
     "instruction": "두 문장을 한 문장으로 바르게 연결한 것을 고르세요.\nI have a bag. It is very heavy.",
     "text": "",
     "options": [
      "I have a bag which is very heavy.",
      "I have a bag who is very heavy.",
      "I have a bag which it is very heavy.",
      "I have a bag whose is very heavy."
     ],
     "answer": 0,
     "explanation": "사물(a bag)이니 which, 뒤에 it을 다시 쓰지 않아요.",
     "trap": "사물에 who, 주어 it 다시 쓰기"
    },
    {
     "id": "m2-g08-amc12",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "He is the actor ___ everyone is talking about.",
     "options": [
      "who",
      "which",
      "whose",
      "what"
     ],
     "answer": 0,
     "explanation": "사람 선행사이고 about의 목적어 자리라 who(m)예요.",
     "trap": "전치사 앞이라 which 쓰기"
    },
    {
     "id": "m2-g08-asa01",
     "type": "short",
     "instruction": "두 문장을 한 문장으로 만들 때 빈칸에 알맞은 한 단어를 쓰세요.",
     "text": "I know a boy. His brother is a famous dancer.\n= I know a boy ___ brother is a famous dancer.",
     "answers": [
      "whose"
     ],
     "explanation": "His(그의)를 대신하는 소유격 관계대명사 whose예요.",
     "trap": "who 쓰기"
    },
    {
     "id": "m2-g08-asa02",
     "type": "short",
     "instruction": "괄호 안의 말을 알맞은 모양으로 바꿔 빈칸에 쓰세요.",
     "text": "The pictures which ___ on the wall are beautiful. (be)",
     "answers": [
      "are"
     ],
     "explanation": "which 뒤 동사는 선행사 The pictures(복수)에 맞춰 are예요.",
     "trap": "the wall에 맞춰 is 쓰기"
    },
    {
     "id": "m2-g08-asa03",
     "type": "short",
     "instruction": "빈칸에 알맞은 한 단어를 쓰세요.",
     "text": "The cookies ___ my grandma baked were sweet.",
     "answers": [
      "which",
      "that"
     ],
     "explanation": "사물 선행사의 목적격 관계대명사는 which나 that이에요.",
     "trap": "who나 what 쓰기"
    },
    {
     "id": "m2-g08-asa04",
     "type": "short",
     "instruction": "괄호 안의 말을 알맞은 모양으로 바꿔 빈칸에 쓰세요.",
     "text": "Do you know the man who ___ next door? (live)",
     "answers": [
      "lives"
     ],
     "explanation": "who 뒤 동사는 선행사 the man(단수)에 맞춰 lives예요.",
     "trap": "live 쓰기"
    },
    {
     "id": "m2-g08-awr01",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "나는 피아노를 잘 치는 사촌이 있다.",
     "hint": "a cousin, who, play the piano well",
     "modelAnswers": [
      "I have a cousin who plays the piano well.",
      "I have a cousin that plays the piano well."
     ],
     "explanation": "주격 who 뒤 동사는 선행사 a cousin에 맞춰 plays예요.",
     "trap": "who play 쓰기"
    },
    {
     "id": "m2-g08-awr02",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "이것은 내 친구가 나에게 빌려준 책이다.",
     "hint": "the book, which, lend",
     "modelAnswers": [
      "This is the book which my friend lent me.",
      "This is the book that my friend lent me.",
      "This is the book my friend lent me.",
      "This is the book which my friend lent to me.",
      "This is the book that my friend lent to me."
     ],
     "explanation": "목적격 which + 주어 + 동사 순서예요. lent 뒤에 it을 쓰지 않아요.",
     "trap": "lent it to me 쓰기"
    },
    {
     "id": "m2-g08-awr03",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "나는 다리가 부러진 의자를 고쳤다.",
     "hint": "fix, the chair, whose, leg, broken",
     "modelAnswers": [
      "I fixed the chair whose leg was broken."
     ],
     "explanation": "'그 의자의' 다리라 whose + leg예요.",
     "trap": "which leg, who's leg 쓰기"
    },
    {
     "id": "m2-g08-awr04",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "파란 눈을 가진 그 고양이는 내 것이다.",
     "hint": "the cat, which, blue eyes, mine",
     "modelAnswers": [
      "The cat which has blue eyes is mine.",
      "The cat that has blue eyes is mine.",
      "The cat with blue eyes is mine."
     ],
     "explanation": "which 뒤 동사는 the cat에 맞춰 has, 문장 전체 동사는 is예요.",
     "trap": "which have 쓰기"
    }
   ]
  },
  "m2-g09": {
   "unitId": "m2-g09",
   "level": "advanced",
   "grade": "중2",
   "title": "분사 · 고난이도",
   "questions": [
    {
     "id": "m2-g09-amc01",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "The ___ dog next door kept me awake all night.",
     "options": [
      "barking",
      "barked",
      "barks",
      "to bark"
     ],
     "answer": 0,
     "explanation": "'짖고 있는' 개는 현재분사 barking이에요.",
     "trap": "명사 앞에 동사 모양 그대로 쓰기"
    },
    {
     "id": "m2-g09-amc02",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "I found a ___ window in the classroom.",
     "options": [
      "broken",
      "breaking",
      "broke",
      "breaks"
     ],
     "answer": 0,
     "explanation": "'깨진' 창문은 수동이라 과거분사 broken이에요. broke는 과거형이에요.",
     "trap": "과거형 broke를 과거분사로 쓰기"
    },
    {
     "id": "m2-g09-amc03",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "His speech was long and ___, so people started to leave.",
     "options": [
      "boring",
      "bored",
      "bore",
      "to bore"
     ],
     "answer": 0,
     "explanation": "연설이 지루함을 일으키니 boring이에요. 사람이 지루함을 느끼면 bored예요.",
     "trap": "감정 분사 -ing와 p.p. 헷갈리기"
    },
    {
     "id": "m2-g09-amc04",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "We were ___ by the beautiful view.",
     "options": [
      "amazed",
      "amazing",
      "amaze",
      "to amaze"
     ],
     "answer": 0,
     "explanation": "우리가 놀라움을 느꼈으니 amazed예요.",
     "trap": "사람 주어에 -ing 쓰기"
    },
    {
     "id": "m2-g09-amc05",
     "type": "mc",
     "instruction": "다음 중 어법상 틀린 문장을 고르세요.",
     "text": "",
     "options": [
      "The boy playing soccer is my brother.",
      "I read a book writing in English.",
      "There is a dog sleeping under the tree.",
      "This is a car made in Korea."
     ],
     "answer": 1,
     "explanation": "책은 영어로 '쓰인' 것이라 과거분사 written이에요.",
     "trap": "수동의 뜻에 현재분사 쓰기"
    },
    {
     "id": "m2-g09-amc06",
     "type": "mc",
     "instruction": "-ing가 '~하는, ~하고 있는'(현재분사)의 뜻으로 쓰인 것을 고르세요.",
     "text": "",
     "options": [
      "a swimming pool",
      "a sleeping bag",
      "a running boy",
      "a waiting room"
     ],
     "answer": 2,
     "explanation": "a running boy는 '달리고 있는' 소년이라 현재분사예요. 나머지는 '~용'(동명사)이에요.",
     "trap": "-ing를 모두 현재분사로 보기"
    },
    {
     "id": "m2-g09-amc07",
     "type": "mc",
     "instruction": "다음 중 어법상 올바른 문장을 고르세요.",
     "text": "",
     "options": [
      "My sister is interesting in science.",
      "The news was surprising.",
      "We were exciting about the trip.",
      "She was boring with the class."
     ],
     "answer": 1,
     "explanation": "소식이 놀라움을 일으키니 surprising이에요. 사람이 느끼면 interested·excited·bored예요.",
     "trap": "사람 주어에 -ing 감정 분사 쓰기"
    },
    {
     "id": "m2-g09-amc08",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "The boy ___ next to Mina is the new student.",
     "options": [
      "sitting",
      "sits",
      "sat",
      "to sitting"
     ],
     "answer": 0,
     "explanation": "'미나 옆에 앉아 있는' 소년이라 현재분사가 뒤에서 꾸며요.",
     "trap": "문장에 동사를 하나 더 쓰기"
    },
    {
     "id": "m2-g09-amc09",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "Do you know the language ___ in Brazil?",
     "options": [
      "spoken",
      "speaking",
      "speaks",
      "spoke"
     ],
     "answer": 0,
     "explanation": "언어는 '말해지는' 것이라 과거분사 spoken이에요.",
     "trap": "능동의 현재분사 쓰기"
    },
    {
     "id": "m2-g09-amc10",
     "type": "mc",
     "instruction": "빈칸에 괄호 안 말의 분사를 넣을 때, 과거분사가 들어가는 것을 고르세요.",
     "text": "",
     "options": [
      "Who is the man ___ to Mr. Kim? (talk)",
      "I have a letter ___ by my grandma. (write)",
      "The children ___ in the park are noisy. (play)",
      "Look at the bird ___ on the roof. (sit)"
     ],
     "answer": 1,
     "explanation": "편지는 '쓰인' 것이라 written(과거분사), 나머지는 talking·playing·sitting이에요.",
     "trap": "모든 빈칸에 -ing 쓰기"
    },
    {
     "id": "m2-g09-amc11",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "I was ___ because the map was hard to read.",
     "options": [
      "confused",
      "confusing",
      "confuse",
      "to confuse"
     ],
     "answer": 0,
     "explanation": "내가 헷갈림을 느꼈으니 confused예요.",
     "trap": "사람 주어에 confusing 쓰기"
    },
    {
     "id": "m2-g09-amc12",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "The cookies ___ by my mom were delicious.",
     "options": [
      "baked",
      "baking",
      "bakes",
      "to bake"
     ],
     "answer": 0,
     "explanation": "쿠키는 '구워진' 것이라 과거분사 baked가 뒤에서 꾸며요.",
     "trap": "능동의 현재분사 쓰기"
    },
    {
     "id": "m2-g09-asa01",
     "type": "short",
     "instruction": "괄호 안의 말을 알맞은 모양으로 바꿔 빈칸에 쓰세요.",
     "text": "The news was ___. Everyone was surprised. (shock)",
     "answers": [
      "shocking"
     ],
     "explanation": "소식이 충격을 일으키니 shocking이에요.",
     "trap": "shocked 쓰기"
    },
    {
     "id": "m2-g09-asa02",
     "type": "short",
     "instruction": "괄호 안의 말을 알맞은 모양으로 바꿔 빈칸에 쓰세요.",
     "text": "Who is the boy ___ the piano? (play)",
     "answers": [
      "playing"
     ],
     "explanation": "'피아노를 치고 있는' 소년이라 현재분사가 뒤에서 꾸며요.",
     "trap": "plays, played 쓰기"
    },
    {
     "id": "m2-g09-asa03",
     "type": "short",
     "instruction": "괄호 안의 말을 알맞은 모양으로 바꿔 빈칸에 쓰세요.",
     "text": "This is a picture ___ by my brother. (paint)",
     "answers": [
      "painted"
     ],
     "explanation": "그림은 '그려진' 것이라 과거분사 painted예요.",
     "trap": "painting 쓰기"
    },
    {
     "id": "m2-g09-asa04",
     "type": "short",
     "instruction": "괄호 안의 말을 알맞은 모양으로 바꿔 빈칸에 쓰세요.",
     "text": "The kids were ___ with the long speech. (bore)",
     "answers": [
      "bored"
     ],
     "explanation": "아이들이 지루함을 느꼈으니 bored예요.",
     "trap": "boring 쓰기"
    },
    {
     "id": "m2-g09-awr01",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "그는 그 실험에 흥미가 있었다.",
     "hint": "interested, the experiment",
     "modelAnswers": [
      "He was interested in the experiment."
     ],
     "explanation": "그가 흥미를 느끼면 interested, '~에'는 in이에요.",
     "trap": "interesting, interested at 쓰기"
    },
    {
     "id": "m2-g09-awr02",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "벤치에 앉아 있는 그 소녀는 나의 사촌이다.",
     "hint": "the girl, sit, on the bench, cousin",
     "modelAnswers": [
      "The girl sitting on the bench is my cousin.",
      "The girl who is sitting on the bench is my cousin."
     ],
     "explanation": "뒤에 말이 붙은 현재분사는 명사 뒤에서 꾸며요: The girl sitting on the bench.",
     "trap": "sitting을 girl 앞에 두기, sits 쓰기"
    },
    {
     "id": "m2-g09-awr03",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "나는 중국에서 만들어진 장난감을 샀다.",
     "hint": "a toy, make, in China",
     "modelAnswers": [
      "I bought a toy made in China.",
      "I bought a toy that was made in China.",
      "I bought a toy which was made in China."
     ],
     "explanation": "'만들어진'은 과거분사 made, 뒤에 말이 붙어 명사 뒤에 와요.",
     "trap": "making 쓰기"
    },
    {
     "id": "m2-g09-awr04",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "그 영화의 결말은 정말 실망스러웠다.",
     "hint": "the ending of the movie, disappoint",
     "modelAnswers": [
      "The ending of the movie was really disappointing.",
      "The ending of the movie was very disappointing.",
      "The movie's ending was really disappointing.",
      "The movie's ending was very disappointing."
     ],
     "explanation": "결말이 실망을 일으키니 disappointing이에요.",
     "trap": "disappointed 쓰기"
    }
   ]
  },
  "m2-g10": {
   "unitId": "m2-g10",
   "level": "advanced",
   "grade": "중2",
   "title": "간접의문문 · 고난이도",
   "questions": [
    {
     "id": "m2-g10-amc01",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "Do you know when ___?",
     "options": [
      "the store opens",
      "does the store open",
      "the store open",
      "opens the store"
     ],
     "answer": 0,
     "explanation": "간접의문문은 의문사 + 주어 + 동사예요. does는 빼고 opens로 써요.",
     "trap": "의문문 순서 그대로 쓰기"
    },
    {
     "id": "m2-g10-amc02",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "Can you tell me what ___ in your free time?",
     "options": [
      "you do",
      "do you do",
      "you does",
      "do you"
     ],
     "answer": 0,
     "explanation": "what 다음에 주어 + 동사(you do) 순서예요.",
     "trap": "do you do처럼 의문문 순서 쓰기"
    },
    {
     "id": "m2-g10-amc03",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "I wonder ___ the museum is open on Mondays.",
     "options": [
      "if",
      "what",
      "that",
      "who"
     ],
     "answer": 0,
     "explanation": "의문사가 없는 의문문(Is the museum open?)은 if로 이어요.",
     "trap": "if 대신 that 쓰기"
    },
    {
     "id": "m2-g10-amc04",
     "type": "mc",
     "instruction": "다음 중 어법상 틀린 문장을 고르세요.",
     "text": "",
     "options": [
      "I know who ate my cookies.",
      "Tell me what does she want.",
      "Do you know how much this bag is?",
      "I wonder if it will rain."
     ],
     "answer": 1,
     "explanation": "간접의문문에서는 does를 빼고 what she wants로 써요.",
     "trap": "간접의문문에 does 남기기"
    },
    {
     "id": "m2-g10-amc05",
     "type": "mc",
     "instruction": "다음 중 어법상 올바른 문장을 고르세요.",
     "text": "",
     "options": [
      "Do you know where is the nearest subway station?",
      "Do you know where the nearest subway station is?",
      "Do you know where the nearest subway station is it?",
      "Do you know where does the nearest subway station is?"
     ],
     "answer": 1,
     "explanation": "의문사 + 주어(the nearest subway station) + 동사(is) 순서예요.",
     "trap": "where is the station 순서 그대로 쓰기"
    },
    {
     "id": "m2-g10-amc06",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "Please tell me ___ this book.",
     "options": [
      "who wrote",
      "who did wrote",
      "who writed",
      "did who write"
     ],
     "answer": 0,
     "explanation": "의문사 who가 주어라서 순서 그대로 who wrote예요.",
     "trap": "did 넣기, write에 -ed 붙이기"
    },
    {
     "id": "m2-g10-amc07",
     "type": "mc",
     "instruction": "두 문장을 한 문장으로 바르게 바꾼 것을 고르세요.\nI don't know. + How many brothers does he have?",
     "text": "",
     "options": [
      "I don't know how many brothers he has.",
      "I don't know how many brothers does he have.",
      "I don't know how many brothers he have.",
      "I don't know how many he has brothers."
     ],
     "answer": 0,
     "explanation": "how many brothers를 함께 앞에 두고 주어 + 동사(he has)예요.",
     "trap": "does 남기기, how many와 명사 떼기"
    },
    {
     "id": "m2-g10-amc08",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "I'm not sure ___ the store sells batteries.",
     "options": [
      "whether",
      "what",
      "who",
      "which"
     ],
     "answer": 0,
     "explanation": "의문사가 없는 의문문(Does the store sell batteries?)은 whether(if)로 이어요.",
     "trap": "what 쓰기"
    },
    {
     "id": "m2-g10-amc09",
     "type": "mc",
     "instruction": "빈칸에 들어갈 말이 나머지 셋과 다른 것을 고르세요.",
     "text": "",
     "options": [
      "I don't know ___ he is busy now.",
      "Ask him ___ he likes pizza.",
      "I wonder ___ she bought yesterday.",
      "Can you check ___ the store is open?"
     ],
     "answer": 2,
     "explanation": "bought의 목적어를 묻는 what, 나머지는 '~인지'라서 if예요.",
     "trap": "모든 빈칸에 if 쓰기"
    },
    {
     "id": "m2-g10-amc10",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "Do you know how ___?",
     "options": [
      "tall that tower is",
      "that tower is tall",
      "tall is that tower",
      "is that tower tall"
     ],
     "answer": 0,
     "explanation": "how tall을 함께 두고 주어 + 동사(that tower is) 순서예요.",
     "trap": "how와 tall 떼기"
    },
    {
     "id": "m2-g10-amc11",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "I don't remember when ___ here.",
     "options": [
      "we came",
      "did we come",
      "came we",
      "did we came"
     ],
     "answer": 0,
     "explanation": "간접의문문은 did를 빼고 동사를 과거형 came으로 써요.",
     "trap": "did 남기기"
    },
    {
     "id": "m2-g10-amc12",
     "type": "mc",
     "instruction": "다음 중 어법상 올바른 문장을 고르세요.",
     "text": "",
     "options": [
      "Do you know what he bought yesterday?",
      "Do you know what did he buy yesterday?",
      "Do you know what he buy yesterday?",
      "Do you know what he buys yesterday?"
     ],
     "answer": 0,
     "explanation": "간접의문문은 did를 빼고 동사를 과거형 bought로 써요. yesterday라서 과거예요.",
     "trap": "did 남기기, 시제 안 맞추기"
    },
    {
     "id": "m2-g10-asa01",
     "type": "short",
     "instruction": "의문문을 간접의문문으로 바꿀 때 빈칸에 알맞은 말을 쓰세요.",
     "text": "Where does Mina live?\n→ I don't know where Mina ___.",
     "answers": [
      "lives"
     ],
     "explanation": "does를 빼고 동사에 -s를 붙여 lives예요.",
     "trap": "live, does live 쓰기"
    },
    {
     "id": "m2-g10-asa02",
     "type": "short",
     "instruction": "의문문을 간접의문문으로 바꿀 때 빈칸에 알맞은 말을 쓰세요.",
     "text": "Is the store open?\n→ I wonder ___ the store is open.",
     "answers": [
      "if",
      "whether"
     ],
     "explanation": "의문사가 없는 의문문은 if나 whether로 이어요.",
     "trap": "that 쓰기"
    },
    {
     "id": "m2-g10-asa03",
     "type": "short",
     "instruction": "의문문을 간접의문문으로 바꿀 때 빈칸에 알맞은 말을 쓰세요.",
     "text": "What did you eat for lunch?\n→ Tell me what you ___ for lunch.",
     "answers": [
      "ate"
     ],
     "explanation": "did를 빼고 동사를 과거형 ate로 써요.",
     "trap": "eat, did eat 쓰기"
    },
    {
     "id": "m2-g10-asa04",
     "type": "short",
     "instruction": "의문문을 간접의문문으로 바꿀 때 빈칸에 알맞은 말을 쓰세요.",
     "text": "Who made this cake?\n→ I want to know who ___ this cake.",
     "answers": [
      "made"
     ],
     "explanation": "의문사 who가 주어라서 순서 그대로 made예요.",
     "trap": "did make 쓰기"
    },
    {
     "id": "m2-g10-awr01",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "나는 그가 어디에서 일하는지 궁금하다.",
     "hint": "wonder, where, work",
     "modelAnswers": [
      "I wonder where he works."
     ],
     "explanation": "의문사 + 주어 + 동사 순서, does를 빼고 works예요.",
     "trap": "where does he work 쓰기"
    },
    {
     "id": "m2-g10-awr02",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "나는 그 박물관이 얼마나 먼지 모른다.",
     "hint": "know, how far, the museum",
     "modelAnswers": [
      "I don't know how far the museum is.",
      "I do not know how far the museum is."
     ],
     "explanation": "how far를 함께 두고 주어 + 동사(the museum is) 순서예요.",
     "trap": "how far is the museum 쓰기"
    },
    {
     "id": "m2-g10-awr03",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "나는 그가 내일 올지 궁금하다.",
     "hint": "wonder, if, come, tomorrow",
     "modelAnswers": [
      "I wonder if he will come tomorrow.",
      "I wonder whether he will come tomorrow.",
      "I wonder if he'll come tomorrow."
     ],
     "explanation": "'~인지'는 if예요. 이때 if 뒤에는 미래 일을 will로 써요.",
     "trap": "if he comes(조건의 if처럼) 쓰기"
    },
    {
     "id": "m2-g10-awr04",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "누가 창문을 깼는지 말해 줘.",
     "hint": "tell, who, break, the window",
     "modelAnswers": [
      "Tell me who broke the window.",
      "Please tell me who broke the window."
     ],
     "explanation": "의문사 who가 주어라서 who broke 순서 그대로예요.",
     "trap": "who did break 쓰기"
    }
   ]
  },
  "m3-g01": {
   "unitId": "m3-g01",
   "level": "advanced",
   "grade": "중3",
   "title": "과거완료 · 고난이도",
   "questions": [
    {
     "id": "m3-g01-amc01",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "When we got to the theater, the movie ___.",
     "options": [
      "had already started",
      "has already started",
      "already starts",
      "have already started"
     ],
     "answer": 0,
     "explanation": "도착한 것(과거)보다 영화 시작이 먼저라 had + 과거분사예요. has는 지금과 이어질 때 써요.",
     "trap": "과거 이야기에 현재완료 has 쓰기"
    },
    {
     "id": "m3-g01-amc02",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "I lost the watch that my grandfather ___ me.",
     "options": [
      "had given",
      "has given",
      "have given",
      "had gave"
     ],
     "answer": 0,
     "explanation": "잃어버린 것보다 받은 것이 먼저라 had given이에요. give의 과거분사는 given이에요.",
     "trap": "had 뒤에 과거형 gave 쓰기"
    },
    {
     "id": "m3-g01-amc03",
     "type": "mc",
     "instruction": "다음 중 어법상 틀린 문장을 고르세요.",
     "text": "",
     "options": [
      "Mina had never baked bread before she joined the club.",
      "I have finished my homework when Mom came home.",
      "When I arrived, everyone had gone home.",
      "He had lived in Busan for five years before he came here."
     ],
     "answer": 1,
     "explanation": "엄마가 오신 때(과거)보다 먼저 끝냈으니 had finished예요. 현재완료는 과거 시점과 함께 못 써요.",
     "trap": "과거 시점 문장에 have finished 쓰기"
    },
    {
     "id": "m3-g01-amc04",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "___ you ever been abroad before you entered middle school?",
     "options": [
      "Had",
      "Have",
      "Did",
      "Were"
     ],
     "answer": 0,
     "explanation": "중학교 입학(과거) 전까지의 경험이라 Had + 주어 + 과거분사예요.",
     "trap": "ever가 보이면 늘 Have 쓰기"
    },
    {
     "id": "m3-g01-amc05",
     "type": "mc",
     "instruction": "다음 중 어법상 올바른 문장을 고르세요.",
     "text": "",
     "options": [
      "By the time we arrived at the station, the train had left.",
      "By the time we arrived at the station, the train has left.",
      "By the time we arrived at the station, the train had leaved.",
      "By the time we had arrived at the station, the train has left."
     ],
     "answer": 0,
     "explanation": "도착(과거)보다 먼저 떠났으니 had left예요. leave의 과거분사는 left예요.",
     "trap": "has left 쓰기, leaved처럼 규칙 변화로 쓰기"
    },
    {
     "id": "m3-g01-amc06",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "She didn't recognize me because she ___ me for a long time.",
     "options": [
      "hadn't seen",
      "hasn't seen",
      "doesn't see",
      "hadn't saw"
     ],
     "answer": 0,
     "explanation": "알아보지 못한 때(과거)까지 오래 못 본 상태가 이어졌으니 hadn't seen이에요.",
     "trap": "hasn't seen 쓰기, had 뒤에 과거형 saw 쓰기"
    },
    {
     "id": "m3-g01-amc07",
     "type": "mc",
     "instruction": "빈칸에 들어갈 말이 나머지 셋과 다른 것을 고르세요.",
     "text": "",
     "options": [
      "When the police arrived, the thief ___ already run away.",
      "I ___ never ridden a horse before I visited the farm.",
      "I ___ already finished my homework, so I can play now.",
      "The bus ___ left when I got to the bus stop."
     ],
     "answer": 2,
     "explanation": "지금(can play now)과 이어지면 have, 과거의 한 때와 이어지면 had예요.",
     "trap": "already가 있으면 모두 had라고 생각하기"
    },
    {
     "id": "m3-g01-amc08",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "When I opened my bag, I realized that I ___ my wallet at home.",
     "options": [
      "had left",
      "have left",
      "has left",
      "had leave"
     ],
     "answer": 0,
     "explanation": "깨달은 때(과거)보다 지갑을 두고 온 것이 먼저라 had left예요.",
     "trap": "realized 뒤 that절에 현재완료 쓰기"
    },
    {
     "id": "m3-g01-amc09",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "How long ___ in Seoul before they moved to Busan?",
     "options": [
      "had they lived",
      "have they lived",
      "they had lived",
      "did they lived"
     ],
     "answer": 0,
     "explanation": "이사(과거) 전까지 이어진 일이라 과거완료, 의문문은 Had + 주어 + 과거분사예요.",
     "trap": "의문문 어순 놓치기, did 뒤 과거형 쓰기"
    },
    {
     "id": "m3-g01-amc10",
     "type": "mc",
     "instruction": "다음 중 어법상 틀린 문장을 고르세요.",
     "text": "",
     "options": [
      "I had already eaten lunch when he called.",
      "She had never flown before that trip.",
      "We had known each other for three years when we started the club.",
      "I have met him last year."
     ],
     "answer": 3,
     "explanation": "last year 같은 지난 때에는 현재완료를 못 써요: I met him last year.",
     "trap": "지난 시점 말과 현재완료 같이 쓰기"
    },
    {
     "id": "m3-g01-amc11",
     "type": "mc",
     "instruction": "두 문장을 한 문장으로 바르게 바꾼 것을 고르세요.\nMy friend finished the puzzle. Then I joined him.",
     "text": "",
     "options": [
      "When I joined my friend, he had already finished the puzzle.",
      "When I had joined my friend, he already finished the puzzle.",
      "When I joined my friend, he has already finished the puzzle.",
      "When I join my friend, he had already finished the puzzle."
     ],
     "answer": 0,
     "explanation": "먼저 일어난 일(퍼즐 끝내기)에 had + 과거분사를 써요. 나중 일인 joined는 과거형이에요.",
     "trap": "나중 일에 had 붙이기"
    },
    {
     "id": "m3-g01-amc12",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "I was nervous on the stage because I ___ in front of so many people before.",
     "options": [
      "had never sung",
      "have never sung",
      "had never sang",
      "never had sung"
     ],
     "answer": 0,
     "explanation": "never는 had와 과거분사 사이에 와요. sing의 과거분사는 sung이에요.",
     "trap": "sang 쓰기, never를 had 앞에 두기"
    },
    {
     "id": "m3-g01-asa01",
     "type": "short",
     "instruction": "괄호 안의 말을 이용해 과거완료(had + 과거분사)로 빈칸에 쓰세요.",
     "text": "When I woke up, my parents ___ for work. (already, leave)",
     "answers": [
      "had already left"
     ],
     "explanation": "일어난 것보다 먼저 떠났으니 had already left예요. already는 had 뒤에 와요.",
     "trap": "already had left, had already leaved 쓰기"
    },
    {
     "id": "m3-g01-asa02",
     "type": "short",
     "instruction": "괄호 안의 말을 이용해 과거완료(had + 과거분사)로 빈칸에 쓰세요.",
     "text": "I ___ a koala before I visited Australia. (never, see)",
     "answers": [
      "had never seen"
     ],
     "explanation": "호주에 가기 전까지의 경험이라 had never seen이에요. see의 과거분사는 seen이에요.",
     "trap": "had never saw 쓰기"
    },
    {
     "id": "m3-g01-asa03",
     "type": "short",
     "instruction": "괄호 안의 말을 이용해 과거완료(had + 과거분사)로 빈칸에 쓰세요.",
     "text": "He was very hungry because he ___ breakfast. (not, eat)",
     "answers": [
      "hadn't eaten",
      "had not eaten"
     ],
     "explanation": "배고팠던 때(과거)보다 먼저 아침을 거른 것이라 hadn't eaten이에요.",
     "trap": "hadn't ate, didn't eaten 쓰기"
    },
    {
     "id": "m3-g01-asa04",
     "type": "short",
     "instruction": "괄호 안의 말을 바르게 배열해 빈칸에 쓰세요.",
     "text": "When we reached the top of the mountain, the sun ___. (set, already, had)",
     "answers": [
      "had already set"
     ],
     "explanation": "already는 had와 과거분사 사이에 와서 had already set이에요. set의 과거분사는 set이에요.",
     "trap": "already를 had 앞이나 문장 끝에 두기"
    },
    {
     "id": "m3-g01-awr01",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "내가 집에 돌아왔을 때, 누군가 창문을 깨 놓았었다.",
     "hint": "come back home, someone, break, the window",
     "modelAnswers": [
      "When I came back home, someone had broken the window.",
      "When I came home, someone had broken the window.",
      "When I got home, someone had broken the window.",
      "Someone had broken the window when I came back home."
     ],
     "explanation": "돌아온 것(과거)보다 창문이 깨진 것이 먼저라 had broken이에요.",
     "trap": "had broke, has broken 쓰기"
    },
    {
     "id": "m3-g01-awr02",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "나는 그 영화를 보기 전에 그 책을 읽었었다.",
     "hint": "read the book, before, watch the movie",
     "modelAnswers": [
      "I had read the book before I watched the movie.",
      "Before I watched the movie, I had read the book.",
      "I had read the book before watching the movie."
     ],
     "explanation": "먼저 한 일(책 읽기)에 had read, 나중 일(영화 보기)은 과거형이에요.",
     "trap": "나중 일인 watched에 had 붙이기"
    },
    {
     "id": "m3-g01-awr03",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "그는 지난주에 잃어버렸던 열쇠를 찾았다.",
     "hint": "find, the key, that, lose, last week",
     "modelAnswers": [
      "He found the key that he had lost last week.",
      "He found the key which he had lost last week.",
      "He found the key he had lost last week."
     ],
     "explanation": "찾은 것보다 잃어버린 것이 먼저라 had lost예요.",
     "trap": "found에 had 붙이기, had losed 쓰기"
    },
    {
     "id": "m3-g01-awr04",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "너는 그 시험 전에 그 단어들을 외웠었니?",
     "hint": "memorize, the words, before, the test",
     "modelAnswers": [
      "Had you memorized the words before the test?",
      "Had you memorized those words before the test?"
     ],
     "explanation": "과거완료 의문문은 Had + 주어 + 과거분사예요.",
     "trap": "Have you memorized, Did you memorized 쓰기"
    }
   ]
  },
  "m3-g02": {
   "unitId": "m3-g02",
   "level": "advanced",
   "grade": "중3",
   "title": "관계대명사 what · 고난이도",
   "questions": [
    {
     "id": "m3-g02-amc01",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "___ worries me most is the math test.",
     "options": [
      "What",
      "That",
      "Which",
      "It"
     ],
     "answer": 0,
     "explanation": "앞에 꾸밀 명사가 없고 '~하는 것'이라 What이에요.",
     "trap": "'~하는 것'에 That 쓰기"
    },
    {
     "id": "m3-g02-amc02",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "Is this the jacket ___ you were talking about?",
     "options": [
      "that",
      "what",
      "about what",
      "where"
     ],
     "answer": 0,
     "explanation": "앞에 the jacket(선행사)이 있으면 what을 못 써요. about이 끝에 있으니 that(which)이에요.",
     "trap": "'~한 것'으로 읽고 what 쓰기"
    },
    {
     "id": "m3-g02-amc03",
     "type": "mc",
     "instruction": "빈칸에 들어갈 말이 나머지 셋과 다른 것을 고르세요.",
     "text": "",
     "options": [
      "___ she told me was a secret.",
      "I can't believe ___ I saw.",
      "This is the house ___ my aunt lives in.",
      "Please give back ___ you took from my desk."
     ],
     "answer": 2,
     "explanation": "the house라는 선행사가 있어서 which(that), 나머지는 선행사가 없어 what이에요.",
     "trap": "모든 빈칸에 what 쓰기"
    },
    {
     "id": "m3-g02-amc04",
     "type": "mc",
     "instruction": "다음 중 어법상 틀린 문장을 고르세요.",
     "text": "",
     "options": [
      "What he cooked tasted great.",
      "I'll give you that you want.",
      "Tell me what happened.",
      "Nobody knew what he wanted."
     ],
     "answer": 1,
     "explanation": "선행사 없이 '~하는 것'은 what이에요: what you want.",
     "trap": "what 자리에 that 쓰기"
    },
    {
     "id": "m3-g02-amc05",
     "type": "mc",
     "instruction": "다음 중 어법상 올바른 문장을 고르세요.",
     "text": "",
     "options": [
      "What surprised me was his kind smile.",
      "What surprised me were his kind smile.",
      "That surprised me was his kind smile.",
      "Which surprised me was his kind smile."
     ],
     "answer": 0,
     "explanation": "What이 이끄는 말이 주어면 하나로 보아 was예요. That·Which는 선행사 없이 못 써요.",
     "trap": "What 대신 That·Which 쓰기"
    },
    {
     "id": "m3-g02-amc06",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "I didn't understand ___ the teacher explained in class.",
     "options": [
      "what",
      "that",
      "which",
      "who"
     ],
     "answer": 0,
     "explanation": "understand의 목적어 자리이고 선행사가 없어서 what이에요. 뒤 문장에 목적어가 빠져 있어요.",
     "trap": "뒤 문장이 완전하다고 보고 that 쓰기"
    },
    {
     "id": "m3-g02-amc07",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "The problem is ___ we don't have enough time.",
     "options": [
      "that",
      "what",
      "which",
      "who"
     ],
     "answer": 0,
     "explanation": "뒤 문장(we don't have enough time)에 빠진 것이 없으면 접속사 that이에요. 빠진 것이 있을 때 what이에요.",
     "trap": "be동사 뒤 '~라는 것'이라 what 쓰기"
    },
    {
     "id": "m3-g02-amc08",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "Health is ___ matters most to me.",
     "options": [
      "what",
      "that",
      "which",
      "it"
     ],
     "answer": 0,
     "explanation": "be동사 뒤 보어 자리에 '~하는 것'이라 what이에요. 앞에 선행사가 없어요.",
     "trap": "보어 자리에 that 쓰기"
    },
    {
     "id": "m3-g02-amc09",
     "type": "mc",
     "instruction": "다음 문장과 뜻이 같은 것을 고르세요.\nThe thing that I want to eat is pizza.",
     "text": "",
     "options": [
      "What I want to eat is pizza.",
      "That I want to eat is pizza.",
      "What I want to eat it is pizza.",
      "The thing what I want to eat is pizza."
     ],
     "answer": 0,
     "explanation": "the thing that = what이에요. the thing what처럼 둘을 같이 쓰지 않아요.",
     "trap": "the thing what 쓰기"
    },
    {
     "id": "m3-g02-amc10",
     "type": "mc",
     "instruction": "다음 중 어법상 올바른 문장을 고르세요.",
     "text": "",
     "options": [
      "I'll show you what I have made.",
      "I'll show you what I have made it.",
      "I'll show you that I have made.",
      "I'll show you the thing what I have made."
     ],
     "answer": 0,
     "explanation": "what 뒤에는 목적어가 빠진 문장이 와요. made it처럼 목적어를 또 쓰지 않아요.",
     "trap": "what 뒤에 목적어 it 다시 쓰기"
    },
    {
     "id": "m3-g02-amc11",
     "type": "mc",
     "instruction": "다음 중 어법상 틀린 문장을 고르세요.",
     "text": "",
     "options": [
      "What I like about him is his honesty.",
      "Money is not what makes people happy.",
      "The book what I borrowed was interesting.",
      "What we saw last night was amazing."
     ],
     "answer": 2,
     "explanation": "선행사(The book)가 있으면 that이나 which를 써요.",
     "trap": "선행사 뒤에 what 쓰기"
    },
    {
     "id": "m3-g02-amc12",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "This is all ___ I have.",
     "options": [
      "that",
      "what",
      "who",
      "where"
     ],
     "answer": 0,
     "explanation": "all이 선행사라서 that을 써요. all what이라고 쓰지 않아요.",
     "trap": "all 뒤에 what 쓰기"
    },
    {
     "id": "m3-g02-asa01",
     "type": "short",
     "instruction": "빈칸에 알맞은 한 단어를 쓰세요.",
     "text": "___ she cooked for us was really delicious.",
     "answers": [
      "What"
     ],
     "explanation": "선행사가 없고 '~한 것'이라 What이에요. cooked 뒤 목적어가 빠져 있어요.",
     "trap": "That 쓰기"
    },
    {
     "id": "m3-g02-asa02",
     "type": "short",
     "instruction": "빈칸에 알맞은 한 단어를 쓰세요.",
     "text": "The thing ___ made me angry was his lie.",
     "answers": [
      "that",
      "which"
     ],
     "explanation": "선행사 The thing이 있으니 that(which)이에요. what은 선행사와 같이 못 써요.",
     "trap": "'~한 것'이라 what 쓰기"
    },
    {
     "id": "m3-g02-asa03",
     "type": "short",
     "instruction": "두 문장의 뜻이 같도록 빈칸에 알맞은 한 단어를 쓰세요.\nDid you hear the thing that she said?",
     "text": "Did you hear ___ she said?",
     "answers": [
      "what"
     ],
     "explanation": "the thing that = what이에요.",
     "trap": "that 쓰기"
    },
    {
     "id": "m3-g02-asa04",
     "type": "short",
     "instruction": "괄호 안의 말을 바르게 배열해 빈칸에 쓰세요.",
     "text": "This book is exactly ___. (what, was, I, looking, for)",
     "answers": [
      "what I was looking for"
     ],
     "explanation": "what + 주어 + 동사 순서로 what I was looking for예요. for는 끝에 와요.",
     "trap": "what was I 같은 의문문 어순 쓰기"
    },
    {
     "id": "m3-g02-awr01",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "내가 가장 좋아하는 것은 여행이다.",
     "hint": "what, like most, traveling",
     "modelAnswers": [
      "What I like most is traveling.",
      "What I like the most is traveling.",
      "What I like best is traveling.",
      "What I like most is travelling.",
      "What I like most is to travel."
     ],
     "explanation": "'~하는 것'은 what이고, What ~ 주어는 is로 받아요.",
     "trap": "That I like 쓰기"
    },
    {
     "id": "m3-g02-awr02",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "나는 그가 말한 것을 믿을 수 없었다.",
     "hint": "can't believe, what, say",
     "modelAnswers": [
      "I couldn't believe what he said.",
      "I could not believe what he said."
     ],
     "explanation": "선행사 없는 '~한 것'이라 what, 지난 일이라 couldn't예요.",
     "trap": "that he said 쓰기"
    },
    {
     "id": "m3-g02-awr03",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "그녀가 나에게 준 것은 작은 상자였다.",
     "hint": "what, give, a small box",
     "modelAnswers": [
      "What she gave me was a small box.",
      "What she gave to me was a small box."
     ],
     "explanation": "'그녀가 준 것'은 What she gave me, 주어 덩어리는 was로 받아요.",
     "trap": "what 뒤에 목적어 it 더 쓰기"
    },
    {
     "id": "m3-g02-awr04",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "이것이 내가 사고 싶었던 것이다.",
     "hint": "this, what, want to buy",
     "modelAnswers": [
      "This is what I wanted to buy."
     ],
     "explanation": "보어 자리 '~한 것'은 what이에요.",
     "trap": "This is that I wanted 쓰기"
    }
   ]
  },
  "m3-g03": {
   "unitId": "m3-g03",
   "level": "advanced",
   "grade": "중3",
   "title": "관계부사 · 고난이도",
   "questions": [
    {
     "id": "m3-g03-amc01",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "Busan is the city ___ my father grew up.",
     "options": [
      "where",
      "which",
      "what",
      "when"
     ],
     "answer": 0,
     "explanation": "장소(the city) 뒤에 빠진 것 없는 문장(my father grew up)이 오면 where예요.",
     "trap": "장소 뒤에 which 쓰기"
    },
    {
     "id": "m3-g03-amc02",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "This is the town ___ many tourists visit every summer.",
     "options": [
      "that",
      "where",
      "what",
      "when"
     ],
     "answer": 0,
     "explanation": "visit은 목적어가 필요해서 관계대명사 that(which)이에요. 장소라고 늘 where가 아니에요.",
     "trap": "장소라서 where 쓰기"
    },
    {
     "id": "m3-g03-amc03",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "I'll never forget the summer ___ we traveled to Jeju together.",
     "options": [
      "when",
      "where",
      "which",
      "what"
     ],
     "answer": 0,
     "explanation": "시간(the summer) 뒤에 완전한 문장이 오면 when이에요.",
     "trap": "Jeju(장소)를 보고 where 쓰기"
    },
    {
     "id": "m3-g03-amc04",
     "type": "mc",
     "instruction": "다음 중 어법상 틀린 문장을 고르세요.",
     "text": "",
     "options": [
      "I know the reason why the store closed.",
      "I don't like the way how he talks.",
      "This is how she keeps her room clean.",
      "Summer is the season when we go swimming."
     ],
     "answer": 1,
     "explanation": "the way와 how는 같이 못 써요: the way he talks 또는 how he talks예요.",
     "trap": "the way how 같이 쓰기"
    },
    {
     "id": "m3-g03-amc05",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "Tell me ___ you made this cake. It's delicious.",
     "options": [
      "how",
      "the way how",
      "which",
      "what"
     ],
     "answer": 0,
     "explanation": "만든 방법을 묻는 것이라 how예요. the way how로 쓰지 않아요.",
     "trap": "the way how 쓰기, what 쓰기"
    },
    {
     "id": "m3-g03-amc06",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "This is the house ___ my grandparents live.",
     "options": [
      "in which",
      "which",
      "in that",
      "what"
     ],
     "answer": 0,
     "explanation": "where = in which예요. 전치사 바로 뒤에는 that을 못 써요.",
     "trap": "which만 쓰기, in that 쓰기"
    },
    {
     "id": "m3-g03-amc07",
     "type": "mc",
     "instruction": "빈칸에 들어갈 말이 나머지 셋과 다른 것을 고르세요.",
     "text": "",
     "options": [
      "Do you remember the year ___ you started school?",
      "Winter is the season ___ it snows a lot.",
      "This is the park ___ we often play soccer.",
      "Do you know the time ___ the train leaves?"
     ],
     "answer": 2,
     "explanation": "장소 the park 뒤라서 where, 나머지는 시간 뒤라서 when이에요.",
     "trap": "모든 빈칸에 when 쓰기"
    },
    {
     "id": "m3-g03-amc08",
     "type": "mc",
     "instruction": "다음 중 어법상 올바른 문장을 고르세요.",
     "text": "",
     "options": [
      "I know a café where we can study quietly.",
      "I know a café which we can study quietly.",
      "I know a café where can we study quietly.",
      "I know a café what we can study quietly."
     ],
     "answer": 0,
     "explanation": "뒤 문장(we can study quietly)이 완전하니 where예요.",
     "trap": "장소 뒤에 which 쓰기"
    },
    {
     "id": "m3-g03-amc09",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "I had a bad cold yesterday. That's ___ I was absent from school.",
     "options": [
      "why",
      "where",
      "which",
      "what"
     ],
     "answer": 0,
     "explanation": "앞 문장이 이유이고 '그래서 ~했다'는 That's why예요.",
     "trap": "That's what, That's which 쓰기"
    },
    {
     "id": "m3-g03-amc10",
     "type": "mc",
     "instruction": "다음 중 어법상 틀린 문장을 고르세요.",
     "text": "",
     "options": [
      "Seoul is the city where I want to live.",
      "Seoul is the city which I want to visit.",
      "Seoul is the city in which I want to live.",
      "Seoul is the city which I want to live."
     ],
     "answer": 3,
     "explanation": "live는 목적어를 안 받아서 where(in which)를 쓰거나 which ~ live in으로 써요.",
     "trap": "live 뒤에 in 없이 which 쓰기"
    },
    {
     "id": "m3-g03-amc11",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "The reason ___ he left early is still a secret.",
     "options": [
      "why",
      "where",
      "how",
      "what"
     ],
     "answer": 0,
     "explanation": "the reason 뒤에는 why를 써요.",
     "trap": "the reason 뒤에 how 쓰기"
    },
    {
     "id": "m3-g03-amc12",
     "type": "mc",
     "instruction": "다음 중 어법상 올바른 문장을 고르세요.",
     "text": "",
     "options": [
      "The day when I arrived in Paris was rainy.",
      "The day where I arrived in Paris was rainy.",
      "The day which I arrived in Paris was rainy.",
      "The day how I arrived in Paris was rainy."
     ],
     "answer": 0,
     "explanation": "시간 the day 뒤에 완전한 문장이 오면 when이에요.",
     "trap": "Paris(장소)를 보고 where 쓰기"
    },
    {
     "id": "m3-g03-asa01",
     "type": "short",
     "instruction": "빈칸에 알맞은 한 단어를 쓰세요.",
     "text": "I want to live in a house ___ there is a big garden.",
     "answers": [
      "where"
     ],
     "explanation": "장소(a house) 뒤에 완전한 문장이 오니 where예요.",
     "trap": "which 쓰기"
    },
    {
     "id": "m3-g03-asa02",
     "type": "short",
     "instruction": "빈칸에 알맞은 한 단어를 쓰세요.",
     "text": "Nobody knows the reason ___ the bus was late today.",
     "answers": [
      "why",
      "that"
     ],
     "explanation": "the reason 뒤에는 why(that)를 써요.",
     "trap": "which 쓰기"
    },
    {
     "id": "m3-g03-asa03",
     "type": "short",
     "instruction": "두 문장의 뜻이 같도록 빈칸에 알맞은 한 단어를 쓰세요.\nThis is the room in which I study.",
     "text": "This is the room ___ I study.",
     "answers": [
      "where"
     ],
     "explanation": "in which = where예요.",
     "trap": "which 쓰기"
    },
    {
     "id": "m3-g03-asa04",
     "type": "short",
     "instruction": "괄호 안의 말을 바르게 배열해 빈칸에 쓰세요.",
     "text": "Can you show me ___? (you, the way, this robot, built)",
     "answers": [
      "the way you built this robot"
     ],
     "explanation": "the way 뒤에 바로 주어 + 동사가 와요. how를 함께 쓰지 않아요.",
     "trap": "the way how 쓰기"
    },
    {
     "id": "m3-g03-awr01",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "이곳은 우리 엄마가 일하시는 은행이다.",
     "hint": "this, the bank, where, work",
     "modelAnswers": [
      "This is the bank where my mom works.",
      "This is the bank where my mother works.",
      "This is the bank in which my mom works.",
      "This is the bank that my mom works at.",
      "This is the bank my mom works at."
     ],
     "explanation": "장소 + 완전한 문장은 where예요. 엄마는 3인칭 단수라 works예요.",
     "trap": "which my mom works 쓰기, work 쓰기"
    },
    {
     "id": "m3-g03-awr02",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "그가 왜 화가 났는지 그 이유를 말해 줘.",
     "hint": "tell me, the reason, why, angry",
     "modelAnswers": [
      "Tell me the reason why he was angry.",
      "Tell me the reason why he got angry.",
      "Tell me why he was angry.",
      "Tell me the reason he was angry."
     ],
     "explanation": "the reason why + 주어 + 동사예요. 의문문 어순(why was he)으로 쓰지 않아요.",
     "trap": "why was he angry 어순 쓰기"
    },
    {
     "id": "m3-g03-awr03",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "나는 우리 가족이 함께 캠핑을 갔던 그 주말을 잊을 수 없다.",
     "hint": "can't forget, the weekend, when, go camping, together",
     "modelAnswers": [
      "I can't forget the weekend when my family went camping together.",
      "I can't forget the weekend my family went camping together.",
      "I cannot forget the weekend when my family went camping together."
     ],
     "explanation": "시간 the weekend 뒤에 when + 주어 + 동사예요.",
     "trap": "the weekend which 쓰기"
    },
    {
     "id": "m3-g03-awr04",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "이것이 그녀가 영어를 잘하게 된 방법이다.",
     "hint": "this, how, become good at English",
     "modelAnswers": [
      "This is how she became good at English.",
      "This is the way she became good at English.",
      "This is the way in which she became good at English."
     ],
     "explanation": "방법은 how 또는 the way, 둘을 같이 쓰지 않아요.",
     "trap": "the way how 쓰기"
    }
   ]
  },
  "m3-g04": {
   "unitId": "m3-g04",
   "level": "advanced",
   "grade": "중3",
   "title": "관계사 심화 · 고난이도",
   "questions": [
    {
     "id": "m3-g04-amc01",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "My aunt, ___ lives in Daegu, visits us every summer.",
     "options": [
      "who",
      "that",
      "which",
      "what"
     ],
     "answer": 0,
     "explanation": "콤마로 덧붙이는 말(계속적 용법)에는 that을 못 써요. 사람이라 who예요.",
     "trap": "콤마 뒤에 that 쓰기"
    },
    {
     "id": "m3-g04-amc02",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "Tom forgot his mom's birthday, ___ made her a little sad.",
     "options": [
      "which",
      "that",
      "what",
      "who"
     ],
     "answer": 0,
     "explanation": "앞 문장 전체(생일을 잊은 일)를 받을 때는 , which예요.",
     "trap": "앞 문장을 받는데 that·what 쓰기"
    },
    {
     "id": "m3-g04-amc03",
     "type": "mc",
     "instruction": "다음 중 어법상 틀린 문장을 고르세요.",
     "text": "",
     "options": [
      "This is the girl with whom I went to the concert.",
      "Is this the box in that you keep your toys?",
      "The ladder on which he stood was very old.",
      "I met Mina, who is my best friend's sister."
     ],
     "answer": 1,
     "explanation": "전치사 바로 뒤에는 that을 못 써요: in which예요.",
     "trap": "전치사 뒤에 that 쓰기"
    },
    {
     "id": "m3-g04-amc04",
     "type": "mc",
     "instruction": "다음 중 어법상 올바른 문장을 고르세요.",
     "text": "",
     "options": [
      "The book I borrowed from you was really fun.",
      "The girl lives next door is my classmate.",
      "I have a friend, can speak three languages.",
      "The pen I bought it yesterday is broken."
     ],
     "answer": 0,
     "explanation": "목적격 관계대명사는 뺄 수 있지만 주격은 못 빼요. 뺀 자리에 it을 또 쓰지 않아요.",
     "trap": "주격 관계대명사 빼기"
    },
    {
     "id": "m3-g04-amc05",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "The girl to ___ I gave the flowers smiled at me.",
     "options": [
      "whom",
      "who",
      "that",
      "which"
     ],
     "answer": 0,
     "explanation": "전치사 바로 뒤에는 사람이면 whom, 물건이면 which예요.",
     "trap": "전치사 뒤에 who·that 쓰기"
    },
    {
     "id": "m3-g04-amc06",
     "type": "mc",
     "instruction": "빈칸에 들어갈 말이 나머지 셋과 다른 것을 고르세요.",
     "text": "",
     "options": [
      "My dad bought me a watch, ___ was very expensive.",
      "She lost her bag, ___ had her passport in it.",
      "I have a cousin, ___ is a famous cook.",
      "We visited the museum, ___ was closed."
     ],
     "answer": 2,
     "explanation": "사람 a cousin 뒤라서 who, 나머지는 물건·장소라서 which예요.",
     "trap": "모든 빈칸에 which 쓰기"
    },
    {
     "id": "m3-g04-amc07",
     "type": "mc",
     "instruction": "두 문장의 뜻이 같도록 할 때 빈칸에 알맞은 것을 고르세요.\nI have two sisters, who are nurses.",
     "text": "I have two sisters, and ___ are nurses.",
     "options": [
      "they",
      "who",
      "which",
      "that"
     ],
     "answer": 0,
     "explanation": ", who는 and they와 뜻이 같아요. and 뒤에는 대명사 they를 써요.",
     "trap": "and 뒤에도 who 쓰기"
    },
    {
     "id": "m3-g04-amc08",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "This is the bench ___ we sat together.",
     "options": [
      "on which",
      "which",
      "on that",
      "on who"
     ],
     "answer": 0,
     "explanation": "sit on the bench라서 on which예요. 전치사 뒤에 that은 못 와요.",
     "trap": "on 없이 which만 쓰기"
    },
    {
     "id": "m3-g04-amc09",
     "type": "mc",
     "instruction": "다음 중 어법상 틀린 문장을 고르세요.",
     "text": "",
     "options": [
      "Jeju, which is a big island, is famous for oranges.",
      "My mother, that is a teacher, is very kind.",
      "We stayed in Sokcho, where we ate fresh fish.",
      "Tom, whom I met at camp, sends me letters."
     ],
     "answer": 1,
     "explanation": "콤마 뒤 계속적 용법에는 that을 못 써요: , who is a teacher예요.",
     "trap": "계속적 용법에 that 쓰기"
    },
    {
     "id": "m3-g04-amc10",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "Let's meet on Saturday, ___ we don't have school.",
     "options": [
      "when",
      "which",
      "that",
      "where"
     ],
     "answer": 0,
     "explanation": "시간(on Saturday)에 덧붙이는 말이고 뒤 문장이 완전하니 , when이에요.",
     "trap": "시간 뒤에 which 쓰기"
    },
    {
     "id": "m3-g04-amc11",
     "type": "mc",
     "instruction": "다음 중 어법상 올바른 문장을 고르세요.",
     "text": "",
     "options": [
      "The house in which I grew up is near the sea.",
      "The house in I grew up is near the sea.",
      "The house in where I grew up is near the sea.",
      "The house which I grew up is near the sea."
     ],
     "answer": 0,
     "explanation": "grow up in the house라서 in which예요. which만 쓰면 in을 문장 끝에 둬야 해요.",
     "trap": "in을 빼고 which만 쓰기"
    },
    {
     "id": "m3-g04-amc12",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "Mina is the student ___ I told you about.",
     "options": [
      "that",
      "what",
      "about whom",
      "where"
     ],
     "answer": 0,
     "explanation": "about이 끝에 있으니 that(who)이에요. about whom을 쓰면 끝의 about을 빼야 해요.",
     "trap": "전치사를 두 번 쓰기"
    },
    {
     "id": "m3-g04-asa01",
     "type": "short",
     "instruction": "빈칸에 알맞은 한 단어를 쓰세요.",
     "text": "I have a dog, ___ name is Max.",
     "answers": [
      "whose"
     ],
     "explanation": "dog의 이름이라 소유격 whose예요.",
     "trap": "who·which 쓰기"
    },
    {
     "id": "m3-g04-asa02",
     "type": "short",
     "instruction": "빈칸에 알맞은 한 단어를 쓰세요.",
     "text": "This is the pool in ___ I learned to swim.",
     "answers": [
      "which"
     ],
     "explanation": "전치사 in 바로 뒤라서 which예요. that은 못 와요.",
     "trap": "in that 쓰기"
    },
    {
     "id": "m3-g04-asa03",
     "type": "short",
     "instruction": "빈칸에 알맞은 한 단어를 쓰세요.",
     "text": "It rained all day, ___ ruined our picnic.",
     "answers": [
      "which"
     ],
     "explanation": "앞 문장 전체(하루 종일 비가 온 일)를 받으니 , which예요.",
     "trap": "that 쓰기"
    },
    {
     "id": "m3-g04-asa04",
     "type": "short",
     "instruction": "두 문장의 뜻이 같도록 빈칸에 알맞은 한 단어를 쓰세요.\nI met a girl, and she was from Brazil.",
     "text": "I met a girl, ___ was from Brazil.",
     "answers": [
      "who"
     ],
     "explanation": "and she = , who예요. 계속적 용법이라 that은 못 써요.",
     "trap": "that 쓰기"
    },
    {
     "id": "m3-g04-awr01",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "나는 Emma를 존경하는데, 그녀는 다섯 개의 언어를 말한다.",
     "hint": "respect Emma, who, speak five languages",
     "modelAnswers": [
      "I respect Emma, who speaks five languages.",
      "I respect Emma, who can speak five languages."
     ],
     "explanation": "계속적 용법은 콤마 + who예요. that은 못 써요.",
     "trap": "콤마 뒤에 that 쓰기"
    },
    {
     "id": "m3-g04-awr02",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "그녀는 매일 아침 운동을 하는데, 그것이 그녀를 건강하게 한다.",
     "hint": "exercise, every morning, which, keep, healthy",
     "modelAnswers": [
      "She exercises every morning, which keeps her healthy.",
      "She works out every morning, which keeps her healthy."
     ],
     "explanation": "앞 문장 전체를 받으니 , which예요. which가 받는 일은 하나라 keeps예요.",
     "trap": "that keeps 쓰기, keep 쓰기"
    },
    {
     "id": "m3-g04-awr03",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "그녀는 내가 함께 일하는 사람이다.",
     "hint": "the person, with whom, work",
     "modelAnswers": [
      "She is the person with whom I work.",
      "She is the person whom I work with.",
      "She is the person who I work with.",
      "She is the person that I work with.",
      "She is the person I work with."
     ],
     "explanation": "work with the person이라 with whom이에요. 전치사 뒤에는 that을 못 써요.",
     "trap": "with that, with who 쓰기"
    },
    {
     "id": "m3-g04-awr04",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "우리는 부산에 갔는데, 그곳에서 해산물을 많이 먹었다.",
     "hint": "go to Busan, where, eat, a lot of seafood",
     "modelAnswers": [
      "We went to Busan, where we ate a lot of seafood.",
      "We went to Busan, where we had a lot of seafood."
     ],
     "explanation": "장소 + 콤마 where는 and there 뜻이에요.",
     "trap": "which we ate 쓰기"
    }
   ]
  },
  "m3-g05": {
   "unitId": "m3-g05",
   "level": "advanced",
   "grade": "중3",
   "title": "분사구문 · 고난이도",
   "questions": [
    {
     "id": "m3-g05-amc01",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "___ for the bus, I saw my old teacher.",
     "options": [
      "Waiting",
      "Waited",
      "To waiting",
      "Wait"
     ],
     "answer": 0,
     "explanation": "내가 버스를 '기다리던' 것이라 능동 -ing예요: Waiting.",
     "trap": "지난 일이라서 Waited 쓰기"
    },
    {
     "id": "m3-g05-amc02",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "___ in 1900, this bridge is still strong.",
     "options": [
      "Built",
      "Building",
      "Build",
      "To build"
     ],
     "answer": 0,
     "explanation": "다리는 '지어진' 것이라 (Being) Built예요.",
     "trap": "-ing로 시작하기"
    },
    {
     "id": "m3-g05-amc03",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "___ the way, we asked a police officer for help.",
     "options": [
      "Not knowing",
      "Knowing not",
      "Don't knowing",
      "Not know"
     ],
     "answer": 0,
     "explanation": "분사구문의 부정은 not을 맨 앞에 둬요: Not knowing.",
     "trap": "not을 뒤에 두기, Don't 쓰기"
    },
    {
     "id": "m3-g05-amc04",
     "type": "mc",
     "instruction": "다음 중 어법상 틀린 문장을 고르세요.",
     "text": "",
     "options": [
      "Riding my bike, I passed my old school.",
      "Opened the door, I saw a big dog.",
      "Smiling brightly, the girl waved at us.",
      "Listening to music, she did her homework."
     ],
     "answer": 1,
     "explanation": "내가 문을 '연' 것이라 Opening이에요. 과거분사는 '~된' 뜻이에요.",
     "trap": "과거 일이라 과거형으로 시작하기"
    },
    {
     "id": "m3-g05-amc05",
     "type": "mc",
     "instruction": "다음 중 어법상 올바른 문장을 고르세요.",
     "text": "",
     "options": [
      "Seen from far away, the rock looks like a face.",
      "Seeing from far away, the rock looks like a face.",
      "See from far away, the rock looks like a face.",
      "Being seeing from far away, the rock looks like a face."
     ],
     "answer": 0,
     "explanation": "바위는 '보이는' 것이라 Seen(= Being seen)이에요.",
     "trap": "보다(see)라서 Seeing 쓰기"
    },
    {
     "id": "m3-g05-amc06",
     "type": "mc",
     "instruction": "두 문장의 뜻이 같도록 할 때 빈칸에 알맞은 것을 고르세요.\nBecause I had a bad headache, I left school early.",
     "text": "___, I left school early.",
     "options": [
      "Having a bad headache",
      "Had a bad headache",
      "Have a bad headache",
      "To having a bad headache"
     ],
     "answer": 0,
     "explanation": "접속사와 같은 주어(I)를 빼고 동사 had를 -ing로 바꿔요: Having.",
     "trap": "had를 그대로 쓰기"
    },
    {
     "id": "m3-g05-amc07",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "___ alone, the baby began to cry.",
     "options": [
      "Left",
      "Leaving",
      "Leave",
      "Being leaving"
     ],
     "answer": 0,
     "explanation": "아기가 '혼자 남겨진' 것이라 (Being) Left예요.",
     "trap": "아기가 주어라서 Leaving 쓰기"
    },
    {
     "id": "m3-g05-amc08",
     "type": "mc",
     "instruction": "괄호 안의 말을 알맞은 모양으로 바꿀 때, 모양(-ing / 과거분사)이 나머지 셋과 다른 것을 고르세요.",
     "text": "",
     "options": [
      "___ to music, he cleaned his room. (listen)",
      "___ the window, I felt the cold wind. (open)",
      "___ by many people, the song became a hit. (love)",
      "___ dinner, he watched TV. (eat)"
     ],
     "answer": 2,
     "explanation": "노래는 '사랑받은' 것이라 Loved, 나머지는 주어가 하는 일이라 -ing예요.",
     "trap": "모두 -ing로 쓰기"
    },
    {
     "id": "m3-g05-amc09",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "___ this medicine, you will feel better soon.",
     "options": [
      "Taking",
      "Taken",
      "Take",
      "To taking"
     ],
     "answer": 0,
     "explanation": "'이 약을 먹으면'(조건)의 분사구문이에요. 네가 먹는 것이라 Taking이에요.",
     "trap": "Take로 시작하기 (그러면 and가 필요해요)"
    },
    {
     "id": "m3-g05-amc10",
     "type": "mc",
     "instruction": "다음 중 어법상 틀린 문장을 고르세요.",
     "text": "",
     "options": [
      "Humming a song, he washed the car.",
      "Born in Canada, he speaks English well.",
      "Being hungry, so I ate some bread.",
      "Living near the school, I am never late."
     ],
     "answer": 2,
     "explanation": "분사구문이 접속사 역할을 하니 so를 또 쓰면 안 돼요.",
     "trap": "분사구문 뒤에 so·and 더 쓰기"
    },
    {
     "id": "m3-g05-amc11",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "___ with the result, she jumped for joy.",
     "options": [
      "Pleased",
      "Pleasing",
      "Please",
      "To please"
     ],
     "answer": 0,
     "explanation": "그녀가 결과에 '기뻐한' 것이라 과거분사 Pleased예요.",
     "trap": "그녀가 주어라서 Pleasing 쓰기"
    },
    {
     "id": "m3-g05-amc12",
     "type": "mc",
     "instruction": "다음 중 어법상 올바른 문장을 고르세요.",
     "text": "",
     "options": [
      "Climbing the mountain, we took many pictures.",
      "Climbing the mountain, our legs got tired.",
      "Climbed the mountain, we took many pictures.",
      "Climbing the mountain, we taking many pictures."
     ],
     "answer": 0,
     "explanation": "분사구문의 주어는 뒤 문장의 주어와 같아야 해요. 산을 오른 것은 we예요 (다리가 오른 게 아니에요).",
     "trap": "뒤 문장 주어를 다른 사람으로 쓰기"
    },
    {
     "id": "m3-g05-asa01",
     "type": "short",
     "instruction": "두 문장의 뜻이 같도록 분사구문을 써서 빈칸을 채우세요.\nWhen I saw the snake, I screamed.",
     "text": "___ the snake, I screamed.",
     "answers": [
      "Seeing",
      "When seeing"
     ],
     "explanation": "접속사와 같은 주어(I)를 빼고 동사를 -ing로: Seeing이에요.",
     "trap": "Saw, Seen 쓰기"
    },
    {
     "id": "m3-g05-asa02",
     "type": "short",
     "instruction": "두 문장의 뜻이 같도록 분사구문을 써서 빈칸을 채우세요.\nAs he didn't have an umbrella, he got wet in the rain.",
     "text": "___ an umbrella, he got wet in the rain.",
     "answers": [
      "Not having"
     ],
     "explanation": "부정 분사구문은 Not + -ing예요: Not having.",
     "trap": "Having not, Don't having 쓰기"
    },
    {
     "id": "m3-g05-asa03",
     "type": "short",
     "instruction": "두 문장의 뜻이 같도록 분사구문을 써서 빈칸을 채우세요.\nBecause it was made by hand, the doll was very special.",
     "text": "___ by hand, the doll was very special.",
     "answers": [
      "Made",
      "Being made"
     ],
     "explanation": "인형은 '만들어진' 것이라 (Being) Made예요.",
     "trap": "Making 쓰기"
    },
    {
     "id": "m3-g05-asa04",
     "type": "short",
     "instruction": "두 문장의 뜻이 같도록 분사구문을 써서 빈칸을 채우세요.\nWhile I was walking in the park, I saw a rainbow.",
     "text": "___ in the park, I saw a rainbow.",
     "answers": [
      "Walking",
      "While walking"
     ],
     "explanation": "접속사와 같은 주어(I)를 빼고 was walking은 Walking이 돼요.",
     "trap": "Being walking, Walked 쓰기"
    },
    {
     "id": "m3-g05-awr01",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "음악을 들으면서, 그녀는 설거지를 했다.",
     "hint": "listen to music, wash the dishes",
     "modelAnswers": [
      "Listening to music, she washed the dishes.",
      "Listening to music, she did the dishes.",
      "She washed the dishes, listening to music.",
      "She washed the dishes while listening to music."
     ],
     "explanation": "동시동작은 -ing로 시작하는 분사구문으로 써요.",
     "trap": "Listened 쓰기"
    },
    {
     "id": "m3-g05-awr02",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "배가 불러서, 그는 디저트를 먹을 수 없었다.",
     "hint": "being full, can't eat dessert",
     "modelAnswers": [
      "Being full, he couldn't eat dessert.",
      "Being full, he could not eat dessert.",
      "Being full, he couldn't eat any dessert.",
      "Feeling full, he couldn't eat dessert."
     ],
     "explanation": "이유의 분사구문은 be동사를 Being으로 바꿔 써요. 지난 일이라 couldn't예요.",
     "trap": "Being full 뒤에 so 쓰기, Been 쓰기"
    },
    {
     "id": "m3-g05-awr03",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "아기를 깨우고 싶지 않아서, 그녀는 조용히 걸었다.",
     "hint": "not want, wake the baby, walk quietly",
     "modelAnswers": [
      "Not wanting to wake the baby, she walked quietly.",
      "Not wanting to wake up the baby, she walked quietly.",
      "Not wanting to wake the baby up, she walked quietly."
     ],
     "explanation": "부정 분사구문은 Not + -ing로 시작해요.",
     "trap": "Wanting not, Don't wanting 쓰기"
    },
    {
     "id": "m3-g05-awr04",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "왼쪽으로 돌면, 너는 그 가게를 찾을 것이다.",
     "hint": "turn left, find the store",
     "modelAnswers": [
      "Turning left, you will find the store.",
      "Turning left, you'll find the store.",
      "If you turn left, you will find the store.",
      "If you turn left, you'll find the store."
     ],
     "explanation": "조건의 분사구문은 -ing로 시작해요: Turning left.",
     "trap": "Turn left, you will ~처럼 and 없이 쓰기"
    }
   ]
  },
  "m3-g06": {
   "unitId": "m3-g06",
   "level": "advanced",
   "grade": "중3",
   "title": "가정법 · 고난이도",
   "questions": [
    {
     "id": "m3-g06-amc01",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "If I ___ a lot of money, I would buy a house for my parents.",
     "options": [
      "had",
      "have",
      "will have",
      "has"
     ],
     "answer": 0,
     "explanation": "지금 사실과 반대로 상상할 때는 If + 과거형, 뒤는 would + 동사원형이에요.",
     "trap": "지금 일이라서 have 쓰기"
    },
    {
     "id": "m3-g06-amc02",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "If she knew his phone number, she ___ him.",
     "options": [
      "would call",
      "will call",
      "calls",
      "would called"
     ],
     "answer": 0,
     "explanation": "If + 과거형(가정법)이면 뒤는 would + 동사원형이에요.",
     "trap": "will 쓰기, would 뒤에 과거형 쓰기"
    },
    {
     "id": "m3-g06-amc03",
     "type": "mc",
     "instruction": "다음 중 어법상 틀린 문장을 고르세요.",
     "text": "",
     "options": [
      "If I had a younger brother, I would play with him every day.",
      "I wish I can speak French well.",
      "He talks to me as if he knew my family.",
      "If the bus comes late, I will take a taxi."
     ],
     "answer": 1,
     "explanation": "I wish 뒤에는 과거형을 써요: I wish I could speak French well.",
     "trap": "I wish 뒤에 현재형 can 쓰기"
    },
    {
     "id": "m3-g06-amc04",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "If my dad ___ home early today, we will eat out.",
     "options": [
      "comes",
      "came",
      "will come",
      "would come"
     ],
     "answer": 0,
     "explanation": "뒤에 will이 있고 오늘 실제로 일어날 수 있는 일이라 조건문이에요: If + 현재형.",
     "trap": "가정법으로 보고 rained 쓰기, if 뒤에 will 쓰기"
    },
    {
     "id": "m3-g06-amc05",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "My brother only plays games. I wish he ___ more books.",
     "options": [
      "read",
      "reads",
      "will read",
      "reading"
     ],
     "answer": 0,
     "explanation": "I wish 뒤에는 과거형이에요. read의 과거형은 철자가 같은 read예요.",
     "trap": "지금 일이라서 reads 쓰기"
    },
    {
     "id": "m3-g06-amc06",
     "type": "mc",
     "instruction": "다음 중 어법상 올바른 문장을 고르세요.",
     "text": "",
     "options": [
      "She looks at me as if she knew my secret.",
      "She looks at me as if she know my secret.",
      "She looks at me as if she would knew my secret.",
      "She looks at me as if she knowing my secret."
     ],
     "answer": 0,
     "explanation": "as if(마치 ~인 것처럼) 뒤 가정법은 과거형 knew예요.",
     "trap": "would knew, know 쓰기"
    },
    {
     "id": "m3-g06-amc07",
     "type": "mc",
     "instruction": "괄호 안의 말을 알맞은 모양으로 바꿀 때, 모양이 나머지 셋과 다른 것을 고르세요.",
     "text": "",
     "options": [
      "If I ___ time, I would help you. (have)",
      "I wish I ___ a big dog. (have)",
      "If he ___ time tomorrow, he will help us. (have)",
      "If we ___ a car, we could go camping. (have)"
     ],
     "answer": 2,
     "explanation": "tomorrow + will인 조건문이라 has, 나머지는 가정법이라 had예요.",
     "trap": "모두 가정법 had로 쓰기"
    },
    {
     "id": "m3-g06-amc08",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "If we ___ closer to the school, we could walk there every day.",
     "options": [
      "lived",
      "live",
      "will live",
      "living"
     ],
     "answer": 0,
     "explanation": "뒤에 could + 동사원형이 있으니 가정법 과거: If + 과거형 lived예요.",
     "trap": "could를 놓치고 live 쓰기"
    },
    {
     "id": "m3-g06-amc09",
     "type": "mc",
     "instruction": "다음 중 어법상 올바른 문장을 고르세요.",
     "text": "",
     "options": [
      "If I had a time machine, I would go back to the past.",
      "If I have a time machine, I would go back to the past.",
      "If I had a time machine, I will go back to the past.",
      "If I had a time machine, I would went back to the past."
     ],
     "answer": 0,
     "explanation": "가정법 과거는 If + 과거형, 뒤는 would + 동사원형이에요.",
     "trap": "앞뒤 시제 섞기, would 뒤 과거형"
    },
    {
     "id": "m3-g06-amc10",
     "type": "mc",
     "instruction": "다음 문장과 뜻이 같은 것을 고르세요.\nI wish I knew the answer.",
     "text": "",
     "options": [
      "I'm sorry that I don't know the answer.",
      "I'm sorry that I knew the answer.",
      "I'm glad that I know the answer.",
      "I'm sorry that I didn't know the answer."
     ],
     "answer": 0,
     "explanation": "I wish + 과거형은 '지금 ~라면 좋을 텐데'예요. 지금 모르는 것이 아쉬운 거예요.",
     "trap": "과거형이라 지난 일로 생각하기"
    },
    {
     "id": "m3-g06-amc11",
     "type": "mc",
     "instruction": "다음 문장과 뜻이 같은 것을 고르세요.\nIf I had a ladder, I could fix the roof.",
     "text": "",
     "options": [
      "As I don't have a ladder, I can't fix the roof.",
      "As I had a ladder, I could fix the roof.",
      "As I don't have a ladder, I could fix the roof.",
      "As I didn't have a ladder, I couldn't fix the roof."
     ],
     "answer": 0,
     "explanation": "가정법 과거는 지금 사실의 반대예요. 지금 사다리가 없어서 지붕을 못 고쳐요.",
     "trap": "과거형이라 지난 일로 바꾸기"
    },
    {
     "id": "m3-g06-amc12",
     "type": "mc",
     "instruction": "다음 중 어법상 틀린 문장을 고르세요.",
     "text": "",
     "options": [
      "If I lived in Jeju, I could swim every day.",
      "I wish my dad didn't work so late.",
      "If I found a wallet, I will take it to the police.",
      "My cousin acts as if she were a princess."
     ],
     "answer": 2,
     "explanation": "If + 과거형(가정법)이면 뒤에는 would + 동사원형이에요: I would take it.",
     "trap": "가정법 뒤에 will 쓰기"
    },
    {
     "id": "m3-g06-asa01",
     "type": "short",
     "instruction": "가정법이 되도록 괄호 안의 말을 알맞은 모양으로 바꿔 빈칸에 쓰세요.",
     "text": "If my dog ___ talk, what would he say? (can)",
     "answers": [
      "could"
     ],
     "explanation": "뒤에 would가 있으니 가정법 과거예요. can의 과거형 could를 써요.",
     "trap": "can 쓰기"
    },
    {
     "id": "m3-g06-asa02",
     "type": "short",
     "instruction": "가정법이 되도록 괄호 안의 말을 알맞은 모양으로 바꿔 빈칸에 쓰세요.",
     "text": "I wish my school ___ later in the morning. (start)",
     "answers": [
      "started"
     ],
     "explanation": "I wish 뒤에는 과거형이에요: started.",
     "trap": "school에 맞춰 starts 쓰기"
    },
    {
     "id": "m3-g06-asa03",
     "type": "short",
     "instruction": "가정법이 되도록 괄호 안의 말을 알맞은 모양으로 바꿔 빈칸에 쓰세요.",
     "text": "If she practiced more, she ___ the contest. (will, win)",
     "answers": [
      "would win"
     ],
     "explanation": "If + 과거형이면 뒤는 would + 동사원형이에요.",
     "trap": "will win, would won 쓰기"
    },
    {
     "id": "m3-g06-asa04",
     "type": "short",
     "instruction": "가정법이 되도록 괄호 안의 말을 알맞은 모양으로 바꿔 빈칸에 쓰세요.",
     "text": "She doesn't live here, but she acts as if she ___ here. (live)",
     "answers": [
      "lived"
     ],
     "explanation": "사실은 안 사는데 '마치 사는 것처럼'이라 as if + 과거형 lived예요.",
     "trap": "lives 쓰기"
    },
    {
     "id": "m3-g06-awr01",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "내가 너의 주소를 안다면, 너에게 편지를 보낼 텐데.",
     "hint": "know your address, send you a letter",
     "modelAnswers": [
      "If I knew your address, I would send you a letter.",
      "If I knew your address, I'd send you a letter.",
      "If I knew your address, I could send you a letter.",
      "I would send you a letter if I knew your address.",
      "If I knew your address, I would send a letter to you."
     ],
     "explanation": "지금 사실의 반대는 If + 과거형, would + 동사원형이에요.",
     "trap": "have, will 쓰기"
    },
    {
     "id": "m3-g06-awr02",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "우리 집에 정원이 있으면 좋을 텐데.",
     "hint": "I wish, have, a garden",
     "modelAnswers": [
      "I wish we had a garden.",
      "I wish my house had a garden.",
      "I wish our house had a garden.",
      "I wish we had a garden at home."
     ],
     "explanation": "지금 없는 것을 바랄 때는 I wish + 과거형이에요.",
     "trap": "I wish we have 쓰기"
    },
    {
     "id": "m3-g06-awr03",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "그는 마치 그 답을 아는 것처럼 말한다.",
     "hint": "talk, as if, know the answer",
     "modelAnswers": [
      "He talks as if he knew the answer.",
      "He speaks as if he knew the answer."
     ],
     "explanation": "as if + 과거형은 '마치 ~인 것처럼'(사실은 아님)이에요.",
     "trap": "knows 쓰기, talks 대신 talk 쓰기"
    },
    {
     "id": "m3-g06-awr04",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "이번 주말에 시간이 있으면, 나는 할머니를 찾아뵐 것이다.",
     "hint": "if, have time, this weekend, visit my grandma",
     "modelAnswers": [
      "If I have time this weekend, I will visit my grandma.",
      "If I have time this weekend, I'll visit my grandma.",
      "I will visit my grandma if I have time this weekend.",
      "If I have time this weekend, I will visit my grandmother."
     ],
     "explanation": "실제로 일어날 수 있는 일은 조건문: If + 현재형, will이에요.",
     "trap": "가정법처럼 had, would 쓰기, If I will have 쓰기"
    }
   ]
  },
  "m3-g07": {
   "unitId": "m3-g07",
   "level": "advanced",
   "grade": "중3",
   "title": "to부정사 심화 · 고난이도",
   "questions": [
    {
     "id": "m3-g07-amc01",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "It was polite ___ him to hold the door for us.",
     "options": [
      "of",
      "for",
      "to",
      "with"
     ],
     "answer": 0,
     "explanation": "사람의 성격(polite)을 말할 때는 of + 목적격이에요.",
     "trap": "늘 for 쓰기"
    },
    {
     "id": "m3-g07-amc02",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "It is difficult ___ me to wake up early.",
     "options": [
      "for",
      "of",
      "to",
      "with"
     ],
     "answer": 0,
     "explanation": "성격이 아닌 말(difficult) 뒤에는 for + 목적격이에요.",
     "trap": "of 쓰기"
    },
    {
     "id": "m3-g07-amc03",
     "type": "mc",
     "instruction": "빈칸에 들어갈 말이 나머지 셋과 다른 것을 고르세요.",
     "text": "",
     "options": [
      "It was careless ___ him to leave the door open.",
      "It's nice ___ you to say so.",
      "It's important ___ us to drink enough water.",
      "It was rude ___ her to leave without a word."
     ],
     "answer": 2,
     "explanation": "important는 성격이 아니라 for, 나머지 careless·nice·rude는 성격이라 of예요.",
     "trap": "모든 빈칸에 for 쓰기"
    },
    {
     "id": "m3-g07-amc04",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "I can't lift it. The box is ___ for me to carry.",
     "options": [
      "too heavy",
      "heavy enough",
      "too heavily",
      "enough heavy"
     ],
     "answer": 0,
     "explanation": "들 수 없으니 '너무 ~해서 …할 수 없다': too + 형용사 + to부정사예요.",
     "trap": "enough를 형용사 앞에 두기, 뜻이 반대인 enough 쓰기"
    },
    {
     "id": "m3-g07-amc05",
     "type": "mc",
     "instruction": "다음 중 어법상 올바른 문장을 고르세요.",
     "text": "",
     "options": [
      "She is old enough to drive a car.",
      "She is enough old to drive a car.",
      "She is old enough driving a car.",
      "She is enough old driving a car."
     ],
     "answer": 0,
     "explanation": "enough는 형용사 뒤에 와요: old enough to.",
     "trap": "enough를 형용사 앞에 두기"
    },
    {
     "id": "m3-g07-amc06",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "We don't have ___ the whole house today.",
     "options": [
      "enough time to clean",
      "time enough cleaning",
      "enough time cleaning",
      "too time to clean"
     ],
     "answer": 0,
     "explanation": "명사는 enough 뒤에 와요: enough time to clean.",
     "trap": "too + 명사, to 대신 -ing 쓰기"
    },
    {
     "id": "m3-g07-amc07",
     "type": "mc",
     "instruction": "다음 문장과 뜻이 같은 것을 고르세요.\nThe shoes are too small for me to wear.",
     "text": "",
     "options": [
      "The shoes are so small that I can't wear them.",
      "The shoes are so small that I can wear them.",
      "The shoes are too small that I can't wear them.",
      "The shoes are small enough for me to wear."
     ],
     "answer": 0,
     "explanation": "too ~ to = so ~ that + 주어 + can't예요. that 뒤에는 too가 아니라 so와 짝이에요.",
     "trap": "too ~ that 쓰기, 뜻을 반대로 바꾸기"
    },
    {
     "id": "m3-g07-amc08",
     "type": "mc",
     "instruction": "다음 문장과 뜻이 같은 것을 고르세요.\nThe ice is so thick that we can walk on it.",
     "text": "",
     "options": [
      "The ice is thick enough for us to walk on.",
      "The ice is too thick for us to walk on.",
      "The ice is enough thick for us to walk on.",
      "The ice is thick enough for us walking on."
     ],
     "answer": 0,
     "explanation": "so ~ that + can = 형용사 + enough + to부정사예요.",
     "trap": "too ~ to로 바꾸기 (뜻이 반대예요)"
    },
    {
     "id": "m3-g07-amc09",
     "type": "mc",
     "instruction": "다음 중 어법상 틀린 문장을 고르세요.",
     "text": "",
     "options": [
      "It is dangerous for children to swim here.",
      "It was clever for her to find the answer so quickly.",
      "This map is too old for us to use.",
      "He was brave enough to tell the truth."
     ],
     "answer": 1,
     "explanation": "clever는 사람의 성격이라 of her예요: It was clever of her.",
     "trap": "성격 말에 for 쓰기"
    },
    {
     "id": "m3-g07-amc10",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "The question was ___ that nobody could answer it.",
     "options": [
      "so difficult",
      "too difficult",
      "such difficult",
      "enough difficult"
     ],
     "answer": 0,
     "explanation": "that과 짝은 so + 형용사예요. too는 to부정사와 짝이에요.",
     "trap": "too ~ that 쓰기"
    },
    {
     "id": "m3-g07-amc11",
     "type": "mc",
     "instruction": "다음 중 어법상 올바른 문장을 고르세요.",
     "text": "",
     "options": [
      "It's easy for him to solve this puzzle.",
      "It's easy for he to solve this puzzle.",
      "It's easy of him to solve this puzzle.",
      "It's easy for him solve this puzzle."
     ],
     "answer": 0,
     "explanation": "의미상 주어는 for + 목적격(him), 그다음 to + 동사원형이에요.",
     "trap": "for he, of him 쓰기"
    },
    {
     "id": "m3-g07-amc12",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "Luckily, I got up ___ to catch the first bus.",
     "options": [
      "early enough",
      "enough early",
      "early enough for",
      "so early"
     ],
     "answer": 0,
     "explanation": "부사도 enough 앞에 와요: early enough to.",
     "trap": "enough를 앞에 두기"
    },
    {
     "id": "m3-g07-asa01",
     "type": "short",
     "instruction": "빈칸에 알맞은 한 단어를 쓰세요.",
     "text": "It was very generous ___ you to share your lunch.",
     "answers": [
      "of"
     ],
     "explanation": "generous(너그러운)는 사람의 성격이라 of예요.",
     "trap": "for 쓰기"
    },
    {
     "id": "m3-g07-asa02",
     "type": "short",
     "instruction": "빈칸에 알맞은 한 단어를 쓰세요.",
     "text": "It's hard ___ me to say no to my friends.",
     "answers": [
      "for"
     ],
     "explanation": "hard는 성격이 아니라 for + 목적격이에요.",
     "trap": "of 쓰기"
    },
    {
     "id": "m3-g07-asa03",
     "type": "short",
     "instruction": "두 문장의 뜻이 같도록 빈칸에 알맞은 한 단어를 쓰세요.\nThe bridge is so narrow that cars can't cross it.",
     "text": "The bridge is ___ narrow for cars to cross.",
     "answers": [
      "too"
     ],
     "explanation": "so ~ that + can't = too ~ to예요.",
     "trap": "so 쓰기"
    },
    {
     "id": "m3-g07-asa04",
     "type": "short",
     "instruction": "괄호 안의 말을 바르게 배열해 빈칸에 쓰세요.",
     "text": "Is he ___ this roller coaster? (to, old, ride, enough)",
     "answers": [
      "old enough to ride"
     ],
     "explanation": "형용사 + enough + to부정사 순서예요.",
     "trap": "enough old 쓰기"
    },
    {
     "id": "m3-g07-awr01",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "그녀가 사실대로 말한 것은 정직했다.",
     "hint": "It, honest, of her, tell the truth",
     "modelAnswers": [
      "It was honest of her to tell the truth.",
      "It was very honest of her to tell the truth."
     ],
     "explanation": "성격(honest)을 말할 때는 It ~ of + 목적격 + to부정사예요.",
     "trap": "for her 쓰기"
    },
    {
     "id": "m3-g07-awr02",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "이 수학 문제는 내가 풀기에 너무 어렵다.",
     "hint": "this math problem, too, for me, solve",
     "modelAnswers": [
      "This math problem is too difficult for me to solve.",
      "This math problem is too hard for me to solve."
     ],
     "explanation": "too + 형용사 + for + 목적격 + to부정사예요.",
     "trap": "so ~ to 쓰기"
    },
    {
     "id": "m3-g07-awr03",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "그 방은 우리 모두가 앉을 만큼 충분히 크다.",
     "hint": "big enough, for all of us, sit in",
     "modelAnswers": [
      "The room is big enough for all of us to sit in.",
      "This room is big enough for all of us to sit in.",
      "The room is large enough for all of us to sit in."
     ],
     "explanation": "형용사 + enough + for 목적격 + to부정사예요.",
     "trap": "enough big 쓰기"
    },
    {
     "id": "m3-g07-awr04",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "우리가 영어를 매일 연습하는 것은 중요하다.",
     "hint": "It, important, for us, practice English",
     "modelAnswers": [
      "It is important for us to practice English every day.",
      "It's important for us to practice English every day."
     ],
     "explanation": "important는 성격이 아니라 for + 목적격이에요.",
     "trap": "of us 쓰기"
    }
   ]
  },
  "m3-g08": {
   "unitId": "m3-g08",
   "level": "advanced",
   "grade": "중3",
   "title": "지각동사·사역동사 · 고난이도",
   "questions": [
    {
     "id": "m3-g08-amc01",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "I'm going to have my picture ___ for my passport.",
     "options": [
      "taken",
      "take",
      "taking",
      "to take"
     ],
     "answer": 0,
     "explanation": "사진은 '찍히는' 것이라 have + 목적어 + 과거분사예요.",
     "trap": "사역동사 뒤라서 늘 동사원형 쓰기"
    },
    {
     "id": "m3-g08-amc02",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "My parents let me ___ to the concert with my friends.",
     "options": [
      "go",
      "to go",
      "going",
      "went"
     ],
     "answer": 0,
     "explanation": "let + 목적어 + 동사원형이에요.",
     "trap": "let 뒤에 to부정사 쓰기"
    },
    {
     "id": "m3-g08-amc03",
     "type": "mc",
     "instruction": "다음 중 어법상 틀린 문장을 고르세요.",
     "text": "",
     "options": [
      "I heard the birds sing outside my window.",
      "He got his friend carry his bag.",
      "She helped her grandma cook dinner.",
      "We saw a man running after the bus."
     ],
     "answer": 1,
     "explanation": "get은 목적어 뒤에 to부정사가 와요: got his friend to carry.",
     "trap": "get을 make처럼 동사원형과 쓰기"
    },
    {
     "id": "m3-g08-amc04",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "In the crowd, I felt my shoulder ___ by someone.",
     "options": [
      "touched",
      "touch",
      "touching",
      "to touch"
     ],
     "answer": 0,
     "explanation": "어깨가 누군가에게 '건드려지는' 것이라 지각동사 + 목적어 + 과거분사예요.",
     "trap": "지각동사 뒤라서 늘 동사원형 쓰기"
    },
    {
     "id": "m3-g08-amc05",
     "type": "mc",
     "instruction": "괄호 안의 말을 알맞은 모양으로 바꿀 때, 모양이 나머지 셋과 다른 것을 고르세요.",
     "text": "",
     "options": [
      "Mom let me ___ the game. (play)",
      "He made us ___ in line. (wait)",
      "I want you ___ me. (help)",
      "She had her son ___ the trash out. (take)"
     ],
     "answer": 2,
     "explanation": "want는 목적어 뒤에 to부정사(to help), 나머지는 사역동사라 동사원형이에요.",
     "trap": "want도 동사원형과 쓰기"
    },
    {
     "id": "m3-g08-amc06",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "My older sister helped me ___ ready for the trip.",
     "options": [
      "get",
      "getting",
      "got",
      "for getting"
     ],
     "answer": 0,
     "explanation": "help + 목적어 + 동사원형이에요. to get도 돼요.",
     "trap": "help 뒤에 -ing 쓰기"
    },
    {
     "id": "m3-g08-amc07",
     "type": "mc",
     "instruction": "다음 중 어법상 올바른 문장을 고르세요.",
     "text": "",
     "options": [
      "I felt something move under the blanket.",
      "I felt something to move under the blanket.",
      "I felt something moved under the blanket.",
      "I felt something moves under the blanket."
     ],
     "answer": 0,
     "explanation": "지각동사 feel + 목적어 + 동사원형(-ing도 돼요)이에요.",
     "trap": "to부정사 쓰기"
    },
    {
     "id": "m3-g08-amc08",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "My coach told me ___ my shoes before the game.",
     "options": [
      "to tie",
      "tie",
      "tying",
      "tied"
     ],
     "answer": 0,
     "explanation": "tell은 사역동사가 아니라서 목적어 뒤에 to부정사가 와요.",
     "trap": "tell도 동사원형과 쓰기"
    },
    {
     "id": "m3-g08-amc09",
     "type": "mc",
     "instruction": "다음 중 어법상 틀린 문장을 고르세요.",
     "text": "",
     "options": [
      "I had the man repair my car.",
      "We had the room painted last week.",
      "The teacher made us to write an essay.",
      "My dad asked me to turn off the TV."
     ],
     "answer": 2,
     "explanation": "make + 목적어 + 동사원형이에요: made us write.",
     "trap": "make 뒤에 to부정사 쓰기"
    },
    {
     "id": "m3-g08-amc10",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "Have you ever heard this song ___ in Korean?",
     "options": [
      "sung",
      "sing",
      "singing",
      "to sing"
     ],
     "answer": 0,
     "explanation": "노래는 '불리는' 것이라 과거분사 sung이에요.",
     "trap": "sing, singing 쓰기"
    },
    {
     "id": "m3-g08-amc11",
     "type": "mc",
     "instruction": "두 문장을 한 문장으로 바르게 바꾼 것을 고르세요.\nI watched the man. He was painting the wall.",
     "text": "",
     "options": [
      "I watched the man painting the wall.",
      "I watched the man to paint the wall.",
      "I watched the man painted the wall.",
      "I watched the man was painting the wall."
     ],
     "answer": 0,
     "explanation": "지각동사 + 목적어 + -ing(하고 있는 일)예요.",
     "trap": "to부정사·과거형 쓰기"
    },
    {
     "id": "m3-g08-amc12",
     "type": "mc",
     "instruction": "다음 중 어법상 올바른 문장을 고르세요.",
     "text": "",
     "options": [
      "My friend asked me to lend him my notebook.",
      "My friend asked me lend him my notebook.",
      "My friend made me to lend him my notebook.",
      "My friend let me to lend him my notebook."
     ],
     "answer": 0,
     "explanation": "ask는 to부정사, make·let은 동사원형과 써요.",
     "trap": "모두 같은 모양으로 쓰기"
    },
    {
     "id": "m3-g08-asa01",
     "type": "short",
     "instruction": "괄호 안의 말을 알맞은 모양으로 바꿔 빈칸에 쓰세요.",
     "text": "The sad movie made me ___ a lot. (cry)",
     "answers": [
      "cry"
     ],
     "explanation": "make + 목적어 + 동사원형이에요.",
     "trap": "to cry, cried 쓰기"
    },
    {
     "id": "m3-g08-asa02",
     "type": "short",
     "instruction": "괄호 안의 말을 알맞은 모양으로 바꿔 빈칸에 쓰세요.",
     "text": "I saw the cat ___ over the fence. (jump)",
     "answers": [
      "jump",
      "jumping"
     ],
     "explanation": "지각동사 see + 목적어 + 동사원형(-ing)이에요.",
     "trap": "to jump, jumped 쓰기"
    },
    {
     "id": "m3-g08-asa03",
     "type": "short",
     "instruction": "괄호 안의 말을 알맞은 모양으로 바꿔 빈칸에 쓰세요.",
     "text": "I had my eyes ___ at the hospital. (check)",
     "answers": [
      "checked"
     ],
     "explanation": "눈은 '검사받는' 것이라 have + 목적어 + 과거분사예요.",
     "trap": "check 쓰기"
    },
    {
     "id": "m3-g08-asa04",
     "type": "short",
     "instruction": "괄호 안의 말을 알맞은 모양으로 바꿔 빈칸에 쓰세요.",
     "text": "Mom asked me ___ the dog for a walk. (take)",
     "answers": [
      "to take"
     ],
     "explanation": "ask + 목적어 + to부정사예요.",
     "trap": "take, taking 쓰기"
    },
    {
     "id": "m3-g08-awr01",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "나는 형에게 내 자전거를 고치게 했다.",
     "hint": "get, my brother, fix my bike",
     "modelAnswers": [
      "I got my brother to fix my bike.",
      "I got my older brother to fix my bike.",
      "I got my brother to fix my bicycle."
     ],
     "explanation": "get + 목적어 + to부정사예요. make·have와 달리 to가 필요해요.",
     "trap": "got my brother fix 쓰기"
    },
    {
     "id": "m3-g08-awr02",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "나는 그가 피아노를 치는 것을 들었다.",
     "hint": "hear, play the piano",
     "modelAnswers": [
      "I heard him play the piano.",
      "I heard him playing the piano."
     ],
     "explanation": "지각동사 hear + 목적어 + 동사원형(-ing)이에요.",
     "trap": "to play 쓰기, he 쓰기"
    },
    {
     "id": "m3-g08-awr03",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "나는 어제 내 컴퓨터를 (가게에 맡겨) 수리 받았다.",
     "hint": "have, my computer, repair, yesterday",
     "modelAnswers": [
      "I had my computer repaired yesterday.",
      "I got my computer repaired yesterday.",
      "I had my computer fixed yesterday.",
      "I got my computer fixed yesterday."
     ],
     "explanation": "남이 고쳐 준 것이라 have + 목적어 + 과거분사예요.",
     "trap": "I repaired my computer, had my computer repair 쓰기"
    },
    {
     "id": "m3-g08-awr04",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "엄마는 내가 숙제를 먼저 끝내게 하셨다.",
     "hint": "make, finish my homework, first",
     "modelAnswers": [
      "My mom made me finish my homework first.",
      "My mother made me finish my homework first.",
      "Mom made me finish my homework first."
     ],
     "explanation": "make + 목적어 + 동사원형이에요.",
     "trap": "made me to finish 쓰기"
    }
   ]
  },
  "m3-g09": {
   "unitId": "m3-g09",
   "level": "advanced",
   "grade": "중3",
   "title": "접속사 심화 · 고난이도",
   "questions": [
    {
     "id": "m3-g09-amc01",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "It was ___ a long movie that we got hungry.",
     "options": [
      "such",
      "so",
      "too",
      "very"
     ],
     "answer": 0,
     "explanation": "a + 형용사 + 명사 앞에는 such예요: such a long movie.",
     "trap": "so a long movie 쓰기"
    },
    {
     "id": "m3-g09-amc02",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "The music was ___ loud that I couldn't hear you.",
     "options": [
      "so",
      "such",
      "too",
      "such a"
     ],
     "answer": 0,
     "explanation": "명사 없이 형용사만 있으면 so + 형용사 + that이에요.",
     "trap": "such 쓰기, too ~ that 쓰기"
    },
    {
     "id": "m3-g09-amc03",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "I'll write down your number ___ I won't forget it.",
     "options": [
      "so that",
      "because of",
      "so as",
      "too"
     ],
     "answer": 0,
     "explanation": "'~하도록, ~하기 위해서'는 so that + 주어 + 동사예요. so as 뒤에는 문장이 못 와요.",
     "trap": "so as + 문장 쓰기"
    },
    {
     "id": "m3-g09-amc04",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "___ she was very tired, she finished her homework.",
     "options": [
      "Although",
      "But",
      "So",
      "However"
     ],
     "answer": 0,
     "explanation": "'비록 ~이지만'은 Although + 주어 + 동사예요. But·So는 두 문장 사이에 와요.",
     "trap": "뜻만 보고 But 쓰기"
    },
    {
     "id": "m3-g09-amc05",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "Not only my brother but also my parents ___ to the concert.",
     "options": [
      "are going",
      "is going",
      "goes",
      "am going"
     ],
     "answer": 0,
     "explanation": "not only A but also B는 B(my parents)에 수를 맞춰요.",
     "trap": "앞의 my brother에 맞춰 is 쓰기"
    },
    {
     "id": "m3-g09-amc06",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "Neither my sister nor my cousins ___ coffee.",
     "options": [
      "drink",
      "drinks",
      "drinking",
      "doesn't drink"
     ],
     "answer": 0,
     "explanation": "neither A nor B는 B(my cousins)에 맞춰요. 이미 부정이라 not을 또 쓰지 않아요.",
     "trap": "doesn't를 더 쓰기"
    },
    {
     "id": "m3-g09-amc07",
     "type": "mc",
     "instruction": "다음 중 어법상 올바른 문장을 고르세요.",
     "text": "",
     "options": [
      "It was such an exciting game that we shouted a lot.",
      "It was so an exciting game that we shouted a lot.",
      "It was such exciting game that we shouted a lot.",
      "It was such an exciting game so we shouted a lot."
     ],
     "answer": 0,
     "explanation": "such + a(n) + 형용사 + 명사 + that이에요.",
     "trap": "so an, a 빼기, that 대신 so 쓰기"
    },
    {
     "id": "m3-g09-amc08",
     "type": "mc",
     "instruction": "다음 중 어법상 틀린 문장을 고르세요.",
     "text": "",
     "options": [
      "Though he was tired, he kept working.",
      "She spoke slowly so that everyone could understand.",
      "Although it was cold, but we went swimming.",
      "The road was so icy that we drove slowly."
     ],
     "answer": 2,
     "explanation": "although와 but을 한 문장에 같이 쓰지 않아요.",
     "trap": "although 뒤에 but 더 쓰기"
    },
    {
     "id": "m3-g09-amc09",
     "type": "mc",
     "instruction": "빈칸에 들어갈 말이 나머지 셋과 다른 것을 고르세요.",
     "text": "",
     "options": [
      "It was ___ a hot day that we stayed inside.",
      "They are ___ kind people that everyone likes them.",
      "The soup was ___ salty that nobody ate it.",
      "She has ___ a sweet voice that we love her songs."
     ],
     "answer": 2,
     "explanation": "형용사만 있으면 so, 형용사 + 명사가 있으면 such예요.",
     "trap": "모든 빈칸에 so 쓰기"
    },
    {
     "id": "m3-g09-amc10",
     "type": "mc",
     "instruction": "다음 문장과 뜻이 같은 것을 고르세요.\nShe wore glasses to read the small letters.",
     "text": "",
     "options": [
      "She wore glasses so that she could read the small letters.",
      "She wore glasses so she could not read the small letters.",
      "She wore glasses so as she could read the small letters.",
      "She wore glasses although she could read the small letters."
     ],
     "answer": 0,
     "explanation": "목적의 to부정사 = so that + 주어 + can/could예요.",
     "trap": "so as + 문장 쓰기"
    },
    {
     "id": "m3-g09-amc11",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "Speak quietly ___ you don't wake the baby.",
     "options": [
      "so that",
      "though",
      "such",
      "too"
     ],
     "answer": 0,
     "explanation": "'~하지 않도록'은 so that + 부정문이에요.",
     "trap": "though 쓰기"
    },
    {
     "id": "m3-g09-amc12",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "The baby slept so deeply ___ the loud music didn't wake her.",
     "options": [
      "that",
      "what",
      "which",
      "so"
     ],
     "answer": 0,
     "explanation": "so + 부사 + that 짝이에요.",
     "trap": "that 대신 what·which 쓰기"
    },
    {
     "id": "m3-g09-asa01",
     "type": "short",
     "instruction": "빈칸에 알맞은 한 단어를 쓰세요.",
     "text": "It was ___ a funny movie that we laughed a lot.",
     "answers": [
      "such"
     ],
     "explanation": "a + 형용사 + 명사 앞이라 such예요.",
     "trap": "so 쓰기"
    },
    {
     "id": "m3-g09-asa02",
     "type": "short",
     "instruction": "빈칸에 알맞은 한 단어를 쓰세요.",
     "text": "She wore a coat ___ that she wouldn't catch a cold.",
     "answers": [
      "so"
     ],
     "explanation": "'~하지 않도록'은 so that이에요.",
     "trap": "such 쓰기"
    },
    {
     "id": "m3-g09-asa03",
     "type": "short",
     "instruction": "괄호 안의 말을 알맞은 모양으로 바꿔 빈칸에 쓰세요.",
     "text": "Neither my dad nor my brothers ___ good at cooking. (be)",
     "answers": [
      "are"
     ],
     "explanation": "neither A nor B는 B(my brothers)에 맞춰 are예요.",
     "trap": "my dad에 맞춰 is 쓰기"
    },
    {
     "id": "m3-g09-asa04",
     "type": "short",
     "instruction": "괄호 안의 말을 바르게 배열해 빈칸에 쓰세요.",
     "text": "Turn off your phone ___. (can, everyone, so, that, focus)",
     "answers": [
      "so that everyone can focus"
     ],
     "explanation": "so that + 주어 + can + 동사원형 순서예요.",
     "trap": "so that 뒤 의문문 어순 쓰기"
    },
    {
     "id": "m3-g09-awr01",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "날씨가 너무 추워서 우리는 밖에 나갈 수 없었다.",
     "hint": "so, cold, that, go out",
     "modelAnswers": [
      "It was so cold that we couldn't go out.",
      "It was so cold that we could not go out.",
      "The weather was so cold that we couldn't go out."
     ],
     "explanation": "so + 형용사 + that + 주어 + couldn't예요.",
     "trap": "too cold that 쓰기"
    },
    {
     "id": "m3-g09-awr02",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "비록 비가 많이 왔지만, 우리는 축구를 계속했다.",
     "hint": "although, rain a lot, keep playing soccer",
     "modelAnswers": [
      "Although it rained a lot, we kept playing soccer.",
      "Though it rained a lot, we kept playing soccer.",
      "We kept playing soccer although it rained a lot.",
      "Although it was raining a lot, we kept playing soccer.",
      "Although it rained a lot, we continued playing soccer."
     ],
     "explanation": "although + 주어 + 동사, 뒤에 but을 쓰지 않아요. keep 뒤에는 동명사예요.",
     "trap": "although ~, but 쓰기, kept to play 쓰기"
    },
    {
     "id": "m3-g09-awr03",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "그는 버스를 놓치지 않으려고 일찍 출발했다.",
     "hint": "leave early, so that, not miss the bus",
     "modelAnswers": [
      "He left early so that he wouldn't miss the bus.",
      "He left early so that he would not miss the bus.",
      "He left early so that he didn't miss the bus.",
      "He left home early so that he wouldn't miss the bus."
     ],
     "explanation": "'~하지 않으려고'는 so that + 주어 + wouldn't예요.",
     "trap": "so that 뒤 동사원형만 쓰기"
    },
    {
     "id": "m3-g09-awr04",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "그것은 아주 재미있는 책이어서 나는 밤새 읽었다.",
     "hint": "such, interesting, that, all night",
     "modelAnswers": [
      "It was such an interesting book that I read it all night.",
      "It was such an interesting book that I read all night."
     ],
     "explanation": "such + an + 형용사 + 명사 + that이에요.",
     "trap": "so an interesting book, such a interesting 쓰기"
    }
   ]
  },
  "m3-g10": {
   "unitId": "m3-g10",
   "level": "advanced",
   "grade": "중3",
   "title": "수동태 심화 · 고난이도",
   "questions": [
    {
     "id": "m3-g10-amc01",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "The new library ___ next year.",
     "options": [
      "will be built",
      "will build",
      "will be build",
      "is going to built"
     ],
     "answer": 0,
     "explanation": "도서관은 '지어지는' 것이라 will + be + 과거분사예요. build의 과거분사는 built예요.",
     "trap": "능동 will build, be 뒤 동사원형 쓰기"
    },
    {
     "id": "m3-g10-amc02",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "A letter was sent ___ me by my pen pal.",
     "options": [
      "to",
      "for",
      "of",
      "with"
     ],
     "answer": 0,
     "explanation": "send는 물건이 주어인 수동태에서 사람 앞에 to를 써요.",
     "trap": "for 쓰기"
    },
    {
     "id": "m3-g10-amc03",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "This soup was cooked ___ us by our dad.",
     "options": [
      "for",
      "to",
      "of",
      "with"
     ],
     "answer": 0,
     "explanation": "cook은 물건이 주어인 수동태에서 사람 앞에 for를 써요.",
     "trap": "send처럼 to 쓰기"
    },
    {
     "id": "m3-g10-amc04",
     "type": "mc",
     "instruction": "다음 중 어법상 틀린 문장을 고르세요.",
     "text": "",
     "options": [
      "I was given a free ticket by the staff.",
      "The kids were made wash their hands by the nurse.",
      "The concert will be held next week.",
      "He was elected class president."
     ],
     "answer": 1,
     "explanation": "사역동사 make의 수동태는 to부정사예요: were made to wash.",
     "trap": "수동태에도 동사원형 그대로 쓰기"
    },
    {
     "id": "m3-g10-amc05",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "The boy was seen ___ the street alone.",
     "options": [
      "to cross",
      "cross",
      "crossed",
      "crosses"
     ],
     "answer": 0,
     "explanation": "지각동사 수동태에서 동사원형은 to부정사로 바뀌어요.",
     "trap": "능동태처럼 동사원형 쓰기"
    },
    {
     "id": "m3-g10-amc06",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "Our dog ___ Coco by everyone.",
     "options": [
      "is called",
      "calls",
      "is calling",
      "called by"
     ],
     "answer": 0,
     "explanation": "개가 'Coco라고 불리는' 것이라 is called, 목적격보어 Coco는 그대로 뒤에 와요.",
     "trap": "능동태 calls 쓰기"
    },
    {
     "id": "m3-g10-amc07",
     "type": "mc",
     "instruction": "다음 중 어법상 올바른 문장을 고르세요.",
     "text": "",
     "options": [
      "The bridge can be seen from my window.",
      "The bridge can seen from my window.",
      "The bridge can be see from my window.",
      "The bridge can is seen from my window."
     ],
     "answer": 0,
     "explanation": "조동사 + be + 과거분사예요.",
     "trap": "be 빼기, 동사원형 쓰기"
    },
    {
     "id": "m3-g10-amc08",
     "type": "mc",
     "instruction": "빈칸에 들어갈 말이 나머지 셋과 다른 것을 고르세요.",
     "text": "",
     "options": [
      "A book was given ___ me.",
      "Some cookies were sent ___ us.",
      "A sandwich was made ___ me.",
      "The story was told ___ the children."
     ],
     "answer": 2,
     "explanation": "make는 for, 나머지 give·send·tell은 to예요.",
     "trap": "모든 빈칸에 to 쓰기"
    },
    {
     "id": "m3-g10-amc09",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "The players were made ___ ten laps around the field.",
     "options": [
      "to run",
      "run",
      "running",
      "ran"
     ],
     "answer": 0,
     "explanation": "make의 수동태는 be made + to부정사예요.",
     "trap": "능동태처럼 동사원형 쓰기"
    },
    {
     "id": "m3-g10-amc10",
     "type": "mc",
     "instruction": "다음 중 어법상 틀린 문장을 고르세요.",
     "text": "",
     "options": [
      "The room should cleaned every day.",
      "The answer will be checked by the teacher.",
      "The roof was damaged by the storm.",
      "She was asked to sing a song."
     ],
     "answer": 0,
     "explanation": "조동사 뒤에는 be + 과거분사예요: should be cleaned.",
     "trap": "조동사 뒤 be 빼기"
    },
    {
     "id": "m3-g10-amc11",
     "type": "mc",
     "instruction": "다음 문장을 수동태로 바르게 바꾼 것을 고르세요.\nMy father bought me a new phone.",
     "text": "",
     "options": [
      "A new phone was bought for me by my father.",
      "A new phone was bought to me by my father.",
      "A new phone bought for me by my father.",
      "A new phone was bought by me for my father."
     ],
     "answer": 0,
     "explanation": "buy는 물건이 주어인 수동태에서 사람 앞에 for를 써요.",
     "trap": "to 쓰기, was 빼기"
    },
    {
     "id": "m3-g10-amc12",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "The students were told ___ quiet.",
     "options": [
      "to be",
      "be",
      "being",
      "been"
     ],
     "answer": 0,
     "explanation": "tell + 목적어 + to부정사의 수동태는 be told to예요.",
     "trap": "be만 쓰기"
    },
    {
     "id": "m3-g10-asa01",
     "type": "short",
     "instruction": "괄호 안의 말을 알맞은 모양으로 바꿔 빈칸에 쓰세요.",
     "text": "The meeting will ___ next Monday. (hold)",
     "answers": [
      "be held"
     ],
     "explanation": "조동사 will 뒤 수동태는 be + 과거분사, hold의 과거분사는 held예요.",
     "trap": "be holded 쓰기"
    },
    {
     "id": "m3-g10-asa02",
     "type": "short",
     "instruction": "괄호 안의 말을 알맞은 모양으로 바꿔 빈칸에 쓰세요.",
     "text": "The baby was heard ___ in the next room. (cry)",
     "answers": [
      "to cry",
      "crying"
     ],
     "explanation": "지각동사 수동태에서 동사원형은 to부정사로 바뀌어요 (-ing도 돼요).",
     "trap": "cry, cried 쓰기"
    },
    {
     "id": "m3-g10-asa03",
     "type": "short",
     "instruction": "빈칸에 알맞은 한 단어를 쓰세요.",
     "text": "A good seat was found ___ my grandma by a kind boy.",
     "answers": [
      "for"
     ],
     "explanation": "find는 물건이 주어인 수동태에서 사람 앞에 for예요.",
     "trap": "to 쓰기"
    },
    {
     "id": "m3-g10-asa04",
     "type": "short",
     "instruction": "괄호 안의 말을 알맞은 모양으로 바꿔 빈칸에 쓰세요.",
     "text": "I was asked ___ a speech at the meeting. (give)",
     "answers": [
      "to give"
     ],
     "explanation": "ask + 목적어 + to부정사의 수동태는 be asked to예요.",
     "trap": "give, giving 쓰기"
    },
    {
     "id": "m3-g10-awr01",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "그 결과는 다음 주에 발표될 것이다.",
     "hint": "the results, will, announce, next week",
     "modelAnswers": [
      "The results will be announced next week.",
      "The result will be announced next week."
     ],
     "explanation": "조동사 will + be + 과거분사예요.",
     "trap": "will announced 쓰기"
    },
    {
     "id": "m3-g10-awr02",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "그 고양이는 아이들에 의해 나비라고 이름 지어졌다.",
     "hint": "the cat, name, Nabi, by the children",
     "modelAnswers": [
      "The cat was named Nabi by the children.",
      "The cat was named Nabi by the kids."
     ],
     "explanation": "5형식 수동태는 목적격보어(Nabi)를 그대로 뒤에 둬요: was named Nabi.",
     "trap": "was 빼기, named to Nabi 쓰기"
    },
    {
     "id": "m3-g10-awr03",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "우리는 선생님께 일찍 오라는 부탁을 받았다.",
     "hint": "ask, come early, by the teacher",
     "modelAnswers": [
      "We were asked to come early by the teacher.",
      "We were asked by the teacher to come early."
     ],
     "explanation": "ask + 목적어 + to부정사의 수동태는 be asked to예요.",
     "trap": "were asked come 쓰기"
    },
    {
     "id": "m3-g10-awr04",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "이 상자는 조심해서 다뤄져야 한다.",
     "hint": "this box, must, handle, carefully",
     "modelAnswers": [
      "This box must be handled carefully.",
      "This box must be handled with care.",
      "This box should be handled carefully.",
      "This box has to be handled carefully."
     ],
     "explanation": "조동사 + be + 과거분사예요.",
     "trap": "must handled, must be handle 쓰기"
    }
   ]
  }
 },
 "final": {
  "m1-g01": {
   "unitId": "m1-g01",
   "level": "final",
   "grade": "중1",
   "title": "be동사 · 종합",
   "questions": [
    {
     "id": "m1-g01-fmc01",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "The pictures on the wall of my room ___ from my trip to Jeju.",
     "options": [
      "are",
      "is",
      "am",
      "be"
     ],
     "answer": 0,
     "explanation": "주어는 The pictures(사진들, 복수)라서 are예요. 바로 앞 wall·room에 속지 마세요.",
     "trap": "빈칸 바로 앞 단수 명사 room에 맞춰 is 고르기"
    },
    {
     "id": "m1-g01-fmc02",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "Everybody in the two classes ___ ready for the trip.",
     "options": [
      "are",
      "is",
      "am",
      "be"
     ],
     "answer": 1,
     "explanation": "everybody는 '모든 사람'이지만 단수로 써서 is예요.",
     "trap": "two classes(복수)나 '모두'라는 뜻에 맞춰 are 고르기"
    },
    {
     "id": "m1-g01-fmc03",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "Math and science ___ my favorite subjects.",
     "options": [
      "is",
      "am",
      "are",
      "be"
     ],
     "answer": 2,
     "explanation": "and로 이은 두 과목은 복수라서 are예요.",
     "trap": "바로 앞 science(단수)에 맞춰 is 고르기"
    },
    {
     "id": "m1-g01-fmc04",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "A: Are these sneakers new?\nB: Yes, ___.",
     "options": [
      "they're",
      "these is",
      "it is",
      "they are"
     ],
     "answer": 3,
     "explanation": "these로 물으면 they로 답해요. Yes 대답 끝에는 they're처럼 줄이지 않아요.",
     "trap": "Yes 대답 끝에 줄임말 they're 쓰기, 한 켤레라서 it is 쓰기"
    },
    {
     "id": "m1-g01-fmc05",
     "type": "mc",
     "instruction": "빈칸에 Is가 들어갈 수 없는 것을 고르세요.",
     "text": "",
     "options": [
      "___ your glasses on the desk?",
      "___ the music too loud?",
      "___ your brother in his room?",
      "___ this bag heavy?"
     ],
     "answer": 0,
     "explanation": "glasses(안경)는 늘 복수로 써서 Are예요. 나머지는 Is가 들어가요.",
     "trap": "안경이 하나라서 Is로 생각하기"
    },
    {
     "id": "m1-g01-fmc06",
     "type": "mc",
     "instruction": "다음 중 어법상 틀린 문장을 고르세요.",
     "text": "",
     "options": [
      "My jeans are too long.",
      "There is three pencils in my bag.",
      "Are there two windows in your room?",
      "The boy and his dog are in the park."
     ],
     "answer": 1,
     "explanation": "three pencils는 복수라서 There are예요.",
     "trap": "There 뒤는 늘 is라고 생각하기, jeans를 단수로 착각하기"
    },
    {
     "id": "m1-g01-fmc07",
     "type": "mc",
     "instruction": "다음 중 어법상 올바른 문장을 고르세요.",
     "text": "",
     "options": [
      "There aren't any bread on the plate.",
      "There isn't any cookies on the plate.",
      "There isn't any bread on the plate.",
      "There not is any bread on the plate."
     ],
     "answer": 2,
     "explanation": "bread는 셀 수 없어서 is, 부정은 is 뒤에 not이에요.",
     "trap": "any를 보고 복수로 생각해 aren't, not을 be동사 앞에 쓰기"
    },
    {
     "id": "m1-g01-fmc08",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "A: ___ you and your brother tired?\nB: No, we aren't.",
     "options": [
      "Is",
      "Am",
      "Do",
      "Are"
     ],
     "answer": 3,
     "explanation": "you and your brother는 두 사람(복수)이라서 Are예요.",
     "trap": "바로 뒤 brother에 맞춰 Is, be동사 자리에 Do 쓰기"
    },
    {
     "id": "m1-g01-fmc09",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "A: Is there a post office near here?\nB: No, ___.",
     "options": [
      "there isn't",
      "it isn't",
      "there aren't",
      "isn't there"
     ],
     "answer": 0,
     "explanation": "There is로 물으면 there로 대답해요. a post office는 하나라서 isn't예요.",
     "trap": "it으로 대답하기"
    },
    {
     "id": "m1-g01-fmc10",
     "type": "mc",
     "instruction": "빈칸에 들어갈 말이 나머지 셋과 다른 것을 고르세요.",
     "text": "",
     "options": [
      "The girls next to the window ___ my classmates.",
      "One of the boys ___ my cousin.",
      "Two of my cousins ___ in this class.",
      "My cousins ___ from Busan."
     ],
     "answer": 1,
     "explanation": "One of + 복수 명사는 '그중 하나'라서 is예요. 나머지는 모두 are예요.",
     "trap": "boys를 보고 are 쓰기"
    },
    {
     "id": "m1-g01-fmc11",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "A: Where are my socks?\nB: ___ under your bed.",
     "options": [
      "It is",
      "There are",
      "They are",
      "This is"
     ],
     "answer": 2,
     "explanation": "socks(양말)는 복수라서 They are로 받아요.",
     "trap": "양말 한 켤레라서 It is, There are로 장소 대답하기"
    },
    {
     "id": "m1-g01-fmc12",
     "type": "mc",
     "instruction": "다음 중 어법상 올바른 문장을 고르세요.",
     "text": "",
     "options": [
      "The water in these bottles are cold.",
      "The bottles of water is cold.",
      "The water in these bottles am cold.",
      "The water in these bottles is cold."
     ],
     "answer": 3,
     "explanation": "주어는 The water(셀 수 없는 물)라서 is예요.",
     "trap": "바로 앞 bottles(복수)에 맞춰 are 고르기"
    },
    {
     "id": "m1-g01-fsa01",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "The children in this town ___ very friendly. (be동사)",
     "answers": [
      "are"
     ],
     "explanation": "children은 child의 복수라서 are예요. 바로 앞 town은 주어가 아니에요.",
     "trap": "town(단수)이나 -s가 없는 children을 단수로 보고 is 쓰기"
    },
    {
     "id": "m1-g01-fsa02",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "___ there many students in the library now? (be동사)",
     "answers": [
      "Are"
     ],
     "explanation": "many students(복수)가 있는지 묻는 문장이라서 Are예요.",
     "trap": "library(단수)에 맞춰 Is 쓰기"
    },
    {
     "id": "m1-g01-fsa03",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "A: Is your sister a middle school student?\nB: No, she ___. She is a high school student. (be동사의 부정형)",
     "answers": [
      "isn't",
      "is not"
     ],
     "explanation": "Is로 물으면 is로 대답해요. 부정은 isn't(is not)예요.",
     "trap": "doesn't 쓰기"
    },
    {
     "id": "m1-g01-fsa04",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "My glasses ___ on the sofa. They are in my bag. (be동사의 부정형)",
     "answers": [
      "aren't",
      "are not"
     ],
     "explanation": "glasses(안경)는 복수라서 aren't예요. 뒤 문장도 They are예요.",
     "trap": "안경 하나라서 isn't 쓰기"
    },
    {
     "id": "m1-g01-fwr01",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "내 방에는 창문이 두 개 있다.",
     "hint": "There, two windows, in my room",
     "modelAnswers": [
      "There are two windows in my room."
     ],
     "explanation": "two windows는 복수라서 There are예요.",
     "trap": "There is 쓰기"
    },
    {
     "id": "m1-g01-fwr02",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "그 상자 안의 사과들은 신선하지 않다.",
     "hint": "The apples in the box, fresh",
     "modelAnswers": [
      "The apples in the box are not fresh.",
      "The apples in the box aren't fresh."
     ],
     "explanation": "주어는 The apples(복수)라서 are not이에요.",
     "trap": "바로 앞 box에 맞춰 is not 쓰기"
    },
    {
     "id": "m1-g01-fwr03",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "너와 네 친구들은 지금 교실에 있니?",
     "hint": "you and your friends, in the classroom, now",
     "modelAnswers": [
      "Are you and your friends in the classroom now?",
      "Are you and your friends in the classroom?"
     ],
     "explanation": "you and your friends는 복수라서 Are로 시작해요.",
     "trap": "Do로 시작하거나 Is 쓰기"
    },
    {
     "id": "m1-g01-fwr04",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "탁자 위에 우유가 하나도 없다.",
     "hint": "There, any milk, on the table",
     "modelAnswers": [
      "There isn't any milk on the table.",
      "There is not any milk on the table.",
      "There is no milk on the table."
     ],
     "explanation": "milk는 셀 수 없어서 There is, 부정은 isn't any예요.",
     "trap": "any를 보고 There aren't 쓰기"
    }
   ]
  },
  "m1-g02": {
   "unitId": "m1-g02",
   "level": "final",
   "grade": "중1",
   "title": "일반동사 현재형 · 종합",
   "questions": [
    {
     "id": "m1-g02-fmc01",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "The people in this village ___ apples and pears.",
     "options": [
      "grow",
      "grows",
      "growes",
      "are grow"
     ],
     "answer": 0,
     "explanation": "people은 -s가 없어도 복수라서 grow예요. 바로 앞 village는 주어가 아니에요.",
     "trap": "village(단수)나 people을 단수로 보고 grows 고르기"
    },
    {
     "id": "m1-g02-fmc02",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "The bus to the museum ___ every ten minutes.",
     "options": [
      "come",
      "comes",
      "is come",
      "coming"
     ],
     "answer": 1,
     "explanation": "주어는 The bus(단수)라서 comes예요. minutes·museum에 속지 마세요.",
     "trap": "바로 앞 minutes(복수)에 맞춰 come 고르기, be동사와 같이 쓰기"
    },
    {
     "id": "m1-g02-fmc03",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "A: Does your aunt live in Seoul?\nB: No, she ___. She lives in Daegu.",
     "options": [
      "don't",
      "isn't",
      "doesn't",
      "not"
     ],
     "answer": 2,
     "explanation": "Does로 물으면 does로 대답해요. she는 3인칭 단수라서 doesn't예요.",
     "trap": "일반동사 질문에 isn't로 대답하기"
    },
    {
     "id": "m1-g02-fmc04",
     "type": "mc",
     "instruction": "다음 중 어법상 올바른 문장을 고르세요.",
     "text": "",
     "options": [
      "Mina don't eat breakfast on weekdays.",
      "Mina doesn't eats breakfast on weekdays.",
      "Mina isn't eat breakfast on weekdays.",
      "Mina doesn't eat breakfast on weekdays."
     ],
     "answer": 3,
     "explanation": "doesn't 뒤에는 동사원형 eat이 와요.",
     "trap": "doesn't 뒤에 eats 쓰기, be동사로 부정하기"
    },
    {
     "id": "m1-g02-fmc05",
     "type": "mc",
     "instruction": "다음 중 어법상 틀린 문장을 고르세요.",
     "text": "",
     "options": [
      "He watchs TV after dinner.",
      "She washes the dishes every night.",
      "My dad fixes my bike.",
      "The bird flies very high."
     ],
     "answer": 0,
     "explanation": "-ch로 끝나는 watch는 -es를 붙여 watches예요.",
     "trap": "watch에 -s만 붙이기"
    },
    {
     "id": "m1-g02-fmc06",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "___ your parents and your brother live in Seoul?",
     "options": [
      "Does",
      "Do",
      "Are",
      "Is"
     ],
     "answer": 1,
     "explanation": "your parents and your brother는 복수라서 Do예요.",
     "trap": "바로 앞 brother(단수)에 맞춰 Does 고르기"
    },
    {
     "id": "m1-g02-fmc07",
     "type": "mc",
     "instruction": "빈칸에 들어갈 말이 나머지 셋과 다른 것을 고르세요.",
     "text": "",
     "options": [
      "___ you and Tom play tennis?",
      "___ your friends like K-pop?",
      "___ your sister go to bed early?",
      "___ the students wear uniforms?"
     ],
     "answer": 2,
     "explanation": "your sister는 3인칭 단수라서 Does, 나머지는 복수라서 Do예요.",
     "trap": "you and Tom의 you만 보고 Do가 아닌 것으로 착각하기"
    },
    {
     "id": "m1-g02-fmc08",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "A: Does Mina have a brother?\nB: ___",
     "options": [
      "Yes, she has. She has an older brother.",
      "Yes, she does. She have an older brother.",
      "Yes, she is. She has an older brother.",
      "Yes, she does. She has an older brother."
     ],
     "answer": 3,
     "explanation": "Does로 물으면 does로 대답하고, she 뒤에는 has를 써요.",
     "trap": "has로 대답하기, she 뒤에 have 쓰기"
    },
    {
     "id": "m1-g02-fmc09",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "My cat ___ fish, but it doesn't like milk.",
     "options": [
      "likes",
      "like",
      "is like",
      "liking"
     ],
     "answer": 0,
     "explanation": "My cat은 3인칭 단수라서 likes예요. be동사와 일반동사를 같이 쓰지 않아요.",
     "trap": "be동사와 일반동사를 함께 쓰기"
    },
    {
     "id": "m1-g02-fmc10",
     "type": "mc",
     "instruction": "다음 문장을 부정문으로 바르게 바꾼 것을 고르세요.\nMy uncle teaches math.",
     "text": "",
     "options": [
      "My uncle doesn't teaches math.",
      "My uncle doesn't teach math.",
      "My uncle don't teach math.",
      "My uncle isn't teach math."
     ],
     "answer": 1,
     "explanation": "doesn't 뒤에는 동사원형 teach가 와요.",
     "trap": "doesn't 뒤에 teaches를 그대로 쓰기"
    },
    {
     "id": "m1-g02-fmc11",
     "type": "mc",
     "instruction": "빈칸에 be동사가 들어가야 하는 것을 고르세요.",
     "text": "",
     "options": [
      "Tom and Jerry ___ classmates.",
      "My friends ___ soccer every day.",
      "Do your brother and sister ___ to the same school?",
      "Does your dad ___ to work by bus?"
     ],
     "answer": 0,
     "explanation": "Tom and Jerry 문장은 명사 classmates 앞이라 be동사 are가 들어가고, 나머지는 일반동사(go, play 등)가 들어가요.",
     "trap": "모든 문장에 일반동사가 들어간다고 생각하기"
    },
    {
     "id": "m1-g02-fmc12",
     "type": "mc",
     "instruction": "다음 중 어법상 올바른 문장을 고르세요.",
     "text": "",
     "options": [
      "My aunt teach music, and my uncle is a doctor.",
      "My aunt teaches music, and my uncle are a doctor.",
      "My aunt is teaches music, and my uncle is a doctor.",
      "My aunt teaches music, and my uncle is a doctor."
     ],
     "answer": 3,
     "explanation": "My aunt는 단수라서 teaches, my uncle도 단수라서 is예요.",
     "trap": "teach에 -es 안 붙이기, be동사와 일반동사 같이 쓰기"
    },
    {
     "id": "m1-g02-fsa01",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "My little brother ___ his teeth after every meal. (brush)",
     "answers": [
      "brushes"
     ],
     "explanation": "-sh로 끝나는 brush는 -es를 붙여 brushes예요.",
     "trap": "brushs로 -s만 붙이기"
    },
    {
     "id": "m1-g02-fsa02",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "The girl next to the windows ___ a lot of books. (have)",
     "answers": [
      "has"
     ],
     "explanation": "주어는 The girl(단수)이라서 has예요.",
     "trap": "바로 앞 windows(복수)에 맞춰 have 쓰기"
    },
    {
     "id": "m1-g02-fsa03",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "A: ___ your friends walk to school?\nB: No, they take the bus. (do / does)",
     "answers": [
      "Do"
     ],
     "explanation": "your friends는 복수라서 Do예요.",
     "trap": "friends를 보고도 Does 쓰기"
    },
    {
     "id": "m1-g02-fsa04",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "Jisu ___ coffee. She drinks only milk. (not, drink)",
     "answers": [
      "doesn't drink",
      "does not drink"
     ],
     "explanation": "Jisu는 3인칭 단수라서 doesn't, 뒤에는 동사원형 drink예요.",
     "trap": "doesn't drinks로 -s를 두 번 쓰기"
    },
    {
     "id": "m1-g02-fwr01",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "우리 아빠는 주말마다 세차를 하신다.",
     "hint": "my dad, wash, his car, on weekends",
     "modelAnswers": [
      "My dad washes his car on weekends.",
      "My dad washes his car every weekend.",
      "My father washes his car on weekends.",
      "My dad washes the car on weekends."
     ],
     "explanation": "My dad는 3인칭 단수, -sh로 끝나서 washes예요.",
     "trap": "washs로 쓰기"
    },
    {
     "id": "m1-g02-fwr02",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "그 가게는 일요일에 문을 열지 않는다.",
     "hint": "the store, open, on Sundays",
     "modelAnswers": [
      "The store doesn't open on Sundays.",
      "The store does not open on Sundays."
     ],
     "explanation": "The store는 단수라서 doesn't open이에요.",
     "trap": "isn't open이나 don't open 쓰기"
    },
    {
     "id": "m1-g02-fwr03",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "너의 아빠는 매일 운동하시니?",
     "hint": "your dad, exercise, every day",
     "modelAnswers": [
      "Does your dad exercise every day?",
      "Does your father exercise every day?"
     ],
     "explanation": "your dad는 3인칭 단수라서 Does + 동사원형 exercise예요.",
     "trap": "Is your dad exercise ~? 또는 Does ~ exercises 쓰기"
    },
    {
     "id": "m1-g02-fwr04",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "내 친구들과 나는 매일 축구를 한다.",
     "hint": "my friends and I, play soccer, every day",
     "modelAnswers": [
      "My friends and I play soccer every day."
     ],
     "explanation": "My friends and I는 복수라서 play예요.",
     "trap": "바로 앞 I에 맞추거나 단수로 생각해 plays 쓰기"
    }
   ]
  },
  "m1-g03": {
   "unitId": "m1-g03",
   "level": "final",
   "grade": "중1",
   "title": "명사와 관사 · 종합",
   "questions": [
    {
     "id": "m1-g03-fmc01",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "Three ___ of cheese are on the table.",
     "options": [
      "pieces",
      "piece",
      "slice",
      "piece of"
     ],
     "answer": 0,
     "explanation": "세는 단위가 셋이라 pieces예요. cheese는 셀 수 없어서 -s를 붙이지 않아요.",
     "trap": "단위 piece에 -s를 안 붙이기"
    },
    {
     "id": "m1-g03-fmc02",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "My mom buys two ___ every morning.",
     "options": [
      "loaf of breads",
      "loaves of bread",
      "loaves of breads",
      "bread"
     ],
     "answer": 1,
     "explanation": "bread는 셀 수 없어서 loaf(덩어리)로 세요. 둘이면 loaves of bread예요.",
     "trap": "bread에 -s 붙이기, loaf의 복수형 틀리기"
    },
    {
     "id": "m1-g03-fmc03",
     "type": "mc",
     "instruction": "다음 중 어법상 올바른 문장을 고르세요.",
     "text": "",
     "options": [
      "The furnitures in this room are old.",
      "The furniture in this room are old.",
      "The furniture in this room is old.",
      "A furniture in this room is old."
     ],
     "answer": 2,
     "explanation": "furniture(가구)는 셀 수 없어서 -s도 a도 붙이지 않고 is를 써요.",
     "trap": "가구가 여러 개라서 복수로 생각하기"
    },
    {
     "id": "m1-g03-fmc04",
     "type": "mc",
     "instruction": "다음 중 어법상 틀린 문장을 고르세요.",
     "text": "",
     "options": [
      "The mice in the kitchen are small.",
      "Her teeth are very white.",
      "Two women live next door.",
      "Many sheeps eat grass on the hill."
     ],
     "answer": 3,
     "explanation": "sheep(양)은 단수와 복수가 같아서 sheeps가 아니라 sheep이에요.",
     "trap": "sheep에 -s 붙이기"
    },
    {
     "id": "m1-g03-fmc05",
     "type": "mc",
     "instruction": "빈칸에 an이 들어갈 수 없는 것을 고르세요.",
     "text": "",
     "options": [
      "My brother is ___ university student.",
      "She is ___ English teacher.",
      "It takes ___ hour by bus.",
      "He has ___ old watch."
     ],
     "answer": 0,
     "explanation": "university는 [유] 소리로 시작해서 a예요. English·hour·old 앞은 모음 소리라 an이에요.",
     "trap": "u로 시작하니 an, h로 시작하니 a라고 글자만 보기"
    },
    {
     "id": "m1-g03-fmc06",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "I have a dog and a cat. ___ dog is white, and the cat is black.",
     "options": [
      "A",
      "The",
      "An",
      "Some"
     ],
     "answer": 1,
     "explanation": "앞에서 말한 그 개와 그 고양이를 다시 말할 때는 the를 써요.",
     "trap": "처음 말할 때처럼 a 쓰기"
    },
    {
     "id": "m1-g03-fmc07",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "The news about the two schools ___ surprising.",
     "options": [
      "are",
      "am",
      "is",
      "be"
     ],
     "answer": 2,
     "explanation": "news(소식)는 -s로 끝나도 셀 수 없는 명사라서 is예요.",
     "trap": "-s와 two schools를 보고 are 고르기"
    },
    {
     "id": "m1-g03-fmc08",
     "type": "mc",
     "instruction": "빈칸에 the가 들어갈 수 없는 것을 고르세요.",
     "text": "",
     "options": [
      "Look at ___ moon tonight!",
      "I play ___ piano after school.",
      "We have lunch at ___ noon.",
      "Can you pass me ___ salt, please?"
     ],
     "answer": 2,
     "explanation": "noon(정오) 앞에는 관사를 쓰지 않아요. 나머지는 모두 the가 들어가요.",
     "trap": "시간 앞에도 the를 쓴다고 생각하기"
    },
    {
     "id": "m1-g03-fmc09",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "My brother eats two ___ for breakfast.",
     "options": [
      "potatoes",
      "potatos",
      "potato",
      "potatoe"
     ],
     "answer": 0,
     "explanation": "자음 + o로 끝나는 potato는 -es를 붙여 potatoes예요.",
     "trap": "-s만 붙여 potatos 쓰기"
    },
    {
     "id": "m1-g03-fmc10",
     "type": "mc",
     "instruction": "다음 중 어법상 올바른 문장을 고르세요.",
     "text": "",
     "options": [
      "Four slice of cheese are on the plate.",
      "Four slices of cheese are on the plate.",
      "Four slices of cheeses are on the plate.",
      "Four slices of cheese is on the plate."
     ],
     "answer": 1,
     "explanation": "주어는 Four slices(네 장)라서 are예요. cheese에는 -s를 붙이지 않아요.",
     "trap": "cheese에 -s 붙이기, cheese(셀 수 없음)에 맞춰 is 쓰기"
    },
    {
     "id": "m1-g03-fmc11",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "I have an apple and a pear in my bag. ___ apple is for you.",
     "options": [
      "An",
      "A",
      "The",
      "Some"
     ],
     "answer": 2,
     "explanation": "앞에서 말한 그 사과를 다시 말하니 The예요.",
     "trap": "apple 앞이라 An 고르기"
    },
    {
     "id": "m1-g03-fmc12",
     "type": "mc",
     "instruction": "단수형과 복수형이 둘 다 바르게 짝지어진 것을 고르세요.",
     "text": "",
     "options": [
      "roof - roofes, box - boxes",
      "knife - knifes, bus - buses",
      "city - citys, day - days",
      "leaf - leaves, wolf - wolves"
     ],
     "answer": 3,
     "explanation": "leaf→leaves, wolf→wolves처럼 -f는 -ves로 바꿔요. roof는 roofs, city는 cities예요.",
     "trap": "-f는 모두 -ves, -y는 모두 -s라고 생각하기"
    },
    {
     "id": "m1-g03-fsa01",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "There are many ___ in the box. (toy)",
     "answers": [
      "toys"
     ],
     "explanation": "모음 + y로 끝나는 toy는 -s만 붙여요.",
     "trap": "y를 i로 바꿔 toies 쓰기"
    },
    {
     "id": "m1-g03-fsa02",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "I need two ___ of paper for my homework. (piece)",
     "answers": [
      "pieces"
     ],
     "explanation": "paper(종이)는 셀 수 없어서 piece로 세요. 둘이면 pieces예요.",
     "trap": "papers처럼 paper에 -s 붙이기"
    },
    {
     "id": "m1-g03-fsa03",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "This is ___ umbrella. It is my mom's. (알맞은 관사)",
     "answers": [
      "an"
     ],
     "explanation": "umbrella는 모음 소리로 시작해서 an이에요.",
     "trap": "u를 [유] 소리로 생각해 a 쓰기"
    },
    {
     "id": "m1-g03-fsa04",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "The ___ in my class are very tall. (child)",
     "answers": [
      "children"
     ],
     "explanation": "child의 복수형은 children이에요.",
     "trap": "childs 쓰기"
    },
    {
     "id": "m1-g03-fwr01",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "그 아이들은 매일 물 세 병을 마신다.",
     "hint": "the children, three bottles of water, every day",
     "modelAnswers": [
      "The children drink three bottles of water every day."
     ],
     "explanation": "주어 The children은 복수라 drink, 물은 bottles로 세요.",
     "trap": "drinks 쓰기, waters 쓰기"
    },
    {
     "id": "m1-g03-fwr02",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "나는 한 시간 동안 영어를 공부한다.",
     "hint": "study English, for an hour",
     "modelAnswers": [
      "I study English for an hour.",
      "I study English for one hour."
     ],
     "explanation": "hour는 h 소리가 나지 않아 an hour예요.",
     "trap": "a hour 쓰기"
    },
    {
     "id": "m1-g03-fwr03",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "그 정보는 나에게 아주 중요하다.",
     "hint": "the information, very important, to me",
     "modelAnswers": [
      "The information is very important to me.",
      "That information is very important to me."
     ],
     "explanation": "information은 셀 수 없어서 is예요.",
     "trap": "informations 쓰기"
    },
    {
     "id": "m1-g03-fwr04",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "우리 할머니는 양 다섯 마리를 기르신다.",
     "hint": "my grandmother, have, five sheep",
     "modelAnswers": [
      "My grandmother has five sheep.",
      "My grandma has five sheep.",
      "My grandmother keeps five sheep.",
      "My grandma keeps five sheep.",
      "My grandmother raises five sheep."
     ],
     "explanation": "sheep은 복수도 sheep이고, My grandmother는 단수라서 has예요.",
     "trap": "sheeps 쓰기, have 쓰기"
    }
   ]
  },
  "m1-g04": {
   "unitId": "m1-g04",
   "level": "final",
   "grade": "중1",
   "title": "대명사 · 종합",
   "questions": [
    {
     "id": "m1-g04-fmc01",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "My sister and I clean ___ room every Saturday.",
     "options": [
      "our",
      "my",
      "her",
      "their"
     ],
     "answer": 0,
     "explanation": "My sister and I(우리)의 방이라서 our예요.",
     "trap": "바로 앞 I에 맞춰 my 고르기"
    },
    {
     "id": "m1-g04-fmc02",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "Tom has a new bike. He rides ___ to school every day.",
     "options": [
      "him",
      "it",
      "its",
      "them"
     ],
     "answer": 1,
     "explanation": "a new bike를 받는 목적격은 it이에요.",
     "trap": "He에 맞춰 him, 소유격 its 고르기"
    },
    {
     "id": "m1-g04-fmc03",
     "type": "mc",
     "instruction": "빈칸에 yours를 쓸 수 없는 것을 고르세요.",
     "text": "",
     "options": [
      "These are my books. Those are ___.",
      "Is this red cap ___?",
      "This is my pencil. That one is ___.",
      "Where is ___ bag?"
     ],
     "answer": 3,
     "explanation": "명사 bag 앞에는 소유격 your를 써요. yours(너의 것)는 뒤에 명사 없이 써요.",
     "trap": "명사 앞에도 yours를 쓴다고 생각하기"
    },
    {
     "id": "m1-g04-fmc04",
     "type": "mc",
     "instruction": "다음 중 어법상 올바른 문장을 고르세요.",
     "text": "",
     "options": [
      "This flowers are beautiful.",
      "These flower are beautiful.",
      "These flowers is beautiful.",
      "These flowers are beautiful."
     ],
     "answer": 3,
     "explanation": "these는 복수 명사(flowers)와 함께, 동사도 are를 써요.",
     "trap": "this와 복수 명사 쓰기"
    },
    {
     "id": "m1-g04-fmc05",
     "type": "mc",
     "instruction": "다음 중 어법상 틀린 문장을 고르세요.",
     "text": "",
     "options": [
      "The rabbit moves its ears.",
      "Mina and Jisu love their dog.",
      "The cat is in it's bed.",
      "My parents and I visit our grandma."
     ],
     "answer": 2,
     "explanation": "고양이의(소유격)는 its예요. it's는 it is를 줄인 말이에요.",
     "trap": "소유격 its와 it's 헷갈리기"
    },
    {
     "id": "m1-g04-fmc06",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "A: Whose notebook is this?\nB: It's ___. My name is on it.",
     "options": [
      "my",
      "mine",
      "me",
      "I"
     ],
     "answer": 1,
     "explanation": "명사 없이 '내 것'은 mine이에요.",
     "trap": "소유격 my로 끝내기"
    },
    {
     "id": "m1-g04-fmc07",
     "type": "mc",
     "instruction": "빈칸에 들어갈 It의 쓰임이 나머지 셋과 다른 것을 고르세요.",
     "text": "",
     "options": [
      "___ is my new watch.",
      "___ is very windy outside.",
      "___ is the first of May.",
      "___ is time for lunch."
     ],
     "answer": 0,
     "explanation": "my new watch를 가리키는 '그것'은 비인칭 주어가 아니에요. 나머지는 날씨·날짜·시간의 비인칭 주어 It이에요.",
     "trap": "모두 같은 It이라고 생각하기"
    },
    {
     "id": "m1-g04-fmc08",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "My grandparents live in Busan. I visit ___ every summer.",
     "options": [
      "they",
      "their",
      "theirs",
      "them"
     ],
     "answer": 3,
     "explanation": "visit의 목적어 자리라서 목적격 them이에요.",
     "trap": "주격 they 고르기"
    },
    {
     "id": "m1-g04-fmc09",
     "type": "mc",
     "instruction": "다음 중 어법상 틀린 문장을 고르세요.",
     "text": "",
     "options": [
      "Her and I are in the same club.",
      "She and I are in the same club.",
      "Mina and I like our teacher.",
      "Our teacher helps us a lot."
     ],
     "answer": 0,
     "explanation": "주어 자리에는 주격 She를 써요. Her는 주어가 될 수 없어요.",
     "trap": "Her and I를 맞다고 생각하기"
    },
    {
     "id": "m1-g04-fmc10",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "A: Are these your gloves?\nB: No, they aren't. ___ are in my bag.",
     "options": [
      "My",
      "Mine",
      "Me",
      "I"
     ],
     "answer": 1,
     "explanation": "'내 것(장갑)'은 Mine이에요. 뒤에 명사가 없어요.",
     "trap": "소유격 My 고르기"
    },
    {
     "id": "m1-g04-fmc11",
     "type": "mc",
     "instruction": "다음 중 어법상 올바른 문장을 고르세요.",
     "text": "",
     "options": [
      "Jisu and Minho bring theirs lunch.",
      "Jisu and Minho bring they lunch.",
      "Jisu and Minho bring their lunch.",
      "Jisu and Minho brings their lunch."
     ],
     "answer": 2,
     "explanation": "명사 lunch 앞에는 소유격 their, 복수 주어라서 bring이에요.",
     "trap": "theirs를 명사 앞에 쓰기"
    },
    {
     "id": "m1-g04-fmc12",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "Look at ___ birds on the roof. They are very small.",
     "options": [
      "that",
      "this",
      "it",
      "those"
     ],
     "answer": 3,
     "explanation": "복수 명사 birds 앞이라서 those예요.",
     "trap": "단수형 that 고르기"
    },
    {
     "id": "m1-g04-fsa01",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "A: Is this bag yours?\nB: No. It is my sister's. It's ___. (그녀의 것)",
     "answers": [
      "hers"
     ],
     "explanation": "'그녀의 것'은 hers예요.",
     "trap": "her로 끝내기, her's처럼 쓰기"
    },
    {
     "id": "m1-g04-fsa02",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "My brother and I have a dog. ___ name is Coco. (그것의)",
     "answers": [
      "Its"
     ],
     "explanation": "개의 이름이라서 '그것의'는 Its예요. it's가 아니에요.",
     "trap": "It's로 쓰기"
    },
    {
     "id": "m1-g04-fsa03",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "I like Mina and Jisu. I play with ___ after school. (그들을)",
     "answers": [
      "them"
     ],
     "explanation": "with 뒤는 목적격이라서 them이에요.",
     "trap": "they나 their 쓰기"
    },
    {
     "id": "m1-g04-fsa04",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "Mr. Kim teaches ___ English. We like his class. (우리에게)",
     "answers": [
      "us"
     ],
     "explanation": "teaches 뒤 목적어 자리라서 us예요.",
     "trap": "we나 our 쓰기"
    },
    {
     "id": "m1-g04-fwr01",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "이 컴퓨터는 우리 것이 아니다.",
     "hint": "this computer, ours",
     "modelAnswers": [
      "This computer is not ours.",
      "This computer isn't ours.",
      "This computer is not our computer."
     ],
     "explanation": "'우리 것'은 ours예요.",
     "trap": "our로 끝내기"
    },
    {
     "id": "m1-g04-fwr02",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "저 소년들은 그들의 선생님을 아주 좋아한다.",
     "hint": "those boys, like, their teacher, very much",
     "modelAnswers": [
      "Those boys like their teacher very much.",
      "Those boys really like their teacher."
     ],
     "explanation": "Those boys는 복수라서 like, '그들의'는 their예요.",
     "trap": "likes 쓰기, they·them 쓰기"
    },
    {
     "id": "m1-g04-fwr03",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "오늘은 비가 오고 춥다.",
     "hint": "It, rainy, cold, today",
     "modelAnswers": [
      "It is rainy and cold today.",
      "It's rainy and cold today.",
      "Today it is rainy and cold.",
      "It is cold and rainy today.",
      "It's cold and rainy today."
     ],
     "explanation": "날씨를 말할 때는 비인칭 주어 It을 써요.",
     "trap": "주어 없이 Is rainy 쓰기, Today is rainy 쓰기"
    },
    {
     "id": "m1-g04-fwr04",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "그녀의 남동생은 나를 잘 안다.",
     "hint": "her brother, know, me, well",
     "modelAnswers": [
      "Her brother knows me well.",
      "Her little brother knows me well.",
      "Her younger brother knows me well."
     ],
     "explanation": "Her brother는 3인칭 단수라 knows, '나를'은 목적격 me예요.",
     "trap": "know 쓰기, I 쓰기"
    }
   ]
  },
  "m1-g05": {
   "unitId": "m1-g05",
   "level": "final",
   "grade": "중1",
   "title": "형용사와 부사 · 종합",
   "questions": [
    {
     "id": "m1-g05-fmc01",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "My brother is a careful driver. He drives ___.",
     "options": [
      "carefully",
      "careful",
      "carefuly",
      "care"
     ],
     "answer": 0,
     "explanation": "동사 drives를 꾸미는 말은 부사 carefully예요.",
     "trap": "앞 문장의 형용사 careful을 그대로 쓰기"
    },
    {
     "id": "m1-g05-fmc02",
     "type": "mc",
     "instruction": "다음 중 어법상 틀린 문장을 고르세요.",
     "text": "",
     "options": [
      "He runs fast.",
      "She sings beautiful.",
      "They work hard.",
      "The old man walks slowly."
     ],
     "answer": 1,
     "explanation": "동사 sings를 꾸미는 말은 부사 beautifully예요.",
     "trap": "fast·hard처럼 형용사 모양 그대로 부사로 쓰는 줄 알기"
    },
    {
     "id": "m1-g05-fmc03",
     "type": "mc",
     "instruction": "다음 중 어법상 올바른 문장을 고르세요.",
     "text": "",
     "options": [
      "My dad never is late for work.",
      "My dad is late never for work.",
      "My dad is never late for work.",
      "Never my dad is late for work."
     ],
     "answer": 2,
     "explanation": "빈도부사는 be동사 뒤에 와요.",
     "trap": "일반동사처럼 be동사 앞에 never 쓰기"
    },
    {
     "id": "m1-g05-fmc04",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "I don't have ___ money now. Can you lend me some?",
     "options": [
      "many",
      "a few",
      "few",
      "much"
     ],
     "answer": 3,
     "explanation": "money는 셀 수 없어서 much예요.",
     "trap": "돈이 많은 것 같아 many 고르기"
    },
    {
     "id": "m1-g05-fmc05",
     "type": "mc",
     "instruction": "다음 중 어법상 틀린 문장을 고르세요.",
     "text": "",
     "options": [
      "There are a few cookies on the plate.",
      "My dad drinks a little coffee every morning.",
      "We need a lot of paper for the poster.",
      "I have a little friends in Busan."
     ],
     "answer": 3,
     "explanation": "friends는 셀 수 있는 명사라서 a few friends예요.",
     "trap": "a little을 셀 수 있는 명사와 쓰기"
    },
    {
     "id": "m1-g05-fmc06",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "I don't have ___ questions. Everything is clear.",
     "options": [
      "some",
      "any",
      "much",
      "a little"
     ],
     "answer": 1,
     "explanation": "부정문에서 '하나도'는 any예요. questions는 셀 수 있어서 much·a little은 안 돼요.",
     "trap": "부정문에 some 쓰기, much를 셀 수 있는 명사와 쓰기"
    },
    {
     "id": "m1-g05-fmc07",
     "type": "mc",
     "instruction": "다음 중 어법상 올바른 문장을 고르세요.",
     "text": "",
     "options": [
      "He gets usually up at six.",
      "He gets up usually at six.",
      "He usually gets up at six.",
      "Usually he get up at six."
     ],
     "answer": 2,
     "explanation": "빈도부사는 일반동사 앞에 와요. He는 3인칭 단수라 gets예요.",
     "trap": "빈도부사를 동사 뒤에 쓰기"
    },
    {
     "id": "m1-g05-fmc08",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "My brother is very ___. He always helps me.",
     "options": [
      "kindly",
      "kinds",
      "kindness",
      "kind"
     ],
     "answer": 3,
     "explanation": "be동사 is 뒤에서 주어를 설명하는 말은 형용사 kind예요.",
     "trap": "very 뒤라서 부사 kindly 고르기"
    },
    {
     "id": "m1-g05-fmc09",
     "type": "mc",
     "instruction": "빈칸에 good을 쓸 수 없는 것을 고르세요.",
     "text": "",
     "options": [
      "My uncle is a ___ cook.",
      "He cooks very ___.",
      "The food at this restaurant is ___.",
      "Today is a ___ day for a picnic."
     ],
     "answer": 1,
     "explanation": "동사 cooks를 꾸미는 말은 부사 well이에요. 나머지는 형용사 good이 들어가요.",
     "trap": "very 뒤라서 good을 써도 된다고 생각하기"
    },
    {
     "id": "m1-g05-fmc10",
     "type": "mc",
     "instruction": "다음 중 어법상 틀린 문장을 고르세요.",
     "text": "",
     "options": [
      "Jisu is always kind to her friends.",
      "Jisu always is kind to her friends.",
      "My mom often makes cookies.",
      "We sometimes play games after school."
     ],
     "answer": 1,
     "explanation": "빈도부사 always는 be동사 is 뒤에 와요.",
     "trap": "be동사 앞에 always 쓰기"
    },
    {
     "id": "m1-g05-fmc11",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "There are ___ people in the park. It's very crowded.",
     "options": [
      "much",
      "a little",
      "a lot of",
      "little"
     ],
     "answer": 2,
     "explanation": "people은 셀 수 있는 복수라서 a lot of예요. much·a little은 셀 수 없는 명사와 써요.",
     "trap": "people을 셀 수 없는 명사로 착각하기"
    },
    {
     "id": "m1-g05-fmc12",
     "type": "mc",
     "instruction": "형용사와 그 부사가 바르게 짝지어진 것을 고르세요.",
     "text": "",
     "options": [
      "late - lately",
      "fast - fastly",
      "good - goodly",
      "easy - easily"
     ],
     "answer": 3,
     "explanation": "easy의 부사는 easily예요. late·fast의 부사는 모양이 같고, good의 부사는 well이에요.",
     "trap": "모든 형용사에 -ly를 붙이기"
    },
    {
     "id": "m1-g05-fsa01",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "He finished his homework ___. (quick)",
     "answers": [
      "quickly"
     ],
     "explanation": "동사 finished를 꾸미니 부사 quickly예요.",
     "trap": "형용사 quick 그대로 쓰기"
    },
    {
     "id": "m1-g05-fsa02",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "My grandma ___ at home on Sundays. (always, be를 알맞은 순서와 형태로)",
     "answers": [
      "is always"
     ],
     "explanation": "빈도부사는 be동사 뒤에 와요. 주어가 3인칭 단수라 is예요.",
     "trap": "always is로 순서 바꾸기"
    },
    {
     "id": "m1-g05-fsa03",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "There is ___ juice in the bottle. Let's buy some more. (a little / a few 중 하나)",
     "answers": [
      "a little"
     ],
     "explanation": "juice는 셀 수 없어서 a little이에요.",
     "trap": "a few 쓰기"
    },
    {
     "id": "m1-g05-fsa04",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "Please speak ___. The baby is sleeping. (quiet)",
     "answers": [
      "quietly"
     ],
     "explanation": "동사 speak를 꾸미니 부사 quietly예요.",
     "trap": "quiet 그대로 쓰기"
    },
    {
     "id": "m1-g05-fwr01",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "그는 항상 학교에 일찍 온다.",
     "hint": "always, come to school, early",
     "modelAnswers": [
      "He always comes to school early.",
      "He always comes early to school."
     ],
     "explanation": "빈도부사 always는 일반동사 앞, He라서 comes예요.",
     "trap": "He comes always 쓰기"
    },
    {
     "id": "m1-g05-fwr02",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "이 마을에는 가게가 많지 않다.",
     "hint": "There, many stores, in this town",
     "modelAnswers": [
      "There aren't many stores in this town.",
      "There are not many stores in this town.",
      "There aren't many shops in this town.",
      "There are not many shops in this town."
     ],
     "explanation": "stores는 셀 수 있어서 many, 복수라서 There aren't예요.",
     "trap": "much stores 쓰기, There isn't 쓰기"
    },
    {
     "id": "m1-g05-fwr03",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "그녀는 영어를 아주 잘 말한다.",
     "hint": "speak English, very well",
     "modelAnswers": [
      "She speaks English very well."
     ],
     "explanation": "동사 speaks를 꾸미는 말은 부사 well이에요.",
     "trap": "very good 쓰기"
    },
    {
     "id": "m1-g05-fwr04",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "나는 보통 저녁 식사 후에 우유를 조금 마신다.",
     "hint": "usually, a little milk, after dinner",
     "modelAnswers": [
      "I usually drink a little milk after dinner.",
      "I usually have a little milk after dinner.",
      "After dinner, I usually drink a little milk."
     ],
     "explanation": "빈도부사 usually는 일반동사 앞, milk는 셀 수 없어서 a little이에요.",
     "trap": "a few milk 쓰기, drink usually 쓰기"
    }
   ]
  },
  "m1-g06": {
   "unitId": "m1-g06",
   "level": "final",
   "grade": "중1",
   "title": "현재진행형 · 종합",
   "questions": [
    {
     "id": "m1-g06-fmc01",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "Be quiet! The baby ___ in the next room now.",
     "options": [
      "is sleeping",
      "sleeps",
      "are sleeping",
      "is sleep"
     ],
     "answer": 0,
     "explanation": "now(지금)가 있어 현재진행형, The baby는 단수라 is sleeping이에요.",
     "trap": "be동사 뒤에 동사원형 쓰기"
    },
    {
     "id": "m1-g06-fmc02",
     "type": "mc",
     "instruction": "다음 중 어법상 틀린 문장을 고르세요.",
     "text": "",
     "options": [
      "My dog is runing after the ball.",
      "My mom is planting flowers in the garden.",
      "He is drawing a picture.",
      "I am cutting some paper."
     ],
     "answer": 0,
     "explanation": "run은 단모음 + 단자음이라 n을 한 번 더 써서 running이에요.",
     "trap": "자음을 겹치지 않고 runing 쓰기"
    },
    {
     "id": "m1-g06-fmc03",
     "type": "mc",
     "instruction": "다음 중 어법상 틀린 문장을 고르세요.",
     "text": "",
     "options": [
      "We are having a great time.",
      "Listen! The baby is crying.",
      "I am knowing his phone number.",
      "My dad is washing his car."
     ],
     "answer": 2,
     "explanation": "know(알다)는 상태를 나타내서 진행형으로 쓰지 않아요.",
     "trap": "모든 동사를 진행형으로 쓸 수 있다고 생각하기"
    },
    {
     "id": "m1-g06-fmc04",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "A: Are your brothers playing soccer now?\nB: No, ___. They are doing their homework.",
     "options": [
      "they don't",
      "he isn't",
      "we aren't",
      "they aren't"
     ],
     "answer": 3,
     "explanation": "your brothers는 they로 받고, be동사로 물으면 aren't로 대답해요.",
     "trap": "don't로 대답하기, brother 하나로 착각해 he"
    },
    {
     "id": "m1-g06-fmc05",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "My sister ___ a book every night, but tonight she is watching a movie.",
     "options": [
      "reads",
      "is reading",
      "read",
      "reading"
     ],
     "answer": 0,
     "explanation": "every night(매일 밤)은 습관이라 현재형 reads예요. 지금 하는 일만 진행형이에요.",
     "trap": "뒤의 is watching을 따라 진행형 고르기"
    },
    {
     "id": "m1-g06-fmc06",
     "type": "mc",
     "instruction": "다음 중 어법상 올바른 문장을 고르세요.",
     "text": "",
     "options": [
      "The students not are listening to the teacher now.",
      "The students are not listening to the teacher now.",
      "The students don't listening to the teacher now.",
      "The students are not listen to the teacher now."
     ],
     "answer": 1,
     "explanation": "진행형 부정은 be동사 + not + -ing예요.",
     "trap": "don't로 부정하기, not 뒤에 동사원형 쓰기"
    },
    {
     "id": "m1-g06-fmc07",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "Look at the boy and his dog! They ___ in the river.",
     "options": [
      "is swimming",
      "swims",
      "are swimming",
      "are swim"
     ],
     "answer": 2,
     "explanation": "The boy and his dog는 복수라 are swimming이에요.",
     "trap": "his dog(단수)에 맞춰 is 고르기"
    },
    {
     "id": "m1-g06-fmc08",
     "type": "mc",
     "instruction": "동사와 -ing형이 바르게 짝지어진 것을 고르세요.",
     "text": "",
     "options": [
      "die - dieing",
      "make - makeing",
      "run - runing",
      "lie - lying"
     ],
     "answer": 3,
     "explanation": "-ie로 끝나는 lie는 ie를 y로 바꿔 lying이에요.",
     "trap": "-e를 빼지 않거나 자음을 겹치지 않기"
    },
    {
     "id": "m1-g06-fmc09",
     "type": "mc",
     "instruction": "빈칸에 들어갈 말이 나머지 셋과 다른 것을 고르세요.",
     "text": "",
     "options": [
      "___ your dad cooking now?",
      "___ your sister wear glasses?",
      "___ she like this song?",
      "___ he play the guitar on weekends?"
     ],
     "answer": 0,
     "explanation": "your dad cooking now는 진행형(cooking)이라 Is, 나머지는 일반동사 의문문이라 Does예요.",
     "trap": "모두 Does라고 생각하기"
    },
    {
     "id": "m1-g06-fmc10",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "A: What is your brother doing?\nB: ___",
     "options": [
      "He cleans his room.",
      "He is cleaning his room.",
      "He is clean his room.",
      "He does his room."
     ],
     "answer": 1,
     "explanation": "지금 하는 일을 물었으니 현재진행형 He is cleaning으로 답해요.",
     "trap": "현재형으로 답하기"
    },
    {
     "id": "m1-g06-fmc11",
     "type": "mc",
     "instruction": "다음 중 어법상 올바른 문장을 고르세요.",
     "text": "",
     "options": [
      "My brother wants a new bike.",
      "My brother want a new bike.",
      "My brother is wanting a new bike.",
      "My brother is want a new bike."
     ],
     "answer": 0,
     "explanation": "want는 마음 상태라 진행형으로 쓰지 않고, My brother는 단수라 wants예요.",
     "trap": "지금 원하니까 진행형 쓰기"
    },
    {
     "id": "m1-g06-fmc12",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "Shh! The baby ___ now. Please be quiet.",
     "options": [
      "sleeps",
      "is sleep",
      "sleeping",
      "is sleeping"
     ],
     "answer": 3,
     "explanation": "now(지금)가 있어 현재진행형 is sleeping이에요.",
     "trap": "be동사 빠뜨리기"
    },
    {
     "id": "m1-g06-fsa01",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "Look! The cat ___ on the roof. (lie, 현재진행형으로)",
     "answers": [
      "is lying"
     ],
     "explanation": "lie는 ie를 y로 바꿔 lying이에요.",
     "trap": "lieing·lyeing 쓰기"
    },
    {
     "id": "m1-g06-fsa02",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "My friends and I ___ for the bus now. (wait, 현재진행형으로)",
     "answers": [
      "are waiting"
     ],
     "explanation": "My friends and I는 복수라 are waiting이에요.",
     "trap": "I에 맞춰 am 쓰기"
    },
    {
     "id": "m1-g06-fsa03",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "He ___ his bike now. He is walking. (not, ride, 현재진행형으로)",
     "answers": [
      "isn't riding",
      "is not riding"
     ],
     "explanation": "진행형 부정은 is not + riding, ride는 e를 빼고 -ing예요.",
     "trap": "rideing 쓰기, doesn't 쓰기"
    },
    {
     "id": "m1-g06-fsa04",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "A: ___ Jisu and her mom shopping now?\nB: Yes, they are. (be동사)",
     "answers": [
      "Are"
     ],
     "explanation": "Jisu and her mom은 복수라 Are예요.",
     "trap": "her mom(단수)에 맞춰 Is 쓰기"
    },
    {
     "id": "m1-g06-fwr01",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "내 여동생과 그녀의 친구는 지금 벤치에 앉아 있다.",
     "hint": "my sister and her friend, sit, on the bench, now",
     "modelAnswers": [
      "My sister and her friend are sitting on the bench now.",
      "My little sister and her friend are sitting on the bench now.",
      "My younger sister and her friend are sitting on the bench now."
     ],
     "explanation": "두 사람이라 are, sit은 t를 겹쳐 sitting이에요.",
     "trap": "her friend에 맞춰 is 쓰기, siting 쓰기"
    },
    {
     "id": "m1-g06-fwr02",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "너의 부모님은 지금 무엇을 보고 계시니?",
     "hint": "what, your parents, watch, now",
     "modelAnswers": [
      "What are your parents watching now?"
     ],
     "explanation": "의문사 + be동사 + 주어 + -ing 순서, your parents는 복수라 are예요.",
     "trap": "What do your parents watching 쓰기, is 쓰기"
    },
    {
     "id": "m1-g06-fwr03",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "나는 그 이야기를 믿는다.",
     "hint": "believe, the story",
     "modelAnswers": [
      "I believe the story.",
      "I believe that story."
     ],
     "explanation": "believe(믿다)는 상태를 나타내서 진행형으로 쓰지 않아요.",
     "trap": "I am believing 쓰기"
    },
    {
     "id": "m1-g06-fwr04",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "우리 아빠는 지금 신문을 읽고 계시지 않다.",
     "hint": "my dad, read, the newspaper, now",
     "modelAnswers": [
      "My dad isn't reading the newspaper now.",
      "My dad is not reading the newspaper now.",
      "My father isn't reading the newspaper now.",
      "My father is not reading the newspaper now."
     ],
     "explanation": "진행형 부정은 is not + reading이에요.",
     "trap": "doesn't reading 쓰기"
    }
   ]
  },
  "m1-g07": {
   "unitId": "m1-g07",
   "level": "final",
   "grade": "중1",
   "title": "과거시제 · 종합",
   "questions": [
    {
     "id": "m1-g07-fmc01",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "My parents ___ at home last night, so I visited them.",
     "options": [
      "were",
      "was",
      "are",
      "did"
     ],
     "answer": 0,
     "explanation": "last night(어젯밤)라서 과거, My parents는 복수라서 were예요.",
     "trap": "현재형 are 고르기, 단수형 was 고르기"
    },
    {
     "id": "m1-g07-fmc02",
     "type": "mc",
     "instruction": "다음 중 어법상 틀린 문장을 고르세요.",
     "text": "",
     "options": [
      "We had a great time yesterday.",
      "She didn't went to the party.",
      "He read the book last week.",
      "They stopped the car suddenly."
     ],
     "answer": 1,
     "explanation": "didn't 뒤에는 동사원형 go를 써요.",
     "trap": "didn't 뒤에 과거형 went 쓰기"
    },
    {
     "id": "m1-g07-fmc03",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "A: Did you and your sister enjoy the movie?\nB: Yes, ___.",
     "options": [
      "I did",
      "we were",
      "we did",
      "you did"
     ],
     "answer": 2,
     "explanation": "you and your sister는 we로 받고, Did로 물으면 did로 대답해요.",
     "trap": "I로 대답하기, were로 대답하기"
    },
    {
     "id": "m1-g07-fmc04",
     "type": "mc",
     "instruction": "다음 중 어법상 올바른 문장을 고르세요.",
     "text": "",
     "options": [
      "Did the test difficult yesterday?",
      "Were the test difficult yesterday?",
      "Was the test difficulty yesterday?",
      "Was the test difficult yesterday?"
     ],
     "answer": 3,
     "explanation": "difficult(형용사) 문장은 be동사 문장이라 Was로 물어요. the test는 단수예요.",
     "trap": "be동사 문장을 Did로 묻기"
    },
    {
     "id": "m1-g07-fmc05",
     "type": "mc",
     "instruction": "동사의 과거형이 둘 다 바르게 짝지어진 것을 고르세요.",
     "text": "",
     "options": [
      "carry - carried, pray - prayed",
      "shop - shoped, fry - fried",
      "drop - droped, worry - worried",
      "obey - obeied, hug - hugged"
     ],
     "answer": 0,
     "explanation": "자음 + y는 -ied(carried), 모음 + y는 -ed(prayed)예요. shop·drop은 shopped·dropped예요.",
     "trap": "y를 모두 i로 바꾸기, 자음을 겹치지 않기"
    },
    {
     "id": "m1-g07-fmc06",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "I ___ my homework, so my mom was angry.",
     "options": [
      "don't do",
      "didn't do",
      "didn't did",
      "wasn't do"
     ],
     "answer": 1,
     "explanation": "뒤 문장이 과거(was)라서 didn't + 동사원형 do예요.",
     "trap": "didn't 뒤에 did 쓰기, be동사로 부정하기"
    },
    {
     "id": "m1-g07-fmc07",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "Two years ago, there ___ a big tree in front of my house.",
     "options": [
      "were",
      "is",
      "was",
      "did"
     ],
     "answer": 2,
     "explanation": "Two years ago(2년 전)라서 과거, a big tree는 하나라서 was예요.",
     "trap": "Two years를 보고 were 고르기"
    },
    {
     "id": "m1-g07-fmc08",
     "type": "mc",
     "instruction": "괄호 안 동사의 과거형이 불규칙인 것을 고르세요.",
     "text": "",
     "options": [
      "I ___ my grandma last Sunday. (visit)",
      "She ___ to me last night. (talk)",
      "They ___ soccer after school yesterday. (play)",
      "My brother ___ a new bag yesterday. (buy)"
     ],
     "answer": 3,
     "explanation": "buy의 과거형은 불규칙 bought예요. 나머지는 -ed를 붙여요.",
     "trap": "buyed처럼 -ed 붙이기"
    },
    {
     "id": "m1-g07-fmc09",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "A: Were you and Jisu at the library yesterday?\nB: No, ___. We were at the park.",
     "options": [
      "we weren't",
      "I wasn't",
      "we didn't",
      "you weren't"
     ],
     "answer": 0,
     "explanation": "you and Jisu는 we로 받고, Were로 물으면 weren't로 대답해요.",
     "trap": "I로 대답하기, didn't로 대답하기"
    },
    {
     "id": "m1-g07-fmc10",
     "type": "mc",
     "instruction": "다음 중 어법상 올바른 문장을 고르세요.",
     "text": "",
     "options": [
      "Where did your brother bought those shoes?",
      "Where did your brother buy those shoes?",
      "Where your brother bought those shoes?",
      "Where was your brother buy those shoes?"
     ],
     "answer": 1,
     "explanation": "의문사 + did + 주어 + 동사원형(buy) 순서예요.",
     "trap": "did 뒤에 과거형 bought 쓰기, be동사로 묻기"
    },
    {
     "id": "m1-g07-fmc11",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "Mina ___ her phone on the desk an hour ago. Now it isn't there.",
     "options": [
      "puts",
      "putted",
      "put",
      "is putting"
     ],
     "answer": 2,
     "explanation": "an hour ago(한 시간 전)라서 과거, put의 과거형은 put이에요.",
     "trap": "putted처럼 -ed 붙이기"
    },
    {
     "id": "m1-g07-fmc12",
     "type": "mc",
     "instruction": "다음 중 어법상 틀린 문장을 고르세요.",
     "text": "",
     "options": [
      "My friends were at the beach last week.",
      "It was cold yesterday.",
      "Was your brother sick last night?",
      "The children was very happy at the party."
     ],
     "answer": 3,
     "explanation": "The children은 복수라서 were예요.",
     "trap": "-s가 없는 children을 단수로 보고 was 쓰기"
    },
    {
     "id": "m1-g07-fsa01",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "We ___ a letter to our teacher last month. (write)",
     "answers": [
      "wrote"
     ],
     "explanation": "write의 과거형은 불규칙 wrote예요.",
     "trap": "writed 쓰기"
    },
    {
     "id": "m1-g07-fsa02",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "He ___ breakfast this morning. He was very hungry. (not, eat)",
     "answers": [
      "didn't eat",
      "did not eat"
     ],
     "explanation": "과거 부정은 didn't + 동사원형 eat이에요.",
     "trap": "didn't ate 쓰기"
    },
    {
     "id": "m1-g07-fsa03",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "A: ___ your parents at the concert last night?\nB: Yes, they were. (be동사)",
     "answers": [
      "Were"
     ],
     "explanation": "last night라서 과거, your parents는 복수라서 Were예요.",
     "trap": "Did나 Was 쓰기"
    },
    {
     "id": "m1-g07-fsa04",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "The bus ___ suddenly, and everyone fell down. (stop)",
     "answers": [
      "stopped"
     ],
     "explanation": "단모음 + 단자음으로 끝나는 stop은 p를 겹쳐 stopped예요.",
     "trap": "stoped 쓰기"
    },
    {
     "id": "m1-g07-fwr01",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "나는 어제 학교에서 내 친구를 만났다.",
     "hint": "meet, my friend, at school, yesterday",
     "modelAnswers": [
      "I met my friend at school yesterday.",
      "Yesterday I met my friend at school.",
      "Yesterday, I met my friend at school."
     ],
     "explanation": "meet의 과거형은 불규칙 met이에요.",
     "trap": "meeted 쓰기"
    },
    {
     "id": "m1-g07-fwr02",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "그 수프는 뜨겁지 않았다.",
     "hint": "the soup, hot",
     "modelAnswers": [
      "The soup wasn't hot.",
      "The soup was not hot."
     ],
     "explanation": "hot(형용사) 문장이라 be동사 과거 부정 wasn't예요.",
     "trap": "didn't hot 쓰기"
    },
    {
     "id": "m1-g07-fwr03",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "너는 지난 주말에 무엇을 했니?",
     "hint": "what, do, last weekend",
     "modelAnswers": [
      "What did you do last weekend?"
     ],
     "explanation": "의문사 + did + 주어 + 동사원형 순서예요.",
     "trap": "What did you did 쓰기"
    },
    {
     "id": "m1-g07-fwr04",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "그녀는 어제 숙제를 끝내고 일찍 잤다.",
     "hint": "finish her homework, go to bed early, yesterday",
     "modelAnswers": [
      "She finished her homework and went to bed early yesterday.",
      "Yesterday she finished her homework and went to bed early.",
      "Yesterday, she finished her homework and went to bed early."
     ],
     "explanation": "두 동사 모두 과거형으로, go는 불규칙 went예요.",
     "trap": "뒤 동사를 goed나 현재형으로 쓰기"
    }
   ]
  },
  "m1-g08": {
   "unitId": "m1-g08",
   "level": "final",
   "grade": "중1",
   "title": "미래 표현 · 종합",
   "questions": [
    {
     "id": "m1-g08-fmc01",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "My brother and I ___ going to visit our uncle next Sunday.",
     "options": [
      "are",
      "is",
      "am",
      "will"
     ],
     "answer": 0,
     "explanation": "My brother and I는 복수라서 are going to예요.",
     "trap": "바로 앞 I에 맞춰 am 고르기"
    },
    {
     "id": "m1-g08-fmc02",
     "type": "mc",
     "instruction": "다음 중 어법상 틀린 문장을 고르세요.",
     "text": "",
     "options": [
      "It will be windy this evening.",
      "My sister will is a nurse someday.",
      "We won't be late again.",
      "Will you open the door for me?"
     ],
     "answer": 1,
     "explanation": "will 뒤에는 동사원형이 와서 will be예요.",
     "trap": "will 뒤에 is 쓰기"
    },
    {
     "id": "m1-g08-fmc03",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "A: Is your sister going to take the bus?\nB: No, ___. She is going to walk.",
     "options": [
      "she won't",
      "she doesn't",
      "she isn't",
      "she not"
     ],
     "answer": 2,
     "explanation": "be going to로 물으면 be동사로 대답해서 she isn't예요.",
     "trap": "will로 묻지 않았는데 won't로 대답하기"
    },
    {
     "id": "m1-g08-fmc04",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "Watch out! That box is shaking. It ___ fall.",
     "options": [
      "going to",
      "is go to",
      "will going to",
      "is going to"
     ],
     "answer": 3,
     "explanation": "눈앞의 근거(흔들리는 상자)를 보고 할 말은 be going to + 동사원형이에요.",
     "trap": "be동사를 빼거나 will과 함께 쓰기"
    },
    {
     "id": "m1-g08-fmc05",
     "type": "mc",
     "instruction": "다음 중 어법상 올바른 문장을 고르세요.",
     "text": "",
     "options": [
      "She will clean her room this Sunday.",
      "She will cleaned her room this Sunday.",
      "She will cleaning her room this Sunday.",
      "She wills clean her room this Sunday."
     ],
     "answer": 0,
     "explanation": "will 뒤에는 동사원형 clean이에요. will에는 -s를 붙이지 않아요.",
     "trap": "will 뒤에 과거형이나 -ing 쓰기"
    },
    {
     "id": "m1-g08-fmc06",
     "type": "mc",
     "instruction": "빈칸에 들어갈 말이 나머지 셋과 다른 것을 고르세요.",
     "text": "",
     "options": [
      "There ___ going to be a test tomorrow.",
      "My parents ___ going to buy a new car.",
      "My friend ___ going to move to Busan.",
      "It ___ going to snow tonight."
     ],
     "answer": 1,
     "explanation": "My parents는 복수라서 are, 나머지는 is예요.",
     "trap": "모두 is라고 생각하기"
    },
    {
     "id": "m1-g08-fmc07",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "We ___ to the zoo last week, and we will go to the museum next week.",
     "options": [
      "will go",
      "go",
      "went",
      "are going"
     ],
     "answer": 2,
     "explanation": "last week(지난주)는 과거라서 went예요.",
     "trap": "뒤의 will go에 맞춰 미래 고르기"
    },
    {
     "id": "m1-g08-fmc08",
     "type": "mc",
     "instruction": "다음 중 어법상 올바른 문장을 고르세요.",
     "text": "",
     "options": [
      "He won't is late tomorrow.",
      "He doesn't will be late tomorrow.",
      "He will not late tomorrow.",
      "He won't be late tomorrow."
     ],
     "answer": 3,
     "explanation": "will 부정은 won't(will not) + 동사원형 be예요.",
     "trap": "be를 빼기, doesn't와 will 같이 쓰기"
    },
    {
     "id": "m1-g08-fmc09",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "A: Will you and Tom go to the library after school?\nB: No, ___. We will go home.",
     "options": [
      "we won't",
      "I won't",
      "we don't",
      "we aren't"
     ],
     "answer": 0,
     "explanation": "you and Tom은 we로 받고, will로 물으면 won't로 대답해요.",
     "trap": "I로 대답하기, don't·aren't로 대답하기"
    },
    {
     "id": "m1-g08-fmc10",
     "type": "mc",
     "instruction": "다음 중 어법상 올바른 문장을 고르세요.",
     "text": "",
     "options": [
      "Do you going to play soccer after school?",
      "Are you going to play soccer after school?",
      "Are you go to play soccer after school?",
      "Will you going to play soccer after school?"
     ],
     "answer": 1,
     "explanation": "be going to 의문문은 be동사를 주어 앞에 써요.",
     "trap": "Do로 묻기, will과 be going to 섞기"
    },
    {
     "id": "m1-g08-fmc11",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "My sister ___ fifteen years old next year.",
     "options": [
      "will",
      "is going",
      "will be",
      "will is"
     ],
     "answer": 2,
     "explanation": "미래의 나이는 will be예요.",
     "trap": "be 빼기, will 뒤에 is 쓰기"
    },
    {
     "id": "m1-g08-fmc12",
     "type": "mc",
     "instruction": "빈칸에 will + 동사원형을 쓸 수 없는 문장을 고르세요.",
     "text": "",
     "options": [
      "Next month, we ___ a party.",
      "Yesterday, he ___ his bike.",
      "This weekend, they ___ a movie.",
      "Tomorrow, I ___ my room."
     ],
     "answer": 1,
     "explanation": "Yesterday(어제)는 과거라서 will을 쓸 수 없어요. 나머지는 미래라서 will이 들어가요.",
     "trap": "문장 끝만 보고 시간 표현 놓치기"
    },
    {
     "id": "m1-g08-fsa01",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "I'm sure you ___ happy with the gift. (be, will을 써서)",
     "answers": [
      "will be"
     ],
     "explanation": "will 뒤에는 동사원형 be를 써요.",
     "trap": "will are 쓰기"
    },
    {
     "id": "m1-g08-fsa02",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "Mina ___ the piano tonight. She has a lot of homework. (not, practice, will을 써서)",
     "answers": [
      "won't practice",
      "will not practice"
     ],
     "explanation": "will 부정은 won't(will not) + 동사원형이에요.",
     "trap": "doesn't will, won't practices 쓰기"
    },
    {
     "id": "m1-g08-fsa03",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "A: Are your friends going to come to the party?\nB: Yes, they ___.",
     "answers": [
      "are"
     ],
     "explanation": "be going to로 물으면 be동사로 대답해요. your friends는 they라서 are예요.",
     "trap": "will이나 do로 대답하기"
    },
    {
     "id": "m1-g08-fsa04",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "My grandma ___ us next weekend. (visit, be going to를 써서)",
     "answers": [
      "is going to visit"
     ],
     "explanation": "My grandma는 단수라서 is going to + 동사원형 visit이에요.",
     "trap": "are going to, going to visits 쓰기"
    },
    {
     "id": "m1-g08-fwr01",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "우리는 내일 박물관에 갈 것이다.",
     "hint": "will, go to the museum, tomorrow",
     "modelAnswers": [
      "We will go to the museum tomorrow.",
      "We'll go to the museum tomorrow.",
      "Tomorrow we will go to the museum.",
      "Tomorrow, we will go to the museum."
     ],
     "explanation": "will + 동사원형 go예요.",
     "trap": "will goes, will going 쓰기"
    },
    {
     "id": "m1-g08-fwr02",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "그는 내일 학교에 걸어가지 않을 것이다.",
     "hint": "be going to, walk to school, tomorrow",
     "modelAnswers": [
      "He is not going to walk to school tomorrow.",
      "He isn't going to walk to school tomorrow.",
      "He's not going to walk to school tomorrow."
     ],
     "explanation": "be going to 부정은 be동사 뒤에 not이에요.",
     "trap": "doesn't going to 쓰기"
    },
    {
     "id": "m1-g08-fwr03",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "너는 이번 주말에 할머니를 찾아뵐 거니?",
     "hint": "will, visit, your grandmother, this weekend",
     "modelAnswers": [
      "Will you visit your grandmother this weekend?",
      "Will you visit your grandma this weekend?"
     ],
     "explanation": "will 의문문은 Will + 주어 + 동사원형 순서예요.",
     "trap": "Do you will, Will you visiting 쓰기"
    },
    {
     "id": "m1-g08-fwr04",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "내일 수학 시험이 있을 것이다.",
     "hint": "There, will, a math test, tomorrow",
     "modelAnswers": [
      "There will be a math test tomorrow.",
      "Tomorrow there will be a math test.",
      "Tomorrow, there will be a math test."
     ],
     "explanation": "There will be + 명사예요.",
     "trap": "There will is, There is will 쓰기"
    }
   ]
  },
  "m1-g09": {
   "unitId": "m1-g09",
   "level": "final",
   "grade": "중1",
   "title": "조동사 · 종합",
   "questions": [
    {
     "id": "m1-g09-fmc01",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "My little sister ___ ride a bike last year, but now she can.",
     "options": [
      "couldn't",
      "can't",
      "doesn't can",
      "isn't able"
     ],
     "answer": 0,
     "explanation": "last year(작년)라서 과거, can의 과거 부정은 couldn't예요.",
     "trap": "현재형 can't 고르기"
    },
    {
     "id": "m1-g09-fmc02",
     "type": "mc",
     "instruction": "다음 중 어법상 틀린 문장을 고르세요.",
     "text": "",
     "options": [
      "We must wear a helmet.",
      "He can swims very fast.",
      "You should drink more water.",
      "She may be at home now."
     ],
     "answer": 1,
     "explanation": "조동사 can 뒤에는 동사원형 swim이 와요.",
     "trap": "3인칭 단수라서 swims로 쓰기"
    },
    {
     "id": "m1-g09-fmc03",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "It's Saturday tomorrow. There is no school. You ___ get up early.",
     "options": [
      "must not",
      "have to",
      "don't have to",
      "can't"
     ],
     "answer": 2,
     "explanation": "토요일이라 일찍 일어날 '필요가 없다'는 don't have to예요.",
     "trap": "must not(~하면 안 된다)과 헷갈리기"
    },
    {
     "id": "m1-g09-fmc04",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "This is a library. You ___ talk loudly here.",
     "options": [
      "don't have to",
      "must",
      "have to",
      "must not"
     ],
     "answer": 3,
     "explanation": "도서관에서는 큰 소리로 말하면 '안 된다'라서 must not이에요.",
     "trap": "don't have to(~할 필요 없다)와 헷갈리기"
    },
    {
     "id": "m1-g09-fmc05",
     "type": "mc",
     "instruction": "다음 중 어법상 올바른 문장을 고르세요.",
     "text": "",
     "options": [
      "My brother has to clean his room.",
      "My brother have to clean his room.",
      "My brother has to cleans his room.",
      "My brother must to clean his room."
     ],
     "answer": 0,
     "explanation": "My brother는 3인칭 단수라 has to, 뒤에는 동사원형이에요.",
     "trap": "have to 쓰기, must 뒤에 to 쓰기"
    },
    {
     "id": "m1-g09-fmc06",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "A: Can your parents speak Chinese?\nB: No, ___.",
     "options": [
      "they don't",
      "they can't",
      "he can't",
      "they aren't"
     ],
     "answer": 1,
     "explanation": "your parents는 they로 받고, Can으로 물으면 can't로 대답해요.",
     "trap": "don't로 대답하기"
    },
    {
     "id": "m1-g09-fmc07",
     "type": "mc",
     "instruction": "다음 중 어법상 올바른 문장을 고르세요.",
     "text": "",
     "options": [
      "Will you can finish the work by Friday?",
      "Do you can finish the work by Friday?",
      "Will you be able to finish the work by Friday?",
      "Will you able to finish the work by Friday?"
     ],
     "answer": 2,
     "explanation": "will과 can은 같이 쓸 수 없어서 will be able to를 써요.",
     "trap": "will can 쓰기, be 빼기"
    },
    {
     "id": "m1-g09-fmc08",
     "type": "mc",
     "instruction": "빈칸에 must not을 넣어야 알맞은 문장을 고르세요.",
     "text": "",
     "options": [
      "We ___ keep our classroom clean.",
      "Students ___ run in the hallway.",
      "I ___ finish my homework today.",
      "Drivers ___ stop at a red light."
     ],
     "answer": 1,
     "explanation": "복도에서는 뛰면 안 되니 must not이에요. 나머지는 must(해야 한다)가 어울려요.",
     "trap": "문장 뜻을 보지 않고 모두 must 넣기"
    },
    {
     "id": "m1-g09-fmc09",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "A: May I use your phone?\nB: ___ Here you are.",
     "options": [
      "Of course.",
      "No, you may not.",
      "Yes, I may.",
      "No, I can't."
     ],
     "answer": 0,
     "explanation": "'여기 있어'라고 건네니 허락하는 대답이에요. 허락은 Yes, you may.나 Of course.예요.",
     "trap": "Yes, I may로 주어를 I로 대답하기"
    },
    {
     "id": "m1-g09-fmc10",
     "type": "mc",
     "instruction": "다음 중 어법상 올바른 문장을 고르세요.",
     "text": "",
     "options": [
      "Does he has to clean the classroom today?",
      "Does he have to clean the classroom today?",
      "Has he to clean the classroom today?",
      "Do he have to clean the classroom today?"
     ],
     "answer": 1,
     "explanation": "have to 의문문은 Does + 주어 + have to + 동사원형이에요.",
     "trap": "Does 뒤에 has 쓰기"
    },
    {
     "id": "m1-g09-fmc11",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "He has a fever. He ___ go to see a doctor.",
     "options": [
      "doesn't have to",
      "may not",
      "should",
      "can't"
     ],
     "answer": 2,
     "explanation": "열이 나니 병원에 가는 것이 '좋겠다'는 충고라서 should예요.",
     "trap": "may not, can't 고르기"
    },
    {
     "id": "m1-g09-fmc12",
     "type": "mc",
     "instruction": "다음 중 어법상 올바른 문장을 고르세요.",
     "text": "",
     "options": [
      "I must waited for an hour yesterday.",
      "I have to waited for an hour yesterday.",
      "I musted wait for an hour yesterday.",
      "I had to wait for an hour yesterday."
     ],
     "answer": 3,
     "explanation": "must는 과거형이 없어서 과거의 의무는 had to예요.",
     "trap": "must에 -ed를 붙이거나 뒤 동사를 과거형으로 쓰기"
    },
    {
     "id": "m1-g09-fsa01",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "Mina ___ speak English and Chinese. (can과 같은 뜻, be able to를 주어에 맞게)",
     "answers": [
      "is able to"
     ],
     "explanation": "Mina는 3인칭 단수라 is able to예요.",
     "trap": "are able to, able to 쓰기"
    },
    {
     "id": "m1-g09-fsa02",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "We ___ go to school yesterday. It was a holiday. (have to의 과거 부정)",
     "answers": [
      "didn't have to",
      "did not have to"
     ],
     "explanation": "과거의 '~할 필요가 없었다'는 didn't have to예요.",
     "trap": "don't have to, didn't had to 쓰기"
    },
    {
     "id": "m1-g09-fsa03",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "You ___ stay up late on school nights. You will be tired. (충고, should의 부정)",
     "answers": [
      "shouldn't",
      "should not"
     ],
     "explanation": "'~하지 않는 게 좋겠다'는 충고는 should not(shouldn't)이에요.",
     "trap": "don't should, must not 쓰기"
    },
    {
     "id": "m1-g09-fsa04",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "Take a jacket. It ___ be cold tonight. (~일지도 모른다)",
     "answers": [
      "may",
      "might"
     ],
     "explanation": "'~일지도 모른다'는 추측의 may예요.",
     "trap": "must나 will 쓰기"
    },
    {
     "id": "m1-g09-fwr01",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "너는 지금 집에 갈 필요가 없다.",
     "hint": "have to, go home, now",
     "modelAnswers": [
      "You don't have to go home now.",
      "You do not have to go home now."
     ],
     "explanation": "'~할 필요가 없다'는 don't have to예요.",
     "trap": "must not 쓰기"
    },
    {
     "id": "m1-g09-fwr02",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "그는 한국어를 읽을 수 있니?",
     "hint": "can, read Korean",
     "modelAnswers": [
      "Can he read Korean?"
     ],
     "explanation": "can 의문문은 Can + 주어 + 동사원형이에요.",
     "trap": "Does he can, Can he reads 쓰기"
    },
    {
     "id": "m1-g09-fwr03",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "우리는 수업 중에 휴대 전화를 사용하면 안 된다.",
     "hint": "must not, use, our phones, in class",
     "modelAnswers": [
      "We must not use our phones in class.",
      "We mustn't use our phones in class.",
      "We must not use our cell phones in class.",
      "We must not use our phones during class.",
      "We mustn't use our phones during class."
     ],
     "explanation": "'~하면 안 된다'는 must not + 동사원형이에요.",
     "trap": "don't have to 쓰기"
    },
    {
     "id": "m1-g09-fwr04",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "내 남동생은 매일 개를 산책시켜야 한다.",
     "hint": "have to, walk the dog, every day",
     "modelAnswers": [
      "My brother has to walk the dog every day.",
      "My little brother has to walk the dog every day.",
      "My younger brother has to walk the dog every day.",
      "My brother has to walk our dog every day."
     ],
     "explanation": "My brother는 3인칭 단수라 has to + 동사원형이에요.",
     "trap": "have to, has to walks 쓰기"
    }
   ]
  },
  "m1-g10": {
   "unitId": "m1-g10",
   "level": "final",
   "grade": "중1",
   "title": "의문사 의문문 · 종합",
   "questions": [
    {
     "id": "m1-g10-fmc01",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "A: Who ___ the window yesterday?\nB: Tom did.",
     "options": [
      "broke",
      "breaking",
      "breaks",
      "did broke"
     ],
     "answer": 0,
     "explanation": "Who가 주어인 질문은 did 없이 동사 과거형 broke를 바로 써요.",
     "trap": "Who 뒤에도 did를 넣기"
    },
    {
     "id": "m1-g10-fmc02",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "A: How ___ do you visit your grandparents?\nB: Once a month.",
     "options": [
      "many",
      "often",
      "much",
      "long"
     ],
     "answer": 1,
     "explanation": "Once a month(한 달에 한 번)는 횟수라서 How often이에요.",
     "trap": "횟수라서 How many 고르기"
    },
    {
     "id": "m1-g10-fmc03",
     "type": "mc",
     "instruction": "다음 중 어법상 올바른 문장을 고르세요.",
     "text": "",
     "options": [
      "How many water do you drink every day?",
      "How much waters do you drink every day?",
      "How much water do you drink every day?",
      "How much water does you drink every day?"
     ],
     "answer": 2,
     "explanation": "water는 셀 수 없어서 How much, 주어 you라서 do예요.",
     "trap": "How many water 쓰기"
    },
    {
     "id": "m1-g10-fmc04",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "A: ___ is the girl in the red hat?\nB: She is my cousin.",
     "options": [
      "Whose",
      "Where",
      "How",
      "Who"
     ],
     "answer": 3,
     "explanation": "'누구'인지 사람을 물으니 Who예요. Whose는 '누구의'예요.",
     "trap": "Who와 Whose 헷갈리기, in the red hat을 보고 Where 고르기"
    },
    {
     "id": "m1-g10-fmc05",
     "type": "mc",
     "instruction": "다음 중 어법상 틀린 문장을 고르세요.",
     "text": "",
     "options": [
      "Where does your aunt live?",
      "What time do you usually get up?",
      "Why is she crying now?",
      "How many brother do you have?"
     ],
     "answer": 3,
     "explanation": "How many 뒤에는 복수 명사가 와서 brothers예요.",
     "trap": "How many 뒤에 단수 쓰기"
    },
    {
     "id": "m1-g10-fmc06",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "A: ___ will the concert start?\nB: At seven o'clock.",
     "options": [
      "How long",
      "What time",
      "Where",
      "How often"
     ],
     "answer": 1,
     "explanation": "At seven o'clock(7시에)은 시각이라 What time이에요.",
     "trap": "How long(얼마나 오래) 고르기"
    },
    {
     "id": "m1-g10-fmc07",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "A: Why are you so happy today?\nB: ___",
     "options": [
      "At three o'clock.",
      "With my friends.",
      "Because I got a perfect score.",
      "Yes, I am."
     ],
     "answer": 2,
     "explanation": "Why(왜)로 물으면 Because로 이유를 말해요.",
     "trap": "의문사 질문에 Yes로 답하기"
    },
    {
     "id": "m1-g10-fmc08",
     "type": "mc",
     "instruction": "다음 중 어법상 올바른 문장을 고르세요.",
     "text": "",
     "options": [
      "What did your sister made for dinner?",
      "What your sister made for dinner?",
      "What does your sister made for dinner?",
      "What did your sister make for dinner?"
     ],
     "answer": 3,
     "explanation": "의문사 + did + 주어 + 동사원형(make) 순서예요.",
     "trap": "did 뒤에 made 쓰기"
    },
    {
     "id": "m1-g10-fmc09",
     "type": "mc",
     "instruction": "빈칸에 How를 쓸 수 없는 것을 고르세요.",
     "text": "",
     "options": [
      "___ old is your dog?",
      "___ do you go to school? - By bike.",
      "___ tall is your father?",
      "___ is your favorite singer, Mina or Jisu?"
     ],
     "answer": 3,
     "explanation": "마지막은 사람(가수)을 물어서 Who가 들어가요. 나머지는 How예요.",
     "trap": "favorite를 보고 How 넣기"
    },
    {
     "id": "m1-g10-fmc10",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "A: Which do you like better, cats or dogs?\nB: ___",
     "options": [
      "Yes, I do.",
      "I like dogs better.",
      "I like.",
      "No, I don't."
     ],
     "answer": 1,
     "explanation": "Which(어느 것)로 물으면 둘 중 하나를 골라 대답해요.",
     "trap": "Yes/No로 대답하기"
    },
    {
     "id": "m1-g10-fmc11",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "A: How many books ___ on your desk?\nB: Only three.",
     "options": [
      "there are",
      "is there",
      "are there",
      "do there"
     ],
     "answer": 2,
     "explanation": "How many + 복수 명사 + are there 순서예요.",
     "trap": "평서문 순서 there are 쓰기"
    },
    {
     "id": "m1-g10-fmc12",
     "type": "mc",
     "instruction": "다음 중 어법상 올바른 문장을 고르세요.",
     "text": "",
     "options": [
      "Where did you were last night?",
      "Where you were last night?",
      "Where was you last night?",
      "Where were you last night?"
     ],
     "answer": 3,
     "explanation": "be동사 과거 의문문은 의문사 + were + you예요.",
     "trap": "be동사 문장에 did 넣기"
    },
    {
     "id": "m1-g10-fsa01",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "A: ___ does the bank close?\nB: At four in the afternoon. (의문사)",
     "answers": [
      "When",
      "What time"
     ],
     "explanation": "닫는 때(시각)를 물으니 When(또는 What time)이에요.",
     "trap": "Where로 쓰기"
    },
    {
     "id": "m1-g10-fsa02",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "A: How ___ are these shoes?\nB: They're thirty dollars. (값을 묻는 말)",
     "answers": [
      "much"
     ],
     "explanation": "값을 물을 때는 How much예요.",
     "trap": "How many로 쓰기"
    },
    {
     "id": "m1-g10-fsa03",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "A: Who ___ English to your class?\nB: Ms. Lee teaches us. (teach)",
     "answers": [
      "teaches"
     ],
     "explanation": "Who가 주어인 질문은 3인칭 단수로 봐서 teaches예요.",
     "trap": "does teach, teach 쓰기"
    },
    {
     "id": "m1-g10-fsa04",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "A: What ___ your brother doing now?\nB: He is sleeping. (be동사)",
     "answers": [
      "is"
     ],
     "explanation": "현재진행형 질문이라 What + is + 주어 + -ing예요.",
     "trap": "does 쓰기"
    },
    {
     "id": "m1-g10-fwr01",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "너의 형은 보통 몇 시에 일어나니?",
     "hint": "what time, your brother, usually, get up",
     "modelAnswers": [
      "What time does your brother usually get up?",
      "When does your brother usually get up?"
     ],
     "explanation": "의문사 + does + 주어 + 동사원형 순서예요.",
     "trap": "What time your brother gets up, What time does your brother gets up 쓰기"
    },
    {
     "id": "m1-g10-fwr02",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "너는 왜 어젯밤에 내 전화를 받지 않았니?",
     "hint": "why, answer my call, last night",
     "modelAnswers": [
      "Why didn't you answer my call last night?",
      "Why did you not answer my call last night?",
      "Why didn't you answer my phone call last night?"
     ],
     "explanation": "Why + didn't + 주어 + 동사원형 순서예요.",
     "trap": "Why you didn't answer 쓰기"
    },
    {
     "id": "m1-g10-fwr03",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "너희 반에는 남학생이 몇 명 있니?",
     "hint": "how many, boys, in your class",
     "modelAnswers": [
      "How many boys are there in your class?",
      "How many boys are in your class?"
     ],
     "explanation": "How many + 복수 명사 + are there ~?예요.",
     "trap": "How many boy, there are 순서 쓰기"
    },
    {
     "id": "m1-g10-fwr04",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "누가 너에게 이 꽃들을 주었니?",
     "hint": "who, give, these flowers",
     "modelAnswers": [
      "Who gave you these flowers?",
      "Who gave these flowers to you?"
     ],
     "explanation": "Who가 주어라서 did 없이 과거형 gave를 써요.",
     "trap": "Who did give, Who did you give 쓰기"
    }
   ]
  },
  "m2-g01": {
   "unitId": "m2-g01",
   "level": "final",
   "grade": "중2",
   "title": "to부정사 · 종합",
   "questions": [
    {
     "id": "m2-g01-fmc01",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "My little sister wants ___ a singer when she grows up.",
     "options": [
      "becoming",
      "to become",
      "become",
      "to becomes"
     ],
     "answer": 1,
     "explanation": "want 뒤에는 to부정사가 와요. 주어가 3인칭이어도 to 뒤에는 늘 동사원형 become이에요.",
     "trap": "주어 my sister에 맞춰 to becomes 쓰기"
    },
    {
     "id": "m2-g01-fmc02",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "It ___ really hard to find a seat on the bus yesterday.",
     "options": [
      "is",
      "were",
      "was",
      "does"
     ],
     "answer": 2,
     "explanation": "가주어 It은 단수라서 was예요. yesterday가 있으니 과거형이에요.",
     "trap": "seat·bus를 보고 were, yesterday를 놓치고 is 고르기"
    },
    {
     "id": "m2-g01-fmc03",
     "type": "mc",
     "instruction": "다음 중 어법상 틀린 문장을 고르세요.",
     "text": "",
     "options": [
      "She learned to ride a horse last summer.",
      "There is no time to waste.",
      "Was she sad to leave her hometown?",
      "They planned visiting the museum on Sunday."
     ],
     "answer": 3,
     "explanation": "plan 뒤에는 to부정사가 와서 planned to visit예요.",
     "trap": "plan 뒤에 동명사 쓰기"
    },
    {
     "id": "m2-g01-fmc04",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "A: Why did you go to the post office?\nB: ___ a package to my uncle.",
     "options": [
      "To send",
      "Send",
      "Sending",
      "For send"
     ],
     "answer": 0,
     "explanation": "Why에 '~하려고'로 대답할 때는 To send처럼 to부정사로 시작해요.",
     "trap": "명령문 Send나 For + 동사원형으로 대답하기"
    },
    {
     "id": "m2-g01-fmc05",
     "type": "mc",
     "instruction": "to부정사가 '~해서'(감정의 원인)의 뜻으로 쓰인 것을 고르세요.",
     "text": "",
     "options": [
      "Mom turned on the TV to watch the news.",
      "Dad was pleased to see my report card.",
      "I have some letters to write tonight.",
      "His wish is to live in the country."
     ],
     "answer": 1,
     "explanation": "pleased(기쁜) 뒤의 to see는 '봐서'라는 감정의 원인이에요.",
     "trap": "모든 to부정사를 '~하기 위해'로 해석하기"
    },
    {
     "id": "m2-g01-fmc06",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "I wasn't sure ___ to the party, so I wore my school uniform.",
     "options": [
      "how to wear",
      "where to wear",
      "what wearing",
      "what to wear"
     ],
     "answer": 3,
     "explanation": "'무엇을 입을지'는 what to wear예요. wear 뒤에 입을 것이 없으니 what이 필요해요.",
     "trap": "how to와 what to 헷갈리기"
    },
    {
     "id": "m2-g01-fmc07",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "A: ___ your sister want to join the drama club?\nB: Yes, she does.",
     "options": [
      "Is",
      "Does",
      "Do",
      "Has"
     ],
     "answer": 1,
     "explanation": "주어가 3인칭 단수(your sister)이고 일반동사 want가 있으니 Does예요.",
     "trap": "to부정사가 있어서 be동사 Is로 묻기"
    },
    {
     "id": "m2-g01-fmc08",
     "type": "mc",
     "instruction": "다음 중 어법상 올바른 문장을 고르세요.",
     "text": "",
     "options": [
      "He promised not tell anyone my secret.",
      "He promised to don't tell anyone my secret.",
      "He promised not to tell anyone my secret.",
      "He promises not to tell anyone my secret yesterday."
     ],
     "answer": 2,
     "explanation": "to부정사의 부정은 not to + 동사원형이에요. yesterday가 있으면 promised예요.",
     "trap": "not을 to 뒤에 쓰거나 don't 쓰기, 시간 표현 놓치기"
    },
    {
     "id": "m2-g01-fmc09",
     "type": "mc",
     "instruction": "다음 문장과 뜻이 같은 것을 고르세요.\nTo answer all the questions in ten minutes was impossible.",
     "text": "",
     "options": [
      "It is impossible to answer all the questions in ten minutes.",
      "It was impossible to answering all the questions in ten minutes.",
      "It were impossible to answer all the questions in ten minutes.",
      "It was impossible to answer all the questions in ten minutes."
     ],
     "answer": 3,
     "explanation": "가주어 It + was를 쓰고 진짜 주어 to answer는 뒤로 가요. 원래 문장이 과거라 is는 틀려요.",
     "trap": "시제를 바꾸거나 questions에 맞춰 were 쓰기"
    },
    {
     "id": "m2-g01-fmc10",
     "type": "mc",
     "instruction": "빈칸에 들어갈 말이 나머지 셋과 다른 것을 고르세요.",
     "text": "",
     "options": [
      "Jisu visited the library ___ return some books.",
      "She called me ___ ask about the homework.",
      "He went out ___ a walk with his dog.",
      "They came to Korea ___ learn taekwondo."
     ],
     "answer": 2,
     "explanation": "'~하러'라도 뒤에 명사(a walk)가 오면 for예요. 나머지는 동사원형 앞이라 to예요.",
     "trap": "'~하기 위해'는 늘 to라고 생각하기"
    },
    {
     "id": "m2-g01-fmc11",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "We ___ to leave now, or we'll miss the train.",
     "options": [
      "have",
      "must",
      "should",
      "can"
     ],
     "answer": 0,
     "explanation": "'~해야 한다'를 to와 함께 쓰는 말은 have to예요. must·should·can 뒤에는 to 없이 동사원형이 와요.",
     "trap": "must to, should to처럼 쓰기"
    },
    {
     "id": "m2-g01-fmc12",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "A: I'm new here. I don't know ___ to the zoo.\nB: Take the number 7.",
     "options": [
      "which bus take",
      "to take which bus",
      "which bus to take",
      "which bus taking"
     ],
     "answer": 2,
     "explanation": "'어느 버스를 탈지'는 which bus to take예요. 의문사 + 명사 + to부정사 순서예요.",
     "trap": "의문사 뒤에 동사원형이나 -ing 쓰기, to를 맨 앞에 두기"
    },
    {
     "id": "m2-g01-fsa01",
     "type": "short",
     "instruction": "괄호 안의 말을 알맞은 모양으로 바꿔 빈칸에 쓰세요.",
     "text": "It is not polite ___ with your mouth full. (talk)",
     "answers": [
      "to talk"
     ],
     "explanation": "가주어 It 뒤의 진짜 주어는 to부정사예요: to talk.",
     "trap": "talking이나 talk 쓰기"
    },
    {
     "id": "m2-g01-fsa02",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "She went to bed early ___ tired the next day. (be, not)",
     "answers": [
      "not to be",
      "in order not to be",
      "so as not to be"
     ],
     "explanation": "'피곤하지 않기 위해'는 not to + 동사원형이에요: not to be.",
     "trap": "to not be, not being 쓰기"
    },
    {
     "id": "m2-g01-fsa03",
     "type": "short",
     "instruction": "괄호 안의 말을 알맞은 모양으로 바꿔 빈칸에 쓰세요.",
     "text": "We were disappointed ___ the game. (lose)",
     "answers": [
      "to lose"
     ],
     "explanation": "감정(disappointed) 뒤의 to부정사는 '~해서'라는 원인이에요. to 뒤에는 동사원형 lose예요.",
     "trap": "were에 맞춰 과거형 lost 쓰기"
    },
    {
     "id": "m2-g01-fsa04",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "Mom gave me a soft pillow ___. (sleep, 알맞은 전치사를 함께)",
     "answers": [
      "to sleep on"
     ],
     "explanation": "베개는 그 위에서 자는 것이라 a pillow to sleep on이에요. 전치사 on을 꼭 함께 써요.",
     "trap": "전치사 on 빠뜨리기"
    },
    {
     "id": "m2-g01-fwr01",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "나는 이번 방학에 매일 책을 읽기로 결심했다.",
     "hint": "decide, read a book, every day, this vacation",
     "modelAnswers": [
      "I decided to read a book every day this vacation.",
      "I decided to read books every day this vacation.",
      "I decided to read a book every day during this vacation."
     ],
     "explanation": "decide 뒤에는 to부정사가 와요. 결심한 것은 지나간 일이라 decided예요.",
     "trap": "decide 뒤에 reading 쓰기, 현재형 decide 쓰기"
    },
    {
     "id": "m2-g01-fwr02",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "이 강에서 수영하는 것은 안전하지 않다.",
     "hint": "It, safe, swim, in this river",
     "modelAnswers": [
      "It is not safe to swim in this river.",
      "It isn't safe to swim in this river.",
      "It's not safe to swim in this river."
     ],
     "explanation": "가주어 It을 앞에 두고 진짜 주어 to swim은 뒤로 보내요.",
     "trap": "It is not safe swim처럼 to 빠뜨리기"
    },
    {
     "id": "m2-g01-fwr03",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "그 선생님은 우리에게 지도를 읽는 방법을 보여 주셨다.",
     "hint": "show, how to, read a map",
     "modelAnswers": [
      "The teacher showed us how to read a map.",
      "Our teacher showed us how to read a map."
     ],
     "explanation": "'~하는 방법'은 how to + 동사원형이에요. 지난 일이라 showed예요.",
     "trap": "how read, how to reading 쓰기"
    },
    {
     "id": "m2-g01-fwr04",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "우리는 오늘 밤 머물 곳을 찾아야 한다.",
     "hint": "have to, find, a place, stay, tonight",
     "modelAnswers": [
      "We have to find a place to stay tonight.",
      "We need to find a place to stay tonight.",
      "We must find a place to stay tonight."
     ],
     "explanation": "'머물 곳'은 a place to stay로 명사 뒤에서 꾸며요. '~해야 한다'는 have to예요.",
     "trap": "a place stay, to stay place 쓰기"
    }
   ]
  },
  "m2-g02": {
   "unitId": "m2-g02",
   "level": "final",
   "grade": "중2",
   "title": "동명사 · 종합",
   "questions": [
    {
     "id": "m2-g02-fmc01",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "My dad quit ___ coffee because he couldn't sleep at night.",
     "options": [
      "to drink",
      "drink",
      "drinking",
      "drunk"
     ],
     "answer": 2,
     "explanation": "quit(그만두다) 뒤에는 동명사가 와서 quit drinking이에요.",
     "trap": "과거 문장이라 drunk, 앞 단원처럼 to drink 쓰기"
    },
    {
     "id": "m2-g02-fmc02",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "Getting up early on cold mornings ___ really hard.",
     "options": [
      "is",
      "are",
      "be",
      "were"
     ],
     "answer": 0,
     "explanation": "주어는 동명사 Getting up(하나의 일)이라서 is예요. mornings에 속지 마세요.",
     "trap": "바로 앞 복수 명사 mornings에 맞춰 are 고르기"
    },
    {
     "id": "m2-g02-fmc03",
     "type": "mc",
     "instruction": "다음 중 어법상 틀린 문장을 고르세요.",
     "text": "",
     "options": [
      "She avoided answering my question.",
      "We are planning to go hiking.",
      "The kids couldn't stop laughing at the clown.",
      "Would you mind to wait for a minute?"
     ],
     "answer": 3,
     "explanation": "mind 뒤에는 동명사가 와서 mind waiting이에요.",
     "trap": "Would you 뒤라서 to부정사 쓰기"
    },
    {
     "id": "m2-g02-fmc04",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "Instead of ___ a taxi, we walked to the station.",
     "options": [
      "take",
      "taking",
      "to take",
      "took"
     ],
     "answer": 1,
     "explanation": "전치사(of) 뒤에는 동명사가 와요: instead of taking.",
     "trap": "walked에 맞춰 took, to부정사 쓰기"
    },
    {
     "id": "m2-g02-fmc05",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "I remember ___ the window last night. Who opened it?",
     "options": [
      "to close",
      "close",
      "closed",
      "closing"
     ],
     "answer": 3,
     "explanation": "어젯밤에 '닫았던 것'(지난 일)을 기억하니 remember closing이에요.",
     "trap": "remember to(앞으로 할 일)와 헷갈리기"
    },
    {
     "id": "m2-g02-fmc06",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "Don't forget ___ the lights when you leave the classroom.",
     "options": [
      "to turn off",
      "turning off",
      "turn off",
      "turned off"
     ],
     "answer": 0,
     "explanation": "앞으로 할 일을 잊지 말라는 뜻이라 forget to turn off예요.",
     "trap": "forget 뒤에는 늘 동명사라고 생각하기"
    },
    {
     "id": "m2-g02-fmc07",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "Mina and I ___ at the mall yesterday.",
     "options": [
      "went to shopping",
      "went shopping",
      "go shopping",
      "went shop"
     ],
     "answer": 1,
     "explanation": "'쇼핑하러 가다'는 go shopping이에요. yesterday라서 went shopping이에요.",
     "trap": "go 뒤에 to 넣기, 과거형 빼먹기"
    },
    {
     "id": "m2-g02-fmc08",
     "type": "mc",
     "instruction": "-ing의 쓰임이 나머지 셋과 다른 것을 고르세요.",
     "text": "",
     "options": [
      "Her hobby is baking bread.",
      "Baking bread takes a long time.",
      "Dad is baking bread for us right now.",
      "She is good at baking bread."
     ],
     "answer": 2,
     "explanation": "Dad is baking은 '굽고 있다'(현재진행형)예요. 나머지는 '굽는 것'(동명사)이에요.",
     "trap": "Her hobby is baking도 진행형으로 보기"
    },
    {
     "id": "m2-g02-fmc09",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "___ enough sleep can make you tired.",
     "options": [
      "Getting not",
      "Don't getting",
      "Not getting",
      "Not get"
     ],
     "answer": 2,
     "explanation": "동명사의 부정은 앞에 not을 붙여 not getting이에요.",
     "trap": "not을 -ing 뒤에 두거나 don't 쓰기"
    },
    {
     "id": "m2-g02-fmc10",
     "type": "mc",
     "instruction": "다음 문장과 뜻이 같은 것을 고르세요.\nIt is fun to ride a roller coaster.",
     "text": "",
     "options": [
      "Ride a roller coaster is fun.",
      "Riding a roller coaster are fun.",
      "To riding a roller coaster is fun.",
      "Riding a roller coaster is fun."
     ],
     "answer": 3,
     "explanation": "to부정사 주어는 동명사 주어 Riding으로 바꿀 수 있어요. 주어가 하나의 일이라 is예요.",
     "trap": "동명사 주어에 are, to + -ing 쓰기"
    },
    {
     "id": "m2-g02-fmc11",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "A: What are you going to do after the exam?\nB: I'm thinking of ___ my grandparents.",
     "options": [
      "visiting",
      "visit",
      "to visit",
      "visited"
     ],
     "answer": 0,
     "explanation": "think of의 of는 전치사라서 뒤에 동명사 visiting이 와요.",
     "trap": "be going to를 보고 to visit 쓰기"
    },
    {
     "id": "m2-g02-fmc12",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "My little brother ___ asking me the same question.",
     "options": [
      "keep",
      "is keep",
      "keeping",
      "keeps"
     ],
     "answer": 3,
     "explanation": "주어가 3인칭 단수라 keeps예요. keep 뒤에는 동명사 asking이 와요.",
     "trap": "asking에 정신이 팔려 keep의 -s 빼먹기"
    },
    {
     "id": "m2-g02-fsa01",
     "type": "short",
     "instruction": "괄호 안의 말을 알맞은 모양으로 바꿔 빈칸에 쓰세요.",
     "text": "He is proud of ___ first prize in the contest. (win)",
     "answers": [
      "winning"
     ],
     "explanation": "전치사 of 뒤에는 동명사가 와요: winning.",
     "trap": "won이나 to win 쓰기"
    },
    {
     "id": "m2-g02-fsa02",
     "type": "short",
     "instruction": "괄호 안의 말을 알맞은 모양으로 바꿔 빈칸에 쓰세요.",
     "text": "You should avoid ___ too much time on your phone. (spend)",
     "answers": [
      "spending"
     ],
     "explanation": "avoid 뒤에는 동명사가 와요. should 뒤 동사원형은 avoid예요.",
     "trap": "should를 보고 spend, to spend 쓰기"
    },
    {
     "id": "m2-g02-fsa03",
     "type": "short",
     "instruction": "괄호 안의 말을 알맞은 모양으로 바꿔 빈칸에 쓰세요.",
     "text": "Before ___ to bed, I always brush my teeth. (go)",
     "answers": [
      "going"
     ],
     "explanation": "before가 전치사로 쓰이면 뒤에 동명사 going이 와요.",
     "trap": "go나 to go 쓰기"
    },
    {
     "id": "m2-g02-fsa04",
     "type": "short",
     "instruction": "괄호 안의 말을 알맞은 모양으로 바꿔 빈칸에 쓰세요.",
     "text": "I want to stop ___ so many snacks. (eat)",
     "answers": [
      "eating"
     ],
     "explanation": "stop 뒤의 '먹는 것을 그만두다'는 동명사 eating이에요. want to의 to는 stop에 붙어요.",
     "trap": "want to를 보고 to eat 쓰기"
    },
    {
     "id": "m2-g02-fwr01",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "우리 할머니는 채소 기르는 것을 즐기신다.",
     "hint": "enjoy, grow vegetables",
     "modelAnswers": [
      "My grandma enjoys growing vegetables.",
      "My grandmother enjoys growing vegetables.",
      "Our grandma enjoys growing vegetables.",
      "Our grandmother enjoys growing vegetables."
     ],
     "explanation": "enjoy 뒤에는 동명사가 와요. 주어가 3인칭 단수라 enjoys예요.",
     "trap": "enjoys to grow 쓰기, enjoy의 -s 빼먹기"
    },
    {
     "id": "m2-g02-fwr02",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "외국에서 사는 것은 신나는 경험이다.",
     "hint": "Living, another country, exciting experience",
     "modelAnswers": [
      "Living in another country is an exciting experience.",
      "Living in a foreign country is an exciting experience.",
      "Living abroad is an exciting experience."
     ],
     "explanation": "동명사 주어 Living은 하나의 일이라 is예요. 경험은 셀 수 있어서 an이 와요.",
     "trap": "동명사 주어에 are 쓰기, an 빼먹기"
    },
    {
     "id": "m2-g02-fwr03",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "숙제를 끝낸 후에, 우리는 축구를 했다.",
     "hint": "After, finish, homework, play soccer",
     "modelAnswers": [
      "After finishing our homework, we played soccer.",
      "After finishing the homework, we played soccer.",
      "After we finished our homework, we played soccer.",
      "We played soccer after finishing our homework."
     ],
     "explanation": "after는 전치사라서 뒤에 동명사 finishing이 와요. 지난 일이라 played예요.",
     "trap": "After finish, After to finish 쓰기"
    },
    {
     "id": "m2-g02-fwr04",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "그녀는 무대 위에서 노래하는 것을 두려워하지 않는다.",
     "hint": "afraid of, sing, on stage",
     "modelAnswers": [
      "She is not afraid of singing on stage.",
      "She isn't afraid of singing on stage.",
      "She is not afraid of singing on the stage.",
      "She isn't afraid of singing on the stage.",
      "She's not afraid of singing on stage."
     ],
     "explanation": "afraid of의 of는 전치사라서 뒤에 동명사 singing이 와요.",
     "trap": "afraid of sing, afraid to singing 쓰기"
    }
   ]
  },
  "m2-g03": {
   "unitId": "m2-g03",
   "level": "final",
   "grade": "중2",
   "title": "비교 표현 · 종합",
   "questions": [
    {
     "id": "m2-g03-fmc01",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "Learning a new language is ___ than I expected.",
     "options": [
      "difficulter",
      "more difficult",
      "most difficult",
      "more difficulter"
     ],
     "answer": 1,
     "explanation": "difficult는 긴 말이라 more difficult예요. 동명사 주어 Learning은 하나의 일이라 is예요.",
     "trap": "-er 붙이기, more와 -er 함께 쓰기"
    },
    {
     "id": "m2-g03-fmc02",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "I think science is ___ subject of all.",
     "options": [
      "the most interesting",
      "the more interesting",
      "the interestingest",
      "much more interesting"
     ],
     "answer": 0,
     "explanation": "of all(모든 것 중에서)이 있으니 최상급이에요. interesting은 긴 말이라 the most예요.",
     "trap": "of all을 놓치고 비교급 고르기"
    },
    {
     "id": "m2-g03-fmc03",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "My brother doesn't swim as ___ as I do.",
     "options": [
      "good",
      "better",
      "well",
      "best"
     ],
     "answer": 2,
     "explanation": "swim(동사)을 꾸미니 부사 well이에요. as ~ as 사이에는 원급이 와요.",
     "trap": "good과 well 헷갈리기, as 사이에 비교급 넣기"
    },
    {
     "id": "m2-g03-fmc04",
     "type": "mc",
     "instruction": "다음 중 어법상 틀린 문장을 고르세요.",
     "text": "",
     "options": [
      "Taking the subway is faster than driving.",
      "She is the youngest of the five girls.",
      "Which do you like better, tea or coffee?",
      "My grandfather is more old than my grandmother."
     ],
     "answer": 3,
     "explanation": "old의 비교급은 older예요. 짧은 말 앞에는 more를 쓰지 않아요.",
     "trap": "나이를 말할 때 more old 쓰기"
    },
    {
     "id": "m2-g03-fmc05",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "I spend ___ time on games than before.",
     "options": [
      "little",
      "fewer",
      "least",
      "less"
     ],
     "answer": 3,
     "explanation": "time은 셀 수 없어서 little의 비교급 less예요. than이 있으니 비교급이에요.",
     "trap": "than 앞에 원급 little, 셀 수 있는 말의 fewer 쓰기"
    },
    {
     "id": "m2-g03-fmc06",
     "type": "mc",
     "instruction": "빈칸에 들어갈 말이 나머지 셋과 다른 것을 고르세요.",
     "text": "",
     "options": [
      "An elephant is ___ heavier than a horse.",
      "This year's festival was ___ better than last year's.",
      "This soup is ___ hot, so be careful.",
      "A cheetah can run ___ faster than a lion."
     ],
     "answer": 2,
     "explanation": "비교급(heavier·better·faster)은 much로 강조하고, 원급 hot은 very로 꾸며요.",
     "trap": "비교급도 very로 강조한다고 생각하기"
    },
    {
     "id": "m2-g03-fmc07",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "Minji got the highest score ___ all the students.",
     "options": [
      "in",
      "of",
      "than",
      "as"
     ],
     "answer": 1,
     "explanation": "최상급 뒤에 복수(all the students)가 오면 of, 장소·집단이면 in이에요.",
     "trap": "최상급 뒤에는 늘 in이라고 생각하기"
    },
    {
     "id": "m2-g03-fmc08",
     "type": "mc",
     "instruction": "다음 중 어법상 올바른 문장을 고르세요.",
     "text": "",
     "options": [
      "This puzzle is the most easy one in the book.",
      "Walking is as healthy as running.",
      "My dog is more smarter than your dog.",
      "He is the faster runner in our school."
     ],
     "answer": 1,
     "explanation": "as + 원급(healthy) + as가 맞아요. 동명사 주어 Walking도 맞아요.",
     "trap": "easy에 most, smarter에 more 붙이기"
    },
    {
     "id": "m2-g03-fmc09",
     "type": "mc",
     "instruction": "다음 문장과 뜻이 같은 것을 고르세요.\nThe blue umbrella is not as cheap as the yellow one.",
     "text": "",
     "options": [
      "The blue umbrella is cheaper than the yellow one.",
      "The yellow umbrella is as cheap as the blue one.",
      "The yellow umbrella is cheaper than the blue one.",
      "The blue umbrella is the cheapest of the two."
     ],
     "answer": 2,
     "explanation": "파란 우산이 노란 우산만큼 싸지 않으니 노란 우산이 더 싸요.",
     "trap": "not as ~ as의 뜻을 거꾸로 이해하기"
    },
    {
     "id": "m2-g03-fmc10",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "It is ___ to ride a bike than to walk.",
     "options": [
      "fast",
      "fastest",
      "more fast",
      "faster"
     ],
     "answer": 3,
     "explanation": "than이 있으니 비교급 faster예요. 가주어 It의 진짜 주어는 to ride예요.",
     "trap": "가주어 문장이라 비교급을 못 알아보기"
    },
    {
     "id": "m2-g03-fmc11",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "That was the ___ movie I saw this year.",
     "options": [
      "worst",
      "worse",
      "baddest",
      "most bad"
     ],
     "answer": 0,
     "explanation": "bad의 최상급은 worst예요. the와 범위(this year)가 있으니 최상급이에요.",
     "trap": "worse(비교급)와 worst 헷갈리기"
    },
    {
     "id": "m2-g03-fmc12",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "I enjoy playing soccer more than ___ it on TV.",
     "options": [
      "watch",
      "to watch",
      "watching",
      "watched"
     ],
     "answer": 2,
     "explanation": "enjoy 뒤의 playing과 비교하는 말이라 같은 동명사 watching이에요.",
     "trap": "than 뒤에 동사원형이나 to부정사 쓰기"
    },
    {
     "id": "m2-g03-fsa01",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "The new road is ___ than the old one. (wide, much를 함께)",
     "answers": [
      "much wider"
     ],
     "explanation": "비교급은 much로 강조해요. -e로 끝나는 wide는 r만 붙여 wider예요.",
     "trap": "very wider, much wideer 쓰기"
    },
    {
     "id": "m2-g03-fsa02",
     "type": "short",
     "instruction": "괄호 안의 말을 알맞은 모양으로 바꿔 빈칸에 쓰세요.",
     "text": "Today was the ___ day of this week. (busy)",
     "answers": [
      "busiest"
     ],
     "explanation": "the와 of this week(이번 주 중에)가 있으니 최상급 busiest예요.",
     "trap": "busyest, most busy 쓰기"
    },
    {
     "id": "m2-g03-fsa03",
     "type": "short",
     "instruction": "괄호 안의 말을 알맞은 모양으로 바꿔 빈칸에 쓰세요.",
     "text": "My little brother eats ___ than I do. (slowly)",
     "answers": [
      "more slowly"
     ],
     "explanation": "-ly로 끝나는 부사는 앞에 more를 붙여 more slowly예요.",
     "trap": "slowlier, slower 쓰기"
    },
    {
     "id": "m2-g03-fsa04",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "This chair is not ___ that one. (comfortable, as를 이용해)",
     "answers": [
      "as comfortable as",
      "so comfortable as"
     ],
     "explanation": "'~만큼 …하지 않다'는 not as + 원급 + as예요. as 사이에는 원급이 와요.",
     "trap": "as more comfortable as처럼 비교급 넣기"
    },
    {
     "id": "m2-g03-fwr01",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "영어로 말하는 것이 영어로 쓰는 것보다 더 쉽다.",
     "hint": "speak English, easy, write",
     "modelAnswers": [
      "Speaking English is easier than writing English.",
      "Speaking English is easier than writing it.",
      "Speaking in English is easier than writing in English.",
      "To speak English is easier than to write English."
     ],
     "explanation": "동명사 주어 Speaking과 than 뒤의 writing을 같은 모양으로 맞춰요. easy는 easier예요.",
     "trap": "than 뒤에 write 쓰기, more easy 쓰기"
    },
    {
     "id": "m2-g03-fwr02",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "나는 고양이보다 개를 더 좋아한다.",
     "hint": "like, dogs, better, cats",
     "modelAnswers": [
      "I like dogs better than cats.",
      "I like dogs more than cats."
     ],
     "explanation": "'~보다 더 좋아하다'는 like A better than B예요. 동물 전체를 말하니 복수 dogs·cats예요.",
     "trap": "like dogs more better, dog를 단수로 쓰기"
    },
    {
     "id": "m2-g03-fwr03",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "그녀는 세계에서 가장 유명한 요리사가 되고 싶어 한다.",
     "hint": "want, be, famous, cook, in the world",
     "modelAnswers": [
      "She wants to be the most famous cook in the world.",
      "She wants to be the most famous chef in the world."
     ],
     "explanation": "want 뒤에 to부정사, famous는 긴 말이라 the most famous예요.",
     "trap": "wants be, the famousest 쓰기"
    },
    {
     "id": "m2-g03-fwr04",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "나는 전보다 더 열심히 공부할 것이다.",
     "hint": "will, study, hard, than before",
     "modelAnswers": [
      "I will study harder than before.",
      "I'll study harder than before."
     ],
     "explanation": "hard(열심히)의 비교급은 harder예요. will 뒤에는 동사원형 study예요.",
     "trap": "more hard, more harder 쓰기"
    }
   ]
  },
  "m2-g04": {
   "unitId": "m2-g04",
   "level": "final",
   "grade": "중2",
   "title": "문장의 형식 · 종합",
   "questions": [
    {
     "id": "m2-g04-fmc01",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "The air in the mountains feels ___ than in the city.",
     "options": [
      "more freshly",
      "fresher",
      "freshly",
      "fresh"
     ],
     "answer": 1,
     "explanation": "feel(감각동사) 뒤에는 형용사가 와요. than이 있으니 비교급 fresher예요.",
     "trap": "감각동사 뒤에 부사 쓰기, than을 놓치고 원급 쓰기"
    },
    {
     "id": "m2-g04-fmc02",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "Ms. Lee told ___ to come early tomorrow.",
     "options": [
      "they",
      "their",
      "them",
      "theirs"
     ],
     "answer": 2,
     "explanation": "tell + 사람 + to부정사에서 사람은 목적어 자리라 목적격 them이에요.",
     "trap": "to부정사 앞이라 주어 모양 they 쓰기"
    },
    {
     "id": "m2-g04-fmc03",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "The cloud over there ___ a big rabbit.",
     "options": [
      "looks like",
      "looks",
      "look like",
      "is looking"
     ],
     "answer": 0,
     "explanation": "뒤에 명사(a big rabbit)가 오면 look like예요. 주어가 단수라 looks like예요.",
     "trap": "명사 앞에 looks만 쓰기, 3인칭 -s 빼먹기"
    },
    {
     "id": "m2-g04-fmc04",
     "type": "mc",
     "instruction": "다음 문장과 뜻이 같은 것을 고르세요.\nGrandpa made me a wooden toy.",
     "text": "",
     "options": [
      "Grandpa made a wooden toy to me.",
      "Grandpa made me for a wooden toy.",
      "Grandpa made a wooden toy for me.",
      "Grandpa made a wooden toy me."
     ],
     "answer": 2,
     "explanation": "make는 3형식으로 바꿀 때 for를 써요: made a wooden toy for me.",
     "trap": "give처럼 to 쓰기, 전치사 빼먹기"
    },
    {
     "id": "m2-g04-fmc05",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "The coach advised us ___ cold water during the race.",
     "options": [
      "to not drinking",
      "not to drink",
      "don't drink",
      "not drinking"
     ],
     "answer": 1,
     "explanation": "advise + 사람 + to부정사예요. '~하지 말라고'는 not to drink예요.",
     "trap": "not의 자리 헷갈리기, don't 쓰기"
    },
    {
     "id": "m2-g04-fmc06",
     "type": "mc",
     "instruction": "다음 중 어법상 틀린 문장을 고르세요.",
     "text": "",
     "options": [
      "She looks like her mother.",
      "Can you hand me that towel?",
      "Jake bought a birthday cake to his best friend.",
      "I want you to be happy."
     ],
     "answer": 2,
     "explanation": "buy는 3형식으로 바꿀 때 for를 써요: bought a birthday cake for his best friend.",
     "trap": "buy 뒤에도 to 쓰기"
    },
    {
     "id": "m2-g04-fmc07",
     "type": "mc",
     "instruction": "다음 중 어법상 올바른 문장을 고르세요.",
     "text": "",
     "options": [
      "The nurse asked me wait outside.",
      "I advised him go to bed earlier.",
      "He told me finishing the work.",
      "The guide asked us to stay together."
     ],
     "answer": 3,
     "explanation": "ask + 사람 + to부정사가 맞아요: asked us to stay.",
     "trap": "사람 뒤에 동사원형이나 -ing 쓰기"
    },
    {
     "id": "m2-g04-fmc08",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "A: What did your uncle give you for your birthday?\nB: He gave ___.",
     "options": [
      "a new backpack me",
      "me a new backpack",
      "to me a new backpack",
      "for me a new backpack"
     ],
     "answer": 1,
     "explanation": "4형식은 동사 + 사람(me) + 물건(a new backpack) 순서예요. 전치사를 쓰면 물건이 먼저 와요.",
     "trap": "사람 앞에 to를 넣은 채 사람을 먼저 쓰기"
    },
    {
     "id": "m2-g04-fmc09",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "Riding a bike every day keeps me ___.",
     "options": [
      "healthily",
      "health",
      "to healthy",
      "healthy"
     ],
     "answer": 3,
     "explanation": "keep + 목적어 + 형용사(healthy)예요. 동명사 주어 Riding은 하나라서 keeps예요.",
     "trap": "목적어 뒤에 부사 healthily 쓰기"
    },
    {
     "id": "m2-g04-fmc10",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "Your voice sounds ___ on the phone.",
     "options": [
      "different",
      "differently",
      "like different",
      "difference"
     ],
     "answer": 0,
     "explanation": "sound(감각동사) 뒤에는 형용사 different가 와요.",
     "trap": "'다르게 들린다'라서 부사 differently 쓰기"
    },
    {
     "id": "m2-g04-fmc11",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "I found the second book ___ than the first one.",
     "options": [
      "interestingly",
      "more interesting",
      "more interestingly",
      "interesting"
     ],
     "answer": 1,
     "explanation": "find + 목적어 + 형용사예요. than이 있으니 비교급 more interesting이에요.",
     "trap": "목적어 뒤에 부사 쓰기, than을 놓치기"
    },
    {
     "id": "m2-g04-fmc12",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "You look much ___ than yesterday.",
     "options": [
      "well",
      "more good",
      "best",
      "better"
     ],
     "answer": 3,
     "explanation": "look 뒤에는 형용사가 와요. much ~ than이 있으니 good의 비교급 better예요.",
     "trap": "much ~ than을 놓치고 well 쓰기, more good 쓰기"
    },
    {
     "id": "m2-g04-fsa01",
     "type": "short",
     "instruction": "두 문장의 뜻이 같도록 빈칸에 알맞은 한 단어를 쓰세요.",
     "text": "Dad got me a new desk. = Dad got a new desk ___ me.",
     "answers": [
      "for"
     ],
     "explanation": "get은 3형식으로 바꿀 때 for를 써요.",
     "trap": "give처럼 to 쓰기"
    },
    {
     "id": "m2-g04-fsa02",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "The lifeguard told the kids ___ near the rocks. (swim, not)",
     "answers": [
      "not to swim"
     ],
     "explanation": "tell + 사람 + to부정사, '~하지 말라고'는 not to + 동사원형이에요.",
     "trap": "to not swim, don't swim 쓰기"
    },
    {
     "id": "m2-g04-fsa03",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "Long car rides always make my little brother ___. (sleepy, sleepily 중 하나)",
     "answers": [
      "sleepy"
     ],
     "explanation": "make + 목적어 + 형용사예요. 졸린 것은 동생(목적어)이라 형용사 sleepy예요.",
     "trap": "make 뒤라서 부사 sleepily 쓰기"
    },
    {
     "id": "m2-g04-fsa04",
     "type": "short",
     "instruction": "괄호 안의 말을 알맞은 모양으로 바꿔 빈칸에 쓰세요.",
     "text": "The new speaker sounds ___ than the old one. (good)",
     "answers": [
      "better"
     ],
     "explanation": "sound 뒤에는 형용사, than이 있으니 good의 비교급 better예요.",
     "trap": "gooder, more good 쓰기"
    },
    {
     "id": "m2-g04-fwr01",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "옆집 사람이 나에게 그녀의 고양이를 돌봐 달라고 부탁했다.",
     "hint": "My neighbor, ask, take care of, her cat",
     "modelAnswers": [
      "My neighbor asked me to take care of her cat.",
      "My neighbor asked me to look after her cat."
     ],
     "explanation": "ask + 사람 + to부정사예요. 지난 일이라 asked예요.",
     "trap": "asked me water, asked to me 쓰기"
    },
    {
     "id": "m2-g04-fwr02",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "우리는 문을 열어 두어야 한다.",
     "hint": "should, keep, the door, open",
     "modelAnswers": [
      "We should keep the door open."
     ],
     "explanation": "keep + 목적어 + 형용사(open)예요. should 뒤에는 동사원형 keep이에요.",
     "trap": "keep open the door, keep the door opening 쓰기"
    },
    {
     "id": "m2-g04-fwr03",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "우리 형은 나에게 기타 치는 법을 가르쳐 주었다.",
     "hint": "teach, how to, play the guitar",
     "modelAnswers": [
      "My brother taught me how to play the guitar.",
      "My older brother taught me how to play the guitar."
     ],
     "explanation": "teach + 사람 + 가르칠 것 순서예요. 가르칠 것 자리에 how to play가 와요.",
     "trap": "taught to me, how play 쓰기"
    },
    {
     "id": "m2-g04-fwr04",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "그는 그의 여동생에게 재미있는 책 한 권을 사 주었다.",
     "hint": "buy, his sister, an interesting book",
     "modelAnswers": [
      "He bought his sister an interesting book.",
      "He bought an interesting book for his sister.",
      "He bought his younger sister an interesting book.",
      "He bought an interesting book for his younger sister."
     ],
     "explanation": "buy + 사람 + 물건, 또는 물건 + for + 사람이에요.",
     "trap": "bought an interesting book to his sister 쓰기"
    }
   ]
  },
  "m2-g05": {
   "unitId": "m2-g05",
   "level": "final",
   "grade": "중2",
   "title": "접속사 · 종합",
   "questions": [
    {
     "id": "m2-g05-fmc01",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "Please finish your homework before your dad ___ home.",
     "options": [
      "will come",
      "comes",
      "come",
      "came"
     ],
     "answer": 1,
     "explanation": "시간을 나타내는 before 뒤에는 미래의 일도 현재시제라서 comes예요.",
     "trap": "앞으로 올 일이라 will come 쓰기"
    },
    {
     "id": "m2-g05-fmc02",
     "type": "mc",
     "instruction": "빈칸에 들어갈 말이 나머지 셋과 다른 것을 고르세요.",
     "text": "",
     "options": [
      "I met Jisu ___ I was waiting for the bus.",
      "Nobody talked ___ the test.",
      "My dad cleaned the house ___ we were out.",
      "She listened to music ___ she was jogging."
     ],
     "answer": 1,
     "explanation": "the test(명사) 앞에는 during, 주어 + 동사 앞에는 while이에요.",
     "trap": "'~하는 동안'은 늘 while이라고 생각하기"
    },
    {
     "id": "m2-g05-fmc03",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "The test was easier than I thought, ___ I finished it early.",
     "options": [
      "because",
      "until",
      "so",
      "if"
     ],
     "answer": 2,
     "explanation": "시험이 쉬웠고, 그래서 일찍 끝냈으니 결과의 so예요.",
     "trap": "원인과 결과를 거꾸로 보고 because 쓰기"
    },
    {
     "id": "m2-g05-fmc04",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "The weather report says ___ a big storm is coming.",
     "options": [
      "what",
      "if",
      "because",
      "that"
     ],
     "answer": 3,
     "explanation": "'~라는 것'을 말하는 명사절은 that이에요. that 뒤에 주어 + 동사가 와요.",
     "trap": "says 뒤에 what 쓰기"
    },
    {
     "id": "m2-g05-fmc05",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "Both my cousin and I ___ interested in music.",
     "options": [
      "are",
      "am",
      "is",
      "be"
     ],
     "answer": 0,
     "explanation": "both A and B는 두 사람이라 복수 동사 are예요.",
     "trap": "바로 앞 I에 맞춰 am 쓰기"
    },
    {
     "id": "m2-g05-fmc06",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "You can join ___ the soccer club or the music club.",
     "options": [
      "both",
      "and",
      "so",
      "either"
     ],
     "answer": 3,
     "explanation": "or와 짝을 이루어 '둘 중 하나'를 뜻하는 말은 either예요.",
     "trap": "both ~ or처럼 짝을 섞어 쓰기"
    },
    {
     "id": "m2-g05-fmc07",
     "type": "mc",
     "instruction": "다음 중 어법상 틀린 문장을 고르세요.",
     "text": "",
     "options": [
      "When the phone rang, I was taking a shower.",
      "If you will have time, please help me.",
      "I'll be happy if you join our club.",
      "I didn't know that she was sick."
     ],
     "answer": 1,
     "explanation": "조건의 if 뒤에는 미래의 일도 현재시제라서 If you have time이에요.",
     "trap": "앞으로 생길 일이라 if 뒤에 will 쓰기"
    },
    {
     "id": "m2-g05-fmc08",
     "type": "mc",
     "instruction": "다음 중 어법상 올바른 문장을 고르세요.",
     "text": "",
     "options": [
      "Before you will leave, don't forget to turn off the heater.",
      "Before you leave, don't forget to turn off the heater.",
      "Before you leave, don't forget turning off the heater.",
      "Before leave, don't forget to turn off the heater."
     ],
     "answer": 1,
     "explanation": "before 뒤에는 현재시제 you leave, 앞으로 할 일을 잊지 말라는 뜻이라 forget to예요.",
     "trap": "before 뒤에 will, forget 뒤에 -ing 쓰기"
    },
    {
     "id": "m2-g05-fmc09",
     "type": "mc",
     "instruction": "다음 문장과 뜻이 같은 것을 고르세요.\nMina studied hard, so she got a good grade.",
     "text": "",
     "options": [
      "Mina studied hard because she got a good grade.",
      "Because of she studied hard, Mina got a good grade.",
      "Mina got a good grade, so she studied hard.",
      "Mina got a good grade because she studied hard."
     ],
     "answer": 3,
     "explanation": "열심히 공부한 것이 원인, 좋은 성적이 결과예요. 원인 앞에 because를 써요.",
     "trap": "원인과 결과를 거꾸로 쓰기, because of 뒤에 주어 + 동사 쓰기"
    },
    {
     "id": "m2-g05-fmc10",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "I'm sure ___ you will like this movie.",
     "options": [
      "that",
      "what",
      "because",
      "if"
     ],
     "answer": 0,
     "explanation": "'~라는 것을 확신한다'는 be sure that이에요. that 뒤에 주어 + 동사가 와요.",
     "trap": "what이나 if 쓰기"
    },
    {
     "id": "m2-g05-fmc11",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "After ___ the movie, we talked about it for hours.",
     "options": [
      "watch",
      "watching",
      "we will watch",
      "to watch"
     ],
     "answer": 1,
     "explanation": "after가 전치사로 쓰이면 뒤에 동명사 watching이 와요.",
     "trap": "after 뒤에 동사원형이나 to부정사 쓰기"
    },
    {
     "id": "m2-g05-fmc12",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "If you ___ me your notes, I'll return them tomorrow.",
     "options": [
      "will lend",
      "lent",
      "lend",
      "lending"
     ],
     "answer": 2,
     "explanation": "조건의 if 뒤에는 현재시제 lend예요. lend + 사람 + 물건 순서도 맞아요.",
     "trap": "앞으로 할 일이라 will lend 쓰기"
    },
    {
     "id": "m2-g05-fsa01",
     "type": "short",
     "instruction": "괄호 안의 말을 알맞은 모양으로 바꿔 빈칸에 쓰세요.",
     "text": "I'll lend you this book after I ___ it. (finish)",
     "answers": [
      "finish",
      "have finished"
     ],
     "explanation": "시간의 after 뒤에는 미래의 일도 현재시제라서 finish예요.",
     "trap": "will finish, finished 쓰기"
    },
    {
     "id": "m2-g05-fsa02",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "My dad drove slowly ___ the thick fog. (~ 때문에)",
     "answers": [
      "because of"
     ],
     "explanation": "뒤에 명사(the thick fog)가 오니 because of예요.",
     "trap": "because만 쓰기"
    },
    {
     "id": "m2-g05-fsa03",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "Either Minsu ___ Jiwoo will help you today. (알맞은 접속사)",
     "answers": [
      "or"
     ],
     "explanation": "either는 or와 짝을 이루어 'A나 B 둘 중 하나'예요.",
     "trap": "both처럼 and 쓰기"
    },
    {
     "id": "m2-g05-fsa04",
     "type": "short",
     "instruction": "괄호 안의 말을 알맞은 모양으로 바꿔 빈칸에 쓰세요.",
     "text": "Let's start the meeting when everyone ___ here. (be)",
     "answers": [
      "is"
     ],
     "explanation": "시간의 when 뒤라 현재시제, everyone은 단수라서 is예요.",
     "trap": "will be 쓰기, '모두'라서 are 쓰기"
    },
    {
     "id": "m2-g05-fwr01",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "만약 네가 이 책을 읽으면, 너는 그것을 좋아할 것이다.",
     "hint": "If, read, this book, like",
     "modelAnswers": [
      "If you read this book, you will like it.",
      "If you read this book, you'll like it.",
      "You will like this book if you read it.",
      "You'll like this book if you read it."
     ],
     "explanation": "조건의 if 뒤에는 현재시제 read, 결과는 will like예요.",
     "trap": "If you will read 쓰기"
    },
    {
     "id": "m2-g05-fwr02",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "그는 시험이 어려웠다고 말했다.",
     "hint": "say, that, the test, difficult",
     "modelAnswers": [
      "He said that the test was difficult.",
      "He said the test was difficult.",
      "He said that the test was hard.",
      "He said the test was hard."
     ],
     "explanation": "'~라고 말했다'는 said that + 주어 + 동사예요. 말한 때가 지난 일이라 was예요.",
     "trap": "said 뒤에 what 쓰기, is difficult 쓰기"
    },
    {
     "id": "m2-g05-fwr03",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "우리 삼촌과 이모 둘 다 등산하는 것을 즐긴다.",
     "hint": "Both, uncle, aunt, enjoy, hike",
     "modelAnswers": [
      "Both my uncle and my aunt enjoy hiking.",
      "Both my uncle and aunt enjoy hiking.",
      "Both my uncle and my aunt enjoy going hiking.",
      "Both my uncle and aunt enjoy going hiking."
     ],
     "explanation": "both A and B는 복수라서 enjoy예요. enjoy 뒤에는 동명사 hiking이 와요.",
     "trap": "enjoys 쓰기, enjoy to hike 쓰기"
    },
    {
     "id": "m2-g05-fwr04",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "나는 엄마가 집에 오실 때까지 집에 있을 것이다.",
     "hint": "stay home, until, come home",
     "modelAnswers": [
      "I will stay home until my mom comes home.",
      "I'll stay home until my mom comes home.",
      "I will stay at home until my mom comes home.",
      "I'll stay at home until my mom comes home."
     ],
     "explanation": "until 뒤에는 미래의 일도 현재시제라서 comes예요.",
     "trap": "until my mom will come 쓰기"
    }
   ]
  },
  "m2-g06": {
   "unitId": "m2-g06",
   "level": "final",
   "grade": "중2",
   "title": "현재완료 · 종합",
   "questions": [
    {
     "id": "m2-g06-fmc01",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "My grandparents ___ in the countryside since they retired.",
     "options": [
      "has lived",
      "have lived",
      "lived",
      "are living"
     ],
     "answer": 1,
     "explanation": "since(~ 이후로)가 있으니 현재완료예요. 주어가 복수라 have lived예요.",
     "trap": "since 뒤 과거형 retired를 보고 lived 쓰기"
    },
    {
     "id": "m2-g06-fmc02",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "I ___ my wallet yesterday, so I bought a new one today.",
     "options": [
      "lost",
      "have lost",
      "has lost",
      "lose"
     ],
     "answer": 0,
     "explanation": "yesterday(지난 때)가 있으면 현재완료를 쓸 수 없어요. 과거형 lost예요.",
     "trap": "잃어버린 일이라 have lost 쓰기"
    },
    {
     "id": "m2-g06-fmc03",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "A: ___ a famous person?\nB: Yes, I have. I saw a singer at the airport.",
     "options": [
      "Did you ever met",
      "Have you ever meet",
      "Have you ever met",
      "Do you ever met"
     ],
     "answer": 2,
     "explanation": "경험을 묻는 말은 Have you ever + 과거분사예요. meet의 과거분사는 met이에요.",
     "trap": "Have 뒤에 동사원형, Did 뒤에 과거형 쓰기"
    },
    {
     "id": "m2-g06-fmc04",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "A: How long ___ glasses?\nB: Since I was in elementary school.",
     "options": [
      "did you wear",
      "are you wearing",
      "have you wore",
      "have you worn"
     ],
     "answer": 3,
     "explanation": "How long + 현재완료로 기간을 물어요. wear의 과거분사는 worn이에요.",
     "trap": "과거형 wore를 과거분사로 쓰기"
    },
    {
     "id": "m2-g06-fmc05",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "A: Where is your sister?\nB: She ___ to the bookstore. She'll be back soon.",
     "options": [
      "has been",
      "has gone",
      "have gone",
      "has go"
     ],
     "answer": 1,
     "explanation": "가서 지금 여기 없으니 has gone to예요. has been to는 '가 본 적 있다'예요.",
     "trap": "gone to와 been to 헷갈리기"
    },
    {
     "id": "m2-g06-fmc06",
     "type": "mc",
     "instruction": "다음 중 어법상 틀린 문장을 고르세요.",
     "text": "",
     "options": [
      "The new semester has already begun.",
      "My aunt has taught music since 2015.",
      "She has bought a new phone last month.",
      "Have you read the email yet?"
     ],
     "answer": 2,
     "explanation": "last month(지난 때)는 현재완료와 함께 쓰지 않아요. She bought이에요.",
     "trap": "과거 시간 표현이 있는데 현재완료 쓰기"
    },
    {
     "id": "m2-g06-fmc07",
     "type": "mc",
     "instruction": "다음 중 어법상 올바른 문장을 고르세요.",
     "text": "",
     "options": [
      "This is the most delicious pizza I have ever ate.",
      "This is the more delicious pizza I have ever eaten.",
      "This is the most delicious pizza I ever have eaten.",
      "This is the most delicious pizza I have ever eaten."
     ],
     "answer": 3,
     "explanation": "'지금까지 먹어 본 것 중 가장'은 최상급 + I have ever eaten이에요.",
     "trap": "과거형 ate 쓰기, ever의 자리 헷갈리기"
    },
    {
     "id": "m2-g06-fmc08",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "I have always wanted ___ a puppy.",
     "options": [
      "having",
      "to have",
      "have",
      "had"
     ],
     "answer": 1,
     "explanation": "want 뒤에는 to부정사가 와요. 현재완료(have wanted)라도 똑같아요.",
     "trap": "현재완료를 보고 had 쓰기"
    },
    {
     "id": "m2-g06-fmc09",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "We have just finished ___ the classroom.",
     "options": [
      "to clean",
      "clean",
      "cleaned",
      "cleaning"
     ],
     "answer": 3,
     "explanation": "finish 뒤에는 동명사가 와요. have just finished 뒤도 같아요.",
     "trap": "현재완료를 보고 cleaned 쓰기"
    },
    {
     "id": "m2-g06-fmc10",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "A: Is the movie over?\nB: No, it hasn't finished ___.",
     "options": [
      "already",
      "just",
      "yet",
      "ever"
     ],
     "answer": 2,
     "explanation": "부정문에서 '아직'은 yet이에요. already·just는 긍정문에 써요.",
     "trap": "'벌써'의 already를 부정문에 쓰기"
    },
    {
     "id": "m2-g06-fmc11",
     "type": "mc",
     "instruction": "다음 두 문장을 한 문장으로 바르게 나타낸 것을 고르세요.\nMy dad bought this car in 2018. He still drives it.",
     "text": "",
     "options": [
      "My dad has driven this car for 2018.",
      "My dad has driven this car since 2018.",
      "My dad drove this car since 2018.",
      "My dad is driving this car since 2018."
     ],
     "answer": 1,
     "explanation": "2018년부터 지금까지 타니 현재완료예요. 시작한 때(2018) 앞에는 since예요.",
     "trap": "때 앞에 for 쓰기, since와 과거형 함께 쓰기"
    },
    {
     "id": "m2-g06-fmc12",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "A: ___ to the new library?\nB: Yes, I have. I went there last Sunday with my sister.",
     "options": [
      "Have you went",
      "Did you go",
      "Have you been",
      "Have you be"
     ],
     "answer": 2,
     "explanation": "'가 본 적 있니?'는 Have you been to예요. 대답이 I have라서 Did you go는 맞지 않아요.",
     "trap": "대답 I have를 보지 않고 Did you go 고르기"
    },
    {
     "id": "m2-g06-fsa01",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "Mr. Choi ___ a day of school before. (never, miss)",
     "answers": [
      "has never missed"
     ],
     "explanation": "'~해 본 적이 없다'는 has never + 과거분사예요. 주어가 3인칭 단수라 has예요.",
     "trap": "has never miss, have never missed 쓰기"
    },
    {
     "id": "m2-g06-fsa02",
     "type": "short",
     "instruction": "괄호 안의 말을 알맞은 모양으로 바꿔 빈칸에 쓰세요.",
     "text": "The weather ___ cold since the beginning of this month. (be)",
     "answers": [
      "has been"
     ],
     "explanation": "since가 있으니 현재완료예요. 주어 The weather는 단수라 has been이에요.",
     "trap": "was, have been 쓰기"
    },
    {
     "id": "m2-g06-fsa03",
     "type": "short",
     "instruction": "괄호 안의 말을 알맞은 모양으로 바꿔 빈칸에 쓰세요.",
     "text": "This old tree ___ here for over 100 years. (stand)",
     "answers": [
      "has stood"
     ],
     "explanation": "100년 넘게 서 있었고 지금도 있으니 현재완료예요. stand의 과거분사는 stood예요.",
     "trap": "stood, has standed 쓰기"
    },
    {
     "id": "m2-g06-fsa04",
     "type": "short",
     "instruction": "괄호 안의 말을 알맞은 모양으로 바꿔 빈칸에 쓰세요.",
     "text": "A: Have you cleaned your room?\nB: Yes, I ___ it an hour ago. (clean)",
     "answers": [
      "cleaned"
     ],
     "explanation": "an hour ago(지난 때)가 있으니 과거형 cleaned예요. 질문이 현재완료라도 그래요.",
     "trap": "질문을 따라 have cleaned 쓰기"
    },
    {
     "id": "m2-g06-fwr01",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "비가 아직 그치지 않았다.",
     "hint": "The rain, stop, yet",
     "modelAnswers": [
      "The rain hasn't stopped yet.",
      "The rain has not stopped yet.",
      "It hasn't stopped raining yet."
     ],
     "explanation": "'아직 ~하지 않았다'는 hasn't + 과거분사 + yet이에요. 주어가 단수라 hasn't예요.",
     "trap": "didn't stop ~ yet, haven't stopped 쓰기"
    },
    {
     "id": "m2-g06-fwr02",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "너는 지금까지 몇 개의 나라에 가 봤니?",
     "hint": "How many countries, be to",
     "modelAnswers": [
      "How many countries have you been to?",
      "How many countries have you visited?"
     ],
     "explanation": "How many + 복수 명사 뒤에 현재완료 의문문(have you been)을 이어요. 끝에 to가 필요해요.",
     "trap": "How many countries did you go 쓰기, to 빼먹기"
    },
    {
     "id": "m2-g06-fwr03",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "누군가 내 자전거를 가져가 버렸다.",
     "hint": "Someone, take, my bike (현재완료로)",
     "modelAnswers": [
      "Someone has taken my bike.",
      "Somebody has taken my bike.",
      "Someone has taken my bicycle."
     ],
     "explanation": "가져가서 지금 없다는 결과라 현재완료예요. Someone은 단수라 has taken이에요.",
     "trap": "have taken, has took 쓰기"
    },
    {
     "id": "m2-g06-fwr04",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "우리는 어제부터 아무것도 먹지 못했다.",
     "hint": "eat anything, since yesterday",
     "modelAnswers": [
      "We haven't eaten anything since yesterday.",
      "We have not eaten anything since yesterday."
     ],
     "explanation": "since yesterday(어제부터 지금까지)라서 현재완료 haven't eaten이에요.",
     "trap": "didn't eat anything since 쓰기"
    }
   ]
  },
  "m2-g07": {
   "unitId": "m2-g07",
   "level": "final",
   "grade": "중2",
   "title": "수동태 · 종합",
   "questions": [
    {
     "id": "m2-g07-fmc01",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "This old castle ___ by many tourists every year.",
     "options": [
      "visits",
      "is visited",
      "was visited",
      "is visit"
     ],
     "answer": 1,
     "explanation": "성이 '방문되는' 것이라 수동태예요. every year(해마다)라서 현재형 is visited예요.",
     "trap": "성이 방문한다고 보고 visits, every year를 놓치고 was 쓰기"
    },
    {
     "id": "m2-g07-fmc02",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "Dinner ___ at seven o'clock tonight.",
     "options": [
      "will be served",
      "will serve",
      "will served",
      "is serving"
     ],
     "answer": 0,
     "explanation": "저녁 식사는 '차려지는' 것이라 수동태, 미래라서 will be + 과거분사예요.",
     "trap": "will 뒤에 be 빼먹기, 능동태 쓰기"
    },
    {
     "id": "m2-g07-fmc03",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "This picture ___ by a ten-year-old girl.",
     "options": [
      "painted",
      "was paint",
      "is painting",
      "was painted"
     ],
     "answer": 3,
     "explanation": "그림은 '그려진' 것이라 was + 과거분사 painted예요.",
     "trap": "be동사 뒤에 동사원형, 능동태 쓰기"
    },
    {
     "id": "m2-g07-fmc04",
     "type": "mc",
     "instruction": "다음 중 어법상 틀린 문장을 고르세요.",
     "text": "",
     "options": [
      "Korean food is enjoyed by many people.",
      "The window was break by the strong wind.",
      "The tickets were sold out in an hour.",
      "Was this poem written by you?"
     ],
     "answer": 1,
     "explanation": "수동태는 be + 과거분사라서 was broken이에요.",
     "trap": "be동사 뒤에 동사원형 break 쓰기"
    },
    {
     "id": "m2-g07-fmc05",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "___ these cookies baked by your grandmother?",
     "options": [
      "Did",
      "Was",
      "Were",
      "Do"
     ],
     "answer": 2,
     "explanation": "수동태 의문문은 be동사로 시작해요. these cookies(복수)이고 과거라 Were예요.",
     "trap": "Did로 묻기, 복수 주어에 Was 쓰기"
    },
    {
     "id": "m2-g07-fmc06",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "The trash ___ out last night, so the kitchen smells bad.",
     "options": [
      "didn't take",
      "wasn't taken",
      "wasn't take",
      "isn't taken"
     ],
     "answer": 1,
     "explanation": "쓰레기는 '내다 버려지는' 것이라 수동태예요. 부정은 wasn't + 과거분사예요.",
     "trap": "didn't로 부정하기, last night를 놓치고 isn't 쓰기"
    },
    {
     "id": "m2-g07-fmc07",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "My grandfather ___ this tree fifty years ago.",
     "options": [
      "planted",
      "was planted",
      "is planted",
      "planting"
     ],
     "answer": 0,
     "explanation": "할아버지가 직접 '심은' 것이라 능동태 planted예요.",
     "trap": "수동태 단원이라 무조건 be + 과거분사 쓰기"
    },
    {
     "id": "m2-g07-fmc08",
     "type": "mc",
     "instruction": "다음 문장을 수동태로 바르게 바꾼 것을 고르세요.\nMany people use this app.",
     "text": "",
     "options": [
      "This app is using by many people.",
      "This app was used by many people.",
      "This app is used to many people.",
      "This app is used by many people."
     ],
     "answer": 3,
     "explanation": "현재형 use는 is used, 행동한 사람 앞에는 by예요.",
     "trap": "시제를 과거로 바꾸기, by 대신 to 쓰기"
    },
    {
     "id": "m2-g07-fmc09",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "This soup ___ with fresh vegetables.",
     "options": [
      "is made",
      "makes",
      "is making",
      "made"
     ],
     "answer": 0,
     "explanation": "수프는 '만들어지는' 것이라 is made예요.",
     "trap": "수프가 만든다고 보고 makes 쓰기"
    },
    {
     "id": "m2-g07-fmc10",
     "type": "mc",
     "instruction": "다음 중 어법상 올바른 문장을 고르세요.",
     "text": "",
     "options": [
      "The windows was cleaned this morning.",
      "The windows cleaned this morning.",
      "The windows were cleaned this morning.",
      "The windows were clean this morning by us."
     ],
     "answer": 2,
     "explanation": "창문은 '닦인' 것이라 were cleaned예요. 주어가 복수라 were예요.",
     "trap": "복수 주어에 was, be동사 빼먹기"
    },
    {
     "id": "m2-g07-fmc11",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "This machine is used ___ ice cream.",
     "options": [
      "making",
      "make",
      "to make",
      "made"
     ],
     "answer": 2,
     "explanation": "'만들기 위해' 쓰이니 목적의 to부정사 to make예요.",
     "trap": "is used 뒤에 -ing나 과거분사 쓰기"
    },
    {
     "id": "m2-g07-fmc12",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "Where ___ these shoes made?",
     "options": [
      "did",
      "was",
      "do",
      "were"
     ],
     "answer": 3,
     "explanation": "신발은 '만들어진' 것이라 수동태 의문문이에요. 복수이고 과거라 were예요.",
     "trap": "did로 묻기, 복수 주어에 was 쓰기"
    },
    {
     "id": "m2-g07-fsa01",
     "type": "short",
     "instruction": "괄호 안의 말을 알맞은 모양으로 바꿔 빈칸에 쓰세요.",
     "text": "These boxes ___ to every house tomorrow. (deliver)",
     "answers": [
      "will be delivered"
     ],
     "explanation": "상자는 '배달되는' 것이고 tomorrow라서 will be delivered예요.",
     "trap": "will deliver, will delivered 쓰기"
    },
    {
     "id": "m2-g07-fsa02",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "The plants ___ last week, so they look dry. (not, water)",
     "answers": [
      "weren't watered",
      "were not watered"
     ],
     "explanation": "식물은 '물을 받는' 것이라 수동태예요. 복수이고 과거라 weren't watered예요.",
     "trap": "didn't water, wasn't watered 쓰기"
    },
    {
     "id": "m2-g07-fsa03",
     "type": "short",
     "instruction": "괄호 안의 말을 알맞은 모양으로 바꿔 빈칸에 쓰세요.",
     "text": "Kimchi ___ by many people around the world. (love, 현재)",
     "answers": [
      "is loved"
     ],
     "explanation": "김치는 '사랑받는' 것이라 is loved예요.",
     "trap": "loves, is love 쓰기"
    },
    {
     "id": "m2-g07-fsa04",
     "type": "short",
     "instruction": "빈칸에 알맞은 전치사를 쓰세요.",
     "text": "Are you satisfied ___ your new phone?",
     "answers": [
      "with"
     ],
     "explanation": "'~에 만족하다'는 be satisfied with예요.",
     "trap": "수동태라서 by 쓰기"
    },
    {
     "id": "m2-g07-fwr01",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "이 책은 많은 언어로 번역되었다.",
     "hint": "translate, into, many languages",
     "modelAnswers": [
      "This book was translated into many languages.",
      "This book was translated into a lot of languages."
     ],
     "explanation": "책은 '번역된' 것이라 was translated예요. '~로'는 into예요.",
     "trap": "This book translated, was translate 쓰기"
    },
    {
     "id": "m2-g07-fwr02",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "그 집은 다음 달에 팔릴 것이다.",
     "hint": "The house, sell, next month",
     "modelAnswers": [
      "The house will be sold next month."
     ],
     "explanation": "집은 '팔리는' 것이고 미래라서 will be sold예요. sell의 과거분사는 sold예요.",
     "trap": "will sell, will be sell 쓰기"
    },
    {
     "id": "m2-g07-fwr03",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "그 쓰레기는 매주 월요일에 수거된다.",
     "hint": "The trash, collect, every Monday",
     "modelAnswers": [
      "The trash is collected every Monday.",
      "The trash gets collected every Monday."
     ],
     "explanation": "쓰레기는 '수거되는' 것이고 매주 하는 일이라 현재형 is collected예요.",
     "trap": "The trash collects 쓰기, was collected 쓰기"
    },
    {
     "id": "m2-g07-fwr04",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "그 박물관은 관광객들에게 잘 알려져 있다.",
     "hint": "The museum, well known, tourists",
     "modelAnswers": [
      "The museum is well known to tourists.",
      "The museum is well-known to tourists.",
      "The museum is well known among tourists."
     ],
     "explanation": "'~에게 알려져 있다'는 be known to예요. by를 쓰지 않아요.",
     "trap": "known by 쓰기"
    }
   ]
  },
  "m2-g08": {
   "unitId": "m2-g08",
   "level": "final",
   "grade": "중2",
   "title": "관계대명사 · 종합",
   "questions": [
    {
     "id": "m2-g08-fmc01",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "The old woman who ___ flowers at the market always smiles at me.",
     "options": [
      "sell",
      "sells",
      "selling",
      "are selling"
     ],
     "answer": 1,
     "explanation": "주격 관계대명사 뒤 동사는 선행사(The old woman, 단수)에 맞춰 sells예요.",
     "trap": "바로 앞 who나 flowers를 보고 sell 쓰기"
    },
    {
     "id": "m2-g08-fmc02",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "The boxes which my dad carried ___ very heavy.",
     "options": [
      "was",
      "is",
      "were",
      "be"
     ],
     "answer": 2,
     "explanation": "문장의 주어는 The boxes(복수)라서 were예요. which my dad carried는 꾸미는 말이에요.",
     "trap": "바로 앞 my dad에 맞춰 was 쓰기"
    },
    {
     "id": "m2-g08-fmc03",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "We met a scientist ___ job is to study whales.",
     "options": [
      "who",
      "which",
      "that",
      "whose"
     ],
     "answer": 3,
     "explanation": "'과학자의 직업'처럼 '~의'를 뜻하니 whose예요. 뒤의 to study는 보어예요.",
     "trap": "사람 선행사라서 who 쓰기"
    },
    {
     "id": "m2-g08-fmc04",
     "type": "mc",
     "instruction": "다음 중 어법상 틀린 문장을 고르세요.",
     "text": "",
     "options": [
      "The bike that I rode yesterday was my brother's.",
      "Mr. Han is a teacher who all the students like.",
      "The song which I listened to it was very old.",
      "Do you know anyone whose birthday is today?"
     ],
     "answer": 2,
     "explanation": "관계대명사 뒤 문장에는 선행사를 가리키는 it을 다시 쓰지 않아요.",
     "trap": "목적어 자리를 it으로 한 번 더 채우기"
    },
    {
     "id": "m2-g08-fmc05",
     "type": "mc",
     "instruction": "다음 중 어법상 올바른 문장을 고르세요.",
     "text": "",
     "options": [
      "The man who has lived here for ten years knows everyone.",
      "The man who have lived here for ten years knows everyone.",
      "The man which has lived here for ten years knows everyone.",
      "The man who has lived here since ten years knows everyone."
     ],
     "answer": 0,
     "explanation": "선행사가 사람(The man, 단수)이라 who has lived, 기간 앞은 for예요.",
     "trap": "who 뒤에 have 쓰기, 사람에 which 쓰기"
    },
    {
     "id": "m2-g08-fmc06",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "I read a novel which ___ by a fifteen-year-old student.",
     "options": [
      "wrote",
      "was written",
      "is writing",
      "was write"
     ],
     "answer": 1,
     "explanation": "소설은 '쓰인' 것이라 수동태 was written이에요. which는 a novel을 가리켜요.",
     "trap": "관계대명사 뒤라서 능동태 wrote 쓰기"
    },
    {
     "id": "m2-g08-fmc07",
     "type": "mc",
     "instruction": "빈칸에 who가 들어갈 수 없는 것을 고르세요.",
     "text": "",
     "options": [
      "The girl ___ sits behind me is from Canada.",
      "I know a man ___ can fix any computer.",
      "This is the camera ___ my uncle bought in Japan.",
      "The players ___ won the game were happy."
     ],
     "answer": 2,
     "explanation": "선행사가 사물(the camera)이라 which(또는 that)예요. 나머지는 사람이라 who예요.",
     "trap": "모든 빈칸에 who가 된다고 보기"
    },
    {
     "id": "m2-g08-fmc08",
     "type": "mc",
     "instruction": "두 문장을 한 문장으로 바르게 나타낸 것을 고르세요.\nI have a neighbor. She grows tomatoes on her roof.",
     "text": "",
     "options": [
      "I have a neighbor who she grows tomatoes on her roof.",
      "I have a neighbor who grows tomatoes on her roof.",
      "I have a neighbor which grows tomatoes on her roof.",
      "I have a neighbor whose grows tomatoes on her roof."
     ],
     "answer": 1,
     "explanation": "She를 주격 관계대명사 who로 바꿔요. who 뒤에 she를 다시 쓰지 않아요.",
     "trap": "who 뒤에 she 남기기, 사람에 which 쓰기"
    },
    {
     "id": "m2-g08-fmc09",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "The man ___ car was stolen called the police.",
     "options": [
      "who",
      "which",
      "whose",
      "that"
     ],
     "answer": 2,
     "explanation": "'그 남자의 차'라서 whose예요. 차는 '도둑맞은' 것이라 was stolen이에요.",
     "trap": "사람 선행사라서 who 쓰기"
    },
    {
     "id": "m2-g08-fmc10",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "Can you recommend a book ___ is easy to read?",
     "options": [
      "which",
      "who",
      "whose",
      "what"
     ],
     "answer": 0,
     "explanation": "선행사가 사물(a book)이고 뒤에 동사 is가 오니 주격 which예요.",
     "trap": "what을 관계대명사로 쓰기"
    },
    {
     "id": "m2-g08-fmc11",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "The coach ___ I respect told me to practice harder.",
     "options": [
      "which",
      "whose",
      "what",
      "whom"
     ],
     "answer": 3,
     "explanation": "선행사가 사람이고 I respect의 목적어라서 whom이에요.",
     "trap": "사람 선행사에 which, what 쓰기"
    },
    {
     "id": "m2-g08-fmc12",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "Look at the children who ___ in the snow.",
     "options": [
      "is playing",
      "are playing",
      "playing",
      "plays"
     ],
     "answer": 1,
     "explanation": "선행사 the children(복수)에 맞춰 are playing이에요.",
     "trap": "children을 단수로 보고 is playing, plays 쓰기"
    },
    {
     "id": "m2-g08-fsa01",
     "type": "short",
     "instruction": "빈칸에 알맞은 관계대명사를 쓰세요.",
     "text": "Do you remember the restaurant ___ we visited last summer? (사물, 목적격)",
     "answers": [
      "which",
      "that"
     ],
     "explanation": "선행사가 사물이고 we visited의 목적어라서 which(또는 that)예요.",
     "trap": "사람처럼 who, 장소라서 where 쓰기"
    },
    {
     "id": "m2-g08-fsa02",
     "type": "short",
     "instruction": "괄호 안의 말을 알맞은 모양으로 바꿔 빈칸에 쓰세요.",
     "text": "The boy who ___ to our class yesterday is from Busan. (come)",
     "answers": [
      "came"
     ],
     "explanation": "관계대명사 뒤의 일은 yesterday라서 과거형 came이에요.",
     "trap": "주절의 is에 맞춰 comes 쓰기"
    },
    {
     "id": "m2-g08-fsa03",
     "type": "short",
     "instruction": "괄호 안의 말을 알맞은 모양으로 바꿔 빈칸에 쓰세요.",
     "text": "Children who ___ enough sleep grow taller. (get, 현재)",
     "answers": [
      "get"
     ],
     "explanation": "선행사 Children은 복수라서 get이에요.",
     "trap": "-s를 붙여 gets 쓰기"
    },
    {
     "id": "m2-g08-fsa04",
     "type": "short",
     "instruction": "빈칸에 알맞은 관계대명사를 쓰세요.",
     "text": "I met a girl ___ hobby is collecting stamps. (~의)",
     "answers": [
      "whose"
     ],
     "explanation": "'그 소녀의 취미'라서 소유격 whose예요.",
     "trap": "who, who's 쓰기"
    },
    {
     "id": "m2-g08-fwr01",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "그녀는 많은 사람들에게 사랑받는 작가이다.",
     "hint": "writer, who, love, many people",
     "modelAnswers": [
      "She is a writer who is loved by many people.",
      "She is a writer that is loved by many people.",
      "She's a writer who is loved by many people."
     ],
     "explanation": "who 뒤에 수동태 is loved를 써요. 작가가 '사랑받는' 것이에요.",
     "trap": "who loves, who is love 쓰기"
    },
    {
     "id": "m2-g08-fwr02",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "나는 내 친구가 추천한 영화를 봤다.",
     "hint": "watch, the movie, which, recommend",
     "modelAnswers": [
      "I watched the movie which my friend recommended.",
      "I watched the movie that my friend recommended.",
      "I watched the movie my friend recommended."
     ],
     "explanation": "목적격 which 뒤에 주어 + 동사(my friend recommended)가 와요. 뒤에 it을 쓰지 않아요.",
     "trap": "which my friend recommended it 쓰기"
    },
    {
     "id": "m2-g08-fwr03",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "엄마가 영국에 사시는 그 소녀는 영어를 잘한다.",
     "hint": "whose, mother, live in England, speak English well",
     "modelAnswers": [
      "The girl whose mother lives in England speaks English well.",
      "The girl whose mom lives in England speaks English well."
     ],
     "explanation": "'소녀의 엄마'라서 whose mother예요. 문장의 주어 The girl에 맞춰 speaks예요.",
     "trap": "who mother, speak 쓰기"
    },
    {
     "id": "m2-g08-fwr04",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "나는 삼촌이 보내 주신 책을 다 읽었다.",
     "hint": "finish, the book, which, send",
     "modelAnswers": [
      "I finished the book which my uncle sent me.",
      "I finished the book that my uncle sent me.",
      "I finished the book my uncle sent me.",
      "I finished reading the book which my uncle sent me.",
      "I finished reading the book that my uncle sent me."
     ],
     "explanation": "목적격 which 뒤에 my uncle sent me가 와요. 책을 다시 it으로 쓰지 않아요.",
     "trap": "which my uncle sent me it 쓰기"
    }
   ]
  },
  "m2-g09": {
   "unitId": "m2-g09",
   "level": "final",
   "grade": "중2",
   "title": "분사 · 종합",
   "questions": [
    {
     "id": "m2-g09-fmc01",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "The woman ___ the bakery near my school is very kind.",
     "options": [
      "runs",
      "running",
      "run",
      "is running"
     ],
     "answer": 1,
     "explanation": "'빵집을 운영하는' 여자라서 현재분사 running이 뒤에서 꾸며요. 문장의 동사는 is예요.",
     "trap": "동사를 두 번 쓰기(runs ~ is)"
    },
    {
     "id": "m2-g09-fmc02",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "We visited a temple ___ more than 500 years ago.",
     "options": [
      "building",
      "was built",
      "builds",
      "built"
     ],
     "answer": 3,
     "explanation": "절은 '지어진' 것이라 과거분사 built가 뒤에서 꾸며요.",
     "trap": "명사 뒤에 was built를 그대로 넣기"
    },
    {
     "id": "m2-g09-fmc03",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "Cleaning the whole house was ___.",
     "options": [
      "tired",
      "tire",
      "tiring",
      "to tire"
     ],
     "answer": 2,
     "explanation": "청소하는 일이 사람을 피곤하게 만드니 tiring이에요. 동명사 주어라 was예요.",
     "trap": "피곤한 느낌이라 tired 쓰기"
    },
    {
     "id": "m2-g09-fmc04",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "The children were ___ to see the magic show.",
     "options": [
      "excited",
      "exciting",
      "excite",
      "to excite"
     ],
     "answer": 0,
     "explanation": "아이들이 신이 난 것(감정을 느낌)이라 excited예요. to see는 감정의 원인이에요.",
     "trap": "신나는 쇼라서 exciting 쓰기"
    },
    {
     "id": "m2-g09-fmc05",
     "type": "mc",
     "instruction": "다음 중 어법상 틀린 문장을 고르세요.",
     "text": "",
     "options": [
      "Who is the girl holding a red umbrella?",
      "The news was very surprised to us.",
      "She found some coins hidden in the sofa.",
      "We were tired after the long hike."
     ],
     "answer": 1,
     "explanation": "소식이 사람을 놀라게 하니 surprising이에요. 놀란 것은 사람이에요.",
     "trap": "감정 분사 -ing와 p.p. 헷갈리기"
    },
    {
     "id": "m2-g09-fmc06",
     "type": "mc",
     "instruction": "다음 중 어법상 올바른 문장을 고르세요.",
     "text": "",
     "options": [
      "The students sitting in the front row is from Japan.",
      "The students sat in the front row are from Japan.",
      "The sitting students in the front row are from Japan.",
      "The students sitting in the front row are from Japan."
     ],
     "answer": 3,
     "explanation": "뒤에 다른 말이 붙으면 분사는 명사 뒤에 와요. 주어 The students가 복수라 are예요.",
     "trap": "row에 맞춰 is 쓰기, 분사를 명사 앞에 두기"
    },
    {
     "id": "m2-g09-fmc07",
     "type": "mc",
     "instruction": "-ing가 '~하고 있는'(현재분사)의 뜻으로 쓰인 것을 고르세요.",
     "text": "",
     "options": [
      "a dining room",
      "a shopping bag",
      "a smiling face",
      "a living room"
     ],
     "answer": 2,
     "explanation": "smiling은 '웃고 있는' 얼굴이라 현재분사예요. 나머지는 '~하는 용도'의 동명사예요.",
     "trap": "-ing는 모두 '~하고 있는'이라고 생각하기"
    },
    {
     "id": "m2-g09-fmc08",
     "type": "mc",
     "instruction": "다음 문장과 뜻이 같은 것을 고르세요.\nThe dog which is chasing the ball is mine.",
     "text": "",
     "options": [
      "The dog chased the ball is mine.",
      "The dog chasing the ball is mine.",
      "The chasing dog the ball is mine.",
      "The dog is chasing the ball is mine."
     ],
     "answer": 1,
     "explanation": "which is chasing은 현재분사 chasing으로 줄일 수 있어요.",
     "trap": "과거형 chased 쓰기, 분사를 명사 앞에 두기"
    },
    {
     "id": "m2-g09-fmc09",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "Have you ever eaten ___ eggs?",
     "options": [
      "frying",
      "fry",
      "fried",
      "fries"
     ],
     "answer": 2,
     "explanation": "달걀은 '튀겨진' 것이라 과거분사 fried예요. 현재완료 경험 질문이에요.",
     "trap": "eaten 뒤라 -ing 쓰기"
    },
    {
     "id": "m2-g09-fmc10",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "The long wait made us ___.",
     "options": [
      "boring",
      "bored",
      "bore",
      "boredom"
     ],
     "answer": 1,
     "explanation": "기다림 때문에 우리가 지루함을 느낀 것이라 bored예요. make + 목적어 + 형용사예요.",
     "trap": "기다림이 지루하니 boring 쓰기"
    },
    {
     "id": "m2-g09-fmc11",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "Most of the books ___ in this library are old.",
     "options": [
      "keeping",
      "keep",
      "kept",
      "to keep"
     ],
     "answer": 2,
     "explanation": "책은 도서관에 '보관된' 것이라 과거분사 kept예요.",
     "trap": "책이 보관한다고 보고 keeping 쓰기"
    },
    {
     "id": "m2-g09-fmc12",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "My grandma tells us ___ stories about her childhood.",
     "options": [
      "interested",
      "interesting",
      "interest",
      "interestingly"
     ],
     "answer": 1,
     "explanation": "이야기가 흥미를 일으키니 interesting이에요. tell + 사람 + 물건 순서도 맞아요.",
     "trap": "우리가 흥미를 느끼니 interested 쓰기"
    },
    {
     "id": "m2-g09-fsa01",
     "type": "short",
     "instruction": "괄호 안의 말을 이용하거나 지시에 맞게 빈칸에 알맞은 말을 쓰세요.",
     "text": "Don't touch the ___ water. (boil, 끓는)",
     "answers": [
      "boiling"
     ],
     "explanation": "물이 지금 '끓고 있는' 것이라 현재분사 boiling이에요.",
     "trap": "'삶은'의 boiled 쓰기"
    },
    {
     "id": "m2-g09-fsa02",
     "type": "short",
     "instruction": "괄호 안의 말을 알맞은 모양으로 바꿔 빈칸에 쓰세요.",
     "text": "The students were ___ by the difficult question. (confuse)",
     "answers": [
      "confused"
     ],
     "explanation": "학생들이 혼란을 느낀 것이라 과거분사 confused예요.",
     "trap": "confusing 쓰기"
    },
    {
     "id": "m2-g09-fsa03",
     "type": "short",
     "instruction": "괄호 안의 말을 알맞은 모양으로 바꿔 빈칸에 쓰세요.",
     "text": "The tickets ___ online are cheaper. (sell)",
     "answers": [
      "sold"
     ],
     "explanation": "표는 '팔리는' 것이라 과거분사 sold가 뒤에서 꾸며요.",
     "trap": "selling, selled 쓰기"
    },
    {
     "id": "m2-g09-fsa04",
     "type": "short",
     "instruction": "괄호 안의 말을 알맞은 모양으로 바꿔 빈칸에 쓰세요.",
     "text": "The man ___ his dog in the park says hello to me every morning. (walk)",
     "answers": [
      "walking"
     ],
     "explanation": "'개를 산책시키는' 남자라서 현재분사 walking이에요. 문장의 동사는 says예요.",
     "trap": "walks, walked 쓰기"
    },
    {
     "id": "m2-g09-fwr01",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "그 놀라운 소식은 모두를 기쁘게 했다.",
     "hint": "surprising, news, make, everyone, happy",
     "modelAnswers": [
      "The surprising news made everyone happy.",
      "The surprising news made everybody happy."
     ],
     "explanation": "소식이 놀라움을 주니 surprising이에요. make + 목적어 + 형용사(happy)예요.",
     "trap": "surprised news, made everyone happily 쓰기"
    },
    {
     "id": "m2-g09-fwr02",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "버스를 기다리는 사람들이 많았다.",
     "hint": "There, many people, wait for the bus",
     "modelAnswers": [
      "There were many people waiting for the bus.",
      "There were a lot of people waiting for the bus.",
      "Many people were waiting for the bus."
     ],
     "explanation": "'버스를 기다리는' 사람들은 현재분사 waiting이 뒤에서 꾸며요. 복수라 There were예요.",
     "trap": "There was, people waited for 쓰기"
    },
    {
     "id": "m2-g09-fwr03",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "그는 깨진 컵을 조심스럽게 집어 들었다.",
     "hint": "carefully, pick up, broken cup",
     "modelAnswers": [
      "He carefully picked up the broken cup.",
      "He picked up the broken cup carefully.",
      "He carefully picked the broken cup up."
     ],
     "explanation": "컵은 '깨진' 것이라 과거분사 broken이 명사 앞에서 꾸며요.",
     "trap": "breaking cup, broke cup 쓰기"
    },
    {
     "id": "m2-g09-fwr04",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "나는 그 지루한 영화를 보다가 잠이 들었다.",
     "hint": "fall asleep, while, watch, boring movie",
     "modelAnswers": [
      "I fell asleep while I was watching the boring movie.",
      "I fell asleep while watching the boring movie.",
      "I fell asleep during the boring movie.",
      "While I was watching the boring movie, I fell asleep."
     ],
     "explanation": "영화가 지루함을 주니 boring이에요. '보는 동안'은 while I was watching이에요.",
     "trap": "the bored movie, while the movie 쓰기"
    }
   ]
  },
  "m2-g10": {
   "unitId": "m2-g10",
   "level": "final",
   "grade": "중2",
   "title": "간접의문문 · 종합",
   "questions": [
    {
     "id": "m2-g10-fmc01",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "I don't know how long she ___ in Korea.",
     "options": [
      "has she lived",
      "has lived",
      "did she live",
      "have lived"
     ],
     "answer": 1,
     "explanation": "간접의문문은 의문사 + 주어 + 동사 순서예요. 기간을 말하니 현재완료 has lived예요.",
     "trap": "의문문 순서 has she lived 그대로 쓰기"
    },
    {
     "id": "m2-g10-fmc02",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "Nobody knows who ___ the light on.",
     "options": [
      "did leave",
      "left",
      "did left",
      "does left"
     ],
     "answer": 1,
     "explanation": "의문사(who)가 주어이면 순서 그대로 쓰고, 과거라서 left예요.",
     "trap": "did를 넣어 묻기"
    },
    {
     "id": "m2-g10-fmc03",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "I'm going to ask Mr. Kim ___ we have a test tomorrow.",
     "options": [
      "what",
      "that",
      "if",
      "who"
     ],
     "answer": 2,
     "explanation": "의문사가 없는 '~인지'는 if(또는 whether)예요.",
     "trap": "ask 뒤에 that 쓰기"
    },
    {
     "id": "m2-g10-fmc04",
     "type": "mc",
     "instruction": "다음 중 어법상 틀린 문장을 고르세요.",
     "text": "",
     "options": [
      "Tell me how much this jacket costs.",
      "I wonder where did she buy that hat.",
      "Guess who my favorite singer is.",
      "I don't know if he has finished his work."
     ],
     "answer": 1,
     "explanation": "간접의문문에서는 did를 빼고 where she bought로 써요.",
     "trap": "의문문 순서 where did she buy 그대로 쓰기"
    },
    {
     "id": "m2-g10-fmc05",
     "type": "mc",
     "instruction": "다음 중 어법상 올바른 문장을 고르세요.",
     "text": "",
     "options": [
      "Do you know which older is, this temple or that palace?",
      "Do you know which is more old, this temple or that palace?",
      "Do you know which is older, this temple or that palace?",
      "Do you know which does older, this temple or that palace?"
     ],
     "answer": 2,
     "explanation": "which가 주어라서 순서 그대로 which is older예요. old의 비교급은 older예요.",
     "trap": "의문사 뒤에 순서를 바꾸기, more old 쓰기"
    },
    {
     "id": "m2-g10-fmc06",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "I'd like to know how often ___.",
     "options": [
      "you exercise",
      "do you exercise",
      "you exercises",
      "exercise you"
     ],
     "answer": 0,
     "explanation": "how often(얼마나 자주)이 함께 앞에 오고 주어 + 동사(you exercise) 순서예요.",
     "trap": "do를 남기기, 주어와 동사 순서 바꾸기"
    },
    {
     "id": "m2-g10-fmc07",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "I can't decide which bag ___ on the trip.",
     "options": [
      "should I take",
      "I take should",
      "to taking",
      "I should take"
     ],
     "answer": 3,
     "explanation": "간접의문문이라 which bag + 주어 + should + 동사원형 순서예요. which bag to take로도 써요.",
     "trap": "의문문 순서 should I take 그대로 쓰기"
    },
    {
     "id": "m2-g10-fmc08",
     "type": "mc",
     "instruction": "두 문장을 한 문장으로 바르게 나타낸 것을 고르세요.\nI want to know. + Why was Minji absent yesterday?",
     "text": "",
     "options": [
      "I want to know why was Minji absent yesterday.",
      "I want to know why Minji was absent yesterday.",
      "I want to know why Minji is absent yesterday.",
      "I want to know why Minji did absent yesterday."
     ],
     "answer": 1,
     "explanation": "의문사 + 주어 + 동사 순서로 why Minji was예요. yesterday라서 was예요.",
     "trap": "의문문 순서 그대로 두기, 시제 바꾸기"
    },
    {
     "id": "m2-g10-fmc09",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "Do you know when this tower ___?",
     "options": [
      "did build",
      "was it built",
      "was built",
      "built"
     ],
     "answer": 2,
     "explanation": "탑은 '지어진' 것이라 수동태 was built, 간접의문문이라 주어 + 동사 순서예요.",
     "trap": "능동태 built, 의문문 순서 was it built 쓰기"
    },
    {
     "id": "m2-g10-fmc10",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "Could you tell me ___?",
     "options": [
      "what is your phone number",
      "what your phone number is",
      "what your phone number",
      "your phone number what is"
     ],
     "answer": 1,
     "explanation": "간접의문문은 what + 주어(your phone number) + 동사(is) 순서예요.",
     "trap": "의문문 순서 what is your phone number 그대로 쓰기"
    },
    {
     "id": "m2-g10-fmc11",
     "type": "mc",
     "instruction": "if가 '~인지'의 뜻으로 쓰인 것을 고르세요.",
     "text": "",
     "options": [
      "If you are hungry, eat this sandwich.",
      "We'll go out if it stops raining.",
      "I asked her if she was hungry.",
      "If I see him, I'll tell him."
     ],
     "answer": 2,
     "explanation": "asked 뒤의 if는 '~인지'예요. 나머지는 '만약 ~하면'(조건)이에요.",
     "trap": "if는 늘 '만약'이라고 생각하기"
    },
    {
     "id": "m2-g10-fmc12",
     "type": "mc",
     "instruction": "빈칸에 알맞은 말을 고르세요.",
     "text": "Do you know how many students ___ in our school?",
     "options": [
      "are there",
      "there is",
      "there are",
      "is there"
     ],
     "answer": 2,
     "explanation": "how many students가 함께 앞에 오고 there are(주어 + 동사 순서)가 와요. 복수라 are예요.",
     "trap": "의문문 순서 are there 그대로 쓰기"
    },
    {
     "id": "m2-g10-fsa01",
     "type": "short",
     "instruction": "의문문을 간접의문문으로 바꿀 때 빈칸에 알맞은 말을 쓰세요.",
     "text": "Where did you find my keys?\n→ Tell me where you ___ my keys.",
     "answers": [
      "found"
     ],
     "explanation": "간접의문문에서는 did를 빼고 동사를 과거형 found로 써요.",
     "trap": "find, did find 쓰기"
    },
    {
     "id": "m2-g10-fsa02",
     "type": "short",
     "instruction": "의문문을 간접의문문으로 바꿀 때 빈칸에 알맞은 말을 쓰세요.",
     "text": "Has he finished the report?\n→ I wonder ___ he has finished the report.",
     "answers": [
      "if",
      "whether"
     ],
     "explanation": "의문사가 없는 의문문은 if(또는 whether)로 이어요.",
     "trap": "that이나 what 쓰기"
    },
    {
     "id": "m2-g10-fsa03",
     "type": "short",
     "instruction": "괄호 안의 말을 알맞은 모양으로 바꿔 빈칸에 쓰세요.",
     "text": "Do you know who that tall man ___? (be, 현재)",
     "answers": [
      "is"
     ],
     "explanation": "간접의문문은 who + 주어(that tall man) + 동사(is) 순서예요.",
     "trap": "who is that tall man 순서로 생각해 빈칸을 비우기"
    },
    {
     "id": "m2-g10-fsa04",
     "type": "short",
     "instruction": "괄호 안의 말을 알맞은 모양으로 바꿔 빈칸에 쓰세요.",
     "text": "Let me check how much sugar we ___. (need, 현재)",
     "answers": [
      "need"
     ],
     "explanation": "how much sugar가 함께 앞에 오고 주어 we + 동사 need가 와요.",
     "trap": "do we need처럼 do 넣기"
    },
    {
     "id": "m2-g10-fwr01",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "나는 그가 지금 무엇을 하고 있는지 궁금하다.",
     "hint": "wonder, what, do, now",
     "modelAnswers": [
      "I wonder what he is doing now.",
      "I wonder what he's doing now."
     ],
     "explanation": "간접의문문은 what + 주어 + 동사 순서예요. 지금 하고 있는 일이라 is doing이에요.",
     "trap": "what is he doing 순서 그대로 쓰기"
    },
    {
     "id": "m2-g10-fwr02",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "나는 그 축제가 어디에서 열리는지 궁금하다.",
     "hint": "wonder, where, the festival, hold",
     "modelAnswers": [
      "I wonder where the festival is held.",
      "I wonder where the festival will be held."
     ],
     "explanation": "축제는 '열리는' 것이라 수동태 is held예요. where + 주어 + 동사 순서예요.",
     "trap": "where is the festival held 순서, holds 쓰기"
    },
    {
     "id": "m2-g10-fwr03",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "그가 그 시험에 합격했는지 나에게 알려 줘.",
     "hint": "Let me know, if, pass the test",
     "modelAnswers": [
      "Let me know if he passed the test.",
      "Let me know whether he passed the test.",
      "Tell me if he passed the test.",
      "Tell me whether he passed the test."
     ],
     "explanation": "'~인지'는 if(또는 whether) + 주어 + 동사예요. 지난 일이라 passed예요.",
     "trap": "if did he pass 쓰기"
    },
    {
     "id": "m2-g10-fwr04",
     "type": "writing",
     "instruction": "우리말과 같은 뜻이 되도록 주어진 말을 이용해 영어 문장을 쓰세요.",
     "korean": "너는 이 근처에 좋은 식당이 있는지 아니?",
     "hint": "Do you know, if, there, a good restaurant, near here",
     "modelAnswers": [
      "Do you know if there is a good restaurant near here?",
      "Do you know whether there is a good restaurant near here?",
      "Do you know if there's a good restaurant near here?",
      "Do you know if there is a good restaurant around here?"
     ],
     "explanation": "'~이 있는지'는 if there is 순서예요. 문장 전체가 의문문이라 물음표를 붙여요.",
     "trap": "if is there 순서로 쓰기"
    }
   ]
  }
 }
};
