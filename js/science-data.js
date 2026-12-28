// science-data.js — 과학 자료(science/*.json)를 묶은 파일. 손으로 고치지 마세요
// 과학 자료를 고쳤으면 저장소 맨 위 폴더에서 다시 만든다: python3 tools/build_science_data.py
// PC 파일(file://)에서도 열리게 fetch 대신 <script>로 읽는다 (docs/science/S1_OVERVIEW.md 6장)
window.SCIENCE_BANK = {
 "index": {
  "version": 1,
  "subject": "science",
  "grade": "중2",
  "book": "과학2",
  "textbook": {
   "publisher": "동아출판",
   "author": "김호련",
   "curriculum": "2022 개정",
   "matched": false,
   "note": "동아출판 차례 미확인. 2022 개정 과학2 공통 8대단원과, 다른 출판사(비상) 과학2의 중단원 이름을 기준으로 함. 교과서를 받으면 textbookOrder, textbookTitle, textbookPages를 채운다."
  },
  "testPlan": {
   "lesson": {
    "mc": 3,
    "ox": 1,
    "short": 1
   },
   "chapter": {
    "mc": 7,
    "ox": 1,
    "short": 2
   }
  },
  "passRate": {
   "lesson": 1.0,
   "chapter": 0.8
  },
  "units": [
   {
    "id": "s2-1",
    "order": 1,
    "title": "물질의 특성",
    "textbookOrder": null,
    "chapters": [
     {
      "id": "s2-1-1",
      "order": 1,
      "title": "물질의 특성",
      "textbookTitle": null,
      "textbookPages": null,
      "lessons": [
       {
        "id": "s2-1-1-l1",
        "order": 1,
        "title": "순물질과 혼합물, 녹는점과 끓는점",
        "file": "s2-1-1-l1.json",
        "status": "ready"
       },
       {
        "id": "s2-1-1-l2",
        "order": 2,
        "title": "밀도",
        "file": "s2-1-1-l2.json",
        "status": "ready"
       },
       {
        "id": "s2-1-1-l3",
        "order": 3,
        "title": "용해도",
        "file": "s2-1-1-l3.json",
        "status": "ready"
       }
      ]
     },
     {
      "id": "s2-1-2",
      "order": 2,
      "title": "혼합물의 분리",
      "textbookTitle": null,
      "textbookPages": null,
      "lessons": [
       {
        "id": "s2-1-2-l1",
        "order": 1,
        "title": "끓는점 차로 분리하기(증류)",
        "file": "s2-1-2-l1.json",
        "status": "ready"
       },
       {
        "id": "s2-1-2-l2",
        "order": 2,
        "title": "밀도 차로 분리하기",
        "file": "s2-1-2-l2.json",
        "status": "ready"
       },
       {
        "id": "s2-1-2-l3",
        "order": 3,
        "title": "용해도 차로 분리하기(거름·재결정)",
        "file": "s2-1-2-l3.json",
        "status": "ready"
       }
      ]
     }
    ]
   },
   {
    "id": "s2-2",
    "order": 2,
    "title": "지권의 변화",
    "textbookOrder": null,
    "chapters": [
     {
      "id": "s2-2-1",
      "order": 1,
      "title": "지권의 구성",
      "textbookTitle": null,
      "textbookPages": null,
      "lessons": [
       {
        "id": "s2-2-1-l3",
        "order": 1,
        "title": "지구계의 구성 요소",
        "file": "s2-2-1-l3.json",
        "status": "ready"
       },
       {
        "id": "s2-2-1-l1",
        "order": 2,
        "title": "지구 내부 구조",
        "file": "s2-2-1-l1.json",
        "status": "ready"
       },
       {
        "id": "s2-2-1-l2",
        "order": 3,
        "title": "광물과 광물 구별",
        "file": "s2-2-1-l2.json",
        "status": "ready"
       }
      ]
     },
     {
      "id": "s2-2-2",
      "order": 2,
      "title": "암석의 종류와 순환",
      "textbookTitle": null,
      "textbookPages": null,
      "lessons": [
       {
        "id": "s2-2-2-l1",
        "order": 1,
        "title": "화성암",
        "file": "s2-2-2-l1.json",
        "status": "ready"
       },
       {
        "id": "s2-2-2-l2",
        "order": 2,
        "title": "퇴적암과 변성암",
        "file": "s2-2-2-l2.json",
        "status": "ready"
       },
       {
        "id": "s2-2-2-l3",
        "order": 3,
        "title": "암석의 순환",
        "file": "s2-2-2-l3.json",
        "status": "ready"
       },
       {
        "id": "s2-2-2-l4",
        "order": 4,
        "title": "풍화와 토양, 암석의 쓰임",
        "file": "s2-2-2-l4.json",
        "status": "ready"
       }
      ]
     },
     {
      "id": "s2-2-3",
      "order": 3,
      "title": "대륙 이동과 판의 경계",
      "textbookTitle": null,
      "textbookPages": null,
      "lessons": [
       {
        "id": "s2-2-3-l1",
        "order": 1,
        "title": "대륙 이동설과 증거",
        "file": "s2-2-3-l1.json",
        "status": "ready"
       },
       {
        "id": "s2-2-3-l2",
        "order": 2,
        "title": "판과 판의 경계",
        "file": "s2-2-3-l2.json",
        "status": "ready"
       },
       {
        "id": "s2-2-3-l3",
        "order": 3,
        "title": "화산대와 지진대",
        "file": "s2-2-3-l3.json",
        "status": "ready"
       }
      ]
     }
    ]
   },
   {
    "id": "s2-3",
    "order": 3,
    "title": "빛과 파동",
    "textbookOrder": null,
    "chapters": [
     {
      "id": "s2-3-1",
      "order": 1,
      "title": "빛",
      "textbookTitle": null,
      "textbookPages": null,
      "lessons": [
       {
        "id": "s2-3-1-l1",
        "order": 1,
        "title": "빛의 합성과 물체의 색",
        "file": "s2-3-1-l1.json",
        "status": "ready"
       },
       {
        "id": "s2-3-1-l2",
        "order": 2,
        "title": "빛의 반사와 평면거울",
        "file": "s2-3-1-l2.json",
        "status": "ready"
       },
       {
        "id": "s2-3-1-l3",
        "order": 3,
        "title": "빛의 굴절과 렌즈",
        "file": "s2-3-1-l3.json",
        "status": "ready"
       }
      ]
     },
     {
      "id": "s2-3-2",
      "order": 2,
      "title": "파동",
      "textbookTitle": null,
      "textbookPages": null,
      "lessons": [
       {
        "id": "s2-3-2-l1",
        "order": 1,
        "title": "파동의 발생과 표현",
        "file": "s2-3-2-l1.json",
        "status": "ready"
       },
       {
        "id": "s2-3-2-l2",
        "order": 2,
        "title": "소리의 세 요소",
        "file": "s2-3-2-l2.json",
        "status": "ready"
       }
      ]
     }
    ]
   },
   {
    "id": "s2-4",
    "order": 4,
    "title": "물질의 구성",
    "textbookOrder": null,
    "chapters": [
     {
      "id": "s2-4-1",
      "order": 1,
      "title": "원소와 화합물",
      "textbookTitle": null,
      "textbookPages": null,
      "lessons": [
       {
        "id": "s2-4-1-l1",
        "order": 1,
        "title": "원소와 화합물",
        "file": "s2-4-1-l1.json",
        "status": "ready"
       },
       {
        "id": "s2-4-1-l2",
        "order": 2,
        "title": "원소 기호와 화학식",
        "file": "s2-4-1-l2.json",
        "status": "ready"
       }
      ]
     },
     {
      "id": "s2-4-2",
      "order": 2,
      "title": "물질의 구성 입자",
      "textbookTitle": null,
      "textbookPages": null,
      "lessons": [
       {
        "id": "s2-4-2-l1",
        "order": 1,
        "title": "원자와 원자 모형",
        "file": "s2-4-2-l1.json",
        "status": "ready"
       },
       {
        "id": "s2-4-2-l4",
        "order": 2,
        "title": "주기율표와 원소의 성질",
        "file": "s2-4-2-l4.json",
        "status": "ready"
       },
       {
        "id": "s2-4-2-l2",
        "order": 3,
        "title": "분자와 화학식",
        "file": "s2-4-2-l2.json",
        "status": "ready"
       },
       {
        "id": "s2-4-2-l3",
        "order": 4,
        "title": "이온과 이온식",
        "file": "s2-4-2-l3.json",
        "status": "ready"
       }
      ]
     }
    ]
   },
   {
    "id": "s2-5",
    "order": 5,
    "title": "식물과 에너지",
    "textbookOrder": null,
    "chapters": [
     {
      "id": "s2-5-1",
      "order": 1,
      "title": "광합성과 에너지",
      "textbookTitle": null,
      "textbookPages": null,
      "lessons": [
       {
        "id": "s2-5-1-l1",
        "order": 1,
        "title": "광합성의 재료와 산물",
        "file": "s2-5-1-l1.json",
        "status": "ready"
       },
       {
        "id": "s2-5-1-l2",
        "order": 2,
        "title": "광합성에 영향을 주는 조건",
        "file": "s2-5-1-l2.json",
        "status": "ready"
       },
       {
        "id": "s2-5-1-l3",
        "order": 3,
        "title": "잎의 구조와 기체의 출입",
        "file": "s2-5-1-l3.json",
        "status": "ready"
       }
      ]
     },
     {
      "id": "s2-5-2",
      "order": 2,
      "title": "식물의 호흡과 에너지",
      "textbookTitle": null,
      "textbookPages": null,
      "lessons": [
       {
        "id": "s2-5-2-l1",
        "order": 1,
        "title": "식물의 호흡",
        "file": "s2-5-2-l1.json",
        "status": "ready"
       },
       {
        "id": "s2-5-2-l2",
        "order": 2,
        "title": "광합성과 호흡 비교",
        "file": "s2-5-2-l2.json",
        "status": "ready"
       },
       {
        "id": "s2-5-2-l3",
        "order": 3,
        "title": "양분의 이동과 저장",
        "file": "s2-5-2-l3.json",
        "status": "ready"
       }
      ]
     }
    ]
   },
   {
    "id": "s2-6",
    "order": 6,
    "title": "동물과 에너지",
    "textbookOrder": null,
    "chapters": [
     {
      "id": "s2-6-1",
      "order": 1,
      "title": "에너지원의 흡수",
      "textbookTitle": null,
      "textbookPages": null,
      "lessons": [
       {
        "id": "s2-6-1-l1",
        "order": 1,
        "title": "영양소와 검출 반응",
        "file": "s2-6-1-l1.json",
        "status": "ready"
       },
       {
        "id": "s2-6-1-l2",
        "order": 2,
        "title": "소화 기관과 소화 효소",
        "file": "s2-6-1-l2.json",
        "status": "ready"
       },
       {
        "id": "s2-6-1-l3",
        "order": 3,
        "title": "영양소의 흡수",
        "file": "s2-6-1-l3.json",
        "status": "ready"
       }
      ]
     },
     {
      "id": "s2-6-2",
      "order": 2,
      "title": "에너지원의 운반",
      "textbookTitle": null,
      "textbookPages": null,
      "lessons": [
       {
        "id": "s2-6-2-l1",
        "order": 1,
        "title": "심장과 혈관",
        "file": "s2-6-2-l1.json",
        "status": "ready"
       },
       {
        "id": "s2-6-2-l2",
        "order": 2,
        "title": "혈액과 혈액 순환",
        "file": "s2-6-2-l2.json",
        "status": "ready"
       }
      ]
     },
     {
      "id": "s2-6-3",
      "order": 3,
      "title": "세포호흡과 에너지",
      "textbookTitle": null,
      "textbookPages": null,
      "lessons": [
       {
        "id": "s2-6-3-l1",
        "order": 1,
        "title": "호흡 기관과 호흡 운동",
        "file": "s2-6-3-l1.json",
        "status": "ready"
       },
       {
        "id": "s2-6-3-l2",
        "order": 2,
        "title": "배설",
        "file": "s2-6-3-l2.json",
        "status": "ready"
       },
       {
        "id": "s2-6-3-l3",
        "order": 3,
        "title": "세포호흡과 기관계의 협력",
        "file": "s2-6-3-l3.json",
        "status": "ready"
       }
      ]
     }
    ]
   },
   {
    "id": "s2-7",
    "order": 7,
    "title": "전기와 자기",
    "textbookOrder": null,
    "chapters": [
     {
      "id": "s2-7-1",
      "order": 1,
      "title": "전기의 발생",
      "textbookTitle": null,
      "textbookPages": null,
      "lessons": [
       {
        "id": "s2-7-1-l1",
        "order": 1,
        "title": "마찰 전기",
        "file": "s2-7-1-l1.json",
        "status": "ready"
       },
       {
        "id": "s2-7-1-l2",
        "order": 2,
        "title": "정전기 유도와 검전기",
        "file": "s2-7-1-l2.json",
        "status": "ready"
       }
      ]
     },
     {
      "id": "s2-7-2",
      "order": 2,
      "title": "전기 회로와 에너지",
      "textbookTitle": null,
      "textbookPages": null,
      "lessons": [
       {
        "id": "s2-7-2-l1",
        "order": 1,
        "title": "전류·전압·저항(옴의 법칙)",
        "file": "s2-7-2-l1.json",
        "status": "ready"
       },
       {
        "id": "s2-7-2-l2",
        "order": 2,
        "title": "저항의 직렬·병렬 연결",
        "file": "s2-7-2-l2.json",
        "status": "ready"
       },
       {
        "id": "s2-7-2-l3",
        "order": 3,
        "title": "전기 에너지와 전력",
        "file": "s2-7-2-l3.json",
        "status": "ready"
       }
      ]
     },
     {
      "id": "s2-7-3",
      "order": 3,
      "title": "전류의 자기 작용",
      "textbookTitle": null,
      "textbookPages": null,
      "lessons": [
       {
        "id": "s2-7-3-l1",
        "order": 1,
        "title": "자기장과 전류가 만드는 자기장",
        "file": "s2-7-3-l1.json",
        "status": "ready"
       },
       {
        "id": "s2-7-3-l2",
        "order": 2,
        "title": "자기장 속 전류가 받는 힘과 전동기",
        "file": "s2-7-3-l2.json",
        "status": "ready"
       }
      ]
     }
    ]
   },
   {
    "id": "s2-8",
    "order": 8,
    "title": "별과 우주",
    "textbookOrder": null,
    "chapters": [
     {
      "id": "s2-8-1",
      "order": 1,
      "title": "별",
      "textbookTitle": null,
      "textbookPages": null,
      "lessons": [
       {
        "id": "s2-8-1-l1",
        "order": 1,
        "title": "별까지의 거리(연주 시차)",
        "file": "s2-8-1-l1.json",
        "status": "ready"
       },
       {
        "id": "s2-8-1-l2",
        "order": 2,
        "title": "별의 밝기와 등급",
        "file": "s2-8-1-l2.json",
        "status": "ready"
       },
       {
        "id": "s2-8-1-l3",
        "order": 3,
        "title": "별의 색과 표면 온도",
        "file": "s2-8-1-l3.json",
        "status": "ready"
       }
      ]
     },
     {
      "id": "s2-8-2",
      "order": 2,
      "title": "우리은하와 우주 탐사",
      "textbookTitle": null,
      "textbookPages": null,
      "lessons": [
       {
        "id": "s2-8-2-l1",
        "order": 1,
        "title": "우리은하와 성단·성운",
        "file": "s2-8-2-l1.json",
        "status": "ready"
       },
       {
        "id": "s2-8-2-l2",
        "order": 2,
        "title": "팽창하는 우주",
        "file": "s2-8-2-l2.json",
        "status": "ready"
       },
       {
        "id": "s2-8-2-l3",
        "order": 3,
        "title": "우주 탐사",
        "file": "s2-8-2-l3.json",
        "status": "ready"
       }
      ]
     }
    ]
   }
  ]
 },
 "lessons": {
  "s2-1-1-l1": {
   "id": "s2-1-1-l1",
   "subject": "science",
   "grade": "중2",
   "book": "과학2",
   "unit": {
    "id": "s2-1",
    "order": 1,
    "title": "물질의 특성"
   },
   "chapter": {
    "id": "s2-1-1",
    "order": 1,
    "title": "물질의 특성"
   },
   "order": 1,
   "title": "순물질과 혼합물, 녹는점과 끓는점",
   "goals": [
    "순물질과 혼합물을 구별할 수 있다.",
    "물질의 특성이 무엇인지 말할 수 있다.",
    "가열 곡선에서 녹는점과 끓는점을 찾을 수 있다."
   ],
   "testPlan": {
    "mc": 3,
    "ox": 1,
    "short": 1
   },
   "cards": [
    {
     "id": "s2-1-1-l1-c1",
     "title": "순물질과 혼합물",
     "star": 3,
     "blocks": [
      {
       "type": "key",
       "star": true,
       "text": "**순물질**: ==한 가지 물질로만== 이루어진 물질 (예: 물, 산소, 금, 염화 나트륨)"
      },
      {
       "type": "key",
       "star": true,
       "text": "**혼합물**: ==두 가지 이상의 물질이 섞여== 있는 물질 (예: 공기, 소금물, 설탕물, 흙탕물)"
      },
      {
       "type": "figure",
       "src": "science/img/s2-1-1-classify.svg",
       "alt": "물질을 순물질과 혼합물로 나누고, 혼합물을 균일 혼합물과 불균일 혼합물로 나눈 그림",
       "caption": "물질의 분류"
      },
      {
       "type": "key",
       "star": false,
       "text": "혼합물 속 물질들은 섞여 있어도 **각자의 성질을 그대로** 가져요. 그래서 나중에 다시 나눌 수 있어요(혼합물의 분리)."
      },
      {
       "type": "tip",
       "kind": "구분",
       "title": "이름에 '물'이 있다고 순물질이 아니에요",
       "text": "소금물 = 소금 + 물, 설탕물 = 설탕 + 물. 이렇게 **'○○ + 물'로 쪼개지면 혼합물**이에요. 공기도 질소 + 산소 + … 가 섞인 혼합물!"
      },
      {
       "type": "mistake",
       "wrong": "소금물은 투명하고 한 가지처럼 보이니까 순물질이다.",
       "right": "소금물은 소금과 물이 고르게 섞인 균일 혼합물이다.",
       "why": "눈으로 한 가지처럼 보여도, 섞인 물질이 두 가지 이상이면 혼합물이에요."
      },
      {
       "type": "more",
       "title": "더 알아보기",
       "text": "골고루 섞인 혼합물은 **균일 혼합물**(소금물, 공기), 고르지 않게 섞인 혼합물은 **불균일 혼합물**(흙탕물, 화강암)이라고 해요."
      }
     ]
    },
    {
     "id": "s2-1-1-l1-c2",
     "title": "물질의 특성",
     "star": 3,
     "blocks": [
      {
       "type": "key",
       "star": true,
       "text": "**물질의 특성**: 그 물질만 가진 고유한 성질. ==물질의 양에 관계없이 일정==해서 물질을 **구별**하는 데 쓸 수 있어요."
      },
      {
       "type": "table",
       "head": [
        "물질의 특성 ⭕",
        "물질의 특성 ❌"
       ],
       "rows": [
        [
         "겉보기 성질(색, 냄새, 맛, 촉감)",
         "질량"
        ],
        [
         "녹는점(어는점)",
         "부피"
        ],
        [
         "끓는점",
         "길이, 모양"
        ],
        [
         "밀도",
         "온도"
        ],
        [
         "용해도",
         ""
        ]
       ]
      },
      {
       "type": "exam",
       "text": "질량과 부피는 물질의 특성이 **아니에요**. 그런데 질량 ÷ 부피인 **밀도는 물질의 특성**이에요. 시험에 자주 나오는 함정이에요."
      },
      {
       "type": "tip",
       "kind": "암기",
       "title": "특성 4총사: 녹·끓·밀·용",
       "text": "**녹**는점, **끓**는점, **밀**도, **용**해도. \"녹끓밀용\"을 소리 내어 세 번! 양을 바꿔도 안 변하는 것들이에요."
      },
      {
       "type": "mistake",
       "wrong": "물 10 g과 물 100 g은 질량이 다르니까 다른 물질이다.",
       "right": "둘 다 물이다. 끓는점·밀도 같은 특성이 같다.",
       "why": "질량은 양에 따라 바뀌어서 물질을 구별하는 데 쓸 수 없어요."
      }
     ]
    },
    {
     "id": "s2-1-1-l1-c3",
     "title": "녹는점과 어는점",
     "star": 3,
     "blocks": [
      {
       "type": "key",
       "star": true,
       "text": "**녹는점**: 고체가 녹아 액체가 될 때 온도가 일정하게 유지되는 온도. **어는점**: 액체가 얼어 고체가 될 때의 온도. ==같은 물질이면 녹는점 = 어는점=="
      },
      {
       "type": "figure",
       "src": "science/img/s2-1-1-heating-curve.svg",
       "alt": "고체를 가열할 때 온도 변화 그래프. 녹는 동안과 끓는 동안 온도가 일정한 평평한 구간이 있다",
       "caption": "가열 곡선"
      },
      {
       "type": "key",
       "star": true,
       "text": "녹는 동안(그래프의 평평한 구간)은 열을 계속 받아도 ==온도가 일정==해요. 받은 열이 **상태를 바꾸는 데** 쓰이기 때문이에요."
      },
      {
       "type": "figure",
       "src": "science/img/s2-1-1-amount.svg",
       "alt": "같은 물질 A(적은 양)와 B(많은 양)의 가열 곡선. 평평한 구간의 높이는 같고 B가 더 늦게 시작해 더 길다",
       "caption": "양이 달라도 녹는점은 같다"
      },
      {
       "type": "tip",
       "kind": "이해",
       "title": "그래프 읽는 법: 높이는 이름표, 길이는 양",
       "text": "평평한 칸의 **높이(온도)**가 같으면 **같은 물질**이에요. 평평한 칸의 **길이(시간)**는 물질의 **양**을 알려 줘요. 길수록 양이 많아요(같은 불꽃으로 가열할 때)."
      },
      {
       "type": "exam",
       "text": "가열 곡선 여러 개를 주고 **같은 물질을 고르는** 문제가 단골이에요. 평평한 구간의 높이만 비교하세요."
      },
      {
       "type": "key",
       "star": false,
       "text": "물의 녹는점(어는점)은 0 ℃예요(1기압)."
      }
     ]
    },
    {
     "id": "s2-1-1-l1-c4",
     "title": "끓는점",
     "star": 3,
     "blocks": [
      {
       "type": "key",
       "star": true,
       "text": "**끓는점**: 액체가 끓어 기체가 될 때 온도가 일정하게 유지되는 온도. 물질마다 달라요. (1기압에서 물 100 ℃, 에탄올 78 ℃)"
      },
      {
       "type": "key",
       "star": true,
       "text": "양이 많으면 끓는점에 **늦게 도달**할 뿐, ==끓는점은 같아요=="
      },
      {
       "type": "key",
       "star": true,
       "text": "==외부 압력이 높으면 끓는점이 높아지고, 낮으면 낮아져요==. 압력솥 안은 압력이 높아 물이 100 ℃보다 높은 온도에서 끓어 밥이 빨리 돼요. 높은 산은 압력이 낮아 물이 100 ℃보다 낮은 온도에서 끓어 밥이 설익어요."
      },
      {
       "type": "tip",
       "kind": "암기",
       "title": "압력과 끓는점은 같은 방향",
       "text": "압력 ↑ → 끓는점 ↑, 압력 ↓ → 끓는점 ↓. \"**압력솥은 뜨겁게, 산꼭대기는 미지근하게**\"로 기억해요."
      },
      {
       "type": "figure",
       "src": "science/img/s2-1-1-salt-water.svg",
       "alt": "물은 100도에서 온도가 일정하고, 소금물은 100도보다 높은 온도에서 끓기 시작해 온도가 계속 조금씩 올라가는 그래프",
       "caption": "물(순물질)과 소금물(혼합물)"
      },
      {
       "type": "tip",
       "kind": "구분",
       "title": "평평하면 순물질, 비스듬하면 혼합물",
       "text": "순물질은 끓는 동안 온도가 **일정**(평평)하고, 혼합물은 끓는 동안 온도가 **계속 조금씩 올라가요**(비스듬). 그래프 모양만 보고도 구별할 수 있어요."
      },
      {
       "type": "photo",
       "status": "todo",
       "search": "pressure cooker",
       "alt": "압력솥 사진",
       "caption": "압력솥: 안쪽 압력이 높아 끓는점이 올라간다",
       "file": null,
       "src": null,
       "author": null,
       "license": null,
       "licenseUrl": null,
       "sourceUrl": null
      },
      {
       "type": "mistake",
       "wrong": "물을 많이 넣으면 끓는점이 높아진다.",
       "right": "물을 많이 넣으면 끓을 때까지 시간이 더 걸릴 뿐, 끓는점은 100 ℃로 같다.",
       "why": "끓는점은 물질의 특성이라 양과 상관없어요."
      }
     ]
    }
   ],
   "questions": [
    {
     "id": "s2-1-1-l1-mc01",
     "type": "mc",
     "instruction": "다음 중 순물질인 것을 고르세요.",
     "text": "",
     "options": [
      "공기",
      "소금물",
      "산소",
      "흙탕물",
      "설탕물"
     ],
     "answer": 2,
     "explanation": "산소는 한 가지 물질로만 이루어진 순물질이에요. 나머지는 두 가지 이상이 섞인 혼합물이에요.",
     "cardRef": "s2-1-1-l1-c1",
     "star": true
    },
    {
     "id": "s2-1-1-l1-mc02",
     "type": "mc",
     "instruction": "다음 중 혼합물이 아닌 것을 고르세요.",
     "text": "",
     "options": [
      "바닷물",
      "공기",
      "증류수",
      "흙탕물",
      "설탕물"
     ],
     "answer": 2,
     "explanation": "증류수는 물만 있는 순물질이에요.",
     "cardRef": "s2-1-1-l1-c1",
     "star": false
    },
    {
     "id": "s2-1-1-l1-mc03",
     "type": "mc",
     "instruction": "다음 중 물질의 특성이 아닌 것을 고르세요.",
     "text": "",
     "options": [
      "밀도",
      "끓는점",
      "질량",
      "용해도",
      "녹는점"
     ],
     "answer": 2,
     "explanation": "질량은 물질의 양에 따라 달라지므로 물질의 특성이 아니에요.",
     "cardRef": "s2-1-1-l1-c2",
     "star": true
    },
    {
     "id": "s2-1-1-l1-mc04",
     "type": "mc",
     "instruction": "그림은 액체 A, B, C를 같은 세기의 불꽃으로 가열할 때의 온도 변화예요. 같은 물질일 수 있는 것끼리 짝 지은 것을 고르세요.",
     "text": "",
     "options": [
      "A와 B",
      "A와 C",
      "B와 C",
      "A, B, C 모두",
      "같은 물질이 없다"
     ],
     "answer": 0,
     "explanation": "평평한 구간(끓는점)의 높이가 같은 A와 B가 같은 물질일 수 있어요. 길이가 다른 것은 양이 다르기 때문이에요.",
     "cardRef": "s2-1-1-l1-c3",
     "star": true,
     "figure": {
      "src": "science/img/s2-1-1-q-three-liquids.svg",
      "alt": "액체 A, B, C의 가열 곡선. A와 B는 평평한 구간의 높이가 같고 B가 더 길다. C는 더 높은 온도에서 평평하다"
     },
     "fixedOrder": true
    },
    {
     "id": "s2-1-1-l1-mc05",
     "type": "mc",
     "instruction": "그림은 액체 A, B, C를 같은 세기의 불꽃으로 가열할 때의 온도 변화예요. B의 평평한 구간이 A보다 긴 까닭을 고르세요. (단, A와 B는 같은 물질이다.)",
     "text": "",
     "options": [
      "B의 양이 A보다 많아서",
      "B의 끓는점이 A보다 높아서",
      "B가 혼합물이어서",
      "B를 더 센 불꽃으로 가열해서",
      "B의 밀도가 A보다 커서"
     ],
     "answer": 0,
     "explanation": "같은 물질이라도 양이 많으면 다 끓을 때까지 시간이 더 걸려 평평한 구간이 길어져요.",
     "cardRef": "s2-1-1-l1-c3",
     "star": false,
     "figure": {
      "src": "science/img/s2-1-1-q-three-liquids.svg",
      "alt": "액체 A, B, C의 가열 곡선"
     }
    },
    {
     "id": "s2-1-1-l1-mc06",
     "type": "mc",
     "instruction": "그림은 고체 물질을 가열할 때의 온도 변화예요. 고체와 액체가 함께 있는 구간을 고르세요.",
     "text": "",
     "options": [
      "(가)",
      "(나)",
      "(다)",
      "(라)",
      "(마)"
     ],
     "answer": 1,
     "explanation": "(나)는 녹는 동안이라 고체와 액체가 함께 있고 온도가 일정해요. (라)는 액체와 기체가 함께 있는 끓는 구간이에요.",
     "cardRef": "s2-1-1-l1-c3",
     "star": true,
     "figure": {
      "src": "science/img/s2-1-1-q-curve-parts.svg",
      "alt": "고체 가열 곡선을 (가)~(마) 다섯 구간으로 나눈 그래프"
     },
     "fixedOrder": true
    },
    {
     "id": "s2-1-1-l1-mc07",
     "type": "mc",
     "instruction": "<보기>에서 옳은 것만 있는 대로 고른 것을 고르세요.",
     "text": "",
     "options": [
      "ㄱ",
      "ㄴ",
      "ㄷ",
      "ㄱ, ㄴ",
      "ㄴ, ㄷ"
     ],
     "answer": 4,
     "explanation": "ㄱ: 양이 많아도 끓는점은 같아요. ㄴ: 압력이 낮으면 끓는점이 낮아져요. ㄷ: 같은 물질의 녹는점과 어는점은 같아요.",
     "cardRef": "s2-1-1-l1-c4",
     "star": true,
     "statements": [
      "ㄱ. 물의 양이 많을수록 물의 끓는점이 높아진다.",
      "ㄴ. 외부 압력이 낮아지면 물의 끓는점이 낮아진다.",
      "ㄷ. 같은 물질이면 녹는점과 어는점이 같다."
     ],
     "fixedOrder": true
    },
    {
     "id": "s2-1-1-l1-mc08",
     "type": "mc",
     "instruction": "그림은 물과 소금물을 가열할 때의 온도 변화예요. 소금물에 대한 설명으로 옳은 것을 고르세요.",
     "text": "",
     "options": [
      "100 ℃에서 끓기 시작한다.",
      "끓는 동안 온도가 일정하다.",
      "순물질이다.",
      "끓는 동안 온도가 계속 조금씩 올라간다.",
      "물보다 낮은 온도에서 끓기 시작한다."
     ],
     "answer": 3,
     "explanation": "소금물은 혼합물이라 100 ℃보다 높은 온도에서 끓기 시작하고, 끓는 동안 온도가 계속 조금씩 올라가요.",
     "cardRef": "s2-1-1-l1-c4",
     "star": true,
     "figure": {
      "src": "science/img/s2-1-1-salt-water.svg",
      "alt": "물과 소금물의 가열 곡선"
     }
    },
    {
     "id": "s2-1-1-l1-mc09",
     "type": "mc",
     "instruction": "압력솥으로 밥을 하면 빨리 되는 까닭을 고르세요.",
     "text": "",
     "options": [
      "솥 안의 압력이 높아 물의 끓는점이 높아지기 때문",
      "솥 안의 압력이 낮아 물의 끓는점이 낮아지기 때문",
      "물의 양이 줄어 끓는점이 높아지기 때문",
      "쌀의 녹는점이 낮아지기 때문",
      "물의 밀도가 작아지기 때문"
     ],
     "answer": 0,
     "explanation": "압력이 높으면 끓는점이 높아져서 물이 100 ℃보다 뜨거운 상태로 끓어요. 그래서 밥이 빨리 익어요.",
     "cardRef": "s2-1-1-l1-c4",
     "star": false
    },
    {
     "id": "s2-1-1-l1-ox01",
     "type": "ox",
     "instruction": "맞으면 O, 틀리면 X를 고르세요.",
     "text": "물 100 g의 끓는점은 물 10 g의 끓는점보다 높다.",
     "answer": false,
     "explanation": "양이 달라도 끓는점은 같아요. 많은 쪽이 끓을 때까지 시간이 더 걸릴 뿐이에요.",
     "cardRef": "s2-1-1-l1-c4",
     "star": true
    },
    {
     "id": "s2-1-1-l1-ox02",
     "type": "ox",
     "instruction": "맞으면 O, 틀리면 X를 고르세요.",
     "text": "같은 물질이면 녹는점과 어는점은 같다.",
     "answer": true,
     "explanation": "예를 들어 물은 0 ℃에서 녹고 0 ℃에서 얼어요.",
     "cardRef": "s2-1-1-l1-c3",
     "star": true
    },
    {
     "id": "s2-1-1-l1-ox03",
     "type": "ox",
     "instruction": "맞으면 O, 틀리면 X를 고르세요.",
     "text": "소금물은 투명해서 한 가지처럼 보이므로 순물질이다.",
     "answer": false,
     "explanation": "소금과 물이 섞인 균일 혼합물이에요.",
     "cardRef": "s2-1-1-l1-c1",
     "star": false
    },
    {
     "id": "s2-1-1-l1-sa01",
     "type": "short",
     "instruction": "빈칸에 알맞은 말을 쓰세요.",
     "text": "두 가지 이상의 물질이 섞여 있는 물질을 ___(이)라고 한다.",
     "answers": [
      "혼합물"
     ],
     "explanation": "섞여 있으면 혼합물, 한 가지면 순물질이에요.",
     "cardRef": "s2-1-1-l1-c1",
     "star": false
    },
    {
     "id": "s2-1-1-l1-sa02",
     "type": "short",
     "instruction": "빈칸에 알맞은 말을 쓰세요.",
     "text": "액체가 끓어 기체가 될 때 일정하게 유지되는 온도를 ___(이)라고 한다.",
     "answers": [
      "끓는점"
     ],
     "explanation": "물의 끓는점은 1기압에서 100 ℃예요.",
     "cardRef": "s2-1-1-l1-c4",
     "star": true
    },
    {
     "id": "s2-1-1-l1-sa03",
     "type": "short",
     "instruction": "빈칸에 알맞은 말을 쓰세요.",
     "text": "물질의 양에 관계없이 일정하여 물질을 구별하는 데 쓰는 성질을 물질의 ___(이)라고 한다.",
     "answers": [
      "특성",
      "물질의 특성"
     ],
     "explanation": "녹는점, 끓는점, 밀도, 용해도 등이 물질의 특성이에요.",
     "cardRef": "s2-1-1-l1-c2",
     "star": false
    }
   ],
   "review": {
    "status": "reviewed",
    "note": "Gemini·GPT 검토 (2026-12-23). 부모님 결정으로 mc05 지시문에 'A와 B는 같은 물질' 조건을 더함."
   }
  },
  "s2-1-1-l2": {
   "id": "s2-1-1-l2",
   "subject": "science",
   "grade": "중2",
   "book": "과학2",
   "unit": {
    "id": "s2-1",
    "order": 1,
    "title": "물질의 특성"
   },
   "chapter": {
    "id": "s2-1-1",
    "order": 1,
    "title": "물질의 특성"
   },
   "order": 2,
   "title": "밀도",
   "goals": [
    "밀도를 질량과 부피로 구할 수 있다.",
    "질량-부피 그래프에서 밀도를 비교할 수 있다.",
    "밀도로 물체가 뜨고 가라앉는 까닭을 설명할 수 있다."
   ],
   "testPlan": {
    "mc": 3,
    "ox": 1,
    "short": 1
   },
   "review": {
    "status": "reviewed",
    "note": "Claude 작성, Gemini·GPT 검토 (2026-12-23). 부모님 결정으로 기체 밀도 조건(압력·온도 일정), mc05 수치, ox01을 고침."
   },
   "cards": [
    {
     "id": "s2-1-1-l2-c1",
     "title": "밀도란?",
     "star": 3,
     "blocks": [
      {
       "type": "key",
       "star": true,
       "text": "**밀도**: 물질의 ==질량을 부피로 나눈 값==. 같은 부피 안에 물질이 얼마나 빽빽하게 들어 있는지를 나타내요."
      },
      {
       "type": "formula",
       "text": "밀도 = 질량 ÷ 부피",
       "unit": "g/cm³ 또는 g/mL"
      },
      {
       "type": "key",
       "star": false,
       "text": "예: 질량 54 g, 부피 20 cm³인 금속 → 54 ÷ 20 = **2.7 g/cm³** (알루미늄)"
      },
      {
       "type": "key",
       "star": true,
       "text": "밀도는 **물질의 특성**이에요. 같은 물질이면 양이 달라도 ==밀도는 같아요==. 질량이 2배가 되면 부피도 2배가 되기 때문이에요."
      },
      {
       "type": "tip",
       "kind": "암기",
       "title": "질·밀·부 삼각형",
       "text": "세모 위에 **질량**, 아래에 **밀도 × 부피**를 써요. 구할 것을 손으로 가리면 식이 보여요. 밀도 = 질량 ÷ 부피, 질량 = 밀도 × 부피, 부피 = 질량 ÷ 밀도."
      },
      {
       "type": "mistake",
       "wrong": "알루미늄 조각을 반으로 자르면 밀도도 반이 된다.",
       "right": "질량과 부피가 함께 반이 되므로 밀도는 2.7 g/cm³ 그대로다.",
       "why": "밀도는 양과 관계없는 물질의 특성이에요."
      }
     ]
    },
    {
     "id": "s2-1-1-l2-c2",
     "title": "질량-부피 그래프",
     "star": 3,
     "blocks": [
      {
       "type": "figure",
       "src": "science/img/s2-1-1-density-graph.svg",
       "alt": "가로축 부피, 세로축 질량인 그래프. 원점에서 시작하는 직선 A는 가파르고 직선 B는 완만하다. 같은 부피에서 A가 B보다 질량이 크다",
       "caption": "기울기가 클수록 밀도가 커요"
      },
      {
       "type": "key",
       "star": true,
       "text": "같은 물질은 질량과 부피가 비례해서, 그래프가 원점을 지나는 **직선**이 돼요. ==직선의 기울기(질량 ÷ 부피)가 밀도==예요."
      },
      {
       "type": "key",
       "star": false,
       "text": "한 직선 위에 있는 점들은 밀도가 같아서 **같은 물질일 수 있어요**."
      },
      {
       "type": "tip",
       "kind": "이해",
       "title": "가파를수록 빽빽해요",
       "text": "같은 부피를 골라 위로 올라가 보세요. 더 높은 쪽(더 무거운 쪽)이 **밀도가 큰** 물질이에요. 직선이 가파를수록 밀도가 커요."
      },
      {
       "type": "mistake",
       "wrong": "그래프에서 위쪽에 있는 점은 무조건 밀도가 크다.",
       "right": "점마다 질량 ÷ 부피를 계산하거나, 원점과 이은 직선의 기울기를 비교해야 한다.",
       "why": "위에 있어도 부피가 크면 밀도는 작을 수 있어요. 가로축과 세로축이 무엇인지도 먼저 확인해요."
      },
      {
       "type": "exam",
       "text": "점 여러 개가 찍힌 질량-부피 그래프를 주고 **같은 물질**이나 **밀도가 가장 큰 물질**을 고르는 문제가 단골이에요. 점마다 질량 ÷ 부피를 계산해 보세요."
      }
     ]
    },
    {
     "id": "s2-1-1-l2-c3",
     "title": "뜨고 가라앉기",
     "star": 3,
     "blocks": [
      {
       "type": "key",
       "star": true,
       "text": "서로 섞이지 않는 물질은 ==밀도가 작은 것이 위로 뜨고, 밀도가 큰 것이 아래로 가라앉아요=="
      },
      {
       "type": "figure",
       "src": "science/img/s2-1-1-density-layers.svg",
       "alt": "실린더에 위에서부터 식용유(약 0.9), 물(1.0), 물엿(약 1.4)이 층을 이루고, 코르크(약 0.2)는 식용유 위에 떠 있고 쇠구슬(약 7.9)은 바닥에 가라앉아 있다. 단위는 g/cm³",
       "caption": "밀도에 따라 층을 이룬 물질들"
      },
      {
       "type": "tip",
       "kind": "구분",
       "title": "물의 밀도 1을 기준으로",
       "text": "물의 밀도는 약 **1 g/cm³**예요. 물에 녹지 않는 물체의 밀도가 **1보다 작으면 뜨고, 크면 가라앉아요**. 얼음(약 0.92)과 식용유는 물에 뜨고, 쇠는 가라앉아요."
      },
      {
       "type": "mistake",
       "wrong": "무거운 물체는 가라앉고 가벼운 물체는 뜬다.",
       "right": "물체가 뜨는지 가라앉는지는 질량이 아니라 밀도로 정해진다.",
       "why": "큰 통나무는 무거워도 밀도가 물보다 작아서 떠요. 작은 쇠못은 가벼워도 가라앉아요."
      },
      {
       "type": "exam",
       "text": "층을 이룬 액체와 물체 그림을 주고 **밀도 순서**를 묻는 문제가 자주 나와요. 아래층일수록 밀도가 커요. 두 층 사이에 떠 있는 물체는 밀도가 두 액체 사이예요."
      },
      {
       "type": "more",
       "title": "더 알아보기",
       "text": "대부분의 물질은 고체가 액체보다 밀도가 커요. 그런데 물은 얼면 부피가 커져서 얼음이 물보다 밀도가 작아요. 그래서 겨울에 호수 위쪽부터 얼어요."
      }
     ]
    },
    {
     "id": "s2-1-1-l2-c4",
     "title": "기체의 밀도",
     "star": 2,
     "blocks": [
      {
       "type": "key",
       "star": true,
       "text": "고체와 액체는 온도·압력이 바뀌어도 밀도가 거의 그대로지만, ==기체는 온도와 압력에 따라 밀도가 크게 달라져요=="
      },
      {
       "type": "table",
       "head": [
        "바뀐 것",
        "기체의 부피",
        "기체의 밀도"
       ],
       "rows": [
        [
         "온도 ↑ (압력 일정)",
         "커진다 ↑",
         "작아진다 ↓"
        ],
        [
         "온도 ↓ (압력 일정)",
         "작아진다 ↓",
         "커진다 ↑"
        ],
        [
         "압력 ↑ (온도 일정)",
         "작아진다 ↓",
         "커진다 ↑"
        ],
        [
         "압력 ↓ (온도 일정)",
         "커진다 ↑",
         "작아진다 ↓"
        ]
       ]
      },
      {
       "type": "key",
       "star": false,
       "text": "그래서 기체의 밀도를 적을 때는 **온도와 압력**을 함께 적어요. 온도에 따른 변화는 압력이 일정할 때, 압력에 따른 변화는 온도가 일정할 때의 이야기예요."
      },
      {
       "type": "tip",
       "kind": "이해",
       "title": "데우면 가벼워져 위로",
       "text": "열기구는 안의 공기를 데워 **부피를 키우고 밀도를 줄여서** 바깥 공기보다 가벼워져 떠올라요. 헬륨 풍선도 헬륨의 밀도가 공기보다 작아서 떠요."
      },
      {
       "type": "key",
       "star": false,
       "text": "이산화 탄소는 공기보다 밀도가 커서 아래로 깔려요. 그래서 불 위를 덮어 산소를 막는 소화기에 써요."
      },
      {
       "type": "mistake",
       "wrong": "열기구 안의 공기를 데우면 공기의 밀도가 커져서 떠오른다.",
       "right": "공기를 데우면 부피가 커지고 밀도가 작아져서 떠오른다.",
       "why": "질량은 그대로인데 부피가 커지면 밀도(질량 ÷ 부피)는 작아져요."
      }
     ]
    }
   ],
   "questions": [
    {
     "type": "mc",
     "instruction": "밀도를 구하는 식으로 옳은 것을 고르세요.",
     "text": "",
     "options": [
      "질량 ÷ 부피",
      "부피 ÷ 질량",
      "질량 × 부피",
      "질량 + 부피",
      "질량 − 부피"
     ],
     "answer": 0,
     "explanation": "밀도는 질량을 부피로 나눈 값이에요. 단위는 g/cm³나 g/mL를 써요.",
     "cardRef": "s2-1-1-l2-c1",
     "star": true,
     "id": "s2-1-1-l2-mc01"
    },
    {
     "type": "mc",
     "instruction": "어떤 금속 조각의 질량은 54 g, 부피는 20 cm³예요. 이 금속의 밀도를 고르세요.",
     "text": "",
     "options": [
      "0.37 g/cm³",
      "1.08 g/cm³",
      "2.7 g/cm³",
      "74 g/cm³",
      "1080 g/cm³"
     ],
     "answer": 2,
     "explanation": "밀도 = 질량 ÷ 부피 = 54 ÷ 20 = 2.7 g/cm³예요.",
     "cardRef": "s2-1-1-l2-c1",
     "star": true,
     "id": "s2-1-1-l2-mc02"
    },
    {
     "type": "mc",
     "instruction": "알루미늄 조각을 똑같이 반으로 잘랐어요. 잘린 조각 하나에 대한 설명으로 옳은 것을 고르세요.",
     "text": "",
     "options": [
      "질량과 부피는 반이 되고, 밀도는 그대로다.",
      "질량, 부피, 밀도가 모두 반이 된다.",
      "질량만 반이 되고, 밀도는 2배가 된다.",
      "부피만 반이 되고, 밀도는 반이 된다.",
      "질량, 부피, 밀도가 모두 그대로다."
     ],
     "answer": 0,
     "explanation": "질량과 부피가 함께 반이 되므로 질량 ÷ 부피인 밀도는 그대로예요. 밀도는 물질의 특성이에요.",
     "cardRef": "s2-1-1-l2-c1",
     "star": false,
     "id": "s2-1-1-l2-mc03"
    },
    {
     "type": "mc",
     "instruction": "그림은 물질 A~E의 질량과 부피를 나타낸 것이에요. 같은 물질일 수 있는 것끼리 짝 지은 것을 고르세요.",
     "text": "",
     "figure": {
      "src": "science/img/s2-1-1-q-density-graph.svg",
      "alt": "가로축 부피(cm³) 0~40, 세로축 질량(g) 0~50인 그래프에 다섯 점이 있다. A(부피 10, 질량 20), B(부피 20, 질량 30), C(부피 20, 질량 40), D(부피 40, 질량 20), E(부피 10, 질량 30)"
     },
     "options": [
      "A와 B",
      "A와 C",
      "B와 C",
      "B와 D",
      "C와 E"
     ],
     "answer": 1,
     "fixedOrder": true,
     "explanation": "밀도는 A 20÷10=2, B 30÷20=1.5, C 40÷20=2, D 20÷40=0.5, E 30÷10=3 (g/cm³)이에요. 밀도가 같은 A와 C가 같은 물질일 수 있어요.",
     "cardRef": "s2-1-1-l2-c2",
     "star": true,
     "id": "s2-1-1-l2-mc04"
    },
    {
     "type": "mc",
     "instruction": "질량과 부피가 다음과 같은 물체 중 밀도가 가장 큰 것을 고르세요.",
     "text": "",
     "options": [
      "질량 80 g, 부피 50 cm³",
      "질량 30 g, 부피 15 cm³",
      "질량 45 g, 부피 15 cm³",
      "질량 60 g, 부피 40 cm³",
      "질량 12 g, 부피 10 cm³"
     ],
     "answer": 2,
     "explanation": "질량 ÷ 부피를 계산하면 질량 45 g, 부피 15 cm³인 물체가 3 g/cm³로 가장 커요. 질량이 가장 큰 80 g짜리는 80 ÷ 50 = 1.6 g/cm³예요.",
     "cardRef": "s2-1-1-l2-c2",
     "star": true,
     "id": "s2-1-1-l2-mc05"
    },
    {
     "type": "mc",
     "instruction": "밀도가 다음과 같은 물체를 물(밀도 1 g/cm³)에 넣었을 때 뜨는 것을 고르세요. (단, 물체는 물에 녹지 않는다.)",
     "text": "",
     "options": [
      "나무 도막 (0.6 g/cm³)",
      "유리구슬 (2.5 g/cm³)",
      "알루미늄 (2.7 g/cm³)",
      "철못 (7.9 g/cm³)",
      "구리 동전 (8.9 g/cm³)"
     ],
     "answer": 0,
     "explanation": "밀도가 물(1 g/cm³)보다 작은 나무 도막만 떠요. 나머지는 물보다 밀도가 커서 가라앉아요.",
     "cardRef": "s2-1-1-l2-c3",
     "star": false,
     "id": "s2-1-1-l2-mc06"
    },
    {
     "type": "mc",
     "instruction": "그림은 서로 섞이지 않는 세 액체 (가)~(다)와 고체 X를 비커에 넣은 모습이에요. 세 액체의 밀도를 비교한 것으로 옳은 것을 고르세요.",
     "text": "",
     "figure": {
      "src": "science/img/s2-1-1-q-layers.svg",
      "alt": "비커에 서로 섞이지 않는 세 액체가 위에서부터 (가), (나), (다) 순서로 층을 이루고 있다. 고체 X는 (가)층과 (나)층의 경계에 걸쳐 떠 있다"
     },
     "options": [
      "(가) > (나) > (다)",
      "(다) > (나) > (가)",
      "(나) > (가) > (다)",
      "(가) = (나) = (다)",
      "(다) > (가) > (나)"
     ],
     "answer": 1,
     "fixedOrder": true,
     "explanation": "밀도가 큰 액체일수록 아래층에 있어요. 맨 아래 (다)가 가장 크고, 맨 위 (가)가 가장 작아요.",
     "cardRef": "s2-1-1-l2-c3",
     "star": true,
     "id": "s2-1-1-l2-mc07"
    },
    {
     "type": "mc",
     "instruction": "그림은 서로 섞이지 않는 세 액체 (가)~(다)와 고체 X를 비커에 넣은 모습이에요. 고체 X의 밀도에 대한 설명으로 옳은 것을 고르세요.",
     "text": "",
     "figure": {
      "src": "science/img/s2-1-1-q-layers.svg",
      "alt": "비커에 서로 섞이지 않는 세 액체가 위에서부터 (가), (나), (다) 순서로 층을 이루고 있다. 고체 X는 (가)층과 (나)층의 경계에 걸쳐 떠 있다"
     },
     "options": [
      "(가)보다 작다.",
      "(가)보다 크고 (나)보다 작다.",
      "(나)보다 크고 (다)보다 작다.",
      "(다)보다 크다.",
      "(가), (나), (다)와 모두 같다."
     ],
     "answer": 1,
     "fixedOrder": true,
     "explanation": "X는 (가)에서는 가라앉고 (나) 위에는 떠 있어요. 그래서 X의 밀도는 (가)보다 크고 (나)보다 작아요.",
     "cardRef": "s2-1-1-l2-c3",
     "star": false,
     "id": "s2-1-1-l2-mc08"
    },
    {
     "type": "mc",
     "instruction": "<보기>에서 옳은 것만 있는 대로 고른 것을 고르세요.",
     "text": "",
     "statements": [
      "ㄱ. 압력이 일정할 때, 기체는 온도가 높아지면 부피가 커져 밀도가 작아진다.",
      "ㄴ. 헬륨 풍선이 떠오르는 것은 헬륨의 밀도가 공기보다 작기 때문이다.",
      "ㄷ. 물체의 질량이 클수록 물에 잘 가라앉는다."
     ],
     "options": [
      "ㄱ",
      "ㄷ",
      "ㄱ, ㄴ",
      "ㄴ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
     ],
     "answer": 2,
     "fixedOrder": true,
     "explanation": "ㄱ·ㄴ은 맞아요. ㄷ: 뜨고 가라앉는 것은 질량이 아니라 밀도로 정해져요.",
     "cardRef": "s2-1-1-l2-c4",
     "star": true,
     "id": "s2-1-1-l2-mc09"
    },
    {
     "type": "ox",
     "instruction": "맞으면 O, 틀리면 X를 고르세요.",
     "text": "질량-부피 그래프에서 원점을 지나는 직선이 완만할수록 밀도가 크다.",
     "answer": false,
     "explanation": "직선이 가파를수록(기울기가 클수록) 밀도가 커요. 완만하면 밀도가 작아요.",
     "cardRef": "s2-1-1-l2-c2",
     "star": true,
     "id": "s2-1-1-l2-ox01"
    },
    {
     "type": "ox",
     "instruction": "맞으면 O, 틀리면 X를 고르세요.",
     "text": "얼음이 물에 뜨는 것은 얼음의 밀도가 물보다 작기 때문이다.",
     "answer": true,
     "explanation": "얼음의 밀도는 약 0.92 g/cm³로 물(약 1 g/cm³)보다 작아요.",
     "cardRef": "s2-1-1-l2-c3",
     "star": false,
     "id": "s2-1-1-l2-ox02"
    },
    {
     "type": "ox",
     "instruction": "맞으면 O, 틀리면 X를 고르세요.",
     "text": "열기구 안의 공기를 데우면 공기의 밀도가 커져서 열기구가 떠오른다.",
     "answer": false,
     "explanation": "공기를 데우면 부피가 커져 밀도가 작아져요. 그래서 바깥 공기보다 가벼워져 떠올라요.",
     "cardRef": "s2-1-1-l2-c4",
     "star": true,
     "id": "s2-1-1-l2-ox03"
    },
    {
     "type": "short",
     "instruction": "빈칸에 알맞은 말을 쓰세요.",
     "text": "물질의 질량을 부피로 나눈 값을 ___(이)라고 한다.",
     "answers": [
      "밀도"
     ],
     "explanation": "밀도 = 질량 ÷ 부피예요.",
     "cardRef": "s2-1-1-l2-c1",
     "star": true,
     "id": "s2-1-1-l2-sa01"
    },
    {
     "type": "short",
     "instruction": "빈칸에 알맞은 수를 쓰세요.",
     "text": "질량이 40 g, 부피가 50 cm³인 물체의 밀도는 ___ g/cm³이다.",
     "answers": [
      "0.8",
      "0.8g/cm³",
      "0.80"
     ],
     "explanation": "40 ÷ 50 = 0.8 g/cm³예요. 물보다 밀도가 작아서 물에 뜨는 물체예요.",
     "cardRef": "s2-1-1-l2-c1",
     "star": false,
     "id": "s2-1-1-l2-sa02"
    },
    {
     "type": "short",
     "instruction": "빈칸에 알맞은 말을 쓰세요.",
     "text": "서로 섞이지 않는 두 액체를 한 컵에 부으면 밀도가 ___ 액체가 아래로 가라앉는다.",
     "answers": [
      "큰",
      "크다",
      "더큰"
     ],
     "explanation": "밀도가 큰 액체는 아래로, 작은 액체는 위로 가요.",
     "cardRef": "s2-1-1-l2-c3",
     "star": false,
     "id": "s2-1-1-l2-sa03"
    }
   ]
  },
  "s2-1-1-l3": {
   "id": "s2-1-1-l3",
   "subject": "science",
   "grade": "중2",
   "book": "과학2",
   "unit": {
    "id": "s2-1",
    "order": 1,
    "title": "물질의 특성"
   },
   "chapter": {
    "id": "s2-1-1",
    "order": 1,
    "title": "물질의 특성"
   },
   "order": 3,
   "title": "용해도",
   "goals": [
    "용질, 용매, 용액을 구별할 수 있다.",
    "용해도의 뜻을 알고 녹일 수 있는 양을 계산할 수 있다.",
    "용해도 곡선을 읽고, 온도와 압력에 따른 기체의 용해도 변화를 설명할 수 있다."
   ],
   "testPlan": {
    "mc": 3,
    "ox": 1,
    "short": 1
   },
   "review": {
    "status": "reviewed",
    "note": "Claude 작성, Gemini·GPT 검토 (2026-12-23). 부모님 결정으로 sa03(석출)과 mc06 해설을 고침."
   },
   "cards": [
    {
     "id": "s2-1-1-l3-c1",
     "title": "용해와 용액",
     "star": 2,
     "blocks": [
      {
       "type": "key",
       "star": true,
       "text": "**용해**: 한 물질이 다른 물질에 녹아 ==고르게 섞이는 현상=="
      },
      {
       "type": "table",
       "head": [
        "말",
        "뜻",
        "설탕물에서"
       ],
       "rows": [
        [
         "용질",
         "녹는 물질",
         "설탕"
        ],
        [
         "용매",
         "녹이는 물질",
         "물"
        ],
        [
         "용액",
         "용질이 용매에 녹아 고르게 섞인 혼합물",
         "설탕물"
        ]
       ]
      },
      {
       "type": "key",
       "star": false,
       "text": "==용질 + 용매 = 용액==. 용액은 맑고, 오래 두어도 가라앉거나 뜨는 것이 없어요."
      },
      {
       "type": "tip",
       "kind": "구분",
       "title": "녹는 쪽 = 용질, 녹이는 쪽 = 용매",
       "text": "물에 무엇을 녹이면 **물이 용매**, 녹은 것이 **용질**이에요. 소금물 = 소금(용질) + 물(용매)."
      },
      {
       "type": "mistake",
       "wrong": "설탕이 물에 녹으면 설탕이 없어진다.",
       "right": "설탕은 아주 작은 알갱이로 나뉘어 물 사이사이에 고르게 섞여 있다.",
       "why": "그래서 설탕물은 단맛이 나고, 전체 질량도 설탕 + 물 그대로예요."
      }
     ]
    },
    {
     "id": "s2-1-1-l3-c2",
     "title": "용해도",
     "star": 3,
     "blocks": [
      {
       "type": "key",
       "star": true,
       "text": "**용해도**: 어떤 온도에서 ==용매 100 g에 최대로 녹을 수 있는 용질의 g 수== (단위: g/물 100 g)"
      },
      {
       "type": "key",
       "star": true,
       "text": "**포화 용액**: 용질이 최대로 녹아 더 녹을 수 없는 용액. **불포화 용액**: 용질을 더 녹일 수 있는 용액."
      },
      {
       "type": "key",
       "star": true,
       "text": "용해도는 **물질의 특성**이에요. 같은 온도, 같은 용매에서 ==물질마다 용해도가 달라요==. 온도와 용매의 종류에 따라 달라지므로 **온도를 함께** 적어요."
      },
      {
       "type": "formula",
       "text": "녹일 수 있는 최대 양 = 용해도 × (용매의 질량 ÷ 100)",
       "unit": "g"
      },
      {
       "type": "tip",
       "kind": "암기",
       "title": "용해도 3조건: 온도·100 g·최대",
       "text": "용해도를 말할 때는 **몇 ℃에서**, **용매 100 g에**, **최대로**(포화) 녹는 양인지 세 가지를 꼭 챙겨요."
      },
      {
       "type": "mistake",
       "wrong": "물을 200 g으로 늘리면 소금의 용해도가 2배가 된다.",
       "right": "녹일 수 있는 소금의 양은 2배가 되지만, 용해도는 그대로다.",
       "why": "용해도는 늘 용매 100 g을 기준으로 정한 값이에요."
      },
      {
       "type": "exam",
       "text": "\"20 ℃ 물 100 g에 소금이 36 g 녹는다면 물 200 g에는 몇 g?\"처럼 **물의 양을 바꾼 계산**이 자주 나와요. 물의 양에 비례해서 계산해요."
      }
     ]
    },
    {
     "id": "s2-1-1-l3-c3",
     "title": "용해도 곡선",
     "star": 3,
     "blocks": [
      {
       "type": "figure",
       "src": "science/img/s2-1-1-solubility-curve.svg",
       "alt": "가로축 온도(0~80 ℃), 세로축 용해도(g/물 100 g). 질산 칼륨은 20 ℃에서 약 32, 40 ℃에서 약 64, 60 ℃에서 약 110, 80 ℃에서 약 169로 가파르게 오르고, 염화 나트륨은 약 36~38로 거의 평평하다",
       "caption": "질산 칼륨과 염화 나트륨의 용해도 곡선"
      },
      {
       "type": "key",
       "star": true,
       "text": "**용해도 곡선**: 온도에 따른 용해도를 나타낸 그래프. 대부분의 고체는 ==온도가 높을수록 용해도가 커져요=="
      },
      {
       "type": "key",
       "star": false,
       "text": "곡선 위의 점은 **포화** 용액, 곡선보다 아래쪽은 더 녹일 수 있는 **불포화** 용액이에요."
      },
      {
       "type": "key",
       "star": true,
       "text": "포화 용액을 식히면 녹을 수 있는 양이 줄어서, 넘치는 만큼 ==결정으로 나와요(석출)==. 나오는 양 = 높은 온도의 용해도 − 낮은 온도의 용해도 (물 100 g일 때)"
      },
      {
       "type": "tip",
       "kind": "이해",
       "title": "가파른 곡선 = 식힐 때 많이 나옴",
       "text": "질산 칼륨처럼 곡선이 **가파르면** 식힐 때 결정이 많이 나와요. 염화 나트륨처럼 **평평하면** 식혀도 거의 안 나와요."
      },
      {
       "type": "mistake",
       "wrong": "물 200 g에 녹인 포화 용액을 식혀도 용해도 차이만큼만 결정이 나온다.",
       "right": "물이 200 g이면 나오는 결정도 용해도 차이의 2배다.",
       "why": "용해도는 물 100 g 기준이라 물의 양에 비례해서 계산해요."
      },
      {
       "type": "exam",
       "text": "용해도 곡선을 주고 **식힐 때 나오는 결정의 양**을 계산하는 문제가 단골이에요. 두 온도의 용해도를 읽어서 빼세요."
      }
     ]
    },
    {
     "id": "s2-1-1-l3-c4",
     "title": "기체의 용해도",
     "star": 2,
     "blocks": [
      {
       "type": "key",
       "star": true,
       "text": "기체의 용해도는 ==온도가 낮을수록, 압력이 높을수록 커져요=="
      },
      {
       "type": "figure",
       "src": "science/img/s2-1-1-gas-solid.svg",
       "alt": "가로축 온도, 세로축 용해도. 대부분의 고체는 온도가 높을수록 용해도가 커지는 오르막 곡선이고, 기체는 온도가 높을수록 용해도가 작아지는 내리막 곡선이다",
       "caption": "고체와 기체는 온도에 따라 반대로 변해요"
      },
      {
       "type": "table",
       "head": [
        "생활 속 모습",
        "까닭"
       ],
       "rows": [
        [
         "탄산음료 뚜껑을 열면 거품이 생긴다",
         "압력이 낮아져 이산화 탄소의 용해도가 작아짐"
        ],
        [
         "따뜻한 탄산음료는 김이 빨리 빠진다",
         "온도가 높아 이산화 탄소의 용해도가 작아짐"
        ],
        [
         "여름에 물고기가 수면 가까이에서 입을 뻐끔거린다",
         "수온이 높아 물에 녹은 산소가 줄어듦"
        ]
       ]
      },
      {
       "type": "tip",
       "kind": "구분",
       "title": "고체는 뜨겁게, 기체는 차갑게",
       "text": "고체는 **뜨거울수록** 많이 녹고, 기체는 **차갑고 압력이 높을수록** 많이 녹아요. 탄산음료를 차갑게, 뚜껑을 꼭 닫아 두면 김이 덜 빠져요."
      },
      {
       "type": "mistake",
       "wrong": "기체도 고체처럼 온도가 높을수록 물에 많이 녹는다.",
       "right": "기체는 온도가 높을수록 물에 적게 녹는다.",
       "why": "온도가 높으면 기체 알갱이가 활발하게 움직여 물 밖으로 잘 빠져나가요."
      }
     ]
    }
   ],
   "questions": [
    {
     "type": "mc",
     "instruction": "설탕을 물에 녹여 설탕물을 만들었어요. (용질 – 용매 – 용액) 순서로 바르게 짝 지은 것을 고르세요.",
     "text": "",
     "options": [
      "설탕 – 물 – 설탕물",
      "물 – 설탕 – 설탕물",
      "설탕물 – 물 – 설탕",
      "설탕 – 설탕물 – 물",
      "물 – 설탕물 – 설탕"
     ],
     "answer": 0,
     "explanation": "녹는 설탕이 용질, 녹이는 물이 용매, 둘이 고르게 섞인 설탕물이 용액이에요.",
     "cardRef": "s2-1-1-l3-c1",
     "star": false,
     "id": "s2-1-1-l3-mc01"
    },
    {
     "type": "mc",
     "instruction": "용해도에 대한 설명으로 옳은 것을 고르세요.",
     "text": "",
     "options": [
      "어떤 온도에서 용매 100 g에 최대로 녹을 수 있는 용질의 g 수이다.",
      "용질 100 g을 녹이는 데 필요한 용매의 g 수이다.",
      "용매의 양이 많을수록 용해도가 커진다.",
      "온도와 관계없이 항상 일정하다.",
      "모든 물질의 용해도는 같다."
     ],
     "answer": 0,
     "explanation": "용해도는 어떤 온도에서 용매 100 g에 최대로 녹는 용질의 양이에요. 온도에 따라 달라지고, 물질마다 달라요.",
     "cardRef": "s2-1-1-l3-c2",
     "star": true,
     "id": "s2-1-1-l3-mc02"
    },
    {
     "type": "mc",
     "instruction": "20 ℃ 물 100 g에 소금이 최대 36 g 녹아요. 20 ℃ 물 200 g에 녹일 수 있는 소금의 최대 질량을 고르세요.",
     "text": "",
     "options": [
      "18 g",
      "36 g",
      "72 g",
      "136 g",
      "236 g"
     ],
     "answer": 2,
     "fixedOrder": true,
     "explanation": "물이 2배이면 녹일 수 있는 양도 2배예요. 36 × 2 = 72 g. 용해도(36 g/물 100 g)는 그대로예요.",
     "cardRef": "s2-1-1-l3-c2",
     "star": true,
     "id": "s2-1-1-l3-mc03"
    },
    {
     "type": "mc",
     "instruction": "그림은 물질 A, B, C의 용해도 곡선이에요. 온도에 따른 용해도 변화가 가장 작은 물질을 고르세요.",
     "text": "",
     "figure": {
      "src": "science/img/s2-1-1-q-solubility.svg",
      "alt": "가로축 온도(0~80 ℃), 세로축 용해도(g/물 100 g)인 물질 A, B, C의 용해도 곡선. A는 가파르게 올라가며 20 ℃에서 30, 60 ℃에서 100이라고 적혀 있고, 40 ℃에서는 40과 60 사이(60에 가까움)이다. B는 약 35~39로 거의 평평하다. C는 약 14에서 55까지 천천히 올라간다"
     },
     "options": [
      "A",
      "B",
      "C",
      "A와 C",
      "A, B, C 모두 같다"
     ],
     "answer": 1,
     "fixedOrder": true,
     "explanation": "B는 곡선이 거의 평평해서 온도가 바뀌어도 용해도가 거의 그대로예요.",
     "cardRef": "s2-1-1-l3-c3",
     "star": false,
     "id": "s2-1-1-l3-mc04"
    },
    {
     "type": "mc",
     "instruction": "그림은 물질 A, B, C의 용해도 곡선이에요. 60 ℃ 물 100 g에 A를 최대로 녹인 용액을 20 ℃로 식혔어요. 결정으로 나오는 A의 질량을 고르세요.",
     "text": "",
     "figure": {
      "src": "science/img/s2-1-1-q-solubility.svg",
      "alt": "가로축 온도(0~80 ℃), 세로축 용해도(g/물 100 g)인 물질 A, B, C의 용해도 곡선. A는 가파르게 올라가며 20 ℃에서 30, 60 ℃에서 100이라고 적혀 있고, 40 ℃에서는 40과 60 사이(60에 가까움)이다. B는 약 35~39로 거의 평평하다. C는 약 14에서 55까지 천천히 올라간다"
     },
     "options": [
      "30 g",
      "40 g",
      "70 g",
      "100 g",
      "130 g"
     ],
     "answer": 2,
     "fixedOrder": true,
     "explanation": "60 ℃에서 100 g 녹아 있다가 20 ℃에서는 30 g만 녹을 수 있어요. 100 − 30 = 70 g이 결정으로 나와요.",
     "cardRef": "s2-1-1-l3-c3",
     "star": true,
     "id": "s2-1-1-l3-mc05"
    },
    {
     "type": "mc",
     "instruction": "그림은 물질 A, B, C의 용해도 곡선이에요. 40 ℃ 물 100 g에 A 40 g을 모두 녹였어요. 이 용액에 대한 설명으로 옳은 것을 고르세요.",
     "text": "",
     "figure": {
      "src": "science/img/s2-1-1-q-solubility.svg",
      "alt": "가로축 온도(0~80 ℃), 세로축 용해도(g/물 100 g)인 물질 A, B, C의 용해도 곡선. A는 가파르게 올라가며 20 ℃에서 30, 60 ℃에서 100이라고 적혀 있고, 40 ℃에서는 40과 60 사이(60에 가까움)이다. B는 약 35~39로 거의 평평하다. C는 약 14에서 55까지 천천히 올라간다"
     },
     "options": [
      "A를 더 녹일 수 있는 불포화 용액이다.",
      "A를 더 녹일 수 없는 포화 용액이다.",
      "녹지 않은 A가 바닥에 남아 있다.",
      "이 용액을 20 ℃로 식혀도 결정이 생기지 않는다.",
      "온도를 높이면 A가 결정으로 나온다."
     ],
     "answer": 0,
     "explanation": "40 ℃에서 A의 곡선은 40보다 위에 있어서, 40 g을 다 녹이고도 더 녹일 수 있는 불포화 용액이에요. 20 ℃로 식히면 30 g만 녹을 수 있어 결정이 생겨요.",
     "cardRef": "s2-1-1-l3-c3",
     "star": false,
     "id": "s2-1-1-l3-mc06"
    },
    {
     "type": "mc",
     "instruction": "탄산음료 병의 뚜껑을 열면 거품이 생기는 까닭을 고르세요.",
     "text": "",
     "options": [
      "병 속 압력이 낮아져 이산화 탄소의 용해도가 작아지기 때문",
      "병 속 압력이 높아져 이산화 탄소의 용해도가 커지기 때문",
      "온도가 낮아져 이산화 탄소의 용해도가 작아지기 때문",
      "설탕이 물에 더 많이 녹기 때문",
      "음료가 끓기 때문"
     ],
     "answer": 0,
     "explanation": "뚜껑을 열면 압력이 낮아져 녹아 있던 이산화 탄소가 덜 녹게 되어 거품으로 빠져나와요.",
     "cardRef": "s2-1-1-l3-c4",
     "star": true,
     "id": "s2-1-1-l3-mc07"
    },
    {
     "type": "mc",
     "instruction": "여름에 날씨가 더워지면 연못의 물고기가 수면 가까이에서 입을 뻐끔거려요. 그 까닭을 고르세요.",
     "text": "",
     "options": [
      "수온이 높아져 물에 녹은 산소가 줄어들기 때문",
      "수온이 높아져 물에 녹은 산소가 늘어나기 때문",
      "수온이 낮아져 물에 녹은 산소가 줄어들기 때문",
      "물의 밀도가 커지기 때문",
      "물의 끓는점이 낮아지기 때문"
     ],
     "answer": 0,
     "explanation": "기체는 온도가 높을수록 덜 녹아요. 물이 따뜻해지면 녹은 산소가 줄어 물고기가 숨쉬기 힘들어져요.",
     "cardRef": "s2-1-1-l3-c4",
     "star": false,
     "id": "s2-1-1-l3-mc08"
    },
    {
     "type": "mc",
     "instruction": "<보기>에서 옳은 것만 있는 대로 고른 것을 고르세요.",
     "text": "",
     "statements": [
      "ㄱ. 대부분의 고체는 온도가 높을수록 용해도가 커진다.",
      "ㄴ. 기체는 압력이 높을수록 용해도가 작아진다.",
      "ㄷ. 같은 온도, 같은 용매에서 용해도는 물질마다 달라 물질의 특성이다."
     ],
     "options": [
      "ㄱ",
      "ㄴ",
      "ㄱ, ㄷ",
      "ㄴ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
     ],
     "answer": 2,
     "fixedOrder": true,
     "explanation": "ㄱ·ㄷ은 맞아요. ㄴ: 기체는 압력이 높을수록 용해도가 커져요.",
     "cardRef": "s2-1-1-l3-c4",
     "star": true,
     "id": "s2-1-1-l3-mc09"
    },
    {
     "type": "ox",
     "instruction": "맞으면 O, 틀리면 X를 고르세요.",
     "text": "물의 양을 늘리면 그 물에 녹는 물질의 용해도도 커진다.",
     "answer": false,
     "explanation": "녹일 수 있는 양은 늘지만, 용해도는 물 100 g 기준이라 그대로예요.",
     "cardRef": "s2-1-1-l3-c2",
     "star": true,
     "id": "s2-1-1-l3-ox01"
    },
    {
     "type": "ox",
     "instruction": "맞으면 O, 틀리면 X를 고르세요.",
     "text": "용해도 곡선 위의 점은 그 온도에서 포화 용액이라는 뜻이다.",
     "answer": true,
     "explanation": "곡선 위의 점은 그 온도에서 최대로 녹은 상태(포화)예요. 곡선 아래쪽은 불포화예요.",
     "cardRef": "s2-1-1-l3-c3",
     "star": false,
     "id": "s2-1-1-l3-ox02"
    },
    {
     "type": "ox",
     "instruction": "맞으면 O, 틀리면 X를 고르세요.",
     "text": "탄산음료는 따뜻하게 두어야 김이 덜 빠진다.",
     "answer": false,
     "explanation": "기체는 온도가 낮을수록 잘 녹아요. 차갑게 두어야 김이 덜 빠져요.",
     "cardRef": "s2-1-1-l3-c4",
     "star": false,
     "id": "s2-1-1-l3-ox03"
    },
    {
     "type": "short",
     "instruction": "빈칸에 알맞은 말을 쓰세요.",
     "text": "용질이 최대로 녹아 더 이상 녹을 수 없는 용액을 ___ 용액이라고 한다.",
     "answers": [
      "포화",
      "포화용액"
     ],
     "explanation": "더 녹일 수 있으면 불포화 용액, 더 녹일 수 없으면 포화 용액이에요.",
     "cardRef": "s2-1-1-l3-c2",
     "star": true,
     "id": "s2-1-1-l3-sa01"
    },
    {
     "type": "short",
     "instruction": "빈칸에 알맞은 말을 쓰세요.",
     "text": "소금물에서 소금처럼 녹는 물질을 ___(이)라고 한다.",
     "answers": [
      "용질"
     ],
     "explanation": "녹는 물질은 용질, 녹이는 물질은 용매예요.",
     "cardRef": "s2-1-1-l3-c1",
     "star": false,
     "id": "s2-1-1-l3-sa02"
    },
    {
     "type": "short",
     "instruction": "빈칸에 알맞은 말을 쓰세요.",
     "text": "포화 용액을 식힐 때, 녹아 있던 용질이 더 녹지 못하고 고체로 나오는 것을 ___(이)라고 한다.",
     "answers": [
      "석출"
     ],
     "explanation": "이때 나온 고체 알갱이를 결정이라고 해요. 용해도 차이가 클수록 많이 석출돼요.",
     "cardRef": "s2-1-1-l3-c3",
     "star": false,
     "id": "s2-1-1-l3-sa03"
    }
   ]
  },
  "s2-1-2-l1": {
   "id": "s2-1-2-l1",
   "subject": "science",
   "grade": "중2",
   "book": "과학2",
   "unit": {
    "id": "s2-1",
    "order": 1,
    "title": "물질의 특성"
   },
   "chapter": {
    "id": "s2-1-2",
    "order": 2,
    "title": "혼합물의 분리"
   },
   "order": 1,
   "title": "끓는점 차로 분리하기(증류)",
   "goals": [
    "혼합물을 분리할 때 성분 물질의 특성 차이를 이용한다는 것을 안다.",
    "증류의 원리와 장치를 설명할 수 있다.",
    "물과 에탄올 혼합물의 가열 곡선을 해석하고, 생활 속 증류의 예를 들 수 있다."
   ],
   "testPlan": {
    "mc": 3,
    "ox": 1,
    "short": 1
   },
   "review": {
    "status": "reviewed",
    "note": "Claude 작성, Gemini·GPT 검토 (2026-12-23). 부모님 결정으로 카드 2 보충, mc04 ㄷ 조건·문제 그림 (다) 구간, mc05 지시문, mc08·ox01 새 문제(겹침), mc09 표현을 고침. 다시 검토(2026-12-24)로 소주는 '에탄올 비율이 높다'로(mc08·카드 4·sa02), mc09 '비율이 더 높은 물질'로."
   },
   "cards": [
    {
     "id": "s2-1-2-l1-c1",
     "title": "혼합물을 나누는 원리",
     "star": 2,
     "blocks": [
      {
       "type": "key",
       "star": true,
       "text": "혼합물 속 물질은 각자의 성질을 그대로 가져요. 그래서 ==물질의 특성 차이를 이용해 분리==할 수 있어요."
      },
      {
       "type": "table",
       "head": [
        "이용하는 특성",
        "분리 방법",
        "예"
       ],
       "rows": [
        [
         "끓는점",
         "증류",
         "물과 에탄올, 원유"
        ],
        [
         "밀도",
         "분별 깔때기, 액체에 넣어 뜨고 가라앉게 하기",
         "물과 식용유, 좋은 볍씨 고르기"
        ],
        [
         "용해도",
         "거름, 재결정",
         "모래가 섞인 소금, 불순물이 섞인 질산 칼륨"
        ]
       ]
      },
      {
       "type": "tip",
       "kind": "암기",
       "title": "끓으면 증류, 뜨면 밀도, 녹으면 용해도",
       "text": "**끓는점** 차 → 증류, **밀도** 차 → 뜨고 가라앉기, **용해도** 차 → 거름·재결정. 혼합물을 보면 '두 물질은 무엇이 다른가?'부터 생각해요."
      },
      {
       "type": "mistake",
       "wrong": "혼합물은 한번 섞이면 다시 나눌 수 없다.",
       "right": "혼합물 속 물질은 성질이 그대로라서 특성 차이를 이용해 나눌 수 있다.",
       "why": "소금물의 물을 증발시키면 소금이 다시 나오는 것처럼요."
      },
      {
       "type": "exam",
       "text": "'이 분리 방법에 이용한 물질의 특성은?'처럼 **분리 방법과 특성을 짝 짓는** 문제가 자주 나와요."
      }
     ]
    },
    {
     "id": "s2-1-2-l1-c2",
     "title": "증류",
     "star": 3,
     "blocks": [
      {
       "type": "key",
       "star": true,
       "text": "**증류**: 액체 혼합물을 가열해 나오는 ==기체를 냉각하여 다시 액체로 얻는 방법=="
      },
      {
       "type": "key",
       "star": true,
       "text": "서로 잘 섞인 액체라도 ==끓는점이 낮은 물질이 먼저 끓어 나와요== (끓는점이 높은 물질도 조금 섞여 나와요). 그래서 끓는점 차로 나눌 수 있어요."
      },
      {
       "type": "figure",
       "src": "science/img/s2-1-2-distill-setup.svg",
       "alt": "증류 장치. 왼쪽 가지 달린 둥근바닥 플라스크에 액체와 끓임쪽이 들어 있고 아래에서 알코올램프로 가열한다. 플라스크 마개에 꽂은 온도계의 끝은 가지가 갈라지는 높이에 있다. 가지에서 이어진 관은 비스듬히 내려가는 냉각기 속을 지나 오른쪽 아래 삼각 플라스크(받는 그릇)로 이어진다. 냉각기에는 아래쪽으로 찬물이 들어가 위쪽으로 나간다",
       "caption": "증류 장치"
      },
      {
       "type": "table",
       "head": [
        "장치",
        "하는 일"
       ],
       "rows": [
        [
         "끓임쪽",
         "액체가 갑자기 끓어오르는 것을 막아요"
        ],
        [
         "온도계",
         "끝을 가지 높이에 두어 빠져나가는 기체의 온도를 재요"
        ],
        [
         "냉각기",
         "찬물로 기체를 식혀 액체로 바꿔요"
        ]
       ]
      },
      {
       "type": "tip",
       "kind": "이해",
       "title": "온도계는 '나가는 기체'를 재요",
       "text": "온도계 끝이 액체 속에 있으면 끓는 액체의 온도를 재게 돼요. **가지 높이**에 두어야 지금 빠져나가는 **기체의 온도**를 알 수 있어요."
      },
      {
       "type": "mistake",
       "wrong": "증류하면 끓는점이 높은 물질이 먼저 나온다.",
       "right": "끓는점이 낮은 물질이 먼저 끓어 나온다.",
       "why": "온도가 올라가면서 끓는점이 낮은 물질의 끓는점에 먼저 닿기 때문이에요."
      },
      {
       "type": "more",
       "title": "더 알아보기",
       "text": "냉각기에는 찬물을 아래쪽으로 넣어 위쪽으로 빼요. 그래야 냉각기 속이 찬물로 가득 차서 기체를 잘 식힐 수 있어요."
      }
     ]
    },
    {
     "id": "s2-1-2-l1-c3",
     "title": "물과 에탄올의 분리",
     "star": 3,
     "blocks": [
      {
       "type": "figure",
       "src": "science/img/s2-1-2-ethanol-curve.svg",
       "alt": "가로축 가열 시간, 세로축 온도(℃). 처음 20 ℃쯤에서 곧게 올라가다가 78 ℃ 부근에서 기울기가 완만해져 천천히 오르고(에탄올이 주로 끓어 나옴), 다시 가파르게 올라 100 ℃에서 평평해진다(물이 끓음)",
       "caption": "물과 에탄올 혼합물의 가열 곡선"
      },
      {
       "type": "key",
       "star": true,
       "text": "물(끓는점 100 ℃)과 에탄올(78 ℃) 혼합물을 가열하면 ==78 ℃ 부근에서 에탄올이 주로 끓어 나와요=="
      },
      {
       "type": "key",
       "star": true,
       "text": "에탄올이 거의 다 나가면 온도가 다시 올라가고, ==100 ℃에서 물이 끓는 동안 온도가 일정해요==. 남은 것이 순수한 물이라서예요."
      },
      {
       "type": "tip",
       "kind": "이해",
       "title": "천천히 오르면 혼합물, 평평하면 순물질",
       "text": "에탄올이 끓어 나오는 동안은 아직 혼합물이라 온도가 **천천히 올라가요**. 물만 남으면 순물질이라 그래프가 **평평**해져요."
      },
      {
       "type": "mistake",
       "wrong": "78 ℃ 부근에서 모은 액체는 순수한 에탄올이다.",
       "right": "에탄올이 많지만 물도 조금 섞여 있다.",
       "why": "78 ℃ 부근에서도 물이 조금씩 증발해 함께 나와요."
      },
      {
       "type": "exam",
       "text": "가열 곡선을 (가)~(라)로 나누고 **에탄올이 주로 나오는 구간**, **물이 끓는 구간**을 묻는 문제가 단골이에요."
      }
     ]
    },
    {
     "id": "s2-1-2-l1-c4",
     "title": "생활 속 증류",
     "star": 2,
     "blocks": [
      {
       "type": "figure",
       "src": "science/img/s2-1-2-oil-tower.svg",
       "alt": "원유의 증류탑. 아래에서 가열한 원유가 들어가고, 탑의 위쪽부터 석유 가스, 휘발유, 등유, 경유, 중유가 나오며 맨 아래에서 찌꺼기(아스팔트 등)가 나온다. 왼쪽 화살표: 위쪽일수록 끓는점이 낮은 물질이 나온다. 아래는 뜨겁고 위쪽은 덜 뜨겁다",
       "caption": "원유의 증류탑"
      },
      {
       "type": "key",
       "star": true,
       "text": "**원유의 분리**: 가열한 원유를 증류탑에 넣으면 ==끓는점이 낮은 물질일수록 탑의 위쪽에서 나와요=="
      },
      {
       "type": "table",
       "head": [
        "예",
        "얻는 것"
       ],
       "rows": [
        [
         "바닷물 증류",
         "순수한 물(마실 물)"
        ],
        [
         "소줏고리",
         "탁한 술을 끓여 에탄올 비율이 높은 맑은 소주"
        ],
        [
         "원유 증류탑",
         "석유 가스, 휘발유, 등유, 경유, 중유 등"
        ]
       ]
      },
      {
       "type": "tip",
       "kind": "암기",
       "title": "석·휘·등·경·중 (위에서 아래로)",
       "text": "증류탑 위에서부터 **석**유 가스 → **휘**발유 → **등**유 → **경**유 → **중**유. 아래로 갈수록 끓는점이 높아요."
      },
      {
       "type": "mistake",
       "wrong": "증류탑의 아래쪽에서 끓는점이 낮은 물질이 나온다.",
       "right": "끓는점이 낮은 물질은 위쪽까지 올라가서 나온다.",
       "why": "탑은 아래가 뜨겁고 위로 갈수록 덜 뜨거워요. 끓는점이 높은 물질은 아래쪽에서 먼저 액체가 되고, 낮은 물질은 기체로 더 올라가요."
      }
     ]
    }
   ],
   "questions": [
    {
     "type": "mc",
     "instruction": "증류에 대한 설명으로 옳은 것을 고르세요.",
     "text": "",
     "options": [
      "끓는점이 낮은 물질이 먼저 기체가 되어 나온다.",
      "녹는점 차이를 이용해 고체 혼합물을 나눈다.",
      "밀도가 큰 액체가 먼저 빠져나온다.",
      "나온 기체를 데워서 액체로 만든다.",
      "서로 섞이지 않는 액체만 나눌 수 있다."
     ],
     "answer": 0,
     "explanation": "증류는 끓는점 차를 이용해요. 끓는점이 낮은 물질이 먼저 끓어 나오고, 그 기체를 냉각해 액체로 모아요.",
     "cardRef": "s2-1-2-l1-c2",
     "star": true,
     "id": "s2-1-2-l1-mc01"
    },
    {
     "type": "mc",
     "instruction": "증류로 분리하기에 가장 알맞은 혼합물을 고르세요.",
     "text": "",
     "options": [
      "물과 에탄올",
      "물과 식용유",
      "모래와 소금",
      "쇠구슬과 스타이로폼",
      "좋은 볍씨와 쭉정이"
     ],
     "answer": 0,
     "explanation": "물과 에탄올은 서로 잘 섞이지만 끓는점(100 ℃, 78 ℃)이 달라 증류로 나눠요. 물과 식용유는 밀도 차, 모래와 소금은 녹는 정도의 차로 나눠요.",
     "cardRef": "s2-1-2-l1-c1",
     "star": false,
     "id": "s2-1-2-l1-mc02"
    },
    {
     "type": "mc",
     "instruction": "그림은 물과 에탄올 혼합물을 가열할 때의 온도 변화예요. 에탄올이 주로 끓어 나오는 구간을 고르세요.",
     "text": "",
     "figure": {
      "src": "science/img/s2-1-2-q-ethanol-curve.svg",
      "alt": "물과 에탄올 혼합물의 가열 곡선. 가로축 가열 시간, 세로축 온도(눈금 0, 50, 100 ℃). (가)는 곧게 올라가는 구간, (나)는 80 ℃ 아래에서 기울기가 완만해져 천천히 오르는 구간, (다)는 다시 가파르게 오르는 구간, (라)는 100 ℃에서 평평한 구간이다"
     },
     "options": [
      "(가)",
      "(나)",
      "(다)",
      "(라)",
      "(가)와 (라)"
     ],
     "answer": 1,
     "fixedOrder": true,
     "explanation": "(나)는 78 ℃ 부근에서 온도가 천천히 오르는 구간으로, 끓는점이 낮은 에탄올이 주로 끓어 나와요. (라)는 남은 물이 끓는 구간이에요.",
     "cardRef": "s2-1-2-l1-c3",
     "star": true,
     "id": "s2-1-2-l1-mc03"
    },
    {
     "type": "mc",
     "instruction": "그림은 물과 에탄올 혼합물을 가열할 때의 온도 변화예요. <보기>에서 옳은 것만 있는 대로 고른 것을 고르세요.",
     "text": "",
     "figure": {
      "src": "science/img/s2-1-2-q-ethanol-curve.svg",
      "alt": "물과 에탄올 혼합물의 가열 곡선. 가로축 가열 시간, 세로축 온도(눈금 0, 50, 100 ℃). (가)는 곧게 올라가는 구간, (나)는 80 ℃ 아래에서 기울기가 완만해져 천천히 오르는 구간, (다)는 다시 가파르게 오르는 구간, (라)는 100 ℃에서 평평한 구간이다"
     },
     "statements": [
      "ㄱ. (라) 구간에서 온도가 일정한 것은 남은 물이 끓기 때문이다.",
      "ㄴ. (다) 구간에서는 온도가 일정하게 유지된다.",
      "ㄷ. 같은 양의 혼합물을 같은 세기로 가열할 때, 에탄올이 더 많이 섞여 있으면 (나) 구간이 더 길어진다."
     ],
     "options": [
      "ㄱ",
      "ㄴ",
      "ㄱ, ㄷ",
      "ㄴ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
     ],
     "answer": 2,
     "fixedOrder": true,
     "explanation": "ㄱ·ㄷ은 맞아요. ㄴ: (다)는 에탄올이 거의 다 나간 뒤 온도가 다시 올라가는 구간이에요.",
     "cardRef": "s2-1-2-l1-c3",
     "star": true,
     "id": "s2-1-2-l1-mc04"
    },
    {
     "type": "mc",
     "instruction": "그림은 증류 장치예요. A~E 중 플라스크에서 나온 기체를 식혀 액체로 바꾸는 장치를 고르세요.",
     "text": "",
     "figure": {
      "src": "science/img/s2-1-2-q-distill-setup.svg",
      "alt": "증류 장치. 플라스크 속 온도계 끝(가지가 갈라지는 높이)이 A, 플라스크 바닥의 작은 조각들이 B, 비스듬한 관을 감싸고 찬물이 흐르는 냉각기가 C, 플라스크 속 액체가 D, 오른쪽 아래 액체가 모이는 삼각 플라스크가 E이다"
     },
     "options": [
      "A",
      "B",
      "C",
      "D",
      "E"
     ],
     "answer": 2,
     "fixedOrder": true,
     "explanation": "C는 냉각기예요. 둘레에 찬물이 흘러 안쪽 관을 지나는 기체를 식혀 액체로 바꿔요. 이렇게 생긴 액체가 E에 모여요.",
     "cardRef": "s2-1-2-l1-c2",
     "star": false,
     "id": "s2-1-2-l1-mc05"
    },
    {
     "type": "mc",
     "instruction": "증류 장치에서 온도계의 끝을 플라스크의 가지 달린 부분 높이에 두는 까닭을 고르세요.",
     "text": "",
     "options": [
      "빠져나가는 기체의 온도를 재려고",
      "끓고 있는 액체의 온도를 재려고",
      "액체가 갑자기 끓어오르는 것을 막으려고",
      "냉각기에 흐르는 물의 온도를 재려고",
      "플라스크가 깨지지 않게 하려고"
     ],
     "answer": 0,
     "explanation": "가지 높이에서 재는 온도는 지금 빠져나가는 기체의 온도예요. 이 온도로 어떤 물질이 나오는지 알 수 있어요.",
     "cardRef": "s2-1-2-l1-c2",
     "star": true,
     "id": "s2-1-2-l1-mc06"
    },
    {
     "type": "mc",
     "instruction": "원유를 증류탑에서 분리할 때, 탑의 위쪽에서 나오는 물질일수록 어떤 특징이 있는지 고르세요.",
     "text": "",
     "options": [
      "끓는점이 낮다.",
      "끓는점이 높다.",
      "밀도가 크다.",
      "물에 잘 녹는다.",
      "녹는점이 높다."
     ],
     "answer": 0,
     "explanation": "끓는점이 낮은 물질은 덜 뜨거운 위쪽까지 기체로 올라가서 나와요. 끓는점이 높은 물질은 아래쪽에서 나와요.",
     "cardRef": "s2-1-2-l1-c4",
     "star": true,
     "id": "s2-1-2-l1-mc07"
    },
    {
     "type": "mc",
     "instruction": "생활 속 증류에 대한 설명으로 옳은 것을 고르세요.",
     "text": "",
     "options": [
      "소줏고리로 얻은 소주는 처음 술보다 에탄올의 비율이 높다.",
      "바닷물을 증류하면 소금이 먼저 끓어 나와 받는 그릇에 모인다.",
      "원유 증류탑의 맨 아래쪽에서는 석유 가스가 나온다.",
      "원유 증류탑은 물질의 밀도 차를 이용한다.",
      "소줏고리는 물이 에탄올보다 먼저 끓는 것을 이용한다."
     ],
     "answer": 0,
     "explanation": "소줏고리는 끓는점이 낮은 에탄올이 먼저 끓어 나오는 것을 이용해 에탄올 비율이 높은 소주를 얻어요. 바닷물을 증류하면 물이 나오고 소금은 남아요. 증류탑은 끓는점 차를 이용하고, 석유 가스는 맨 위쪽, 중유는 아래쪽에서 나와요.",
     "cardRef": "s2-1-2-l1-c4",
     "star": false,
     "id": "s2-1-2-l1-mc08"
    },
    {
     "type": "mc",
     "instruction": "끓는점이 56 ℃인 아세톤과 100 ℃인 물이 섞인 혼합물을 증류했어요. 증류를 시작하고 처음 얻는 액체에서 비율이 더 높은 물질과 그 까닭을 바르게 짝 지은 것을 고르세요.",
     "text": "",
     "options": [
      "아세톤 – 끓는점이 낮아서",
      "아세톤 – 밀도가 작아서",
      "물 – 끓는점이 높아서",
      "물 – 양이 많아서",
      "두 물질의 비율이 같다 – 서로 잘 섞여서"
     ],
     "answer": 0,
     "explanation": "온도가 올라가면 끓는점이 낮은 아세톤이 먼저 끓어 나와서, 처음 얻는 액체에는 아세톤의 비율이 더 높아요. 증류는 밀도가 아니라 끓는점 차를 이용해요.",
     "cardRef": "s2-1-2-l1-c2",
     "star": false,
     "id": "s2-1-2-l1-mc09"
    },
    {
     "type": "ox",
     "instruction": "맞으면 O, 틀리면 X를 고르세요.",
     "text": "증류 장치의 냉각기에는 찬물을 위쪽으로 넣어 아래쪽으로 뺀다.",
     "answer": false,
     "explanation": "찬물은 아래쪽으로 넣어 위쪽으로 빼요. 그래야 냉각기 속이 찬물로 가득 차서 기체를 잘 식힐 수 있어요.",
     "cardRef": "s2-1-2-l1-c2",
     "star": false,
     "id": "s2-1-2-l1-ox01"
    },
    {
     "type": "ox",
     "instruction": "맞으면 O, 틀리면 X를 고르세요.",
     "text": "바닷물을 증류하면 순수한 물을 얻을 수 있다.",
     "answer": true,
     "explanation": "물은 끓어 나와 냉각기에서 다시 액체가 되고, 소금은 끓지 않고 플라스크에 남아요.",
     "cardRef": "s2-1-2-l1-c4",
     "star": false,
     "id": "s2-1-2-l1-ox02"
    },
    {
     "type": "ox",
     "instruction": "맞으면 O, 틀리면 X를 고르세요.",
     "text": "물과 에탄올 혼합물을 증류할 때 78 ℃ 부근에서 모은 액체는 순수한 에탄올이다.",
     "answer": false,
     "explanation": "78 ℃ 부근에서도 물이 조금씩 증발해 함께 나와요. 그래서 에탄올이 많은 혼합물이에요.",
     "cardRef": "s2-1-2-l1-c3",
     "star": true,
     "id": "s2-1-2-l1-ox03"
    },
    {
     "type": "short",
     "instruction": "빈칸에 알맞은 말을 쓰세요.",
     "text": "증류할 때 액체가 갑자기 끓어오르는 것을 막으려고 플라스크에 넣는 것을 ___(이)라고 한다.",
     "answers": [
      "끓임쪽"
     ],
     "explanation": "끓임쪽을 넣으면 거품이 고르게 생겨 액체가 갑자기 끓어 넘치지 않아요.",
     "cardRef": "s2-1-2-l1-c2",
     "star": true,
     "id": "s2-1-2-l1-sa01"
    },
    {
     "type": "short",
     "instruction": "빈칸에 알맞은 말을 쓰세요.",
     "text": "탁한 술을 끓여 에탄올 비율이 높은 맑은 소주를 얻던 우리 조상의 증류 도구를 ___(이)라고 한다.",
     "answers": [
      "소줏고리",
      "소주고리"
     ],
     "explanation": "소줏고리는 끓는점이 낮은 에탄올이 먼저 끓어 나오는 것을 이용한 증류 도구예요.",
     "cardRef": "s2-1-2-l1-c4",
     "star": false,
     "id": "s2-1-2-l1-sa02"
    },
    {
     "type": "short",
     "instruction": "빈칸에 알맞은 말을 쓰세요.",
     "text": "액체 혼합물을 가열하여 나오는 기체를 냉각해 다시 액체로 얻는 분리 방법을 ___(이)라고 한다.",
     "answers": [
      "증류"
     ],
     "explanation": "증류는 끓는점 차를 이용해요. 끓는점이 낮은 물질이 먼저 나와요.",
     "cardRef": "s2-1-2-l1-c2",
     "star": true,
     "id": "s2-1-2-l1-sa03"
    }
   ]
  },
  "s2-1-2-l2": {
   "id": "s2-1-2-l2",
   "subject": "science",
   "grade": "중2",
   "book": "과학2",
   "unit": {
    "id": "s2-1",
    "order": 1,
    "title": "물질의 특성"
   },
   "chapter": {
    "id": "s2-1-2",
    "order": 2,
    "title": "혼합물의 분리"
   },
   "order": 2,
   "title": "밀도 차로 분리하기",
   "goals": [
    "서로 섞이지 않는 액체 혼합물을 밀도 차로 분리할 수 있다.",
    "고체 혼합물을 분리할 때 알맞은 밀도의 액체를 고를 수 있다.",
    "생활 속에서 밀도 차를 이용한 분리의 예를 들 수 있다."
   ],
   "testPlan": {
    "mc": 3,
    "ox": 1,
    "short": 1
   },
   "review": {
    "status": "reviewed",
    "note": "Claude 작성, Gemini·GPT 검토 (2026-12-23). 고친 것 없음 (mc08은 ① mc08을 바꿔 겹침이 풀림)."
   },
   "cards": [
    {
     "id": "s2-1-2-l2-c1",
     "title": "섞이지 않는 액체의 분리",
     "star": 3,
     "blocks": [
      {
       "type": "key",
       "star": true,
       "text": "물과 식용유처럼 ==서로 섞이지 않는 액체==는 밀도가 큰 액체가 아래층, 작은 액체가 위층으로 나뉘어요."
      },
      {
       "type": "figure",
       "src": "science/img/s2-1-2-funnel.svg",
       "alt": "스탠드의 고리에 걸린 분별 깔때기. 위에 마개가 있고, 안에는 노란 식용유가 위층, 파란 물이 아래층으로 나뉘어 있다. 아래 관에 꼭지가 있고 그 아래에 비커가 있다. 식용유는 밀도가 작아 위층, 물은 밀도가 커서 아래층이고, 꼭지를 열면 아래층부터 나온다",
       "caption": "분별 깔때기로 물과 식용유 분리하기"
      },
      {
       "type": "key",
       "star": true,
       "text": "**분별 깔때기** 쓰는 법: 위의 마개를 열고 꼭지를 돌려 ==아래층 액체부터 빼내요==. 두 층의 경계가 꼭지에 닿으면 꼭지를 잠가요."
      },
      {
       "type": "key",
       "star": false,
       "text": "마개를 여는 까닭: 공기가 들어가야 액체가 잘 흘러내려요."
      },
      {
       "type": "tip",
       "kind": "구분",
       "title": "아래층 = 밀도 큰 액체 = 먼저 나옴",
       "text": "분별 깔때기에서는 **밀도가 큰 액체가 먼저** 나와요. 물(1.0)과 식용유(약 0.9)라면 물이 먼저예요."
      },
      {
       "type": "mistake",
       "wrong": "분별 깔때기로 물과 에탄올을 나눌 수 있다.",
       "right": "물과 에탄올은 서로 잘 섞여 층이 생기지 않으므로 증류로 나눈다.",
       "why": "분별 깔때기는 섞이지 않고 층이 생기는 액체에만 써요."
      },
      {
       "type": "exam",
       "text": "분별 깔때기 그림을 주고 **먼저 나오는 액체**나 **위층·아래층 액체**를 묻는 문제가 단골이에요."
      }
     ]
    },
    {
     "id": "s2-1-2-l2-c2",
     "title": "고체 혼합물의 분리",
     "star": 3,
     "blocks": [
      {
       "type": "key",
       "star": true,
       "text": "밀도가 다른 두 고체는 ==두 고체 밀도 사이의 밀도를 가진 액체==에 넣으면 하나는 뜨고 하나는 가라앉아요."
      },
      {
       "type": "figure",
       "src": "science/img/s2-1-2-solid-sep.svg",
       "alt": "밀도 1.1인 액체가 든 비커. 동그란 고체 A(밀도 0.9)는 액체 위에 떠 있고, 네모난 고체 B(밀도 1.4)는 바닥에 가라앉아 있다. 아래 수직선에 0.9(A), 1.1(액체), 1.4(B)가 표시되어 있고, 액체의 밀도는 두 고체 사이라고 적혀 있다",
       "caption": "밀도가 두 고체 사이인 액체에 넣기"
      },
      {
       "type": "key",
       "star": false,
       "text": "이때 쓰는 액체는 두 고체를 **녹이지 않아야** 해요."
      },
      {
       "type": "tip",
       "kind": "이해",
       "title": "액체는 '사이'에 끼워 넣기",
       "text": "고체 A가 0.9, B가 1.4이면 액체는 **0.9보다 크고 1.4보다 작게**. 그러면 액체보다 밀도가 작은 A는 뜨고, 큰 B는 가라앉아요."
      },
      {
       "type": "mistake",
       "wrong": "두 고체를 나누려면 두 고체보다 밀도가 큰 액체에 넣으면 된다.",
       "right": "두 고체보다 밀도가 크면 둘 다 뜬다. 액체의 밀도는 두 고체 사이여야 한다.",
       "why": "액체보다 밀도가 작은 것은 뜨고, 큰 것은 가라앉기 때문이에요."
      },
      {
       "type": "exam",
       "text": "두 고체의 밀도를 주고 **어떤 액체에 넣어야 나뉘는지** 고르는 문제가 자주 나와요."
      }
     ]
    },
    {
     "id": "s2-1-2-l2-c3",
     "title": "생활 속 밀도 차 분리",
     "star": 2,
     "blocks": [
      {
       "type": "table",
       "head": [
        "예",
        "어떻게 나뉘나"
       ],
       "rows": [
        [
         "좋은 볍씨 고르기",
         "소금물에 넣으면 속이 찬 볍씨는 가라앉고 쭉정이는 떠요"
        ],
        [
         "사금 채취",
         "그릇에 흙과 물을 담아 흔들면 밀도가 큰 금이 바닥에 남아요"
        ],
        [
         "바다에 유출된 기름",
         "기름이 물 위에 뜨므로 오일펜스로 막아 걷어 내요"
        ],
        [
         "스타이로폼과 모래",
         "물에 넣으면 스타이로폼은 뜨고 모래는 가라앉아요"
        ],
        [
         "신선한 달걀 고르기",
         "소금물에 넣으면 신선한 달걀은 가라앉고 오래된 달걀은 떠요"
        ]
       ]
      },
      {
       "type": "key",
       "star": true,
       "text": "볍씨를 고를 때 ==맹물보다 소금물==을 써요. 소금물은 물보다 밀도가 커서 덜 여문 볍씨까지 떠올라요."
      },
      {
       "type": "tip",
       "kind": "암기",
       "title": "볍·사·기·달",
       "text": "**볍**씨(소금물), **사**금(바닥에 남음), **기**름(물 위), **달**걀(소금물). 모두 뜨고 가라앉는 차이, 곧 밀도 차를 써요."
      },
      {
       "type": "mistake",
       "wrong": "오래된 달걀이 소금물에 뜨는 것은 달걀이 무거워졌기 때문이다.",
       "right": "오래된 달걀은 속의 물기가 빠지고 공기 주머니가 커져 밀도가 작아졌기 때문이다.",
       "why": "뜨고 가라앉는 것은 무게가 아니라 밀도로 정해져요."
      }
     ]
    }
   ],
   "questions": [
    {
     "type": "mc",
     "instruction": "분별 깔때기로 분리하기에 가장 알맞은 혼합물을 고르세요.",
     "text": "",
     "options": [
      "물과 식용유",
      "물과 에탄올",
      "물과 소금",
      "모래와 소금",
      "물과 설탕"
     ],
     "answer": 0,
     "explanation": "분별 깔때기는 서로 섞이지 않아 층이 생기는 액체에 써요. 물과 에탄올은 잘 섞여서 증류로 나눠요.",
     "cardRef": "s2-1-2-l2-c1",
     "star": true,
     "id": "s2-1-2-l2-mc01"
    },
    {
     "type": "mc",
     "instruction": "그림은 물(밀도 1.0 g/cm³)과 식용유(밀도 약 0.9 g/cm³)를 분별 깔때기에 넣은 모습이에요. (나)층의 액체와, 꼭지를 열었을 때 먼저 나오는 층을 바르게 짝 지은 것을 고르세요.",
     "text": "",
     "figure": {
      "src": "science/img/s2-1-2-q-funnel.svg",
      "alt": "스탠드의 고리에 걸린 분별 깔때기. 위에 마개가 있고, 안의 두 액체가 위층 (가)와 아래층 (나)로 나뉘어 있다. 아래 관에 꼭지가 있고 그 아래에 비커가 있다"
     },
     "options": [
      "물 – (나)층",
      "식용유 – (나)층",
      "물 – (가)층",
      "식용유 – (가)층",
      "물 – 두 층이 함께 나온다"
     ],
     "answer": 0,
     "explanation": "밀도가 큰 물이 아래층 (나)에 있어요. 꼭지는 아래에 있어서 (나)층의 물이 먼저 나와요.",
     "cardRef": "s2-1-2-l2-c1",
     "star": true,
     "id": "s2-1-2-l2-mc02"
    },
    {
     "type": "mc",
     "instruction": "밀도 차를 이용해 두 고체가 섞인 혼합물을 분리하려고 해요. <보기>에서 옳은 것만 있는 대로 고른 것을 고르세요.",
     "text": "",
     "statements": [
      "ㄱ. 두 고체의 밀도가 서로 달라야 한다.",
      "ㄴ. 쓰는 액체는 두 고체를 녹이지 않아야 한다.",
      "ㄷ. 두 고체 가운데 액체보다 밀도가 작은 고체가 위로 뜬다."
     ],
     "options": [
      "ㄱ",
      "ㄷ",
      "ㄱ, ㄴ",
      "ㄴ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
     ],
     "answer": 4,
     "fixedOrder": true,
     "explanation": "ㄱ·ㄴ·ㄷ 모두 맞아요. 액체의 밀도를 두 고체 사이로 고르면, 액체보다 밀도가 작은 고체는 뜨고 큰 고체는 가라앉아요.",
     "cardRef": "s2-1-2-l2-c2",
     "star": true,
     "id": "s2-1-2-l2-mc03"
    },
    {
     "type": "mc",
     "instruction": "밀도가 1.05 g/cm³인 플라스틱 A와 1.38 g/cm³인 플라스틱 B가 섞여 있어요. A는 뜨고 B는 가라앉게 하여 분리하려면 밀도가 얼마인 액체에 넣어야 하는지 고르세요. (단, 액체는 플라스틱을 녹이지 않는다.)",
     "text": "",
     "options": [
      "0.95 g/cm³",
      "1.00 g/cm³",
      "1.20 g/cm³",
      "1.45 g/cm³",
      "1.60 g/cm³"
     ],
     "answer": 2,
     "fixedOrder": true,
     "explanation": "액체의 밀도가 1.05보다 크고 1.38보다 작아야 A는 뜨고 B는 가라앉아요. 0.95·1.00이면 둘 다 가라앉고, 1.45·1.60이면 둘 다 떠요.",
     "cardRef": "s2-1-2-l2-c2",
     "star": true,
     "id": "s2-1-2-l2-mc04"
    },
    {
     "type": "mc",
     "instruction": "그림은 볍씨를 소금물에 넣은 모습이에요. 좋은 볍씨와 그렇게 고를 수 있는 까닭을 바르게 짝 지은 것을 고르세요.",
     "text": "",
     "figure": {
      "src": "science/img/s2-1-2-q-seeds.svg",
      "alt": "소금물이 든 비커에 볍씨를 넣은 모습. 일부 볍씨는 수면에 떠 있고 (가), 나머지 볍씨는 바닥에 가라앉아 있다 (나)"
     },
     "options": [
      "(가) – 밀도가 소금물보다 작아서 뜬다.",
      "(가) – 질량이 커서 위로 올라온다.",
      "(나) – 밀도가 소금물보다 커서 가라앉는다.",
      "(나) – 소금물에 녹지 않아서 가라앉는다.",
      "(가)와 (나) 모두 – 볍씨는 모두 같은 물질이다."
     ],
     "answer": 2,
     "fixedOrder": true,
     "explanation": "속이 꽉 찬 좋은 볍씨는 밀도가 소금물보다 커서 가라앉아요(나). 속이 덜 찬 쭉정이는 밀도가 작아 떠요(가).",
     "cardRef": "s2-1-2-l2-c3",
     "star": true,
     "id": "s2-1-2-l2-mc05"
    },
    {
     "type": "mc",
     "instruction": "사금을 모을 때 흙과 모래를 물과 함께 넓은 그릇에 담아 흔들어요. 이때 그릇 바닥에 금이 남는 까닭을 고르세요.",
     "text": "",
     "options": [
      "금의 밀도가 흙과 모래보다 크기 때문",
      "금의 끓는점이 낮기 때문",
      "금이 물에 잘 녹기 때문",
      "금의 밀도가 물보다 작기 때문",
      "금이 흙보다 가볍기 때문"
     ],
     "answer": 0,
     "explanation": "밀도가 큰 금은 아래로 가라앉아 바닥에 남고, 밀도가 작은 흙과 모래는 물에 씻겨 나가요.",
     "cardRef": "s2-1-2-l2-c3",
     "star": false,
     "id": "s2-1-2-l2-mc06"
    },
    {
     "type": "mc",
     "instruction": "바다에 기름이 유출되면 오일펜스를 둘러 기름을 모은 뒤 걷어 내요. 이 방법에 이용한 성질로 옳은 것을 고르세요.",
     "text": "",
     "options": [
      "기름이 물보다 밀도가 작아 물 위에 뜬다.",
      "기름이 물보다 밀도가 커서 가라앉는다.",
      "기름이 물보다 끓는점이 낮다.",
      "기름이 물에 잘 녹는다.",
      "기름은 온도가 높을수록 물에 잘 녹는다."
     ],
     "answer": 0,
     "explanation": "기름은 물과 섞이지 않고 밀도가 작아 물 위에 떠요. 그래서 오일펜스로 막아 모을 수 있어요.",
     "cardRef": "s2-1-2-l2-c3",
     "star": false,
     "id": "s2-1-2-l2-mc07"
    },
    {
     "type": "mc",
     "instruction": "다음 중 밀도 차를 이용한 분리가 아닌 것을 고르세요.",
     "text": "",
     "options": [
      "소금물에 볍씨를 넣어 좋은 볍씨를 고른다.",
      "스타이로폼과 모래를 물에 넣어 나눈다.",
      "물과 식용유를 분별 깔때기로 나눈다.",
      "바닷물을 증류해 마실 물을 얻는다.",
      "소금물에 달걀을 넣어 신선한 달걀을 고른다."
     ],
     "answer": 3,
     "explanation": "바닷물 증류는 끓는점 차를 이용해요. 나머지는 모두 뜨고 가라앉는 밀도 차를 이용해요.",
     "cardRef": "s2-1-2-l2-c3",
     "star": false,
     "id": "s2-1-2-l2-mc08"
    },
    {
     "type": "mc",
     "instruction": "신선한 달걀과 오래된 달걀을 소금물에 넣었더니 하나는 가라앉고 하나는 떴어요. 이에 대한 설명으로 옳은 것을 고르세요.",
     "text": "",
     "options": [
      "뜬 달걀은 오래된 달걀로, 밀도가 소금물보다 작아졌다.",
      "뜬 달걀은 신선한 달걀로, 밀도가 소금물보다 크다.",
      "가라앉은 달걀은 오래된 달걀로, 무게가 가벼워졌다.",
      "두 달걀의 밀도는 같고 모양만 다르다.",
      "소금물 대신 아주 진한 설탕물에 넣으면 두 달걀 모두 가라앉는다."
     ],
     "answer": 0,
     "explanation": "오래된 달걀은 물기가 빠지고 공기 주머니가 커져 밀도가 작아져서 떠요. 신선한 달걀은 밀도가 소금물보다 커서 가라앉아요.",
     "cardRef": "s2-1-2-l2-c3",
     "star": false,
     "id": "s2-1-2-l2-mc09"
    },
    {
     "type": "ox",
     "instruction": "맞으면 O, 틀리면 X를 고르세요.",
     "text": "스타이로폼 조각과 모래가 섞인 것을 물에 넣으면 스타이로폼은 뜨고 모래는 가라앉는다.",
     "answer": true,
     "explanation": "스타이로폼은 물보다 밀도가 작고, 모래는 물보다 밀도가 커요.",
     "cardRef": "s2-1-2-l2-c3",
     "star": false,
     "id": "s2-1-2-l2-ox01"
    },
    {
     "type": "ox",
     "instruction": "맞으면 O, 틀리면 X를 고르세요.",
     "text": "분별 깔때기는 물과 에탄올처럼 서로 잘 섞이는 액체를 분리하는 데 쓴다.",
     "answer": false,
     "explanation": "잘 섞이는 액체는 층이 생기지 않아요. 물과 에탄올은 끓는점 차를 이용해 증류로 나눠요.",
     "cardRef": "s2-1-2-l2-c1",
     "star": true,
     "id": "s2-1-2-l2-ox02"
    },
    {
     "type": "ox",
     "instruction": "맞으면 O, 틀리면 X를 고르세요.",
     "text": "좋은 볍씨를 고를 때 맹물보다 소금물을 쓰면 덜 여문 볍씨까지 떠올라 더 잘 고를 수 있다.",
     "answer": true,
     "explanation": "소금물은 물보다 밀도가 커서 속이 덜 찬 볍씨도 떠올라요. 가라앉은 것만 좋은 볍씨로 골라요.",
     "cardRef": "s2-1-2-l2-c3",
     "star": false,
     "id": "s2-1-2-l2-ox03"
    },
    {
     "type": "short",
     "instruction": "빈칸에 알맞은 말을 쓰세요.",
     "text": "서로 섞이지 않는 두 액체를 밀도 차로 분리할 때 쓰는, 아래에 꼭지가 달린 실험 기구를 ___(이)라고 한다.",
     "answers": [
      "분별 깔때기"
     ],
     "explanation": "분별 깔때기는 꼭지를 열어 밀도가 큰 아래층 액체부터 빼내요.",
     "cardRef": "s2-1-2-l2-c1",
     "star": true,
     "id": "s2-1-2-l2-sa01"
    },
    {
     "type": "short",
     "instruction": "빈칸에 알맞은 말을 쓰세요.",
     "text": "고체 혼합물을 밀도 차로 분리하려면, 두 고체 밀도의 ___에 해당하는 밀도를 가진 액체에 넣는다.",
     "answers": [
      "사이"
     ],
     "explanation": "액체의 밀도가 두 고체 사이여야 하나는 뜨고 하나는 가라앉아요.",
     "cardRef": "s2-1-2-l2-c2",
     "star": true,
     "id": "s2-1-2-l2-sa02"
    },
    {
     "type": "short",
     "instruction": "빈칸에 알맞은 말을 쓰세요.",
     "text": "분별 깔때기의 꼭지를 열기 전에 위쪽의 ___을(를) 열어야 액체가 잘 흘러내린다.",
     "answers": [
      "마개"
     ],
     "explanation": "마개를 열어야 공기가 들어가 액체가 잘 흘러내려요.",
     "cardRef": "s2-1-2-l2-c1",
     "star": false,
     "id": "s2-1-2-l2-sa03"
    }
   ]
  },
  "s2-1-2-l3": {
   "id": "s2-1-2-l3",
   "subject": "science",
   "grade": "중2",
   "book": "과학2",
   "unit": {
    "id": "s2-1",
    "order": 1,
    "title": "물질의 특성"
   },
   "chapter": {
    "id": "s2-1-2",
    "order": 2,
    "title": "혼합물의 분리"
   },
   "order": 3,
   "title": "용해도 차로 분리하기(거름·재결정)",
   "goals": [
    "물에 녹는 물질과 녹지 않는 물질을 거름으로 분리할 수 있다.",
    "용매에 따라 녹는 정도가 다른 것을 이용해 혼합물을 분리할 수 있다.",
    "온도에 따른 용해도 차를 이용한 재결정으로 순수한 물질을 얻을 수 있다."
   ],
   "testPlan": {
    "mc": 3,
    "ox": 1,
    "short": 1
   },
   "review": {
    "status": "reviewed",
    "note": "Claude 작성, Gemini·GPT 검토 (2026-12-23). 부모님 결정으로 카드 4 공식 조건·거른 액체 한 줄, mc09 새 문제(거른 액체)를 고침."
   },
   "cards": [
    {
     "id": "s2-1-2-l3-c1",
     "title": "거름",
     "star": 3,
     "blocks": [
      {
       "type": "key",
       "star": true,
       "text": "**거름**: 액체에 ==녹지 않는 고체를 거름종이로 걸러 내는 방법=="
      },
      {
       "type": "figure",
       "src": "science/img/s2-1-2-filter.svg",
       "alt": "거름 장치. 기울인 비커의 액체를 유리 막대를 따라 거름종이를 깐 깔때기에 붓는다. 거름종이 위에는 녹지 않는 알갱이가 남아 있다. 깔때기 끝의 긴 쪽은 아래 비커의 벽에 닿아 있고, 비커에는 거른 액체가 모인다",
       "caption": "거름 장치"
      },
      {
       "type": "key",
       "star": true,
       "text": "모래가 섞인 소금은 ==물에 녹이기 → 거르기 → 거른 액체 증발시키기== 순서로 나눠요. 모래는 거름종이에, 소금은 증발 접시에 남아요."
      },
      {
       "type": "table",
       "head": [
        "이렇게 해요",
        "까닭"
       ],
       "rows": [
        [
         "액체를 유리 막대를 따라 붓기",
         "액체가 넘치거나 튀지 않게 해요"
        ],
        [
         "깔때기 끝의 긴 쪽을 비커 벽에 대기",
         "거른 액체가 벽을 타고 흘러 튀지 않게 해요"
        ]
       ]
      },
      {
       "type": "tip",
       "kind": "이해",
       "title": "거름종이 = 아주 고운 체",
       "text": "물에 **녹은 알갱이는 거름종이를 통과**하고, **녹지 않은 고체 알갱이는 걸려요**. 그래서 소금물은 지나가고 모래는 남아요."
      },
      {
       "type": "mistake",
       "wrong": "소금물을 거름종이로 거르면 소금이 거름종이에 남는다.",
       "right": "녹아 있는 소금은 거름종이를 통과하고, 녹지 않은 물질만 남는다.",
       "why": "소금을 다시 얻으려면 거른 액체의 물을 증발시켜야 해요."
      }
     ]
    },
    {
     "id": "s2-1-2-l3-c2",
     "title": "용매에 따라 다른 녹는 정도",
     "star": 2,
     "blocks": [
      {
       "type": "key",
       "star": true,
       "text": "같은 물질도 ==용매에 따라 녹는 정도가 달라요==. 한쪽만 녹이는 용매를 골라 녹인 뒤 걸러요."
      },
      {
       "type": "table",
       "head": [
        "혼합물",
        "넣는 용매",
        "녹아서 통과",
        "거름종이에 남음"
       ],
       "rows": [
        [
         "소금 + 나프탈렌",
         "물",
         "소금",
         "나프탈렌"
        ],
        [
         "소금 + 나프탈렌",
         "에탄올",
         "나프탈렌",
         "소금"
        ]
       ]
      },
      {
       "type": "tip",
       "kind": "구분",
       "title": "어떤 용매냐에 따라 남는 것이 바뀐다",
       "text": "**물**에 넣으면 나프탈렌이, **에탄올**에 넣으면 소금이 거름종이에 남아요. 문제에서 용매가 무엇인지 꼭 확인해요."
      },
      {
       "type": "key",
       "star": false,
       "text": "생활 속 예: 티백으로 녹차를 우리면 물에 녹는 성분만 우러나오고 찻잎은 티백에 남아요. 드립 커피도 거름종이로 커피 가루를 걸러요."
      },
      {
       "type": "mistake",
       "wrong": "나프탈렌은 어떤 용매에도 녹지 않는다.",
       "right": "나프탈렌은 물에는 거의 녹지 않지만 에탄올에는 녹는다.",
       "why": "녹는 정도는 용매에 따라 달라요."
      },
      {
       "type": "exam",
       "text": "'이 혼합물을 에탄올에 넣고 거르면 무엇이 남나?'처럼 **용매를 바꿔 묻는** 함정 문제가 나와요."
      }
     ]
    },
    {
     "id": "s2-1-2-l3-c3",
     "title": "재결정",
     "star": 3,
     "blocks": [
      {
       "type": "key",
       "star": true,
       "text": "**재결정**: 불순물이 섞인 고체를 높은 온도의 용매에 녹인 뒤 식혀서 ==순수한 결정을 얻는 방법=="
      },
      {
       "type": "figure",
       "src": "science/img/s2-1-2-recrystal-steps.svg",
       "alt": "재결정 과정 세 단계. ① 비커를 가열해 높은 온도에서 고체를 모두 녹인다. ② 식히면 비커 바닥에 결정이 생긴다. ③ 깔때기에 거름종이를 깔고 걸러 결정만 거름종이에 남긴다",
       "caption": "재결정 과정"
      },
      {
       "type": "key",
       "star": true,
       "text": "재결정은 ==온도에 따른 용해도 차==를 이용해요. 온도에 따라 용해도가 크게 변하는 물질일수록 식힐 때 결정이 많이 나와요."
      },
      {
       "type": "figure",
       "src": "science/img/s2-1-1-solubility-curve.svg",
       "alt": "가로축 온도(0~80 ℃), 세로축 용해도(g/물 100 g). 질산 칼륨은 20 ℃에서 약 32, 40 ℃에서 약 64, 60 ℃에서 약 110, 80 ℃에서 약 169로 가파르게 오르고, 염화 나트륨은 약 36~38로 거의 평평하다",
       "caption": "질산 칼륨(가파름)과 염화 나트륨(평평함)"
      },
      {
       "type": "tip",
       "kind": "이해",
       "title": "많고 가파른 쪽은 나오고, 조금 섞인 쪽은 녹아 있다",
       "text": "질산 칼륨에 염화 나트륨이 **조금** 섞여 있으면, 식힐 때 질산 칼륨만 결정으로 나와요. 조금 섞인 염화 나트륨은 낮은 온도에서도 다 녹아 있을 수 있어서예요."
      },
      {
       "type": "mistake",
       "wrong": "재결정은 끓는점 차를 이용한다.",
       "right": "재결정은 온도에 따른 용해도 차를 이용한다.",
       "why": "끓는점 차를 이용하는 것은 증류예요."
      }
     ]
    },
    {
     "id": "s2-1-2-l3-c4",
     "title": "재결정 계산",
     "star": 3,
     "blocks": [
      {
       "type": "formula",
       "text": "나오는 결정의 양 = 녹아 있던 양 − 낮은 온도의 용해도 (녹아 있던 양이 더 적으면 0 g)",
       "unit": "g (물 100 g일 때)"
      },
      {
       "type": "key",
       "star": false,
       "text": "예: 80 ℃ 물 100 g에 질산 칼륨 100 g과 염화 나트륨 10 g을 모두 녹인 뒤 20 ℃로 식혀요. 20 ℃에서 질산 칼륨은 약 32 g, 염화 나트륨은 약 36 g까지 녹아요."
      },
      {
       "type": "key",
       "star": true,
       "text": "그래서 ==질산 칼륨만 100 − 32 = 68 g이 결정으로 나와요==. 염화 나트륨 10 g은 36 g보다 적어서 ==모두 녹아 있어요=="
      },
      {
       "type": "key",
       "star": false,
       "text": "결정을 거른 액체에는 20 ℃에서 녹을 수 있는 만큼의 질산 칼륨(약 32 g)과 염화 나트륨 10 g이 녹아 있어요."
      },
      {
       "type": "tip",
       "kind": "암기",
       "title": "빼기 전에 '녹을 수 있는 양'과 먼저 비교",
       "text": "녹아 있던 양이 낮은 온도의 용해도보다 **적으면 0 g**이에요. 물질마다 따로 비교한 뒤 빼요."
      },
      {
       "type": "mistake",
       "wrong": "식히면 섞여 있던 두 물질이 모두 결정으로 나온다.",
       "right": "낮은 온도의 용해도보다 많이 녹아 있던 물질만 결정으로 나온다.",
       "why": "녹을 수 있는 양보다 적게 녹아 있으면 계속 녹아 있어요."
      },
      {
       "type": "exam",
       "text": "두 물질이 섞인 혼합물을 식힐 때 **나오는 물질과 양**을 묻는 계산 문제가 단골이에요. 물질마다 따로 계산해 보세요."
      }
     ]
    }
   ],
   "questions": [
    {
     "type": "mc",
     "instruction": "다음 중 거름으로 분리하기에 가장 알맞은 것을 고르세요.",
     "text": "",
     "options": [
      "모래가 섞인 소금물에서 모래를 걸러 낸다.",
      "물과 에탄올 혼합물에서 에탄올을 얻는다.",
      "물과 식용유를 나눈다.",
      "바닷물에서 마실 물을 얻는다.",
      "좋은 볍씨와 쭉정이를 나눈다."
     ],
     "answer": 0,
     "explanation": "거름은 액체에 녹지 않는 고체를 걸러 내요. 모래는 물에 녹지 않아 거름종이에 남아요.",
     "cardRef": "s2-1-2-l3-c1",
     "star": true,
     "id": "s2-1-2-l3-mc01"
    },
    {
     "type": "mc",
     "instruction": "그림처럼 모래가 섞인 소금물을 걸렀어요. (라)에 모이는 것을 고르세요.",
     "text": "",
     "figure": {
      "src": "science/img/s2-1-2-q-filter.svg",
      "alt": "거름 장치. (가)는 비커의 액체를 따라 붓는 유리 막대, (나)는 깔때기에 깐 거름종이(위에 알갱이가 남아 있음), (다)는 아래 비커의 벽에 닿은 깔때기 끝, (라)는 아래 비커에 모인 액체이다"
     },
     "options": [
      "소금물",
      "모래",
      "소금",
      "순수한 물",
      "모래와 소금물"
     ],
     "answer": 0,
     "explanation": "녹아 있는 소금은 물과 함께 거름종이를 통과해 (라)에 모여요. 모래는 거름종이 (나)에 남아요.",
     "cardRef": "s2-1-2-l3-c1",
     "star": true,
     "id": "s2-1-2-l3-mc02"
    },
    {
     "type": "mc",
     "instruction": "거름 실험에 대한 설명으로 <보기>에서 옳은 것만 있는 대로 고른 것을 고르세요.",
     "text": "",
     "statements": [
      "ㄱ. 물에 녹아 있는 물질은 거름종이 위에 남는다.",
      "ㄴ. 액체는 유리 막대를 따라 붓는다.",
      "ㄷ. 깔때기 끝의 긴 쪽을 비커 벽에 닿게 한다."
     ],
     "options": [
      "ㄱ",
      "ㄷ",
      "ㄱ, ㄴ",
      "ㄴ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
     ],
     "answer": 3,
     "fixedOrder": true,
     "explanation": "ㄴ·ㄷ은 맞아요. ㄱ: 녹아 있는 물질은 거름종이를 통과하고, 녹지 않은 물질만 남아요.",
     "cardRef": "s2-1-2-l3-c1",
     "star": true,
     "id": "s2-1-2-l3-mc03"
    },
    {
     "type": "mc",
     "instruction": "모래가 섞인 소금에서 소금을 얻는 순서로 옳은 것을 고르세요.",
     "text": "",
     "options": [
      "물에 녹인다 → 거른다 → 거른 액체를 증발시킨다",
      "거른다 → 물에 녹인다 → 증발시킨다",
      "물에 녹인다 → 증발시킨다 → 거른다",
      "증발시킨다 → 물에 녹인다 → 거른다",
      "거른다 → 증발시킨다 → 물에 녹인다"
     ],
     "answer": 0,
     "explanation": "먼저 물에 녹여 소금만 녹게 하고, 걸러서 모래를 없앤 뒤, 거른 소금물의 물을 증발시켜요.",
     "cardRef": "s2-1-2-l3-c1",
     "star": false,
     "id": "s2-1-2-l3-mc04"
    },
    {
     "type": "mc",
     "instruction": "소금과 나프탈렌이 섞인 혼합물을 에탄올에 넣고 저은 뒤 걸렀어요. 거름종이에 남는 물질과 그 까닭을 바르게 짝 지은 것을 고르세요.",
     "text": "",
     "options": [
      "소금 – 에탄올에 거의 녹지 않아서",
      "나프탈렌 – 에탄올에 거의 녹지 않아서",
      "소금 – 에탄올에 잘 녹아서",
      "나프탈렌 – 에탄올에 잘 녹아서",
      "둘 다 남는다 – 에탄올은 아무것도 녹이지 못해서"
     ],
     "answer": 0,
     "explanation": "나프탈렌은 에탄올에 녹아 거름종이를 통과하고, 에탄올에 거의 녹지 않는 소금이 남아요. 물에 넣으면 반대로 나프탈렌이 남아요.",
     "cardRef": "s2-1-2-l3-c2",
     "star": true,
     "id": "s2-1-2-l3-mc05"
    },
    {
     "type": "mc",
     "instruction": "재결정으로 순수한 물질을 얻기에 가장 알맞은 물질의 특징을 고르세요.",
     "text": "",
     "options": [
      "온도에 따라 용해도가 크게 변한다.",
      "온도가 바뀌어도 용해도가 거의 같다.",
      "끓는점이 낮다.",
      "밀도가 물보다 작다.",
      "물에 전혀 녹지 않는다."
     ],
     "answer": 0,
     "explanation": "온도에 따른 용해도 차가 커야 식힐 때 결정이 많이 나와요. 용해도가 거의 그대로인 물질은 식혀도 결정이 별로 안 나와요.",
     "cardRef": "s2-1-2-l3-c3",
     "star": true,
     "id": "s2-1-2-l3-mc06"
    },
    {
     "type": "mc",
     "instruction": "그림은 물질 X와 Y의 용해도 곡선이에요. X 60 g과 Y 10 g이 섞인 혼합물을 80 ℃ 물 100 g에 모두 녹인 뒤 20 ℃로 식혔어요. 결정으로 나오는 물질과 질량을 고르세요.",
     "text": "",
     "figure": {
      "src": "science/img/s2-1-2-q-recrystal.svg",
      "alt": "가로축 온도(0~80 ℃), 세로축 용해도(g/물 100 g)인 물질 X와 Y의 용해도 곡선. X는 가파르게 올라가며 20 ℃에서 20, 80 ℃에서 100이라고 적혀 있다. Y는 거의 평평하며 20 ℃에서 30이라고 적혀 있다"
     },
     "options": [
      "X 20 g",
      "X 40 g",
      "X 60 g",
      "X 40 g과 Y 10 g",
      "아무것도 나오지 않는다."
     ],
     "answer": 1,
     "fixedOrder": true,
     "explanation": "20 ℃에서 X는 20 g까지 녹으므로 60 − 20 = 40 g이 나와요. 20 g은 녹아 있는 양이에요. Y는 20 ℃에서 30 g까지 녹을 수 있어서 10 g이 다 녹아 있어요.",
     "cardRef": "s2-1-2-l3-c4",
     "star": true,
     "id": "s2-1-2-l3-mc07"
    },
    {
     "type": "mc",
     "instruction": "다음 중 녹는 정도(용해도)의 차를 이용한 분리의 예를 고르세요.",
     "text": "",
     "options": [
      "티백으로 녹차를 우려 마신다.",
      "소금물에 볍씨를 넣어 좋은 볍씨를 고른다.",
      "소줏고리로 맑은 소주를 얻는다.",
      "원유를 증류탑에서 여러 물질로 나눈다.",
      "사금을 모을 때 그릇을 흔들어 금을 바닥에 남긴다."
     ],
     "answer": 0,
     "explanation": "녹차 티백은 물에 녹는 성분만 우러나오고 찻잎은 남아요. 볍씨·사금은 밀도 차, 소줏고리·증류탑은 끓는점 차예요.",
     "cardRef": "s2-1-2-l3-c2",
     "star": false,
     "id": "s2-1-2-l3-mc08"
    },
    {
     "type": "mc",
     "instruction": "60 ℃ 물 100 g에 질산 칼륨 80 g과 염화 나트륨 8 g을 모두 녹인 뒤 20 ℃로 식혀 나온 결정을 걸러 냈어요. 거른 액체에 녹아 있는 것을 바르게 나타낸 것을 고르세요. (단, 20 ℃에서 물 100 g에 질산 칼륨은 32 g, 염화 나트륨은 36 g까지 녹는다.)",
     "text": "",
     "options": [
      "질산 칼륨 32 g과 염화 나트륨 8 g",
      "염화 나트륨 8 g만",
      "질산 칼륨 48 g과 염화 나트륨 8 g",
      "질산 칼륨 32 g만",
      "아무것도 녹아 있지 않다."
     ],
     "answer": 0,
     "explanation": "질산 칼륨은 80 − 32 = 48 g이 결정으로 나오고, 20 ℃에서 녹을 수 있는 32 g은 녹아 있어요. 염화 나트륨 8 g은 36 g보다 적어서 모두 녹아 있어요.",
     "cardRef": "s2-1-2-l3-c4",
     "star": true,
     "id": "s2-1-2-l3-mc09"
    },
    {
     "type": "ox",
     "instruction": "맞으면 O, 틀리면 X를 고르세요.",
     "text": "거름종이를 통과한 액체에는 물에 녹아 있던 물질이 들어 있다.",
     "answer": true,
     "explanation": "녹은 물질은 거름종이를 통과해요. 그래서 모래를 거른 소금물에도 소금이 그대로 들어 있어요.",
     "cardRef": "s2-1-2-l3-c1",
     "star": false,
     "id": "s2-1-2-l3-ox01"
    },
    {
     "type": "ox",
     "instruction": "맞으면 O, 틀리면 X를 고르세요.",
     "text": "재결정은 끓는점 차를 이용한 분리 방법이다.",
     "answer": false,
     "explanation": "재결정은 온도에 따른 용해도 차를 이용해요. 끓는점 차를 이용하는 것은 증류예요.",
     "cardRef": "s2-1-2-l3-c3",
     "star": true,
     "id": "s2-1-2-l3-ox02"
    },
    {
     "type": "ox",
     "instruction": "맞으면 O, 틀리면 X를 고르세요.",
     "text": "온도가 바뀌어도 용해도가 거의 변하지 않는 염화 나트륨은 포화 용액을 식혀도 결정이 많이 나오지 않는다.",
     "answer": true,
     "explanation": "높은 온도와 낮은 온도의 용해도 차가 작아서, 식혀도 나오는 결정이 적어요.",
     "cardRef": "s2-1-2-l3-c3",
     "star": false,
     "id": "s2-1-2-l3-ox03"
    },
    {
     "type": "short",
     "instruction": "빈칸에 알맞은 말을 쓰세요.",
     "text": "액체에 녹지 않는 고체를 거름종이로 걸러 분리하는 방법을 ___(이)라고 한다.",
     "answers": [
      "거름"
     ],
     "explanation": "거름종이에는 녹지 않은 고체가 남고, 녹은 물질은 액체와 함께 통과해요.",
     "cardRef": "s2-1-2-l3-c1",
     "star": true,
     "id": "s2-1-2-l3-sa01"
    },
    {
     "type": "short",
     "instruction": "빈칸에 알맞은 말을 쓰세요.",
     "text": "불순물이 섞인 고체를 높은 온도의 용매에 녹인 뒤 식혀서 순수한 결정을 얻는 방법을 ___(이)라고 한다.",
     "answers": [
      "재결정"
     ],
     "explanation": "재결정은 온도에 따른 용해도 차를 이용해요.",
     "cardRef": "s2-1-2-l3-c3",
     "star": true,
     "id": "s2-1-2-l3-sa02"
    },
    {
     "type": "short",
     "instruction": "빈칸에 알맞은 수를 쓰세요.",
     "text": "60 ℃ 물 100 g에 질산 칼륨 50 g을 모두 녹인 뒤 20 ℃로 식혔다. 20 ℃에서 질산 칼륨의 용해도가 32 g/물 100 g이면, 결정으로 나오는 질산 칼륨은 ___ g이다.",
     "answers": [
      "18",
      "18g"
     ],
     "explanation": "50 − 32 = 18 g이 결정으로 나와요.",
     "cardRef": "s2-1-2-l3-c4",
     "star": true,
     "id": "s2-1-2-l3-sa03"
    }
   ]
  },
  "s2-2-1-l3": {
   "id": "s2-2-1-l3",
   "subject": "science",
   "grade": "중2",
   "book": "과학2",
   "unit": {
    "id": "s2-2",
    "order": 2,
    "title": "지권의 변화"
   },
   "chapter": {
    "id": "s2-2-1",
    "order": 1,
    "title": "지권의 구성"
   },
   "order": 1,
   "title": "지구계의 구성 요소",
   "goals": [
    "지구계를 이루는 다섯 가지 구성 요소를 말할 수 있다.",
    "우리 주변의 것들이 지구계의 어떤 구성 요소에 속하는지 구분할 수 있다."
   ],
   "testPlan": {
    "mc": 3,
    "ox": 1,
    "short": 1
   },
   "review": {
    "status": "reviewed",
    "note": "Claude 작성 (2026-12-24, 교육부 고시와 견주어 빠진 내용 보충). Gemini·GPT 검토(2026-12-24) 뒤 부모님이 정한 것만 고침."
   },
   "cards": [
    {
     "id": "s2-2-1-l3-c1",
     "title": "지구계의 구성 요소",
     "star": 3,
     "blocks": [
      {
       "type": "key",
       "star": false,
       "text": "**계**는 서로 영향을 주고받는 여러 요소가 모여 하나의 전체를 이룬 것이에요. 지구도 하나의 계라서 **지구계**라고 불러요."
      },
      {
       "type": "key",
       "star": true,
       "text": "지구계는 ==지권, 수권, 기권, 생물권, 외권== 다섯 가지로 이루어져 있어요."
      },
      {
       "type": "figure",
       "src": "science/img/s2-2-1-spheres.svg",
       "alt": "지구계의 구성 요소를 나타낸 그림. 하늘의 공기층은 기권, 바다는 수권, 땅과 땅속은 지권, 나무와 물고기는 생물권, 해와 달과 별이 있는 우주 공간은 외권이다",
       "caption": "지구계의 다섯 가지 구성 요소"
      },
      {
       "type": "tip",
       "kind": "암기",
       "title": "글자에 뜻이 들어 있어요",
       "text": "**지**(땅 地)권, **수**(물 水)권, **기**(공기 氣)권, **생물**권, **외**(바깥 外)권. 앞 글자만 보면 무엇인지 알 수 있어요."
      },
      {
       "type": "mistake",
       "wrong": "우주 공간은 지구 밖이니 지구계에 들어가지 않는다.",
       "right": "지구에 영향을 주는 외권도 지구계의 구성 요소이다.",
       "why": "태양의 빛과 열은 지구의 날씨와 생물에 큰 영향을 줘요."
      },
      {
       "type": "exam",
       "text": "그림의 A~E가 **어떤 권인지** 이름을 고르는 문제가 자주 나와요."
      }
     ]
    },
    {
     "id": "s2-2-1-l3-c2",
     "title": "지권 · 수권 · 기권",
     "star": 3,
     "blocks": [
      {
       "type": "table",
       "head": [
        "구성 요소",
        "무엇인가요",
        "예"
       ],
       "rows": [
        [
         "지권",
         "지구의 겉과 속을 이루는 부분",
         "암석, 토양, 지구 내부"
        ],
        [
         "수권",
         "지구에 있는 물",
         "바다, 강, 호수, 빙하, 지하수"
        ],
        [
         "기권",
         "지구를 둘러싼 공기층",
         "질소, 산소 같은 여러 기체"
        ]
       ]
      },
      {
       "type": "key",
       "star": true,
       "text": "지권은 땅의 겉면만이 아니라 ==지구 내부까지 모두== 포함해요. 그래서 맨틀과 핵도 지권이에요."
      },
      {
       "type": "key",
       "star": true,
       "text": "수권의 물은 대부분 **바닷물**이에요. ==얼어 있는 빙하와 땅속의 지하수도 수권==이에요."
      },
      {
       "type": "tip",
       "kind": "구분",
       "title": "있는 곳이 아니라 '무엇인지'를 봐요",
       "text": "지하수는 땅**속**에 있지만 **물**이니까 수권이에요. 빙하는 단단하게 얼어 있어도 **물**이니까 수권이에요."
      },
      {
       "type": "mistake",
       "wrong": "지하수는 땅속에 있으니 지권이다.",
       "right": "지하수는 물이므로 수권이다.",
       "why": "수권은 바다, 강, 빙하, 지하수처럼 지구에 있는 물을 말해요."
      }
     ]
    },
    {
     "id": "s2-2-1-l3-c3",
     "title": "생물권 · 외권",
     "star": 2,
     "blocks": [
      {
       "type": "table",
       "head": [
        "구성 요소",
        "무엇인가요",
        "예"
       ],
       "rows": [
        [
         "생물권",
         "지구에 사는 모든 생물",
         "사람, 동물, 식물, 버섯, 세균"
        ],
        [
         "외권",
         "기권 바깥의 우주 공간",
         "태양, 달, 별"
        ]
       ]
      },
      {
       "type": "key",
       "star": true,
       "text": "생물은 땅, 물, 공기 속 어디에나 살아요. 그래서 ==생물권은 지권, 수권, 기권에 걸쳐== 있어요."
      },
      {
       "type": "tip",
       "kind": "구분",
       "title": "바다에 살아도 생물은 생물권",
       "text": "물고기는 바다에 살지만 **생물**이니까 생물권이에요. 바닷물은 수권, 물고기는 생물권이에요."
      },
      {
       "type": "mistake",
       "wrong": "생물권은 동물과 식물이고, 사람은 들어가지 않는다.",
       "right": "사람도 생물이므로 생물권에 들어간다.",
       "why": "생물권은 지구에 사는 모든 생물을 말해요."
      },
      {
       "type": "more",
       "text": "구성 요소들은 서로 영향을 주고받아요. 화산(지권)에서 나온 화산재가 하늘(기권)을 덮으면 햇빛이 줄어들어 식물(생물권)이 잘 자라지 못하기도 해요."
      }
     ]
    }
   ],
   "questions": [
    {
     "type": "mc",
     "instruction": "그림은 지구계의 모습이에요. A~E의 이름을 바르게 짝 지은 것을 고르세요.",
     "text": "",
     "figure": {
      "src": "science/img/s2-2-1-q-spheres.svg",
      "alt": "지구계의 모습을 나타낸 그림. A는 하늘의 공기층, B는 바다, C는 땅과 땅속, D는 나무와 물고기, E는 해와 달과 별이 있는 우주 공간을 가리킨다"
     },
     "options": [
      "A 기권, B 수권, C 지권, D 생물권, E 외권",
      "A 외권, B 수권, C 지권, D 생물권, E 기권",
      "A 기권, B 지권, C 수권, D 생물권, E 외권",
      "A 기권, B 생물권, C 지권, D 수권, E 외권",
      "A 수권, B 기권, C 지권, D 외권, E 생물권"
     ],
     "answer": 0,
     "explanation": "공기층은 기권, 바다는 수권, 땅과 땅속은 지권, 나무와 물고기는 생물권, 우주 공간은 외권이에요.",
     "cardRef": "s2-2-1-l3-c1",
     "star": true,
     "id": "s2-2-1-l3-mc01"
    },
    {
     "type": "mc",
     "instruction": "지구계의 구성 요소가 아닌 것을 고르세요.",
     "text": "",
     "options": [
      "태양계",
      "생물권",
      "외권",
      "수권",
      "지권"
     ],
     "answer": 0,
     "explanation": "지구계의 구성 요소는 지권, 수권, 기권, 생물권, 외권이에요. 태양계는 태양과 그 둘레를 도는 천체들이 이루는 다른 계예요.",
     "cardRef": "s2-2-1-l3-c1",
     "star": false,
     "id": "s2-2-1-l3-mc02"
    },
    {
     "type": "mc",
     "instruction": "수권에 속하는 것끼리만 묶은 것을 고르세요.",
     "text": "",
     "options": [
      "바다, 빙하, 지하수",
      "강, 공기, 호수",
      "빙하, 토양, 바다",
      "지하수, 맨틀, 강",
      "호수, 물고기, 바다"
     ],
     "answer": 0,
     "explanation": "바다, 빙하, 지하수는 모두 물이라서 수권이에요. 공기는 기권, 토양과 맨틀은 지권, 물고기는 생물권이에요.",
     "cardRef": "s2-2-1-l3-c2",
     "star": true,
     "id": "s2-2-1-l3-mc03"
    },
    {
     "type": "mc",
     "instruction": "그림은 지구계의 모습이에요. <보기>에서 옳은 것만 있는 대로 고른 것을 고르세요.",
     "text": "",
     "figure": {
      "src": "science/img/s2-2-1-q-spheres.svg",
      "alt": "지구계의 모습을 나타낸 그림. A는 하늘의 공기층, B는 바다, C는 땅과 땅속, D는 나무와 물고기, E는 해와 달과 별이 있는 우주 공간을 가리킨다"
     },
     "statements": [
      "ㄱ. A는 여러 가지 기체로 이루어져 있다.",
      "ㄴ. 땅 위의 빙하는 B와 같은 구성 요소에 속한다.",
      "ㄷ. C는 땅의 겉면만 뜻하고, 지구 내부는 들어가지 않는다."
     ],
     "options": [
      "ㄱ",
      "ㄷ",
      "ㄱ, ㄴ",
      "ㄴ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
     ],
     "answer": 2,
     "fixedOrder": true,
     "explanation": "A(기권)는 질소, 산소 같은 여러 기체로 되어 있고, 빙하는 물이라서 B(수권)에 속해요. C(지권)에는 지구 내부도 들어가요.",
     "cardRef": "s2-2-1-l3-c2",
     "star": true,
     "id": "s2-2-1-l3-mc04"
    },
    {
     "type": "mc",
     "instruction": "지권에 대한 설명으로 옳은 것을 고르세요.",
     "text": "",
     "options": [
      "맨틀과 핵도 포함한다.",
      "지구를 둘러싼 공기층이다.",
      "땅속에 있는 지하수를 말한다.",
      "기권 바깥의 우주 공간이다.",
      "땅에 사는 동물과 식물을 말한다."
     ],
     "answer": 0,
     "explanation": "지권은 지구의 겉과 속을 이루는 부분이라 맨틀과 핵도 들어가요. 지하수는 수권, 동물과 식물은 생물권이에요.",
     "cardRef": "s2-2-1-l3-c2",
     "star": true,
     "id": "s2-2-1-l3-mc05"
    },
    {
     "type": "mc",
     "instruction": "외권에 속하는 것끼리만 묶은 것을 고르세요.",
     "text": "",
     "options": [
      "태양, 달, 별",
      "태양, 공기, 별",
      "달, 빙하, 태양",
      "별, 토양, 달",
      "달, 바다, 별"
     ],
     "answer": 0,
     "explanation": "외권은 기권 바깥의 우주 공간이에요. 태양, 달, 별이 있어요. 공기는 기권, 빙하와 바다는 수권, 토양은 지권이에요.",
     "cardRef": "s2-2-1-l3-c3",
     "star": false,
     "id": "s2-2-1-l3-mc06"
    },
    {
     "type": "mc",
     "instruction": "지구계의 구성 요소와 그 예를 바르게 짝 지은 것을 고르세요.",
     "text": "",
     "options": [
      "지권 – 토양",
      "기권 – 달",
      "외권 – 산소",
      "수권 – 해파리",
      "생물권 – 암석"
     ],
     "answer": 0,
     "explanation": "토양은 지권이에요. 달은 외권, 산소는 기권, 해파리는 생물권, 암석은 지권이에요.",
     "cardRef": "s2-2-1-l3-c2",
     "star": false,
     "id": "s2-2-1-l3-mc07"
    },
    {
     "type": "mc",
     "instruction": "지구계의 구성 요소에 대한 설명으로 옳지 않은 것을 고르세요.",
     "text": "",
     "options": [
      "사람은 생물권에 들어가지 않는다.",
      "외권은 기권 바깥의 우주 공간이다.",
      "수권의 물은 대부분 바닷물이다.",
      "지권에는 암석과 토양이 들어간다.",
      "기권은 지구를 둘러싸고 있다."
     ],
     "answer": 0,
     "explanation": "사람도 생물이라서 생물권에 들어가요. 나머지는 모두 옳은 설명이에요.",
     "cardRef": "s2-2-1-l3-c3",
     "star": true,
     "id": "s2-2-1-l3-mc08"
    },
    {
     "type": "mc",
     "instruction": "생물권이 분포하는 곳에 대한 설명으로 옳은 것을 고르세요.",
     "text": "",
     "options": [
      "지권, 수권, 기권에 걸쳐 있다.",
      "지권에만 있다.",
      "수권에만 있다.",
      "기권에만 있다.",
      "주로 외권에 있다."
     ],
     "answer": 0,
     "explanation": "생물은 땅과 땅속, 물속, 공기 속에 살아요. 그래서 생물권은 지권, 수권, 기권에 걸쳐 있어요.",
     "cardRef": "s2-2-1-l3-c3",
     "star": false,
     "id": "s2-2-1-l3-mc09"
    },
    {
     "type": "ox",
     "instruction": "맞으면 O, 틀리면 X를 고르세요.",
     "text": "지하수는 땅속에 있으므로 지권에 속한다.",
     "answer": false,
     "explanation": "지하수는 물이라서 수권에 속해요. 있는 곳이 아니라 무엇인지를 봐야 해요.",
     "cardRef": "s2-2-1-l3-c2",
     "star": true,
     "id": "s2-2-1-l3-ox01"
    },
    {
     "type": "ox",
     "instruction": "맞으면 O, 틀리면 X를 고르세요.",
     "text": "태양과 달이 있는 우주 공간도 지구계의 구성 요소이다.",
     "answer": true,
     "explanation": "기권 바깥의 우주 공간은 외권이에요. 외권도 지구에 영향을 주는 지구계의 구성 요소예요.",
     "cardRef": "s2-2-1-l3-c1",
     "star": false,
     "id": "s2-2-1-l3-ox02"
    },
    {
     "type": "ox",
     "instruction": "맞으면 O, 틀리면 X를 고르세요.",
     "text": "바다에 사는 고래는 수권에 속한다.",
     "answer": false,
     "explanation": "고래는 바다에 살지만 생물이라서 생물권에 속해요. 바닷물이 수권이에요.",
     "cardRef": "s2-2-1-l3-c3",
     "star": false,
     "id": "s2-2-1-l3-ox03"
    },
    {
     "type": "short",
     "instruction": "빈칸에 알맞은 말을 쓰세요.",
     "text": "서로 영향을 주고받는 여러 요소가 모여 하나의 전체를 이룬 것을 ___(이)라고 한다. (한 글자)",
     "answers": [
      "계"
     ],
     "explanation": "서로 영향을 주고받으며 하나의 전체를 이룬 것을 계라고 해요. 지구가 이루는 계가 지구계예요.",
     "cardRef": "s2-2-1-l3-c1",
     "star": false,
     "id": "s2-2-1-l3-sa01"
    },
    {
     "type": "short",
     "instruction": "빈칸에 알맞은 말을 쓰세요.",
     "text": "소나무, 버섯, 세균은 모두 지구계의 구성 요소 가운데 ___에 속한다.",
     "answers": [
      "생물권"
     ],
     "explanation": "지구에 사는 모든 생물은 생물권이에요. 버섯과 세균처럼 동물도 식물도 아닌 생물도 들어가요.",
     "cardRef": "s2-2-1-l3-c3",
     "star": true,
     "id": "s2-2-1-l3-sa02"
    },
    {
     "type": "short",
     "instruction": "빈칸에 알맞은 말을 쓰세요.",
     "text": "질소와 산소 같은 기체로 이루어져 지구를 둘러싼 층은 지구계의 구성 요소 가운데 ___이다.",
     "answers": [
      "기권",
      "대기권"
     ],
     "explanation": "지구를 둘러싼 공기층을 기권이라고 해요. 공기는 대부분 질소와 산소예요.",
     "cardRef": "s2-2-1-l3-c2",
     "star": true,
     "id": "s2-2-1-l3-sa03"
    }
   ]
  },
  "s2-2-1-l1": {
   "id": "s2-2-1-l1",
   "subject": "science",
   "grade": "중2",
   "book": "과학2",
   "unit": {
    "id": "s2-2",
    "order": 2,
    "title": "지권의 변화"
   },
   "chapter": {
    "id": "s2-2-1",
    "order": 1,
    "title": "지권의 구성"
   },
   "order": 2,
   "title": "지구 내부 구조",
   "goals": [
    "지구 내부가 지각, 맨틀, 외핵, 내핵으로 이루어져 있음을 안다.",
    "각 층의 상태와 특징, 대륙 지각과 해양 지각의 차이를 설명할 수 있다.",
    "지구 내부 구조를 지진파 분석으로 알아낸다는 것을 안다."
   ],
   "testPlan": {
    "mc": 3,
    "ox": 1,
    "short": 1
   },
   "review": {
    "status": "reviewed",
    "note": "Claude 작성 (2026-12-24). Gemini·GPT 검토(2026-12-24)에서 고칠 것 없음."
   },
   "cards": [
    {
     "id": "s2-2-1-l1-c1",
     "title": "지구 내부의 층",
     "star": 3,
     "blocks": [
      {
       "type": "key",
       "star": true,
       "text": "지구 내부는 겉에서부터 ==지각 → 맨틀 → 외핵 → 내핵== 네 층으로 되어 있어요."
      },
      {
       "type": "figure",
       "src": "science/img/s2-2-1-earth-layers.svg",
       "alt": "지구를 반으로 자른 단면. 겉에서부터 아주 얇은 지각(고체, 가장 얇음), 두꺼운 맨틀(고체, 부피가 가장 큼), 외핵(액체, 주로 철·니켈), 중심의 내핵(고체, 온도가 가장 높음)이 있다. 아래 깊이 눈금에 0, 2900, 5100, 6400 km가 표시되어 있어 맨틀과 외핵의 경계는 약 2900 km, 외핵과 내핵의 경계는 약 5100 km, 중심은 약 6400 km이다. 지각은 실제보다 두껍게 그렸다",
       "caption": "지구 내부 구조"
      },
      {
       "type": "table",
       "head": [
        "층",
        "깊이",
        "상태",
        "특징"
       ],
       "rows": [
        [
         "지각",
         "지표 ~ 약 35 km (대륙)",
         "고체",
         "가장 얇은 겉 부분"
        ],
        [
         "맨틀",
         "~ 약 2900 km",
         "고체",
         "부피가 가장 커요 (지구의 약 80 %)"
        ],
        [
         "외핵",
         "~ 약 5100 km",
         "액체",
         "주로 철과 니켈"
        ],
        [
         "내핵",
         "~ 약 6400 km (중심)",
         "고체",
         "주로 철과 니켈, 온도가 가장 높아요"
        ]
       ]
      },
      {
       "type": "key",
       "star": false,
       "text": "깊이 들어갈수록 온도와 압력이 높아져요."
      },
      {
       "type": "tip",
       "kind": "암기",
       "title": "지·맨·외·내, 외핵만 액체",
       "text": "겉에서부터 **지**각 → **맨**틀 → **외**핵 → **내**핵. 네 층 가운데 **외핵만 액체**예요."
      },
      {
       "type": "mistake",
       "wrong": "맨틀은 뜨거워서 액체 상태다.",
       "right": "맨틀은 고체 상태다.",
       "why": "맨틀은 아주 느리게 움직일 수 있지만 고체예요. 액체인 층은 외핵뿐이에요."
      },
      {
       "type": "exam",
       "text": "그림에 A~D를 표시하고 **액체인 층**, **부피가 가장 큰 층**을 묻는 문제가 단골이에요."
      }
     ]
    },
    {
     "id": "s2-2-1-l1-c2",
     "title": "지각: 대륙 지각과 해양 지각",
     "star": 2,
     "blocks": [
      {
       "type": "figure",
       "src": "science/img/s2-2-1-crust.svg",
       "alt": "대륙과 해양 아래 지각의 단면. 왼쪽 대륙 아래의 대륙 지각은 두껍고(평균 약 35 km), 오른쪽 바다 아래의 해양 지각은 얇다(약 5 km). 지각 아래는 맨틀이고, 지각과 맨틀의 경계를 빨간 점선으로 표시해 모호면이라고 적었다. 실제 두께 비율과 다르게 그렸다",
       "caption": "대륙 지각과 해양 지각"
      },
      {
       "type": "key",
       "star": true,
       "text": "==대륙 지각이 해양 지각보다 두꺼워요==. 대륙 지각은 평균 약 35 km, 해양 지각은 약 5 km예요."
      },
      {
       "type": "key",
       "star": false,
       "text": "지각과 맨틀의 경계를 **모호면**(모호로비치치 불연속면)이라고 해요."
      },
      {
       "type": "tip",
       "kind": "이해",
       "title": "지각은 달걀 껍데기",
       "text": "지구를 삶은 달걀에 비유하면 **껍데기는 지각, 흰자는 맨틀, 노른자는 핵**이에요. 가장 두꺼운 대륙 지각도 지구 반지름(약 6400 km)에 비하면 껍데기처럼 아주 얇아요."
      },
      {
       "type": "mistake",
       "wrong": "지각은 어디서나 두께가 같다.",
       "right": "대륙 지각은 두껍고 해양 지각은 얇다.",
       "why": "대륙 아래의 지각이 바다 아래의 지각보다 훨씬 두꺼워요."
      }
     ]
    },
    {
     "id": "s2-2-1-l1-c3",
     "title": "지구 내부를 알아내는 방법",
     "star": 3,
     "blocks": [
      {
       "type": "key",
       "star": true,
       "text": "지구 내부는 직접 들어가 볼 수 없어서 ==지진파를 분석해서== 알아내요. 가장 많이 쓰는 방법이에요."
      },
      {
       "type": "key",
       "star": true,
       "text": "지진파는 ==지나가는 물질의 상태와 성질에 따라 빠르기가 달라져요==. 그래서 빠르기가 갑자기 변하는 곳을 경계로 층을 나눠요."
      },
      {
       "type": "table",
       "head": [
        "방법",
        "알 수 있는 것",
        "한계"
       ],
       "rows": [
        [
         "시추 (땅을 깊이 뚫기)",
         "땅속 물질을 직접 확인",
         "가장 깊이 뚫은 것도 약 12 km"
        ],
        [
         "화산 분출물 조사",
         "땅속에서 올라온 물질",
         "아주 깊은 곳은 알 수 없어요"
        ],
        [
         "운석 연구",
         "지구를 이루는 물질의 성분",
         "지구 내부를 직접 본 것은 아니에요"
        ],
        [
         "지진파 분석",
         "지구 내부 전체의 층 구조",
         "—"
        ]
       ]
      },
      {
       "type": "tip",
       "kind": "구분",
       "title": "지구 내부 '전체'를 아는 건 지진파",
       "text": "시추와 화산 분출물로는 **얕은 곳**만 알 수 있어요. 지구 중심까지 **전체 구조**를 알아낸 것은 **지진파 분석** 덕분이에요."
      },
      {
       "type": "mistake",
       "wrong": "시추로 지구 중심까지 뚫어 내부를 직접 확인했다.",
       "right": "가장 깊게 뚫은 시추공도 약 12 km라서, 지구 내부 대부분은 지진파로 알아낸다.",
       "why": "깊이 들어갈수록 온도와 압력이 매우 높아져서 더 뚫기 어려워요."
      },
      {
       "type": "more",
       "title": "더 알아보기",
       "text": "지진파 가운데 S파는 고체만 지나가고 액체는 지나가지 못해요. S파가 외핵을 지나가지 못하는 것을 보고 외핵이 액체라는 것을 알아냈어요."
      },
      {
       "type": "exam",
       "text": "'지구 내부 구조를 알아내는 **가장 효과적인 방법**'은 **지진파 분석**이에요."
      }
     ]
    }
   ],
   "questions": [
    {
     "type": "mc",
     "instruction": "그림은 지구 내부 구조를 나타낸 거예요. A~D 중 액체 상태인 층을 고르세요.",
     "text": "",
     "figure": {
      "src": "science/img/s2-2-1-q-earth-layers.svg",
      "alt": "지구를 반으로 자른 단면. 겉의 아주 얇은 층이 A, 그 아래 두꺼운 층이 B, 그 안쪽 층이 C, 중심의 층이 D이다. 아래 깊이 눈금에 0, 2900, 5100, 6400 km가 표시되어 있다. B와 C의 경계는 2900 km, C와 D의 경계는 5100 km, 중심은 6400 km 자리이다"
     },
     "options": [
      "A",
      "B",
      "C",
      "D",
      "B와 C"
     ],
     "answer": 2,
     "fixedOrder": true,
     "explanation": "C는 외핵으로, 네 층 가운데 유일하게 액체 상태예요. A(지각), B(맨틀), D(내핵)는 고체예요.",
     "cardRef": "s2-2-1-l1-c1",
     "star": true,
     "id": "s2-2-1-l1-mc01"
    },
    {
     "type": "mc",
     "instruction": "외핵과 내핵에 대한 설명으로 옳은 것을 고르세요.",
     "text": "",
     "options": [
      "둘 다 주로 철과 니켈로 이루어져 있다.",
      "외핵은 고체, 내핵은 액체 상태이다.",
      "내핵은 외핵보다 온도가 낮다.",
      "외핵은 지각 바로 아래에 있다.",
      "내핵은 지구 부피의 대부분을 차지한다."
     ],
     "answer": 0,
     "explanation": "외핵과 내핵은 주로 철과 니켈로 되어 있어요. 외핵은 액체, 내핵은 고체이고, 더 깊은 내핵이 더 뜨거워요. 지각 바로 아래는 맨틀이고, 부피가 가장 큰 층도 맨틀이에요.",
     "cardRef": "s2-2-1-l1-c1",
     "star": false,
     "id": "s2-2-1-l1-mc02"
    },
    {
     "type": "mc",
     "instruction": "그림은 지구 내부 구조를 나타낸 거예요. <보기>에서 옳은 것만 있는 대로 고른 것을 고르세요.",
     "text": "",
     "figure": {
      "src": "science/img/s2-2-1-q-earth-layers.svg",
      "alt": "지구를 반으로 자른 단면. 겉의 아주 얇은 층이 A, 그 아래 두꺼운 층이 B, 그 안쪽 층이 C, 중심의 층이 D이다. 아래 깊이 눈금에 0, 2900, 5100, 6400 km가 표시되어 있다. B와 C의 경계는 2900 km, C와 D의 경계는 5100 km, 중심은 6400 km 자리이다"
     },
     "statements": [
      "ㄱ. A는 B보다 부피가 크다.",
      "ㄴ. D는 고체 상태이다.",
      "ㄷ. 온도는 D가 C보다 높다."
     ],
     "options": [
      "ㄱ",
      "ㄷ",
      "ㄱ, ㄴ",
      "ㄴ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
     ],
     "answer": 3,
     "fixedOrder": true,
     "explanation": "ㄴ·ㄷ은 맞아요. 내핵(D)은 고체이고, 깊이 들어갈수록 온도가 높아 D가 C보다 뜨거워요. ㄱ: 부피가 가장 큰 층은 맨틀(B)이에요.",
     "cardRef": "s2-2-1-l1-c1",
     "star": true,
     "id": "s2-2-1-l1-mc03"
    },
    {
     "type": "mc",
     "instruction": "지구 내부를 직접 들어가 조사하기 어려운 까닭으로 가장 알맞은 것을 고르세요.",
     "text": "",
     "options": [
      "깊이 들어갈수록 온도와 압력이 매우 높아지기 때문",
      "지구 내부는 모두 액체로 되어 있기 때문",
      "지구 내부는 텅 비어 있기 때문",
      "지각은 너무 단단해서 조금도 뚫을 수 없기 때문",
      "지구 내부에는 물질이 전혀 없기 때문"
     ],
     "answer": 0,
     "explanation": "깊이 들어갈수록 온도와 압력이 매우 높아져서 가장 깊게 뚫은 시추공도 약 12 km에 그쳐요. 지각은 뚫을 수 있지만 깊이에 한계가 있어요.",
     "cardRef": "s2-2-1-l1-c3",
     "star": false,
     "id": "s2-2-1-l1-mc04"
    },
    {
     "type": "mc",
     "instruction": "지진파를 분석하면 지구 내부 구조를 알 수 있는 까닭으로 옳은 것을 고르세요.",
     "text": "",
     "options": [
      "지진파는 지나가는 물질의 상태와 성질에 따라 빠르기가 달라지기 때문",
      "지진파는 지구 표면으로만 퍼져 나가기 때문",
      "지진파는 어느 물질을 지나도 빠르기가 같기 때문",
      "지진파는 지구 중심에서만 생기기 때문",
      "지진파는 지구 내부의 물질을 밖으로 가지고 나오기 때문"
     ],
     "answer": 0,
     "explanation": "지진파는 물질의 상태와 성질에 따라 빠르기가 달라지고, 층의 경계에서 꺾이거나 반사돼요. 빠르기가 갑자기 변하는 곳을 경계로 층을 나눠요.",
     "cardRef": "s2-2-1-l1-c3",
     "star": true,
     "id": "s2-2-1-l1-mc05"
    },
    {
     "type": "mc",
     "instruction": "지표에서 지구 중심 쪽으로 층을 차례대로 나열한 것을 고르세요.",
     "text": "",
     "options": [
      "지각 → 맨틀 → 외핵 → 내핵",
      "지각 → 외핵 → 맨틀 → 내핵",
      "맨틀 → 지각 → 외핵 → 내핵",
      "지각 → 맨틀 → 내핵 → 외핵",
      "내핵 → 외핵 → 맨틀 → 지각"
     ],
     "answer": 0,
     "explanation": "겉에서부터 지각, 맨틀, 외핵, 내핵 순서예요. 마지막 보기는 지구 중심에서 지표 쪽으로 거꾸로 나열한 거예요.",
     "cardRef": "s2-2-1-l1-c1",
     "star": true,
     "id": "s2-2-1-l1-mc06"
    },
    {
     "type": "mc",
     "instruction": "대륙 지각과 해양 지각을 비교한 것으로 옳은 것을 고르세요.",
     "text": "",
     "options": [
      "대륙 지각이 해양 지각보다 두껍다.",
      "해양 지각이 대륙 지각보다 두껍다.",
      "두 지각의 두께는 같다.",
      "해양 지각은 맨틀보다 깊은 곳에 있다.",
      "대륙 지각은 액체 상태이다."
     ],
     "answer": 0,
     "explanation": "대륙 지각은 평균 약 35 km, 해양 지각은 약 5 km로 대륙 지각이 더 두꺼워요. 지각은 모두 맨틀 위에 있는 고체예요.",
     "cardRef": "s2-2-1-l1-c2",
     "star": true,
     "id": "s2-2-1-l1-mc07"
    },
    {
     "type": "mc",
     "instruction": "그림은 지구 내부 구조와 깊이를 나타낸 거예요. 맨틀과 외핵의 경계는 지표에서 깊이 약 몇 km인지 고르세요.",
     "text": "",
     "figure": {
      "src": "science/img/s2-2-1-q-earth-layers.svg",
      "alt": "지구를 반으로 자른 단면. 겉의 아주 얇은 층이 A, 그 아래 두꺼운 층이 B, 그 안쪽 층이 C, 중심의 층이 D이다. 아래 깊이 눈금에 0, 2900, 5100, 6400 km가 표시되어 있다. B와 C의 경계는 2900 km, C와 D의 경계는 5100 km, 중심은 6400 km 자리이다"
     },
     "options": [
      "약 35 km",
      "약 2900 km",
      "약 5100 km",
      "약 6400 km",
      "약 12800 km"
     ],
     "answer": 1,
     "fixedOrder": true,
     "explanation": "B는 맨틀, C는 외핵이에요. 두 층의 경계는 깊이 약 2900 km예요. 5100 km는 외핵과 내핵의 경계, 6400 km는 지구 중심이에요.",
     "cardRef": "s2-2-1-l1-c1",
     "star": false,
     "id": "s2-2-1-l1-mc08"
    },
    {
     "type": "mc",
     "instruction": "지구 내부 구조를 삶은 달걀에 비유할 때, 바르게 짝 지은 것을 고르세요.",
     "text": "",
     "options": [
      "껍데기 – 지각",
      "껍데기 – 맨틀",
      "흰자 – 핵",
      "노른자 – 맨틀",
      "노른자 – 지각"
     ],
     "answer": 0,
     "explanation": "얇은 껍데기는 지각, 두꺼운 흰자는 맨틀, 가운데 노른자는 핵(외핵과 내핵)에 해당해요.",
     "cardRef": "s2-2-1-l1-c2",
     "star": false,
     "id": "s2-2-1-l1-mc09"
    },
    {
     "type": "ox",
     "instruction": "맞으면 O, 틀리면 X를 고르세요.",
     "text": "지구 내부는 깊이 들어갈수록 온도가 높아진다.",
     "answer": true,
     "explanation": "깊이 들어갈수록 온도와 압력이 높아져서 중심의 내핵이 가장 뜨거워요.",
     "cardRef": "s2-2-1-l1-c1",
     "star": false,
     "id": "s2-2-1-l1-ox01"
    },
    {
     "type": "ox",
     "instruction": "맞으면 O, 틀리면 X를 고르세요.",
     "text": "맨틀은 지구 내부에서 부피가 가장 작은 층이다.",
     "answer": false,
     "explanation": "맨틀은 지구 부피의 약 80 %를 차지해 부피가 가장 커요.",
     "cardRef": "s2-2-1-l1-c1",
     "star": true,
     "id": "s2-2-1-l1-ox02"
    },
    {
     "type": "ox",
     "instruction": "맞으면 O, 틀리면 X를 고르세요.",
     "text": "지각은 지구 내부의 네 층 가운데 가장 얇다.",
     "answer": true,
     "explanation": "지각은 대륙에서 평균 약 35 km, 해양에서 약 5 km로 네 층 가운데 가장 얇아요.",
     "cardRef": "s2-2-1-l1-c2",
     "star": false,
     "id": "s2-2-1-l1-ox03"
    },
    {
     "type": "short",
     "instruction": "빈칸에 알맞은 말을 쓰세요.",
     "text": "지구 내부 구조를 알아낼 때 가장 많이 쓰는 방법은 ___ 분석이다.",
     "answers": [
      "지진파"
     ],
     "explanation": "지진파는 지나가는 물질에 따라 빠르기가 달라져서 지구 내부 전체의 층 구조를 알려 줘요.",
     "cardRef": "s2-2-1-l1-c3",
     "star": true,
     "id": "s2-2-1-l1-sa01"
    },
    {
     "type": "short",
     "instruction": "빈칸에 알맞은 말을 쓰세요.",
     "text": "지각과 맨틀의 경계면을 ___(이)라고 한다.",
     "answers": [
      "모호면",
      "모호로비치치 불연속면",
      "모호로비치치면"
     ],
     "explanation": "지각과 맨틀의 경계를 모호면(모호로비치치 불연속면)이라고 해요.",
     "cardRef": "s2-2-1-l1-c2",
     "star": false,
     "id": "s2-2-1-l1-sa02"
    },
    {
     "type": "short",
     "instruction": "빈칸에 알맞은 말을 쓰세요.",
     "text": "지구 내부의 네 층 가운데 가장 안쪽, 지구 중심에 있는 층은 ___이다.",
     "answers": [
      "내핵"
     ],
     "explanation": "지구 중심에는 고체 상태의 내핵이 있어요. 주로 철과 니켈로 되어 있고 온도가 가장 높아요.",
     "cardRef": "s2-2-1-l1-c1",
     "star": false,
     "id": "s2-2-1-l1-sa03"
    }
   ]
  },
  "s2-2-1-l2": {
   "id": "s2-2-1-l2",
   "subject": "science",
   "grade": "중2",
   "book": "과학2",
   "unit": {
    "id": "s2-2",
    "order": 2,
    "title": "지권의 변화"
   },
   "chapter": {
    "id": "s2-2-1",
    "order": 1,
    "title": "지권의 구성"
   },
   "order": 3,
   "title": "광물과 광물 구별",
   "goals": [
    "암석이 광물로 이루어져 있고, 주요 조암 광물이 무엇인지 안다.",
    "색, 조흔색, 굳기, 자성, 염산과의 반응으로 광물을 구별할 수 있다.",
    "겉보기 색이 비슷한 광물을 알맞은 특성으로 구별할 수 있다."
   ],
   "testPlan": {
    "mc": 3,
    "ox": 1,
    "short": 1
   },
   "review": {
    "status": "reviewed",
    "note": "Claude 작성 (2026-12-24). Gemini·GPT 검토(2026-12-24) 뒤 부모님이 정한 것만 고침: 카드 4 그림 글자와 그림 설명(방해석에 흠집)."
   },
   "cards": [
    {
     "id": "s2-2-1-l2-c1",
     "title": "광물과 조암 광물",
     "star": 2,
     "blocks": [
      {
       "type": "key",
       "star": true,
       "text": "**광물**: 암석을 이루는 작은 알갱이. ==암석은 여러 광물이 모여 이루어져요=="
      },
      {
       "type": "figure",
       "src": "science/img/s2-2-1-granite-minerals.svg",
       "alt": "화강암 조각을 크게 그린 모식도. 흰색·분홍색 알갱이(장석, 가장 많음), 무색·흰색으로 유리처럼 반짝이는 알갱이(석영), 검은 알갱이(흑운모, 얇은 판처럼 쪼개짐)가 섞여 있다",
       "caption": "화강암을 이루는 광물 (모식도)"
      },
      {
       "type": "key",
       "star": true,
       "text": "**조암 광물**: 암석을 이루는 주된 광물. ==장석이 가장 많고, 그다음이 석영==이에요. 흑운모, 휘석, 각섬석, 감람석도 조암 광물이에요."
      },
      {
       "type": "tip",
       "kind": "암기",
       "title": "장석 1등, 석영 2등",
       "text": "조암 광물 가운데 **장석**이 가장 많고 **석영**이 두 번째예요. 화강암에서 흰·분홍 알갱이가 장석, 투명하게 반짝이는 알갱이가 석영, 검은 알갱이가 **흑운모**(얇은 판처럼 쪼개져요)예요."
      },
      {
       "type": "mistake",
       "wrong": "광물과 암석은 같은 말이다.",
       "right": "암석은 여러 광물 알갱이가 모여 이루어진 것이다.",
       "why": "광물은 암석을 이루는 재료이고, 암석은 그 재료가 모인 덩어리예요."
      }
     ]
    },
    {
     "id": "s2-2-1-l2-c2",
     "title": "색과 조흔색",
     "star": 3,
     "blocks": [
      {
       "type": "key",
       "star": true,
       "text": "**조흔색**: 광물을 ==조흔판(초벌구이 자기판)에 긁었을 때 나오는 가루의 색=="
      },
      {
       "type": "figure",
       "src": "science/img/s2-2-1-streak.svg",
       "alt": "겉보기 색이 모두 노란 금, 황철석, 황동석을 조흔판(초벌구이 자기판)에 긁은 모습. 금은 노란색 줄, 황철석은 검은색 줄, 황동석은 녹흑색 줄이 생긴다",
       "caption": "겉보기 색이 같은 세 광물의 조흔색"
      },
      {
       "type": "key",
       "star": true,
       "text": "겉보기 색이 같아도 ==조흔색이 다르면 다른 광물==이에요."
      },
      {
       "type": "table",
       "head": [
        "광물",
        "겉보기 색",
        "조흔색"
       ],
       "rows": [
        [
         "금",
         "노란색",
         "노란색"
        ],
        [
         "황철석",
         "노란색",
         "검은색"
        ],
        [
         "황동석",
         "노란색",
         "녹흑색"
        ],
        [
         "자철석",
         "검은색",
         "검은색"
        ],
        [
         "적철석",
         "검은색",
         "적갈색"
        ]
       ]
      },
      {
       "type": "tip",
       "kind": "이해",
       "title": "가루가 되면 진짜 색",
       "text": "광물 덩어리는 표면 상태에 따라 색이 달라 보이기도 하지만, **가루로 만들면** 그 광물만의 색이 나와요. 그래서 겉보기 색보다 조흔색이 구별에 더 믿을 만해요."
      },
      {
       "type": "mistake",
       "wrong": "겉보기 색이 같으면 같은 광물이다.",
       "right": "겉보기 색이 같아도 조흔색 같은 다른 특성이 다르면 다른 광물이다.",
       "why": "금, 황철석, 황동석은 모두 노랗지만 조흔색이 달라요."
      },
      {
       "type": "exam",
       "text": "노란 광물 세 가지(금·황철석·황동석)를 **조흔색으로 구별**하는 문제가 단골이에요."
      }
     ]
    },
    {
     "id": "s2-2-1-l2-c3",
     "title": "굳기·자성·염산과의 반응",
     "star": 3,
     "blocks": [
      {
       "type": "key",
       "star": true,
       "text": "**굳기**: 광물의 단단한 정도. ==두 광물을 서로 긁어 보아 긁힌 자국이 생기는 쪽이 더 무른 광물==이에요. 석영과 방해석을 서로 긁으면 방해석에 흠집이 생겨요(석영이 더 단단해요)."
      },
      {
       "type": "key",
       "star": true,
       "text": "**자성**: 쇠붙이를 끌어당기는 성질. ==자철석에는 클립이 붙어요=="
      },
      {
       "type": "key",
       "star": true,
       "text": "**염산과의 반응**: ==방해석에 묽은 염산을 떨어뜨리면 거품(이산화 탄소)이 생겨요=="
      },
      {
       "type": "figure",
       "src": "science/img/s2-2-1-hcl.svg",
       "alt": "스포이트로 두 광물에 묽은 염산을 떨어뜨리는 모습. 왼쪽 방해석에서는 거품(이산화 탄소)이 생기고, 오른쪽 석영에서는 아무 변화가 없다",
       "caption": "묽은 염산을 떨어뜨렸을 때"
      },
      {
       "type": "tip",
       "kind": "암기",
       "title": "자철석은 자석, 방해석은 방울",
       "text": "**자**철석은 **자**석처럼 클립을 당기고, **방**해석은 염산에 **방**울(거품)이 생겨요."
      },
      {
       "type": "mistake",
       "wrong": "굳기는 광물의 무게를 재어 비교한다.",
       "right": "굳기는 두 광물을 서로 긁어 보아 비교한다.",
       "why": "무거운 광물이 꼭 단단한 것은 아니에요."
      },
      {
       "type": "more",
       "title": "더 알아보기",
       "text": "흑운모는 얇은 판처럼 한 방향으로 잘 쪼개지고, 석영은 쪼개지지 않고 불규칙하게 깨져요. 쪼개지는 모양도 광물을 구별하는 특성이에요."
      }
     ]
    },
    {
     "id": "s2-2-1-l2-c4",
     "title": "광물 구별하기",
     "star": 3,
     "blocks": [
      {
       "type": "figure",
       "src": "science/img/s2-2-1-mineral-key.svg",
       "alt": "광물을 겉보기 색으로 먼저 나눈 뒤 다른 특성으로 구별하는 그림. 노란색 광물은 조흔색이 노란색이면 금, 검은색이면 황철석, 녹흑색이면 황동석. 검은색 광물은 클립이 붙으면 자철석, 조흔색이 적갈색이면 적철석. 흰색·무색 광물은 염산에 거품이 생기면 방해석, 방해석과 서로 긁었을 때 방해석에 흠집을 내면 석영",
       "caption": "색으로 나누고, 다른 특성으로 가려요"
      },
      {
       "type": "key",
       "star": true,
       "text": "광물을 구별할 때는 ==겉보기 색만 보지 말고 조흔색, 굳기, 자성, 염산과의 반응 같은 특성을 함께 봐요=="
      },
      {
       "type": "table",
       "head": [
        "헷갈리는 광물",
        "구별하는 특성"
       ],
       "rows": [
        [
         "금 · 황철석 · 황동석",
         "조흔색 (노란색 · 검은색 · 녹흑색)"
        ],
        [
         "자철석 · 적철석",
         "자성 (자철석만 클립이 붙음), 조흔색 (검은색 · 적갈색)"
        ],
        [
         "석영 · 방해석",
         "염산과의 반응 (방해석만 거품), 굳기 (석영이 더 단단함)"
        ]
       ]
      },
      {
       "type": "tip",
       "kind": "구분",
       "title": "짝마다 쓰는 특성이 달라요",
       "text": "노란 세 광물은 **조흔색**, 검은 두 광물은 **자성·조흔색**, 흰 두 광물은 **염산·굳기**로 가려요."
      },
      {
       "type": "mistake",
       "wrong": "석영과 방해석은 둘 다 흰색이라 구별할 수 없다.",
       "right": "묽은 염산을 떨어뜨리거나 서로 긁어 보면 구별할 수 있다.",
       "why": "방해석만 거품이 생기고, 석영이 방해석보다 단단해요."
      },
      {
       "type": "exam",
       "text": "광물의 특성을 표로 주고 **어떤 광물인지** 고르거나, 두 광물을 **구별하는 방법**을 고르는 문제가 자주 나와요."
      }
     ]
    }
   ],
   "questions": [
    {
     "type": "mc",
     "instruction": "암석을 이루는 조암 광물 가운데 가장 많은 것을 고르세요.",
     "text": "",
     "options": [
      "장석",
      "석영",
      "흑운모",
      "방해석",
      "자철석"
     ],
     "answer": 0,
     "explanation": "조암 광물 가운데 장석이 가장 많고, 그다음이 석영이에요.",
     "cardRef": "s2-2-1-l2-c1",
     "star": true,
     "id": "s2-2-1-l2-mc01"
    },
    {
     "type": "mc",
     "instruction": "그림은 겉보기 색이 노란 광물 A~C를 조흔판에 긁은 모습이에요. A~C를 바르게 짝 지은 것을 고르세요.",
     "text": "",
     "figure": {
      "src": "science/img/s2-2-1-q-streak.svg",
      "alt": "겉보기 색이 모두 노란 광물 A, B, C를 조흔판에 긁은 모습. A를 긁은 줄은 노란색, B를 긁은 줄은 검은색, C를 긁은 줄은 녹흑색이다"
     },
     "options": [
      "A 금, B 황철석, C 황동석",
      "A 금, B 황동석, C 황철석",
      "A 황철석, B 금, C 황동석",
      "A 황동석, B 황철석, C 금",
      "A 황철석, B 황동석, C 금"
     ],
     "answer": 0,
     "explanation": "조흔색이 노란색이면 금, 검은색이면 황철석, 녹흑색이면 황동석이에요.",
     "cardRef": "s2-2-1-l2-c2",
     "star": true,
     "id": "s2-2-1-l2-mc02"
    },
    {
     "type": "mc",
     "instruction": "조흔색에 대한 설명으로 옳은 것을 고르세요.",
     "text": "",
     "options": [
      "광물 가루의 색으로, 겉보기 색이 비슷한 광물을 구별할 때 쓴다.",
      "광물 덩어리의 겉 색깔을 말한다.",
      "광물에 묽은 염산을 떨어뜨렸을 때 변하는 색이다.",
      "광물을 불에 달굴 때 나오는 빛의 색이다.",
      "같은 광물이라도 긁을 때마다 다르게 나온다."
     ],
     "answer": 0,
     "explanation": "조흔색은 광물을 조흔판에 긁었을 때 나오는 가루의 색이에요. 같은 광물이면 늘 같게 나와서 겉보기 색이 비슷한 광물을 구별할 때 써요.",
     "cardRef": "s2-2-1-l2-c2",
     "star": true,
     "id": "s2-2-1-l2-mc03"
    },
    {
     "type": "mc",
     "instruction": "광물의 특성에 대한 설명으로 <보기>에서 옳은 것만 있는 대로 고른 것을 고르세요.",
     "text": "",
     "statements": [
      "ㄱ. 자철석에 클립을 대면 붙는다.",
      "ㄴ. 석영과 방해석을 서로 긁으면 석영에 흠집이 생긴다.",
      "ㄷ. 방해석에 묽은 염산을 떨어뜨리면 거품이 생긴다."
     ],
     "options": [
      "ㄱ",
      "ㄴ",
      "ㄱ, ㄷ",
      "ㄴ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
     ],
     "answer": 2,
     "fixedOrder": true,
     "explanation": "ㄱ·ㄷ은 맞아요. ㄴ: 석영이 방해석보다 단단해서 방해석에 흠집이 생겨요.",
     "cardRef": "s2-2-1-l2-c3",
     "star": true,
     "id": "s2-2-1-l2-mc04"
    },
    {
     "type": "mc",
     "instruction": "광물 A와 B를 서로 긁었더니 A에만 긁힌 자국이 생겼어요. 이에 대한 설명으로 옳은 것을 고르세요.",
     "text": "",
     "options": [
      "B가 A보다 굳기가 크다.",
      "A가 B보다 굳기가 크다.",
      "A와 B의 굳기는 같다.",
      "A가 B보다 무겁다.",
      "B는 자성이 있다."
     ],
     "answer": 0,
     "explanation": "긁힌 자국이 생긴 A가 더 무른 광물이에요. 그래서 B가 A보다 단단해요(굳기가 커요). 무게나 자성과는 상관없어요.",
     "cardRef": "s2-2-1-l2-c3",
     "star": true,
     "id": "s2-2-1-l2-mc05"
    },
    {
     "type": "mc",
     "instruction": "그림은 흰색 광물 (가)와 (나)에 묽은 염산을 떨어뜨린 결과예요. (가)는 석영과 방해석 중 무엇인지, 생긴 기체는 무엇인지 바르게 짝 지은 것을 고르세요.",
     "text": "",
     "figure": {
      "src": "science/img/s2-2-1-q-hcl.svg",
      "alt": "흰색 광물 (가)와 (나)에 스포이트로 묽은 염산을 떨어뜨린 모습. (가)에서는 거품이 생기고, (나)에서는 아무 변화가 없다"
     },
     "options": [
      "방해석 – 이산화 탄소",
      "방해석 – 산소",
      "석영 – 이산화 탄소",
      "석영 – 수소",
      "방해석 – 수소"
     ],
     "answer": 0,
     "explanation": "묽은 염산에 거품이 생긴 (가)는 방해석이고, 이때 생기는 기체는 이산화 탄소예요. 석영은 묽은 염산과 반응하지 않아요.",
     "cardRef": "s2-2-1-l2-c3",
     "star": true,
     "id": "s2-2-1-l2-mc06"
    },
    {
     "type": "mc",
     "instruction": "겉보기 색이 둘 다 검은색인 자철석과 적철석을 구별하는 방법으로 가장 알맞은 것을 고르세요.",
     "text": "",
     "options": [
      "조흔판에 긁어 조흔색을 비교한다.",
      "겉보기 색을 자세히 비교한다.",
      "묽은 염산을 떨어뜨려 거품이 생기는지 본다.",
      "손으로 들어 무게를 비교한다.",
      "물에 넣어 녹는지 확인한다."
     ],
     "answer": 0,
     "explanation": "자철석의 조흔색은 검은색, 적철석의 조흔색은 적갈색이라 조흔색으로 구별해요. 클립을 대 보는 자성으로도 구별할 수 있어요.",
     "cardRef": "s2-2-1-l2-c4",
     "star": true,
     "id": "s2-2-1-l2-mc07"
    },
    {
     "type": "mc",
     "instruction": "광물을 구별하는 특성과 알아보는 방법을 바르게 짝 지은 것을 고르세요.",
     "text": "",
     "options": [
      "굳기 – 두 광물을 서로 긁어 본다.",
      "조흔색 – 광물 덩어리의 겉 색깔을 본다.",
      "자성 – 묽은 염산을 떨어뜨린다.",
      "염산과의 반응 – 클립을 대 본다.",
      "굳기 – 조흔판에 긁어 가루의 색을 본다."
     ],
     "answer": 0,
     "explanation": "굳기는 서로 긁어 보고, 조흔색은 조흔판에 긁은 가루의 색을 보고, 자성은 클립을 대 보고, 염산과의 반응은 묽은 염산을 떨어뜨려 알아봐요.",
     "cardRef": "s2-2-1-l2-c3",
     "star": false,
     "id": "s2-2-1-l2-mc08"
    },
    {
     "type": "mc",
     "instruction": "광물과 암석에 대한 설명으로 옳은 것을 고르세요.",
     "text": "",
     "options": [
      "암석은 여러 광물 알갱이가 모여 이루어진다.",
      "광물은 여러 암석이 모여 이루어진다.",
      "조암 광물 가운데 가장 많은 것은 석영이다.",
      "흑운모는 흰색의 투명한 광물이다.",
      "모든 광물은 겉보기 색만으로 구별할 수 있다."
     ],
     "answer": 0,
     "explanation": "광물이 모여 암석이 돼요. 조암 광물 가운데 가장 많은 것은 장석이고, 흑운모는 검은색이에요. 겉보기 색만으로는 구별하기 어려운 광물이 많아요.",
     "cardRef": "s2-2-1-l2-c1",
     "star": false,
     "id": "s2-2-1-l2-mc09"
    },
    {
     "type": "ox",
     "instruction": "맞으면 O, 틀리면 X를 고르세요.",
     "text": "겉보기 색이 같으면 같은 광물이다.",
     "answer": false,
     "explanation": "금, 황철석, 황동석은 모두 노랗지만 조흔색이 달라요. 겉보기 색이 같아도 다른 광물일 수 있어요.",
     "cardRef": "s2-2-1-l2-c2",
     "star": true,
     "id": "s2-2-1-l2-ox01"
    },
    {
     "type": "ox",
     "instruction": "맞으면 O, 틀리면 X를 고르세요.",
     "text": "조암 광물 가운데 석영은 장석 다음으로 많다.",
     "answer": true,
     "explanation": "조암 광물은 장석이 가장 많고, 그다음이 석영이에요.",
     "cardRef": "s2-2-1-l2-c1",
     "star": false,
     "id": "s2-2-1-l2-ox02"
    },
    {
     "type": "ox",
     "instruction": "맞으면 O, 틀리면 X를 고르세요.",
     "text": "굳기는 광물의 무게를 재어 비교한다.",
     "answer": false,
     "explanation": "굳기는 두 광물을 서로 긁어 보아 비교해요. 긁힌 자국이 생기는 쪽이 더 물러요.",
     "cardRef": "s2-2-1-l2-c3",
     "star": false,
     "id": "s2-2-1-l2-ox03"
    },
    {
     "type": "short",
     "instruction": "빈칸에 알맞은 말을 쓰세요.",
     "text": "광물을 조흔판에 긁었을 때 나오는 가루의 색을 ___(이)라고 한다.",
     "answers": [
      "조흔색"
     ],
     "explanation": "조흔색은 겉보기 색이 비슷한 광물을 구별할 때 써요.",
     "cardRef": "s2-2-1-l2-c2",
     "star": true,
     "id": "s2-2-1-l2-sa01"
    },
    {
     "type": "short",
     "instruction": "빈칸에 알맞은 말을 쓰세요.",
     "text": "클립을 대면 붙는 성질(자성)이 있는 광물은 ___이다.",
     "answers": [
      "자철석"
     ],
     "explanation": "자철석은 자성이 있어 클립 같은 쇠붙이가 붙어요.",
     "cardRef": "s2-2-1-l2-c3",
     "star": true,
     "id": "s2-2-1-l2-sa02"
    },
    {
     "type": "short",
     "instruction": "빈칸에 알맞은 말을 쓰세요.",
     "text": "화강암 속의 검은색 조암 광물로, 얇은 판처럼 한 방향으로 잘 쪼개지는 광물은 ___이다.",
     "answers": [
      "흑운모"
     ],
     "explanation": "흑운모는 검은색이고 얇은 판처럼 잘 쪼개져요.",
     "cardRef": "s2-2-1-l2-c1",
     "star": false,
     "id": "s2-2-1-l2-sa03"
    }
   ]
  },
  "s2-2-2-l1": {
   "id": "s2-2-2-l1",
   "subject": "science",
   "grade": "중2",
   "book": "과학2",
   "unit": {
    "id": "s2-2",
    "order": 2,
    "title": "지권의 변화"
   },
   "chapter": {
    "id": "s2-2-2",
    "order": 2,
    "title": "암석의 종류와 순환"
   },
   "order": 1,
   "title": "화성암",
   "goals": [
    "화성암이 마그마가 식어 굳은 암석임을 안다.",
    "마그마가 식는 빠르기와 알갱이 크기의 관계를 설명할 수 있다.",
    "색과 알갱이 크기로 현무암, 유문암, 반려암, 화강암을 구별할 수 있다."
   ],
   "testPlan": {
    "mc": 3,
    "ox": 1,
    "short": 1
   },
   "review": {
    "status": "reviewed",
    "note": "Claude 작성 (2026-12-24). Gemini·GPT 검토(2026-12-24) 뒤 부모님이 정한 것만 고침: 단답 3 정답 목록, OX 1."
   },
   "cards": [
    {
     "id": "s2-2-2-l1-c1",
     "title": "화성암이란?",
     "star": 3,
     "blocks": [
      {
       "type": "key",
       "star": true,
       "text": "**화성암**: ==마그마가 식어서 굳은 암석=="
      },
      {
       "type": "key",
       "star": false,
       "text": "**마그마**는 땅속에서 암석이 녹은 것이고, 마그마가 지표로 흘러나온 것을 **용암**이라고 해요."
      },
      {
       "type": "figure",
       "src": "science/img/s2-2-2-igneous-place.svg",
       "alt": "화산의 단면. 땅속 깊은 곳에 마그마가 모여 있고, 통로를 따라 올라온 용암이 산비탈로 흘러내린다. 용암이 지표 부근에서 빨리 식으면 알갱이가 작은 화산암, 마그마가 땅속 깊은 곳에서 천천히 식으면 알갱이가 큰 심성암이 된다고 적혀 있다",
       "caption": "화성암이 만들어지는 곳"
      },
      {
       "type": "table",
       "head": [
        "구분",
        "화산암",
        "심성암"
       ],
       "rows": [
        [
         "만들어지는 곳",
         "지표 부근",
         "땅속 깊은 곳"
        ],
        [
         "식는 빠르기",
         "빠르다",
         "느리다"
        ],
        [
         "알갱이 크기",
         "작다",
         "크다"
        ]
       ]
      },
      {
       "type": "tip",
       "kind": "암기",
       "title": "화산암은 화산에서, 심성암은 깊은 곳에서",
       "text": "**화산**암은 화산이 있는 **지표 부근**, **심**성암의 '심'은 깊을 심(深)이라 **땅속 깊은 곳**이에요."
      },
      {
       "type": "mistake",
       "wrong": "화성암은 모두 화산이 터질 때 지표에서 만들어진다.",
       "right": "땅속 깊은 곳에서 마그마가 천천히 식어 만들어지는 화성암도 있다.",
       "why": "화강암 같은 심성암은 땅속 깊은 곳에서 만들어져요."
      }
     ]
    },
    {
     "id": "s2-2-2-l1-c2",
     "title": "식는 빠르기와 알갱이 크기",
     "star": 3,
     "blocks": [
      {
       "type": "figure",
       "src": "science/img/s2-2-2-grain-size.svg",
       "alt": "두 암석을 같은 배율로 확대한 모식도. 왼쪽은 빨리 식어 알갱이가 아주 작은 어두운 암석(예: 현무암), 오른쪽은 천천히 식어 알갱이가 큰 밝은 암석(예: 화강암)이다",
       "caption": "식는 빠르기에 따라 달라지는 알갱이 크기"
      },
      {
       "type": "key",
       "star": true,
       "text": "마그마가 ==빨리 식으면 알갱이가 작고, 천천히 식으면 알갱이가 커요=="
      },
      {
       "type": "tip",
       "kind": "이해",
       "title": "자랄 시간이 많으면 커져요",
       "text": "광물 알갱이는 마그마가 식는 동안 자라요. **천천히** 식으면 자랄 시간이 많아서 **크고**, **빨리** 식으면 자랄 시간이 없어서 **작아요**."
      },
      {
       "type": "mistake",
       "wrong": "빨리 식으면 알갱이가 크다.",
       "right": "빨리 식으면 알갱이가 작다.",
       "why": "알갱이가 자랄 시간이 모자라기 때문이에요."
      },
      {
       "type": "exam",
       "text": "알갱이 크기가 다른 두 암석 그림을 주고 **어디에서, 얼마나 빨리 식었는지** 묻는 문제가 단골이에요."
      }
     ]
    },
    {
     "id": "s2-2-2-l1-c3",
     "title": "화성암의 종류",
     "star": 3,
     "blocks": [
      {
       "type": "figure",
       "src": "science/img/s2-2-2-igneous-chart.svg",
       "alt": "화성암을 색과 알갱이 크기로 나눈 표. 알갱이가 작은 화산암 가운데 어두운색은 현무암, 밝은색은 유문암이고, 알갱이가 큰 심성암 가운데 어두운색은 반려암, 밝은색은 화강암이다",
       "caption": "색과 알갱이 크기로 나눈 화성암"
      },
      {
       "type": "key",
       "star": true,
       "text": "화성암은 ==알갱이 크기와 색==으로 나눠요. 화산암에는 **현무암·유문암**, 심성암에는 **반려암·화강암**이 있어요."
      },
      {
       "type": "key",
       "star": false,
       "text": "암석의 색은 들어 있는 광물이 정해요. **어두운색 광물**(흑운모, 휘석, 각섬석, 감람석)이 많으면 어둡고, **밝은색 광물**(석영, 장석)이 많으면 밝아요."
      },
      {
       "type": "tip",
       "kind": "암기",
       "title": "어두운 현·반, 밝은 유·화",
       "text": "어두운색은 **현**무암·**반**려암, 밝은색은 **유**문암·**화**강암. 앞의 것이 알갱이가 작은 화산암, 뒤의 것이 알갱이가 큰 심성암이에요."
      },
      {
       "type": "mistake",
       "wrong": "색이 어두운 화성암은 모두 빨리 식은 암석이다.",
       "right": "색은 들어 있는 광물이, 알갱이 크기는 식는 빠르기가 정한다.",
       "why": "반려암은 색이 어둡지만 천천히 식어서 알갱이가 커요."
      },
      {
       "type": "more",
       "title": "더 알아보기",
       "text": "제주도에 많은 현무암에는 구멍이 뚫린 것이 많아요. 용암이 식을 때 화산 가스가 빠져나간 자리예요. 구멍이 없는 현무암도 있어요. 북한산과 설악산에서는 화강암으로 된 큰 바위를 볼 수 있어요."
      }
     ]
    }
   ],
   "questions": [
    {
     "type": "mc",
     "instruction": "그림은 화성암이 만들어지는 곳을 나타낸 거예요. A와 B 중 알갱이가 큰 암석이 만들어지는 곳과 그 암석의 종류를 바르게 짝 지은 것을 고르세요.",
     "text": "",
     "figure": {
      "src": "science/img/s2-2-2-q-igneous-place.svg",
      "alt": "화산의 단면. A는 산비탈을 따라 지표로 흘러내린 용암, B는 땅속 깊은 곳에 모여 있는 마그마를 가리킨다"
     },
     "options": [
      "B – 심성암",
      "B – 화산암",
      "A – 심성암",
      "A – 화산암",
      "B – 퇴적암"
     ],
     "answer": 0,
     "explanation": "땅속 깊은 곳(B)에서는 마그마가 천천히 식어 알갱이가 큰 심성암이 돼요. 지표 부근(A)에서는 빨리 식어 알갱이가 작은 화산암이 돼요.",
     "cardRef": "s2-2-2-l1-c1",
     "star": true,
     "id": "s2-2-2-l1-mc01"
    },
    {
     "type": "mc",
     "instruction": "화성암에 대한 설명으로 옳은 것을 고르세요.",
     "text": "",
     "options": [
      "마그마가 식어서 굳은 암석이다.",
      "퇴적물이 다져지고 굳은 암석이다.",
      "암석이 열과 압력을 받아 성질이 변한 암석이다.",
      "조개껍데기가 쌓여 굳은 암석이다.",
      "모두 지표에서만 만들어지는 암석이다."
     ],
     "answer": 0,
     "explanation": "화성암은 마그마가 식어서 굳은 암석이에요. 지표 부근뿐 아니라 땅속 깊은 곳에서도 만들어져요.",
     "cardRef": "s2-2-2-l1-c1",
     "star": true,
     "id": "s2-2-2-l1-mc02"
    },
    {
     "type": "mc",
     "instruction": "그림은 두 화성암 (가)와 (나)를 같은 배율로 확대한 모습이에요. <보기>에서 옳은 것만 있는 대로 고른 것을 고르세요.",
     "text": "",
     "figure": {
      "src": "science/img/s2-2-2-q-grain-size.svg",
      "alt": "두 화성암 (가)와 (나)를 같은 배율로 확대한 모식도. (가)는 어두운색의 아주 작은 알갱이들로, (나)는 밝은색의 큰 알갱이들로 이루어져 있다"
     },
     "statements": [
      "ㄱ. (가)는 (나)보다 마그마가 빨리 식어 만들어졌다.",
      "ㄴ. (나)는 지표 부근에서 만들어졌다.",
      "ㄷ. (나)와 같은 특징을 가진 암석에는 화강암이 있다."
     ],
     "options": [
      "ㄱ",
      "ㄴ",
      "ㄱ, ㄷ",
      "ㄴ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
     ],
     "answer": 2,
     "fixedOrder": true,
     "explanation": "ㄱ·ㄷ은 맞아요. (가)는 알갱이가 작으니 빨리 식었고, (나)처럼 밝고 알갱이가 큰 암석에는 화강암이 있어요. ㄴ: 알갱이가 큰 (나)는 땅속 깊은 곳에서 천천히 식었어요.",
     "cardRef": "s2-2-2-l1-c2",
     "star": true,
     "id": "s2-2-2-l1-mc03"
    },
    {
     "type": "mc",
     "instruction": "화성암의 색이 암석마다 다른 까닭으로 옳은 것을 고르세요.",
     "text": "",
     "options": [
      "들어 있는 밝은색 광물과 어두운색 광물의 양이 다르기 때문",
      "마그마가 식는 빠르기가 다르기 때문",
      "알갱이의 크기가 다르기 때문",
      "만들어진 깊이가 다르기 때문",
      "암석이 만들어진 뒤 지난 시간이 다르기 때문"
     ],
     "answer": 0,
     "explanation": "석영·장석 같은 밝은색 광물이 많으면 밝고, 흑운모·휘석 같은 어두운색 광물이 많으면 어두워요. 식는 빠르기는 알갱이 크기를 정해요.",
     "cardRef": "s2-2-2-l1-c3",
     "star": false,
     "id": "s2-2-2-l1-mc04"
    },
    {
     "type": "mc",
     "instruction": "색이 어둡고 알갱이가 매우 작은 화성암을 고르세요.",
     "text": "",
     "options": [
      "현무암",
      "화강암",
      "반려암",
      "유문암",
      "편마암"
     ],
     "answer": 0,
     "explanation": "어둡고 알갱이가 작은 화성암은 현무암이에요. 반려암은 어둡지만 알갱이가 크고, 유문암은 알갱이가 작지만 밝아요. 편마암은 화성암이 아니라 변성암이에요.",
     "cardRef": "s2-2-2-l1-c3",
     "star": true,
     "id": "s2-2-2-l1-mc05"
    },
    {
     "type": "mc",
     "instruction": "화강암에 대한 설명으로 옳은 것을 고르세요.",
     "text": "",
     "options": [
      "밝은색 광물이 많고 알갱이가 크다.",
      "어두운색 광물이 많고 알갱이가 작다.",
      "용암이 지표에서 빨리 식어 만들어진다.",
      "퇴적물이 쌓여 생긴 줄무늬가 있다.",
      "색이 어둡고 알갱이가 큰 화산암이다."
     ],
     "answer": 0,
     "explanation": "화강암은 석영·장석 같은 밝은색 광물이 많고, 땅속 깊은 곳에서 천천히 식어 알갱이가 큰 심성암이에요.",
     "cardRef": "s2-2-2-l1-c3",
     "star": true,
     "id": "s2-2-2-l1-mc06"
    },
    {
     "type": "mc",
     "instruction": "제주도의 현무암 가운데에는 표면에 구멍이 많은 것이 있어요. 이 구멍이 생긴 까닭으로 옳은 것을 고르세요.",
     "text": "",
     "options": [
      "용암이 식을 때 가스가 빠져나갔기 때문",
      "빗방울이 오랫동안 떨어졌기 때문",
      "조개가 암석을 뚫고 살았기 때문",
      "박혀 있던 자갈이 빠져나갔기 때문",
      "땅속에서 큰 압력을 받았기 때문"
     ],
     "answer": 0,
     "explanation": "용암이 식을 때 화산 가스가 빠져나간 자리가 구멍으로 남은 거예요.",
     "cardRef": "s2-2-2-l1-c3",
     "star": false,
     "id": "s2-2-2-l1-mc07"
    },
    {
     "type": "mc",
     "instruction": "그림은 화성암을 색과 알갱이 크기로 나눈 거예요. 반려암과 유문암의 자리를 바르게 짝 지은 것을 고르세요.",
     "text": "",
     "figure": {
      "src": "science/img/s2-2-2-q-igneous-chart.svg",
      "alt": "화성암을 색과 알갱이 크기로 나눈 표. A는 어두운색이고 알갱이가 작은 암석, B는 밝은색이고 알갱이가 작은 암석, C는 어두운색이고 알갱이가 큰 암석, D는 밝은색이고 알갱이가 큰 암석이다"
     },
     "options": [
      "반려암 – C, 유문암 – B",
      "반려암 – B, 유문암 – C",
      "반려암 – A, 유문암 – D",
      "반려암 – C, 유문암 – D",
      "반려암 – A, 유문암 – B"
     ],
     "answer": 0,
     "explanation": "반려암은 어둡고 알갱이가 커서 C, 유문암은 밝고 알갱이가 작아서 B예요. A는 현무암, D는 화강암이에요.",
     "cardRef": "s2-2-2-l1-c3",
     "star": true,
     "id": "s2-2-2-l1-mc08"
    },
    {
     "type": "mc",
     "instruction": "화산암끼리 바르게 짝 지은 것을 고르세요.",
     "text": "",
     "options": [
      "현무암, 유문암",
      "현무암, 화강암",
      "유문암, 반려암",
      "화강암, 반려암",
      "유문암, 화강암"
     ],
     "answer": 0,
     "explanation": "지표 부근에서 빨리 식은 화산암은 현무암과 유문암이에요. 반려암과 화강암은 심성암이에요.",
     "cardRef": "s2-2-2-l1-c3",
     "star": true,
     "id": "s2-2-2-l1-mc09"
    },
    {
     "type": "ox",
     "instruction": "맞으면 O, 틀리면 X를 고르세요.",
     "text": "색이 어두운 화성암은 모두 빨리 식어서 만들어진다.",
     "answer": false,
     "explanation": "색은 들어 있는 광물이 정하고, 식는 빠르기는 알갱이 크기를 정해요. 반려암은 색이 어둡지만 땅속 깊은 곳에서 천천히 식은 암석이에요.",
     "cardRef": "s2-2-2-l1-c3",
     "star": true,
     "id": "s2-2-2-l1-ox01"
    },
    {
     "type": "ox",
     "instruction": "맞으면 O, 틀리면 X를 고르세요.",
     "text": "화강암은 현무암보다 알갱이가 크다.",
     "answer": true,
     "explanation": "화강암은 땅속 깊은 곳에서 천천히 식은 심성암, 현무암은 지표 부근에서 빨리 식은 화산암이에요.",
     "cardRef": "s2-2-2-l1-c3",
     "star": false,
     "id": "s2-2-2-l1-ox02"
    },
    {
     "type": "ox",
     "instruction": "맞으면 O, 틀리면 X를 고르세요.",
     "text": "석영과 장석이 많이 들어 있는 화성암은 밝은색을 띤다.",
     "answer": true,
     "explanation": "석영과 장석은 밝은색 광물이라, 많이 들어 있으면 암석이 밝아요.",
     "cardRef": "s2-2-2-l1-c3",
     "star": false,
     "id": "s2-2-2-l1-ox03"
    },
    {
     "type": "short",
     "instruction": "빈칸에 알맞은 말을 쓰세요.",
     "text": "땅속의 마그마가 지표로 흘러나온 것을 ___(이)라고 한다.",
     "answers": [
      "용암"
     ],
     "explanation": "땅속에 있을 때는 마그마, 지표로 흘러나오면 용암이라고 해요.",
     "cardRef": "s2-2-2-l1-c1",
     "star": false,
     "id": "s2-2-2-l1-sa01"
    },
    {
     "type": "short",
     "instruction": "빈칸에 알맞은 말을 쓰세요.",
     "text": "땅속 깊은 곳에서 마그마가 천천히 식어 만들어진 화성암을 통틀어 ___(이)라고 한다.",
     "answers": [
      "심성암"
     ],
     "explanation": "땅속 깊은 곳에서 만들어진 화성암은 심성암이고, 화강암과 반려암이 있어요.",
     "cardRef": "s2-2-2-l1-c1",
     "star": true,
     "id": "s2-2-2-l1-sa02"
    },
    {
     "type": "short",
     "instruction": "빈칸에 알맞은 말을 쓰세요.",
     "text": "마그마가 식는 ___가 느릴수록 화성암의 알갱이는 커진다.",
     "answers": [
      "속도",
      "빠르기"
     ],
     "explanation": "천천히 식으면(식는 속도가 느리면) 알갱이가 자랄 시간이 많아서 커져요.",
     "cardRef": "s2-2-2-l1-c2",
     "star": true,
     "id": "s2-2-2-l1-sa03"
    }
   ]
  },
  "s2-2-2-l2": {
   "id": "s2-2-2-l2",
   "subject": "science",
   "grade": "중2",
   "book": "과학2",
   "unit": {
    "id": "s2-2",
    "order": 2,
    "title": "지권의 변화"
   },
   "chapter": {
    "id": "s2-2-2",
    "order": 2,
    "title": "암석의 종류와 순환"
   },
   "order": 2,
   "title": "퇴적암과 변성암",
   "goals": [
    "퇴적암이 만들어지는 과정과 층리, 화석을 설명할 수 있다.",
    "퇴적물에 따라 퇴적암을 구별할 수 있다.",
    "변성암이 만들어지는 과정과 엽리를 알고, 원래 암석과 변성암을 짝 지을 수 있다."
   ],
   "testPlan": {
    "mc": 3,
    "ox": 1,
    "short": 1
   },
   "review": {
    "status": "reviewed",
    "note": "Claude 작성 (2026-12-24). Gemini·GPT 검토(2026-12-24) 뒤 부모님이 정한 것만 고침: OX 2. 2026-12-24 카드 2에 이암을 더함 (부모님 결정: 고시에 있는데 빠진 것 채우기). 이 부분도 Gemini·GPT 검토(2026-12-24)에서 고칠 것 없음."
   },
   "cards": [
    {
     "id": "s2-2-2-l2-c1",
     "title": "퇴적암이 만들어지는 과정",
     "star": 2,
     "blocks": [
      {
       "type": "key",
       "star": true,
       "text": "**퇴적암**: ==퇴적물이 쌓여 다져지고 굳은 암석=="
      },
      {
       "type": "figure",
       "src": "science/img/s2-2-2-sed-process.svg",
       "alt": "퇴적암이 만들어지는 세 단계. ① 쌓임: 자갈·모래·진흙 같은 퇴적물이 쌓인다. ② 다져짐: 위에 쌓인 퇴적물이 눌러 알갱이 사이가 좁아진다. ③ 굳어짐: 광물 성분이 알갱이 사이를 메워 단단해진다",
       "caption": "퇴적암이 만들어지는 과정"
      },
      {
       "type": "key",
       "star": false,
       "text": "**퇴적물**은 암석이 부서진 자갈·모래·진흙, 화산재, 생물의 껍데기 같은 것이에요. 주로 물에 실려 와 강바닥이나 바다 밑에 쌓여요."
      },
      {
       "type": "tip",
       "kind": "암기",
       "title": "쌓·다·굳",
       "text": "**쌓**이고 → **다**져지고 → **굳**어져요. 눌리기만 해서는 단단한 암석이 되지 않고, 광물 성분이 알갱이 사이를 메워야 굳어요."
      },
      {
       "type": "mistake",
       "wrong": "퇴적물이 녹았다가 다시 굳어 퇴적암이 된다.",
       "right": "퇴적물은 녹지 않고 다져지고 굳어 퇴적암이 된다.",
       "why": "녹았다가 식어 굳은 암석은 화성암이에요."
      }
     ]
    },
    {
     "id": "s2-2-2-l2-c2",
     "title": "퇴적암의 종류와 특징",
     "star": 3,
     "blocks": [
      {
       "type": "table",
       "head": [
        "퇴적물",
        "퇴적암"
       ],
       "rows": [
        [
         "자갈",
         "역암"
        ],
        [
         "모래",
         "사암"
        ],
        [
         "진흙",
         "이암, 셰일"
        ],
        [
         "석회 물질 (조개껍데기, 산호 등)",
         "석회암"
        ],
        [
         "화산재",
         "응회암"
        ],
        [
         "소금",
         "암염"
        ]
       ]
      },
      {
       "type": "figure",
       "src": "science/img/s2-2-2-strata.svg",
       "alt": "색이 다른 층이 나란히 쌓인 퇴적암. 나란한 줄무늬를 층리라고 하고, 가운데 층에 조개 화석이 들어 있다",
       "caption": "퇴적암의 특징: 층리와 화석"
      },
      {
       "type": "key",
       "star": true,
       "text": "퇴적암에는 나란한 줄무늬인 ==층리가 나타나고, 화석이 발견되기도 해요=="
      },
      {
       "type": "key",
       "star": false,
       "text": "**층리**는 알갱이의 크기나 색이 다른 퇴적물이 층층이 쌓여 생긴 줄무늬예요."
      },
      {
       "type": "tip",
       "kind": "암기",
       "title": "큰 것부터 역·사·이",
       "text": "알갱이가 큰 순서로 **자갈→역암, 모래→사암, 진흙→이암**이에요. 진흙이 굳은 암석 가운데 **얇게 쪼개지는 것**은 셰일이라고 해요. 응**회**암의 '회'는 재 회(灰)라서 **화산재**가 굳은 암석이에요."
      },
      {
       "type": "mistake",
       "wrong": "응회암은 화산재로 되어 있으니 화성암이다.",
       "right": "응회암은 화산재가 쌓여 굳은 퇴적암이다.",
       "why": "마그마가 식어 굳은 것이 아니라, 화산재가 쌓이고 다져져 굳었어요."
      }
     ]
    },
    {
     "id": "s2-2-2-l2-c3",
     "title": "변성암과 엽리",
     "star": 3,
     "blocks": [
      {
       "type": "key",
       "star": true,
       "text": "**변성암**: 암석이 ==높은 열과 압력을 받아 성질이 변한 암석=="
      },
      {
       "type": "figure",
       "src": "science/img/s2-2-2-foliation.svg",
       "alt": "엽리가 생기는 과정. 왼쪽은 압력을 받기 전으로 알갱이가 제멋대로 놓여 있다. 열과 위아래에서 누르는 압력을 받은 오른쪽은 알갱이가 납작해져 압력에 수직인 가로 방향으로 나란히 늘어서 줄무늬를 이룬다",
       "caption": "압력을 받아 생기는 엽리"
      },
      {
       "type": "key",
       "star": true,
       "text": "**엽리**: 알갱이가 ==압력을 받은 방향에 수직으로== 나란히 늘어서 생긴 줄무늬예요."
      },
      {
       "type": "tip",
       "kind": "구분",
       "title": "층리는 쌓여서, 엽리는 눌려서",
       "text": "**층**리는 층층이 **쌓여서** 생긴 퇴적암의 줄무늬, **엽**리는 꾹 **눌려서** 생긴 변성암의 줄무늬예요."
      },
      {
       "type": "mistake",
       "wrong": "변성암은 암석이 완전히 녹았다가 굳은 것이다.",
       "right": "변성암은 암석이 녹지 않고 열과 압력으로 성질이 변한 것이다.",
       "why": "완전히 녹으면 마그마가 되고, 마그마가 굳으면 화성암이에요."
      },
      {
       "type": "exam",
       "text": "줄무늬 그림을 주고 **층리인지 엽리인지**, 엽리라면 **압력이 어느 방향이었는지** 묻는 문제가 자주 나와요."
      }
     ]
    },
    {
     "id": "s2-2-2-l2-c4",
     "title": "변성암의 종류",
     "star": 3,
     "blocks": [
      {
       "type": "table",
       "head": [
        "원래 암석",
        "변성암",
        "엽리"
       ],
       "rows": [
        [
         "셰일",
         "편암 → 편마암 (열과 압력이 커질수록)",
         "있어요"
        ],
        [
         "화강암",
         "편마암",
         "있어요"
        ],
        [
         "사암",
         "규암",
         "거의 없어요"
        ],
        [
         "석회암",
         "대리암",
         "거의 없어요"
        ]
       ]
      },
      {
       "type": "key",
       "star": true,
       "text": "==사암 → 규암, 석회암 → 대리암, 화강암 → 편마암=="
      },
      {
       "type": "tip",
       "kind": "암기",
       "title": "사규, 석대, 화편",
       "text": "**사**암→**규**암, **석**회암→**대**리암, **화**강암→**편**마암. 앞 글자만 붙여 외워요."
      },
      {
       "type": "mistake",
       "wrong": "변성암에는 모두 엽리가 있다.",
       "right": "규암과 대리암에는 엽리가 거의 나타나지 않는다.",
       "why": "규암과 대리암은 거의 한 가지 광물로 되어 있어 줄무늬가 잘 생기지 않아요."
      },
      {
       "type": "more",
       "title": "더 알아보기",
       "text": "석회암과 대리암은 둘 다 주로 방해석으로 되어 있어요. 그래서 묽은 염산을 떨어뜨리면 둘 다 거품(이산화 탄소)이 생겨요."
      },
      {
       "type": "exam",
       "text": "**원래 암석과 변성암을 짝 짓는** 문제가 단골이에요. 석회암과 대리암의 염산 반응도 같이 나와요."
      }
     ]
    }
   ],
   "questions": [
    {
     "type": "mc",
     "instruction": "퇴적암이 만들어지는 과정을 차례대로 나열한 것을 고르세요.",
     "text": "",
     "options": [
      "퇴적물이 쌓인다 → 눌려서 다져진다 → 알갱이 사이가 메워져 굳는다",
      "퇴적물이 쌓인다 → 녹아서 마그마가 된다 → 식어서 굳는다",
      "눌려서 다져진다 → 알갱이 사이가 메워져 굳는다 → 퇴적물이 쌓인다",
      "알갱이 사이가 메워져 굳는다 → 퇴적물이 쌓인다 → 눌려서 다져진다",
      "마그마가 식는다 → 퇴적물이 쌓인다 → 녹아서 굳는다"
     ],
     "answer": 0,
     "explanation": "퇴적물이 쌓이고, 위에 쌓인 퇴적물에 눌려 다져지고, 광물 성분이 알갱이 사이를 메워 굳으면 퇴적암이 돼요. 녹는 과정은 없어요.",
     "cardRef": "s2-2-2-l2-c1",
     "star": false,
     "id": "s2-2-2-l2-mc01"
    },
    {
     "type": "mc",
     "instruction": "그림은 퇴적물이 굳은 암석 A~C를 나타낸 거예요. A~C의 이름을 바르게 짝 지은 것을 고르세요.",
     "text": "",
     "figure": {
      "src": "science/img/s2-2-2-q-sed-types.svg",
      "alt": "퇴적물이 굳은 암석 A, B, C를 확대한 그림. A는 크고 둥근 자갈이 굳은 암석, B는 모래가 굳은 암석, C는 알갱이가 보이지 않을 만큼 고운 진흙이 굳은 암석이다"
     },
     "options": [
      "A 역암, B 사암, C 셰일",
      "A 사암, B 역암, C 셰일",
      "A 셰일, B 사암, C 역암",
      "A 역암, B 셰일, C 사암",
      "A 사암, B 셰일, C 역암"
     ],
     "answer": 0,
     "explanation": "자갈이 굳으면 역암, 모래가 굳으면 사암, 진흙이 굳으면 셰일이에요.",
     "cardRef": "s2-2-2-l2-c2",
     "star": true,
     "id": "s2-2-2-l2-mc02"
    },
    {
     "type": "mc",
     "instruction": "화산재가 쌓여 굳은 퇴적암을 고르세요.",
     "text": "",
     "options": [
      "응회암",
      "현무암",
      "석회암",
      "역암",
      "규암"
     ],
     "answer": 0,
     "explanation": "화산재가 쌓여 굳은 암석은 응회암이에요. 현무암은 용암이 식어 굳은 화성암, 규암은 변성암이에요.",
     "cardRef": "s2-2-2-l2-c2",
     "star": false,
     "id": "s2-2-2-l2-mc03"
    },
    {
     "type": "mc",
     "instruction": "변성암에 대한 설명으로 <보기>에서 옳은 것만 있는 대로 고른 것을 고르세요.",
     "text": "",
     "statements": [
      "ㄱ. 암석이 완전히 녹았다가 식어 굳은 암석이다.",
      "ㄴ. 암석이 높은 열과 압력을 받아 성질이 변한 암석이다.",
      "ㄷ. 편마암에서는 엽리를 볼 수 있다."
     ],
     "options": [
      "ㄱ",
      "ㄴ",
      "ㄱ, ㄷ",
      "ㄴ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
     ],
     "answer": 3,
     "fixedOrder": true,
     "explanation": "ㄴ·ㄷ은 맞아요. ㄱ: 암석이 완전히 녹으면 마그마가 되고, 마그마가 식어 굳은 암석은 화성암이에요.",
     "cardRef": "s2-2-2-l2-c3",
     "star": true,
     "id": "s2-2-2-l2-mc04"
    },
    {
     "type": "mc",
     "instruction": "그림은 암석 (가)가 압력을 받아 (나)로 변한 모습이에요. (나)에 생긴 줄무늬의 이름과 줄무늬의 방향을 바르게 짝 지은 것을 고르세요.",
     "text": "",
     "figure": {
      "src": "science/img/s2-2-2-q-foliation.svg",
      "alt": "(가)는 알갱이가 제멋대로 놓인 암석이고, (나)는 위아래에서 압력을 받아 알갱이가 가로 방향으로 나란히 늘어서 줄무늬가 생긴 암석이다"
     },
     "options": [
      "엽리 – 압력 방향에 수직이다",
      "엽리 – 압력 방향과 나란하다",
      "층리 – 압력 방향에 수직이다",
      "층리 – 압력 방향과 나란하다",
      "엽리 – 압력 방향과 관계없다"
     ],
     "answer": 0,
     "explanation": "위아래로 누르는 압력에 수직인 가로 방향으로 알갱이가 늘어섰어요. 이렇게 압력을 받아 생긴 줄무늬가 엽리예요.",
     "cardRef": "s2-2-2-l2-c3",
     "star": true,
     "id": "s2-2-2-l2-mc05"
    },
    {
     "type": "mc",
     "instruction": "원래 암석과 그 암석이 열과 압력을 받아 된 변성암을 바르게 짝 지은 것을 고르세요.",
     "text": "",
     "options": [
      "석회암 → 대리암",
      "사암 → 대리암",
      "석회암 → 규암",
      "셰일 → 규암",
      "화강암 → 대리암"
     ],
     "answer": 0,
     "explanation": "석회암은 대리암, 사암은 규암, 셰일은 편암과 편마암, 화강암은 편마암이 돼요.",
     "cardRef": "s2-2-2-l2-c4",
     "star": true,
     "id": "s2-2-2-l2-mc06"
    },
    {
     "type": "mc",
     "instruction": "화석이 발견될 가능성이 가장 큰 암석을 고르세요.",
     "text": "",
     "options": [
      "셰일",
      "화강암",
      "현무암",
      "편마암",
      "반려암"
     ],
     "answer": 0,
     "explanation": "화석은 생물의 몸이나 흔적이 퇴적물과 함께 묻혀 만들어져서 퇴적암인 셰일에서 발견될 수 있어요. 화성암은 마그마가 식은 것이고, 변성암은 열과 압력을 받아 화석이 남기 어려워요.",
     "cardRef": "s2-2-2-l2-c2",
     "star": true,
     "id": "s2-2-2-l2-mc07"
    },
    {
     "type": "mc",
     "instruction": "석회암과 대리암의 공통점으로 옳은 것을 고르세요.",
     "text": "",
     "options": [
      "묽은 염산을 떨어뜨리면 거품이 생긴다.",
      "둘 다 퇴적암이다.",
      "둘 다 변성암이다.",
      "엽리가 뚜렷하게 나타난다.",
      "마그마가 식어서 만들어졌다."
     ],
     "answer": 0,
     "explanation": "둘 다 주로 방해석으로 되어 있어 묽은 염산과 만나면 이산화 탄소 거품이 생겨요. 석회암은 퇴적암, 대리암은 변성암이에요.",
     "cardRef": "s2-2-2-l2-c4",
     "star": false,
     "id": "s2-2-2-l2-mc08"
    },
    {
     "type": "mc",
     "instruction": "층리와 엽리를 비교한 설명으로 옳은 것을 고르세요.",
     "text": "",
     "options": [
      "층리는 퇴적물이 쌓이면서, 엽리는 압력을 받아 생긴다.",
      "층리는 압력을 받아서, 엽리는 퇴적물이 쌓이면서 생긴다.",
      "층리와 엽리는 모두 마그마가 식을 때 생긴다.",
      "층리는 변성암에만, 엽리는 퇴적암에만 나타난다.",
      "층리와 엽리는 만들어지는 과정이 같다."
     ],
     "answer": 0,
     "explanation": "층리는 퇴적물이 층층이 쌓여 생기고, 엽리는 알갱이가 압력을 받아 나란히 늘어서 생겨요.",
     "cardRef": "s2-2-2-l2-c3",
     "star": true,
     "id": "s2-2-2-l2-mc09"
    },
    {
     "type": "ox",
     "instruction": "맞으면 O, 틀리면 X를 고르세요.",
     "text": "대리암과 규암에는 엽리가 뚜렷하게 나타난다.",
     "answer": false,
     "explanation": "대리암과 규암에는 엽리가 거의 나타나지 않아요. 엽리는 편암과 편마암에서 볼 수 있어요.",
     "cardRef": "s2-2-2-l2-c4",
     "star": false,
     "id": "s2-2-2-l2-ox01"
    },
    {
     "type": "ox",
     "instruction": "맞으면 O, 틀리면 X를 고르세요.",
     "text": "바닷물이 증발하고 남은 소금이 굳으면 암염이 된다.",
     "answer": true,
     "explanation": "암염은 소금이 쌓여 굳은 퇴적암이에요.",
     "cardRef": "s2-2-2-l2-c2",
     "star": false,
     "id": "s2-2-2-l2-ox02"
    },
    {
     "type": "ox",
     "instruction": "맞으면 O, 틀리면 X를 고르세요.",
     "text": "퇴적물은 눌리기만 하면 단단한 퇴적암이 된다.",
     "answer": false,
     "explanation": "눌려 다져진 뒤, 광물 성분이 알갱이 사이를 메워 굳어야 단단한 퇴적암이 돼요.",
     "cardRef": "s2-2-2-l2-c1",
     "star": false,
     "id": "s2-2-2-l2-ox03"
    },
    {
     "type": "short",
     "instruction": "빈칸에 알맞은 말을 쓰세요.",
     "text": "알갱이의 크기나 색이 다른 퇴적물이 층층이 쌓여 생긴 나란한 줄무늬를 ___(이)라고 한다.",
     "answers": [
      "층리"
     ],
     "explanation": "층리는 퇴적암에서 볼 수 있는 특징이에요.",
     "cardRef": "s2-2-2-l2-c2",
     "star": true,
     "id": "s2-2-2-l2-sa01"
    },
    {
     "type": "short",
     "instruction": "빈칸에 알맞은 말을 쓰세요.",
     "text": "조개껍데기나 산호 같은 석회 물질이 쌓여 굳은 퇴적암은 ___이다.",
     "answers": [
      "석회암"
     ],
     "explanation": "석회 물질이 쌓여 굳은 퇴적암은 석회암이에요.",
     "cardRef": "s2-2-2-l2-c2",
     "star": false,
     "id": "s2-2-2-l2-sa02"
    },
    {
     "type": "short",
     "instruction": "빈칸에 알맞은 말을 쓰세요.",
     "text": "모래가 굳은 사암이 높은 열과 압력을 받으면 ___이 된다.",
     "answers": [
      "규암"
     ],
     "explanation": "사암이 변성되면 규암이 돼요.",
     "cardRef": "s2-2-2-l2-c4",
     "star": true,
     "id": "s2-2-2-l2-sa03"
    }
   ]
  },
  "s2-2-2-l3": {
   "id": "s2-2-2-l3",
   "subject": "science",
   "grade": "중2",
   "book": "과학2",
   "unit": {
    "id": "s2-2",
    "order": 2,
    "title": "지권의 변화"
   },
   "chapter": {
    "id": "s2-2-2",
    "order": 2,
    "title": "암석의 종류와 순환"
   },
   "order": 3,
   "title": "암석의 순환",
   "goals": [
    "암석이 환경에 따라 다른 암석으로 변하는 암석의 순환을 설명할 수 있다.",
    "지표와 땅속에서 일어나는 과정을 구별할 수 있다.",
    "화성암, 퇴적암, 변성암의 특징을 비교하고 예를 들 수 있다."
   ],
   "testPlan": {
    "mc": 3,
    "ox": 1,
    "short": 1
   },
   "review": {
    "status": "reviewed",
    "note": "Claude 작성 (2026-12-24). Gemini·GPT 검토(2026-12-24) 뒤 부모님이 정한 것만 고침: 5지선다 3 <보기>. 2026-12-24 카드 3 표에 이암을 더함 (부모님 결정: 고시에 있는데 빠진 것 채우기). 이 부분도 Gemini·GPT 검토(2026-12-24)에서 고칠 것 없음."
   },
   "cards": [
    {
     "id": "s2-2-2-l3-c1",
     "title": "암석의 순환",
     "star": 3,
     "blocks": [
      {
       "type": "key",
       "star": true,
       "text": "**암석의 순환**: 암석이 주변 환경에 따라 ==다른 암석으로 끊임없이 변하는 과정=="
      },
      {
       "type": "figure",
       "src": "science/img/s2-2-2-rock-cycle.svg",
       "alt": "암석의 순환. 마그마가 식어서 굳으면 화성암, 화성암이 풍화·침식을 받으면 퇴적물, 퇴적물이 다져지고 굳어지면 퇴적암, 퇴적암이 열과 압력을 받으면 변성암, 변성암이 녹으면 마그마가 된다. 화성암이 열과 압력을 받아 바로 변성암이 되기도 하고, 변성암이 풍화·침식을 받아 퇴적물이 되기도 한다",
       "caption": "암석의 순환"
      },
      {
       "type": "table",
       "head": [
        "과정",
        "만들어지는 것"
       ],
       "rows": [
        [
         "마그마가 식어서 굳음",
         "화성암"
        ],
        [
         "암석이 풍화·침식을 받음",
         "퇴적물"
        ],
        [
         "퇴적물이 다져지고 굳음",
         "퇴적암"
        ],
        [
         "암석이 열과 압력을 받음",
         "변성암"
        ],
        [
         "암석이 녹음",
         "마그마"
        ]
       ]
      },
      {
       "type": "tip",
       "kind": "암기",
       "title": "식·다·열만 기억해요",
       "text": "**식**으면 화성암, **다**져지면 퇴적암, **열**과 압력을 받으면 변성암이에요. 원래 어떤 암석이었는지는 상관없어요."
      },
      {
       "type": "mistake",
       "wrong": "암석은 화성암 → 퇴적암 → 변성암 순서로만 변한다.",
       "right": "암석은 받는 환경에 따라 여러 방향으로 변할 수 있다.",
       "why": "화성암이 바로 변성암이 되기도 하고, 변성암이 부서져 퇴적물이 되기도 해요."
      },
      {
       "type": "exam",
       "text": "순환 그림의 빈칸에 들어갈 **암석 이름**이나 **화살표의 과정**을 묻는 문제가 단골이에요."
      }
     ]
    },
    {
     "id": "s2-2-2-l3-c2",
     "title": "지표에서 일어나는 일, 땅속에서 일어나는 일",
     "star": 2,
     "blocks": [
      {
       "type": "key",
       "star": true,
       "text": "**풍화**: 암석이 지표에서 ==물, 공기, 생물 등의 작용으로 잘게 부서지거나 성분이 변하는 현상=="
      },
      {
       "type": "table",
       "head": [
        "지표에서 주로",
        "땅속 깊은 곳에서 주로"
       ],
       "rows": [
        [
         "풍화와 침식 (부서지고 깎임)",
         "열과 압력을 받아 변성암이 됨"
        ],
        [
         "퇴적물이 옮겨져 쌓임",
         "암석이 녹아 마그마가 됨"
        ],
        [
         "용암이 빨리 식어 화산암이 됨",
         "마그마가 천천히 식어 심성암이 됨"
        ]
       ]
      },
      {
       "type": "key",
       "star": false,
       "text": "땅속 깊은 곳에서 만들어진 화강암도 ==땅이 솟아오르고 위를 덮은 암석이 깎여 나가면== 지표에서 볼 수 있어요."
      },
      {
       "type": "tip",
       "kind": "이해",
       "title": "산 위의 화강암은 땅속 출신",
       "text": "북한산의 화강암은 원래 **땅속 깊은 곳**에서 천천히 식은 암석이에요. 오랜 시간 땅이 솟아오르고 위쪽이 깎여서 드러났어요."
      },
      {
       "type": "mistake",
       "wrong": "지표에서 보이는 암석은 모두 지표에서 만들어졌다.",
       "right": "땅속에서 만들어진 뒤 지표로 드러난 암석도 있다.",
       "why": "심성암과 변성암은 땅속에서 만들어져요."
      }
     ]
    },
    {
     "id": "s2-2-2-l3-c3",
     "title": "세 암석 한눈에 비교하기",
     "star": 3,
     "blocks": [
      {
       "type": "figure",
       "src": "science/img/s2-2-2-three-rocks.svg",
       "alt": "세 암석을 확대한 모식도. 화성암은 알갱이가 서로 맞물려 있고, 퇴적암은 층리가 보이고 화석이 있기도 하며, 변성암은 엽리(줄무늬)가 보이기도 한다",
       "caption": "세 가지 암석의 모습"
      },
      {
       "type": "table",
       "head": [
        "구분",
        "화성암",
        "퇴적암",
        "변성암"
       ],
       "rows": [
        [
         "만들어지는 과정",
         "마그마가 식어 굳음",
         "퇴적물이 다져지고 굳음",
         "열과 압력을 받아 변함"
        ],
        [
         "특징",
         "식는 빠르기에 따라 알갱이 크기가 다름",
         "층리, 화석",
         "엽리 (없는 것도 있음)"
        ],
        [
         "예",
         "현무암, 유문암, 반려암, 화강암",
         "역암, 사암, 이암, 셰일, 석회암, 응회암, 암염",
         "편암, 편마암, 규암, 대리암"
        ]
       ]
      },
      {
       "type": "key",
       "star": true,
       "text": "암석은 ==만들어진 과정에 따라== 화성암, 퇴적암, 변성암으로 나눠요."
      },
      {
       "type": "tip",
       "kind": "구분",
       "title": "이름이 비슷한 암석 조심",
       "text": "**화강암**은 화성암, **편마암**은 변성암, **응회암**은 퇴적암이에요. **석회암**(퇴적암)과 **대리암**(변성암)도 자주 헷갈려요."
      },
      {
       "type": "exam",
       "text": "암석 여러 개를 주고 **화성암·퇴적암·변성암으로 나누는** 문제가 자주 나와요."
      }
     ]
    }
   ],
   "questions": [
    {
     "type": "mc",
     "instruction": "그림은 암석의 순환을 나타낸 거예요. (가)~(다)에 들어갈 암석을 바르게 짝 지은 것을 고르세요.",
     "text": "",
     "figure": {
      "src": "science/img/s2-2-2-q-rock-cycle.svg",
      "alt": "암석의 순환 그림. 마그마가 식어서 굳으면 (가), (가)가 풍화·침식을 받으면 퇴적물, 퇴적물이 다져지고 굳어지면 (나), (나)가 열과 압력을 받으면 (다), (다)가 녹으면 마그마가 된다. (가)에서 (다)로 열과 압력 화살표가, (다)에서 퇴적물로 풍화·침식 화살표가 있다"
     },
     "options": [
      "(가) 화성암, (나) 퇴적암, (다) 변성암",
      "(가) 화성암, (나) 변성암, (다) 퇴적암",
      "(가) 퇴적암, (나) 화성암, (다) 변성암",
      "(가) 변성암, (나) 퇴적암, (다) 화성암",
      "(가) 퇴적암, (나) 변성암, (다) 화성암"
     ],
     "answer": 0,
     "explanation": "마그마가 식어 굳은 (가)는 화성암, 퇴적물이 다져지고 굳은 (나)는 퇴적암, 열과 압력을 받은 (다)는 변성암이에요.",
     "cardRef": "s2-2-2-l3-c1",
     "star": true,
     "id": "s2-2-2-l3-mc01"
    },
    {
     "type": "mc",
     "instruction": "퇴적암이 변성암으로 변하는 데 필요한 과정을 고르세요.",
     "text": "",
     "options": [
      "높은 열과 압력을 받는다.",
      "비와 바람에 깎여 나간다.",
      "강물에 실려 옮겨진다.",
      "지표에서 잘게 부서진다.",
      "녹아서 마그마가 된다."
     ],
     "answer": 0,
     "explanation": "암석이 녹지 않은 채 높은 열과 압력을 받으면 변성암이 돼요. 녹아서 마그마가 된 뒤 굳으면 화성암이에요.",
     "cardRef": "s2-2-2-l3-c1",
     "star": true,
     "id": "s2-2-2-l3-mc02"
    },
    {
     "type": "mc",
     "instruction": "그림은 암석의 순환을 나타낸 거예요. <보기>에서 옳은 것만 있는 대로 고른 것을 고르세요.",
     "text": "",
     "figure": {
      "src": "science/img/s2-2-2-q-rock-cycle.svg",
      "alt": "암석의 순환 그림. 마그마가 식어서 굳으면 (가), (가)가 풍화·침식을 받으면 퇴적물, 퇴적물이 다져지고 굳어지면 (나), (나)가 열과 압력을 받으면 (다), (다)가 녹으면 마그마가 된다. (가)에서 (다)로 열과 압력 화살표가, (다)에서 퇴적물로 풍화·침식 화살표가 있다"
     },
     "statements": [
      "ㄱ. (다)가 (가)로 변하려면 먼저 녹아서 마그마가 되어야 한다.",
      "ㄴ. (나)가 (다)로 변하는 과정은 주로 땅속에서 일어난다.",
      "ㄷ. 퇴적물은 녹았다가 식으면서 굳어 (나)가 된다."
     ],
     "options": [
      "ㄱ",
      "ㄷ",
      "ㄱ, ㄴ",
      "ㄴ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
     ],
     "answer": 2,
     "fixedOrder": true,
     "explanation": "ㄱ·ㄴ은 맞아요. 변성암(다)이 화성암(가)이 되려면 녹아서 마그마가 된 뒤 식어야 하고, 퇴적암(나)은 땅속에서 열과 압력을 받아 변성암(다)이 돼요. ㄷ: 퇴적물은 녹지 않고 다져지고 굳어 퇴적암(나)이 돼요.",
     "cardRef": "s2-2-2-l3-c1",
     "star": true,
     "id": "s2-2-2-l3-mc03"
    },
    {
     "type": "mc",
     "instruction": "암석의 순환 과정 가운데 주로 지표에서 일어나는 것을 고르세요.",
     "text": "",
     "options": [
      "풍화와 침식으로 암석이 부서지고 깎인다.",
      "암석이 녹아 마그마가 된다.",
      "암석이 높은 열과 압력을 받아 변성암이 된다.",
      "마그마가 천천히 식어 심성암이 된다.",
      "셰일이 편마암으로 변한다."
     ],
     "answer": 0,
     "explanation": "풍화와 침식은 물, 공기, 생물 등의 작용으로 지표에서 일어나요. 나머지는 온도와 압력이 높은 땅속에서 일어나요.",
     "cardRef": "s2-2-2-l3-c2",
     "star": false,
     "id": "s2-2-2-l3-mc04"
    },
    {
     "type": "mc",
     "instruction": "그림은 화성암, 퇴적암, 변성암을 확대한 모습이에요. (가)~(다)를 바르게 짝 지은 것을 고르세요.",
     "text": "",
     "figure": {
      "src": "science/img/s2-2-2-q-three-rocks.svg",
      "alt": "세 암석을 확대한 모식도. (가)는 색이 다른 층이 나란히 쌓여 있고 조개 화석이 들어 있다. (나)는 어두운 줄과 밝은 줄이 번갈아 물결처럼 휘어 있다. (다)는 크기가 큰 여러 색의 알갱이가 빈틈없이 맞물려 있다"
     },
     "options": [
      "(가) 퇴적암, (나) 변성암, (다) 화성암",
      "(가) 퇴적암, (나) 화성암, (다) 변성암",
      "(가) 변성암, (나) 퇴적암, (다) 화성암",
      "(가) 화성암, (나) 변성암, (다) 퇴적암",
      "(가) 화성암, (나) 퇴적암, (다) 변성암"
     ],
     "answer": 0,
     "explanation": "층리와 화석이 있는 (가)는 퇴적암, 휘어진 줄무늬(엽리)가 있는 (나)는 변성암, 큰 알갱이가 맞물려 있는 (다)는 화성암이에요.",
     "cardRef": "s2-2-2-l3-c3",
     "star": true,
     "id": "s2-2-2-l3-mc05"
    },
    {
     "type": "mc",
     "instruction": "땅속 깊은 곳에서 만들어진 화강암을 산 위에서 볼 수 있는 까닭으로 옳은 것을 고르세요.",
     "text": "",
     "options": [
      "땅이 솟아오르고 위를 덮은 암석이 깎여 나갔기 때문",
      "화강암이 산 위에서 만들어졌기 때문",
      "화강암이 가벼워 땅 위로 떠올랐기 때문",
      "강물이 화강암을 산 위로 옮겼기 때문",
      "산 위의 모래가 굳어 화강암이 되었기 때문"
     ],
     "answer": 0,
     "explanation": "화강암은 땅속 깊은 곳에서 천천히 식은 심성암이에요. 오랜 시간 땅이 솟아오르고 위쪽 암석이 깎여 나가면서 지표에 드러났어요.",
     "cardRef": "s2-2-2-l3-c2",
     "star": false,
     "id": "s2-2-2-l3-mc06"
    },
    {
     "type": "mc",
     "instruction": "암석과 그 암석이 만들어진 과정을 바르게 짝 지은 것을 고르세요.",
     "text": "",
     "options": [
      "편마암 – 화강암이 열과 압력을 받았다.",
      "화강암 – 모래가 다져지고 굳었다.",
      "역암 – 용암이 빨리 식어 굳었다.",
      "대리암 – 진흙이 다져지고 굳었다.",
      "응회암 – 마그마가 땅속에서 천천히 식었다."
     ],
     "answer": 0,
     "explanation": "편마암은 화강암이나 셰일이 변한 변성암이에요. 화강암은 마그마가 천천히 식은 것, 역암은 자갈이 굳은 것, 대리암은 석회암이 변한 것, 응회암은 화산재가 굳은 거예요.",
     "cardRef": "s2-2-2-l3-c3",
     "star": true,
     "id": "s2-2-2-l3-mc07"
    },
    {
     "type": "mc",
     "instruction": "화성암, 퇴적암, 변성암의 예를 차례대로 바르게 나열한 것을 고르세요.",
     "text": "",
     "options": [
      "화강암, 셰일, 편마암",
      "셰일, 화강암, 편마암",
      "편마암, 사암, 현무암",
      "현무암, 대리암, 석회암",
      "유문암, 규암, 사암"
     ],
     "answer": 0,
     "explanation": "화강암은 화성암, 셰일은 퇴적암, 편마암은 변성암이에요. 대리암과 규암은 변성암, 석회암과 사암은 퇴적암이에요.",
     "cardRef": "s2-2-2-l3-c3",
     "star": true,
     "id": "s2-2-2-l3-mc08"
    },
    {
     "type": "mc",
     "instruction": "암석의 순환에 대한 설명으로 옳은 것을 고르세요.",
     "text": "",
     "options": [
      "암석은 주변 환경이 달라지면 다른 암석으로 변할 수 있다.",
      "암석의 순환은 며칠 안에 끝난다.",
      "한번 만들어진 암석은 변하지 않는다.",
      "화성암은 퇴적암으로만 변할 수 있다.",
      "변성암은 녹아도 마그마가 되지 않는다."
     ],
     "answer": 0,
     "explanation": "암석은 환경에 따라 다른 암석으로 변해요. 암석의 순환은 아주 오랜 시간에 걸쳐 일어나고, 어떤 암석이든 녹으면 마그마가 돼요.",
     "cardRef": "s2-2-2-l3-c1",
     "star": false,
     "id": "s2-2-2-l3-mc09"
    },
    {
     "type": "ox",
     "instruction": "맞으면 O, 틀리면 X를 고르세요.",
     "text": "화성암도 높은 열과 압력을 받으면 변성암이 될 수 있다.",
     "answer": true,
     "explanation": "화강암이 편마암으로 변하는 것처럼, 화성암도 열과 압력을 받으면 변성암이 돼요.",
     "cardRef": "s2-2-2-l3-c1",
     "star": true,
     "id": "s2-2-2-l3-ox01"
    },
    {
     "type": "ox",
     "instruction": "맞으면 O, 틀리면 X를 고르세요.",
     "text": "암석의 순환은 언제나 화성암 → 퇴적암 → 변성암의 순서로만 일어난다.",
     "answer": false,
     "explanation": "정해진 순서가 없어요. 받는 환경에 따라 여러 방향으로 변해요.",
     "cardRef": "s2-2-2-l3-c1",
     "star": false,
     "id": "s2-2-2-l3-ox02"
    },
    {
     "type": "ox",
     "instruction": "맞으면 O, 틀리면 X를 고르세요.",
     "text": "변성암은 지표에 드러나도 풍화를 받지 않는다.",
     "answer": false,
     "explanation": "어떤 암석이든 지표에 드러나면 풍화와 침식을 받아 퇴적물이 될 수 있어요.",
     "cardRef": "s2-2-2-l3-c2",
     "star": false,
     "id": "s2-2-2-l3-ox03"
    },
    {
     "type": "short",
     "instruction": "빈칸에 알맞은 말을 쓰세요.",
     "text": "암석이 주변 환경에 따라 다른 암석으로 끊임없이 변하는 과정을 암석의 ___(이)라고 한다.",
     "answers": [
      "순환"
     ],
     "explanation": "암석이 돌고 돌며 다른 암석으로 변하는 과정을 암석의 순환이라고 해요.",
     "cardRef": "s2-2-2-l3-c1",
     "star": true,
     "id": "s2-2-2-l3-sa01"
    },
    {
     "type": "short",
     "instruction": "빈칸에 알맞은 말을 쓰세요.",
     "text": "암석이 지표에서 물, 공기, 생물 등의 작용으로 잘게 부서지거나 성분이 변하는 현상을 ___(이)라고 한다.",
     "answers": [
      "풍화",
      "풍화 작용"
     ],
     "explanation": "풍화로 부서진 암석 조각은 옮겨져 쌓이면 퇴적물이 돼요.",
     "cardRef": "s2-2-2-l3-c2",
     "star": true,
     "id": "s2-2-2-l3-sa02"
    },
    {
     "type": "short",
     "instruction": "빈칸에 알맞은 말을 쓰세요.",
     "text": "땅속 깊은 곳에서 암석이 높은 온도 때문에 녹으면 ___가 된다.",
     "answers": [
      "마그마"
     ],
     "explanation": "암석이 녹으면 마그마가 되고, 마그마가 식어 굳으면 다시 화성암이 돼요.",
     "cardRef": "s2-2-2-l3-c1",
     "star": false,
     "id": "s2-2-2-l3-sa03"
    }
   ]
  },
  "s2-2-2-l4": {
   "id": "s2-2-2-l4",
   "subject": "science",
   "grade": "중2",
   "book": "과학2",
   "unit": {
    "id": "s2-2",
    "order": 2,
    "title": "지권의 변화"
   },
   "chapter": {
    "id": "s2-2-2",
    "order": 2,
    "title": "암석의 종류와 순환"
   },
   "order": 4,
   "title": "풍화와 토양, 암석의 쓰임",
   "goals": [
    "풍화가 일어나는 까닭을 예를 들어 설명할 수 있다.",
    "토양이 만들어지는 과정을 풍화와 관련지어 설명할 수 있다.",
    "광물과 암석의 쓰임을 알고 자원으로서 가치를 말할 수 있다."
   ],
   "testPlan": {
    "mc": 3,
    "ox": 1,
    "short": 1
   },
   "review": {
    "status": "reviewed",
    "note": "Claude 작성 (2026-12-24, 교육부 고시와 견주어 빠진 내용 보충). Gemini·GPT 검토(2026-12-24) 뒤 부모님이 정한 것만 고침."
   },
   "cards": [
    {
     "id": "s2-2-2-l4-c1",
     "title": "풍화가 일어나는 까닭",
     "star": 3,
     "blocks": [
      {
       "type": "key",
       "star": true,
       "text": "**풍화**는 암석이 지표에서 ==물, 공기, 생물 등의 작용으로 잘게 부서지거나 성분이 변하는 현상==이에요."
      },
      {
       "type": "figure",
       "src": "science/img/s2-2-2-weathering.svg",
       "alt": "풍화의 세 가지 모습. 바위틈의 물이 얼면서 틈을 벌린다. 나무뿌리가 자라면서 바위틈을 벌린다. 지하수가 석회암을 녹여 석회 동굴이 생긴다",
       "caption": "물, 생물, 지하수가 일으키는 풍화"
      },
      {
       "type": "table",
       "head": [
        "원인",
        "암석에 일어나는 일"
       ],
       "rows": [
        [
         "바위틈의 물이 얾",
         "부피가 커져서 틈을 벌리고 암석을 부숨"
        ],
        [
         "나무뿌리가 자람",
         "뿌리가 굵어지면서 바위틈을 벌림"
        ],
        [
         "공기 중의 산소",
         "암석 속 철 성분을 녹슬게 해 붉고 약하게 만듦"
        ],
        [
         "이산화 탄소가 녹아 있는 지하수",
         "석회암을 녹여 석회 동굴을 만듦"
        ]
       ]
      },
      {
       "type": "key",
       "star": true,
       "text": "암석이 잘게 부서질수록 ==물이나 공기와 닿는 겉넓이가 넓어져서== 풍화가 더 잘 일어나요."
      },
      {
       "type": "tip",
       "kind": "이해",
       "title": "각설탕과 가루 설탕",
       "text": "같은 양이라도 **가루 설탕**이 각설탕보다 빨리 녹아요. 물과 닿는 넓이가 더 넓기 때문이에요. 암석도 잘게 부서질수록 빨리 풍화돼요."
      },
      {
       "type": "mistake",
       "wrong": "풍화의 '풍'은 바람이니 풍화는 바람 때문에만 일어난다.",
       "right": "풍화는 물, 공기, 생물 등 여러 원인으로 일어난다.",
       "why": "얼음, 나무뿌리, 산소, 지하수도 암석을 부수거나 변하게 해요."
      }
     ]
    },
    {
     "id": "s2-2-2-l4-c2",
     "title": "토양이 만들어지는 과정",
     "star": 3,
     "blocks": [
      {
       "type": "key",
       "star": true,
       "text": "**토양**은 ==암석이 오랫동안 풍화되어 잘게 부서져서 생긴 흙==이에요. 생물이 썩은 물질이 섞이면 식물이 잘 자라요."
      },
      {
       "type": "figure",
       "src": "science/img/s2-2-2-soil.svg",
       "alt": "토양이 만들어지는 과정 네 단계. ① 단단한 암석(기반암) ② 겉부분이 잘게 부서져 모질물이 된다 ③ 겉에 흙(표토)이 생기고 식물이 자란다 ④ 표토와 모질물 사이에 심토가 생긴다",
       "caption": "암석이 토양으로 변하는 과정"
      },
      {
       "type": "key",
       "star": true,
       "text": "만들어지는 순서: ==기반암 → 모질물 → 표토 → 심토=="
      },
      {
       "type": "tip",
       "kind": "암기",
       "title": "심토가 꼴찌",
       "text": "위에서부터 보면 표토, **심토**, 모질물, 기반암이지만, 만들어진 순서로는 **심토가 맨 마지막**이에요. 표토에서 물에 씻겨 내려온 물질이 쌓여야 생기기 때문이에요."
      },
      {
       "type": "mistake",
       "wrong": "토양은 아래층부터 차례로 쌓여서 표토가 가장 나중에 생긴다.",
       "right": "표토가 먼저 생기고, 그 아래에 심토가 가장 나중에 생긴다.",
       "why": "토양은 위에서 쌓인 것이 아니라 암석이 겉에서부터 풍화되어 생겨요."
      },
      {
       "type": "exam",
       "text": "토양 단면 그림을 주고 **만들어진 순서**를 묻는 문제가 단골이에요. '심토가 마지막'을 꼭 기억해요."
      }
     ]
    },
    {
     "id": "s2-2-2-l4-c3",
     "title": "토양의 층",
     "star": 2,
     "blocks": [
      {
       "type": "table",
       "head": [
        "층 (위 → 아래)",
        "특징"
       ],
       "rows": [
        [
         "표토",
         "생물이 썩은 물질이 많아 색이 어둡고, 생물의 활동이 가장 활발함"
        ],
        [
         "심토",
         "표토에서 물에 씻겨 내려온 물질이 쌓임"
        ],
        [
         "모질물",
         "기반암이 부서진 암석 조각과 모래로 이루어짐"
        ],
        [
         "기반암",
         "아직 풍화를 거의 받지 않은 단단한 암석"
        ]
       ]
      },
      {
       "type": "key",
       "star": true,
       "text": "식물이 뿌리내리고 자라기에 가장 좋은 층은 ==맨 위의 표토==예요."
      },
      {
       "type": "key",
       "star": false,
       "text": "토양이 만들어지는 데는 **아주 오랜 시간**이 걸려요. 그래서 토양이 빗물에 쓸려 가거나 오염되지 않게 지켜야 해요."
      },
      {
       "type": "tip",
       "kind": "이해",
       "title": "아래로 갈수록 덩어리가 커져요",
       "text": "풍화는 겉에서부터 일어나요. 그래서 **위쪽은 고운 흙**, 아래로 내려갈수록 **큰 돌 조각**, 맨 아래는 **단단한 암석**이에요."
      },
      {
       "type": "mistake",
       "wrong": "모질물이 단단하게 굳어서 기반암이 된다.",
       "right": "기반암이 풍화되어 부서진 것이 모질물이다.",
       "why": "토양은 단단한 암석이 부서지는 방향으로 만들어져요."
      }
     ]
    },
    {
     "id": "s2-2-2-l4-c4",
     "title": "광물과 암석의 쓰임",
     "star": 2,
     "blocks": [
      {
       "type": "table",
       "head": [
        "광물",
        "쓰임"
       ],
       "rows": [
        [
         "석영",
         "유리의 재료"
        ],
        [
         "흑연",
         "연필심"
        ],
        [
         "자철석 · 적철석",
         "철을 얻는 재료"
        ],
        [
         "황동석",
         "구리를 얻는 재료"
        ],
        [
         "금",
         "장신구, 전자 제품의 부품"
        ]
       ]
      },
      {
       "type": "table",
       "head": [
        "암석",
        "쓰임"
       ],
       "rows": [
        [
         "화강암",
         "건물의 바깥벽, 비석"
        ],
        [
         "대리암",
         "조각상, 건물 안쪽 장식"
        ],
        [
         "석회암",
         "시멘트의 재료"
        ],
        [
         "현무암",
         "맷돌, 돌하르방"
        ]
       ]
      },
      {
       "type": "key",
       "star": true,
       "text": "광물과 암석은 ==만들어지는 데 아주 오래 걸리고 양이 정해져 있는 자원==이에요. 그래서 아껴 쓰고 다시 써야 해요."
      },
      {
       "type": "tip",
       "kind": "암기",
       "title": "이름과 쓰임을 이어요",
       "text": "**석회**암은 시멘트, **흑**연은 까만 연필심, 자**철**석·적**철**석은 철, 황**동**석은 구리(동 銅)예요."
      },
      {
       "type": "mistake",
       "wrong": "광물은 땅속에서 계속 만들어지니 얼마든지 써도 된다.",
       "right": "광물은 다시 만들어지는 데 아주 오래 걸리므로 아껴 써야 한다.",
       "why": "우리가 쓰는 빠르기가 만들어지는 빠르기보다 훨씬 빨라요."
      }
     ]
    }
   ],
   "questions": [
    {
     "type": "mc",
     "instruction": "그림은 바위에서 일어나는 두 가지 풍화예요. (가)와 (나)의 공통점으로 옳은 것을 고르세요.",
     "text": "",
     "figure": {
      "src": "science/img/s2-2-2-q-weathering.svg",
      "alt": "바위 두 개의 모습. (가)는 바위틈에 얼음이 있고, 틈이 양쪽으로 벌어지고 있다. (나)는 바위틈에서 나무뿌리가 자라고, 틈이 양쪽으로 벌어지고 있다"
     },
     "options": [
      "틈을 벌려 암석을 부순다.",
      "암석을 녹여 동굴을 만든다.",
      "암석을 더 단단하게 굳힌다.",
      "암석을 녹여 마그마로 만든다.",
      "암석 속 철 성분을 녹슬게 한다."
     ],
     "answer": 0,
     "explanation": "물이 얼면 부피가 커지고, 나무뿌리는 자라면서 굵어져요. 둘 다 바위틈을 벌려 암석을 부숴요.",
     "cardRef": "s2-2-2-l4-c1",
     "star": true,
     "id": "s2-2-2-l4-mc01"
    },
    {
     "type": "mc",
     "instruction": "석회암 지대에서 석회 동굴이 만들어지는 까닭으로 옳은 것을 고르세요.",
     "text": "",
     "options": [
      "이산화 탄소가 녹아 있는 지하수가 석회암을 녹였기 때문",
      "나무뿌리가 자라 석회암을 갈랐기 때문",
      "석회암 속 철 성분이 녹슬었기 때문",
      "강한 바람이 석회암을 깎아 냈기 때문",
      "마그마가 석회암을 밀고 올라왔기 때문"
     ],
     "answer": 0,
     "explanation": "이산화 탄소가 녹아 있는 지하수는 석회암을 조금씩 녹여요. 오랜 시간이 지나면 석회 동굴이 생겨요.",
     "cardRef": "s2-2-2-l4-c1",
     "star": true,
     "id": "s2-2-2-l4-mc02"
    },
    {
     "type": "mc",
     "instruction": "그림의 (나)는 (가)와 같은 암석을 여덟 조각으로 나눈 거예요. (가)와 비교한 (나)에 대한 설명으로 옳은 것을 고르세요.",
     "text": "",
     "figure": {
      "src": "science/img/s2-2-2-q-surface.svg",
      "alt": "크기가 같은 암석 두 개. (가)는 정육면체 한 덩어리이고, (나)는 (가)와 같은 암석을 작은 정육면체 여덟 조각으로 나눈 것이다"
     },
     "options": [
      "전체 겉넓이가 넓어서 풍화가 더 잘 일어난다.",
      "전체 겉넓이가 좁아서 풍화가 덜 일어난다.",
      "전체 부피가 커서 풍화가 더 잘 일어난다.",
      "전체 부피가 작아서 풍화가 덜 일어난다.",
      "전체 겉넓이가 같아서 풍화도 똑같이 일어난다."
     ],
     "answer": 0,
     "explanation": "나누어도 전체 부피는 그대로지만 겉넓이는 넓어져요. 물이나 공기와 닿는 곳이 많아져 풍화가 더 잘 일어나요.",
     "cardRef": "s2-2-2-l4-c1",
     "star": false,
     "id": "s2-2-2-l4-mc03"
    },
    {
     "type": "mc",
     "instruction": "그림은 토양의 단면이에요. A~D의 이름을 바르게 짝 지은 것을 고르세요.",
     "text": "",
     "figure": {
      "src": "science/img/s2-2-2-q-soil.svg",
      "alt": "토양의 단면. 위에서부터 A는 풀이 자라는 어두운색 흙, B는 밝은 갈색 흙, C는 암석 조각이 많은 층, D는 단단한 암석이다"
     },
     "options": [
      "A 표토, B 심토, C 모질물, D 기반암",
      "A 심토, B 표토, C 모질물, D 기반암",
      "A 표토, B 모질물, C 심토, D 기반암",
      "A 표토, B 심토, C 기반암, D 모질물",
      "A 기반암, B 모질물, C 심토, D 표토"
     ],
     "answer": 0,
     "explanation": "위에서부터 표토, 심토, 모질물, 기반암이에요. 암석 조각이 많은 층이 모질물, 맨 아래 단단한 암석이 기반암이에요.",
     "cardRef": "s2-2-2-l4-c3",
     "star": true,
     "id": "s2-2-2-l4-mc04"
    },
    {
     "type": "mc",
     "instruction": "그림은 토양의 단면이에요. A~D를 만들어진 순서대로 바르게 나열한 것을 고르세요.",
     "text": "",
     "figure": {
      "src": "science/img/s2-2-2-q-soil.svg",
      "alt": "토양의 단면. 위에서부터 A는 풀이 자라는 어두운색 흙, B는 밝은 갈색 흙, C는 암석 조각이 많은 층, D는 단단한 암석이다"
     },
     "options": [
      "D → C → A → B",
      "D → C → B → A",
      "A → B → C → D",
      "C → D → B → A",
      "B → A → C → D"
     ],
     "answer": 0,
     "explanation": "단단한 암석(D)이 부서져 C가 되고, 겉에 A가 생긴 뒤, A에서 씻겨 내려온 물질이 쌓여 B가 가장 나중에 생겨요.",
     "cardRef": "s2-2-2-l4-c2",
     "star": true,
     "id": "s2-2-2-l4-mc05"
    },
    {
     "type": "mc",
     "instruction": "그림은 토양의 단면이에요. <보기>에서 옳은 것만 있는 대로 고른 것을 고르세요.",
     "text": "",
     "figure": {
      "src": "science/img/s2-2-2-q-soil.svg",
      "alt": "토양의 단면. 위에서부터 A는 풀이 자라는 어두운색 흙, B는 밝은 갈색 흙, C는 암석 조각이 많은 층, D는 단단한 암석이다"
     },
     "statements": [
      "ㄱ. C가 단단하게 굳어서 D가 되었다.",
      "ㄴ. B에는 A에서 물에 씻겨 내려온 물질이 쌓여 있다.",
      "ㄷ. 생물의 활동은 A에서 가장 활발하다."
     ],
     "options": [
      "ㄱ",
      "ㄷ",
      "ㄱ, ㄴ",
      "ㄴ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
     ],
     "answer": 3,
     "fixedOrder": true,
     "explanation": "C는 D가 풍화되어 부서진 거예요. 반대 방향이 아니에요. ㄴ과 ㄷ은 옳은 설명이에요.",
     "cardRef": "s2-2-2-l4-c3",
     "star": true,
     "id": "s2-2-2-l4-mc06"
    },
    {
     "type": "mc",
     "instruction": "광물이나 암석과 그 쓰임을 바르게 짝 지은 것을 고르세요.",
     "text": "",
     "options": [
      "석회암 – 시멘트의 재료",
      "흑연 – 유리의 재료",
      "석영 – 연필심의 재료",
      "황동석 – 철을 얻는 재료",
      "자철석 – 구리를 얻는 재료"
     ],
     "answer": 0,
     "explanation": "석회암은 시멘트의 재료예요. 흑연은 연필심, 석영은 유리, 황동석은 구리, 자철석은 철을 얻는 데 써요.",
     "cardRef": "s2-2-2-l4-c4",
     "star": true,
     "id": "s2-2-2-l4-mc07"
    },
    {
     "type": "mc",
     "instruction": "광물과 암석을 아껴 쓰고 다시 써야 하는 까닭으로 옳은 것을 고르세요.",
     "text": "",
     "options": [
      "만들어지는 데 오래 걸리고 양이 정해져 있기 때문",
      "캐낸 만큼 금방 다시 만들어지기 때문",
      "땅 위로 나오면 모두 사라지기 때문",
      "한 가지 쓰임새밖에 없기 때문",
      "생활에 거의 쓰이지 않기 때문"
     ],
     "answer": 0,
     "explanation": "광물과 암석은 만들어지는 데 아주 오랜 시간이 걸려요. 쓰는 빠르기가 훨씬 빨라서 양이 정해진 자원으로 봐요.",
     "cardRef": "s2-2-2-l4-c4",
     "star": false,
     "id": "s2-2-2-l4-mc08"
    },
    {
     "type": "mc",
     "instruction": "풍화의 예로 볼 수 없는 것을 고르세요.",
     "text": "",
     "options": [
      "마그마가 땅속에서 천천히 식어 굳는다.",
      "추운 날 바위틈의 물이 얼어 바위가 갈라진다.",
      "오래된 돌탑의 표면이 빗물에 닳는다.",
      "바위의 철 성분이 공기와 닿아 붉게 변한다.",
      "바위에 뿌리내린 나무가 바위를 쪼갠다."
     ],
     "answer": 0,
     "explanation": "마그마가 식어 굳는 것은 화성암이 만들어지는 과정이에요. 풍화는 암석이 지표에서 부서지거나 변하는 현상이에요.",
     "cardRef": "s2-2-2-l4-c1",
     "star": false,
     "id": "s2-2-2-l4-mc09"
    },
    {
     "type": "ox",
     "instruction": "맞으면 O, 틀리면 X를 고르세요.",
     "text": "암석의 풍화는 바람이 불어야만 일어난다.",
     "answer": false,
     "explanation": "풍화는 물, 공기, 생물 등 여러 원인으로 일어나요. 바람이 없어도 얼음이나 나무뿌리가 바위를 부숴요.",
     "cardRef": "s2-2-2-l4-c1",
     "star": false,
     "id": "s2-2-2-l4-ox01"
    },
    {
     "type": "ox",
     "instruction": "맞으면 O, 틀리면 X를 고르세요.",
     "text": "토양의 층 가운데 심토는 가장 나중에 만들어진다.",
     "answer": true,
     "explanation": "표토에서 물에 씻겨 내려온 물질이 쌓여야 심토가 되기 때문에 가장 나중에 만들어져요.",
     "cardRef": "s2-2-2-l4-c2",
     "star": true,
     "id": "s2-2-2-l4-ox02"
    },
    {
     "type": "ox",
     "instruction": "맞으면 O, 틀리면 X를 고르세요.",
     "text": "바위틈의 물이 얼면 부피가 줄어들어 바위가 부서진다.",
     "answer": false,
     "explanation": "물은 얼면 부피가 커져요. 커진 얼음이 틈을 벌려서 바위가 부서져요.",
     "cardRef": "s2-2-2-l4-c1",
     "star": false,
     "id": "s2-2-2-l4-ox03"
    },
    {
     "type": "short",
     "instruction": "빈칸에 알맞은 말을 쓰세요.",
     "text": "생물이 썩은 물질이 많아 색이 어둡고, 식물이 자라기에 가장 좋은 토양의 맨 위층을 ___(이)라고 한다.",
     "answers": [
      "표토",
      "겉흙"
     ],
     "explanation": "토양의 맨 위층은 표토예요. 생물의 활동이 가장 활발해요.",
     "cardRef": "s2-2-2-l4-c3",
     "star": true,
     "id": "s2-2-2-l4-sa01"
    },
    {
     "type": "short",
     "instruction": "빈칸에 알맞은 말을 쓰세요.",
     "text": "모래에 많이 들어 있고 유리의 재료로 쓰이는 광물은 ___이다.",
     "answers": [
      "석영"
     ],
     "explanation": "유리는 석영이 많이 들어 있는 모래를 녹여 만들어요.",
     "cardRef": "s2-2-2-l4-c4",
     "star": false,
     "id": "s2-2-2-l4-sa02"
    },
    {
     "type": "short",
     "instruction": "빈칸에 알맞은 말을 쓰세요.",
     "text": "토양의 맨 아래에 있고 아직 풍화를 거의 받지 않은 단단한 암석을 ___(이)라고 한다.",
     "answers": [
      "기반암"
     ],
     "explanation": "기반암이 풍화되어 부서지면 모질물이 되고, 더 풍화되면 흙이 돼요.",
     "cardRef": "s2-2-2-l4-c3",
     "star": true,
     "id": "s2-2-2-l4-sa03"
    }
   ]
  },
  "s2-2-3-l1": {
   "id": "s2-2-3-l1",
   "subject": "science",
   "grade": "중2",
   "book": "과학2",
   "unit": {
    "id": "s2-2",
    "order": 2,
    "title": "지권의 변화"
   },
   "chapter": {
    "id": "s2-2-3",
    "order": 3,
    "title": "대륙 이동과 판의 경계"
   },
   "order": 1,
   "title": "대륙 이동설과 증거",
   "goals": [
    "대륙 이동설과 판게아를 설명할 수 있다.",
    "대륙 이동의 증거 네 가지를 말할 수 있다.",
    "대륙 이동설이 처음에 인정받지 못한 까닭을 안다."
   ],
   "testPlan": {
    "mc": 3,
    "ox": 1,
    "short": 1
   },
   "review": {
    "status": "reviewed",
    "note": "Claude 작성 (2026-12-24). Gemini·GPT 검토(2026-12-24) 뒤 부모님이 정한 것만 고침: OX 1."
   },
   "cards": [
    {
     "id": "s2-2-3-l1-c1",
     "title": "대륙 이동설",
     "star": 2,
     "blocks": [
      {
       "type": "key",
       "star": true,
       "text": "**대륙 이동설**: 하나로 모여 있던 대륙이 ==갈라지고 이동하여 지금과 같은 모습이 되었다==는 주장이에요. 독일의 과학자 **베게너**가 내놓았어요."
      },
      {
       "type": "figure",
       "src": "science/img/s2-2-3-pangaea.svg",
       "alt": "왼쪽은 약 3억 년 전의 지구로, 북아메리카·유럽과 아시아·남아메리카·아프리카·인도·남극·오스트레일리아가 하나로 모여 판게아를 이룬다. 오른쪽은 지금의 세계 지도로, 대륙들이 갈라져 흩어져 있다",
       "caption": "판게아와 지금의 대륙"
      },
      {
       "type": "key",
       "star": true,
       "text": "**판게아**: 아주 오래전(약 3억 년 전) ==대륙들이 하나로 모여 있던 거대한 대륙=="
      },
      {
       "type": "tip",
       "kind": "암기",
       "title": "판게아 = 모든 땅",
       "text": "그리스 말로 **판**은 '모든', **게아**는 '땅'이라는 뜻이에요. 모든 땅이 모여 있어서 **판게아**예요."
      },
      {
       "type": "mistake",
       "wrong": "대륙은 처음부터 지금 자리에 있었다.",
       "right": "대륙은 아주 오랜 시간 동안 이동해 지금 자리에 왔다.",
       "why": "판게아는 약 2억 년 전부터 갈라지기 시작했어요. 사람이 나타나기 훨씬 전이에요."
      },
      {
       "type": "more",
       "title": "더 알아보기",
       "text": "인도는 판게아 때 남극과 아프리카 가까이에 있었어요. 북쪽으로 이동해 아시아와 부딪쳤고, 그때 히말라야산맥이 만들어졌어요."
      }
     ]
    },
    {
     "id": "s2-2-3-l1-c2",
     "title": "대륙 이동의 증거 네 가지",
     "star": 3,
     "blocks": [
      {
       "type": "figure",
       "src": "science/img/s2-2-3-evidence.svg",
       "alt": "대륙 이동의 증거 네 가지. ① 해안선 모양: 남아메리카의 동쪽과 아프리카의 서쪽 해안선이 퍼즐처럼 맞는다. ② 화석: 모여 있던 남아메리카·아프리카·인도·남극·오스트레일리아에 같은 식물 화석이 나온 곳이 띠처럼 이어진다. ③ 산맥: 북아메리카와 유럽의 산맥이 하나로 이어진다. ④ 빙하의 흔적: 대륙을 모으면 빙하의 흔적이 한곳을 중심으로 모이고, 빙하가 바깥쪽으로 움직인 방향이 나타난다",
       "caption": "대륙 이동의 증거"
      },
      {
       "type": "table",
       "head": [
        "증거",
        "내용"
       ],
       "rows": [
        [
         "해안선 모양",
         "남아메리카 동쪽과 아프리카 서쪽 해안선이 잘 들어맞아요"
        ],
        [
         "화석",
         "멀리 떨어진 대륙에서 같은 생물의 화석이 발견돼요. 얼음으로 덮인 남극에서도 식물 화석이 나와요"
        ],
        [
         "산맥 (지질 구조)",
         "북아메리카와 유럽의 산맥이 하나로 이어져요"
        ],
        [
         "빙하의 흔적",
         "인도처럼 지금 더운 곳에도 흔적이 있고, 대륙을 모으면 한곳을 중심으로 이어져요"
        ]
       ]
      },
      {
       "type": "key",
       "star": true,
       "text": "네 가지 증거는 모두 ==떨어져 있는 대륙이 예전에는 붙어 있었다==는 것을 보여 줘요."
      },
      {
       "type": "tip",
       "kind": "암기",
       "title": "해·화·산·빙",
       "text": "**해**안선, **화**석, **산**맥, **빙**하. 네 글자로 외워요."
      },
      {
       "type": "mistake",
       "wrong": "메소사우루스는 넓은 대서양을 헤엄쳐 건너갔다.",
       "right": "두 대륙이 붙어 있을 때 함께 살았다.",
       "why": "메소사우루스는 호수나 강에 살던 작은 파충류라서 넓은 바다를 건너기 어려워요."
      },
      {
       "type": "exam",
       "text": "그림이나 자료를 주고 **대륙 이동의 증거로 알맞은 것**을 고르는 문제가 단골이에요."
      }
     ]
    },
    {
     "id": "s2-2-3-l1-c3",
     "title": "대륙 이동설이 인정받기까지",
     "star": 2,
     "blocks": [
      {
       "type": "key",
       "star": true,
       "text": "처음에는 많은 과학자가 받아들이지 않았어요. ==대륙을 움직이는 힘을 설명하지 못했기 때문==이에요."
      },
      {
       "type": "key",
       "star": false,
       "text": "그 뒤 바다 밑을 조사하면서 새로운 증거가 쌓였고, 지금은 대륙이 **판**과 함께 움직인다고 설명해요. (다음 레슨에서 배워요)"
      },
      {
       "type": "key",
       "star": false,
       "text": "오늘날에는 **인공위성**으로 거리를 재어, 대륙이 지금도 1년에 몇 cm씩 움직이는 것을 확인해요."
      },
      {
       "type": "tip",
       "kind": "이해",
       "title": "증거는 있었지만 '어떻게'가 없었어요",
       "text": "대륙이 움직였다는 **증거**는 많았지만, 그 큰 대륙을 **무엇이 움직였는지** 답하지 못했어요."
      },
      {
       "type": "mistake",
       "wrong": "증거가 하나도 없어서 인정받지 못했다.",
       "right": "증거는 있었지만 대륙을 움직이는 힘을 설명하지 못했다.",
       "why": "해안선, 화석, 산맥, 빙하의 증거는 그때도 알려져 있었어요."
      }
     ]
    }
   ],
   "questions": [
    {
     "type": "mc",
     "instruction": "그림은 서로 다른 시기의 대륙 분포를 나타낸 거예요. 오래된 것부터 차례대로 나열한 것을 고르세요.",
     "text": "",
     "figure": {
      "src": "science/img/s2-2-3-q-drift.svg",
      "alt": "서로 다른 시기의 대륙 분포를 나타낸 지구 세 개. (가)는 남아메리카와 아프리카가 멀리 떨어져 있고 인도가 아시아에 붙어 있다. (나)는 모든 대륙이 하나로 모여 있다. (다)는 대륙들이 조금씩 갈라져 있고 인도가 바다 가운데에 있다"
     },
     "options": [
      "(나) → (다) → (가)",
      "(나) → (가) → (다)",
      "(가) → (다) → (나)",
      "(가) → (나) → (다)",
      "(다) → (나) → (가)"
     ],
     "answer": 0,
     "explanation": "하나로 모여 있던 대륙(나)이 갈라지기 시작해(다) 지금처럼 멀리 흩어졌어요(가).",
     "cardRef": "s2-2-3-l1-c1",
     "star": true,
     "id": "s2-2-3-l1-mc01"
    },
    {
     "type": "mc",
     "instruction": "대륙 이동설의 내용으로 옳은 것을 고르세요.",
     "text": "",
     "options": [
      "하나로 모여 있던 대륙이 갈라지고 이동해 지금처럼 되었다.",
      "대륙은 처음부터 지금 자리에 있었다.",
      "흩어져 있던 대륙이 점점 모여 지금처럼 되었다.",
      "바닷물의 높이가 낮아져 대륙이 새로 드러났다.",
      "대륙은 자리를 바꾸지 않고 크기만 커졌다."
     ],
     "answer": 0,
     "explanation": "대륙 이동설은 하나로 모여 있던 판게아가 갈라지고 이동해 지금의 대륙 분포가 되었다는 주장이에요.",
     "cardRef": "s2-2-3-l1-c1",
     "star": true,
     "id": "s2-2-3-l1-mc02"
    },
    {
     "type": "mc",
     "instruction": "그림은 메소사우루스 화석이 발견된 곳을 나타낸 거예요. <보기>에서 옳은 것만 있는 대로 고른 것을 고르세요. (메소사우루스는 호수나 강에 살던 파충류예요.)",
     "text": "",
     "figure": {
      "src": "science/img/s2-2-3-q-fossil.svg",
      "alt": "남아메리카와 아프리카가 대서양을 사이에 두고 떨어져 있는 지금의 지도. 남아메리카 남동쪽 바닷가와 아프리카 남서쪽 바닷가에 메소사우루스 화석이 발견된 곳이 초록색으로 표시되어 있다"
     },
     "statements": [
      "ㄱ. 두 대륙은 예전에 붙어 있었다고 볼 수 있다.",
      "ㄴ. 메소사우루스가 대서양을 헤엄쳐 건너갔다는 증거이다.",
      "ㄷ. 대륙 이동설을 뒷받침하는 자료이다."
     ],
     "options": [
      "ㄱ",
      "ㄴ",
      "ㄱ, ㄷ",
      "ㄴ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
     ],
     "answer": 2,
     "fixedOrder": true,
     "explanation": "ㄱ·ㄷ은 맞아요. 멀리 떨어진 두 대륙에서 같은 화석이 나오는 것은 두 대륙이 붙어 있었다는 증거예요. ㄴ: 호수나 강에 살던 작은 파충류가 넓은 대서양을 건너기는 어려워요.",
     "cardRef": "s2-2-3-l1-c2",
     "star": true,
     "id": "s2-2-3-l1-mc03"
    },
    {
     "type": "mc",
     "instruction": "대륙이 이동했다는 증거로 알맞은 것을 고르세요.",
     "text": "",
     "options": [
      "북아메리카와 유럽의 산맥이 하나로 이어진다.",
      "대륙마다 사는 사람의 수가 다르다.",
      "바닷물의 높이가 하루에도 여러 번 바뀐다.",
      "대륙마다 강과 호수가 있다.",
      "높은 산으로 올라갈수록 기온이 낮아진다."
     ],
     "answer": 0,
     "explanation": "지금은 떨어져 있는 두 대륙의 산맥이 하나로 이어지는 것은 두 대륙이 붙어 있었다는 증거예요. 나머지는 대륙의 이동과 관계가 없어요.",
     "cardRef": "s2-2-3-l1-c2",
     "star": true,
     "id": "s2-2-3-l1-mc04"
    },
    {
     "type": "mc",
     "instruction": "해안선 모양이 퍼즐 조각처럼 잘 들어맞는 곳끼리 짝 지은 것을 고르세요.",
     "text": "",
     "options": [
      "남아메리카 동쪽 – 아프리카 서쪽",
      "남아메리카 서쪽 – 아프리카 동쪽",
      "북아메리카 서쪽 – 아시아 남쪽",
      "오스트레일리아 동쪽 – 남아메리카 서쪽",
      "아프리카 동쪽 – 북아메리카 서쪽"
     ],
     "answer": 0,
     "explanation": "대서양을 사이에 둔 남아메리카의 동쪽 해안선과 아프리카의 서쪽 해안선이 잘 들어맞아요.",
     "cardRef": "s2-2-3-l1-c2",
     "star": true,
     "id": "s2-2-3-l1-mc05"
    },
    {
     "type": "mc",
     "instruction": "대륙 이동설이 처음 나왔을 때 많은 과학자가 받아들이지 않은 까닭으로 옳은 것을 고르세요.",
     "text": "",
     "options": [
      "대륙을 움직이는 힘을 설명하지 못했기 때문",
      "해안선 모양이 맞는 대륙이 없었기 때문",
      "화석이 한 번도 발견되지 않았기 때문",
      "대륙이 하나뿐이라고 생각했기 때문",
      "인공위성으로 잰 결과와 달랐기 때문"
     ],
     "answer": 0,
     "explanation": "증거는 여러 가지 있었지만, 거대한 대륙을 무엇이 움직이는지 설명하지 못했어요. 그때는 인공위성도 없었어요.",
     "cardRef": "s2-2-3-l1-c3",
     "star": true,
     "id": "s2-2-3-l1-mc06"
    },
    {
     "type": "mc",
     "instruction": "지금 더운 지역에 있는 인도에서 옛날 빙하의 흔적이 발견되는 까닭으로 가장 알맞은 것을 고르세요.",
     "text": "",
     "options": [
      "인도가 예전에는 남극 가까이의 추운 곳에 있다가 이동했기 때문",
      "인도에는 지금도 어디에나 빙하가 있기 때문",
      "빙하가 바다를 건너 인도까지 떠내려왔기 때문",
      "인도가 처음부터 지금 자리에 있었기 때문",
      "빙하는 더운 곳에서 더 잘 만들어지기 때문"
     ],
     "answer": 0,
     "explanation": "인도는 판게아 때 남극 가까이에 모여 있었고, 그때 빙하로 덮였어요. 그 뒤 북쪽으로 이동해 지금은 더운 곳에 있어요.",
     "cardRef": "s2-2-3-l1-c2",
     "star": false,
     "id": "s2-2-3-l1-mc07"
    },
    {
     "type": "mc",
     "instruction": "대륙 이동설로 볼 때, 남아메리카와 아프리카 사이에서 일어난 일로 옳은 것을 고르세요.",
     "text": "",
     "options": [
      "두 대륙이 멀어지면서 대서양이 넓어졌다.",
      "두 대륙이 가까워지면서 대서양이 좁아졌다.",
      "두 대륙 사이의 거리가 변하지 않았다.",
      "두 대륙이 부딪쳐 높은 산맥이 생겼다.",
      "두 대륙이 바다 밑으로 가라앉았다."
     ],
     "answer": 0,
     "explanation": "붙어 있던 두 대륙이 갈라져 멀어지면서 그 사이에 대서양이 생기고 점점 넓어졌어요.",
     "cardRef": "s2-2-3-l1-c1",
     "star": false,
     "id": "s2-2-3-l1-mc08"
    },
    {
     "type": "mc",
     "instruction": "오늘날 대륙이 얼마나 움직이는지 알아보는 방법으로 가장 알맞은 것을 고르세요.",
     "text": "",
     "options": [
      "인공위성으로 대륙 사이의 거리 변화를 잰다.",
      "대륙의 넓이를 지도에서 비교한다.",
      "해마다 가장 더운 날의 기온을 잰다.",
      "바닷물의 짠 정도를 비교한다.",
      "산의 높이를 눈으로 비교한다."
     ],
     "answer": 0,
     "explanation": "대륙은 1년에 몇 cm씩만 움직이기 때문에, 인공위성으로 거리를 아주 정확하게 재어 알아내요.",
     "cardRef": "s2-2-3-l1-c3",
     "star": false,
     "id": "s2-2-3-l1-mc09"
    },
    {
     "type": "ox",
     "instruction": "맞으면 O, 틀리면 X를 고르세요.",
     "text": "대륙 이동설이 처음 나온 때에는 인공위성으로 대륙의 움직임을 확인할 수 있었다.",
     "answer": false,
     "explanation": "그때는 인공위성이 없었어요. 인공위성으로 거리를 재어 대륙의 움직임을 확인하는 것은 오늘날의 방법이에요.",
     "cardRef": "s2-2-3-l1-c3",
     "star": false,
     "id": "s2-2-3-l1-ox01"
    },
    {
     "type": "ox",
     "instruction": "맞으면 O, 틀리면 X를 고르세요.",
     "text": "지금 얼음으로 덮인 남극 대륙에서도 옛날 식물의 화석이 발견된다.",
     "answer": true,
     "explanation": "남극도 예전에는 다른 대륙과 붙어 있었고 식물이 자랐어요. 남아메리카, 아프리카, 인도에서 나온 것과 같은 식물의 화석이 발견돼요.",
     "cardRef": "s2-2-3-l1-c2",
     "star": false,
     "id": "s2-2-3-l1-ox02"
    },
    {
     "type": "ox",
     "instruction": "맞으면 O, 틀리면 X를 고르세요.",
     "text": "대륙 이동의 증거는 해안선 모양 한 가지뿐이다.",
     "answer": false,
     "explanation": "해안선 모양뿐 아니라 화석, 산맥, 빙하의 흔적도 대륙 이동의 증거예요.",
     "cardRef": "s2-2-3-l1-c2",
     "star": true,
     "id": "s2-2-3-l1-ox03"
    },
    {
     "type": "short",
     "instruction": "빈칸에 알맞은 말을 쓰세요.",
     "text": "대륙 이동설을 내놓은 독일의 과학자는 ___이다.",
     "answers": [
      "베게너",
      "알프레트 베게너",
      "알프레드 베게너"
     ],
     "explanation": "베게너는 여러 증거를 모아 대륙이 이동했다고 주장했어요.",
     "cardRef": "s2-2-3-l1-c1",
     "star": false,
     "id": "s2-2-3-l1-sa01"
    },
    {
     "type": "short",
     "instruction": "빈칸에 알맞은 말을 쓰세요.",
     "text": "약 3억 년 전, 대륙들이 하나로 모여 있던 거대한 대륙을 ___(이)라고 한다.",
     "answers": [
      "판게아",
      "팡게아"
     ],
     "explanation": "모든 대륙이 모여 있던 거대한 대륙을 판게아라고 해요.",
     "cardRef": "s2-2-3-l1-c1",
     "star": true,
     "id": "s2-2-3-l1-sa02"
    },
    {
     "type": "short",
     "instruction": "빈칸에 알맞은 말을 쓰세요.",
     "text": "떨어져 있는 대륙들을 하나로 모으면 ___의 흔적이 한곳을 중심으로 이어지고, 얼음이 움직인 방향도 잘 들어맞는다.",
     "answers": [
      "빙하"
     ],
     "explanation": "지금은 흩어져 있는 빙하의 흔적이 대륙을 모으면 한곳을 중심으로 이어져요. 대륙 이동의 증거예요.",
     "cardRef": "s2-2-3-l1-c2",
     "star": true,
     "id": "s2-2-3-l1-sa03"
    }
   ]
  },
  "s2-2-3-l2": {
   "id": "s2-2-3-l2",
   "subject": "science",
   "grade": "중2",
   "book": "과학2",
   "unit": {
    "id": "s2-2",
    "order": 2,
    "title": "지권의 변화"
   },
   "chapter": {
    "id": "s2-2-3",
    "order": 3,
    "title": "대륙 이동과 판의 경계"
   },
   "order": 2,
   "title": "판과 판의 경계",
   "goals": [
    "판이 무엇인지 알고, 대륙판과 해양판을 구별할 수 있다.",
    "지구의 겉 부분이 움직이는 여러 판으로 이루어져 있음을 안다.",
    "판의 경계 세 가지와 그곳에서 일어나는 일을 설명할 수 있다."
   ],
   "testPlan": {
    "mc": 3,
    "ox": 1,
    "short": 1
   },
   "review": {
    "status": "reviewed",
    "note": "Claude 작성 (2026-12-24). Gemini·GPT 검토(2026-12-24) 뒤 부모님이 정한 것만 고침: 5지선다 8."
   },
   "cards": [
    {
     "id": "s2-2-3-l2-c1",
     "title": "판이란?",
     "star": 3,
     "blocks": [
      {
       "type": "key",
       "star": true,
       "text": "**판**: ==지각과 맨틀의 윗부분을 포함한 단단한 암석층==이에요. 두께는 약 100 km예요."
      },
      {
       "type": "figure",
       "src": "science/img/s2-2-3-plate.svg",
       "alt": "땅속 단면. 위쪽에 두꺼운 대륙 지각과 얇은 해양 지각이 있고 해양 지각 위에는 바다가 있다. 지각 아래에 단단한 맨틀의 윗부분이 있으며, 지각과 맨틀의 윗부분을 합친 두께 약 100 km를 판이라고 표시했다. 그 아래의 맨틀은 아주 천천히 움직인다",
       "caption": "판의 구조"
      },
      {
       "type": "table",
       "head": [
        "구분",
        "대륙판",
        "해양판"
       ],
       "rows": [
        [
         "포함하는 지각",
         "대륙 지각",
         "해양 지각"
        ],
        [
         "두께",
         "두꺼워요",
         "얇아요"
        ]
       ]
      },
      {
       "type": "tip",
       "kind": "이해",
       "title": "판은 지각보다 두꺼워요",
       "text": "지각만 떼어 낸 것이 아니라, **지각 + 단단한 맨틀 윗부분**이 한 덩어리로 움직이는 것이 판이에요. 그래서 대륙 지각(약 35 km)보다 훨씬 두꺼워요."
      },
      {
       "type": "mistake",
       "wrong": "판은 지각과 같은 말이다.",
       "right": "판은 지각과 맨틀의 윗부분을 합한 것이다.",
       "why": "맨틀의 윗부분도 단단해서 지각과 함께 움직여요."
      }
     ]
    },
    {
     "id": "s2-2-3-l2-c2",
     "title": "움직이는 판",
     "star": 2,
     "blocks": [
      {
       "type": "figure",
       "src": "science/img/s2-2-3-plates-map.svg",
       "alt": "태평양이 가운데 있는 세계 지도에 판의 경계를 빨간 선으로 그렸다. 유라시아판, 아프리카판, 인도-오스트레일리아판, 태평양판, 북아메리카판, 남아메리카판, 남극판과 작은 필리핀판, 나스카판이 표시되어 있다",
       "caption": "전 세계의 판"
      },
      {
       "type": "key",
       "star": true,
       "text": "지구의 겉 부분은 ==크고 작은 여러 개의 판==으로 이루어져 있고, 판마다 움직이는 방향과 빠르기가 달라요."
      },
      {
       "type": "key",
       "star": false,
       "text": "판은 1년에 몇 cm 정도로 아주 천천히 움직여요. 판 아래에 있는 **맨틀이 천천히 움직이면서** 판도 움직여요."
      },
      {
       "type": "tip",
       "kind": "이해",
       "title": "손톱이 자라는 빠르기",
       "text": "판이 움직이는 빠르기는 **손톱이 자라는 빠르기**와 비슷해요. 느리지만 수억 년이 지나면 바다가 생기고 산맥이 솟아요."
      },
      {
       "type": "mistake",
       "wrong": "대륙만 움직이고 바다 밑은 움직이지 않는다.",
       "right": "대륙과 바다 밑이 모두 판의 일부라서 판과 함께 움직인다.",
       "why": "태평양판처럼 거의 바다로 덮인 판도 있어요."
      }
     ]
    },
    {
     "id": "s2-2-3-l2-c3",
     "title": "판의 경계 세 가지",
     "star": 3,
     "blocks": [
      {
       "type": "figure",
       "src": "science/img/s2-2-3-boundaries.svg",
       "alt": "판의 경계 세 가지. 멀어지는 경계는 두 판이 양쪽으로 벌어지고 그 사이로 마그마가 올라온다. 모이는 경계는 두 판이 서로 다가가 한 판이 다른 판 아래로 파고든다. 어긋나는 경계는 두 판이 서로 반대 방향으로 스쳐 지나간다",
       "caption": "판의 경계 세 가지"
      },
      {
       "type": "table",
       "head": [
        "경계",
        "판의 움직임",
        "일어나는 일",
        "예"
       ],
       "rows": [
        [
         "멀어지는 경계",
         "서로 멀어져요",
         "마그마가 올라와 새로운 지각이 생겨요. 지진, 화산 활동",
         "대서양 가운데"
        ],
        [
         "모이는 경계",
         "서로 부딪치거나 파고들어요",
         "높은 산맥이 생기기도 해요. 지진, 화산 활동",
         "히말라야산맥, 일본"
        ],
        [
         "어긋나는 경계",
         "서로 스쳐 지나가요",
         "지진은 자주, 화산 활동은 거의 없어요",
         "미국 서부"
        ]
       ]
      },
      {
       "type": "key",
       "star": true,
       "text": "==지진과 화산 활동은 주로 판의 경계에서== 일어나요. 판이 움직이면서 서로 영향을 주기 때문이에요."
      },
      {
       "type": "tip",
       "kind": "구분",
       "title": "두 손으로 해 봐요",
       "text": "두 손을 **벌리면** 멀어지는 경계, **맞부딪치면** 모이는 경계, **비비면** 어긋나는 경계예요."
      },
      {
       "type": "mistake",
       "wrong": "모든 판의 경계에서 화산 활동이 활발하다.",
       "right": "어긋나는 경계에서는 화산 활동이 거의 일어나지 않는다.",
       "why": "판이 스쳐 지나가기만 해서 마그마가 잘 만들어지지 않아요. 대륙끼리 부딪치는 히말라야에도 화산이 거의 없어요."
      },
      {
       "type": "more",
       "title": "더 알아보기",
       "text": "멀어지는 경계를 발산형 경계, 모이는 경계를 수렴형 경계, 어긋나는 경계를 보존형 경계라고도 해요. 고등학교에서 더 자세히 배워요."
      },
      {
       "type": "exam",
       "text": "화살표 그림을 주고 **어떤 경계인지**, 그곳에서 **무슨 일이 일어나는지** 묻는 문제가 단골이에요."
      }
     ]
    }
   ],
   "questions": [
    {
     "type": "mc",
     "instruction": "그림은 지구의 겉 부분을 나타낸 거예요. A는 지각, B는 단단한 맨틀의 윗부분, C는 그 아래의 맨틀이에요. 판에 해당하는 것을 모두 고른 것을 고르세요.",
     "text": "",
     "figure": {
      "src": "science/img/s2-2-3-q-plate.svg",
      "alt": "땅속 단면. 위에서부터 A, B, C 세 부분으로 나뉜다. A는 맨 위의 층으로 오른쪽은 얇고 바다로 덮여 있다. B는 A 바로 아래의 단단한 부분이고, 점선 아래의 넓은 부분이 C이다"
     },
     "options": [
      "A",
      "B",
      "A, B",
      "B, C",
      "A, B, C"
     ],
     "answer": 2,
     "fixedOrder": true,
     "explanation": "판은 지각(A)과 단단한 맨틀의 윗부분(B)을 합한 암석층이에요. 그 아래의 맨틀(C)은 판에 들어가지 않아요.",
     "cardRef": "s2-2-3-l2-c1",
     "star": true,
     "id": "s2-2-3-l2-mc01"
    },
    {
     "type": "mc",
     "instruction": "판에 대한 설명으로 옳은 것을 고르세요.",
     "text": "",
     "options": [
      "판마다 움직이는 방향과 빠르기가 다르다.",
      "전 세계의 판은 모두 같은 방향으로 움직인다.",
      "지구의 겉 부분은 하나의 판으로 되어 있다.",
      "판은 한곳에 멈추어 움직이지 않는다.",
      "판은 모두 크기가 같다."
     ],
     "answer": 0,
     "explanation": "지구의 겉 부분은 크고 작은 여러 개의 판으로 되어 있고, 판마다 움직이는 방향과 빠르기가 달라요.",
     "cardRef": "s2-2-3-l2-c2",
     "star": true,
     "id": "s2-2-3-l2-mc02"
    },
    {
     "type": "mc",
     "instruction": "그림은 판의 경계 세 가지를 나타낸 거예요. (가)~(다)를 바르게 짝 지은 것을 고르세요.",
     "text": "",
     "figure": {
      "src": "science/img/s2-2-3-q-boundaries.svg",
      "alt": "두 판의 움직임을 화살표로 나타낸 그림 세 개. (가)는 두 판이 서로 다가가고 한 판이 다른 판 아래로 들어간다. (나)는 두 판이 나란히 붙어 서로 반대 방향으로 움직인다. (다)는 두 판이 양쪽으로 벌어지고 그 사이로 붉은 물질이 올라온다"
     },
     "options": [
      "(가) 모이는 경계, (나) 어긋나는 경계, (다) 멀어지는 경계",
      "(가) 모이는 경계, (나) 멀어지는 경계, (다) 어긋나는 경계",
      "(가) 멀어지는 경계, (나) 어긋나는 경계, (다) 모이는 경계",
      "(가) 어긋나는 경계, (나) 모이는 경계, (다) 멀어지는 경계",
      "(가) 멀어지는 경계, (나) 모이는 경계, (다) 어긋나는 경계"
     ],
     "answer": 0,
     "explanation": "(가)는 두 판이 서로 다가가는 모이는 경계, (나)는 반대 방향으로 스쳐 가는 어긋나는 경계, (다)는 양쪽으로 벌어지는 멀어지는 경계예요.",
     "cardRef": "s2-2-3-l2-c3",
     "star": true,
     "id": "s2-2-3-l2-mc03"
    },
    {
     "type": "mc",
     "instruction": "판에 대한 설명으로 <보기>에서 옳은 것만 있는 대로 고른 것을 고르세요.",
     "text": "",
     "statements": [
      "ㄱ. 해양판은 대륙판보다 두껍다.",
      "ㄴ. 판은 1년에 몇 cm 정도로 천천히 움직인다.",
      "ㄷ. 판이 움직이면 그 위에 있는 대륙도 함께 움직인다."
     ],
     "options": [
      "ㄱ",
      "ㄴ",
      "ㄱ, ㄷ",
      "ㄴ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
     ],
     "answer": 3,
     "fixedOrder": true,
     "explanation": "ㄴ·ㄷ은 맞아요. ㄱ: 두꺼운 대륙 지각을 포함한 대륙판이 해양판보다 두꺼워요.",
     "cardRef": "s2-2-3-l2-c2",
     "star": true,
     "id": "s2-2-3-l2-mc04"
    },
    {
     "type": "mc",
     "instruction": "판의 두께로 가장 알맞은 것을 고르세요.",
     "text": "",
     "options": [
      "약 5 km",
      "약 35 km",
      "약 100 km",
      "약 2900 km",
      "약 6400 km"
     ],
     "answer": 2,
     "fixedOrder": true,
     "explanation": "판의 두께는 약 100 km예요. 약 5 km는 해양 지각, 약 35 km는 대륙 지각의 두께이고, 약 2900 km는 맨틀과 외핵의 경계, 약 6400 km는 지구 중심까지의 깊이예요.",
     "cardRef": "s2-2-3-l2-c1",
     "star": false,
     "id": "s2-2-3-l2-mc05"
    },
    {
     "type": "mc",
     "instruction": "판과 판이 서로 멀어지는 경계에서 일어나는 일로 옳은 것을 고르세요.",
     "text": "",
     "options": [
      "마그마가 올라와 새로운 지각이 만들어진다.",
      "한 판이 다른 판 아래로 파고든다.",
      "두 대륙이 부딪쳐 높은 산맥이 생긴다.",
      "두 판이 붙어 하나의 판이 된다.",
      "지진과 화산 활동이 전혀 일어나지 않는다."
     ],
     "answer": 0,
     "explanation": "판이 벌어진 틈으로 마그마가 올라와 식으면서 새로운 지각이 만들어져요. 지진과 화산 활동도 일어나요.",
     "cardRef": "s2-2-3-l2-c3",
     "star": true,
     "id": "s2-2-3-l2-mc06"
    },
    {
     "type": "mc",
     "instruction": "히말라야산맥이 만들어진 까닭으로 옳은 것을 고르세요.",
     "text": "",
     "options": [
      "대륙이 있는 두 판이 부딪쳐 땅이 솟아올랐기 때문",
      "두 판이 서로 멀어져 틈이 벌어졌기 때문",
      "두 판이 서로 스쳐 지나갔기 때문",
      "강물이 모래를 높이 쌓았기 때문",
      "바람이 주변의 땅을 모두 깎았기 때문"
     ],
     "answer": 0,
     "explanation": "인도가 있는 판과 유라시아판이 부딪치면서 땅이 밀려 올라가 높은 산맥이 되었어요. 모이는 경계예요.",
     "cardRef": "s2-2-3-l2-c3",
     "star": false,
     "id": "s2-2-3-l2-mc07"
    },
    {
     "type": "mc",
     "instruction": "미국 서부의 산안드레아스 단층에서는 두 판이 서로 스쳐 지나가요. 이런 판의 경계에 대한 설명으로 옳은 것을 고르세요.",
     "text": "",
     "options": [
      "지진은 자주 일어나지만 화산 활동은 거의 없다.",
      "화산 활동은 활발하지만 지진은 전혀 없다.",
      "마그마가 올라와 새로운 지각이 만들어진다.",
      "두 판이 부딪쳐 높은 산맥이 만들어진다.",
      "한 판이 다른 판 아래로 파고든다."
     ],
     "answer": 0,
     "explanation": "두 판이 스쳐 지나가는 어긋나는 경계예요. 지진은 자주 일어나지만 마그마가 잘 만들어지지 않아 화산 활동은 거의 없어요.",
     "cardRef": "s2-2-3-l2-c3",
     "star": true,
     "id": "s2-2-3-l2-mc08"
    },
    {
     "type": "mc",
     "instruction": "판이 움직이는 까닭으로 옳은 것을 고르세요.",
     "text": "",
     "options": [
      "판 아래에 있는 맨틀이 천천히 움직이기 때문",
      "바닷물이 판을 밀기 때문",
      "바람이 대륙을 밀기 때문",
      "달이 대륙을 끌어당기기 때문",
      "강물이 판을 깎아 가볍게 만들기 때문"
     ],
     "answer": 0,
     "explanation": "판 아래의 맨틀이 아주 천천히 움직이면서 그 위의 판도 함께 움직여요.",
     "cardRef": "s2-2-3-l2-c2",
     "star": false,
     "id": "s2-2-3-l2-mc09"
    },
    {
     "type": "ox",
     "instruction": "맞으면 O, 틀리면 X를 고르세요.",
     "text": "대서양 가운데에서는 두 판이 서로 부딪치고 있다.",
     "answer": false,
     "explanation": "대서양 가운데는 두 판이 서로 멀어지는 경계예요. 그래서 대서양은 지금도 조금씩 넓어지고 있어요.",
     "cardRef": "s2-2-3-l2-c3",
     "star": true,
     "id": "s2-2-3-l2-ox01"
    },
    {
     "type": "ox",
     "instruction": "맞으면 O, 틀리면 X를 고르세요.",
     "text": "지진과 화산 활동은 주로 판의 경계에서 일어난다.",
     "answer": true,
     "explanation": "판이 움직이면서 경계에서 서로 부딪치거나 멀어지거나 스쳐 지나가기 때문이에요.",
     "cardRef": "s2-2-3-l2-c3",
     "star": true,
     "id": "s2-2-3-l2-ox02"
    },
    {
     "type": "ox",
     "instruction": "맞으면 O, 틀리면 X를 고르세요.",
     "text": "태평양판은 거의 모두 바다로 덮여 있다.",
     "answer": true,
     "explanation": "판은 대륙에만 있는 것이 아니에요. 바다 밑도 판으로 되어 있고, 태평양판은 거의 모두 바다로 덮여 있어요.",
     "cardRef": "s2-2-3-l2-c2",
     "star": false,
     "id": "s2-2-3-l2-ox03"
    },
    {
     "type": "short",
     "instruction": "빈칸에 알맞은 말을 쓰세요.",
     "text": "대륙 지각을 포함한 판을 대륙판, 해양 지각을 포함한 판을 ___(이)라고 한다.",
     "answers": [
      "해양판"
     ],
     "explanation": "해양 지각을 포함한 판은 해양판이고, 대륙판보다 얇아요.",
     "cardRef": "s2-2-3-l2-c1",
     "star": false,
     "id": "s2-2-3-l2-sa01"
    },
    {
     "type": "short",
     "instruction": "빈칸에 알맞은 말을 쓰세요.",
     "text": "두 판이 서로 스쳐 지나가는 경계를 ___ 경계라고 한다.",
     "answers": [
      "어긋나는",
      "보존형"
     ],
     "explanation": "두 판이 반대 방향으로 스쳐 지나가는 곳은 어긋나는 경계예요. 보존형 경계라고도 해요.",
     "cardRef": "s2-2-3-l2-c3",
     "star": true,
     "id": "s2-2-3-l2-sa02"
    },
    {
     "type": "short",
     "instruction": "빈칸에 알맞은 말을 쓰세요.",
     "text": "두 판이 서로 다가와 부딪치거나, 한 판이 다른 판 아래로 파고드는 경계를 ___ 경계라고 한다.",
     "answers": [
      "모이는",
      "수렴형"
     ],
     "explanation": "두 판이 서로 다가오는 곳은 모이는 경계예요. 수렴형 경계라고도 해요.",
     "cardRef": "s2-2-3-l2-c3",
     "star": true,
     "id": "s2-2-3-l2-sa03"
    }
   ]
  },
  "s2-2-3-l3": {
   "id": "s2-2-3-l3",
   "subject": "science",
   "grade": "중2",
   "book": "과학2",
   "unit": {
    "id": "s2-2",
    "order": 2,
    "title": "지권의 변화"
   },
   "chapter": {
    "id": "s2-2-3",
    "order": 3,
    "title": "대륙 이동과 판의 경계"
   },
   "order": 3,
   "title": "화산대와 지진대",
   "goals": [
    "화산대와 지진대가 판의 경계와 거의 일치함을 안다.",
    "우리나라와 일본의 지진이 다른 까닭을 판의 경계로 설명할 수 있다.",
    "규모와 진도의 차이를 설명할 수 있다."
   ],
   "testPlan": {
    "mc": 3,
    "ox": 1,
    "short": 1
   },
   "review": {
    "status": "reviewed",
    "note": "Claude 작성 (2026-12-24). Gemini·GPT 검토(2026-12-24)에서 고친 것 없음."
   },
   "cards": [
    {
     "id": "s2-2-3-l3-c1",
     "title": "화산대와 지진대",
     "star": 3,
     "blocks": [
      {
       "type": "key",
       "star": false,
       "text": "**화산대**는 화산 활동이, **지진대**는 지진이 자주 일어나는 곳이 띠 모양으로 이어진 지역이에요."
      },
      {
       "type": "figure",
       "src": "science/img/s2-2-3-belts.svg",
       "alt": "태평양이 가운데 있는 세계 지도에 지진이 자주 일어나는 곳을 파란 점, 화산을 빨간 세모로 표시했다. 태평양 가장자리(환태평양 지역), 지중해에서 히말라야를 지나 인도네시아로 이어지는 알프스-히말라야 지역, 대서양 가운데를 따라 띠 모양으로 이어진다",
       "caption": "화산과 지진이 자주 일어나는 곳"
      },
      {
       "type": "key",
       "star": true,
       "text": "==화산대와 지진대는 판의 경계와 거의 일치해요=="
      },
      {
       "type": "table",
       "head": [
        "지역",
        "특징"
       ],
       "rows": [
        [
         "환태평양 지역",
         "태평양 가장자리. 화산과 지진이 가장 많아서 '불의 고리'라고 해요"
        ],
        [
         "알프스-히말라야 지역",
         "지중해에서 히말라야를 지나 인도네시아까지. 히말라야 부근은 지진은 많지만 화산은 거의 없어요"
        ],
        [
         "대서양 가운데",
         "판이 멀어지는 경계. 바다 밑에서 화산 활동과 지진이 일어나요"
        ]
       ]
      },
      {
       "type": "tip",
       "kind": "이해",
       "title": "점을 이으면 판의 경계",
       "text": "지도에 지진이 일어난 곳을 점으로 찍어 이으면 **판의 경계**가 그려져요. 판의 경계에서 판끼리 서로 영향을 주기 때문이에요."
      },
      {
       "type": "mistake",
       "wrong": "화산과 지진은 지구 어디에서나 고르게 일어난다.",
       "right": "화산과 지진은 주로 판의 경계를 따라 띠 모양으로 일어난다.",
       "why": "판의 안쪽에서는 드물게 일어나요."
      },
      {
       "type": "exam",
       "text": "세계 지도를 주고 **화산대·지진대와 판의 경계의 관계**를 묻는 문제가 단골이에요."
      }
     ]
    },
    {
     "id": "s2-2-3-l3-c2",
     "title": "우리나라와 일본의 지진",
     "star": 2,
     "blocks": [
      {
       "type": "figure",
       "src": "science/img/s2-2-3-korea-japan.svg",
       "alt": "우리나라와 일본 주변의 판의 경계를 빨간 선으로 그린 지도. 일본은 유라시아판, 북아메리카판, 태평양판, 필리핀판이 만나는 경계에 있고 화산이 많다. 우리나라는 유라시아판의 안쪽에 있다",
       "caption": "우리나라와 일본 주변의 판"
      },
      {
       "type": "key",
       "star": true,
       "text": "일본은 ==여러 판이 만나는 경계==에 있어서 지진과 화산 활동이 자주 일어나요."
      },
      {
       "type": "key",
       "star": true,
       "text": "우리나라는 **유라시아판의 안쪽**에 있어서 일본보다 지진이 적어요. 하지만 ==지진이 일어나지 않는 곳은 아니에요==."
      },
      {
       "type": "tip",
       "kind": "이해",
       "title": "과자 부스러기는 가장자리에서",
       "text": "과자 두 개를 맞대고 밀면 **가장자리**가 부서져요. 판도 가장자리(경계)에서 지진이 많고, 안쪽에서는 적어요."
      },
      {
       "type": "mistake",
       "wrong": "우리나라는 판의 안쪽에 있으니 지진 걱정이 없다.",
       "right": "우리나라에서도 큰 지진이 일어날 수 있어서 대비해야 한다.",
       "why": "2016년 경주(규모 5.8), 2017년 포항(규모 5.4)에서 지진으로 피해가 있었어요."
      }
     ]
    },
    {
     "id": "s2-2-3-l3-c3",
     "title": "지진의 세기: 규모와 진도",
     "star": 3,
     "blocks": [
      {
       "type": "key",
       "star": true,
       "text": "**규모**: ==지진이 일어날 때 나온 에너지의 양==. 숫자가 클수록 강한 지진이에요."
      },
      {
       "type": "key",
       "star": true,
       "text": "**진도**: ==어떤 곳에서 땅이 흔들린 정도와 피해의 정도=="
      },
      {
       "type": "figure",
       "src": "science/img/s2-2-3-quake.svg",
       "alt": "지진이 일어난 곳에서 20 km 떨어진 가까운 곳은 진도가 크고, 200 km 떨어진 먼 곳은 진도가 작다. 규모는 이 지진에서 하나뿐이고 진도는 곳마다 다르다",
       "caption": "규모와 진도"
      },
      {
       "type": "table",
       "head": [
        "구분",
        "규모",
        "진도"
       ],
       "rows": [
        [
         "뜻",
         "지진이 가진 에너지",
         "그곳의 흔들림과 피해"
        ],
        [
         "장소에 따라",
         "같아요 (지진마다 하나)",
         "달라요 (보통 가까울수록 커요)"
        ]
       ]
      },
      {
       "type": "tip",
       "kind": "구분",
       "title": "규모는 전구, 진도는 밝기",
       "text": "전구가 내는 빛의 양은 하나로 정해져 있지만(**규모**), 전구에서 멀어지면 어두워 보여요(**진도**)."
      },
      {
       "type": "mistake",
       "wrong": "규모는 지진이 일어난 곳에서 멀수록 작아진다.",
       "right": "규모는 어디서나 같고, 진도가 멀수록 대체로 작아진다.",
       "why": "규모는 지진 자체의 크기라서 장소에 따라 바뀌지 않아요."
      },
      {
       "type": "exam",
       "text": "거리가 다른 두 도시를 주고 **규모와 진도를 비교**하는 문제가 자주 나와요."
      }
     ]
    }
   ],
   "questions": [
    {
     "type": "mc",
     "instruction": "그림은 화산과 지진이 자주 일어나는 곳을 나타낸 거예요. A~C가 속한 지역을 바르게 짝 지은 것을 고르세요.",
     "text": "",
     "figure": {
      "src": "science/img/s2-2-3-q-belts.svg",
      "alt": "태평양이 가운데 있는 세계 지도에 지진이 자주 일어나는 곳을 파란 점, 화산을 빨간 세모로 표시했다. A는 태평양 북서쪽 가장자리로 점과 세모가 많다. B는 지중해와 히말라야 사이의 아시아 서쪽으로 점이 띠처럼 이어진다. C는 대서양 한가운데로 점이 줄지어 있다. D는 유라시아 대륙 북쪽의 안쪽으로 점과 세모가 없다"
     },
     "options": [
      "A 환태평양 지역, B 알프스-히말라야 지역, C 대서양 가운데",
      "A 알프스-히말라야 지역, B 환태평양 지역, C 대서양 가운데",
      "A 환태평양 지역, B 대서양 가운데, C 알프스-히말라야 지역",
      "A 대서양 가운데, B 알프스-히말라야 지역, C 환태평양 지역",
      "A 대서양 가운데, B 환태평양 지역, C 알프스-히말라야 지역"
     ],
     "answer": 0,
     "explanation": "A는 태평양 가장자리인 환태평양 지역, B는 지중해에서 히말라야로 이어지는 알프스-히말라야 지역, C는 대서양 가운데예요.",
     "cardRef": "s2-2-3-l3-c1",
     "star": true,
     "id": "s2-2-3-l3-mc01"
    },
    {
     "type": "mc",
     "instruction": "화산 활동과 지진이 판의 경계를 따라 많이 일어나는 까닭으로 옳은 것을 고르세요.",
     "text": "",
     "options": [
      "판이 움직이면서 경계에서 서로 부딪치거나 멀어지거나 스쳐 지나가기 때문",
      "판의 경계에는 비가 많이 내리기 때문",
      "판의 경계에는 사람이 많이 살기 때문",
      "판의 경계에서는 판이 멈추어 있기 때문",
      "판의 경계는 모두 더운 지역에 있기 때문"
     ],
     "answer": 0,
     "explanation": "판과 판이 만나는 곳에서는 판의 움직임 때문에 땅이 갈라지거나 마그마가 만들어져 지진과 화산 활동이 자주 일어나요.",
     "cardRef": "s2-2-3-l3-c1",
     "star": true,
     "id": "s2-2-3-l3-mc02"
    },
    {
     "type": "mc",
     "instruction": "그림은 화산과 지진이 자주 일어나는 곳을 나타낸 거예요. <보기>에서 옳은 것만 있는 대로 고른 것을 고르세요.",
     "text": "",
     "figure": {
      "src": "science/img/s2-2-3-q-belts.svg",
      "alt": "태평양이 가운데 있는 세계 지도에 지진이 자주 일어나는 곳을 파란 점, 화산을 빨간 세모로 표시했다. A는 태평양 북서쪽 가장자리로 점과 세모가 많다. B는 지중해와 히말라야 사이의 아시아 서쪽으로 점이 띠처럼 이어진다. C는 대서양 한가운데로 점이 줄지어 있다. D는 유라시아 대륙 북쪽의 안쪽으로 점과 세모가 없다"
     },
     "statements": [
      "ㄱ. D는 판의 안쪽에 있다고 볼 수 있다.",
      "ㄴ. A에서는 화산 활동과 지진이 모두 자주 일어난다.",
      "ㄷ. B에서는 지진이 거의 일어나지 않는다."
     ],
     "options": [
      "ㄱ",
      "ㄷ",
      "ㄱ, ㄴ",
      "ㄴ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
     ],
     "answer": 2,
     "fixedOrder": true,
     "explanation": "ㄱ·ㄴ은 맞아요. D는 지진과 화산이 거의 없으니 판의 안쪽이고, A에는 지진과 화산 표시가 모두 많아요. ㄷ: B에는 지진 표시가 띠처럼 이어져 있어요.",
     "cardRef": "s2-2-3-l3-c1",
     "star": true,
     "id": "s2-2-3-l3-mc03"
    },
    {
     "type": "mc",
     "instruction": "일본에서 우리나라보다 지진과 화산 활동이 자주 일어나는 까닭으로 옳은 것을 고르세요.",
     "text": "",
     "options": [
      "일본이 여러 판이 만나는 경계에 있기 때문",
      "일본이 판의 한가운데에 있기 때문",
      "일본의 땅이 우리나라보다 넓기 때문",
      "일본에 비가 더 많이 내리기 때문",
      "일본에는 판이 하나도 없기 때문"
     ],
     "answer": 0,
     "explanation": "일본은 유라시아판, 태평양판, 필리핀판, 북아메리카판이 만나는 경계에 있어요. 우리나라는 유라시아판의 안쪽에 있어요.",
     "cardRef": "s2-2-3-l3-c2",
     "star": true,
     "id": "s2-2-3-l3-mc04"
    },
    {
     "type": "mc",
     "instruction": "그림은 규모 5.8인 지진이 일어난 곳과 두 도시 A, B의 위치예요. 다른 조건이 같을 때, A와 B에서의 규모와 진도를 바르게 비교한 것을 고르세요.",
     "text": "",
     "figure": {
      "src": "science/img/s2-2-3-q-quake.svg",
      "alt": "규모 5.8인 지진이 일어난 곳과 두 도시의 위치. 도시 A는 지진이 일어난 곳에서 20 km, 도시 B는 200 km 떨어져 있다"
     },
     "options": [
      "규모는 같고, 진도는 A가 더 크다.",
      "규모는 같고, 진도는 B가 더 크다.",
      "규모는 A가 더 크고, 진도는 같다.",
      "규모와 진도 모두 A가 더 크다.",
      "규모와 진도 모두 같다."
     ],
     "answer": 0,
     "explanation": "규모는 지진 하나에 하나뿐이라 A와 B에서 같아요. 진도는 지진이 일어난 곳에 가까운 A에서 더 커요.",
     "cardRef": "s2-2-3-l3-c3",
     "star": true,
     "id": "s2-2-3-l3-mc05"
    },
    {
     "type": "mc",
     "instruction": "우리나라의 지진에 대한 설명으로 옳은 것을 고르세요.",
     "text": "",
     "options": [
      "피해를 주는 지진이 일어난 적이 있어서 대비가 필요하다.",
      "지진이 한 번도 일어난 적이 없다.",
      "세계에서 지진이 가장 많이 일어난다.",
      "여러 판의 경계가 우리나라 한가운데를 지난다.",
      "지진이 일어나도 규모를 잴 수 없다."
     ],
     "answer": 0,
     "explanation": "우리나라는 판의 안쪽에 있어 지진이 적은 편이지만, 2016년 경주와 2017년 포항처럼 피해를 준 지진도 있었어요.",
     "cardRef": "s2-2-3-l3-c2",
     "star": false,
     "id": "s2-2-3-l3-mc06"
    },
    {
     "type": "mc",
     "instruction": "지진의 규모에 대한 설명으로 옳은 것을 고르세요.",
     "text": "",
     "options": [
      "지진이 일어날 때 나온 에너지의 양을 나타낸다.",
      "어떤 곳에서 땅이 흔들린 정도를 나타낸다.",
      "지진이 일어난 곳에서 멀수록 작아진다.",
      "건물이 무너진 수를 세어 정한다.",
      "같은 지진이라도 나라마다 다르다."
     ],
     "answer": 0,
     "explanation": "규모는 지진이 일어날 때 나온 에너지의 양이라 장소에 따라 바뀌지 않아요. 땅이 흔들린 정도와 피해의 정도는 진도예요.",
     "cardRef": "s2-2-3-l3-c3",
     "star": true,
     "id": "s2-2-3-l3-mc07"
    },
    {
     "type": "mc",
     "instruction": "'불의 고리'라고 불리며, 화산 활동과 지진이 가장 활발한 지역을 고르세요.",
     "text": "",
     "options": [
      "태평양의 가장자리",
      "대서양의 가장자리",
      "아프리카 대륙의 가운데",
      "유라시아 대륙의 북쪽",
      "오스트레일리아 대륙의 가운데"
     ],
     "answer": 0,
     "explanation": "태평양의 가장자리(환태평양 지역)는 판의 경계가 고리처럼 이어져 화산 활동과 지진이 가장 활발해요. 대서양은 가장자리가 아니라 가운데에 판의 경계가 있어요.",
     "cardRef": "s2-2-3-l3-c1",
     "star": false,
     "id": "s2-2-3-l3-mc08"
    },
    {
     "type": "mc",
     "instruction": "히말라야 부근에 대한 설명으로 옳은 것을 고르세요.",
     "text": "",
     "options": [
      "지진은 자주 일어나지만 화산은 거의 없다.",
      "화산은 많지만 지진은 일어나지 않는다.",
      "지진과 화산 활동이 모두 전혀 없다.",
      "판이 서로 멀어지는 곳이다.",
      "태평양의 가장자리에 있다."
     ],
     "answer": 0,
     "explanation": "히말라야는 대륙이 있는 두 판이 부딪치는 곳이라 지진이 자주 일어나지만, 화산은 거의 없어요.",
     "cardRef": "s2-2-3-l3-c1",
     "star": false,
     "id": "s2-2-3-l3-mc09"
    },
    {
     "type": "ox",
     "instruction": "맞으면 O, 틀리면 X를 고르세요.",
     "text": "세계 지도에 지진이 자주 일어나는 곳을 나타내면 띠 모양으로 이어진다.",
     "answer": true,
     "explanation": "지진은 주로 판의 경계를 따라 일어나서, 지진이 잦은 곳이 띠 모양으로 이어져요.",
     "cardRef": "s2-2-3-l3-c1",
     "star": false,
     "id": "s2-2-3-l3-ox01"
    },
    {
     "type": "ox",
     "instruction": "맞으면 O, 틀리면 X를 고르세요.",
     "text": "판의 안쪽에 있는 곳에서는 지진이 절대로 일어나지 않는다.",
     "answer": false,
     "explanation": "판의 안쪽은 경계보다 지진이 적지만 일어날 수 있어요. 판의 안쪽에 있는 우리나라에서도 지진이 일어나요.",
     "cardRef": "s2-2-3-l3-c2",
     "star": true,
     "id": "s2-2-3-l3-ox02"
    },
    {
     "type": "ox",
     "instruction": "맞으면 O, 틀리면 X를 고르세요.",
     "text": "규모 6인 지진은 규모 4인 지진보다 더 강한 지진이다.",
     "answer": true,
     "explanation": "규모는 숫자가 클수록 지진이 일어날 때 나온 에너지가 많은, 더 강한 지진이에요.",
     "cardRef": "s2-2-3-l3-c3",
     "star": false,
     "id": "s2-2-3-l3-ox03"
    },
    {
     "type": "short",
     "instruction": "빈칸에 알맞은 말을 쓰세요.",
     "text": "화산 활동이 자주 일어나는 곳을 지도에서 이어 나타낸 지역을 ___(이)라고 한다.",
     "answers": [
      "화산대"
     ],
     "explanation": "화산 활동이 잦은 띠 모양의 지역은 화산대, 지진이 잦은 띠 모양의 지역은 지진대예요.",
     "cardRef": "s2-2-3-l3-c1",
     "star": true,
     "id": "s2-2-3-l3-sa01"
    },
    {
     "type": "short",
     "instruction": "빈칸에 알맞은 말을 쓰세요.",
     "text": "지진이 일어났을 때 어떤 곳에서 땅이 흔들린 정도와 피해의 정도를 나타낸 것을 ___(이)라고 한다.",
     "answers": [
      "진도"
     ],
     "explanation": "진도는 장소마다 달라요. 지진이 가진 에너지의 양은 규모예요.",
     "cardRef": "s2-2-3-l3-c3",
     "star": true,
     "id": "s2-2-3-l3-sa02"
    },
    {
     "type": "short",
     "instruction": "빈칸에 알맞은 말을 쓰세요.",
     "text": "우리나라는 ___판의 안쪽에 있다.",
     "answers": [
      "유라시아",
      "유라시아판"
     ],
     "explanation": "우리나라는 유라시아판의 안쪽에 있어서 판의 경계에 있는 일본보다 지진이 적어요.",
     "cardRef": "s2-2-3-l3-c2",
     "star": false,
     "id": "s2-2-3-l3-sa03"
    }
   ]
  },
  "s2-3-1-l1": {
   "id": "s2-3-1-l1",
   "subject": "science",
   "grade": "중2",
   "book": "과학2",
   "unit": {
    "id": "s2-3",
    "order": 3,
    "title": "빛과 파동"
   },
   "chapter": {
    "id": "s2-3-1",
    "order": 1,
    "title": "빛"
   },
   "order": 1,
   "title": "빛의 합성과 물체의 색",
   "goals": [
    "물체를 보는 과정을 빛이 지나가는 길로 설명할 수 있다.",
    "빛의 삼원색을 합성한 색을 말할 수 있다.",
    "물체의 색을 빛의 반사로 설명할 수 있다."
   ],
   "testPlan": {
    "mc": 3,
    "ox": 1,
    "short": 1
   },
   "review": {
    "status": "reviewed",
    "note": "Claude 작성 (2026-12-24). Gemini·GPT 검토(2026-12-24) 뒤 부모님이 정한 것만 고침."
   },
   "cards": [
    {
     "id": "s2-3-1-l1-c1",
     "title": "물체를 보는 과정",
     "star": 2,
     "blocks": [
      {
       "type": "key",
       "star": true,
       "text": "**광원**: ==스스로 빛을 내는 물체==. 태양, 별, 켜진 전등, 촛불이 있어요."
      },
      {
       "type": "figure",
       "src": "science/img/s2-3-1-see-path.svg",
       "alt": "왼쪽: 켜진 전구에서 나온 빛이 눈으로 바로 들어온다. 오른쪽: 전구에서 나온 빛이 책에서 반사된 뒤 눈으로 들어온다",
       "caption": "물체를 보는 과정"
      },
      {
       "type": "key",
       "star": true,
       "text": "광원이 아닌 물체는 ==광원의 빛이 물체에서 반사되어 눈에 들어올 때== 보여요."
      },
      {
       "type": "key",
       "star": false,
       "text": "빛은 공기처럼 한 가지 물질 속에서는 **곧게** 나아가요. 이것을 **빛의 직진**이라고 해요."
      },
      {
       "type": "tip",
       "kind": "구분",
       "title": "불을 꺼도 보이면 광원",
       "text": "깜깜한 방에서 혼자 보이면 **광원**이에요. 거울이나 책은 깜깜하면 안 보이니 광원이 아니에요."
      },
      {
       "type": "mistake",
       "wrong": "달은 밝게 빛나니까 광원이다.",
       "right": "달은 광원이 아니다.",
       "why": "달은 스스로 빛을 내지 않고 햇빛을 반사해서 밝게 보여요."
      },
      {
       "type": "exam",
       "text": "물체를 볼 때 **빛이 지나가는 길**을 화살표로 바르게 나타낸 것을 찾는 문제가 자주 나와요. 순서는 광원 → 물체 → 눈이에요."
      }
     ]
    },
    {
     "id": "s2-3-1-l1-c2",
     "title": "빛의 삼원색과 합성",
     "star": 3,
     "blocks": [
      {
       "type": "key",
       "star": true,
       "text": "**빛의 합성**: 두 가지 색 이상의 빛이 합쳐져 다른 색의 빛으로 보이는 것이에요."
      },
      {
       "type": "key",
       "star": true,
       "text": "**빛의 삼원색**: ==빨간색, 초록색, 파란색==. 이 세 빛의 밝기를 바꾸어 합치면 거의 모든 색을 만들 수 있어요."
      },
      {
       "type": "figure",
       "src": "science/img/s2-3-1-rgb-mix.svg",
       "alt": "검은 바탕에 빨간색, 초록색, 파란색 빛의 동그라미 세 개가 서로 겹쳐 있다. 빨간색과 초록색이 겹친 곳은 노란색, 빨간색과 파란색이 겹친 곳은 자홍색, 초록색과 파란색이 겹친 곳은 청록색, 세 빛이 모두 겹친 가운데는 흰색이다",
       "caption": "빛의 삼원색을 합성한 모습"
      },
      {
       "type": "table",
       "head": [
        "합친 빛",
        "보이는 색"
       ],
       "rows": [
        [
         "빨간색 + 초록색",
         "노란색"
        ],
        [
         "초록색 + 파란색",
         "청록색"
        ],
        [
         "빨간색 + 파란색",
         "자홍색"
        ],
        [
         "빨간색 + 초록색 + 파란색",
         "흰색"
        ]
       ]
      },
      {
       "type": "tip",
       "kind": "암기",
       "title": "빨초노 · 초파청 · 빨파자",
       "text": "**빨**강+**초**록=**노**랑, **초**록+**파**랑=**청**록, **빨**강+**파**랑=**자**홍. 셋을 다 합치면 **흰색**이에요."
      },
      {
       "type": "mistake",
       "wrong": "빛을 많이 합칠수록 어두워져 검은색이 된다.",
       "right": "빛은 합칠수록 밝아지고, 삼원색을 모두 합치면 흰색이 된다.",
       "why": "섞을수록 어두워지는 것은 물감이에요. 빛은 반대예요."
      },
      {
       "type": "exam",
       "text": "동그라미 세 개가 겹친 그림에서 **겹친 곳의 색**을 묻는 문제가 단골이에요."
      }
     ]
    },
    {
     "id": "s2-3-1-l1-c3",
     "title": "화면이 색을 나타내는 방법",
     "star": 2,
     "blocks": [
      {
       "type": "key",
       "star": true,
       "text": "**화소**: 화면을 이루는 아주 작은 점이에요. 화소마다 ==빨간색, 초록색, 파란색 빛==을 내보내요."
      },
      {
       "type": "figure",
       "src": "science/img/s2-3-1-pixel.svg",
       "alt": "노란색, 흰색, 빨간색이 보이는 화면을 확대한 모습. 노란 부분은 빨간색과 초록색 빛만 켜져 있고, 흰 부분은 빨간색·초록색·파란색 빛이 모두 켜져 있고, 빨간 부분은 빨간색 빛만 켜져 있다",
       "caption": "화면을 확대한 모습"
      },
      {
       "type": "key",
       "star": true,
       "text": "화면은 ==화소에서 나오는 세 가지 빛의 밝기를 바꾸어 합성==해서 여러 가지 색을 나타내요."
      },
      {
       "type": "tip",
       "kind": "이해",
       "title": "너무 작아서 합쳐 보여요",
       "text": "화소 안의 세 빛은 아주 작고 가까이 붙어 있어요. 그래서 우리 눈에는 따로 보이지 않고 **합쳐진 한 가지 색**으로 보여요."
      },
      {
       "type": "mistake",
       "wrong": "화면의 노란 부분에서는 노란색 빛이 따로 나온다.",
       "right": "빨간색 빛과 초록색 빛이 함께 나와 노란색으로 보인다.",
       "why": "화면을 크게 확대해 보면 빨간색, 초록색, 파란색 빛만 있어요."
      }
     ]
    },
    {
     "id": "s2-3-1-l1-c4",
     "title": "물체의 색",
     "star": 3,
     "blocks": [
      {
       "type": "key",
       "star": true,
       "text": "물체의 색은 ==물체가 반사하는 빛의 색==으로 보여요. 나머지 색의 빛은 물체가 흡수해요."
      },
      {
       "type": "figure",
       "src": "science/img/s2-3-1-object-color.svg",
       "alt": "빨간색·초록색·파란색 빛이 물체에 들어온다. 빨간 사과는 빨간색 빛만 반사하고, 흰 종이는 세 가지 빛을 모두 반사하고, 검은 천은 반사하는 빛이 거의 없다",
       "caption": "물체의 색이 다르게 보이는 까닭"
      },
      {
       "type": "table",
       "head": [
        "물체 (흰색 조명)",
        "반사하는 빛",
        "보이는 색"
       ],
       "rows": [
        [
         "빨간 사과",
         "빨간색",
         "빨간색"
        ],
        [
         "바나나",
         "빨간색, 초록색",
         "노란색"
        ],
        [
         "흰 종이",
         "모든 색",
         "흰색"
        ],
        [
         "검은 천",
         "거의 없음",
         "검은색"
        ]
       ]
      },
      {
       "type": "key",
       "star": true,
       "text": "조명의 색이 바뀌면 물체의 색도 다르게 보여요. ==반사할 빛이 조명에 없으면 검은색==으로 보여요."
      },
      {
       "type": "tip",
       "kind": "이해",
       "title": "두 가지만 물어보세요",
       "text": "① 조명에 **어떤 빛**이 있나요? ② 물체가 그 빛을 **반사**하나요? 둘 다 맞는 빛만 눈에 들어와요."
      },
      {
       "type": "mistake",
       "wrong": "초록 잎은 어떤 조명에서나 초록색으로 보인다.",
       "right": "빨간색 조명만 비추면 검은색으로 보인다.",
       "why": "초록 잎은 빨간색 빛을 흡수해요. 반사할 초록색 빛이 없으니 눈에 들어오는 빛이 거의 없어요."
      },
      {
       "type": "exam",
       "text": "**색깔 조명 아래에서 물체가 무슨 색으로 보이는지** 묻는 문제가 단골이에요."
      }
     ]
    }
   ],
   "questions": [
    {
     "type": "mc",
     "instruction": "그림은 빨간색, 초록색, 파란색 빛을 흰 벽에 겹쳐 비춘 모습이에요. A~D에서 보이는 색을 바르게 짝 지은 것을 고르세요.",
     "text": "",
     "figure": {
      "src": "science/img/s2-3-1-q-mix.svg",
      "alt": "검은 바탕에 빨간색, 초록색, 파란색 빛의 동그라미 세 개가 서로 겹쳐 있다. A는 빨간색과 초록색이 겹친 곳, B는 초록색과 파란색이 겹친 곳, C는 빨간색과 파란색이 겹친 곳, D는 세 빛이 모두 겹친 가운데이다. 겹친 곳의 색은 나타내지 않았다"
     },
     "options": [
      "A 노란색, B 청록색, C 자홍색, D 흰색",
      "A 노란색, B 자홍색, C 청록색, D 흰색",
      "A 자홍색, B 청록색, C 노란색, D 흰색",
      "A 노란색, B 청록색, C 자홍색, D 검은색",
      "A 청록색, B 노란색, C 자홍색, D 검은색"
     ],
     "answer": 0,
     "explanation": "A는 빨강+초록이라 노란색, B는 초록+파랑이라 청록색, C는 빨강+파랑이라 자홍색이에요. 셋이 모두 겹친 D는 흰색이에요.",
     "cardRef": "s2-3-1-l1-c2",
     "star": true,
     "id": "s2-3-1-l1-mc01"
    },
    {
     "type": "mc",
     "instruction": "불을 켠 방에서 책상 위의 책이 보이는 까닭으로 옳은 것을 고르세요.",
     "text": "",
     "options": [
      "전등의 빛이 책에서 반사되어 눈에 들어오기 때문",
      "책이 스스로 빛을 내기 때문",
      "눈에서 나온 빛이 책에 닿기 때문",
      "전등의 빛을 책이 모두 흡수하기 때문",
      "책에서 나온 빛이 전등으로 들어가기 때문"
     ],
     "answer": 0,
     "explanation": "책은 광원이 아니에요. 전등의 빛이 책에서 반사되어 눈에 들어와야 볼 수 있어요. 눈은 빛을 내지 않아요.",
     "cardRef": "s2-3-1-l1-c1",
     "star": true,
     "id": "s2-3-1-l1-mc02"
    },
    {
     "type": "mc",
     "instruction": "그림은 화면의 세 부분을 크게 확대한 모습이에요. <보기>에서 옳은 것만 있는 대로 고른 것을 고르세요.",
     "text": "",
     "figure": {
      "src": "science/img/s2-3-1-q-pixel.svg",
      "alt": "화면의 세 부분을 확대한 모습. (가)는 빨간색과 초록색 빛만 켜져 있고, (나)는 초록색과 파란색 빛만 켜져 있고, (다)는 빨간색·초록색·파란색 빛이 모두 켜져 있다"
     },
     "statements": [
      "ㄱ. (가) 부분은 노란색으로 보인다.",
      "ㄴ. (나) 부분은 자홍색으로 보인다.",
      "ㄷ. (다) 부분은 흰색으로 보인다."
     ],
     "options": [
      "ㄱ",
      "ㄴ",
      "ㄱ, ㄷ",
      "ㄴ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
     ],
     "answer": 2,
     "fixedOrder": true,
     "explanation": "ㄱ: 빨강+초록은 노란색이에요. ㄷ: 세 빛을 모두 합치면 흰색이에요. ㄴ: 초록+파랑은 자홍색이 아니라 청록색이에요.",
     "cardRef": "s2-3-1-l1-c3",
     "star": true,
     "id": "s2-3-1-l1-mc03"
    },
    {
     "type": "mc",
     "instruction": "그림처럼 빨간색 조명만 비출 때, 흰 종이, 빨간 공, 초록 잎이 보이는 색을 차례대로 나타낸 것을 고르세요.",
     "text": "",
     "figure": {
      "src": "science/img/s2-3-1-q-light.svg",
      "alt": "빨간색 조명만 비추는 곳에 흰 종이, 빨간 공, 초록 잎이 놓여 있다. 물체는 흰색 조명에서 본 색으로 그려져 있다"
     },
     "options": [
      "빨간색, 빨간색, 검은색",
      "흰색, 빨간색, 초록색",
      "흰색, 빨간색, 검은색",
      "빨간색, 검은색, 초록색",
      "빨간색, 빨간색, 노란색"
     ],
     "answer": 0,
     "explanation": "조명에 빨간색 빛뿐이에요. 흰 종이와 빨간 공은 빨간색 빛을 반사해 빨갛게 보이고, 초록 잎은 빨간색 빛을 흡수해 검게 보여요.",
     "cardRef": "s2-3-1-l1-c4",
     "star": true,
     "id": "s2-3-1-l1-mc04"
    },
    {
     "type": "mc",
     "instruction": "흰색 조명에서 바나나가 노란색으로 보이는 까닭으로 옳은 것을 고르세요.",
     "text": "",
     "options": [
      "빨간색과 초록색 빛은 반사하고 파란색 빛은 흡수하기 때문",
      "파란색 빛은 반사하고 빨간색과 초록색 빛은 흡수하기 때문",
      "빨간색, 초록색, 파란색 빛을 모두 반사하기 때문",
      "빨간색, 초록색, 파란색 빛을 모두 흡수하기 때문",
      "바나나가 스스로 노란색 빛을 내기 때문"
     ],
     "answer": 0,
     "explanation": "반사된 빨간색 빛과 초록색 빛이 합쳐져 눈에 들어오면 노란색으로 보여요.",
     "cardRef": "s2-3-1-l1-c4",
     "star": true,
     "id": "s2-3-1-l1-mc05"
    },
    {
     "type": "mc",
     "instruction": "스스로 빛을 내는 물체끼리만 짝 지은 것을 고르세요.",
     "text": "",
     "options": [
      "태양, 촛불",
      "태양, 달",
      "달, 거울",
      "거울, 켜진 전등",
      "촛불, 흰 종이"
     ],
     "answer": 0,
     "explanation": "태양과 촛불은 스스로 빛을 내요. 달, 거울, 흰 종이는 다른 곳에서 온 빛을 반사할 뿐이에요.",
     "cardRef": "s2-3-1-l1-c1",
     "star": false,
     "id": "s2-3-1-l1-mc06"
    },
    {
     "type": "mc",
     "instruction": "흰 벽의 한곳에 빨간색, 초록색, 파란색 조명을 함께 비추다가 초록색 조명만 껐어요. 이때 벽의 색은 어떻게 바뀌는지 고르세요.",
     "text": "",
     "options": [
      "흰색에서 노란색으로",
      "흰색에서 청록색으로",
      "흰색에서 자홍색으로",
      "검은색에서 노란색으로",
      "검은색에서 흰색으로"
     ],
     "answer": 2,
     "explanation": "세 빛을 모두 비추면 흰색이에요. 초록색을 끄면 빨간색과 파란색만 남아 자홍색으로 보여요.",
     "cardRef": "s2-3-1-l1-c2",
     "star": false,
     "id": "s2-3-1-l1-mc07"
    },
    {
     "type": "mc",
     "instruction": "휴대폰 화면에서 검은색을 나타내는 방법으로 가장 알맞은 것을 고르세요.",
     "text": "",
     "options": [
      "세 가지 색의 빛을 모두 내보내지 않는다.",
      "세 가지 색의 빛을 모두 가장 밝게 내보낸다.",
      "빨간색 빛만 밝게 내보낸다.",
      "초록색과 파란색 빛만 밝게 내보낸다.",
      "화면에서 검은색 빛을 내보낸다."
     ],
     "answer": 0,
     "explanation": "검은색 빛은 없어요. 화면에서 빛이 나오지 않으면 눈에 들어오는 빛이 없어 검게 보여요. 모두 밝게 내보내면 흰색이에요.",
     "cardRef": "s2-3-1-l1-c3",
     "star": false,
     "id": "s2-3-1-l1-mc08"
    },
    {
     "type": "mc",
     "instruction": "흰색 조명에서 본 물체의 색에 대한 설명으로 옳은 것을 고르세요.",
     "text": "",
     "options": [
      "파란 모자는 파란색 빛을 반사한다.",
      "빨간 장미는 빨간색 빛을 흡수한다.",
      "흰 셔츠는 모든 색의 빛을 흡수한다.",
      "검은 신발은 모든 색의 빛을 잘 반사한다.",
      "물체의 색은 물체가 흡수한 빛의 색이다."
     ],
     "answer": 0,
     "explanation": "물체는 반사한 빛의 색으로 보여요. 그래서 파란 모자는 파란색 빛을, 빨간 장미는 빨간색 빛을 반사해요.",
     "cardRef": "s2-3-1-l1-c4",
     "star": true,
     "id": "s2-3-1-l1-mc09"
    },
    {
     "type": "ox",
     "instruction": "맞으면 O, 틀리면 X를 고르세요.",
     "text": "빛의 삼원색을 모두 같은 밝기로 합치면 검은색이 된다.",
     "answer": false,
     "explanation": "빛의 삼원색을 모두 합치면 흰색이 돼요. 섞을수록 어두워지는 것은 물감이에요.",
     "cardRef": "s2-3-1-l1-c2",
     "star": true,
     "id": "s2-3-1-l1-ox01"
    },
    {
     "type": "ox",
     "instruction": "맞으면 O, 틀리면 X를 고르세요.",
     "text": "빛은 공기 속에서 곧게 나아간다.",
     "answer": true,
     "explanation": "빛은 한 가지 물질 속에서 곧게 나아가요. 이것을 빛의 직진이라고 해요.",
     "cardRef": "s2-3-1-l1-c1",
     "star": false,
     "id": "s2-3-1-l1-ox02"
    },
    {
     "type": "ox",
     "instruction": "맞으면 O, 틀리면 X를 고르세요.",
     "text": "햇빛 아래에서 초록 잎은 초록색 빛을 흡수하고 나머지 색의 빛을 반사한다.",
     "answer": false,
     "explanation": "반대예요. 초록 잎은 초록색 빛을 반사하고 나머지 색의 빛을 대부분 흡수해서 초록색으로 보여요.",
     "cardRef": "s2-3-1-l1-c4",
     "star": true,
     "id": "s2-3-1-l1-ox03"
    },
    {
     "type": "short",
     "instruction": "빈칸에 알맞은 말을 쓰세요.",
     "text": "태양이나 켜진 전등처럼 스스로 빛을 내는 물체를 ___(이)라고 한다.",
     "answers": [
      "광원"
     ],
     "explanation": "스스로 빛을 내는 물체가 광원이에요. 달과 거울은 빛을 반사할 뿐이라 광원이 아니에요.",
     "cardRef": "s2-3-1-l1-c1",
     "star": true,
     "id": "s2-3-1-l1-sa01"
    },
    {
     "type": "short",
     "instruction": "빈칸에 알맞은 말을 쓰세요.",
     "text": "초록색 빛과 파란색 빛을 같은 밝기로 합치면 ___으로 보인다.",
     "answers": [
      "청록색",
      "청록",
      "사이안",
      "시안"
     ],
     "explanation": "초록+파랑=청록이에요. 빨강+초록은 노란색, 빨강+파랑은 자홍색이에요.",
     "cardRef": "s2-3-1-l1-c2",
     "star": true,
     "id": "s2-3-1-l1-sa02"
    },
    {
     "type": "short",
     "instruction": "빈칸에 알맞은 말을 쓰세요.",
     "text": "화면을 이루는 아주 작은 점으로, 빨간색·초록색·파란색 빛을 내보내 색을 나타내는 것을 ___(이)라고 한다.",
     "answers": [
      "화소",
      "픽셀"
     ],
     "explanation": "화면은 수많은 화소로 이루어져 있어요. 화소에서 나오는 세 가지 빛을 합성해 여러 가지 색을 나타내요.",
     "cardRef": "s2-3-1-l1-c3",
     "star": false,
     "id": "s2-3-1-l1-sa03"
    }
   ]
  },
  "s2-3-1-l2": {
   "id": "s2-3-1-l2",
   "subject": "science",
   "grade": "중2",
   "book": "과학2",
   "unit": {
    "id": "s2-3",
    "order": 3,
    "title": "빛과 파동"
   },
   "chapter": {
    "id": "s2-3-1",
    "order": 1,
    "title": "빛"
   },
   "order": 2,
   "title": "빛의 반사와 평면거울",
   "goals": [
    "빛의 반사 법칙을 말하고 입사각과 반사각을 찾을 수 있다.",
    "평면거울에 상이 생기는 원리와 상의 특징을 설명할 수 있다.",
    "볼록 거울과 오목 거울에 생긴 상을 비교할 수 있다."
   ],
   "testPlan": {
    "mc": 3,
    "ox": 1,
    "short": 1
   },
   "review": {
    "status": "reviewed",
    "note": "Claude 작성 (2026-12-24). Gemini·GPT 검토(2026-12-24) 뒤 부모님이 정한 것만 고침."
   },
   "cards": [
    {
     "id": "s2-3-1-l2-c1",
     "title": "빛의 반사 법칙",
     "star": 3,
     "blocks": [
      {
       "type": "key",
       "star": true,
       "text": "**빛의 반사**: 나아가던 빛이 물체에 부딪혀 되돌아 나오는 현상이에요."
      },
      {
       "type": "figure",
       "src": "science/img/s2-3-1-reflect.svg",
       "alt": "거울에 비스듬히 들어온 빛이 반사되는 모습. 거울 면에 수직인 점선이 법선이고, 들어오는 빛과 법선이 이루는 각이 입사각, 반사된 빛과 법선이 이루는 각이 반사각이다. 두 각의 크기가 같다",
       "caption": "입사각과 반사각"
      },
      {
       "type": "key",
       "star": true,
       "text": "**법선**은 거울 면에 수직인 선이에요. **입사각**과 **반사각**은 모두 ==법선과 이루는 각==이에요."
      },
      {
       "type": "formula",
       "text": "입사각 = 반사각"
      },
      {
       "type": "key",
       "star": true,
       "text": "**빛의 반사 법칙**: 빛이 반사할 때 ==입사각과 반사각의 크기는 항상 같아요==."
      },
      {
       "type": "tip",
       "kind": "이해",
       "title": "각은 법선부터 재요",
       "text": "문제에 **거울 면과 이루는 각**이 나오면 90°에서 빼야 입사각이 돼요. 거울 면과 40°이면 입사각은 50°예요."
      },
      {
       "type": "mistake",
       "wrong": "입사각은 거울 면과 들어온 빛이 이루는 각이다.",
       "right": "입사각은 법선과 들어온 빛이 이루는 각이다.",
       "why": "거울 면에서 재면 답이 달라져요. 시험에서 가장 많이 틀리는 곳이에요."
      },
      {
       "type": "more",
       "title": "더 알아보기",
       "text": "종이처럼 겉면이 울퉁불퉁한 물체에서는 빛이 여러 방향으로 반사돼요. 그래서 종이는 어느 쪽에서나 보이지만, 거울처럼 얼굴이 비치지는 않아요. 이때도 빛 하나하나는 반사 법칙을 지켜요."
      }
     ]
    },
    {
     "id": "s2-3-1-l2-c2",
     "title": "평면거울에 생긴 상",
     "star": 3,
     "blocks": [
      {
       "type": "key",
       "star": false,
       "text": "**상**: 거울이나 렌즈를 통해 보이는 물체의 모습이에요."
      },
      {
       "type": "figure",
       "src": "science/img/s2-3-1-mirror-image.svg",
       "alt": "평면거울 앞에 꽃이 있고, 거울 뒤쪽 같은 거리에 꽃의 상이 흐리게 그려져 있다. 꽃에서 나온 빛이 거울에서 반사되어 눈으로 들어온다. 반사된 빛을 거울 뒤로 이은 점선이 꽃의 상에서 만난다",
       "caption": "평면거울에 상이 생기는 원리"
      },
      {
       "type": "key",
       "star": true,
       "text": "물체에서 나온 빛이 거울에서 반사되어 눈에 들어와요. 우리 눈에는 ==거울 뒤에서 빛이 곧게 나온 것처럼== 보여요."
      },
      {
       "type": "key",
       "star": true,
       "text": "평면거울의 상은 ==물체와 크기가 같고, 거울에서 상까지의 거리는 거울에서 물체까지의 거리와 같아요==."
      },
      {
       "type": "key",
       "star": false,
       "text": "거울 속 모습은 **좌우가 바뀌어** 보여요. 위아래는 그대로예요."
      },
      {
       "type": "tip",
       "kind": "암기",
       "title": "크기 같고, 거리 같고, 좌우만 바뀌고",
       "text": "거울 앞 1 m에 서면 상은 거울 뒤 1 m에 있어요. 그래서 **나와 상 사이**는 2 m예요."
      },
      {
       "type": "mistake",
       "wrong": "거울에서 멀어지면 거울 속 상의 실제 크기도 작아진다.",
       "right": "거리가 바뀌어도 상의 크기는 물체와 같다.",
       "why": "멀리 있으면 작아 보일 뿐이에요. 멀리 있는 친구의 키가 줄어들지 않는 것과 같아요."
      },
      {
       "type": "exam",
       "text": "모눈 그림에서 **상이 생기는 자리**를 찾거나, 물체와 상 사이의 **거리**를 구하는 문제가 자주 나와요."
      }
     ]
    },
    {
     "id": "s2-3-1-l2-c3",
     "title": "볼록 거울과 오목 거울",
     "star": 2,
     "blocks": [
      {
       "type": "figure",
       "src": "science/img/s2-3-1-curved-mirrors.svg",
       "alt": "볼록 거울에 나란하게 들어온 빛은 반사된 뒤 퍼져 나가고, 오목 거울에 나란하게 들어온 빛은 반사된 뒤 한 점에 모인다",
       "caption": "볼록 거울과 오목 거울에서 반사된 빛"
      },
      {
       "type": "key",
       "star": true,
       "text": "**볼록 거울**: 빛을 퍼뜨려요. 상은 ==항상 물체보다 작고 바로== 보이고, ==넓은 범위==를 볼 수 있어요."
      },
      {
       "type": "key",
       "star": true,
       "text": "**오목 거울**: 빛을 모아요. ==가까이 있는 물체는 크고 바로== 보이고, 아주 멀리 있는 물체는 작고 거꾸로 보여요."
      },
      {
       "type": "table",
       "head": [
        "거울",
        "쓰는 곳"
       ],
       "rows": [
        [
         "볼록 거울",
         "굽은 도로의 안전 거울, 가게의 감시용 거울"
        ],
        [
         "오목 거울",
         "치과용 거울, 화장용 확대 거울, 손전등 안쪽"
        ]
       ]
      },
      {
       "type": "tip",
       "kind": "구분",
       "title": "숟가락으로 확인해요",
       "text": "숟가락의 **뒷면**은 볼록 거울이라 얼굴이 작고 바로 보여요. **안쪽**은 오목 거울이라 멀리서 보면 거꾸로 보여요."
      },
      {
       "type": "mistake",
       "wrong": "볼록 거울은 이름처럼 물체를 크게 보여 준다.",
       "right": "볼록 거울은 물체를 항상 작게 보여 준다.",
       "why": "작게 보여 주는 대신 넓은 곳이 한 번에 보여요. 크게 보고 싶으면 오목 거울을 가까이에서 써요."
      }
     ]
    }
   ],
   "questions": [
    {
     "type": "mc",
     "instruction": "그림처럼 거울 면과 30°를 이루며 빛이 들어왔어요. 물음표로 표시한 반사각의 크기를 고르세요.",
     "text": "",
     "figure": {
      "src": "science/img/s2-3-1-q-reflect.svg",
      "alt": "거울에 비스듬히 들어온 빛이 반사되는 모습. 들어온 빛과 거울 면이 이루는 각이 30°로 표시되어 있고, 거울 면에 수직인 점선과 반사된 빛이 이루는 각은 물음표로 표시되어 있다"
     },
     "options": [
      "15°",
      "30°",
      "45°",
      "60°",
      "90°"
     ],
     "answer": 3,
     "fixedOrder": true,
     "explanation": "입사각은 법선과 이루는 각이라 90° - 30° = 60°예요. 반사각은 입사각과 같으니 60°예요.",
     "cardRef": "s2-3-1-l2-c1",
     "star": true,
     "id": "s2-3-1-l2-mc01"
    },
    {
     "type": "mc",
     "instruction": "그림은 평면거울 앞에 놓은 물체를 위에서 본 모습이에요. 물체의 상이 생기는 곳을 고르세요.",
     "text": "",
     "figure": {
      "src": "science/img/s2-3-1-q-mirror.svg",
      "alt": "평면거울 앞을 위에서 본 모눈 그림. 물체는 거울에서 왼쪽으로 3칸 떨어져 있다. 물체와 같은 높이의 거울 뒤쪽에 A는 1칸, C는 3칸, D는 4칸 떨어져 있다. B는 거울 뒤 2칸이고 물체보다 2칸 아래에 있다. E는 물체와 같은 쪽에서 3칸 아래에 있다"
     },
     "options": [
      "A",
      "B",
      "C",
      "D",
      "E"
     ],
     "answer": 2,
     "fixedOrder": true,
     "explanation": "상은 거울 뒤쪽으로 물체와 같은 거리에 생겨요. 물체가 거울에서 3칸 떨어져 있으니 거울 뒤 3칸인 C예요.",
     "cardRef": "s2-3-1-l2-c2",
     "star": true,
     "id": "s2-3-1-l2-mc02"
    },
    {
     "type": "mc",
     "instruction": "평면거울에 생긴 상에 대한 설명으로 옳은 것을 고르세요.",
     "text": "",
     "options": [
      "상의 크기는 물체의 크기와 같다.",
      "상의 크기는 물체보다 항상 작다.",
      "상은 위아래가 뒤집혀 보인다.",
      "상은 거울의 겉면에 생긴다.",
      "물체가 거울에서 멀어지면 상은 거울에 가까워진다."
     ],
     "answer": 0,
     "explanation": "평면거울의 상은 물체와 크기가 같고, 거울 뒤쪽 같은 거리에 있는 것처럼 보여요. 물체가 멀어지면 상도 같은 거리만큼 멀어져요.",
     "cardRef": "s2-3-1-l2-c2",
     "star": true,
     "id": "s2-3-1-l2-mc03"
    },
    {
     "type": "mc",
     "instruction": "평면거울 앞 2 m인 곳에 서 있던 사람이 거울 쪽으로 50 cm 다가갔어요. 이때 사람과 거울에 생긴 상 사이의 거리를 고르세요.",
     "text": "",
     "options": [
      "1.5 m",
      "2 m",
      "2.5 m",
      "3 m",
      "4 m"
     ],
     "answer": 3,
     "fixedOrder": true,
     "explanation": "거울까지의 거리가 1.5 m로 줄어요. 상도 거울 뒤 1.5 m에 있으니 둘 사이는 1.5 + 1.5 = 3 m예요.",
     "cardRef": "s2-3-1-l2-c2",
     "star": true,
     "id": "s2-3-1-l2-mc04"
    },
    {
     "type": "mc",
     "instruction": "그림은 나란하게 들어온 빛이 두 거울에서 반사되는 모습이에요. <보기>에서 옳은 것만 있는 대로 고른 것을 고르세요.",
     "text": "",
     "figure": {
      "src": "science/img/s2-3-1-q-curved.svg",
      "alt": "왼쪽에서 나란하게 들어온 빛이 두 거울에서 반사되는 모습. (가)는 빛이 들어오는 쪽으로 볼록한 거울이고 반사된 빛이 퍼져 나간다. (나)는 가운데가 들어간 거울이고 반사된 빛이 한 점을 지난다"
     },
     "statements": [
      "ㄱ. (가)는 볼록 거울이다.",
      "ㄴ. (나)는 반사된 빛을 한 점에 모은다.",
      "ㄷ. 굽은 도로의 안전 거울로는 (나)를 쓴다."
     ],
     "options": [
      "ㄱ",
      "ㄷ",
      "ㄱ, ㄴ",
      "ㄴ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
     ],
     "answer": 2,
     "fixedOrder": true,
     "explanation": "(가)는 빛을 퍼뜨리는 볼록 거울, (나)는 빛을 모으는 오목 거울이에요. ㄷ: 안전 거울은 넓은 범위를 봐야 해서 볼록 거울인 (가)를 써요.",
     "cardRef": "s2-3-1-l2-c3",
     "star": true,
     "id": "s2-3-1-l2-mc05"
    },
    {
     "type": "mc",
     "instruction": "가게 천장의 구석에 볼록 거울을 다는 까닭으로 가장 알맞은 것을 고르세요.",
     "text": "",
     "options": [
      "가게의 넓은 범위를 한 번에 볼 수 있어서",
      "물건을 실제보다 크게 볼 수 있어서",
      "빛을 한곳에 모아 가게를 밝힐 수 있어서",
      "물건의 좌우가 바뀌지 않게 볼 수 있어서",
      "물건이 실제와 같은 크기로 보여서"
     ],
     "answer": 0,
     "explanation": "볼록 거울은 물체를 작게 보여 주는 대신 넓은 범위를 볼 수 있어요.",
     "cardRef": "s2-3-1-l2-c3",
     "star": true,
     "id": "s2-3-1-l2-mc06"
    },
    {
     "type": "mc",
     "instruction": "오목 거울에 얼굴을 아주 가까이 댔을 때 보이는 모습으로 옳은 것을 고르세요.",
     "text": "",
     "options": [
      "실제보다 크고 바로 보인다.",
      "실제보다 작고 바로 보인다.",
      "실제보다 작고 거꾸로 보인다.",
      "실제와 크기가 같고 바로 보인다.",
      "실제와 크기가 같고 거꾸로 보인다."
     ],
     "answer": 0,
     "explanation": "오목 거울은 가까이 있는 물체를 크고 바로 보여 줘요. 그래서 화장용 확대 거울로 써요.",
     "cardRef": "s2-3-1-l2-c3",
     "star": true,
     "id": "s2-3-1-l2-mc07"
    },
    {
     "type": "mc",
     "instruction": "빛이 거울에서 반사할 때에 대한 설명으로 옳은 것을 고르세요.",
     "text": "",
     "options": [
      "입사각이 커지면 반사각도 같은 크기만큼 커진다.",
      "입사각이 커지면 반사각은 작아진다.",
      "반사각은 입사각의 두 배이다.",
      "반사각은 거울 면과 반사된 빛이 이루는 각이다.",
      "입사각이 달라져도 반사각은 늘 45°이다."
     ],
     "answer": 0,
     "explanation": "입사각과 반사각은 항상 같아서 하나가 커지면 다른 하나도 똑같이 커져요. 두 각은 모두 법선과 이루는 각이에요.",
     "cardRef": "s2-3-1-l2-c1",
     "star": false,
     "id": "s2-3-1-l2-mc08"
    },
    {
     "type": "mc",
     "instruction": "구급차 앞쪽에는 글자를 좌우가 바뀐 모양으로 써 놓기도 해요. 그 까닭으로 가장 알맞은 것을 고르세요.",
     "text": "",
     "options": [
      "앞차 운전자가 거울로 볼 때 글자가 바르게 보이도록",
      "걸어가는 사람에게 글자가 더 크게 보이도록",
      "글자에서 빛이 더 많이 반사되도록",
      "어두운 곳에서 글자가 스스로 빛나도록",
      "비가 올 때 글자가 지워지지 않도록"
     ],
     "answer": 0,
     "explanation": "거울 속 모습은 좌우가 바뀌어 보여요. 미리 바꾸어 써 놓으면 앞차의 거울에서는 글자가 바르게 보여요.",
     "cardRef": "s2-3-1-l2-c2",
     "star": false,
     "id": "s2-3-1-l2-mc09"
    },
    {
     "type": "ox",
     "instruction": "맞으면 O, 틀리면 X를 고르세요.",
     "text": "거울 면에 수직으로 들어온 빛은 들어온 길로 그대로 되돌아 나간다.",
     "answer": true,
     "explanation": "법선을 따라 들어왔으니 입사각이 0°예요. 반사각도 0°라서 온 길로 되돌아가요.",
     "cardRef": "s2-3-1-l2-c1",
     "star": false,
     "id": "s2-3-1-l2-ox01"
    },
    {
     "type": "ox",
     "instruction": "맞으면 O, 틀리면 X를 고르세요.",
     "text": "볼록 거울에 비친 물체는 실제보다 크게 보인다.",
     "answer": false,
     "explanation": "볼록 거울에 비친 물체는 항상 실제보다 작고 바로 보여요.",
     "cardRef": "s2-3-1-l2-c3",
     "star": true,
     "id": "s2-3-1-l2-ox02"
    },
    {
     "type": "ox",
     "instruction": "맞으면 O, 틀리면 X를 고르세요.",
     "text": "평면거울의 상은 거울 뒤에 있는 것처럼 보이지만, 거울 뒤에서 실제로 빛이 나오는 것은 아니다.",
     "answer": true,
     "explanation": "거울에서 반사된 빛이 눈에 들어올 뿐이에요. 눈에는 그 빛이 거울 뒤에서 곧게 나온 것처럼 보여요.",
     "cardRef": "s2-3-1-l2-c2",
     "star": false,
     "id": "s2-3-1-l2-ox03"
    },
    {
     "type": "short",
     "instruction": "빈칸에 알맞은 말을 쓰세요.",
     "text": "빛이 반사하는 점에서 거울 면에 수직으로 그은 선을 ___(이)라고 한다.",
     "answers": [
      "법선"
     ],
     "explanation": "입사각과 반사각은 모두 법선을 기준으로 재요.",
     "cardRef": "s2-3-1-l2-c1",
     "star": true,
     "id": "s2-3-1-l2-sa01"
    },
    {
     "type": "short",
     "instruction": "빈칸에 알맞은 수를 쓰세요.",
     "text": "키가 160 cm인 사람이 평면거울에서 3 m 떨어져 서 있다. 이때 거울에 생긴 상의 키는 ___ cm이다.",
     "answers": [
      "160",
      "160cm"
     ],
     "explanation": "평면거울의 상은 거울까지의 거리와 관계없이 물체와 크기가 같아요. 그래서 상의 키도 160 cm예요.",
     "cardRef": "s2-3-1-l2-c2",
     "star": true,
     "id": "s2-3-1-l2-sa02"
    },
    {
     "type": "short",
     "instruction": "빈칸에 알맞은 말을 쓰세요.",
     "text": "볼록 거울과 오목 거울 가운데, 가까이 있는 치아를 실제보다 크게 비춰 볼 수 있는 거울은 ___ 거울이다.",
     "answers": [
      "오목",
      "오목거울"
     ],
     "explanation": "오목 거울은 가까이 있는 물체를 크고 바로 보여 줘요. 볼록 거울은 항상 작게 보여 줘요.",
     "cardRef": "s2-3-1-l2-c3",
     "star": false,
     "id": "s2-3-1-l2-sa03"
    }
   ]
  },
  "s2-3-1-l3": {
   "id": "s2-3-1-l3",
   "subject": "science",
   "grade": "중2",
   "book": "과학2",
   "unit": {
    "id": "s2-3",
    "order": 3,
    "title": "빛과 파동"
   },
   "chapter": {
    "id": "s2-3-1",
    "order": 1,
    "title": "빛"
   },
   "order": 3,
   "title": "빛의 굴절과 렌즈",
   "goals": [
    "빛이 굴절할 때 입사각과 굴절각의 크기를 비교할 수 있다.",
    "굴절 때문에 나타나는 현상을 설명할 수 있다.",
    "볼록 렌즈와 오목 렌즈로 본 모습을 비교할 수 있다."
   ],
   "testPlan": {
    "mc": 3,
    "ox": 1,
    "short": 1
   },
   "review": {
    "status": "reviewed",
    "note": "Claude 작성 (2026-12-24). Gemini·GPT 검토(2026-12-24) 뒤 부모님이 정한 것만 고침."
   },
   "cards": [
    {
     "id": "s2-3-1-l3-c1",
     "title": "빛의 굴절",
     "star": 3,
     "blocks": [
      {
       "type": "key",
       "star": true,
       "text": "**빛의 굴절**: 빛이 ==서로 다른 물질의 경계면에서 꺾이는== 현상이에요. 이때 법선과 꺾인 빛이 이루는 각을 **굴절각**이라고 해요."
      },
      {
       "type": "figure",
       "src": "science/img/s2-3-1-refract.svg",
       "alt": "왼쪽: 빛이 공기에서 물로 비스듬히 들어가며 법선 쪽으로 꺾인다. 입사각이 굴절각보다 크다. 오른쪽: 빛이 물에서 공기로 비스듬히 나오며 법선에서 멀어지는 쪽으로 꺾인다. 굴절각이 입사각보다 크다",
       "caption": "공기와 물의 경계면에서 꺾이는 빛"
      },
      {
       "type": "table",
       "head": [
        "나아가는 방향",
        "꺾이는 쪽",
        "각의 크기"
       ],
       "rows": [
        [
         "공기 → 물",
         "법선 쪽",
         "입사각 > 굴절각"
        ],
        [
         "물 → 공기",
         "법선에서 먼 쪽",
         "입사각 < 굴절각"
        ]
       ]
      },
      {
       "type": "tip",
       "kind": "암기",
       "title": "공기 쪽 각이 늘 커요",
       "text": "들어가든 나오든 **공기 쪽의 각이 물 쪽의 각보다 커요.** 유리와 공기 사이에서도 공기 쪽 각이 커요."
      },
      {
       "type": "mistake",
       "wrong": "빛은 물에 들어갈 때 언제나 꺾인다.",
       "right": "물 표면에 수직으로 들어가면 꺾이지 않고 곧게 나아간다.",
       "why": "비스듬히 들어갈 때만 꺾여요."
      },
      {
       "type": "exam",
       "text": "공기에서 물로 들어간 빛이 **어느 길로 나아가는지** 고르는 문제가 단골이에요. 법선 쪽으로 꺾이되 법선을 넘어가지는 않아요."
      },
      {
       "type": "more",
       "title": "더 알아보기",
       "text": "빛이 꺾이는 까닭은 물질마다 빛이 나아가는 빠르기가 다르기 때문이에요. 물속에서는 공기에서보다 느려요."
      }
     ]
    },
    {
     "id": "s2-3-1-l3-c2",
     "title": "굴절 때문에 나타나는 현상",
     "star": 2,
     "blocks": [
      {
       "type": "figure",
       "src": "science/img/s2-3-1-coin.svg",
       "alt": "왼쪽: 물이 없는 컵에서는 바닥의 동전에서 나온 빛이 컵의 벽에 막혀 눈에 들어오지 못한다. 오른쪽: 물을 부은 컵에서는 동전에서 나온 빛이 물 표면에서 꺾여 눈에 들어온다. 눈에는 동전이 실제보다 떠오른 곳에 있는 것처럼 보인다",
       "caption": "물을 부으면 보이는 동전"
      },
      {
       "type": "key",
       "star": true,
       "text": "물속의 물체에서 나온 빛은 물 표면에서 꺾여 눈에 들어와요. 눈에는 ==물체가 실제보다 떠올라== 보여요."
      },
      {
       "type": "key",
       "star": false,
       "text": "물에 담긴 빨대가 꺾여 보이고, 다리가 짧아 보이고, 물의 깊이가 얕아 보이는 것도 **굴절** 때문이에요."
      },
      {
       "type": "tip",
       "kind": "이해",
       "title": "눈은 빛이 곧게 왔다고 여겨요",
       "text": "빛은 물 표면에서 꺾였지만, 우리 눈은 **곧게 온 것처럼** 느껴요. 그래서 물체가 다른 자리에 있는 것처럼 보여요."
      },
      {
       "type": "mistake",
       "wrong": "물이 얕아 보이면 실제로도 얕다.",
       "right": "실제 깊이는 보이는 것보다 깊다.",
       "why": "빛이 굴절해서 바닥이 떠올라 보이는 거예요. 물놀이할 때 조심해야 해요."
      }
     ]
    },
    {
     "id": "s2-3-1-l3-c3",
     "title": "볼록 렌즈와 오목 렌즈",
     "star": 3,
     "blocks": [
      {
       "type": "key",
       "star": false,
       "text": "**렌즈**는 유리나 플라스틱처럼 투명한 물질로 만들어, 빛의 **굴절**을 이용하는 도구예요."
      },
      {
       "type": "figure",
       "src": "science/img/s2-3-1-lenses.svg",
       "alt": "볼록 렌즈를 지난 나란한 빛은 꺾여서 한 점(초점)에 모이고, 오목 렌즈를 지난 나란한 빛은 꺾여서 퍼져 나간다",
       "caption": "렌즈를 지난 빛"
      },
      {
       "type": "table",
       "head": [
        "구분",
        "볼록 렌즈",
        "오목 렌즈"
       ],
       "rows": [
        [
         "모양",
         "가운데가 두꺼워요",
         "가장자리가 두꺼워요"
        ],
        [
         "빛",
         "모아요",
         "퍼뜨려요"
        ]
       ]
      },
      {
       "type": "key",
       "star": true,
       "text": "빛은 렌즈를 지날 때 ==렌즈의 두꺼운 쪽으로 꺾여요==. 볼록 렌즈를 지난 나란한 빛이 모이는 점이 **초점**이에요."
      },
      {
       "type": "tip",
       "kind": "구분",
       "title": "거울과 렌즈는 짝이 반대",
       "text": "빛을 **모으는** 것은 **볼록 렌즈**와 **오목 거울**, 빛을 **퍼뜨리는** 것은 **오목 렌즈**와 **볼록 거울**이에요."
      },
      {
       "type": "mistake",
       "wrong": "렌즈는 빛을 반사해서 모은다.",
       "right": "렌즈는 빛을 굴절시켜 모은다.",
       "why": "거울은 반사, 렌즈는 굴절이에요."
      }
     ]
    },
    {
     "id": "s2-3-1-l3-c4",
     "title": "렌즈로 본 모습과 쓰임새",
     "star": 3,
     "blocks": [
      {
       "type": "figure",
       "src": "science/img/s2-3-1-lens-view.svg",
       "alt": "실제 글자 '가'와 렌즈로 본 모습. 볼록 렌즈로 가까이 보면 크고 바로, 볼록 렌즈로 멀리 보면 작고 거꾸로, 오목 렌즈로 보면 작고 바로 보인다",
       "caption": "렌즈로 본 글자"
      },
      {
       "type": "key",
       "star": true,
       "text": "**볼록 렌즈**: ==가까이 있는 물체는 크고 바로==, 아주 멀리 있는 물체는 작고 거꾸로 보여요."
      },
      {
       "type": "key",
       "star": true,
       "text": "**오목 렌즈**: 물체가 ==항상 작고 바로== 보여요."
      },
      {
       "type": "table",
       "head": [
        "렌즈",
        "쓰는 곳"
       ],
       "rows": [
        [
         "볼록 렌즈",
         "돋보기, 현미경, 카메라, 원시용 안경"
        ],
        [
         "오목 렌즈",
         "근시용 안경"
        ]
       ]
      },
      {
       "type": "tip",
       "kind": "암기",
       "title": "근시는 오목",
       "text": "**근시**는 먼 것이 흐릿하게 보이는 눈이에요. 빛을 퍼뜨리는 **오목 렌즈**를 써요. **원시**는 가까운 것이 흐릿하게 보이는 눈이고 **볼록 렌즈**를 써요."
      },
      {
       "type": "mistake",
       "wrong": "볼록 렌즈로 보면 언제나 크게 보인다.",
       "right": "아주 멀리 있는 물체는 작고 거꾸로 보인다.",
       "why": "돋보기를 손에 들고 팔을 뻗어 창밖을 보면 풍경이 작게 뒤집혀 보여요."
      },
      {
       "type": "exam",
       "text": "렌즈로 본 **글자의 크기와 방향**을 보고 볼록 렌즈인지 오목 렌즈인지 고르는 문제가 자주 나와요."
      }
     ]
    }
   ],
   "questions": [
    {
     "type": "mc",
     "instruction": "그림은 빛이 공기에서 물로 비스듬히 들어가는 모습이에요. 물속에서 빛이 나아가는 길로 알맞은 것을 고르세요.",
     "text": "",
     "figure": {
      "src": "science/img/s2-3-1-q-refract.svg",
      "alt": "빛이 왼쪽 위의 공기에서 물 표면으로 비스듬히 들어간다. 물속에 다섯 방향의 화살표가 있다. B는 들어온 방향 그대로 곧은 방향, A는 B보다 물 표면에 가까운 방향, C는 B보다 법선에 가까운 방향, D는 법선 방향, E는 법선을 지나 왼쪽 아래로 가는 방향이다"
     },
     "options": [
      "A",
      "B",
      "C",
      "D",
      "E"
     ],
     "answer": 2,
     "fixedOrder": true,
     "explanation": "공기에서 물로 들어가면 법선 쪽으로 꺾여요. 곧게 가는 B보다 법선에 가깝지만 법선을 넘지 않는 C예요.",
     "cardRef": "s2-3-1-l3-c1",
     "star": true,
     "id": "s2-3-1-l3-mc01"
    },
    {
     "type": "mc",
     "instruction": "그림의 (가)에서는 컵에 가려 보이지 않던 동전이, 물을 부은 (나)에서는 보였어요. 그 까닭으로 옳은 것을 고르세요.",
     "text": "",
     "figure": {
      "src": "science/img/s2-3-1-q-coin.svg",
      "alt": "바닥에 동전이 놓인 같은 컵 두 개와 같은 자리에 있는 눈. (가)는 물이 없고, (나)는 물이 들어 있다"
     },
     "options": [
      "동전에서 나온 빛이 물 표면에서 꺾여 눈에 들어오기 때문",
      "동전이 물에 떠서 실제로 위로 올라오기 때문",
      "물이 스스로 빛을 내어 동전을 비추기 때문",
      "동전에서 나온 빛이 물속에서 모두 흡수되기 때문",
      "눈에서 나온 빛이 물 표면에서 반사되기 때문"
     ],
     "answer": 0,
     "explanation": "동전은 그대로 바닥에 있어요. 동전에서 반사된 빛이 물 표면에서 굴절하면서 눈에 들어올 수 있게 된 거예요.",
     "cardRef": "s2-3-1-l3-c2",
     "star": true,
     "id": "s2-3-1-l3-mc02"
    },
    {
     "type": "mc",
     "instruction": "그림은 나란하게 들어온 빛이 두 렌즈를 지나는 모습이에요. <보기>에서 옳은 것만 있는 대로 고른 것을 고르세요.",
     "text": "",
     "figure": {
      "src": "science/img/s2-3-1-q-lens.svg",
      "alt": "왼쪽에서 나란하게 들어온 빛이 두 렌즈를 지나는 모습. (가)는 가운데가 두꺼운 렌즈이고 빛이 한 점을 지난다. (나)는 가장자리가 두꺼운 렌즈이고 빛이 퍼져 나간다"
     },
     "statements": [
      "ㄱ. (가)는 오목 렌즈이다.",
      "ㄴ. (나)를 지난 빛은 퍼져 나간다.",
      "ㄷ. 돋보기에는 (가)를 쓴다."
     ],
     "options": [
      "ㄱ",
      "ㄴ",
      "ㄱ, ㄷ",
      "ㄴ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
     ],
     "answer": 3,
     "fixedOrder": true,
     "explanation": "ㄴ·ㄷ은 맞아요. (나)는 빛을 퍼뜨리는 오목 렌즈이고, 돋보기에는 볼록 렌즈인 (가)를 써요. ㄱ: 가운데가 두꺼운 (가)는 볼록 렌즈예요.",
     "cardRef": "s2-3-1-l3-c3",
     "star": true,
     "id": "s2-3-1-l3-mc03"
    },
    {
     "type": "mc",
     "instruction": "빛의 굴절 때문에 나타나는 현상을 고르세요.",
     "text": "",
     "options": [
      "물에 담긴 빨대가 꺾여 보인다.",
      "거울에 얼굴이 비친다.",
      "햇빛을 받은 나무 뒤에 그림자가 생긴다.",
      "잔잔한 호수에 산의 모습이 비친다.",
      "빨간 사과가 빨간색으로 보인다."
     ],
     "answer": 0,
     "explanation": "빨대에서 나온 빛이 물 표면에서 꺾여서 그렇게 보여요. 거울·호수·사과는 빛의 반사, 그림자는 빛의 직진 때문이에요.",
     "cardRef": "s2-3-1-l3-c2",
     "star": true,
     "id": "s2-3-1-l3-mc04"
    },
    {
     "type": "mc",
     "instruction": "물 밖에서 물속의 물고기를 비스듬히 내려다보았어요. 물고기의 실제 위치로 옳은 것을 고르세요.",
     "text": "",
     "options": [
      "보이는 곳보다 더 깊은 곳",
      "보이는 곳보다 더 얕은 곳",
      "보이는 곳과 똑같은 곳",
      "물 표면 바로 위",
      "보이는 곳과 깊이는 같고 더 먼 곳"
     ],
     "answer": 0,
     "explanation": "빛이 물 표면에서 굴절해서 물고기가 떠올라 보여요. 그래서 실제로는 보이는 곳보다 더 깊은 곳에 있어요.",
     "cardRef": "s2-3-1-l3-c2",
     "star": false,
     "id": "s2-3-1-l3-mc05"
    },
    {
     "type": "mc",
     "instruction": "가까이 있는 글자를 오목 렌즈로 보았을 때의 모습으로 옳은 것을 고르세요.",
     "text": "",
     "options": [
      "실제보다 작고 바로 보인다.",
      "실제보다 크고 바로 보인다.",
      "실제보다 작고 거꾸로 보인다.",
      "실제보다 크고 거꾸로 보인다.",
      "실제와 크기가 같고 바로 보인다."
     ],
     "answer": 0,
     "explanation": "오목 렌즈로 보면 물체가 항상 실제보다 작고 바로 보여요.",
     "cardRef": "s2-3-1-l3-c4",
     "star": true,
     "id": "s2-3-1-l3-mc06"
    },
    {
     "type": "mc",
     "instruction": "볼록 렌즈를 든 팔을 쭉 뻗어 아주 멀리 있는 건물을 보았어요. 보이는 모습으로 옳은 것을 고르세요.",
     "text": "",
     "options": [
      "작고 거꾸로 보인다.",
      "크고 바로 보인다.",
      "작고 바로 보인다.",
      "크기가 같고 바로 보인다.",
      "좌우만 바뀌고 위아래는 그대로 보인다."
     ],
     "answer": 0,
     "explanation": "볼록 렌즈로 아주 멀리 있는 물체를 보면 작고 거꾸로 보여요. 크고 바로 보이는 것은 물체가 렌즈에 가까이 있을 때예요.",
     "cardRef": "s2-3-1-l3-c4",
     "star": true,
     "id": "s2-3-1-l3-mc07"
    },
    {
     "type": "mc",
     "instruction": "가까운 글자는 잘 보이지만 멀리 있는 칠판의 글자가 흐릿하게 보이는 사람이 있어요. 이 사람의 안경에 쓰는 렌즈와 그 성질을 바르게 짝 지은 것을 고르세요.",
     "text": "",
     "options": [
      "오목 렌즈 – 빛을 퍼뜨린다",
      "오목 렌즈 – 빛을 모은다",
      "볼록 렌즈 – 빛을 모은다",
      "볼록 렌즈 – 빛을 퍼뜨린다",
      "평평한 유리 – 빛을 모은다"
     ],
     "answer": 0,
     "explanation": "먼 것이 흐릿하게 보이는 눈은 근시예요. 근시용 안경에는 빛을 퍼뜨리는 오목 렌즈를 써요.",
     "cardRef": "s2-3-1-l3-c4",
     "star": false,
     "id": "s2-3-1-l3-mc08"
    },
    {
     "type": "mc",
     "instruction": "물속에서 비스듬히 올라온 빛이 물 표면에서 굴절하여 공기로 나왔어요. 이때의 입사각과 굴절각에 대한 설명으로 옳은 것을 고르세요.",
     "text": "",
     "options": [
      "굴절각이 입사각보다 크다.",
      "굴절각이 입사각보다 작다.",
      "굴절각과 입사각이 같다.",
      "입사각이 달라져도 굴절각은 늘 45°이다.",
      "입사각과 굴절각은 항상 0°이다."
     ],
     "answer": 0,
     "explanation": "공기 쪽의 각이 물 쪽의 각보다 커요. 물에서 공기로 나올 때는 굴절각이 공기 쪽 각이라 더 커요.",
     "cardRef": "s2-3-1-l3-c1",
     "star": true,
     "id": "s2-3-1-l3-mc09"
    },
    {
     "type": "ox",
     "instruction": "맞으면 O, 틀리면 X를 고르세요.",
     "text": "빛이 물 표면에 수직으로 들어가면 꺾이지 않고 곧게 나아간다.",
     "answer": true,
     "explanation": "빛은 경계면에 비스듬히 들어갈 때 꺾여요. 수직으로 들어가면 곧게 나아가요.",
     "cardRef": "s2-3-1-l3-c1",
     "star": false,
     "id": "s2-3-1-l3-ox01"
    },
    {
     "type": "ox",
     "instruction": "맞으면 O, 틀리면 X를 고르세요.",
     "text": "볼록 렌즈는 가장자리가 가운데보다 두껍다.",
     "answer": false,
     "explanation": "볼록 렌즈는 가운데가 더 두꺼워요. 가장자리가 더 두꺼운 것은 오목 렌즈예요.",
     "cardRef": "s2-3-1-l3-c3",
     "star": true,
     "id": "s2-3-1-l3-ox02"
    },
    {
     "type": "ox",
     "instruction": "맞으면 O, 틀리면 X를 고르세요.",
     "text": "렌즈는 빛의 굴절을, 거울은 빛의 반사를 이용한다.",
     "answer": true,
     "explanation": "렌즈를 지나는 빛은 꺾이고(굴절), 거울에 부딪힌 빛은 되돌아 나와요(반사).",
     "cardRef": "s2-3-1-l3-c3",
     "star": false,
     "id": "s2-3-1-l3-ox03"
    },
    {
     "type": "short",
     "instruction": "빈칸에 알맞은 말을 쓰세요.",
     "text": "가까이 있는 것은 잘 보이지만 멀리 있는 것은 흐릿하게 보이는 눈의 상태를 ___(이)라고 한다.",
     "answers": [
      "근시"
     ],
     "explanation": "먼 것이 흐릿하면 근시, 가까운 것이 흐릿하면 원시예요. 근시용 안경에는 오목 렌즈를 써요.",
     "cardRef": "s2-3-1-l3-c4",
     "star": false,
     "id": "s2-3-1-l3-sa01"
    },
    {
     "type": "short",
     "instruction": "빈칸에 알맞은 말을 쓰세요.",
     "text": "볼록 렌즈에 나란하게 들어온 빛은 굴절하여 한 점에 모인다. 이 점을 ___(이)라고 한다.",
     "answers": [
      "초점"
     ],
     "explanation": "볼록 렌즈를 지난 나란한 빛이 모이는 점이 초점이에요.",
     "cardRef": "s2-3-1-l3-c3",
     "star": false,
     "id": "s2-3-1-l3-sa02"
    },
    {
     "type": "short",
     "instruction": "빈칸에 알맞은 말을 쓰세요.",
     "text": "빛이 공기에서 물로 비스듬히 들어갈 때, 입사각과 굴절각 가운데 더 큰 각은 ___이다.",
     "answers": [
      "입사각"
     ],
     "explanation": "공기 쪽의 각이 더 커요. 공기에서 물로 들어갈 때 공기 쪽의 각은 입사각이에요.",
     "cardRef": "s2-3-1-l3-c1",
     "star": true,
     "id": "s2-3-1-l3-sa03"
    }
   ]
  },
  "s2-3-2-l1": {
   "id": "s2-3-2-l1",
   "subject": "science",
   "grade": "중2",
   "book": "과학2",
   "unit": {
    "id": "s2-3",
    "order": 3,
    "title": "빛과 파동"
   },
   "chapter": {
    "id": "s2-3-2",
    "order": 2,
    "title": "파동"
   },
   "order": 1,
   "title": "파동의 발생과 표현",
   "goals": [
    "파동이 생기고 전달되는 과정을 설명할 수 있다.",
    "파동이 나아갈 때 매질의 움직임을 말할 수 있다.",
    "그래프에서 진폭, 파장, 진동수를 찾을 수 있다."
   ],
   "testPlan": {
    "mc": 3,
    "ox": 1,
    "short": 1
   },
   "review": {
    "status": "reviewed",
    "note": "Claude 작성 (2026-12-24). Gemini·GPT 검토(2026-12-24) 뒤 부모님이 정한 것만 고침."
   },
   "cards": [
    {
     "id": "s2-3-2-l1-c1",
     "title": "파동의 발생",
     "star": 3,
     "blocks": [
      {
       "type": "key",
       "star": true,
       "text": "**진동**은 물체가 같은 자리를 중심으로 왔다 갔다 하는 움직임이에요. **파동**은 ==한곳에서 생긴 진동이 주위로 퍼져 나가는 것==이에요."
      },
      {
       "type": "key",
       "star": true,
       "text": "**파원**은 파동이 처음 생긴 곳이고, **매질**은 ==파동을 전달하는 물질==이에요."
      },
      {
       "type": "figure",
       "src": "science/img/s2-3-2-float.svg",
       "alt": "물결이 오른쪽으로 퍼져 나가고 있다. 물 위의 공은 물결을 따라가지 않고 제자리에서 위아래로 움직인다",
       "caption": "물결이 지나갈 때 물 위의 공"
      },
      {
       "type": "table",
       "head": [
        "파동",
        "매질"
       ],
       "rows": [
        [
         "물결",
         "물"
        ],
        [
         "줄을 흔들어 만든 파동",
         "줄"
        ],
        [
         "공기 중의 소리",
         "공기"
        ],
        [
         "지진의 흔들림(지진파)",
         "땅"
        ]
       ]
      },
      {
       "type": "tip",
       "kind": "이해",
       "title": "파도타기 응원을 떠올려요",
       "text": "파도는 옆으로 퍼져 나가지만, 사람들은 **제자리에서** 일어났다 앉아요. 사람이 매질과 같은 역할이에요."
      },
      {
       "type": "mistake",
       "wrong": "물결이 퍼져 나가면 물 위의 공도 물결을 따라 멀리 간다.",
       "right": "공은 제자리에서 위아래로 움직인다.",
       "why": "퍼져 나가는 것은 진동이에요. 매질인 물은 물결을 따라 옮겨 가지 않아요."
      }
     ]
    },
    {
     "id": "s2-3-2-l1-c2",
     "title": "파동의 전달",
     "star": 3,
     "blocks": [
      {
       "type": "figure",
       "src": "science/img/s2-3-2-rope.svg",
       "alt": "손으로 줄을 위아래로 흔들어 파동을 만든 모습 세 장면. 시간이 지나면서 줄의 가장 높은 곳은 오른쪽으로 옮겨 가지만, 줄에 표시한 빨간 점은 같은 자리에서 위아래로만 움직인다",
       "caption": "줄을 따라 나아가는 파동과 줄의 한 점"
      },
      {
       "type": "key",
       "star": true,
       "text": "파동이 나아갈 때 ==매질은 제자리에서 진동만 하고, 에너지가 전달돼요==."
      },
      {
       "type": "key",
       "star": false,
       "text": "파동을 이용하면 **에너지**와 **정보**를 멀리 보낼 수 있어요. 초음파로 몸속을 살피고, 전파로 방송과 전화를 주고받아요."
      },
      {
       "type": "tip",
       "kind": "이해",
       "title": "잠시 뒤의 모습을 그려 봐요",
       "text": "한 점이 다음에 어디로 움직일지 모르겠으면, 파동 전체를 나아가는 쪽으로 **조금 옮겨 그려요**. 그 점의 바로 위나 아래에 있는 새 선이 다음 자리예요."
      },
      {
       "type": "mistake",
       "wrong": "파동이 오른쪽으로 나아가면 줄의 한 점도 오른쪽으로 간다.",
       "right": "줄의 한 점은 같은 자리에서 위아래로 움직인다.",
       "why": "줄을 아무리 흔들어도 줄이 손을 떠나 날아가지는 않아요."
      },
      {
       "type": "exam",
       "text": "파동이 나아가는 방향을 주고 **매질의 한 점이 움직이는 방향**을 묻는 문제가 단골이에요."
      }
     ]
    },
    {
     "id": "s2-3-2-l1-c3",
     "title": "마루, 골, 진폭, 파장",
     "star": 3,
     "blocks": [
      {
       "type": "figure",
       "src": "science/img/s2-3-2-parts.svg",
       "alt": "파동의 모습을 나타낸 그래프. 가장 높은 곳은 마루, 가장 낮은 곳은 골이다. 가운데 선에서 마루나 골까지의 거리는 진폭, 이웃한 마루와 마루 또는 골과 골 사이의 거리는 파장이다",
       "caption": "파동의 마루, 골, 진폭, 파장"
      },
      {
       "type": "key",
       "star": false,
       "text": "**마루**는 파동의 가장 높은 곳, **골**은 가장 낮은 곳이에요."
      },
      {
       "type": "key",
       "star": true,
       "text": "**진폭**: ==진동의 중심에서 마루 또는 골까지의 거리=="
      },
      {
       "type": "key",
       "star": true,
       "text": "**파장**: ==이웃한 마루와 마루(또는 골과 골) 사이의 거리=="
      },
      {
       "type": "tip",
       "kind": "구분",
       "title": "진폭은 세로, 파장은 가로",
       "text": "그림에서 진폭은 **위아래로**, 파장은 **옆으로** 재요. 마루에서 이웃한 골까지 옆으로 잰 거리는 파장의 **절반**이에요."
      },
      {
       "type": "mistake",
       "wrong": "진폭은 골에서 마루까지의 높이다.",
       "right": "진폭은 진동의 중심에서 마루까지의 높이다.",
       "why": "골에서 마루까지 재면 진폭의 두 배가 돼요."
      },
      {
       "type": "exam",
       "text": "눈금이 있는 그래프에서 **진폭과 파장**을 읽는 문제가 단골이에요. 진폭은 꼭 **가운데 선**부터 재요."
      }
     ]
    },
    {
     "id": "s2-3-2-l1-c4",
     "title": "진동수",
     "star": 3,
     "blocks": [
      {
       "type": "key",
       "star": true,
       "text": "**진동수**: ==1초 동안 진동하는 횟수==예요. 단위는 **Hz**(헤르츠)를 써요."
      },
      {
       "type": "formula",
       "text": "진동수 = 진동한 횟수 ÷ 걸린 시간(초)",
       "unit": "Hz"
      },
      {
       "type": "figure",
       "src": "science/img/s2-3-2-freq.svg",
       "alt": "1초 동안의 진동을 나타낸 그래프 두 개. (가)는 1초에 두 번 진동하여 2 Hz, (나)는 1초에 네 번 진동하여 4 Hz이다",
       "caption": "진동수가 다른 두 파동"
      },
      {
       "type": "tip",
       "kind": "이해",
       "title": "마루 하나와 골 하나가 한 번",
       "text": "그래프에서 **마루와 골이 한 쌍** 지나가면 한 번 진동한 거예요. 1초 안에 몇 쌍인지 세면 진동수예요."
      },
      {
       "type": "mistake",
       "wrong": "5 Hz는 5초에 한 번 진동하는 것이다.",
       "right": "5 Hz는 1초에 다섯 번 진동하는 것이다.",
       "why": "진동수는 늘 1초를 기준으로 세요."
      },
      {
       "type": "exam",
       "text": "가로축이 **거리**인 그래프에서는 파장을, **시간**인 그래프에서는 진동수를 구해요. 가로축부터 확인해요."
      }
     ]
    }
   ],
   "questions": [
    {
     "type": "mc",
     "instruction": "그림처럼 물결이 오른쪽으로 퍼져 나가고 있어요. 물 위에 떠 있는 공의 움직임으로 가장 알맞은 것을 고르세요. (바람은 불지 않아요.)",
     "text": "",
     "figure": {
      "src": "science/img/s2-3-2-q-float.svg",
      "alt": "물결이 오른쪽으로 퍼져 나가고 있고, 물 위에 공이 하나 떠 있다"
     },
     "options": [
      "제자리에서 위아래로 움직인다.",
      "물결을 따라 오른쪽으로 계속 이동한다.",
      "물결과 반대인 왼쪽으로 계속 이동한다.",
      "전혀 움직이지 않고 그대로 있다.",
      "물결보다 더 빠르게 오른쪽으로 이동한다."
     ],
     "answer": 0,
     "explanation": "물은 제자리에서 진동할 뿐 물결을 따라가지 않아요. 그래서 공도 제자리에서 위아래로 움직여요.",
     "cardRef": "s2-3-2-l1-c1",
     "star": true,
     "id": "s2-3-2-l1-mc01"
    },
    {
     "type": "mc",
     "instruction": "그림은 줄을 따라 파동이 오른쪽으로 나아갈 때, 지금(실선)과 잠시 뒤(점선)의 모습이에요. 이 동안 점 P가 움직인 방향을 고르세요.",
     "text": "",
     "figure": {
      "src": "science/img/s2-3-2-q-rope.svg",
      "alt": "줄을 따라 파동이 오른쪽으로 나아가고 있다. 지금의 줄은 실선, 잠시 뒤의 줄은 점선이다. 점 P는 실선 위에 있고, 같은 자리에서 점선은 P보다 위쪽에 있다"
     },
     "options": [
      "위쪽",
      "아래쪽",
      "오른쪽",
      "왼쪽",
      "움직이지 않는다"
     ],
     "answer": 0,
     "fixedOrder": true,
     "explanation": "줄의 한 점은 옆으로 가지 않고 위아래로만 움직여요. P와 같은 자리에서 점선이 더 위에 있으니 위쪽으로 움직였어요.",
     "cardRef": "s2-3-2-l1-c2",
     "star": true,
     "id": "s2-3-2-l1-mc02"
    },
    {
     "type": "mc",
     "instruction": "그림은 어느 순간의 파동의 모습이에요. 진폭과 파장을 바르게 짝 지은 것을 고르세요.",
     "text": "",
     "figure": {
      "src": "science/img/s2-3-2-q-wave.svg",
      "alt": "가로축은 거리(cm), 세로축은 높이(cm)인 파동 그래프. 마루는 거리 2 cm와 10 cm에 있고 높이는 3 cm이다. 골은 6 cm와 14 cm에 있고 높이는 -3 cm이다"
     },
     "options": [
      "진폭 3 cm, 파장 8 cm",
      "진폭 6 cm, 파장 8 cm",
      "진폭 3 cm, 파장 4 cm",
      "진폭 6 cm, 파장 4 cm",
      "진폭 8 cm, 파장 3 cm"
     ],
     "answer": 0,
     "explanation": "진폭은 가운데 선에서 마루까지라 3 cm예요. 파장은 마루(2 cm)에서 다음 마루(10 cm)까지라 8 cm예요.",
     "cardRef": "s2-3-2-l1-c3",
     "star": true,
     "id": "s2-3-2-l1-mc03"
    },
    {
     "type": "mc",
     "instruction": "그림은 두 파동이 1초 동안 진동한 모습이에요. <보기>에서 옳은 것만 있는 대로 고른 것을 고르세요. (두 그래프의 세로축 눈금은 같아요.)",
     "text": "",
     "figure": {
      "src": "science/img/s2-3-2-q-freq.svg",
      "alt": "0초부터 1초까지의 진동을 나타낸 그래프 두 개. (가)는 1초 동안 세 번, (나)는 1초 동안 여섯 번 진동한다. 두 그래프의 마루 높이는 같다"
     },
     "statements": [
      "ㄱ. (가)의 진동수는 3 Hz이다.",
      "ㄴ. 진동수는 (나)가 (가)의 2배이다.",
      "ㄷ. 진폭은 (나)가 (가)보다 작다."
     ],
     "options": [
      "ㄱ",
      "ㄷ",
      "ㄱ, ㄴ",
      "ㄴ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
     ],
     "answer": 2,
     "fixedOrder": true,
     "explanation": "(가)는 1초에 3번이라 3 Hz, (나)는 6번이라 6 Hz예요. ㄷ: 마루의 높이가 같으니 두 파동의 진폭은 같아요.",
     "cardRef": "s2-3-2-l1-c4",
     "star": true,
     "id": "s2-3-2-l1-mc04"
    },
    {
     "type": "mc",
     "instruction": "지진이 난 곳에서 멀리 떨어진 도시의 건물도 흔들리는 까닭으로 가장 알맞은 것을 고르세요.",
     "text": "",
     "options": [
      "파동이 에너지를 전달하기 때문",
      "지진이 난 곳의 땅이 도시까지 이동하기 때문",
      "지진이 난 곳의 공기가 도시까지 이동하기 때문",
      "지진이 난 곳의 바위가 도시까지 날아오기 때문",
      "지진이 난 곳에서 도시로 빛이 오기 때문"
     ],
     "answer": 0,
     "explanation": "땅은 제자리에서 진동하지만, 파동을 따라 에너지가 멀리까지 전달돼요. 그 에너지가 건물을 흔들어요.",
     "cardRef": "s2-3-2-l1-c2",
     "star": false,
     "id": "s2-3-2-l1-mc05"
    },
    {
     "type": "mc",
     "instruction": "파동과 그 파동을 전달하는 물질을 바르게 짝 지은 것을 고르세요.",
     "text": "",
     "options": [
      "물결 – 물",
      "물결 – 바람",
      "공기 중의 소리 – 빛",
      "지진파 – 구름",
      "줄을 흔들어 만든 파동 – 손"
     ],
     "answer": 0,
     "explanation": "물결은 물이, 공기 중의 소리는 공기가, 지진파는 땅이, 줄의 파동은 줄이 전달해요. 손은 줄에 진동을 일으킨 곳이에요.",
     "cardRef": "s2-3-2-l1-c1",
     "star": true,
     "id": "s2-3-2-l1-mc06"
    },
    {
     "type": "mc",
     "instruction": "어떤 줄이 2초 동안 10번 진동했어요. 이 줄의 진동수를 고르세요.",
     "text": "",
     "options": [
      "0.2 Hz",
      "2 Hz",
      "5 Hz",
      "10 Hz",
      "20 Hz"
     ],
     "answer": 2,
     "fixedOrder": true,
     "explanation": "진동수는 1초 동안 진동한 횟수예요. 10번 ÷ 2초 = 5 Hz예요.",
     "cardRef": "s2-3-2-l1-c4",
     "star": true,
     "id": "s2-3-2-l1-mc07"
    },
    {
     "type": "mc",
     "instruction": "파동의 진폭에 대한 설명으로 옳은 것을 고르세요.",
     "text": "",
     "options": [
      "진동의 중심에서 마루까지의 거리이다.",
      "골에서 마루까지의 높이 차이이다.",
      "이웃한 마루와 마루 사이의 거리이다.",
      "1초 동안 진동하는 횟수이다.",
      "파동이 1초 동안 나아간 거리이다."
     ],
     "answer": 0,
     "explanation": "진폭은 진동의 중심에서 마루 또는 골까지의 거리예요. 골에서 마루까지의 높이 차이는 진폭의 두 배예요.",
     "cardRef": "s2-3-2-l1-c3",
     "star": true,
     "id": "s2-3-2-l1-mc08"
    },
    {
     "type": "mc",
     "instruction": "줄의 한쪽 끝을 잡고 1초에 두 번씩 흔들고 있어요. 1초에 두 번은 그대로 두고 손을 위아래로 더 크게 흔들면 파동은 어떻게 달라지는지 고르세요.",
     "text": "",
     "options": [
      "진폭은 커지고 진동수는 그대로이다.",
      "진폭은 그대로이고 진동수는 커진다.",
      "진폭과 진동수가 모두 커진다.",
      "진폭은 작아지고 진동수는 커진다.",
      "진폭과 진동수가 모두 그대로이다."
     ],
     "answer": 0,
     "explanation": "손을 크게 흔들면 마루가 높아져 진폭이 커져요. 1초에 흔드는 횟수가 같으니 진동수는 그대로예요.",
     "cardRef": "s2-3-2-l1-c4",
     "star": false,
     "id": "s2-3-2-l1-mc09"
    },
    {
     "type": "ox",
     "instruction": "맞으면 O, 틀리면 X를 고르세요.",
     "text": "경기장의 파도타기 응원에서 제자리에서 일어났다 앉는 사람들은, 파동을 전달하는 물질에 빗댈 수 있다.",
     "answer": true,
     "explanation": "파도는 옆으로 퍼져 나가지만 사람은 제자리에서 움직여요. 파동을 전달하는 매질이 제자리에서 진동하는 것과 같아요.",
     "cardRef": "s2-3-2-l1-c1",
     "star": false,
     "id": "s2-3-2-l1-ox01"
    },
    {
     "type": "ox",
     "instruction": "맞으면 O, 틀리면 X를 고르세요.",
     "text": "진동수가 5 Hz인 파동은 5초에 한 번 진동한다.",
     "answer": false,
     "explanation": "진동수는 1초 동안 진동하는 횟수예요. 5 Hz는 1초에 다섯 번 진동해요.",
     "cardRef": "s2-3-2-l1-c4",
     "star": true,
     "id": "s2-3-2-l1-ox02"
    },
    {
     "type": "ox",
     "instruction": "맞으면 O, 틀리면 X를 고르세요.",
     "text": "마루에서 이웃한 골까지 옆으로 잰 거리는 파장의 절반이다.",
     "answer": true,
     "explanation": "파장은 마루에서 다음 마루까지예요. 골은 그 한가운데에 있어서 절반이에요.",
     "cardRef": "s2-3-2-l1-c3",
     "star": false,
     "id": "s2-3-2-l1-ox03"
    },
    {
     "type": "short",
     "instruction": "빈칸에 알맞은 말을 쓰세요.",
     "text": "파동을 전달하는 물질을 ___(이)라고 한다.",
     "answers": [
      "매질"
     ],
     "explanation": "물결의 매질은 물, 공기 중의 소리의 매질은 공기예요. 매질은 제자리에서 진동만 해요.",
     "cardRef": "s2-3-2-l1-c1",
     "star": true,
     "id": "s2-3-2-l1-sa01"
    },
    {
     "type": "short",
     "instruction": "빈칸에 알맞은 수를 쓰세요.",
     "text": "물결의 첫 번째 마루부터 세 번째 마루까지의 거리가 12 cm이다. 이 물결의 파장은 ___ cm이다.",
     "answers": [
      "6",
      "6cm"
     ],
     "explanation": "첫 번째 마루에서 세 번째 마루까지는 파장이 두 개 들어 있어요. 12 ÷ 2 = 6이라 6 cm예요.",
     "cardRef": "s2-3-2-l1-c3",
     "star": true,
     "id": "s2-3-2-l1-sa02"
    },
    {
     "type": "short",
     "instruction": "빈칸에 알맞은 말을 쓰세요.",
     "text": "잔잔한 물에 돌을 던졌을 때 돌이 떨어진 곳처럼, 파동이 처음 생긴 곳을 ___(이)라고 한다.",
     "answers": [
      "파원"
     ],
     "explanation": "파동이 처음 생긴 곳을 파원이라고 해요. 물결은 파원에서 사방으로 퍼져 나가요.",
     "cardRef": "s2-3-2-l1-c1",
     "star": false,
     "id": "s2-3-2-l1-sa03"
    }
   ]
  },
  "s2-3-2-l2": {
   "id": "s2-3-2-l2",
   "subject": "science",
   "grade": "중2",
   "book": "과학2",
   "unit": {
    "id": "s2-3",
    "order": 3,
    "title": "빛과 파동"
   },
   "chapter": {
    "id": "s2-3-2",
    "order": 2,
    "title": "파동"
   },
   "order": 2,
   "title": "소리의 세 요소",
   "goals": [
    "소리가 생기고 매질을 통해 전달되는 과정을 설명할 수 있다.",
    "소리의 크기와 높낮이를 진폭과 진동수로 설명할 수 있다.",
    "파형을 보고 크기, 높낮이, 음색을 비교할 수 있다."
   ],
   "testPlan": {
    "mc": 3,
    "ox": 1,
    "short": 1
   },
   "review": {
    "status": "reviewed",
    "note": "Claude 작성 (2026-12-24). Gemini·GPT 검토(2026-12-24) 뒤 부모님이 정한 것만 고침."
   },
   "cards": [
    {
     "id": "s2-3-2-l2-c1",
     "title": "소리의 발생과 전달",
     "star": 2,
     "blocks": [
      {
       "type": "key",
       "star": true,
       "text": "**소리**: ==물체의 진동이 매질을 통해 퍼져 나가는 파동==이에요."
      },
      {
       "type": "figure",
       "src": "science/img/s2-3-2-sound-path.svg",
       "alt": "북을 치면 북의 가죽이 진동하고, 그 진동이 공기를 차례로 진동시키며 오른쪽으로 퍼져 나가 귀에 도착한다",
       "caption": "북소리가 귀까지 전달되는 과정"
      },
      {
       "type": "key",
       "star": true,
       "text": "소리는 공기뿐 아니라 **물**이나 **나무, 실** 같은 고체에서도 전달돼요. ==매질이 없는 곳에서는 전달되지 않아요==."
      },
      {
       "type": "tip",
       "kind": "이해",
       "title": "목에 손을 대 봐요",
       "text": "말을 할 때 목에 손을 대면 떨림이 느껴져요. 소리는 늘 **진동하는 물체**에서 시작돼요."
      },
      {
       "type": "mistake",
       "wrong": "우주에서도 큰 폭발은 소리로 들린다.",
       "right": "우주 공간에서는 소리가 전달되지 않는다.",
       "why": "우주 공간에는 소리를 전달할 공기 같은 매질이 거의 없어요."
      },
      {
       "type": "exam",
       "text": "유리 그릇 속의 **공기를 빼면서 소리를 듣는 실험**이 자주 나와요. 공기가 줄수록 소리가 작아져요."
      }
     ]
    },
    {
     "id": "s2-3-2-l2-c2",
     "title": "소리의 크기",
     "star": 3,
     "blocks": [
      {
       "type": "key",
       "star": false,
       "text": "**파형**: 소리가 진동하는 모습을 그래프로 나타낸 모양이에요. 소리 분석 앱으로 볼 수 있어요."
      },
      {
       "type": "figure",
       "src": "science/img/s2-3-2-loud.svg",
       "alt": "같은 시간 동안의 파형 두 개. 큰 소리의 파형은 진폭이 크고, 작은 소리의 파형은 진폭이 작다. 진동한 횟수는 같다",
       "caption": "큰 소리와 작은 소리의 파형"
      },
      {
       "type": "key",
       "star": true,
       "text": "**소리의 크기**는 ==진폭==이 정해요. ==진폭이 클수록 큰 소리==예요."
      },
      {
       "type": "key",
       "star": false,
       "text": "북을 세게 치면 가죽이 크게 진동해서 큰 소리가 나요. 소리의 크기는 **dB**(데시벨)로 나타내요."
      },
      {
       "type": "tip",
       "kind": "암기",
       "title": "크기는 폭, 높이는 수",
       "text": "소리의 **크기**는 진**폭**, 소리의 **높이**는 진동**수**가 정해요."
      },
      {
       "type": "mistake",
       "wrong": "큰 소리는 높은 소리다.",
       "right": "소리의 크기와 높낮이는 서로 다른 것이다.",
       "why": "큰북을 세게 치면 크지만 낮은 소리가 나고, 모깃소리는 작지만 높은 소리예요."
      }
     ]
    },
    {
     "id": "s2-3-2-l2-c3",
     "title": "소리의 높낮이",
     "star": 3,
     "blocks": [
      {
       "type": "figure",
       "src": "science/img/s2-3-2-pitch.svg",
       "alt": "같은 시간 동안의 파형 두 개. 높은 소리의 파형은 진동한 횟수가 많고, 낮은 소리의 파형은 진동한 횟수가 적다. 진폭은 같다",
       "caption": "높은 소리와 낮은 소리의 파형"
      },
      {
       "type": "key",
       "star": true,
       "text": "**소리의 높낮이**는 ==진동수==가 정해요. ==진동수가 클수록 높은 소리==예요."
      },
      {
       "type": "table",
       "head": [
        "악기",
        "높은 소리를 내려면"
       ],
       "rows": [
        [
         "기타",
         "줄을 짧게 잡거나, 가는 줄을 튕기거나, 줄을 팽팽하게 당겨요"
        ],
        [
         "실로폰",
         "짧은 막대를 쳐요"
        ],
        [
         "빨대 피리",
         "빨대를 짧게 잘라요"
        ]
       ]
      },
      {
       "type": "tip",
       "kind": "이해",
       "title": "짧고 가볍고 팽팽하면 빨라요",
       "text": "짧고 가볍고 팽팽할수록 **빨리 진동**해요. 빨리 진동하면 진동수가 커져서 높은 소리가 나요."
      },
      {
       "type": "mistake",
       "wrong": "기타 줄을 세게 튕기면 더 높은 소리가 난다.",
       "right": "세게 튕기면 더 큰 소리가 난다.",
       "why": "세게 튕기면 진폭이 커져요. 진동수는 거의 바뀌지 않아요."
      },
      {
       "type": "more",
       "title": "더 알아보기",
       "text": "사람은 진동수가 약 20 Hz에서 20000 Hz 사이인 소리를 들을 수 있어요. 이보다 진동수가 큰 소리를 초음파라고 해요. 박쥐는 초음파로 먹이를 찾고, 병원에서는 초음파로 몸속을 살펴요."
      }
     ]
    },
    {
     "id": "s2-3-2-l2-c4",
     "title": "음색과 세 요소 정리",
     "star": 3,
     "blocks": [
      {
       "type": "key",
       "star": true,
       "text": "**음색**(맵시): 소리마다 다른 느낌이에요. ==파형==이 다르면 음색이 달라요."
      },
      {
       "type": "figure",
       "src": "science/img/s2-3-2-timbre.svg",
       "alt": "소리굽쇠, 피아노, 바이올린의 파형. 같은 시간 동안 진동한 횟수와 진폭은 모두 같고, 물결의 모양만 서로 다르다",
       "caption": "세 악기의 파형"
      },
      {
       "type": "table",
       "head": [
        "소리의 세 요소",
        "정하는 것",
        "파형에서 보는 곳"
       ],
       "rows": [
        [
         "크기",
         "진폭",
         "물결의 높이"
        ],
        [
         "높낮이",
         "진동수",
         "같은 시간 동안 물결의 수"
        ],
        [
         "음색",
         "파형",
         "물결의 모양"
        ]
       ]
      },
      {
       "type": "tip",
       "kind": "암기",
       "title": "크폭 · 높수 · 색형",
       "text": "**크**기는 진**폭**, **높**낮이는 진동**수**, 음**색**은 파**형**이에요."
      },
      {
       "type": "mistake",
       "wrong": "피아노와 바이올린은 같은 음을 내도 높낮이가 달라서 구별된다.",
       "right": "높낮이는 같고 음색이 달라서 구별된다.",
       "why": "같은 음이면 진동수가 같아요. 파형이 달라서 다른 느낌으로 들려요."
      },
      {
       "type": "exam",
       "text": "**눈금이 같은 파형** 여러 개를 주고 큰 소리, 높은 소리, 음색이 다른 소리를 찾는 문제가 단골이에요."
      }
     ]
    }
   ],
   "questions": [
    {
     "type": "mc",
     "instruction": "그림은 네 소리 A~D의 파형이에요. A와 높낮이는 같고 크기는 더 큰 소리를 모두 고른 것을 고르세요.",
     "text": "",
     "figure": {
      "src": "science/img/s2-3-2-q-four.svg",
      "alt": "눈금이 같은 네 소리의 파형. A와 B는 진폭이 작고 C와 D는 진폭이 크다. 같은 시간 동안 A와 C는 두 번, B와 D는 네 번 진동한다"
     },
     "options": [
      "B",
      "C",
      "D",
      "B와 D",
      "C와 D"
     ],
     "answer": 1,
     "fixedOrder": true,
     "explanation": "높낮이가 같으려면 진동수가 같아야 하니 C예요. C는 A보다 진폭이 커서 더 큰 소리예요. D는 높낮이도 달라요.",
     "cardRef": "s2-3-2-l2-c2",
     "star": true,
     "id": "s2-3-2-l2-mc01"
    },
    {
     "type": "mc",
     "instruction": "그림은 네 소리 A~D의 파형이에요. <보기>에서 옳은 것만 있는 대로 고른 것을 고르세요.",
     "text": "",
     "figure": {
      "src": "science/img/s2-3-2-q-four.svg",
      "alt": "눈금이 같은 네 소리의 파형. A와 B는 진폭이 작고 C와 D는 진폭이 크다. 같은 시간 동안 A와 C는 두 번, B와 D는 네 번 진동한다"
     },
     "statements": [
      "ㄱ. B와 D는 높낮이가 같은 소리이다.",
      "ㄴ. A와 B는 크기가 같은 소리이다.",
      "ㄷ. 가장 낮고 가장 작은 소리는 D이다."
     ],
     "options": [
      "ㄱ",
      "ㄷ",
      "ㄱ, ㄴ",
      "ㄴ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
     ],
     "answer": 2,
     "fixedOrder": true,
     "explanation": "B와 D는 진동수가 같고, A와 B는 진폭이 같아요. ㄷ: 가장 낮고 작은 소리는 진동수와 진폭이 모두 작은 A예요.",
     "cardRef": "s2-3-2-l2-c3",
     "star": true,
     "id": "s2-3-2-l2-mc02"
    },
    {
     "type": "mc",
     "instruction": "그림은 두 악기로 낸 소리의 파형이에요. 두 소리에서 서로 다른 것을 고르세요.",
     "text": "",
     "figure": {
      "src": "science/img/s2-3-2-q-timbre.svg",
      "alt": "눈금이 같은 두 악기 소리의 파형 (가)와 (나). 같은 시간 동안 둘 다 네 번 진동하고 진폭도 같지만, 물결의 모양이 서로 다르다"
     },
     "options": [
      "음색",
      "소리의 크기",
      "소리의 높낮이",
      "진동수",
      "진폭"
     ],
     "answer": 0,
     "explanation": "물결의 높이(진폭)와 수(진동수)는 같아서 크기와 높낮이가 같아요. 물결의 모양(파형)이 다르니 음색이 달라요.",
     "cardRef": "s2-3-2-l2-c4",
     "star": true,
     "id": "s2-3-2-l2-mc03"
    },
    {
     "type": "mc",
     "instruction": "기타의 같은 줄을 처음에는 약하게, 다음에는 세게 튕겼어요. 소리의 변화로 옳은 것을 고르세요.",
     "text": "",
     "options": [
      "진폭이 커져 큰 소리가 난다.",
      "진폭이 커져 높은 소리가 난다.",
      "진동수가 커져 큰 소리가 난다.",
      "진동수가 커져 높은 소리가 난다.",
      "진동수가 작아져 낮은 소리가 난다."
     ],
     "answer": 0,
     "explanation": "세게 튕기면 줄이 크게 진동해 진폭이 커지고, 큰 소리가 나요. 높낮이는 거의 바뀌지 않아요.",
     "cardRef": "s2-3-2-l2-c2",
     "star": true,
     "id": "s2-3-2-l2-mc04"
    },
    {
     "type": "mc",
     "instruction": "그림처럼 시계가 울리는 유리 그릇에서 공기를 빼낼수록 소리가 점점 작게 들렸어요. 그 까닭으로 옳은 것을 고르세요.",
     "text": "",
     "figure": {
      "src": "science/img/s2-3-2-q-jar.svg",
      "alt": "유리 그릇 속에서 시계가 울리고 있고, 진공 펌프가 유리 그릇 속의 공기를 빼내고 있다"
     },
     "options": [
      "소리를 전달할 공기가 줄어들기 때문",
      "시계가 진동하지 않게 되기 때문",
      "소리의 진동수가 점점 커지기 때문",
      "유리 그릇이 빛을 막기 때문",
      "공기가 소리를 가로막고 있었기 때문"
     ],
     "answer": 0,
     "explanation": "시계는 계속 진동하지만, 그 진동을 전달할 공기가 줄어서 소리가 잘 전달되지 않아요.",
     "cardRef": "s2-3-2-l2-c1",
     "star": true,
     "id": "s2-3-2-l2-mc05"
    },
    {
     "type": "mc",
     "instruction": "길이만 다른 빨대 피리 여러 개를 같은 세기로 불었어요. 가장 높은 소리가 나는 것과 그 까닭을 바르게 짝 지은 것을 고르세요.",
     "text": "",
     "options": [
      "가장 짧은 것 – 진동수가 가장 크다",
      "가장 짧은 것 – 진폭이 가장 크다",
      "가장 긴 것 – 진동수가 가장 크다",
      "가장 긴 것 – 진폭이 가장 크다",
      "모두 같은 높낮이 – 부는 세기가 같다"
     ],
     "answer": 0,
     "explanation": "빨대가 짧을수록 빨리 진동해 진동수가 커져요. 진동수가 클수록 높은 소리가 나요.",
     "cardRef": "s2-3-2-l2-c3",
     "star": true,
     "id": "s2-3-2-l2-mc06"
    },
    {
     "type": "mc",
     "instruction": "소리의 세 요소와 그것을 정하는 것을 바르게 짝 지은 것을 고르세요.",
     "text": "",
     "options": [
      "크기 – 진폭, 높낮이 – 진동수, 음색 – 파형",
      "크기 – 진동수, 높낮이 – 진폭, 음색 – 파형",
      "크기 – 진폭, 높낮이 – 파형, 음색 – 진동수",
      "크기 – 파형, 높낮이 – 진동수, 음색 – 진폭",
      "크기 – 진동수, 높낮이 – 파형, 음색 – 진폭"
     ],
     "answer": 0,
     "explanation": "크기는 진폭, 높낮이는 진동수, 음색은 파형이 정해요. '크폭, 높수, 색형'으로 외워요.",
     "cardRef": "s2-3-2-l2-c4",
     "star": true,
     "id": "s2-3-2-l2-mc07"
    },
    {
     "type": "mc",
     "instruction": "소리에 대한 설명으로 옳은 것을 고르세요.",
     "text": "",
     "options": [
      "물체가 진동하면서 생긴다.",
      "공기 속에서만 전달된다.",
      "아무 물질이 없는 곳에서 가장 잘 전달된다.",
      "나무 같은 고체에서는 전달되지 않는다.",
      "전달될 때 공기가 귀까지 직접 옮겨 간다."
     ],
     "answer": 0,
     "explanation": "소리는 물체의 진동으로 생겨요. 기체·액체·고체에서 모두 전달되고, 매질은 제자리에서 진동만 해요.",
     "cardRef": "s2-3-2-l2-c1",
     "star": false,
     "id": "s2-3-2-l2-mc08"
    },
    {
     "type": "mc",
     "instruction": "소리 (가)는 소리 (나)보다 진폭은 크고 진동수는 작아요. (나)와 비교한 (가)의 소리로 옳은 것을 고르세요. (두 소리는 같은 악기로 냈어요.)",
     "text": "",
     "options": [
      "더 크고 더 낮은 소리",
      "더 크고 더 높은 소리",
      "더 작고 더 낮은 소리",
      "더 작고 더 높은 소리",
      "크기는 같고 더 낮은 소리"
     ],
     "answer": 0,
     "explanation": "진폭이 크니 더 큰 소리이고, 진동수가 작으니 더 낮은 소리예요.",
     "cardRef": "s2-3-2-l2-c3",
     "star": false,
     "id": "s2-3-2-l2-mc09"
    },
    {
     "type": "ox",
     "instruction": "맞으면 O, 틀리면 X를 고르세요.",
     "text": "소리는 물속에서도 전달된다.",
     "answer": true,
     "explanation": "물도 소리를 전달해요. 그래서 수중 발레 선수는 물속에서도 음악을 듣고 춤을 춰요.",
     "cardRef": "s2-3-2-l2-c1",
     "star": false,
     "id": "s2-3-2-l2-ox01"
    },
    {
     "type": "ox",
     "instruction": "맞으면 O, 틀리면 X를 고르세요.",
     "text": "진폭이 큰 소리일수록 높은 소리이다.",
     "answer": false,
     "explanation": "진폭은 소리의 크기를 정해요. 높낮이를 정하는 것은 진동수예요.",
     "cardRef": "s2-3-2-l2-c2",
     "star": true,
     "id": "s2-3-2-l2-ox02"
    },
    {
     "type": "ox",
     "instruction": "맞으면 O, 틀리면 X를 고르세요.",
     "text": "피아노의 '도' 건반을 약하게 칠 때와 세게 칠 때, 소리의 높낮이는 같다.",
     "answer": true,
     "explanation": "같은 건반이면 진동수가 같아 높낮이가 같아요. 세게 치면 진폭이 커져 소리만 커져요.",
     "cardRef": "s2-3-2-l2-c3",
     "star": false,
     "id": "s2-3-2-l2-ox03"
    },
    {
     "type": "short",
     "instruction": "빈칸에 알맞은 말을 쓰세요.",
     "text": "전화로 목소리만 듣고도 누구인지 알 수 있는 것은 사람마다 목소리의 ___이 다르기 때문이다. (소리의 세 요소 가운데 하나)",
     "answers": [
      "음색",
      "맵시",
      "소리맵시",
      "소리의맵시"
     ],
     "explanation": "사람마다 목소리의 파형이 달라서 음색이 달라요. 그래서 크기와 높낮이가 비슷해도 구별할 수 있어요.",
     "cardRef": "s2-3-2-l2-c4",
     "star": true,
     "id": "s2-3-2-l2-sa01"
    },
    {
     "type": "short",
     "instruction": "빈칸에 알맞은 말을 쓰세요.",
     "text": "텔레비전 소리를 작게 줄였다. 소리의 진폭과 진동수 가운데 작아진 것은 ___이다.",
     "answers": [
      "진폭"
     ],
     "explanation": "소리의 크기는 진폭이 정해요. 소리만 작게 줄이면 높낮이를 정하는 진동수는 그대로예요.",
     "cardRef": "s2-3-2-l2-c2",
     "star": true,
     "id": "s2-3-2-l2-sa02"
    },
    {
     "type": "short",
     "instruction": "빈칸에 알맞은 수를 쓰세요.",
     "text": "어떤 소리굽쇠는 3초 동안 1320번 진동한다. 이 소리굽쇠가 내는 소리의 진동수는 ___ Hz이다.",
     "answers": [
      "440",
      "440Hz"
     ],
     "explanation": "진동수는 1초 동안 진동한 횟수예요. 1320 ÷ 3 = 440이라 440 Hz예요.",
     "cardRef": "s2-3-2-l2-c3",
     "star": false,
     "id": "s2-3-2-l2-sa03"
    }
   ]
  },
  "s2-4-1-l1": {
   "id": "s2-4-1-l1",
   "subject": "science",
   "grade": "중2",
   "book": "과학2",
   "unit": {
    "id": "s2-4",
    "order": 4,
    "title": "물질의 구성"
   },
   "chapter": {
    "id": "s2-4-1",
    "order": 1,
    "title": "원소와 화합물"
   },
   "order": 1,
   "title": "원소와 화합물",
   "goals": [
    "원소와 화합물의 뜻을 말할 수 있다.",
    "물이 화합물이라는 것을 전기 분해 실험으로 설명할 수 있다.",
    "물질을 원소, 화합물, 혼합물로 구별할 수 있다."
   ],
   "testPlan": {
    "mc": 3,
    "ox": 1,
    "short": 1
   },
   "review": {
    "status": "reviewed",
    "note": "Claude 작성, Gemini·GPT 검토 (2026-12-27). 부모님이 정한 곳을 고침."
   },
   "cards": [
    {
     "id": "s2-4-1-l1-c1",
     "title": "원소",
     "star": 3,
     "blocks": [
      {
       "type": "key",
       "star": true,
       "text": "**원소**: ==더 이상 다른 물질로 분해되지 않는, 물질을 이루는 기본 성분==이에요."
      },
      {
       "type": "key",
       "star": false,
       "text": "세상의 모든 물질은 원소로 이루어져 있어요. 지금까지 알려진 원소는 **118가지**예요. 대부분 자연에서 찾았고, 나머지는 사람이 만들어 냈어요."
      },
      {
       "type": "table",
       "head": [
        "원소",
        "우리 주변에서 볼 수 있는 곳"
       ],
       "rows": [
        [
         "산소",
         "숨 쉴 때, 물건이 탈 때"
        ],
        [
         "철",
         "못, 자동차, 건물의 뼈대"
        ],
        [
         "구리",
         "전선, 동전"
        ],
        [
         "알루미늄",
         "포일, 음료수 캔"
        ],
        [
         "탄소",
         "연필심, 다이아몬드"
        ]
       ]
      },
      {
       "type": "tip",
       "kind": "이해",
       "title": "레고 블록을 떠올려요",
       "text": "블록 몇 종류로 집도 자동차도 만들 수 있어요. **원소**는 물질을 만드는 **블록의 종류**예요."
      },
      {
       "type": "mistake",
       "wrong": "물은 아주 흔하고 꼭 필요한 물질이니까 원소이다.",
       "right": "물은 원소가 아니다.",
       "why": "물은 수소와 산소로 분해돼요. 다른 물질로 나뉘면 원소가 아니에요."
      },
      {
       "type": "more",
       "title": "더 알아보기",
       "text": "원소는 **금속 원소**와 **비금속 원소**로 나누기도 해요. 철, 구리 같은 금속 원소는 반짝이고 열과 전기가 잘 통해요. 산소, 질소 같은 비금속 원소는 대부분 그렇지 않아요."
      }
     ]
    },
    {
     "id": "s2-4-1-l1-c2",
     "title": "화합물",
     "star": 3,
     "blocks": [
      {
       "type": "key",
       "star": true,
       "text": "**화합물**: ==두 종류 이상의 원소가 결합하여 만들어진 순물질==이에요."
      },
      {
       "type": "figure",
       "src": "science/img/s2-4-1-model.svg",
       "alt": "왼쪽 산소: 같은 산소 알갱이가 둘씩 붙어 있다. 오른쪽 물: 산소 알갱이 하나에 수소 알갱이 두 개가 붙어 있다",
       "caption": "산소(원소)와 물(화합물)"
      },
      {
       "type": "table",
       "head": [
        "화합물",
        "이루는 원소"
       ],
       "rows": [
        [
         "물",
         "수소, 산소"
        ],
        [
         "이산화 탄소",
         "탄소, 산소"
        ],
        [
         "염화 나트륨(소금의 주성분)",
         "염소, 나트륨"
        ],
        [
         "메테인(도시가스의 주성분)",
         "탄소, 수소"
        ],
        [
         "암모니아",
         "질소, 수소"
        ]
       ]
      },
      {
       "type": "key",
       "star": true,
       "text": "화합물은 ==그것을 이루는 원소와 성질이 전혀 달라요==. 잘 타는 수소와 불이 잘 붙게 돕는 산소가 결합하면, 불을 끄는 물이 돼요."
      },
      {
       "type": "tip",
       "kind": "구분",
       "title": "이름에 원소가 보여요",
       "text": "염화 **나트륨**은 염소와 나트륨, 이**산**화 **탄소**는 산소와 탄소예요. 이름에 원소가 둘 들어 있으면 화합물이에요."
      },
      {
       "type": "mistake",
       "wrong": "수소 기체와 산소 기체를 한 통에 섞으면 물이 된다.",
       "right": "섞기만 하면 두 기체의 혼합물이다.",
       "why": "물이 되려면 수소와 산소가 결합해서 새로운 물질로 바뀌어야 해요."
      }
     ]
    },
    {
     "id": "s2-4-1-l1-c3",
     "title": "물의 전기 분해",
     "star": 2,
     "blocks": [
      {
       "type": "key",
       "star": true,
       "text": "물에 전류를 흘려 주면 ==물이 수소 기체와 산소 기체로 분해돼요==. 그래서 물은 원소가 아니라 화합물이에요."
      },
      {
       "type": "figure",
       "src": "science/img/s2-4-1-electrolysis.svg",
       "alt": "물이 담긴 그릇에 거꾸로 세운 관 두 개가 있고 전지가 연결되어 있다. 전류가 흐르자 한쪽 관에는 수소 기체, 다른 쪽 관에는 산소 기체가 모였다",
       "caption": "물에 전류를 흘려 주는 장치"
      },
      {
       "type": "table",
       "head": [
        "모인 기체",
        "확인하는 방법"
       ],
       "rows": [
        [
         "수소",
         "불꽃을 대면 '퍽' 소리를 내며 타요"
        ],
        [
         "산소",
         "꺼져 가는 향불을 대면 불꽃이 다시 살아나요"
        ]
       ]
      },
      {
       "type": "tip",
       "kind": "암기",
       "title": "수퍽 산활활",
       "text": "**수**소는 **퍽**, **산**소는 **활활**! 산소는 자기가 타는 것이 아니라 다른 물질이 잘 타게 도와요."
      },
      {
       "type": "mistake",
       "wrong": "물을 끓이면 수소와 산소로 나뉜다.",
       "right": "물을 끓이면 수증기가 된다.",
       "why": "수증기도 물이에요. 상태만 바뀌었을 뿐 다른 물질로 분해된 것이 아니에요."
      },
      {
       "type": "exam",
       "text": "이 실험으로 **무엇을 알 수 있는지** 묻는 문제가 자주 나와요. 답은 '물은 수소와 산소로 이루어진 화합물'이에요."
      },
      {
       "type": "more",
       "title": "더 알아보기",
       "text": "순수한 물에는 전류가 거의 흐르지 않아서 황산 나트륨을 조금 녹여요. 모인 수소의 부피는 산소의 두 배쯤이에요."
      }
     ]
    },
    {
     "id": "s2-4-1-l1-c4",
     "title": "원소, 화합물, 혼합물 구별하기",
     "star": 3,
     "blocks": [
      {
       "type": "figure",
       "src": "science/img/s2-4-1-class.svg",
       "alt": "물질은 순물질과 혼합물로 나뉘고, 순물질은 다시 원소와 화합물로 나뉜다. 원소의 예는 금·구리·산소, 화합물의 예는 물·이산화 탄소, 혼합물의 예는 공기·바닷물이다",
       "caption": "물질의 분류"
      },
      {
       "type": "key",
       "star": true,
       "text": "**순물질**은 한 가지 물질로만 이루어진 물질이에요. ==원소와 화합물은 둘 다 순물질==이에요."
      },
      {
       "type": "table",
       "head": [
        "구분",
        "이루는 원소",
        "다른 물질로 분해"
       ],
       "rows": [
        [
         "원소",
         "한 종류",
         "안 돼요"
        ],
        [
         "화합물",
         "두 종류 이상",
         "돼요"
        ]
       ]
      },
      {
       "type": "tip",
       "kind": "구분",
       "title": "질문 두 개로 끝내요",
       "text": "① 여러 물질이 섞여 있나요? 그러면 **혼합물**. ② 다른 물질로 분해되나요? 되면 **화합물**, 안 되면 **원소**."
      },
      {
       "type": "mistake",
       "wrong": "공기에는 질소와 산소가 들어 있으니 화합물이다.",
       "right": "공기는 혼합물이다.",
       "why": "질소와 산소가 결합하지 않고 저마다의 성질을 지닌 채 섞여 있어요."
      },
      {
       "type": "exam",
       "text": "여러 물질을 주고 **원소끼리, 화합물끼리** 묶은 것을 고르는 문제가 단골이에요."
      }
     ]
    }
   ],
   "questions": [
    {
     "id": "s2-4-1-l1-mc01",
     "type": "mc",
     "instruction": "원소에 대한 설명으로 옳은 것을 고르세요.",
     "text": "",
     "options": [
      "더 이상 다른 물질로 분해되지 않는다.",
      "두 가지 이상의 물질이 섞여 있다.",
      "모두 사람이 만들어 낸 것이다.",
      "전류를 흘려 주면 언제나 다른 물질로 나뉜다.",
      "세상에는 물, 불, 흙, 공기의 네 가지뿐이다."
     ],
     "answer": 0,
     "explanation": "원소는 물질을 이루는 기본 성분이라서 다른 물질로 분해되지 않아요. 지금까지 118가지가 알려져 있고 대부분 자연에서 찾았어요.",
     "cardRef": "s2-4-1-l1-c1",
     "star": true
    },
    {
     "id": "s2-4-1-l1-mc02",
     "type": "mc",
     "instruction": "원소끼리만 짝 지은 것을 고르세요.",
     "text": "",
     "options": [
      "철, 헬륨",
      "물, 산소",
      "공기, 구리",
      "이산화 탄소, 금",
      "설탕, 알루미늄"
     ],
     "answer": 0,
     "explanation": "철과 헬륨은 다른 물질로 분해되지 않는 원소예요. 물·이산화 탄소·설탕은 화합물이고, 공기는 혼합물이에요.",
     "cardRef": "s2-4-1-l1-c4",
     "star": true
    },
    {
     "id": "s2-4-1-l1-mc03",
     "type": "mc",
     "instruction": "그림은 세 물질을 알갱이 모형으로 나타낸 거예요. 색이 다르면 원소의 종류가 달라요. <보기>에서 옳은 것만 있는 대로 고른 것을 고르세요.",
     "text": "",
     "figure": {
      "src": "science/img/s2-4-1-q-model.svg",
      "alt": "세 물질의 알갱이 모형. (가)는 같은 색 알갱이가 둘씩 붙어 있다. (나)는 회색 알갱이 하나에 빨간 알갱이 두 개가 붙은 것이 여러 개 있다. (다)는 파란 알갱이끼리 붙은 것과 빨간 알갱이끼리 붙은 것이 섞여 있다"
     },
     "statements": [
      "ㄱ. (가)는 원소이다.",
      "ㄴ. (나)는 화합물이다.",
      "ㄷ. (다)는 화합물이다."
     ],
     "options": [
      "ㄱ",
      "ㄷ",
      "ㄱ, ㄴ",
      "ㄴ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
     ],
     "answer": 2,
     "fixedOrder": true,
     "explanation": "(가)는 한 종류의 원소로만, (나)는 두 종류의 원소가 결합해 이루어졌어요. ㄷ: (다)는 두 물질이 결합하지 않고 섞여 있으니 혼합물이에요.",
     "cardRef": "s2-4-1-l1-c2",
     "star": true
    },
    {
     "id": "s2-4-1-l1-mc04",
     "type": "mc",
     "instruction": "화합물과 그것을 이루는 원소를 바르게 짝 지은 것을 고르세요.",
     "text": "",
     "options": [
      "이산화 탄소 – 탄소, 산소",
      "물 – 질소, 산소",
      "염화 나트륨 – 염소, 칼슘",
      "암모니아 – 탄소, 질소",
      "메테인 – 수소, 산소"
     ],
     "answer": 0,
     "explanation": "물은 수소와 산소, 염화 나트륨은 염소와 나트륨, 암모니아는 질소와 수소, 메테인은 탄소와 수소로 이루어져 있어요.",
     "cardRef": "s2-4-1-l1-c2",
     "star": true
    },
    {
     "id": "s2-4-1-l1-mc05",
     "type": "mc",
     "instruction": "그림처럼 물에 전류를 흘려 주었더니 두 기체가 모였어요. 확인해 보니 (가)는 수소, (나)는 산소였어요. 이 실험으로 알 수 있는 것을 고르세요.",
     "text": "",
     "figure": {
      "src": "science/img/s2-4-1-q-electrolysis.svg",
      "alt": "물이 담긴 그릇에 거꾸로 세운 관 두 개가 있고 전지가 연결되어 있다. 한쪽 관에는 기체 (가), 다른 쪽 관에는 기체 (나)가 모였다"
     },
     "options": [
      "물은 두 종류의 원소로 이루어진 화합물이다.",
      "물은 더 이상 분해되지 않는 원소이다.",
      "수소와 산소는 물이 분해되기 전의 화합물이다.",
      "물은 수소 기체와 산소 기체가 섞인 혼합물이다.",
      "물을 끓이기만 해도 수소와 산소로 나뉜다."
     ],
     "answer": 0,
     "explanation": "물이 수소와 산소로 분해되었으니 물은 원소가 아니라 화합물이에요. 물을 끓이면 수증기로 상태만 바뀌어요.",
     "cardRef": "s2-4-1-l1-c3",
     "star": true
    },
    {
     "id": "s2-4-1-l1-mc06",
     "type": "mc",
     "instruction": "그림은 물질을 세 가지로 나누는 과정이에요. (가)~(다)에 들어갈 물질을 차례대로 나타낸 것을 고르세요.",
     "text": "",
     "figure": {
      "src": "science/img/s2-4-1-q-flow.svg",
      "alt": "물질을 나누는 그림. 여러 물질이 섞여 있으면 (다)이다. 섞여 있지 않으면 다른 물질로 분해되는지 묻고, 분해되면 (나), 분해되지 않으면 (가)이다"
     },
     "options": [
      "구리, 물, 바닷물",
      "물, 구리, 바닷물",
      "바닷물, 물, 구리",
      "구리, 바닷물, 물",
      "물, 바닷물, 구리"
     ],
     "answer": 0,
     "explanation": "섞여 있는 (다)는 혼합물인 바닷물, 분해되는 (나)는 화합물인 물, 분해되지 않는 (가)는 원소인 구리예요.",
     "cardRef": "s2-4-1-l1-c4",
     "star": true
    },
    {
     "id": "s2-4-1-l1-mc07",
     "type": "mc",
     "instruction": "수소는 잘 타는 기체이고, 산소는 다른 물질이 잘 타게 돕는 기체예요. 그런데 수소와 산소가 결합한 물은 불을 끄는 데 써요. 이것으로 알 수 있는 것을 고르세요.",
     "text": "",
     "options": [
      "화합물은 그것을 이루는 원소와 성질이 다르다.",
      "화합물은 그것을 이루는 원소의 성질을 그대로 지닌다.",
      "물에는 수소와 산소가 들어 있지 않다.",
      "수소와 산소는 원소가 아니다.",
      "원소는 결합하면 모두 불을 끄는 물질이 된다."
     ],
     "answer": 0,
     "explanation": "원소가 결합해 화합물이 되면 원래 원소와는 다른 새로운 성질을 지녀요.",
     "cardRef": "s2-4-1-l1-c2",
     "star": false
    },
    {
     "id": "s2-4-1-l1-mc08",
     "type": "mc",
     "instruction": "공기를 화합물이 아니라 혼합물이라고 하는 까닭으로 옳은 것을 고르세요.",
     "text": "",
     "options": [
      "질소, 산소 등이 저마다의 성질을 지닌 채 섞여 있기 때문",
      "한 종류의 원소로만 이루어져 있기 때문",
      "눈에 보이지 않는 기체이기 때문",
      "질소와 산소가 결합해 새로운 물질이 되었기 때문",
      "더 이상 다른 물질로 나눌 수 없기 때문"
     ],
     "answer": 0,
     "explanation": "공기 속의 질소와 산소는 결합하지 않고 섞여 있어요. 그래서 산소는 공기 속에서도 물건이 타게 도와요.",
     "cardRef": "s2-4-1-l1-c4",
     "star": true
    },
    {
     "id": "s2-4-1-l1-mc09",
     "type": "mc",
     "instruction": "시험관에 모은 기체가 수소인지 알아보는 방법과 결과로 옳은 것을 고르세요.",
     "text": "",
     "options": [
      "불꽃을 대면 '퍽' 소리를 내며 탄다.",
      "꺼져 가는 향불을 대면 불꽃이 다시 살아난다.",
      "석회수에 통과시키면 뿌옇게 흐려진다.",
      "불꽃을 대면 아무 소리 없이 불꽃이 꺼진다.",
      "물에 넣으면 물이 파랗게 변한다."
     ],
     "answer": 0,
     "explanation": "수소는 불꽃을 대면 '퍽' 소리를 내며 타요. 향불이 다시 살아나는 것은 산소, 석회수가 흐려지는 것은 이산화 탄소예요.",
     "cardRef": "s2-4-1-l1-c3",
     "star": true
    },
    {
     "id": "s2-4-1-l1-ox01",
     "type": "ox",
     "instruction": "맞으면 O, 틀리면 X를 고르세요.",
     "text": "물은 수소와 산소로 분해되므로 원소가 아니다.",
     "answer": true,
     "explanation": "원소는 다른 물질로 분해되지 않아요. 물은 수소와 산소로 분해되는 화합물이에요.",
     "cardRef": "s2-4-1-l1-c1",
     "star": true
    },
    {
     "id": "s2-4-1-l1-ox02",
     "type": "ox",
     "instruction": "맞으면 O, 틀리면 X를 고르세요.",
     "text": "수소 기체와 산소 기체를 한 통에 섞어 놓기만 하면 화합물인 물이 된다.",
     "answer": false,
     "explanation": "섞기만 하면 두 기체의 혼합물이에요. 두 원소가 결합해야 물이 돼요.",
     "cardRef": "s2-4-1-l1-c2",
     "star": false
    },
    {
     "id": "s2-4-1-l1-ox03",
     "type": "ox",
     "instruction": "맞으면 O, 틀리면 X를 고르세요.",
     "text": "원소와 화합물은 모두 순물질이다.",
     "answer": true,
     "explanation": "원소와 화합물은 한 가지 물질로만 이루어진 순물질이에요. 두 가지 이상이 섞이면 혼합물이에요.",
     "cardRef": "s2-4-1-l1-c4",
     "star": true
    },
    {
     "id": "s2-4-1-l1-sa01",
     "type": "short",
     "instruction": "빈칸에 알맞은 말을 쓰세요.",
     "text": "더 이상 다른 물질로 분해되지 않는, 물질을 이루는 기본 성분을 ___(이)라고 한다.",
     "answers": [
      "원소"
     ],
     "explanation": "산소, 철, 구리처럼 물질을 이루는 기본 성분이 원소예요.",
     "cardRef": "s2-4-1-l1-c1",
     "star": true
    },
    {
     "id": "s2-4-1-l1-sa02",
     "type": "short",
     "instruction": "빈칸에 알맞은 말을 쓰세요.",
     "text": "두 종류 이상의 원소가 결합하여 만들어진 순물질을 ___(이)라고 한다.",
     "answers": [
      "화합물"
     ],
     "explanation": "물, 이산화 탄소, 염화 나트륨이 화합물이에요. 섞여 있기만 한 혼합물과 헷갈리지 마세요.",
     "cardRef": "s2-4-1-l1-c2",
     "star": true
    },
    {
     "id": "s2-4-1-l1-sa03",
     "type": "short",
     "instruction": "빈칸에 알맞은 말을 쓰세요.",
     "text": "소금의 주성분인 염화 나트륨은 나트륨과 ___이/가 결합한 화합물이다.",
     "answers": [
      "염소"
     ],
     "explanation": "'염화'는 염소와 결합했다는 뜻이에요. 염화 나트륨은 염소와 나트륨으로 이루어져 있어요.",
     "cardRef": "s2-4-1-l1-c2",
     "star": false
    }
   ]
  },
  "s2-4-1-l2": {
   "id": "s2-4-1-l2",
   "subject": "science",
   "grade": "중2",
   "book": "과학2",
   "unit": {
    "id": "s2-4",
    "order": 4,
    "title": "물질의 구성"
   },
   "chapter": {
    "id": "s2-4-1",
    "order": 1,
    "title": "원소와 화합물"
   },
   "order": 2,
   "title": "원소 기호와 화학식",
   "goals": [
    "원소를 원소 기호로 나타낼 수 있다.",
    "물질을 화학식으로 나타내고, 화학식의 뜻을 말할 수 있다.",
    "화학식을 보고 원소와 화합물을 구별할 수 있다."
   ],
   "testPlan": {
    "mc": 3,
    "ox": 1,
    "short": 1
   },
   "review": {
    "status": "reviewed",
    "note": "Claude 작성, Gemini·GPT 검토 (2026-12-27). 부모님이 정한 곳을 고침."
   },
   "cards": [
    {
     "id": "s2-4-1-l2-c1",
     "title": "원소 기호",
     "star": 3,
     "blocks": [
      {
       "type": "key",
       "star": true,
       "text": "**원소 기호**: 원소를 알파벳으로 간단히 나타낸 것이에요. 나라마다 말이 달라도 ==원소 기호는 전 세계가 똑같이 써요==."
      },
      {
       "type": "key",
       "star": true,
       "text": "원소 이름의 ==첫 글자를 대문자==로 써요. 첫 글자가 같은 원소가 있으면 ==뒤에서 고른 한 글자를 소문자==로 붙여요."
      },
      {
       "type": "figure",
       "src": "science/img/s2-4-1-symbol.svg",
       "alt": "탄소 Carbon은 C, 칼슘 Calcium은 Ca, 염소 Chlorine은 Cl, 구리 Cuprum은 Cu. 첫 글자는 대문자, 뒤에서 고른 한 글자는 소문자로 쓴다",
       "caption": "C로 시작하는 네 원소의 기호"
      },
      {
       "type": "tip",
       "kind": "구분",
       "title": "대문자 하나가 원소 하나",
       "text": "대문자가 몇 개인지 세면 원소가 몇 가지인지 알 수 있어요. **Co**는 코발트라는 원소 하나, **CO**는 탄소와 산소가 결합한 일산화 탄소예요."
      },
      {
       "type": "mistake",
       "wrong": "칼슘의 원소 기호는 CA이다.",
       "right": "칼슘의 원소 기호는 Ca이다.",
       "why": "두 번째 글자는 꼭 소문자로 써요."
      },
      {
       "type": "more",
       "title": "더 알아보기",
       "text": "원소 기호의 이름은 라틴어에서 온 것도 많아요. 구리는 라틴어 Cuprum에서 Cu, 철은 Ferrum에서 Fe가 되었어요."
      }
     ]
    },
    {
     "id": "s2-4-1-l2-c2",
     "title": "꼭 외울 원소 기호",
     "star": 3,
     "blocks": [
      {
       "type": "key",
       "star": true,
       "text": "화학식을 읽고 쓰려면 ==자주 나오는 원소의 기호==를 외워야 해요."
      },
      {
       "type": "table",
       "head": [
        "기호",
        "원소",
        "기호",
        "원소"
       ],
       "rows": [
        [
         "H",
         "수소",
         "Na",
         "나트륨"
        ],
        [
         "He",
         "헬륨",
         "Mg",
         "마그네슘"
        ],
        [
         "Li",
         "리튬",
         "Al",
         "알루미늄"
        ],
        [
         "C",
         "탄소",
         "Cl",
         "염소"
        ],
        [
         "N",
         "질소",
         "K",
         "칼륨"
        ],
        [
         "O",
         "산소",
         "Ca",
         "칼슘"
        ],
        [
         "F",
         "플루오린",
         "Fe",
         "철"
        ],
        [
         "Ne",
         "네온",
         "Cu",
         "구리"
        ]
       ]
      },
      {
       "type": "tip",
       "kind": "구분",
       "title": "첫 글자가 같은 것끼리 묶어요",
       "text": "**C** 탄소 · **Ca** 칼슘 · **Cl** 염소 · **Cu** 구리 / **N** 질소 · **Na** 나트륨 · **Ne** 네온 / **F** 플루오린 · **Fe** 철"
      },
      {
       "type": "mistake",
       "wrong": "칼륨의 원소 기호는 Ca이다.",
       "right": "칼륨은 K, 칼슘은 Ca이다.",
       "why": "이름이 비슷해서 가장 많이 틀려요. **칼륨은 K** 하나예요."
      },
      {
       "type": "exam",
       "text": "원소 이름과 기호를 **짝 지은 것**을 고르는 문제가 꼭 나와요. 칼륨·칼슘, 질소·나트륨을 조심해요."
      }
     ]
    },
    {
     "id": "s2-4-1-l2-c3",
     "title": "화학식",
     "star": 3,
     "blocks": [
      {
       "type": "key",
       "star": true,
       "text": "**화학식**: 물질을 이루는 ==원자의 종류는 원소 기호로, 개수는 작은 숫자로== 나타낸 것이에요. **원자**는 물질을 이루는 아주 작은 알갱이예요."
      },
      {
       "type": "figure",
       "src": "science/img/s2-4-1-formula.svg",
       "alt": "H₂O에서 H는 수소, O는 산소, 작은 숫자 2는 수소 원자의 수를 나타낸다. 산소는 1개라 숫자를 쓰지 않는다. 옆에는 산소 하나에 수소 두 개가 붙은 물 알갱이 모형이 있다",
       "caption": "물의 화학식 H₂O"
      },
      {
       "type": "key",
       "star": true,
       "text": "숫자는 ==원소 기호의 오른쪽 아래에 작게== 써요. 하나일 때는 숫자 1을 쓰지 않아요."
      },
      {
       "type": "table",
       "head": [
        "물질",
        "화학식",
        "이루는 원자"
       ],
       "rows": [
        [
         "산소",
         "O₂",
         "산소 2개"
        ],
        [
         "이산화 탄소",
         "CO₂",
         "탄소 1개, 산소 2개"
        ],
        [
         "암모니아",
         "NH₃",
         "질소 1개, 수소 3개"
        ],
        [
         "메테인",
         "CH₄",
         "탄소 1개, 수소 4개"
        ],
        [
         "염화 나트륨",
         "NaCl",
         "나트륨과 염소가 1 : 1"
        ]
       ]
      },
      {
       "type": "tip",
       "kind": "이해",
       "title": "숫자는 바로 앞 글자의 것",
       "text": "작은 숫자는 **바로 왼쪽에 있는 원소**의 개수예요. CO₂의 2는 탄소가 아니라 산소의 개수예요."
      },
      {
       "type": "mistake",
       "wrong": "NH₃에는 질소가 3개 있다.",
       "right": "질소 1개, 수소 3개가 있다.",
       "why": "3은 바로 앞에 있는 H의 개수예요."
      }
     ]
    },
    {
     "id": "s2-4-1-l2-c4",
     "title": "화학식으로 원소와 화합물 구별하기",
     "star": 3,
     "blocks": [
      {
       "type": "key",
       "star": true,
       "text": "화학식에 ==원소 기호가 한 종류이면 원소, 두 종류 이상이면 화합물==이에요."
      },
      {
       "type": "figure",
       "src": "science/img/s2-4-1-sort.svg",
       "alt": "원소 기호가 한 종류인 O₂, O₃, Fe, He는 원소이고, 두 종류 이상인 H₂O, CO₂, NaCl, CH₄는 화합물이다",
       "caption": "화학식으로 나눈 원소와 화합물"
      },
      {
       "type": "table",
       "head": [
        "지구 환경과 관계있는 물질",
        "화학식",
        "구분"
       ],
       "rows": [
        [
         "이산화 탄소 (온실 기체)",
         "CO₂",
         "화합물"
        ],
        [
         "메테인 (온실 기체)",
         "CH₄",
         "화합물"
        ],
        [
         "오존 (자외선을 막아 줘요)",
         "O₃",
         "원소"
        ],
        [
         "질소 (공기에 가장 많아요)",
         "N₂",
         "원소"
        ]
       ]
      },
      {
       "type": "tip",
       "kind": "구분",
       "title": "숫자 말고 글자를 봐요",
       "text": "O₂, O₃는 숫자가 있어도 **글자가 O 한 종류**라서 원소예요. NaCl은 숫자가 없어도 **Na와 Cl 두 종류**라서 화합물이에요."
      },
      {
       "type": "mistake",
       "wrong": "O₂는 산소가 2개이니까 화합물이다.",
       "right": "O₂는 원소이다.",
       "why": "개수가 아니라 원소의 종류를 세요. 산소 한 종류뿐이에요."
      },
      {
       "type": "exam",
       "text": "화학식 여러 개를 주고 **화합물만 모두 고르는** 문제가 단골이에요."
      }
     ]
    }
   ],
   "questions": [
    {
     "id": "s2-4-1-l2-mc01",
     "type": "mc",
     "instruction": "원소 기호를 쓰는 방법으로 옳은 것을 고르세요.",
     "text": "",
     "options": [
      "두 글자로 쓸 때 두 번째 글자는 소문자로 쓴다.",
      "모든 원소를 두 글자로 쓴다.",
      "두 글자로 쓸 때는 둘 다 대문자로 쓴다.",
      "나라마다 서로 다른 기호를 쓴다.",
      "원소의 이름과 관계없이 순서대로 A, B, C를 붙인다."
     ],
     "answer": 0,
     "explanation": "첫 글자는 대문자, 두 번째 글자는 소문자로 써요. 원소 기호는 전 세계가 똑같이 써요.",
     "cardRef": "s2-4-1-l2-c1",
     "star": true
    },
    {
     "id": "s2-4-1-l2-mc02",
     "type": "mc",
     "instruction": "원소와 원소 기호를 바르게 짝 지은 것을 고르세요.",
     "text": "",
     "options": [
      "구리 – Cu",
      "칼륨 – Ca",
      "나트륨 – N",
      "철 – F",
      "염소 – C"
     ],
     "answer": 0,
     "explanation": "칼륨은 K, 나트륨은 Na, 철은 Fe, 염소는 Cl이에요. Ca는 칼슘, N은 질소, F는 플루오린, C는 탄소예요.",
     "cardRef": "s2-4-1-l2-c2",
     "star": true
    },
    {
     "id": "s2-4-1-l2-mc03",
     "type": "mc",
     "instruction": "암모니아의 화학식은 NH₃예요. <보기>에서 옳은 것만 있는 대로 고른 것을 고르세요.",
     "text": "",
     "statements": [
      "ㄱ. 질소와 수소로 이루어져 있다.",
      "ㄴ. 질소 원자가 3개 있다.",
      "ㄷ. 수소 원자가 3개 있다."
     ],
     "options": [
      "ㄱ",
      "ㄴ",
      "ㄱ, ㄷ",
      "ㄴ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
     ],
     "answer": 2,
     "fixedOrder": true,
     "explanation": "N은 질소, H는 수소예요. 작은 숫자 3은 바로 앞에 있는 수소의 개수라서 수소 원자가 3개예요. ㄴ: 질소 원자는 1개라 숫자를 쓰지 않았어요.",
     "cardRef": "s2-4-1-l2-c3",
     "star": true
    },
    {
     "id": "s2-4-1-l2-mc04",
     "type": "mc",
     "instruction": "그림은 어떤 물질의 알갱이 하나를 나타낸 모형이에요. 이 물질의 화학식을 고르세요.",
     "text": "",
     "figure": {
      "src": "science/img/s2-4-1-q-ball.svg",
      "alt": "검은 공 하나의 양쪽에 빨간 공이 하나씩 붙어 있다. 검은 공은 탄소 원자, 빨간 공은 산소 원자이다"
     },
     "options": [
      "CO₂",
      "C₂O",
      "CO",
      "C₂O₂",
      "Co₂"
     ],
     "answer": 0,
     "explanation": "탄소 원자 1개와 산소 원자 2개가 결합했으니 CO₂예요. 하나일 때는 숫자를 쓰지 않아요. Co는 코발트라는 다른 원소예요.",
     "cardRef": "s2-4-1-l2-c3",
     "star": true
    },
    {
     "id": "s2-4-1-l2-mc05",
     "type": "mc",
     "instruction": "이산화 탄소와 메테인은 지구를 덥게 하는 온실 기체예요. 두 물질의 화학식을 차례대로 나타낸 것을 고르세요.",
     "text": "",
     "options": [
      "CO₂, CH₄",
      "CO, CH₄",
      "CO₂, NH₃",
      "O₂, CH₄",
      "CH₄, CO₂"
     ],
     "answer": 0,
     "explanation": "이산화 탄소는 탄소 1개와 산소 2개라서 CO₂, 메테인은 탄소 1개와 수소 4개라서 CH₄예요.",
     "cardRef": "s2-4-1-l2-c3",
     "star": false
    },
    {
     "id": "s2-4-1-l2-mc06",
     "type": "mc",
     "instruction": "표는 네 물질의 화학식이에요. 원소만 있는 대로 고른 것을 고르세요.",
     "text": "",
     "figure": {
      "src": "science/img/s2-4-1-q-four.svg",
      "alt": "네 물질의 화학식 표. (가)는 O₃, (나)는 CO₂, (다)는 NH₃, (라)는 Cu이다"
     },
     "options": [
      "(가), (라)",
      "(라)",
      "(가), (나)",
      "(나), (다)",
      "(가), (나), (다)"
     ],
     "answer": 0,
     "explanation": "O₃와 Cu는 원소 기호가 한 종류뿐이라 원소예요. CO₂와 NH₃는 두 종류의 원소가 결합한 화합물이에요.",
     "cardRef": "s2-4-1-l2-c4",
     "star": true
    },
    {
     "id": "s2-4-1-l2-mc07",
     "type": "mc",
     "instruction": "Co와 CO에 대한 설명으로 옳은 것을 고르세요.",
     "text": "",
     "options": [
      "Co는 원소이고, CO는 두 원소가 결합한 화합물이다.",
      "Co와 CO는 같은 물질을 나타낸다.",
      "Co와 CO는 모두 원소이다.",
      "Co는 화합물이고, CO는 원소이다.",
      "Co와 CO는 모두 탄소와 산소로 이루어져 있다."
     ],
     "answer": 0,
     "explanation": "Co는 대문자가 하나이니 코발트라는 원소 하나예요. CO는 대문자가 둘이니 탄소(C)와 산소(O)가 결합한 일산화 탄소예요.",
     "cardRef": "s2-4-1-l2-c1",
     "star": false
    },
    {
     "id": "s2-4-1-l2-mc08",
     "type": "mc",
     "instruction": "포도당의 화학식은 C₆H₁₂O₆예요. 포도당을 이루는 원소는 모두 몇 가지인지 고르세요.",
     "text": "",
     "options": [
      "1가지",
      "3가지",
      "6가지",
      "12가지",
      "24가지"
     ],
     "answer": 1,
     "fixedOrder": true,
     "explanation": "원소의 종류는 글자로 세요. 탄소(C), 수소(H), 산소(O)의 3가지예요. 24는 원자의 개수를 모두 더한 수예요.",
     "cardRef": "s2-4-1-l2-c3",
     "star": false
    },
    {
     "id": "s2-4-1-l2-mc09",
     "type": "mc",
     "instruction": "어떤 영양제의 성분표에 Ca, Mg, Fe라고 적혀 있어요. 세 원소의 이름을 차례대로 나타낸 것을 고르세요.",
     "text": "",
     "options": [
      "칼슘, 마그네슘, 철",
      "칼륨, 마그네슘, 철",
      "칼슘, 나트륨, 구리",
      "탄소, 마그네슘, 플루오린",
      "칼슘, 알루미늄, 철"
     ],
     "answer": 0,
     "explanation": "Ca는 칼슘, Mg는 마그네슘, Fe는 철이에요. 칼륨은 K, 플루오린은 F예요.",
     "cardRef": "s2-4-1-l2-c2",
     "star": true
    },
    {
     "id": "s2-4-1-l2-ox01",
     "type": "ox",
     "instruction": "맞으면 O, 틀리면 X를 고르세요.",
     "text": "산소의 화학식 O₂에는 숫자 2가 있으므로 산소는 화합물이다.",
     "answer": false,
     "explanation": "숫자는 원자의 개수예요. 원소 기호가 O 한 종류뿐이니 산소는 원소예요.",
     "cardRef": "s2-4-1-l2-c4",
     "star": true
    },
    {
     "id": "s2-4-1-l2-ox02",
     "type": "ox",
     "instruction": "맞으면 O, 틀리면 X를 고르세요.",
     "text": "염소의 원소 기호는 CL이라고 쓴다.",
     "answer": false,
     "explanation": "두 번째 글자는 소문자로 써야 해요. 염소의 원소 기호는 Cl이에요.",
     "cardRef": "s2-4-1-l2-c1",
     "star": true
    },
    {
     "id": "s2-4-1-l2-ox03",
     "type": "ox",
     "instruction": "맞으면 O, 틀리면 X를 고르세요.",
     "text": "화학식에서 원자의 수가 1개이면 숫자 1을 쓰지 않는다.",
     "answer": true,
     "explanation": "물 H₂O에서 산소는 1개라서 숫자를 쓰지 않았어요.",
     "cardRef": "s2-4-1-l2-c3",
     "star": false
    },
    {
     "id": "s2-4-1-l2-sa01",
     "type": "short",
     "instruction": "빈칸에 알맞은 말을 쓰세요.",
     "text": "원소 기호 K가 나타내는 원소의 이름은 ___이다.",
     "answers": [
      "칼륨",
      "포타슘"
     ],
     "explanation": "K는 칼륨이에요. 이름이 비슷한 칼슘은 Ca예요.",
     "cardRef": "s2-4-1-l2-c2",
     "star": true
    },
    {
     "id": "s2-4-1-l2-sa02",
     "type": "short",
     "instruction": "빈칸에 알맞은 말을 쓰세요.",
     "text": "도시가스의 주성분인 메테인(CH₄)은 탄소와 ___(으)로 이루어진 화합물이다.",
     "answers": [
      "수소"
     ],
     "explanation": "C는 탄소, H는 수소예요. 탄소 원자 1개에 수소 원자 4개가 결합했어요.",
     "cardRef": "s2-4-1-l2-c3",
     "star": false
    },
    {
     "id": "s2-4-1-l2-sa03",
     "type": "short",
     "instruction": "빈칸에 알맞은 수를 쓰세요.",
     "text": "물의 화학식은 H₂O이다. 물 알갱이 하나에 들어 있는 수소 원자는 모두 ___개이다.",
     "answers": [
      "2",
      "2개",
      "두",
      "둘"
     ],
     "explanation": "작은 숫자 2는 바로 앞에 있는 수소(H)의 개수예요. 산소는 1개예요.",
     "cardRef": "s2-4-1-l2-c3",
     "star": true
    }
   ]
  },
  "s2-4-2-l1": {
   "id": "s2-4-2-l1",
   "subject": "science",
   "grade": "중2",
   "book": "과학2",
   "unit": {
    "id": "s2-4",
    "order": 4,
    "title": "물질의 구성"
   },
   "chapter": {
    "id": "s2-4-2",
    "order": 2,
    "title": "물질의 구성 입자"
   },
   "order": 1,
   "title": "원자와 원자 모형",
   "goals": [
    "원자를 이루는 입자와 그 전하를 말할 수 있다.",
    "원자가 전기적으로 중성인 까닭을 설명할 수 있다.",
    "양성자 수에 따라 원소의 종류가 달라짐을 모형으로 설명할 수 있다."
   ],
   "testPlan": {
    "mc": 3,
    "ox": 1,
    "short": 1
   },
   "review": {
    "status": "reviewed",
    "note": "Claude 작성, Gemini·GPT 검토 (2026-12-27). 부모님이 정한 곳을 고침."
   },
   "cards": [
    {
     "id": "s2-4-2-l1-c1",
     "title": "원자의 구조",
     "star": 3,
     "blocks": [
      {
       "type": "key",
       "star": true,
       "text": "**원자**: ==물질을 이루는 기본 입자==예요. 아주 작아서 눈으로 볼 수 없으니 **모형**으로 나타내요."
      },
      {
       "type": "key",
       "star": true,
       "text": "원자는 가운데의 **원자핵**과 그 둘레에서 움직이는 **전자**로 이루어져 있어요. ==원자핵은 양성자와 중성자==가 모인 거예요."
      },
      {
       "type": "figure",
       "src": "science/img/s2-4-2-atom.svg",
       "alt": "헬륨 원자의 모형. 가운데에 아주 작은 원자핵이 있고 그 둘레에 (−)전하를 띠는 전자 두 개가 있다. 원자핵을 크게 보면 (+)전하를 띠는 양성자 두 개와 전하가 없는 중성자 두 개가 모여 있다",
       "caption": "헬륨 원자의 모형"
      },
      {
       "type": "table",
       "head": [
        "입자",
        "전하",
        "있는 곳"
       ],
       "rows": [
        [
         "양성자",
         "(+)전하",
         "원자핵"
        ],
        [
         "중성자",
         "없음",
         "원자핵"
        ],
        [
         "전자",
         "(−)전하",
         "원자핵 둘레"
        ]
       ]
      },
      {
       "type": "tip",
       "kind": "암기",
       "title": "이름에 답이 있어요",
       "text": "**양**성자는 양(+), **중성**자는 중성(전하 없음), 전자는 (−)예요."
      },
      {
       "type": "mistake",
       "wrong": "원자핵은 원자를 거의 다 채울 만큼 크다.",
       "right": "원자핵은 원자에 비해 아주 작다.",
       "why": "모형에서는 잘 보이게 크게 그렸을 뿐이에요. 원자가 야구장만 하다면 원자핵은 작은 구슬만 해요."
      },
      {
       "type": "more",
       "title": "더 알아보기",
       "text": "양성자와 중성자는 전자보다 훨씬 무거워요. 그래서 원자핵은 아주 작지만 원자 질량의 대부분을 차지해요. 수소의 원자핵은 대부분 중성자 없이 양성자 1개로만 되어 있어요."
      }
     ]
    },
    {
     "id": "s2-4-2-l1-c2",
     "title": "원자는 전기적으로 중성",
     "star": 3,
     "blocks": [
      {
       "type": "key",
       "star": true,
       "text": "원자는 ==양성자의 수와 전자의 수가 같아요==. (+)전하량과 (−)전하량이 같아서 ==전기적으로 중성==이에요."
      },
      {
       "type": "formula",
       "text": "원자의 양성자 수 = 전자 수",
       "unit": ""
      },
      {
       "type": "figure",
       "src": "science/img/s2-4-2-neutral.svg",
       "alt": "리튬 원자의 모형. 원자핵의 전하량은 +3이고 둘레에 전자가 3개 있어 전자의 전하량은 −3이다. 모두 더하면 0이라서 전기를 띠지 않는다",
       "caption": "리튬 원자의 전하량"
      },
      {
       "type": "key",
       "star": false,
       "text": "양성자 1개의 전하량을 +1, 전자 1개의 전하량을 −1로 나타내요. 그래서 원자핵의 전하량은 **양성자 수**만큼 (+)예요."
      },
      {
       "type": "tip",
       "kind": "이해",
       "title": "시소처럼 균형이 맞아요",
       "text": "(+) 3개와 (−) 3개가 시소의 양쪽에 앉아 **딱 균형**이 맞은 거예요. 둘을 더하면 0이에요."
      },
      {
       "type": "mistake",
       "wrong": "원자에는 전하를 띠는 입자가 하나도 없어서 중성이다.",
       "right": "(+)전하량과 (−)전하량이 같아서 중성이다.",
       "why": "양성자와 전자는 전하를 띠어요. 서로 크기가 같아 원자 전체로는 0이 되는 거예요."
      },
      {
       "type": "exam",
       "text": "**원자핵의 전하량이나 전자 수** 가운데 하나만 주고 나머지를 구하는 표가 단골이에요."
      }
     ]
    },
    {
     "id": "s2-4-2-l1-c3",
     "title": "원소의 종류를 정하는 양성자",
     "star": 3,
     "blocks": [
      {
       "type": "key",
       "star": true,
       "text": "==원소의 종류는 양성자의 수가 정해요==. 양성자 수가 다르면 다른 원소의 원자예요."
      },
      {
       "type": "figure",
       "src": "science/img/s2-4-2-models.svg",
       "alt": "네 원자의 모형. 수소는 양성자 1개와 전자 1개, 헬륨은 2개와 2개, 리튬은 3개와 3개, 탄소는 6개와 6개이다",
       "caption": "네 가지 원자의 모형"
      },
      {
       "type": "table",
       "head": [
        "원자",
        "양성자 수",
        "전자 수"
       ],
       "rows": [
        [
         "수소",
         "1",
         "1"
        ],
        [
         "탄소",
         "6",
         "6"
        ],
        [
         "질소",
         "7",
         "7"
        ],
        [
         "산소",
         "8",
         "8"
        ],
        [
         "나트륨",
         "11",
         "11"
        ]
       ]
      },
      {
       "type": "tip",
       "kind": "이해",
       "title": "양성자 수는 주민등록번호",
       "text": "사람마다 번호가 다르듯, 원소마다 **양성자 수**가 달라요. 양성자가 6개면 무조건 탄소예요."
      },
      {
       "type": "mistake",
       "wrong": "모든 원자는 양성자를 같은 수만큼 가지고 있다.",
       "right": "원소마다 양성자의 수가 다르다.",
       "why": "양성자는 어느 원자에 있든 똑같은 입자예요. 달라지는 것은 개수예요."
      },
      {
       "type": "exam",
       "text": "원자 모형을 주고 **원자핵의 전하량과 전자 수를 맞추는** 문제가 자주 나와요. 양성자 수부터 세요."
      }
     ]
    },
    {
     "id": "s2-4-2-l1-c4",
     "title": "원소와 원자의 차이",
     "star": 2,
     "blocks": [
      {
       "type": "key",
       "star": true,
       "text": "**원소**는 물질을 이루는 ==성분의 종류==이고, **원자**는 물질을 이루는 ==알갱이 하나하나==예요."
      },
      {
       "type": "figure",
       "src": "science/img/s2-4-2-count.svg",
       "alt": "물 알갱이 하나의 모형. 원소의 종류로 세면 수소와 산소 2가지이고, 원자의 개수로 세면 수소 2개와 산소 1개로 모두 3개이다",
       "caption": "물 알갱이 하나를 원소와 원자로 세기"
      },
      {
       "type": "tip",
       "kind": "구분",
       "title": "'가지'와 '개'로 구분해요",
       "text": "**~가지**로 세면 원소, **~개**로 세면 원자예요. 물은 원소 2가지, 원자 3개예요."
      },
      {
       "type": "mistake",
       "wrong": "물 알갱이 하나는 원소 3개로 이루어져 있다.",
       "right": "원소 2가지, 원자 3개로 이루어져 있다.",
       "why": "원소는 종류를 뜻해서 개수로 세지 않아요."
      },
      {
       "type": "exam",
       "text": "빈칸에 **원소와 원자** 가운데 알맞은 말을 고르는 문제가 나와요. 개수가 보이면 원자예요."
      }
     ]
    }
   ],
   "questions": [
    {
     "id": "s2-4-2-l1-mc01",
     "type": "mc",
     "instruction": "그림은 원자의 모형이에요. 입자 A, B, C의 이름을 차례대로 나타낸 것을 고르세요.",
     "text": "",
     "figure": {
      "src": "science/img/s2-4-2-q-atom.svg",
      "alt": "원자의 모형. A는 가운데 둘레에 있고 (−) 표시가 있는 입자, B는 가운데에 모여 있고 (+) 표시가 있는 입자, C는 가운데에 모여 있고 아무 표시가 없는 입자이다"
     },
     "options": [
      "전자, 양성자, 중성자",
      "전자, 중성자, 양성자",
      "양성자, 전자, 중성자",
      "중성자, 양성자, 전자",
      "양성자, 중성자, 전자"
     ],
     "answer": 0,
     "explanation": "둘레에 있는 (−) 입자는 전자예요. 가운데 모인 것 가운데 (+)는 양성자, 전하가 없는 것은 중성자예요.",
     "cardRef": "s2-4-2-l1-c1",
     "star": true
    },
    {
     "id": "s2-4-2-l1-mc02",
     "type": "mc",
     "instruction": "그림은 원자의 모형이에요. <보기>에서 옳은 것만 있는 대로 고른 것을 고르세요.",
     "text": "",
     "figure": {
      "src": "science/img/s2-4-2-q-atom.svg",
      "alt": "원자의 모형. A는 가운데 둘레에 있고 (−) 표시가 있는 입자, B는 가운데에 모여 있고 (+) 표시가 있는 입자, C는 가운데에 모여 있고 아무 표시가 없는 입자이다"
     },
     "statements": [
      "ㄱ. A는 (−)전하를 띤다.",
      "ㄴ. B와 C가 모여 원자핵을 이룬다.",
      "ㄷ. C는 (+)전하를 띤다."
     ],
     "options": [
      "ㄱ",
      "ㄷ",
      "ㄱ, ㄴ",
      "ㄴ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
     ],
     "answer": 2,
     "fixedOrder": true,
     "explanation": "A는 (−)전하를 띠는 전자예요. B(양성자)와 C(중성자)가 모여 원자핵을 이뤄요. ㄷ: C는 전하를 띠지 않는 중성자예요.",
     "cardRef": "s2-4-2-l1-c1",
     "star": true
    },
    {
     "id": "s2-4-2-l1-mc03",
     "type": "mc",
     "instruction": "원자가 전기를 띠지 않는 까닭으로 옳은 것을 고르세요.",
     "text": "",
     "options": [
      "양성자의 (+)전하량과 전자의 (−)전하량이 같기 때문",
      "원자를 이루는 입자가 모두 전하를 띠지 않기 때문",
      "양성자의 수와 중성자의 수가 언제나 같기 때문",
      "전자가 원자핵보다 훨씬 가볍기 때문",
      "원자핵이 전하를 띠지 않기 때문"
     ],
     "answer": 0,
     "explanation": "원자는 양성자 수와 전자 수가 같아서 (+)전하량과 (−)전하량을 더하면 0이에요.",
     "cardRef": "s2-4-2-l1-c2",
     "star": true
    },
    {
     "id": "s2-4-2-l1-mc04",
     "type": "mc",
     "instruction": "표는 두 원자 (가)와 (나)에 대한 거예요. ㉠과 ㉡에 알맞은 것을 차례대로 나타낸 것을 고르세요.",
     "text": "",
     "figure": {
      "src": "science/img/s2-4-2-q-charge.svg",
      "alt": "두 원자의 표. (가)는 원자핵의 전하량이 +4이고 전자 수가 ㉠이다. (나)는 원자핵의 전하량이 ㉡이고 전자 수가 9개이다"
     },
     "options": [
      "4개, +9",
      "4개, −9",
      "8개, +9",
      "4개, +5",
      "5개, +4"
     ],
     "answer": 0,
     "explanation": "원자는 양성자 수와 전자 수가 같아요. 전하량이 +4이면 전자는 4개, 전자가 9개이면 원자핵의 전하량은 +9예요.",
     "cardRef": "s2-4-2-l1-c2",
     "star": true
    },
    {
     "id": "s2-4-2-l1-mc05",
     "type": "mc",
     "instruction": "그림은 전자를 아직 그리지 않은 원자의 모형이에요. 모형을 완성하려면 전자를 몇 개 그려야 하는지 고르세요.",
     "text": "",
     "figure": {
      "src": "science/img/s2-4-2-q-fill.svg",
      "alt": "원자의 모형. 가운데 원자핵에 +7이라고 적혀 있고, 둘레의 전자는 아직 그리지 않았다"
     },
     "options": [
      "1개",
      "6개",
      "7개",
      "8개",
      "14개"
     ],
     "answer": 2,
     "fixedOrder": true,
     "explanation": "원자핵의 전하량이 +7이니 양성자가 7개예요. 원자는 중성이라서 전자도 7개를 그려야 해요.",
     "cardRef": "s2-4-2-l1-c3",
     "star": true
    },
    {
     "id": "s2-4-2-l1-mc06",
     "type": "mc",
     "instruction": "원소의 종류를 정하는 것을 고르세요.",
     "text": "",
     "options": [
      "양성자의 수",
      "원자핵의 색깔",
      "전자가 있는 자리",
      "원자가 있는 곳의 온도",
      "물질에 들어 있는 원자의 개수"
     ],
     "answer": 0,
     "explanation": "양성자의 수가 다르면 다른 원소예요. 양성자가 6개이면 탄소, 8개이면 산소예요.",
     "cardRef": "s2-4-2-l1-c3",
     "star": true
    },
    {
     "id": "s2-4-2-l1-mc07",
     "type": "mc",
     "instruction": "물 알갱이 하나는 H₂O로 나타내요. 물 알갱이 하나에 대한 설명으로 옳은 것을 고르세요.",
     "text": "",
     "options": [
      "원소 2가지, 원자 3개로 이루어져 있다.",
      "원소 3가지, 원자 2개로 이루어져 있다.",
      "원소 2가지, 원자 2개로 이루어져 있다.",
      "원소 1가지, 원자 3개로 이루어져 있다.",
      "원소 3가지, 원자 3개로 이루어져 있다."
     ],
     "answer": 0,
     "explanation": "종류로 세면 수소와 산소의 2가지 원소예요. 알갱이로 세면 수소 2개와 산소 1개로 원자 3개예요.",
     "cardRef": "s2-4-2-l1-c4",
     "star": true
    },
    {
     "id": "s2-4-2-l1-mc08",
     "type": "mc",
     "instruction": "원자핵에 대한 설명으로 옳은 것을 고르세요.",
     "text": "",
     "options": [
      "(+)전하를 띠고 원자의 중심에 있다.",
      "(−)전하를 띠고 전자의 둘레를 돈다.",
      "원자를 거의 다 채울 만큼 크다.",
      "전자와 중성자가 모여 이루어져 있다.",
      "모든 원자에서 전하량이 같다."
     ],
     "answer": 0,
     "explanation": "원자핵은 양성자 때문에 (+)전하를 띠고 원자의 중심에 있어요. 크기는 원자에 비해 아주 작아요.",
     "cardRef": "s2-4-2-l1-c1",
     "star": false
    },
    {
     "id": "s2-4-2-l1-mc09",
     "type": "mc",
     "instruction": "원자 A, B, C의 양성자 수는 각각 1개, 8개, 11개예요. 이에 대한 설명으로 옳은 것을 고르세요.",
     "text": "",
     "options": [
      "A, B, C는 서로 다른 원소의 원자이다.",
      "A에는 전자가 없다.",
      "B는 원자 전체가 (+)전하를 띤다.",
      "C의 전자는 8개이다.",
      "세 원자의 원자핵은 전하량이 모두 같다."
     ],
     "answer": 0,
     "explanation": "양성자 수가 모두 다르니 서로 다른 원소예요. 전자 수도 1개, 8개, 11개이고, 원자는 모두 중성이에요.",
     "cardRef": "s2-4-2-l1-c3",
     "star": false
    },
    {
     "id": "s2-4-2-l1-ox01",
     "type": "ox",
     "instruction": "맞으면 O, 틀리면 X를 고르세요.",
     "text": "중성자는 (−)전하를 띤다.",
     "answer": false,
     "explanation": "중성자는 전하를 띠지 않아요. (−)전하를 띠는 것은 전자예요.",
     "cardRef": "s2-4-2-l1-c1",
     "star": true
    },
    {
     "id": "s2-4-2-l1-ox02",
     "type": "ox",
     "instruction": "맞으면 O, 틀리면 X를 고르세요.",
     "text": "양성자가 6개인 탄소 원자에는 전자도 6개 있다.",
     "answer": true,
     "explanation": "원자는 양성자 수와 전자 수가 같아서 전기적으로 중성이에요.",
     "cardRef": "s2-4-2-l1-c2",
     "star": true
    },
    {
     "id": "s2-4-2-l1-ox03",
     "type": "ox",
     "instruction": "맞으면 O, 틀리면 X를 고르세요.",
     "text": "원소는 물질을 이루는 성분의 종류를 뜻하므로 '가지'로 센다.",
     "answer": true,
     "explanation": "원소는 종류라서 가지로, 원자는 알갱이라서 개로 세요.",
     "cardRef": "s2-4-2-l1-c4",
     "star": false
    },
    {
     "id": "s2-4-2-l1-sa01",
     "type": "short",
     "instruction": "빈칸에 알맞은 말을 쓰세요.",
     "text": "원자의 중심에 있으며 (+)전하를 띠는 부분을 ___(이)라고 한다.",
     "answers": [
      "원자핵",
      "핵"
     ],
     "explanation": "원자핵은 양성자와 중성자로 이루어져 있고, 양성자 때문에 (+)전하를 띠어요.",
     "cardRef": "s2-4-2-l1-c1",
     "star": true
    },
    {
     "id": "s2-4-2-l1-sa02",
     "type": "short",
     "instruction": "빈칸에 알맞은 말을 쓰세요.",
     "text": "헬륨 원자의 원자핵에는 (+)전하를 띠는 양성자와, 전하를 띠지 않는 ___이/가 들어 있다.",
     "answers": [
      "중성자"
     ],
     "explanation": "전하를 띠지 않는 입자는 중성자예요. 이름의 '중성'이 전하가 없다는 뜻이에요.",
     "cardRef": "s2-4-2-l1-c1",
     "star": true
    },
    {
     "id": "s2-4-2-l1-sa03",
     "type": "short",
     "instruction": "빈칸에 알맞은 말을 쓰세요.",
     "text": "원자핵 둘레에서 움직이며 (−)전하를 띠는 입자를 ___(이)라고 한다.",
     "answers": [
      "전자"
     ],
     "explanation": "전자는 (−)전하를 띠고 원자핵보다 훨씬 가벼워요.",
     "cardRef": "s2-4-2-l1-c1",
     "star": true
    }
   ]
  },
  "s2-4-2-l4": {
   "id": "s2-4-2-l4",
   "subject": "science",
   "grade": "중2",
   "book": "과학2",
   "unit": {
    "id": "s2-4",
    "order": 4,
    "title": "물질의 구성"
   },
   "chapter": {
    "id": "s2-4-2",
    "order": 2,
    "title": "물질의 구성 입자"
   },
   "order": 2,
   "title": "주기율표와 원소의 성질",
   "goals": [
    "원자 번호와 양성자 수의 관계를 말할 수 있다.",
    "주기율표에서 주기와 족을 구별할 수 있다.",
    "주기율표에서 성질이 비슷한 원소를 찾을 수 있다."
   ],
   "testPlan": {
    "mc": 3,
    "ox": 1,
    "short": 1
   },
   "review": {
    "status": "reviewed",
    "note": "Claude 작성, Gemini·GPT 검토 (2026-12-27). 부모님이 정한 곳을 고침."
   },
   "cards": [
    {
     "id": "s2-4-2-l4-c1",
     "title": "주기율표와 원자 번호",
     "star": 3,
     "blocks": [
      {
       "type": "key",
       "star": true,
       "text": "**원자 번호**: 원소마다 붙인 번호로, ==양성자의 수와 같아요==."
      },
      {
       "type": "formula",
       "text": "원자 번호 = 양성자 수",
       "unit": ""
      },
      {
       "type": "key",
       "star": true,
       "text": "**주기율표**: 원소를 ==원자 번호 순서대로== 늘어놓되, 성질이 비슷한 원소가 같은 세로줄에 오도록 만든 표예요."
      },
      {
       "type": "figure",
       "src": "science/img/s2-4-2-ptable.svg",
       "alt": "원자 번호 1번 수소부터 20번 칼슘까지의 주기율표. 가로로 1주기부터 4주기, 세로로 1족, 2족, 13족부터 18족까지 있다. 칸마다 원자 번호, 원소 기호, 이름이 적혀 있다",
       "caption": "원자 번호 1~20번의 주기율표"
      },
      {
       "type": "tip",
       "kind": "암기",
       "title": "20번까지 이렇게 외워요",
       "text": "**수헬리베 붕탄질산 플네나마 알규인황 염아칼칼**. 네 글자씩 끊어서 노래처럼 불러 봐요."
      },
      {
       "type": "mistake",
       "wrong": "주기율표는 원소를 가나다 순서로 늘어놓은 표이다.",
       "right": "원자 번호(양성자 수) 순서로 늘어놓은 표이다.",
       "why": "왼쪽에서 오른쪽으로 갈수록 양성자가 하나씩 늘어나요."
      },
      {
       "type": "exam",
       "text": "원자 번호를 주고 **양성자 수와 전자 수**를 묻는 문제가 나와요. 원자라면 셋이 모두 같아요."
      }
     ]
    },
    {
     "id": "s2-4-2-l4-c2",
     "title": "주기와 족",
     "star": 3,
     "blocks": [
      {
       "type": "key",
       "star": true,
       "text": "**주기**: 주기율표의 ==가로줄==이에요. 1주기부터 7주기까지 있어요."
      },
      {
       "type": "key",
       "star": true,
       "text": "**족**: 주기율표의 ==세로줄==이에요. 1족부터 18족까지 있어요. ==같은 족 원소는 화학적 성질이 비슷해요==."
      },
      {
       "type": "figure",
       "src": "science/img/s2-4-2-rows.svg",
       "alt": "1번부터 20번까지의 주기율표. 나트륨부터 아르곤까지 3주기 가로줄은 파란색, 플루오린과 염소가 있는 17족 세로줄은 주황색으로 칠했다. 가로줄은 주기, 세로줄은 족이다",
       "caption": "3주기(파란색)와 17족(주황색)"
      },
      {
       "type": "tip",
       "kind": "암기",
       "title": "가주세족",
       "text": "**가**로줄은 **주**기, **세**로줄은 **족**! 가족은 닮았으니, 같은 **족**끼리 성질이 비슷해요."
      },
      {
       "type": "mistake",
       "wrong": "바로 옆 칸에 있는 원소끼리 성질이 가장 비슷하다.",
       "right": "같은 세로줄에 있는 원소끼리 성질이 비슷하다.",
       "why": "나트륨은 옆에 있는 마그네슘보다 위아래에 있는 리튬, 칼륨과 더 닮았어요."
      },
      {
       "type": "exam",
       "text": "이름을 가린 주기율표에 A, B, C를 적고 **성질이 비슷한 것끼리** 고르는 문제가 단골이에요."
      }
     ]
    },
    {
     "id": "s2-4-2-l4-c3",
     "title": "1족 원소: 리튬, 나트륨, 칼륨",
     "star": 2,
     "blocks": [
      {
       "type": "key",
       "star": true,
       "text": "리튬(Li), 나트륨(Na), 칼륨(K)은 모두 **1족** 원소예요. ==물과 만나면 반응해서 수소 기체를 만들어요==."
      },
      {
       "type": "figure",
       "src": "science/img/s2-4-2-group1.svg",
       "alt": "물이 든 그릇 세 개에 리튬, 나트륨, 칼륨을 하나씩 넣은 모습. 세 금속이 모두 물 위에 떠서 기체 방울을 내고 있다",
       "caption": "물에 넣은 리튬, 나트륨, 칼륨"
      },
      {
       "type": "key",
       "star": false,
       "text": "세 원소는 모두 실온에서 고체인 금속이고, 물에 넣었을 때의 변화가 비슷해요. 같은 족이라서 성질이 닮은 거예요."
      },
      {
       "type": "tip",
       "kind": "이해",
       "title": "하나를 알면 셋을 알아요",
       "text": "나트륨이 물과 반응하는 것을 보았다면, 같은 줄의 **리튬과 칼륨도** 그럴 거라고 짐작할 수 있어요. 이것이 주기율표의 힘이에요."
      },
      {
       "type": "mistake",
       "wrong": "수소도 1족에 있으니 나트륨과 성질이 비슷하다.",
       "right": "수소는 1족에 있지만 성질이 다르다.",
       "why": "수소는 기체이고 비금속이에요. 1족에서 수소만 예외라고 기억해요."
      },
      {
       "type": "more",
       "title": "더 알아보기",
       "text": "수소를 뺀 1족 원소를 **알칼리 금속**이라고 불러요. 물과 아주 활발하게 반응해서 위험하니 선생님과 함께하는 실험에서만 다뤄요."
      }
     ]
    },
    {
     "id": "s2-4-2-l4-c4",
     "title": "18족 원소: 헬륨, 네온, 아르곤",
     "star": 2,
     "blocks": [
      {
       "type": "key",
       "star": true,
       "text": "헬륨(He), 네온(Ne), 아르곤(Ar)은 모두 **18족** 원소예요. ==매우 안정해서 다른 물질과 거의 반응하지 않아요==."
      },
      {
       "type": "figure",
       "src": "science/img/s2-4-2-noble.svg",
       "alt": "헬륨을 넣은 풍선, 네온사인, 아르곤을 넣은 전구",
       "caption": "18족 원소의 쓰임"
      },
      {
       "type": "table",
       "head": [
        "원소",
        "쓰는 곳",
        "까닭"
       ],
       "rows": [
        [
         "헬륨",
         "풍선, 비행선",
         "가볍고 불이 붙지 않아요"
        ],
        [
         "네온",
         "네온사인",
         "전기를 흘리면 빛을 내요"
        ],
        [
         "아르곤",
         "전구 속",
         "뜨거운 필라멘트와 반응하지 않아요"
        ]
       ]
      },
      {
       "type": "tip",
       "kind": "이해",
       "title": "혼자 있어도 편한 원소",
       "text": "18족 원소는 다른 원소와 어울리지 않고 **혼자서도 안정**해요. 그래서 반응하면 안 되는 곳에 써요."
      },
      {
       "type": "mistake",
       "wrong": "풍선에 헬륨을 넣는 까닭은 헬륨이 잘 타기 때문이다.",
       "right": "헬륨이 가볍고 불이 붙지 않기 때문이다.",
       "why": "잘 타는 것은 수소예요. 예전에 수소를 넣은 비행선이 불탄 사고가 있었어요."
      },
      {
       "type": "more",
       "title": "더 알아보기",
       "text": "18족 원소는 다른 물질과 잘 반응하지 않아서 **비활성 기체**라고도 불러요."
      }
     ]
    }
   ],
   "questions": [
    {
     "id": "s2-4-2-l4-mc01",
     "type": "mc",
     "instruction": "그림은 이름을 가린 주기율표예요. 원소 A~E 가운데 화학적 성질이 가장 비슷한 두 원소를 고르세요.",
     "text": "",
     "figure": {
      "src": "science/img/s2-4-2-q-ptable.svg",
      "alt": "이름을 가린 주기율표. A는 2주기 1족, B는 3주기 1족, C는 3주기 17족, D는 1주기 18족, E는 2주기 14족에 있다"
     },
     "options": [
      "A와 B",
      "A와 E",
      "B와 C",
      "C와 D",
      "D와 E"
     ],
     "answer": 0,
     "explanation": "같은 족(세로줄) 원소끼리 성질이 비슷해요. A와 B가 함께 1족에 있어요. A와 E, B와 C는 같은 주기(가로줄)예요.",
     "cardRef": "s2-4-2-l4-c2",
     "star": true
    },
    {
     "id": "s2-4-2-l4-mc02",
     "type": "mc",
     "instruction": "그림은 이름을 가린 주기율표예요. <보기>에서 옳은 것만 있는 대로 고른 것을 고르세요.",
     "text": "",
     "figure": {
      "src": "science/img/s2-4-2-q-ptable.svg",
      "alt": "이름을 가린 주기율표. A는 2주기 1족, B는 3주기 1족, C는 3주기 17족, D는 1주기 18족, E는 2주기 14족에 있다"
     },
     "statements": [
      "ㄱ. A는 2주기 1족 원소이다.",
      "ㄴ. B와 C는 같은 주기의 원소이다.",
      "ㄷ. 원자 번호는 D가 E보다 크다."
     ],
     "options": [
      "ㄱ",
      "ㄷ",
      "ㄱ, ㄴ",
      "ㄴ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
     ],
     "answer": 2,
     "fixedOrder": true,
     "explanation": "A는 2주기 1족이고, B와 C는 함께 3주기에 있어요. ㄷ: 원자 번호는 위쪽 줄부터 차례로 커지니 1주기인 D가 2주기인 E보다 작아요.",
     "cardRef": "s2-4-2-l4-c2",
     "star": true
    },
    {
     "id": "s2-4-2-l4-mc03",
     "type": "mc",
     "instruction": "주기율표에서 원소를 늘어놓은 순서를 정하는 것을 고르세요.",
     "text": "",
     "options": [
      "양성자의 수",
      "발견된 순서",
      "원소 이름의 가나다 순서",
      "지구에 많이 있는 순서",
      "원소 기호의 알파벳 순서"
     ],
     "answer": 0,
     "explanation": "주기율표는 원자 번호 순서로 늘어놓은 표예요. 원자 번호는 양성자의 수와 같아요.",
     "cardRef": "s2-4-2-l4-c1",
     "star": true
    },
    {
     "id": "s2-4-2-l4-mc04",
     "type": "mc",
     "instruction": "나트륨(Na)과 화학적 성질이 가장 비슷한 원소를 고르세요.",
     "text": "",
     "options": [
      "칼륨(K)",
      "마그네슘(Mg)",
      "네온(Ne)",
      "염소(Cl)",
      "산소(O)"
     ],
     "answer": 0,
     "explanation": "칼륨은 나트륨과 같은 1족 원소라 성질이 비슷해요. 마그네슘과 염소는 같은 3주기이지만 족이 달라요.",
     "cardRef": "s2-4-2-l4-c3",
     "star": true
    },
    {
     "id": "s2-4-2-l4-mc05",
     "type": "mc",
     "instruction": "리튬, 나트륨, 칼륨에 대해 <보기>에서 옳은 것만 있는 대로 고른 것을 고르세요.",
     "text": "",
     "statements": [
      "ㄱ. 물에 넣으면 반응하여 기체가 생긴다.",
      "ㄴ. 물에 넣었을 때 생기는 기체는 산소이다.",
      "ㄷ. 주기율표에서 같은 세로줄에 있다."
     ],
     "options": [
      "ㄱ",
      "ㄴ",
      "ㄱ, ㄷ",
      "ㄴ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
     ],
     "answer": 2,
     "fixedOrder": true,
     "explanation": "세 원소는 모두 1족이라 성질이 비슷해요. 물과 반응하면 기체가 생겨요. ㄴ: 이때 생기는 기체는 산소가 아니라 수소예요.",
     "cardRef": "s2-4-2-l4-c3",
     "star": true
    },
    {
     "id": "s2-4-2-l4-mc06",
     "type": "mc",
     "instruction": "비행선에 수소 대신 헬륨을 넣는 까닭으로 가장 알맞은 것을 고르세요.",
     "text": "",
     "options": [
      "헬륨은 다른 물질과 거의 반응하지 않아 불이 붙지 않기 때문",
      "헬륨은 수소보다 더 잘 타기 때문",
      "헬륨은 공기보다 무거워 천천히 뜨기 때문",
      "헬륨은 물과 만나면 수소를 만들기 때문",
      "헬륨은 색깔이 있어 새는 곳을 찾기 쉽기 때문"
     ],
     "answer": 0,
     "explanation": "헬륨은 18족 원소라 안정해서 불이 붙지 않아요. 수소도 가볍지만 불이 잘 붙어 위험해요.",
     "cardRef": "s2-4-2-l4-c4",
     "star": true
    },
    {
     "id": "s2-4-2-l4-mc07",
     "type": "mc",
     "instruction": "다른 물질과 거의 반응하지 않는 18족 원소끼리만 묶은 것을 고르세요.",
     "text": "",
     "options": [
      "헬륨, 네온, 아르곤",
      "리튬, 나트륨, 칼륨",
      "수소, 헬륨, 리튬",
      "탄소, 질소, 산소",
      "플루오린, 염소, 아르곤"
     ],
     "answer": 0,
     "explanation": "헬륨, 네온, 아르곤은 18족 원소예요. 리튬, 나트륨, 칼륨은 물과 잘 반응하는 1족 원소예요.",
     "cardRef": "s2-4-2-l4-c4",
     "star": true
    },
    {
     "id": "s2-4-2-l4-mc08",
     "type": "mc",
     "instruction": "마그네슘의 원자 번호는 12예요. 마그네슘 원자에 대한 설명으로 옳은 것을 고르세요.",
     "text": "",
     "options": [
      "양성자와 전자가 각각 12개이다.",
      "양성자와 전자를 더하면 12개이다.",
      "양성자는 12개이고 전자는 없다.",
      "주기율표에서 12족에 있다.",
      "원자핵의 전하량은 −12이다."
     ],
     "answer": 0,
     "explanation": "원자 번호는 양성자의 수와 같아요. 원자는 중성이라 전자도 12개예요. 마그네슘은 2족 원소예요.",
     "cardRef": "s2-4-2-l4-c1",
     "star": true
    },
    {
     "id": "s2-4-2-l4-mc09",
     "type": "mc",
     "instruction": "그림은 주기율표의 일부예요. 빈칸 ㉠에 있는 원소에 대한 설명으로 옳은 것을 고르세요.",
     "text": "",
     "figure": {
      "src": "science/img/s2-4-2-q-part.svg",
      "alt": "주기율표의 일부. 윗줄은 왼쪽부터 6번 탄소, 7번 질소, 8번 ㉠이고, 아랫줄은 왼쪽부터 14번 규소, 15번 인, 16번 황이다"
     },
     "options": [
      "양성자가 8개이고, 황(S)과 화학적 성질이 비슷하다.",
      "양성자가 8개이고, 질소(N)와 같은 족이다.",
      "양성자가 7개이고, 인(P)과 화학적 성질이 비슷하다.",
      "양성자가 16개이고, 황(S)과 같은 원소이다.",
      "양성자가 15개이고, 질소(N)와 같은 주기이다."
     ],
     "answer": 0,
     "explanation": "㉠의 원자 번호는 8이니 양성자가 8개인 산소예요. 같은 세로줄(족)에 있는 황과 성질이 비슷해요.",
     "cardRef": "s2-4-2-l4-c2",
     "star": false
    },
    {
     "id": "s2-4-2-l4-ox01",
     "type": "ox",
     "instruction": "맞으면 O, 틀리면 X를 고르세요.",
     "text": "주기율표의 가로줄을 족이라고 한다.",
     "answer": false,
     "explanation": "가로줄은 주기, 세로줄은 족이에요. '가주세족'으로 외워요.",
     "cardRef": "s2-4-2-l4-c2",
     "star": true
    },
    {
     "id": "s2-4-2-l4-ox02",
     "type": "ox",
     "instruction": "맞으면 O, 틀리면 X를 고르세요.",
     "text": "수소는 1족에 있지만 나트륨이나 칼륨과 화학적 성질이 비슷하지 않다.",
     "answer": true,
     "explanation": "수소는 비금속인 기체예요. 나트륨과 칼륨은 금속이라 성질이 달라요.",
     "cardRef": "s2-4-2-l4-c3",
     "star": false
    },
    {
     "id": "s2-4-2-l4-ox03",
     "type": "ox",
     "instruction": "맞으면 O, 틀리면 X를 고르세요.",
     "text": "네온은 물과 활발하게 반응하여 수소 기체를 만든다.",
     "answer": false,
     "explanation": "네온은 18족 원소라 다른 물질과 거의 반응하지 않아요. 물과 반응하는 것은 리튬, 나트륨 같은 1족 원소예요.",
     "cardRef": "s2-4-2-l4-c4",
     "star": true
    },
    {
     "id": "s2-4-2-l4-sa01",
     "type": "short",
     "instruction": "빈칸에 알맞은 말을 쓰세요.",
     "text": "주기율표의 세로줄을 ___(이)라고 하며, 같은 세로줄에 있는 원소끼리는 화학적 성질이 비슷하다.",
     "answers": [
      "족"
     ],
     "explanation": "세로줄은 족, 가로줄은 주기예요. 같은 족은 가족처럼 닮았어요.",
     "cardRef": "s2-4-2-l4-c2",
     "star": true
    },
    {
     "id": "s2-4-2-l4-sa02",
     "type": "short",
     "instruction": "빈칸에 알맞은 수를 쓰세요.",
     "text": "칼슘의 원자 번호는 20이다. 칼슘 원자의 원자핵에 들어 있는 양성자는 모두 ___개이다.",
     "answers": [
      "20",
      "20개",
      "스무"
     ],
     "explanation": "원자 번호는 양성자의 수와 같아요. 그래서 양성자가 20개예요.",
     "cardRef": "s2-4-2-l4-c1",
     "star": true
    },
    {
     "id": "s2-4-2-l4-sa03",
     "type": "short",
     "instruction": "빈칸에 알맞은 말을 쓰세요.",
     "text": "리튬, 나트륨, 칼륨을 각각 물에 넣으면 공통으로 ___ 기체가 생긴다.",
     "answers": [
      "수소"
     ],
     "explanation": "1족 원소인 세 금속은 물과 반응해서 수소 기체를 만들어요. 불꽃을 대면 '퍽' 소리가 나요.",
     "cardRef": "s2-4-2-l4-c3",
     "star": true
    }
   ]
  },
  "s2-4-2-l2": {
   "id": "s2-4-2-l2",
   "subject": "science",
   "grade": "중2",
   "book": "과학2",
   "unit": {
    "id": "s2-4",
    "order": 4,
    "title": "물질의 구성"
   },
   "chapter": {
    "id": "s2-4-2",
    "order": 2,
    "title": "물질의 구성 입자"
   },
   "order": 3,
   "title": "분자와 화학식",
   "goals": [
    "분자의 뜻을 말할 수 있다.",
    "분자를 모형과 화학식으로 나타낼 수 있다.",
    "물질을 이루는 입자가 원자, 분자, 이온으로 존재함을 말할 수 있다."
   ],
   "testPlan": {
    "mc": 3,
    "ox": 1,
    "short": 1
   },
   "review": {
    "status": "reviewed",
    "note": "Claude 작성, Gemini·GPT 검토 (2026-12-27). 부모님이 정한 곳을 고침."
   },
   "cards": [
    {
     "id": "s2-4-2-l2-c1",
     "title": "분자",
     "star": 3,
     "blocks": [
      {
       "type": "key",
       "star": true,
       "text": "**분자**: ==독립된 입자로 존재하면서 물질의 성질을 나타내는 가장 작은 입자==예요."
      },
      {
       "type": "key",
       "star": false,
       "text": "분자는 대부분 **원자가 몇 개씩 결합해서** 만들어져요. 산소 원자 2개가 결합하면 산소 분자가 돼요."
      },
      {
       "type": "figure",
       "src": "science/img/s2-4-2-split.svg",
       "alt": "왼쪽은 산소 원자 두 개가 붙은 산소 분자로, 산소의 성질이 있다. 오른쪽은 산소 원자 두 개로 떼어 놓은 모습으로, 산소의 성질을 잃는다",
       "caption": "산소 분자와 산소 원자"
      },
      {
       "type": "key",
       "star": true,
       "text": "분자를 원자로 나누면 ==원래 물질의 성질을 잃어요==."
      },
      {
       "type": "tip",
       "kind": "이해",
       "title": "낱글자와 낱말",
       "text": "**원자**가 낱글자라면 **분자**는 낱말이에요. '나'와 '무'가 모여야 비로소 '나무'라는 뜻이 생기고, 떼어 놓으면 그 뜻이 사라져요."
      },
      {
       "type": "mistake",
       "wrong": "물 분자를 쪼개면 더 작은 물이 된다.",
       "right": "수소 원자와 산소 원자로 나뉘어 물이 아니게 된다.",
       "why": "분자는 물질의 성질을 지닌 가장 작은 입자예요. 더 나누면 그 물질이 아니에요."
      }
     ]
    },
    {
     "id": "s2-4-2-l2-c2",
     "title": "분자를 모형과 화학식으로 나타내기",
     "star": 3,
     "blocks": [
      {
       "type": "key",
       "star": true,
       "text": "분자를 이루는 ==원자의 종류와 개수==를 화학식으로 나타내요."
      },
      {
       "type": "figure",
       "src": "science/img/s2-4-2-molecules.svg",
       "alt": "여섯 가지 분자의 모형. 수소 H₂는 수소 원자 2개, 산소 O₂는 산소 원자 2개, 물 H₂O는 산소 1개에 수소 2개, 이산화 탄소 CO₂는 탄소 1개에 산소 2개, 암모니아 NH₃는 질소 1개에 수소 3개, 메테인 CH₄는 탄소 1개에 수소 4개가 붙어 있다",
       "caption": "여섯 가지 분자의 모형과 화학식"
      },
      {
       "type": "table",
       "head": [
        "분자",
        "화학식",
        "원자의 종류와 개수",
        "원자는 모두"
       ],
       "rows": [
        [
         "수소",
         "H₂",
         "수소 2개",
         "2개"
        ],
        [
         "물",
         "H₂O",
         "수소 2개, 산소 1개",
         "3개"
        ],
        [
         "이산화 탄소",
         "CO₂",
         "탄소 1개, 산소 2개",
         "3개"
        ],
        [
         "암모니아",
         "NH₃",
         "질소 1개, 수소 3개",
         "4개"
        ],
        [
         "메테인",
         "CH₄",
         "탄소 1개, 수소 4개",
         "5개"
        ]
       ]
      },
      {
       "type": "tip",
       "kind": "구분",
       "title": "숨은 1을 더해요",
       "text": "숫자가 없는 원소는 **1개**예요. CH₄는 C 1개 + H 4개 = **5개**. 원자의 수를 셀 때 숨은 1을 빠뜨리지 마세요."
      },
      {
       "type": "mistake",
       "wrong": "NH₃ 분자 하나는 원자 3개로 이루어져 있다.",
       "right": "원자 4개로 이루어져 있다.",
       "why": "질소 1개와 수소 3개를 모두 더해야 해요."
      },
      {
       "type": "exam",
       "text": "분자 모형을 보고 **화학식 쓰기**, 화학식을 보고 **원자의 수 세기**가 단골이에요."
      }
     ]
    },
    {
     "id": "s2-4-2-l2-c3",
     "title": "같은 원소, 다른 분자",
     "star": 2,
     "blocks": [
      {
       "type": "key",
       "star": true,
       "text": "이루는 원소가 같아도 ==원자의 개수가 다르면 서로 다른 물질==이에요."
      },
      {
       "type": "figure",
       "src": "science/img/s2-4-2-coco2.svg",
       "alt": "일산화 탄소 CO는 탄소 원자 1개와 산소 원자 1개, 이산화 탄소 CO₂는 탄소 원자 1개와 산소 원자 2개로 이루어져 있다. 일산화 탄소는 들이마시면 아주 위험하고, 이산화 탄소는 탄산음료에 들어 있다",
       "caption": "일산화 탄소와 이산화 탄소"
      },
      {
       "type": "table",
       "head": [
        "이루는 원소",
        "분자",
        "특징"
       ],
       "rows": [
        [
         "탄소, 산소",
         "일산화 탄소 CO",
         "연료가 덜 탈 때 생기는 위험한 기체"
        ],
        [
         "탄소, 산소",
         "이산화 탄소 CO₂",
         "탄산음료와 드라이아이스를 만드는 물질"
        ],
        [
         "수소, 산소",
         "물 H₂O",
         "마시는 물"
        ],
        [
         "수소, 산소",
         "과산화 수소 H₂O₂",
         "상처를 소독하는 약의 재료"
        ]
       ]
      },
      {
       "type": "tip",
       "kind": "이해",
       "title": "숫자 하나로 다른 물질",
       "text": "H₂O는 마실 수 있지만 H₂O₂는 마시면 안 돼요. 화학식의 **작은 숫자 하나**가 물질을 바꿔 놓아요."
      },
      {
       "type": "mistake",
       "wrong": "산소(O₂)와 오존(O₃)은 같은 원소로 이루어졌으니 같은 물질이다.",
       "right": "서로 다른 물질이다.",
       "why": "분자를 이루는 산소 원자의 개수가 달라서 성질도 달라요."
      },
      {
       "type": "more",
       "title": "더 알아보기",
       "text": "일산화 탄소는 색도 냄새도 없어서 새어 나와도 알기 어려워요. 그래서 보일러가 있는 곳에는 경보기를 달아요."
      }
     ]
    },
    {
     "id": "s2-4-2-l2-c4",
     "title": "물질을 이루는 입자",
     "star": 2,
     "blocks": [
      {
       "type": "key",
       "star": true,
       "text": "물질을 이루는 입자는 ==원자, 분자, 이온==으로 존재할 수 있어요."
      },
      {
       "type": "figure",
       "src": "science/img/s2-4-2-kinds.svg",
       "alt": "물은 물 분자가 따로따로 모여 있고, 구리는 구리 원자가 빈틈없이 이어져 있고, 염화 나트륨은 두 종류의 이온이 번갈아 이어져 있다",
       "caption": "물, 구리, 염화 나트륨을 이루는 입자"
      },
      {
       "type": "table",
       "head": [
        "물질을 이루는 입자",
        "예"
       ],
       "rows": [
        [
         "분자",
         "물, 산소, 이산화 탄소"
        ],
        [
         "원자가 이어진 것",
         "구리, 철, 다이아몬드"
        ],
        [
         "이온이 이어진 것",
         "염화 나트륨"
        ]
       ]
      },
      {
       "type": "tip",
       "kind": "구분",
       "title": "금속과 소금은 분자가 없어요",
       "text": "**구리 같은 금속**은 원자가, **소금**은 이온이 끝없이 이어져 있어요. 낱개로 떨어진 분자를 찾을 수 없어요."
      },
      {
       "type": "mistake",
       "wrong": "모든 물질은 분자로 이루어져 있다.",
       "right": "분자로 이루어지지 않은 물질도 있다.",
       "why": "구리는 원자가, 염화 나트륨은 이온이 이어져 있어요."
      },
      {
       "type": "more",
       "title": "더 알아보기",
       "text": "이온은 전하를 띠는 입자예요. 다음 레슨에서 자세히 배워요. 헬륨이나 네온은 원자 하나가 따로따로 떠다녀요."
      }
     ]
    }
   ],
   "questions": [
    {
     "id": "s2-4-2-l2-mc01",
     "type": "mc",
     "instruction": "분자에 대한 설명으로 옳은 것을 고르세요.",
     "text": "",
     "options": [
      "물질의 성질을 나타내는 가장 작은 입자이다.",
      "더 이상 나눌 수 없는 입자이다.",
      "언제나 한 종류의 원자로만 이루어져 있다.",
      "원자핵과 전자를 통틀어 부르는 말이다.",
      "원자보다 작은 입자이다."
     ],
     "answer": 0,
     "explanation": "분자는 독립된 입자로 존재하면서 물질의 성질을 나타내는 가장 작은 입자예요. 원자로 나눌 수 있지만, 나누면 그 물질의 성질을 잃어요.",
     "cardRef": "s2-4-2-l2-c1",
     "star": true
    },
    {
     "id": "s2-4-2-l2-mc02",
     "type": "mc",
     "instruction": "그림은 세 분자의 모형이에요. (가), (나), (다)의 화학식을 차례대로 나타낸 것을 고르세요.",
     "text": "",
     "figure": {
      "src": "science/img/s2-4-2-q-three.svg",
      "alt": "세 분자의 모형. (가)는 질소 원자 2개가 붙어 있다. (나)는 질소 원자 1개에 수소 원자 3개가 붙어 있다. (다)는 탄소 원자 1개에 수소 원자 4개가 붙어 있다"
     },
     "options": [
      "N₂, NH₃, CH₄",
      "N₂, NH₄, CH₃",
      "2N, N₃H, C₄H",
      "N, NH₃, CH₄",
      "NH₃, N₂, CH₄"
     ],
     "answer": 0,
     "explanation": "(가)는 질소 2개라서 N₂, (나)는 질소 1개와 수소 3개라서 NH₃, (다)는 탄소 1개와 수소 4개라서 CH₄예요.",
     "cardRef": "s2-4-2-l2-c2",
     "star": true
    },
    {
     "id": "s2-4-2-l2-mc03",
     "type": "mc",
     "instruction": "그림의 (가)~(다)는 질소, 수소, 탄소 원자로 이루어진 분자예요. 분자를 이루는 원자에 대해 <보기>에서 옳은 것만 있는 대로 고른 것을 고르세요.",
     "text": "",
     "figure": {
      "src": "science/img/s2-4-2-q-three.svg",
      "alt": "세 분자의 모형. (가)는 질소 원자 2개가 붙어 있다. (나)는 질소 원자 1개에 수소 원자 3개가 붙어 있다. (다)는 탄소 원자 1개에 수소 원자 4개가 붙어 있다"
     },
     "statements": [
      "ㄱ. (가)는 원소이다.",
      "ㄴ. (나) 분자 하나는 원자 4개로 이루어져 있다.",
      "ㄷ. (다)는 다섯 종류의 원소로 이루어져 있다."
     ],
     "options": [
      "ㄱ",
      "ㄷ",
      "ㄱ, ㄴ",
      "ㄴ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
     ],
     "answer": 2,
     "fixedOrder": true,
     "explanation": "(가)는 질소 한 종류로만 이루어진 원소예요. (나)는 질소 1개와 수소 3개라 원자가 4개예요. ㄷ: (다)는 탄소와 수소의 두 종류로 이루어져 있어요.",
     "cardRef": "s2-4-2-l2-c2",
     "star": true
    },
    {
     "id": "s2-4-2-l2-mc04",
     "type": "mc",
     "instruction": "일산화 탄소(CO)와 이산화 탄소(CO₂)에 대한 설명으로 옳은 것을 고르세요.",
     "text": "",
     "options": [
      "이루는 원소는 같지만 성질이 다른 물질이다.",
      "이루는 원소가 같으므로 같은 물질이다.",
      "분자 하나를 이루는 원자의 수가 같다.",
      "일산화 탄소에는 산소 원자가 들어 있지 않다.",
      "두 물질은 모두 원소이다."
     ],
     "answer": 0,
     "explanation": "둘 다 탄소와 산소로 이루어졌지만 산소 원자의 수가 달라요. 그래서 성질이 다른 물질이에요.",
     "cardRef": "s2-4-2-l2-c3",
     "star": true
    },
    {
     "id": "s2-4-2-l2-mc05",
     "type": "mc",
     "instruction": "그림은 물 분자 여러 개를 나타낸 모형이에요. 이에 대한 설명으로 옳은 것을 고르세요.",
     "text": "",
     "figure": {
      "src": "science/img/s2-4-2-q-count.svg",
      "alt": "빨간 공 하나에 흰 공 두 개가 붙은 물 분자가 다섯 개 있다. 빨간 공은 산소 원자, 흰 공은 수소 원자이다"
     },
     "options": [
      "물 분자는 5개이고, 수소 원자는 모두 10개이다.",
      "물 분자는 5개이고, 수소 원자는 모두 5개이다.",
      "물 분자는 10개이고, 산소 원자는 모두 5개이다.",
      "물 분자는 15개이고, 원자는 모두 5개이다.",
      "물 분자는 5개이고, 산소 원자는 모두 10개이다."
     ],
     "answer": 0,
     "explanation": "물 분자(H₂O) 하나에는 수소 2개와 산소 1개가 있어요. 분자가 5개이니 수소는 10개, 산소는 5개예요.",
     "cardRef": "s2-4-2-l2-c2",
     "star": false
    },
    {
     "id": "s2-4-2-l2-mc06",
     "type": "mc",
     "instruction": "분자로 이루어진 물질끼리만 묶은 것을 고르세요.",
     "text": "",
     "options": [
      "물, 산소, 이산화 탄소",
      "물, 구리, 산소",
      "염화 나트륨, 물, 메테인",
      "철, 구리, 알루미늄",
      "산소, 철, 염화 나트륨"
     ],
     "answer": 0,
     "explanation": "물, 산소, 이산화 탄소는 분자로 이루어져 있어요. 구리와 철 같은 금속은 원자가, 염화 나트륨은 이온이 이어져 있어요.",
     "cardRef": "s2-4-2-l2-c4",
     "star": true
    },
    {
     "id": "s2-4-2-l2-mc07",
     "type": "mc",
     "instruction": "산소 분자(O₂)를 산소 원자 2개로 나누면 어떻게 되는지 고르세요.",
     "text": "",
     "options": [
      "숨 쉬는 데 필요한 산소의 성질을 잃는다.",
      "산소의 성질이 두 배로 강해진다.",
      "산소의 성질이 그대로 남는다.",
      "산소가 아닌 다른 종류의 원자로 바뀐다.",
      "양성자의 수가 반으로 줄어든다."
     ],
     "answer": 0,
     "explanation": "물질의 성질을 나타내는 것은 분자예요. 원자로 나누면 성질을 잃지만, 원자의 종류는 여전히 산소예요.",
     "cardRef": "s2-4-2-l2-c1",
     "star": true
    },
    {
     "id": "s2-4-2-l2-mc08",
     "type": "mc",
     "instruction": "분자 하나를 이루는 원자의 수가 가장 많은 것을 고르세요.",
     "text": "",
     "options": [
      "CH₄",
      "NH₃",
      "CO₂",
      "O₃",
      "H₂"
     ],
     "answer": 0,
     "explanation": "CH₄는 5개, NH₃는 4개, CO₂와 O₃는 3개, H₂는 2개예요. 숫자가 없는 원소도 1개로 세요.",
     "cardRef": "s2-4-2-l2-c2",
     "star": true
    },
    {
     "id": "s2-4-2-l2-mc09",
     "type": "mc",
     "instruction": "물(H₂O)과 과산화 수소(H₂O₂)의 성질이 다른 까닭으로 옳은 것을 고르세요.",
     "text": "",
     "options": [
      "분자를 이루는 산소 원자의 수가 다르기 때문",
      "분자를 이루는 원소의 종류가 다르기 때문",
      "물은 화합물이고 과산화 수소는 원소이기 때문",
      "분자를 이루는 수소 원자의 수가 다르기 때문",
      "과산화 수소는 여러 물질이 섞인 혼합물이기 때문"
     ],
     "answer": 0,
     "explanation": "둘 다 수소와 산소로 이루어졌고 수소는 2개로 같아요. 산소 원자가 물은 1개, 과산화 수소는 2개예요.",
     "cardRef": "s2-4-2-l2-c3",
     "star": false
    },
    {
     "id": "s2-4-2-l2-ox01",
     "type": "ox",
     "instruction": "맞으면 O, 틀리면 X를 고르세요.",
     "text": "모든 물질은 분자로 이루어져 있다.",
     "answer": false,
     "explanation": "구리나 철은 원자가, 염화 나트륨은 이온이 이어져 이루어진 물질이에요.",
     "cardRef": "s2-4-2-l2-c4",
     "star": true
    },
    {
     "id": "s2-4-2-l2-ox02",
     "type": "ox",
     "instruction": "맞으면 O, 틀리면 X를 고르세요.",
     "text": "분자는 서로 다른 종류의 원자가 결합하여 만들어질 수도 있다.",
     "answer": true,
     "explanation": "물 분자는 수소 원자와 산소 원자가 결합한 거예요. 산소 분자처럼 같은 원자끼리 결합한 것도 있어요.",
     "cardRef": "s2-4-2-l2-c1",
     "star": false
    },
    {
     "id": "s2-4-2-l2-ox03",
     "type": "ox",
     "instruction": "맞으면 O, 틀리면 X를 고르세요.",
     "text": "산소(O₂)와 오존(O₃)은 모두 산소 원자로만 이루어져 있으므로 같은 물질이다.",
     "answer": false,
     "explanation": "분자를 이루는 산소 원자의 개수가 달라서 성질이 다른 물질이에요.",
     "cardRef": "s2-4-2-l2-c3",
     "star": true
    },
    {
     "id": "s2-4-2-l2-sa01",
     "type": "short",
     "instruction": "빈칸에 알맞은 말을 쓰세요.",
     "text": "독립된 입자로 존재하면서 물질의 성질을 나타내는 가장 작은 입자를 ___(이)라고 한다.",
     "answers": [
      "분자"
     ],
     "explanation": "물의 성질을 지닌 가장 작은 입자는 물 분자예요. 원자로 나누면 물의 성질을 잃어요.",
     "cardRef": "s2-4-2-l2-c1",
     "star": true
    },
    {
     "id": "s2-4-2-l2-sa02",
     "type": "short",
     "instruction": "빈칸에 알맞은 수를 쓰세요.",
     "text": "손 소독제에 쓰이는 에탄올의 화학식은 C₂H₆O이다. 에탄올 분자 하나를 이루는 원자는 모두 ___개이다.",
     "answers": [
      "9",
      "9개",
      "아홉"
     ],
     "explanation": "탄소 2개, 수소 6개, 산소 1개를 더하면 9개예요. 숫자가 없는 O도 1개로 세요.",
     "cardRef": "s2-4-2-l2-c2",
     "star": true
    },
    {
     "id": "s2-4-2-l2-sa03",
     "type": "short",
     "instruction": "빈칸에 알맞은 말을 쓰세요.",
     "text": "구리나 철 같은 금속은 분자가 아니라 ___이/가 규칙적으로 이어져 이루어진 물질이다.",
     "answers": [
      "원자"
     ],
     "explanation": "금속에는 낱개로 떨어진 분자가 없어요. 수많은 원자가 이어져 있어요.",
     "cardRef": "s2-4-2-l2-c4",
     "star": false
    }
   ]
  },
  "s2-4-2-l3": {
   "id": "s2-4-2-l3",
   "subject": "science",
   "grade": "중2",
   "book": "과학2",
   "unit": {
    "id": "s2-4",
    "order": 4,
    "title": "물질의 구성"
   },
   "chapter": {
    "id": "s2-4-2",
    "order": 2,
    "title": "물질의 구성 입자"
   },
   "order": 4,
   "title": "이온과 이온식",
   "goals": [
    "이온이 만들어지는 과정을 전자의 이동으로 설명할 수 있다.",
    "이온을 이온식과 이름으로 나타낼 수 있다.",
    "이온이 전하를 띠고 있음을 실험으로 설명할 수 있다."
   ],
   "testPlan": {
    "mc": 3,
    "ox": 1,
    "short": 1
   },
   "review": {
    "status": "reviewed",
    "note": "Claude 작성, Gemini·GPT 검토 (2026-12-27). 부모님이 정한 곳을 고침."
   },
   "cards": [
    {
     "id": "s2-4-2-l3-c1",
     "title": "이온과 양이온",
     "star": 3,
     "blocks": [
      {
       "type": "key",
       "star": true,
       "text": "**이온**: 전기적으로 중성인 원자가 ==전자를 잃거나 얻어서 전하를 띠게 된 입자==예요."
      },
      {
       "type": "key",
       "star": true,
       "text": "**양이온**: 원자가 ==전자를 잃어서 (+)전하==를 띠는 입자예요."
      },
      {
       "type": "figure",
       "src": "science/img/s2-4-2-cation.svg",
       "alt": "나트륨 원자는 양성자 11개, 전자 11개이다. 전자 1개를 잃으면 양성자 11개, 전자 10개인 나트륨 이온이 되어 (+)전하를 띤다",
       "caption": "나트륨 이온이 만들어지는 과정"
      },
      {
       "type": "table",
       "head": [
        "입자",
        "양성자 수",
        "전자 수",
        "전하"
       ],
       "rows": [
        [
         "나트륨 원자",
         "11",
         "11",
         "0 (중성)"
        ],
        [
         "나트륨 이온",
         "11",
         "10",
         "+1"
        ]
       ]
      },
      {
       "type": "tip",
       "kind": "이해",
       "title": "전자는 (−)라서 거꾸로예요",
       "text": "빚(−)이 줄면 부자(+)가 되는 것처럼, (−)인 전자를 **잃으면 (+)**가 돼요."
      },
      {
       "type": "mistake",
       "wrong": "양이온은 원자가 양성자를 얻어서 만들어진다.",
       "right": "양이온은 원자가 전자를 잃어서 만들어진다.",
       "why": "이온이 될 때 움직이는 것은 전자뿐이에요. 원자핵 속의 양성자 수는 변하지 않아요."
      },
      {
       "type": "exam",
       "text": "모형에서 **원자핵의 전하량과 전자 수를 비교**해 양이온인지 음이온인지 고르는 문제가 단골이에요."
      }
     ]
    },
    {
     "id": "s2-4-2-l3-c2",
     "title": "음이온",
     "star": 3,
     "blocks": [
      {
       "type": "key",
       "star": true,
       "text": "**음이온**: 원자가 ==전자를 얻어서 (−)전하==를 띠는 입자예요."
      },
      {
       "type": "figure",
       "src": "science/img/s2-4-2-anion.svg",
       "alt": "플루오린 원자는 양성자 9개, 전자 9개이다. 전자 1개를 얻으면 양성자 9개, 전자 10개인 플루오린화 이온이 되어 (−)전하를 띤다",
       "caption": "플루오린화 이온이 만들어지는 과정"
      },
      {
       "type": "table",
       "head": [
        "비교",
        "입자"
       ],
       "rows": [
        [
         "양성자 수 > 전자 수",
         "양이온 (+)"
        ],
        [
         "양성자 수 = 전자 수",
         "원자 (중성)"
        ],
        [
         "양성자 수 < 전자 수",
         "음이온 (−)"
        ]
       ]
      },
      {
       "type": "tip",
       "kind": "암기",
       "title": "잃양얻음",
       "text": "전자를 **잃**으면 **양**이온, **얻**으면 **음**이온!"
      },
      {
       "type": "mistake",
       "wrong": "전자를 얻었으니 더해져서 (+)전하를 띤다.",
       "right": "전자를 얻으면 (−)전하를 띤다.",
       "why": "얻은 전자가 (−)전하를 띠니까 (−)가 더 많아져요."
      },
      {
       "type": "exam",
       "text": "**전자 몇 개를 잃었는지, 얻었는지** 묻는 문제가 나와요. 양성자 수와 전자 수의 차이를 구하면 돼요."
      }
     ]
    },
    {
     "id": "s2-4-2-l3-c3",
     "title": "이온식과 이온의 이름",
     "star": 3,
     "blocks": [
      {
       "type": "key",
       "star": true,
       "text": "**이온식**: 원소 기호의 ==오른쪽 위에 잃거나 얻은 전자의 수와 전하의 종류==를 써요. 1개면 숫자를 쓰지 않아요."
      },
      {
       "type": "figure",
       "src": "science/img/s2-4-2-ionformula.svg",
       "alt": "마그네슘 이온 Mg²⁺에서 Mg는 원소 기호, 작은 숫자 2는 잃거나 얻은 전자의 수, +는 전하의 종류를 나타낸다. 1개면 숫자를 쓰지 않는다",
       "caption": "마그네슘 이온을 읽는 방법"
      },
      {
       "type": "key",
       "star": true,
       "text": "양이온은 원소 이름 뒤에 '이온', ==음이온은 원소 이름 뒤에 '화 이온'==을 붙여요. 이름이 '소'로 끝나면 '소'를 빼요."
      },
      {
       "type": "table",
       "head": [
        "양이온",
        "이온식",
        "음이온",
        "이온식"
       ],
       "rows": [
        [
         "나트륨 이온",
         "Na⁺",
         "염화 이온",
         "Cl⁻"
        ],
        [
         "칼륨 이온",
         "K⁺",
         "플루오린화 이온",
         "F⁻"
        ],
        [
         "마그네슘 이온",
         "Mg²⁺",
         "산화 이온",
         "O²⁻"
        ],
        [
         "칼슘 이온",
         "Ca²⁺",
         "황화 이온",
         "S²⁻"
        ]
       ]
      },
      {
       "type": "tip",
       "kind": "구분",
       "title": "위에 쓰면 전하, 아래에 쓰면 개수",
       "text": "**O₂**의 아래 2는 산소 원자 2개, **O²⁻**의 위 2는 얻은 전자 2개예요. 자리를 잘 보세요."
      },
      {
       "type": "mistake",
       "wrong": "Cl⁻의 이름은 염소 이온이다.",
       "right": "Cl⁻의 이름은 염화 이온이다.",
       "why": "음이온은 '~화 이온'이라고 불러요. 염소에서 '소'를 빼고 '화'를 붙여요."
      },
      {
       "type": "exam",
       "text": "이온의 **이름과 이온식을 짝 짓는** 문제가 꼭 나와요. 산화 이온, 염화 이온을 먼저 외우세요."
      }
     ]
    },
    {
     "id": "s2-4-2-l3-c4",
     "title": "이온의 이동",
     "star": 2,
     "blocks": [
      {
       "type": "key",
       "star": true,
       "text": "이온은 전하를 띠어서 전류를 흘려 주면 ==양이온은 (−)극으로, 음이온은 (+)극으로== 움직여요."
      },
      {
       "type": "figure",
       "src": "science/img/s2-4-2-move.svg",
       "alt": "거름종이 양쪽에 전극을 연결하고 가운데에 두 용액을 떨어뜨린 모습. 전류가 흐르자 보라색 음이온은 (+)극 쪽으로, 파란색 양이온은 (−)극 쪽으로 움직였다",
       "caption": "색깔이 있는 이온이 움직이는 모습"
      },
      {
       "type": "key",
       "star": false,
       "text": "이 실험에서 파란색은 **구리 이온**(양이온), 보라색은 **과망가니즈산 이온**(음이온)이에요. 거름종이는 전류가 잘 흐르게 질산 칼륨 수용액으로 적셔요."
      },
      {
       "type": "tip",
       "kind": "이해",
       "title": "반대끼리 끌려요",
       "text": "자석의 다른 극끼리 끌리듯, 전기도 **(+)와 (−)는 서로 끌어당겨요**. 그래서 양(+)이온은 (−)극으로 가요."
      },
      {
       "type": "mistake",
       "wrong": "양이온은 (+)극 쪽으로 움직인다.",
       "right": "양이온은 (−)극 쪽으로 움직인다.",
       "why": "같은 종류의 전하는 서로 밀어내요."
      },
      {
       "type": "exam",
       "text": "색깔이 **어느 극 쪽으로 움직였는지** 보고 양이온인지 음이온인지 맞히는 문제가 나와요."
      },
      {
       "type": "more",
       "title": "더 알아보기",
       "text": "이온은 우리 가까이에 있어요. 땀에는 나트륨 이온과 염화 이온이, 이온 음료에는 칼륨 이온과 칼슘 이온도 들어 있어요."
      }
     ]
    }
   ],
   "questions": [
    {
     "id": "s2-4-2-l3-mc01",
     "type": "mc",
     "instruction": "이온에 대한 설명으로 옳은 것을 고르세요.",
     "text": "",
     "options": [
      "원자가 전자를 잃거나 얻어 전하를 띠게 된 입자이다.",
      "원자가 양성자를 잃거나 얻어 만들어진 입자이다.",
      "전기적으로 중성인 입자이다.",
      "모두 (+)전하를 띠는 입자이다.",
      "원자가 두 개 이상 결합해야만 만들어지는 입자이다."
     ],
     "answer": 0,
     "explanation": "원자는 중성이지만 전자를 잃으면 (+), 얻으면 (−)전하를 띠어요. 양성자의 수는 변하지 않아요.",
     "cardRef": "s2-4-2-l3-c1",
     "star": true
    },
    {
     "id": "s2-4-2-l3-mc02",
     "type": "mc",
     "instruction": "그림에서 원자핵의 전하량과 전자의 수를 비교해 보세요. (가), (나), (다)가 양이온, 음이온, 원자 가운데 무엇인지 차례대로 나타낸 것을 고르세요.",
     "text": "",
     "figure": {
      "src": "science/img/s2-4-2-q-ions.svg",
      "alt": "세 입자의 모형. (가)는 원자핵의 전하량이 +3이고 전자가 2개이다. (나)는 +8이고 전자가 10개이다. (다)는 +10이고 전자가 10개이다"
     },
     "options": [
      "양이온, 음이온, 원자",
      "음이온, 양이온, 원자",
      "양이온, 원자, 음이온",
      "원자, 음이온, 양이온",
      "음이온, 원자, 양이온"
     ],
     "answer": 0,
     "explanation": "(가)는 전자가 1개 모자라 양이온, (나)는 전자가 2개 많아 음이온, (다)는 전하량이 같아 중성인 원자예요.",
     "cardRef": "s2-4-2-l3-c2",
     "star": true
    },
    {
     "id": "s2-4-2-l3-mc03",
     "type": "mc",
     "instruction": "표는 세 입자 A, B, C의 양성자 수와 전자 수예요. <보기>에서 옳은 것만 있는 대로 고른 것을 고르세요.",
     "text": "",
     "figure": {
      "src": "science/img/s2-4-2-q-iontable.svg",
      "alt": "세 입자의 표. A는 양성자 9개와 전자 10개, B는 양성자 11개와 전자 11개, C는 양성자 12개와 전자 10개이다"
     },
     "statements": [
      "ㄱ. A는 음이온이다.",
      "ㄴ. B는 전기적으로 중성이다.",
      "ㄷ. C는 원자가 전자 2개를 얻어 만들어졌다."
     ],
     "options": [
      "ㄱ",
      "ㄷ",
      "ㄱ, ㄴ",
      "ㄴ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
     ],
     "answer": 2,
     "fixedOrder": true,
     "explanation": "A는 전자가 1개 많아 음이온이고, B는 수가 같아 중성이에요. ㄷ: C는 전자가 2개 모자라니 전자 2개를 잃은 양이온이에요.",
     "cardRef": "s2-4-2-l3-c2",
     "star": true
    },
    {
     "id": "s2-4-2-l3-mc04",
     "type": "mc",
     "instruction": "칼슘 원자(Ca)가 전자 2개를 잃고 만들어진 이온의 이온식을 고르세요.",
     "text": "",
     "options": [
      "Ca²⁺",
      "Ca²⁻",
      "Ca⁺",
      "Ca₂⁺",
      "2Ca⁺"
     ],
     "answer": 0,
     "explanation": "전자를 잃었으니 (+), 2개를 잃었으니 2를 원소 기호의 오른쪽 위에 써요. 그래서 Ca²⁺예요.",
     "cardRef": "s2-4-2-l3-c3",
     "star": true
    },
    {
     "id": "s2-4-2-l3-mc05",
     "type": "mc",
     "instruction": "이온의 이름과 이온식을 바르게 짝 지은 것을 고르세요.",
     "text": "",
     "options": [
      "산화 이온 – O²⁻",
      "염소 이온 – Cl⁺",
      "칼륨 이온 – Ca²⁺",
      "나트륨화 이온 – Na⁺",
      "마그네슘 이온 – Mg²⁻"
     ],
     "answer": 0,
     "explanation": "Cl⁻은 염화 이온, K⁺은 칼륨 이온, Na⁺은 나트륨 이온, Mg²⁺은 마그네슘 이온이에요. '화'는 음이온에만 붙여요.",
     "cardRef": "s2-4-2-l3-c3",
     "star": true
    },
    {
     "id": "s2-4-2-l3-mc06",
     "type": "mc",
     "instruction": "그림은 거름종이에 두 용액을 떨어뜨리고 전류를 흘려 준 결과예요. 이에 대한 설명으로 옳은 것을 고르세요.",
     "text": "",
     "figure": {
      "src": "science/img/s2-4-2-q-move.svg",
      "alt": "거름종이 양쪽에 전극을 연결하고 가운데에 두 용액을 떨어뜨린 모습. 전류가 흐르자 보라색 성분은 (+)극 쪽으로, 파란색 성분은 (−)극 쪽으로 움직였다"
     },
     "options": [
      "파란색 성분은 (+)전하를 띤다.",
      "보라색 성분은 (+)전하를 띤다.",
      "두 성분은 모두 전하를 띠지 않는다.",
      "두 성분은 같은 종류의 전하를 띤다.",
      "두 극을 서로 바꾸어도 움직이는 방향은 같다."
     ],
     "answer": 0,
     "explanation": "파란색 성분은 (−)극 쪽으로 끌려갔으니 (+)전하를 띠는 양이온이에요. 보라색 성분은 반대로 음이온이에요.",
     "cardRef": "s2-4-2-l3-c4",
     "star": true
    },
    {
     "id": "s2-4-2-l3-mc07",
     "type": "mc",
     "instruction": "원자가 이온이 될 때 변하지 않는 것을 고르세요.",
     "text": "",
     "options": [
      "양성자의 수",
      "전자의 수",
      "입자 전체의 전하",
      "전자의 (−)전하량을 모두 더한 값",
      "양성자 수와 전자 수의 차이"
     ],
     "answer": 0,
     "explanation": "이온이 될 때는 전자만 나가거나 들어와요. 원자핵은 그대로라서 양성자의 수는 변하지 않아요.",
     "cardRef": "s2-4-2-l3-c1",
     "star": true
    },
    {
     "id": "s2-4-2-l3-mc08",
     "type": "mc",
     "instruction": "어떤 이온 음료에 Na⁺, K⁺, Ca²⁺, Mg²⁺, Cl⁻이 들어 있어요. 이 가운데 원자가 전자를 얻어 만들어진 이온을 고르세요.",
     "text": "",
     "options": [
      "Cl⁻",
      "Na⁺",
      "K⁺",
      "Ca²⁺",
      "Mg²⁺"
     ],
     "answer": 0,
     "explanation": "전자를 얻으면 (−)전하를 띠어요. (−)가 붙은 것은 염화 이온(Cl⁻)뿐이에요.",
     "cardRef": "s2-4-2-l3-c3",
     "star": false
    },
    {
     "id": "s2-4-2-l3-mc09",
     "type": "mc",
     "instruction": "염화 나트륨을 녹인 물에 전극을 넣고 전류를 흘려 주었어요. 두 이온이 움직이는 방향을 바르게 나타낸 것을 고르세요.",
     "text": "",
     "options": [
      "나트륨 이온은 (−)극, 염화 이온은 (+)극으로 간다.",
      "나트륨 이온은 (+)극, 염화 이온은 (−)극으로 간다.",
      "두 이온이 모두 (+)극으로 간다.",
      "두 이온이 모두 (−)극으로 간다.",
      "두 이온이 모두 움직이지 않는다."
     ],
     "answer": 0,
     "explanation": "나트륨 이온(Na⁺)은 (−)극에, 염화 이온(Cl⁻)은 (+)극에 끌려가요. 반대 종류의 전하끼리 끌어당겨요.",
     "cardRef": "s2-4-2-l3-c4",
     "star": false
    },
    {
     "id": "s2-4-2-l3-ox01",
     "type": "ox",
     "instruction": "맞으면 O, 틀리면 X를 고르세요.",
     "text": "원자가 전자를 얻으면 양이온이 된다.",
     "answer": false,
     "explanation": "전자는 (−)전하를 띠어서 얻으면 음이온이 돼요. '잃양얻음'으로 외워요.",
     "cardRef": "s2-4-2-l3-c2",
     "star": true
    },
    {
     "id": "s2-4-2-l3-ox02",
     "type": "ox",
     "instruction": "맞으면 O, 틀리면 X를 고르세요.",
     "text": "마그네슘 이온(Mg²⁺)은 양성자의 수가 전자의 수보다 2개 많다.",
     "answer": true,
     "explanation": "전자 2개를 잃었으니 양성자가 전자보다 2개 많아요. 그래서 +2의 전하를 띠어요.",
     "cardRef": "s2-4-2-l3-c3",
     "star": true
    },
    {
     "id": "s2-4-2-l3-ox03",
     "type": "ox",
     "instruction": "맞으면 O, 틀리면 X를 고르세요.",
     "text": "음이온은 전류를 흘려 주면 (−)극 쪽으로 움직인다.",
     "answer": false,
     "explanation": "음이온은 (−)전하를 띠어서 반대인 (+)극 쪽으로 끌려가요.",
     "cardRef": "s2-4-2-l3-c4",
     "star": true
    },
    {
     "id": "s2-4-2-l3-sa01",
     "type": "short",
     "instruction": "빈칸에 알맞은 말을 쓰세요.",
     "text": "원자가 전자를 잃어 (+)전하를 띠게 된 입자를 ___(이)라고 한다.",
     "answers": [
      "양이온"
     ],
     "explanation": "전자를 잃으면 양성자가 전자보다 많아져서 (+)전하를 띠어요.",
     "cardRef": "s2-4-2-l3-c1",
     "star": true
    },
    {
     "id": "s2-4-2-l3-sa02",
     "type": "short",
     "instruction": "빈칸에 알맞은 수를 쓰세요.",
     "text": "산소 원자에는 전자가 8개 있다. 산소 원자가 산화 이온(O²⁻)이 되면 전자는 모두 ___개가 된다.",
     "answers": [
      "10",
      "10개",
      "열"
     ],
     "explanation": "O²⁻은 전자 2개를 얻은 이온이에요. 8개에 2개를 더하면 10개예요.",
     "cardRef": "s2-4-2-l3-c2",
     "star": false
    },
    {
     "id": "s2-4-2-l3-sa03",
     "type": "short",
     "instruction": "빈칸에 알맞은 말을 쓰세요.",
     "text": "염소 원자가 전자 1개를 얻으면 Cl⁻이 된다. 이 이온의 이름은 ___ 이온이다.",
     "answers": [
      "염화",
      "염화 이온"
     ],
     "explanation": "음이온은 '~화 이온'이라고 불러요. 염소에서 '소'를 빼고 '화'를 붙여 염화 이온이에요.",
     "cardRef": "s2-4-2-l3-c3",
     "star": true
    }
   ]
  },
  "s2-5-1-l1": {
   "id": "s2-5-1-l1",
   "subject": "science",
   "grade": "중2",
   "book": "과학2",
   "unit": {
    "id": "s2-5",
    "order": 5,
    "title": "식물과 에너지"
   },
   "chapter": {
    "id": "s2-5-1",
    "order": 1,
    "title": "광합성과 에너지"
   },
   "order": 1,
   "title": "광합성의 재료와 산물",
   "goals": [
    "광합성에 필요한 물질과 만들어지는 물질을 말할 수 있다.",
    "광합성이 일어나는 곳을 말할 수 있다.",
    "광합성에 필요한 물질과 산물을 확인하는 실험을 설명할 수 있다."
   ],
   "testPlan": {
    "mc": 3,
    "ox": 1,
    "short": 1
   },
   "review": {
    "status": "reviewed",
    "note": "Claude 작성, Gemini·GPT 검토 (2026-12-28). 부모님이 정한 곳을 고침."
   },
   "cards": [
    {
     "id": "s2-5-1-l1-c1",
     "title": "광합성",
     "star": 3,
     "blocks": [
      {
       "type": "key",
       "star": true,
       "text": "**광합성**: 식물이 ==빛에너지를 이용하여 이산화 탄소와 물로 양분을 만드는 과정==이에요. 이때 산소도 함께 만들어져요."
      },
      {
       "type": "figure",
       "src": "science/img/s2-5-1-photo.svg",
       "alt": "햇빛을 받는 잎의 엽록체로 이산화 탄소와 물, 빛에너지가 들어가고 포도당과 산소가 나온다",
       "caption": "잎에서 일어나는 광합성"
      },
      {
       "type": "formula",
       "text": "이산화 탄소 + 물 → 포도당 + 산소",
       "unit": ""
      },
      {
       "type": "key",
       "star": true,
       "text": "광합성은 식물 세포 속의 ==엽록체==에서 일어나요. 엽록체에는 빛에너지를 흡수하는 초록색 색소인 **엽록소**가 있어서 잎이 초록색으로 보여요."
      },
      {
       "type": "tip",
       "kind": "암기",
       "title": "이물포산",
       "text": "**이**산화 탄소와 **물**로 **포**도당과 **산**소를 만들어요. 화살표 위에는 빛에너지를 잊지 마세요."
      },
      {
       "type": "mistake",
       "wrong": "식물은 뿌리로 흙 속의 양분을 빨아들여서만 자란다.",
       "right": "식물은 필요한 양분을 광합성으로 스스로 만든다.",
       "why": "뿌리는 주로 물과 물에 녹은 무기 양분을 흡수해요. 포도당 같은 양분은 잎에서 만들어요."
      },
      {
       "type": "exam",
       "text": "광합성 식의 **빈칸**을 채우는 문제가 가장 자주 나와요. 재료 2개, 산물 2개, 빛에너지를 정확히 외우세요."
      }
     ]
    },
    {
     "id": "s2-5-1-l1-c2",
     "title": "광합성에 필요한 것 알아보기",
     "star": 3,
     "blocks": [
      {
       "type": "key",
       "star": false,
       "text": "BTB 용액은 ==이산화 탄소의 양에 따라 색깔이 변하는== 용액이에요."
      },
      {
       "type": "table",
       "head": [
        "이산화 탄소",
        "적을 때",
        "중간",
        "많을 때"
       ],
       "rows": [
        [
         "BTB 용액의 색깔",
         "파란색",
         "초록색",
         "노란색"
        ]
       ]
      },
      {
       "type": "figure",
       "src": "science/img/s2-5-1-btb.svg",
       "alt": "노란색 BTB 용액이 든 시험관 세 개에 빛을 비춘 결과. A는 검정말이 없고 변화가 없다. B는 검정말이 있고 파란색으로 변했다. C는 검정말을 넣고 포일로 감쌌으며 변화가 없다",
       "caption": "노란색 BTB 용액에 빛을 비춘 결과"
      },
      {
       "type": "key",
       "star": true,
       "text": "B만 파란색으로 변했어요. 검정말이 빛을 받아 광합성을 하면서 ==이산화 탄소를 썼기 때문==이에요."
      },
      {
       "type": "tip",
       "kind": "구분",
       "title": "한 가지만 다른 짝을 찾아요",
       "text": "**A와 B**는 검정말이 있는지만 달라요. **B와 C**는 빛을 받는지만 달라요. 그래서 B와 C를 비교하면 광합성에 **빛이 필요하다**는 것을 알 수 있어요."
      },
      {
       "type": "mistake",
       "wrong": "노란색 BTB 용액은 빛만 비추면 파란색으로 변한다.",
       "right": "검정말이 없는 A는 빛을 비추어도 변하지 않는다.",
       "why": "빛이 색을 바꾼 것이 아니라, 검정말이 이산화 탄소를 써서 색이 변한 거예요."
      },
      {
       "type": "exam",
       "text": "시험관마다 **무슨 색이 되는지**와 **어느 두 개를 비교해야 하는지**를 물어요."
      },
      {
       "type": "more",
       "title": "더 알아보기",
       "text": "초록색 BTB 용액에 숨을 불어넣으면 날숨 속의 이산화 탄소가 녹아서 노란색이 돼요. 실험에는 이렇게 만든 노란색 용액을 써요."
      }
     ]
    },
    {
     "id": "s2-5-1-l1-c3",
     "title": "광합성으로 만든 양분",
     "star": 3,
     "blocks": [
      {
       "type": "key",
       "star": true,
       "text": "광합성으로 처음 만들어지는 양분은 **포도당**이에요. 포도당은 곧 ==녹말로 바뀌어== 엽록체에 잠시 저장돼요."
      },
      {
       "type": "key",
       "star": true,
       "text": "녹말은 아이오딘-아이오딘화 칼륨 용액과 만나면 ==청람색==으로 변해요."
      },
      {
       "type": "figure",
       "src": "science/img/s2-5-1-starch.svg",
       "alt": "잎의 가운데를 포일로 가리고 햇빛을 비춘 뒤, 에탄올에 넣어 물중탕하고, 아이오딘-아이오딘화 칼륨 용액을 떨어뜨린다. 빛을 받은 부분은 청람색으로 변하고 가린 부분은 변화가 없다",
       "caption": "잎의 녹말을 확인하는 실험"
      },
      {
       "type": "table",
       "head": [
        "실험 과정",
        "하는 까닭"
       ],
       "rows": [
        [
         "실험 전 하루 동안 어두운 곳에 두기",
         "잎에 남아 있던 녹말을 없애려고"
        ],
        [
         "에탄올에 넣고 물중탕하기",
         "엽록소를 녹여 내서 색깔 변화를 잘 보려고"
        ],
        [
         "아이오딘-아이오딘화 칼륨 용액 떨어뜨리기",
         "녹말이 있는지 확인하려고"
        ]
       ]
      },
      {
       "type": "tip",
       "kind": "이해",
       "title": "가린 곳은 공장이 멈춘 곳",
       "text": "포일로 가린 부분은 빛을 못 받아 광합성을 하지 못했어요. 그래서 녹말이 없고 색깔도 변하지 않아요."
      },
      {
       "type": "mistake",
       "wrong": "광합성으로 맨 처음 만들어지는 양분은 녹말이다.",
       "right": "맨 처음 만들어지는 양분은 포도당이다.",
       "why": "포도당이 여러 개 이어진 것이 녹말이에요. 실험으로는 바뀐 뒤의 녹말을 확인하는 거예요."
      },
      {
       "type": "exam",
       "text": "**에탄올에 물중탕하는 까닭**을 묻는 문제가 단골이에요. 답은 '엽록소를 없애 탈색하려고'예요."
      },
      {
       "type": "more",
       "title": "더 알아보기",
       "text": "에탄올은 불이 잘 붙어서 직접 가열하면 위험해요. 그래서 뜨거운 물에 담가 간접으로 데우는 물중탕을 해요."
      }
     ]
    },
    {
     "id": "s2-5-1-l1-c4",
     "title": "광합성으로 나오는 기체",
     "star": 2,
     "blocks": [
      {
       "type": "key",
       "star": true,
       "text": "물속의 검정말에 빛을 비추면 기포가 생겨요. 이 기체는 광합성으로 만들어진 ==산소==예요."
      },
      {
       "type": "figure",
       "src": "science/img/s2-5-1-oxygen.svg",
       "alt": "물속의 검정말에 햇빛을 비추어 나온 기체를 시험관에 모은다. 모은 기체에 꺼져 가는 향불을 넣으면 다시 타오른다",
       "caption": "검정말에서 나온 기체를 확인하는 실험"
      },
      {
       "type": "key",
       "star": true,
       "text": "산소는 다른 물질이 타는 것을 도와요. 그래서 꺼져 가는 향불을 가까이 하면 ==불꽃이 다시 살아나요==."
      },
      {
       "type": "tip",
       "kind": "이해",
       "title": "숲에 가면 상쾌한 까닭",
       "text": "식물이 내보낸 **산소**는 공기로 나가 사람과 동물의 호흡에 쓰여요."
      },
      {
       "type": "mistake",
       "wrong": "검정말에서 나온 기포는 이산화 탄소이다.",
       "right": "검정말에서 나온 기포는 산소이다.",
       "why": "이산화 탄소는 광합성의 재료라서 쓰여 없어져요. 산물로 나오는 기체는 산소예요."
      },
      {
       "type": "exam",
       "text": "기체의 이름과 **확인하는 방법(향불)**을 함께 묻는 문제가 나와요."
      }
     ]
    }
   ],
   "questions": [
    {
     "id": "s2-5-1-l1-mc01",
     "type": "mc",
     "instruction": "광합성에 대한 설명으로 옳은 것을 고르세요.",
     "text": "",
     "options": [
      "빛에너지를 이용하여 양분을 만드는 과정이다.",
      "양분을 분해하여 에너지를 얻는 과정이다.",
      "산소와 포도당을 써서 물을 만드는 과정이다.",
      "빛이 없을 때 더 활발하게 일어나는 과정이다.",
      "뿌리에서만 일어나는 과정이다."
     ],
     "answer": 0,
     "explanation": "광합성은 빛에너지로 이산화 탄소와 물을 포도당으로 만드는 과정이에요. 양분을 분해해 에너지를 얻는 것은 호흡이에요.",
     "cardRef": "s2-5-1-l1-c1",
     "star": true
    },
    {
     "id": "s2-5-1-l1-mc02",
     "type": "mc",
     "instruction": "그림은 광합성 과정을 나타낸 식이에요. ㉠, ㉡, ㉢에 들어갈 말을 차례대로 나타낸 것을 고르세요.",
     "text": "",
     "figure": {
      "src": "science/img/s2-5-1-q-process.svg",
      "alt": "이산화 탄소와 ㉠이 화살표를 지나 포도당과 ㉢이 되는 식. 화살표 위에는 ㉡이 적혀 있다"
     },
     "options": [
      "물, 빛에너지, 산소",
      "산소, 빛에너지, 물",
      "물, 산소, 빛에너지",
      "산소, 엽록소, 이산화 탄소",
      "녹말, 빛에너지, 물"
     ],
     "answer": 0,
     "explanation": "재료는 이산화 탄소와 물이고, 빛에너지를 이용해 포도당과 산소를 만들어요. '이물포산'으로 외워요.",
     "cardRef": "s2-5-1-l1-c1",
     "star": true
    },
    {
     "id": "s2-5-1-l1-mc03",
     "type": "mc",
     "instruction": "식물 세포에서 광합성이 일어나는 곳과 그곳에 들어 있는 초록색 색소를 바르게 짝 지은 것을 고르세요.",
     "text": "",
     "options": [
      "엽록체 – 엽록소",
      "엽록소 – 엽록체",
      "세포벽 – 엽록소",
      "핵 – 엽록체",
      "세포막 – 녹말"
     ],
     "answer": 0,
     "explanation": "엽록체는 광합성이 일어나는 '장소'이고, 엽록소는 그 안에서 빛을 흡수하는 '색소'예요. 이름이 비슷하니 구분해서 외워요.",
     "cardRef": "s2-5-1-l1-c1",
     "star": true
    },
    {
     "id": "s2-5-1-l1-mc04",
     "type": "mc",
     "instruction": "그림처럼 장치한 시험관 세 개를 햇빛이 잘 드는 곳에 몇 시간 두었어요. (가), (나), (다)의 BTB 용액 색깔을 차례대로 나타낸 것을 고르세요.",
     "text": "",
     "figure": {
      "src": "science/img/s2-5-1-q-btb.svg",
      "alt": "노란색 BTB 용액이 든 시험관 세 개. (가)는 검정말이 없다. (나)는 검정말이 있다. (다)는 검정말을 넣고 알루미늄 포일로 감쌌다"
     },
     "options": [
      "노란색, 파란색, 노란색",
      "파란색, 파란색, 노란색",
      "노란색, 노란색, 파란색",
      "파란색, 노란색, 파란색",
      "노란색, 파란색, 파란색"
     ],
     "answer": 0,
     "explanation": "빛을 받은 검정말이 있는 (나)에서만 광합성이 일어나 이산화 탄소가 줄어들고 파란색이 돼요. (다)는 포일 때문에 빛을 받지 못해요.",
     "cardRef": "s2-5-1-l1-c2",
     "star": true
    },
    {
     "id": "s2-5-1-l1-mc05",
     "type": "mc",
     "instruction": "그림의 (나)와 (다)를 비교하여 알 수 있는 사실로 옳은 것을 고르세요. (햇빛이 잘 드는 곳에 두었어요.)",
     "text": "",
     "figure": {
      "src": "science/img/s2-5-1-q-btb.svg",
      "alt": "노란색 BTB 용액이 든 시험관 세 개. (가)는 검정말이 없다. (나)는 검정말이 있다. (다)는 검정말을 넣고 알루미늄 포일로 감쌌다"
     },
     "options": [
      "광합성에는 빛이 필요하다.",
      "광합성에는 물이 필요하지 않다.",
      "광합성으로 이산화 탄소가 만들어진다.",
      "BTB 용액은 빛을 받으면 색깔이 변한다.",
      "검정말은 포일 속에서 더 잘 자란다."
     ],
     "answer": 0,
     "explanation": "(나)와 (다)는 빛을 받는지만 달라요. (나)만 색깔이 변했으니 광합성에는 빛이 필요하다는 것을 알 수 있어요.",
     "cardRef": "s2-5-1-l1-c2",
     "star": true
    },
    {
     "id": "s2-5-1-l1-mc06",
     "type": "mc",
     "instruction": "그림처럼 하루 동안 어두운 곳에 둔 잎의 일부를 포일로 가리고 햇빛을 비추었어요. 탈색한 잎에 아이오딘-아이오딘화 칼륨 용액을 떨어뜨렸을 때, <보기>에서 옳은 것만 있는 대로 고른 것을 고르세요.",
     "text": "",
     "figure": {
      "src": "science/img/s2-5-1-q-leafhalf.svg",
      "alt": "잎의 오른쪽 일부를 포일로 가리고 햇빛을 비춘 뒤 탈색했다. 탈색한 잎에서 A는 가리지 않은 부분, B는 포일로 가렸던 부분이다"
     },
     "statements": [
      "ㄱ. A는 청람색으로 변한다.",
      "ㄴ. B에는 A보다 녹말이 많다.",
      "ㄷ. 광합성에는 빛이 필요하다는 것을 알 수 있다."
     ],
     "options": [
      "ㄱ",
      "ㄴ",
      "ㄱ, ㄷ",
      "ㄴ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
     ],
     "answer": 2,
     "fixedOrder": true,
     "explanation": "빛을 받은 A에는 녹말이 생겨 청람색으로 변해요. ㄴ: 가린 B는 광합성을 하지 못해 색깔이 변하지 않아요. 그래서 광합성에 빛이 필요하다는 것을 알 수 있어요.",
     "cardRef": "s2-5-1-l1-c3",
     "star": true
    },
    {
     "id": "s2-5-1-l1-mc07",
     "type": "mc",
     "instruction": "잎에서 녹말을 확인하는 실험을 할 때 잎을 에탄올에 넣고 물중탕하는 까닭을 고르세요.",
     "text": "",
     "options": [
      "엽록소를 녹여 내어 색깔 변화를 잘 보기 위해",
      "잎에 녹말이 더 많이 생기게 하기 위해",
      "잎 속의 녹말을 모두 없애기 위해",
      "잎이 광합성을 계속하게 하기 위해",
      "잎 속의 산소를 모으기 위해"
     ],
     "answer": 0,
     "explanation": "잎의 초록색이 남아 있으면 청람색을 알아보기 어려워요. 그래서 엽록소를 녹여 내 탈색해요. 녹말을 없애는 것은 어두운 곳에 두는 까닭이에요.",
     "cardRef": "s2-5-1-l1-c3",
     "star": true
    },
    {
     "id": "s2-5-1-l1-mc08",
     "type": "mc",
     "instruction": "햇빛을 받은 검정말에서 나온 기체를 모았어요. 이 기체의 이름과 확인하는 방법을 바르게 짝 지은 것을 고르세요.",
     "text": "",
     "options": [
      "산소 – 꺼져 가는 향불을 넣으면 다시 타오른다.",
      "산소 – 석회수에 넣으면 뿌옇게 흐려진다.",
      "이산화 탄소 – 꺼져 가는 향불을 넣으면 다시 타오른다.",
      "이산화 탄소 – 석회수에 넣으면 뿌옇게 흐려진다.",
      "수소 – 불꽃을 대면 '퍽' 소리를 내며 탄다."
     ],
     "answer": 0,
     "explanation": "광합성으로 나오는 기체는 산소예요. 산소는 다른 물질이 타는 것을 도와서 향불이 다시 타올라요.",
     "cardRef": "s2-5-1-l1-c4",
     "star": true
    },
    {
     "id": "s2-5-1-l1-mc09",
     "type": "mc",
     "instruction": "광합성으로 만들어지는 물질끼리만 묶은 것을 고르세요.",
     "text": "",
     "options": [
      "포도당, 산소",
      "포도당, 이산화 탄소",
      "물, 이산화 탄소",
      "물, 산소",
      "엽록소, 산소"
     ],
     "answer": 0,
     "explanation": "이산화 탄소와 물은 재료이고, 포도당과 산소가 산물이에요. 엽록소는 빛을 흡수하는 색소예요.",
     "cardRef": "s2-5-1-l1-c1",
     "star": false
    },
    {
     "id": "s2-5-1-l1-ox01",
     "type": "ox",
     "instruction": "맞으면 O, 틀리면 X를 고르세요.",
     "text": "광합성은 식물의 뿌리털을 포함한 모든 세포에서 똑같이 일어난다.",
     "answer": false,
     "explanation": "광합성은 엽록체가 있는 세포에서만 일어나요. 땅속의 뿌리털 세포에는 엽록체가 없어요.",
     "cardRef": "s2-5-1-l1-c1",
     "star": true
    },
    {
     "id": "s2-5-1-l1-ox02",
     "type": "ox",
     "instruction": "맞으면 O, 틀리면 X를 고르세요.",
     "text": "노란색 BTB 용액에 든 이산화 탄소가 줄어들면 용액은 파란색 쪽으로 변한다.",
     "answer": true,
     "explanation": "BTB 용액은 이산화 탄소가 많으면 노란색, 중간이면 초록색, 적으면 파란색이에요.",
     "cardRef": "s2-5-1-l1-c2",
     "star": true
    },
    {
     "id": "s2-5-1-l1-ox03",
     "type": "ox",
     "instruction": "맞으면 O, 틀리면 X를 고르세요.",
     "text": "광합성으로 맨 처음 만들어지는 양분은 포도당이다.",
     "answer": true,
     "explanation": "처음에 포도당이 만들어지고, 곧 녹말로 바뀌어 엽록체에 저장돼요.",
     "cardRef": "s2-5-1-l1-c3",
     "star": true
    },
    {
     "id": "s2-5-1-l1-sa01",
     "type": "short",
     "instruction": "빈칸에 알맞은 말을 쓰세요.",
     "text": "식물 세포에서 광합성이 일어나는 초록색의 작은 알갱이를 ___(이)라고 한다.",
     "answers": [
      "엽록체"
     ],
     "explanation": "엽록체 안에 초록색 색소인 엽록소가 들어 있어요. 장소는 '체', 색소는 '소'예요.",
     "cardRef": "s2-5-1-l1-c1",
     "star": true
    },
    {
     "id": "s2-5-1-l1-sa02",
     "type": "short",
     "instruction": "빈칸에 알맞은 말을 쓰세요.",
     "text": "잎에 아이오딘-아이오딘화 칼륨 용액을 떨어뜨렸을 때 청람색으로 변하는 까닭은 잎에 ___이/가 있기 때문이다.",
     "answers": [
      "녹말"
     ],
     "explanation": "광합성으로 만들어진 포도당은 녹말로 바뀌어 엽록체에 잠시 저장돼요.",
     "cardRef": "s2-5-1-l1-c3",
     "star": true
    },
    {
     "id": "s2-5-1-l1-sa03",
     "type": "short",
     "instruction": "빈칸에 알맞은 말을 쓰세요.",
     "text": "빛을 받은 검정말에서 나오는 기포에는 광합성으로 만들어진 기체인 ___이/가 들어 있다.",
     "answers": [
      "산소"
     ],
     "explanation": "산소는 광합성의 산물이에요. 꺼져 가는 향불로 확인할 수 있어요.",
     "cardRef": "s2-5-1-l1-c4",
     "star": true
    }
   ]
  },
  "s2-5-1-l2": {
   "id": "s2-5-1-l2",
   "subject": "science",
   "grade": "중2",
   "book": "과학2",
   "unit": {
    "id": "s2-5",
    "order": 5,
    "title": "식물과 에너지"
   },
   "chapter": {
    "id": "s2-5-1",
    "order": 1,
    "title": "광합성과 에너지"
   },
   "order": 2,
   "title": "광합성에 영향을 주는 조건",
   "goals": [
    "빛의 세기, 이산화 탄소의 농도, 온도가 광합성에 미치는 영향을 말할 수 있다.",
    "환경 요인과 광합성량의 그래프를 읽을 수 있다.",
    "환경 요인과 광합성의 관계를 알아보는 실험을 설계할 수 있다."
   ],
   "testPlan": {
    "mc": 3,
    "ox": 1,
    "short": 1
   },
   "review": {
    "status": "reviewed",
    "note": "Claude 작성, Gemini·GPT 검토 (2026-12-28). 부모님이 정한 곳을 고침."
   },
   "cards": [
    {
     "id": "s2-5-1-l2-c1",
     "title": "빛의 세기",
     "star": 3,
     "blocks": [
      {
       "type": "key",
       "star": true,
       "text": "빛이 셀수록 광합성량이 늘어나지만, ==어느 세기부터는 더 늘지 않고 일정해져요==."
      },
      {
       "type": "figure",
       "src": "science/img/s2-5-1-light.svg",
       "alt": "가로축이 빛의 세기, 세로축이 광합성량인 그래프. 빛이 세질수록 광합성량이 늘어나다가 어느 세기부터는 더 늘지 않고 일정하다",
       "caption": "빛의 세기와 광합성량"
      },
      {
       "type": "table",
       "head": [
        "구간",
        "광합성량",
        "까닭"
       ],
       "rows": [
        [
         "빛이 약할 때",
         "빛을 세게 할수록 늘어남",
         "빛이 모자랐기 때문"
        ],
        [
         "빛이 충분히 셀 때",
         "더 세게 해도 그대로",
         "이산화 탄소나 온도 같은 다른 조건이 모자라기 때문"
        ]
       ]
      },
      {
       "type": "tip",
       "kind": "이해",
       "title": "샌드위치 만들기",
       "text": "빵이 아무리 많아도 햄이 10장뿐이면 샌드위치는 10개예요. 빛이 충분해도 **다른 조건이 모자라면** 광합성량은 더 늘지 않아요."
      },
      {
       "type": "mistake",
       "wrong": "빛이 셀수록 광합성량은 끝없이 늘어난다.",
       "right": "어느 세기부터는 일정해진다.",
       "why": "그래프가 처음에는 올라가다가 나중에는 평평해져요."
      },
      {
       "type": "exam",
       "text": "그래프 위에 점 A, B, C를 찍고 **빛을 더 세게 하면 광합성량이 늘어나는 점**을 묻는 문제가 나와요."
      }
     ]
    },
    {
     "id": "s2-5-1-l2-c2",
     "title": "이산화 탄소의 농도",
     "star": 3,
     "blocks": [
      {
       "type": "key",
       "star": true,
       "text": "이산화 탄소의 농도가 높을수록 광합성량이 늘어나지만, ==어느 농도부터는 더 늘지 않고 일정해져요==."
      },
      {
       "type": "figure",
       "src": "science/img/s2-5-1-co2.svg",
       "alt": "가로축이 이산화 탄소의 농도, 세로축이 광합성량인 그래프. 농도가 높아질수록 광합성량이 늘어나다가 어느 농도부터는 더 늘지 않고 일정하다",
       "caption": "이산화 탄소의 농도와 광합성량"
      },
      {
       "type": "key",
       "star": false,
       "text": "빛의 세기 그래프와 **모양이 같아요**. 가로축의 이름을 꼭 확인하세요."
      },
      {
       "type": "tip",
       "kind": "이해",
       "title": "재료가 많아야 많이 만들어요",
       "text": "이산화 탄소는 광합성의 **재료**예요. 재료가 늘면 양분을 더 만들 수 있지만, 빛이나 온도가 그대로면 한계가 있어요."
      },
      {
       "type": "mistake",
       "wrong": "이산화 탄소는 해로운 기체라서 많을수록 광합성량이 줄어든다.",
       "right": "이산화 탄소의 농도가 높아지면 광합성량이 늘어나다가 일정해진다.",
       "why": "이산화 탄소는 식물에게 꼭 필요한 재료예요."
      },
      {
       "type": "more",
       "title": "더 알아보기",
       "text": "공기 속에 이산화 탄소는 약 0.04 %뿐이에요. 그래서 온실에서는 이산화 탄소를 넣어 주어 작물이 잘 자라게 하기도 해요."
      }
     ]
    },
    {
     "id": "s2-5-1-l2-c3",
     "title": "온도",
     "star": 3,
     "blocks": [
      {
       "type": "key",
       "star": true,
       "text": "온도가 높아질수록 광합성량이 늘어나지만, ==어느 온도(약 40 ℃)를 넘으면 크게 줄어들어요==."
      },
      {
       "type": "figure",
       "src": "science/img/s2-5-1-temp.svg",
       "alt": "가로축이 온도, 세로축이 광합성량인 그래프. 온도가 높아질수록 광합성량이 늘어나다가 약 40 ℃를 넘으면 크게 줄어든다",
       "caption": "온도와 광합성량"
      },
      {
       "type": "table",
       "head": [
        "환경 요인",
        "그래프의 끝 모양"
       ],
       "rows": [
        [
         "빛의 세기",
         "평평해져요"
        ],
        [
         "이산화 탄소의 농도",
         "평평해져요"
        ],
        [
         "온도",
         "뚝 떨어져요"
        ]
       ]
      },
      {
       "type": "tip",
       "kind": "암기",
       "title": "빛이는 평평, 온도는 뚝",
       "text": "**빛**의 세기와 **이**산화 탄소는 끝이 평평하고, **온도**만 끝이 뚝 떨어져요."
      },
      {
       "type": "mistake",
       "wrong": "온도는 높을수록 광합성에 좋다.",
       "right": "너무 높으면 광합성량이 크게 줄어든다.",
       "why": "식물에게도 알맞은 온도가 있어요. 너무 뜨거우면 광합성이 잘 일어나지 못해요."
      },
      {
       "type": "exam",
       "text": "세 그래프를 주고 **가로축에 알맞은 환경 요인**을 고르는 문제가 단골이에요. 끝이 떨어지는 것이 온도예요."
      }
     ]
    },
    {
     "id": "s2-5-1-l2-c4",
     "title": "실험 설계하기",
     "star": 2,
     "blocks": [
      {
       "type": "key",
       "star": true,
       "text": "환경 요인의 영향을 알아볼 때는 ==알아보려는 조건 한 가지만 다르게== 하고, 나머지 조건은 모두 같게 해요."
      },
      {
       "type": "figure",
       "src": "science/img/s2-5-1-exp.svg",
       "alt": "전등 앞에 검정말이 든 비커를 놓았다. 비커에는 탄산수소 나트륨 수용액이 들어 있고 검정말에서 산소 기포가 나온다. 전등과 비커 사이의 거리를 바꾼다",
       "caption": "빛의 세기를 바꾸며 기포 수를 세는 실험"
      },
      {
       "type": "table",
       "head": [
        "정할 것",
        "빛의 세기의 영향을 알아볼 때"
       ],
       "rows": [
        [
         "다르게 할 조건",
         "빛의 세기 (전등과의 거리)"
        ],
        [
         "같게 할 조건",
         "물의 온도, 이산화 탄소의 농도, 검정말의 양"
        ],
        [
         "측정할 것",
         "1분 동안 생긴 기포 수"
        ]
       ]
      },
      {
       "type": "key",
       "star": true,
       "text": "==기포(산소)가 많이 나올수록== 광합성이 활발하다는 뜻이에요."
      },
      {
       "type": "tip",
       "kind": "구분",
       "title": "가까우면 세다",
       "text": "전등과 **가까울수록 빛이 세고**, 멀수록 약해요. 거리가 늘면 기포 수는 줄어들어요."
      },
      {
       "type": "mistake",
       "wrong": "온도의 영향을 알아볼 때 온도와 빛의 세기를 함께 바꾼다.",
       "right": "온도만 바꾸고 빛의 세기는 같게 한다.",
       "why": "두 가지를 함께 바꾸면 무엇 때문에 결과가 달라졌는지 알 수 없어요."
      },
      {
       "type": "exam",
       "text": "**다르게 할 조건과 같게 할 조건**을 나누는 문제가 나와요."
      },
      {
       "type": "more",
       "title": "더 알아보기",
       "text": "탄산수소 나트륨은 물에 녹아 검정말에게 이산화 탄소를 넉넉하게 주는 물질이에요. 기포를 세는 대신 산소 센서로 산소의 양을 재기도 해요."
      }
     ]
    }
   ],
   "questions": [
    {
     "id": "s2-5-1-l2-mc01",
     "type": "mc",
     "instruction": "그림은 빛의 세기와 광합성량의 관계를 나타낸 그래프예요. <보기>에서 옳은 것만 있는 대로 고른 것을 고르세요. (이산화 탄소의 농도와 온도는 일정해요.)",
     "text": "",
     "figure": {
      "src": "science/img/s2-5-1-q-abc.svg",
      "alt": "빛의 세기와 광합성량 그래프. A와 B는 그래프가 올라가는 부분에 있고 B가 A보다 위에 있다. C는 그래프가 평평해진 부분에 있다"
     },
     "statements": [
      "ㄱ. A에서 빛을 더 세게 하면 광합성량이 늘어난다.",
      "ㄴ. C에서 빛을 더 세게 하면 광합성량이 크게 늘어난다.",
      "ㄷ. B보다 C에서 산소가 더 많이 만들어진다."
     ],
     "options": [
      "ㄱ",
      "ㄴ",
      "ㄱ, ㄷ",
      "ㄴ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
     ],
     "answer": 2,
     "fixedOrder": true,
     "explanation": "A는 빛이 모자란 때라 빛을 더 세게 하면 광합성량이 늘어나요. 광합성량이 많은 C에서 산소도 더 많이 나와요. ㄴ: C는 이미 평평한 부분이라 빛을 더 세게 해도 거의 늘지 않아요.",
     "cardRef": "s2-5-1-l2-c1",
     "star": true
    },
    {
     "id": "s2-5-1-l2-mc02",
     "type": "mc",
     "instruction": "가로축이 (1) 빛의 세기, (2) 이산화 탄소의 농도, (3) 온도일 때의 광합성량 그래프를 그림에서 찾아 차례대로 나타낸 것을 고르세요.",
     "text": "",
     "figure": {
      "src": "science/img/s2-5-1-q-graphs.svg",
      "alt": "세 그래프. (가)는 늘어나다가 평평해진다. (나)는 늘어나다가 크게 줄어든다. (다)는 처음부터 계속 줄어든다"
     },
     "options": [
      "(가), (가), (나)",
      "(가), (나), (가)",
      "(나), (가), (가)",
      "(가), (나), (다)",
      "(다), (다), (나)"
     ],
     "answer": 0,
     "explanation": "빛의 세기와 이산화 탄소의 농도는 끝이 평평한 (가), 온도는 끝이 뚝 떨어지는 (나)예요. '빛이는 평평, 온도는 뚝'으로 외워요.",
     "cardRef": "s2-5-1-l2-c3",
     "star": true
    },
    {
     "id": "s2-5-1-l2-mc03",
     "type": "mc",
     "instruction": "이산화 탄소의 농도와 광합성량의 관계로 옳은 것을 고르세요. (빛의 세기와 온도는 일정해요.)",
     "text": "",
     "options": [
      "농도가 높아질수록 늘어나다가 어느 농도부터 일정해진다.",
      "농도가 높아질수록 끝없이 늘어난다.",
      "농도가 높아질수록 계속 줄어든다.",
      "농도와 관계없이 처음부터 끝까지 일정하다.",
      "농도가 높아질수록 줄어들다가 다시 늘어난다."
     ],
     "answer": 0,
     "explanation": "이산화 탄소는 광합성의 재료라 늘리면 광합성량이 늘어나요. 하지만 빛과 온도가 그대로라 어느 농도부터는 더 늘지 않아요.",
     "cardRef": "s2-5-1-l2-c2",
     "star": true
    },
    {
     "id": "s2-5-1-l2-mc04",
     "type": "mc",
     "instruction": "온도와 광합성량에 대한 설명으로 옳은 것을 고르세요.",
     "text": "",
     "options": [
      "10 ℃보다 30 ℃에서 광합성이 활발하고, 60 ℃에서는 거의 일어나지 않는다.",
      "온도가 낮을수록 광합성이 활발하다.",
      "온도는 광합성량에 영향을 주지 않는다.",
      "60 ℃에서 광합성이 가장 활발하다.",
      "온도가 높을수록 늘어나다가 어느 온도부터 일정해진다."
     ],
     "answer": 0,
     "explanation": "온도가 높아지면 광합성량이 늘어나지만 약 40 ℃를 넘으면 크게 줄어들어요. '어느 때부터 일정해진다'는 빛의 세기와 이산화 탄소 농도의 특징이에요.",
     "cardRef": "s2-5-1-l2-c3",
     "star": true
    },
    {
     "id": "s2-5-1-l2-mc05",
     "type": "mc",
     "instruction": "표는 검정말에서 1분 동안 생긴 기포 수를 전등과의 거리에 따라 센 결과예요. 이 결과로 알 수 있는 것을 고르세요.",
     "text": "",
     "figure": {
      "src": "science/img/s2-5-1-q-dist.svg",
      "alt": "전등과의 거리와 1분 동안의 기포 수 표. 10 cm일 때 40개, 20 cm일 때 28개, 30 cm일 때 15개, 40 cm일 때 7개. 전등의 밝기와 물의 온도는 같게 했다"
     },
     "options": [
      "빛이 셀수록 광합성이 활발하다.",
      "빛이 약할수록 광합성이 활발하다.",
      "온도가 높을수록 광합성이 활발하다.",
      "이산화 탄소가 많을수록 광합성이 활발하다.",
      "검정말의 양이 많을수록 기포가 적게 나온다."
     ],
     "answer": 0,
     "explanation": "전등이 가까울수록 빛이 세요. 가까울 때 기포(산소)가 많았으니 빛이 셀수록 광합성이 활발하다는 것을 알 수 있어요. 온도는 같게 했으니 알 수 없어요.",
     "cardRef": "s2-5-1-l2-c4",
     "star": true
    },
    {
     "id": "s2-5-1-l2-mc06",
     "type": "mc",
     "instruction": "온도가 광합성량에 미치는 영향을 알아보는 실험을 설계하려고 해요. 다르게 해야 할 조건을 고르세요.",
     "text": "",
     "options": [
      "물의 온도",
      "전등과의 거리",
      "검정말의 양",
      "탄산수소 나트륨 수용액의 농도",
      "전등의 밝기"
     ],
     "answer": 0,
     "explanation": "알아보려는 조건인 온도만 다르게 해야 해요. 나머지를 함께 바꾸면 무엇 때문에 달라졌는지 알 수 없어요.",
     "cardRef": "s2-5-1-l2-c4",
     "star": true
    },
    {
     "id": "s2-5-1-l2-mc07",
     "type": "mc",
     "instruction": "겨울철 온실에서 딸기를 키울 때 이산화 탄소를 넣어 주기도 해요. 그 까닭으로 옳은 것을 고르세요.",
     "text": "",
     "options": [
      "광합성의 재료를 늘려 양분을 더 많이 만들게 하려고",
      "광합성이 일어나지 않게 막으려고",
      "온실 안의 빛을 더 세게 하려고",
      "딸기가 산소를 더 많이 흡수하게 하려고",
      "흙 속의 물을 모두 없애려고"
     ],
     "answer": 0,
     "explanation": "빛과 온도가 알맞을 때 이산화 탄소의 농도를 높이면 광합성량이 늘어나요. 그러면 양분이 많아져 작물이 잘 자라요.",
     "cardRef": "s2-5-1-l2-c2",
     "star": true
    },
    {
     "id": "s2-5-1-l2-mc08",
     "type": "mc",
     "instruction": "빛을 아주 세게 비추어 광합성량이 더 늘지 않는 식물이 있어요. 이 식물의 광합성량을 더 늘리는 방법으로 가장 알맞은 것을 고르세요. (지금 온도는 20 ℃이고 이산화 탄소는 모자라요.)",
     "text": "",
     "options": [
      "이산화 탄소의 농도를 높인다.",
      "빛을 더 세게 한다.",
      "온도를 5 ℃로 낮춘다.",
      "잎을 알루미늄 포일로 감싼다.",
      "이산화 탄소를 모두 없앤다."
     ],
     "answer": 0,
     "explanation": "빛은 이미 충분하니 더 세게 해도 소용이 없어요. 모자란 조건인 이산화 탄소를 늘려야 해요.",
     "cardRef": "s2-5-1-l2-c1",
     "star": true
    },
    {
     "id": "s2-5-1-l2-mc09",
     "type": "mc",
     "instruction": "검정말로 광합성 실험을 할 때 물에 탄산수소 나트륨을 녹이는 까닭을 고르세요.",
     "text": "",
     "options": [
      "검정말에게 이산화 탄소를 충분히 주려고",
      "검정말에게 산소를 충분히 주려고",
      "물의 온도를 높이려고",
      "빛을 더 세게 하려고",
      "기포의 색깔을 진하게 하려고"
     ],
     "answer": 0,
     "explanation": "탄산수소 나트륨은 물에 녹아 광합성의 재료인 이산화 탄소를 공급해요.",
     "cardRef": "s2-5-1-l2-c4",
     "star": false
    },
    {
     "id": "s2-5-1-l2-ox01",
     "type": "ox",
     "instruction": "맞으면 O, 틀리면 X를 고르세요.",
     "text": "빛이 아주 약할 때는 빛을 조금 더 세게 하면 광합성량이 늘어난다.",
     "answer": true,
     "explanation": "빛이 약할 때는 빛이 모자라서 광합성을 많이 못 해요. 이때는 빛을 세게 할수록 광합성량이 늘어나요.",
     "cardRef": "s2-5-1-l2-c1",
     "star": true
    },
    {
     "id": "s2-5-1-l2-ox02",
     "type": "ox",
     "instruction": "맞으면 O, 틀리면 X를 고르세요.",
     "text": "이산화 탄소의 농도와 광합성량의 그래프는 끝부분이 뚝 떨어지는 모양이다.",
     "answer": false,
     "explanation": "끝이 평평해지는 모양이에요. 뚝 떨어지는 것은 온도 그래프예요.",
     "cardRef": "s2-5-1-l2-c2",
     "star": true
    },
    {
     "id": "s2-5-1-l2-ox03",
     "type": "ox",
     "instruction": "맞으면 O, 틀리면 X를 고르세요.",
     "text": "온도의 영향을 알아보는 실험에서는 전등과 검정말 사이의 거리를 같게 해야 한다.",
     "answer": true,
     "explanation": "거리가 달라지면 빛의 세기도 달라져요. 온도만 다르게 하고 빛의 세기는 같게 해야 해요.",
     "cardRef": "s2-5-1-l2-c4",
     "star": true
    },
    {
     "id": "s2-5-1-l2-sa01",
     "type": "short",
     "instruction": "빈칸에 알맞은 말을 쓰세요.",
     "text": "광합성에 영향을 주는 환경 요인에는 빛의 세기, 온도, ___의 농도가 있다.",
     "answers": [
      "이산화 탄소",
      "이산화탄소",
      "CO₂",
      "CO2"
     ],
     "explanation": "이산화 탄소는 광합성의 재료예요. 그래서 농도가 달라지면 광합성량도 달라져요.",
     "cardRef": "s2-5-1-l2-c2",
     "star": true
    },
    {
     "id": "s2-5-1-l2-sa02",
     "type": "short",
     "instruction": "빈칸에 알맞은 말을 쓰세요.",
     "text": "검정말이 든 비커를 전등에서 멀리 옮길수록 검정말이 받는 ___의 세기가 약해져서 기포 수가 줄어든다.",
     "answers": [
      "빛",
      "빛에너지"
     ],
     "explanation": "전등과의 거리로 빛의 세기를 조절해요. 멀수록 빛이 약해 광합성량이 줄어요.",
     "cardRef": "s2-5-1-l2-c4",
     "star": true
    },
    {
     "id": "s2-5-1-l2-sa03",
     "type": "short",
     "instruction": "빈칸에 알맞은 말을 쓰세요.",
     "text": "광합성량이 늘어나다가 약 40 ℃를 넘으면 크게 줄어드는 것은 광합성에 영향을 주는 환경 요인 가운데 ___의 특징이다.",
     "answers": [
      "온도"
     ],
     "explanation": "끝이 뚝 떨어지는 그래프는 온도뿐이에요. 빛의 세기와 이산화 탄소의 농도는 끝이 평평해요.",
     "cardRef": "s2-5-1-l2-c3",
     "star": true
    }
   ]
  },
  "s2-5-1-l3": {
   "id": "s2-5-1-l3",
   "subject": "science",
   "grade": "중2",
   "book": "과학2",
   "unit": {
    "id": "s2-5",
    "order": 5,
    "title": "식물과 에너지"
   },
   "chapter": {
    "id": "s2-5-1",
    "order": 1,
    "title": "광합성과 에너지"
   },
   "order": 3,
   "title": "잎의 구조와 기체의 출입",
   "goals": [
    "잎의 구조와 각 부분이 하는 일을 말할 수 있다.",
    "기공과 공변세포의 특징을 설명할 수 있다.",
    "광합성에 필요한 물질이 들어오는 길을 설명할 수 있다."
   ],
   "testPlan": {
    "mc": 3,
    "ox": 1,
    "short": 1
   },
   "review": {
    "status": "reviewed",
    "note": "Claude 작성, Gemini·GPT 검토 (2026-12-28). 부모님이 정한 곳을 고침."
   },
   "cards": [
    {
     "id": "s2-5-1-l3-c1",
     "title": "잎의 구조",
     "star": 3,
     "blocks": [
      {
       "type": "key",
       "star": true,
       "text": "잎에서 광합성이 가장 활발한 곳은 ==엽록체가 많은 잎살 세포==예요."
      },
      {
       "type": "figure",
       "src": "science/img/s2-5-1-leaf.svg",
       "alt": "잎을 잘라 본 단면. 맨 위와 맨 아래는 표피이고 그 사이에 엽록체가 많은 잎살 세포가 있다. 가운데 잎맥에는 물관과 체관이 있다. 아래쪽 표피에는 공변세포 두 개 사이에 기공이 있다",
       "caption": "잎의 단면"
      },
      {
       "type": "table",
       "head": [
        "부분",
        "특징",
        "하는 일"
       ],
       "rows": [
        [
         "표피",
         "엽록체가 거의 없어 투명해요",
         "잎을 덮어 보호하고 빛을 통과시켜요"
        ],
        [
         "잎살 세포",
         "엽록체가 많아요",
         "광합성을 해요"
        ],
        [
         "잎맥",
         "물관과 체관이 모여 있어요",
         "물과 양분이 지나가요"
        ]
       ]
      },
      {
       "type": "tip",
       "kind": "이해",
       "title": "잎은 광합성 공장",
       "text": "**표피**는 유리 지붕, **잎살**은 기계가 가득한 작업장, **잎맥**은 물건을 나르는 도로예요."
      },
      {
       "type": "mistake",
       "wrong": "잎의 가장 바깥쪽인 표피에서 광합성이 가장 활발하다.",
       "right": "안쪽의 잎살 세포에서 가장 활발하다.",
       "why": "표피를 이루는 세포에는 대부분 엽록체가 없어요."
      },
      {
       "type": "exam",
       "text": "잎의 단면 그림에서 **광합성이 가장 활발한 곳**을 고르는 문제가 나와요."
      },
      {
       "type": "more",
       "title": "더 알아보기",
       "text": "잎이 넓적하고 얇은 것은 빛을 많이 받고 기체가 안쪽까지 쉽게 드나들게 하는 데 유리해요."
      }
     ]
    },
    {
     "id": "s2-5-1-l3-c2",
     "title": "기공과 공변세포",
     "star": 3,
     "blocks": [
      {
       "type": "key",
       "star": true,
       "text": "**기공**: 잎의 표피에 있는 작은 구멍으로, ==기체가 드나드는 통로==예요. **공변세포** 두 개가 둘러싸고 있어요."
      },
      {
       "type": "figure",
       "src": "science/img/s2-5-1-stoma.svg",
       "alt": "잎의 표면을 크게 본 모습. 왼쪽은 공변세포 두 개 사이의 기공이 열려 기체가 드나들고, 오른쪽은 기공이 닫혀 기체가 거의 드나들지 못한다",
       "caption": "열린 기공과 닫힌 기공"
      },
      {
       "type": "key",
       "star": true,
       "text": "공변세포의 모양이 변하면서 ==기공이 열리고 닫혀요==. 보통 빛이 있는 낮에 열리고 밤에 닫혀요."
      },
      {
       "type": "table",
       "head": [
        "표피에 있는 세포",
        "엽록체",
        "모양"
       ],
       "rows": [
        [
         "표피 세포",
         "대부분 없어요",
         "퍼즐 조각처럼 맞물려 있어요"
        ],
        [
         "공변세포",
         "있어요",
         "콩팥 모양 두 개가 마주 보고 있어요"
        ]
       ]
      },
      {
       "type": "tip",
       "kind": "암기",
       "title": "공변세포는 문지기",
       "text": "문지기 **둘**이 마주 서서 **문(기공)**을 열고 닫아요. 문지기는 초록색 옷(**엽록체**)을 입었어요."
      },
      {
       "type": "mistake",
       "wrong": "공변세포도 표피에 있으니 엽록체가 없다.",
       "right": "공변세포에는 엽록체가 있다.",
       "why": "그래서 현미경으로 보면 공변세포만 초록색 알갱이가 보여요."
      },
      {
       "type": "exam",
       "text": "현미경으로 본 표피 그림에서 **공변세포와 기공의 이름과 특징**을 물어요."
      }
     ]
    },
    {
     "id": "s2-5-1-l3-c3",
     "title": "광합성 재료가 들어오는 길",
     "star": 2,
     "blocks": [
      {
       "type": "key",
       "star": true,
       "text": "이산화 탄소는 ==잎의 기공==으로 들어오고, 물은 ==뿌리==에서 흡수되어 물관을 따라 잎까지 올라가요."
      },
      {
       "type": "figure",
       "src": "science/img/s2-5-1-path.svg",
       "alt": "식물 전체 모습. 이산화 탄소는 잎의 기공으로 들어오고, 물은 뿌리로 들어와 물관을 따라 잎까지 올라간다. 산소는 기공으로 나간다",
       "caption": "물과 기체가 드나드는 길"
      },
      {
       "type": "table",
       "head": [
        "물질",
        "드나드는 길"
       ],
       "rows": [
        [
         "이산화 탄소 (재료)",
         "공기 → 기공 → 잎살 세포"
        ],
        [
         "물 (재료)",
         "흙 → 뿌리 → 줄기의 물관 → 잎"
        ],
        [
         "산소 (산물)",
         "잎살 세포 → 기공 → 공기"
        ]
       ]
      },
      {
       "type": "tip",
       "kind": "구분",
       "title": "기체는 기공, 물은 물관",
       "text": "**기**체는 **기**공으로, **물**은 **물**관으로! 첫 글자가 같아요."
      },
      {
       "type": "mistake",
       "wrong": "광합성에 쓰는 물은 잎의 기공으로 들어온다.",
       "right": "물은 뿌리에서 흡수되어 물관으로 올라온다.",
       "why": "비가 와도 잎의 표면은 물을 거의 빨아들이지 않아요."
      },
      {
       "type": "exam",
       "text": "기공을 막으면 **광합성량이 어떻게 되는지** 까닭과 함께 묻는 문제가 나와요."
      },
      {
       "type": "more",
       "title": "더 알아보기",
       "text": "잎까지 올라온 물의 일부는 수증기가 되어 기공으로 빠져나가요. 이것이 초등학교에서 배운 **증산 작용**이에요. 증산 작용은 뿌리의 물을 잎까지 끌어 올리는 데 도움을 줘요."
      }
     ]
    }
   ],
   "questions": [
    {
     "id": "s2-5-1-l3-mc01",
     "type": "mc",
     "instruction": "그림은 잎의 단면이에요. A~D 가운데 광합성이 가장 활발하게 일어나는 곳과 그 까닭을 바르게 짝 지은 것을 고르세요.",
     "text": "",
     "figure": {
      "src": "science/img/s2-5-1-q-leaf.svg",
      "alt": "잎을 잘라 본 단면. A는 맨 위의 얇은 세포층, B는 초록색 알갱이가 많은 길쭉한 세포, C는 가운데의 둥근 관 다발, D는 아래쪽 표피의 작은 구멍이다"
     },
     "options": [
      "B – 엽록체가 많기 때문",
      "A – 빛을 가장 먼저 받기 때문",
      "C – 물이 지나가기 때문",
      "D – 기체가 드나들기 때문",
      "A – 엽록체가 가장 많기 때문"
     ],
     "answer": 0,
     "explanation": "B는 잎살 세포예요. 광합성은 엽록체에서 일어나니 엽록체가 많은 잎살 세포에서 가장 활발해요. A(표피)에는 엽록체가 거의 없어요.",
     "cardRef": "s2-5-1-l3-c1",
     "star": true
    },
    {
     "id": "s2-5-1-l3-mc02",
     "type": "mc",
     "instruction": "그림은 잎의 단면이에요. <보기>에서 옳은 것만 있는 대로 고른 것을 고르세요.",
     "text": "",
     "figure": {
      "src": "science/img/s2-5-1-q-leaf.svg",
      "alt": "잎을 잘라 본 단면. A는 맨 위의 얇은 세포층, B는 초록색 알갱이가 많은 길쭉한 세포, C는 가운데의 둥근 관 다발, D는 아래쪽 표피의 작은 구멍이다"
     },
     "statements": [
      "ㄱ. A의 세포에는 엽록체가 거의 없다.",
      "ㄴ. C는 물과 양분이 지나가는 통로이다.",
      "ㄷ. D는 광합성에 필요한 물을 흡수하는 곳이다."
     ],
     "options": [
      "ㄱ",
      "ㄷ",
      "ㄱ, ㄴ",
      "ㄴ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
     ],
     "answer": 2,
     "fixedOrder": true,
     "explanation": "A는 표피, C는 물관과 체관이 모인 잎맥이에요. ㄷ: D는 기공으로, 기체가 드나드는 곳이에요. 물은 뿌리에서 흡수해요.",
     "cardRef": "s2-5-1-l3-c1",
     "star": true
    },
    {
     "id": "s2-5-1-l3-mc03",
     "type": "mc",
     "instruction": "그림은 현미경으로 본 잎의 표면이에요. 이에 대한 설명으로 옳은 것을 고르세요.",
     "text": "",
     "figure": {
      "src": "science/img/s2-5-1-q-stoma.svg",
      "alt": "현미경으로 본 잎의 표면. A는 퍼즐 모양의 넓은 세포, B는 초록색 알갱이가 있고 마주 보는 콩팥 모양 세포, C는 두 B 사이의 구멍이다"
     },
     "options": [
      "B는 공변세포이고 엽록체가 있다.",
      "A는 공변세포이고 엽록체가 많다.",
      "B는 표피 세포이고 엽록체가 없다.",
      "C는 물을 흡수하는 뿌리털이다.",
      "C는 항상 열려 있고 닫히지 않는다."
     ],
     "answer": 0,
     "explanation": "마주 보는 콩팥 모양의 B가 공변세포, 그 사이의 C가 기공, 나머지 A가 표피 세포예요. 공변세포에는 엽록체가 있어요.",
     "cardRef": "s2-5-1-l3-c2",
     "star": true
    },
    {
     "id": "s2-5-1-l3-mc04",
     "type": "mc",
     "instruction": "기공에 대한 설명으로 옳은 것을 고르세요.",
     "text": "",
     "options": [
      "이산화 탄소와 산소가 드나드는 통로이다.",
      "양분이 온몸으로 이동하는 관이다.",
      "빛을 흡수하는 초록색 색소이다.",
      "뿌리에서 물을 흡수하는 세포이다.",
      "잎에서 녹말을 저장하는 곳이다."
     ],
     "answer": 0,
     "explanation": "기공은 공변세포 두 개가 만든 구멍으로, 기체가 드나들어요. 양분이 지나가는 관은 체관, 초록색 색소는 엽록소예요.",
     "cardRef": "s2-5-1-l3-c2",
     "star": true
    },
    {
     "id": "s2-5-1-l3-mc05",
     "type": "mc",
     "instruction": "광합성에 필요한 이산화 탄소와 물이 식물의 몸속으로 들어오는 곳을 바르게 짝 지은 것을 고르세요.",
     "text": "",
     "options": [
      "이산화 탄소 – 기공, 물 – 뿌리",
      "이산화 탄소 – 뿌리, 물 – 기공",
      "이산화 탄소 – 기공, 물 – 기공",
      "이산화 탄소 – 체관, 물 – 뿌리",
      "이산화 탄소 – 뿌리, 물 – 체관"
     ],
     "answer": 0,
     "explanation": "이산화 탄소는 공기에서 기공으로, 물은 흙에서 뿌리로 들어와요. '기체는 기공, 물은 물관'이에요.",
     "cardRef": "s2-5-1-l3-c3",
     "star": true
    },
    {
     "id": "s2-5-1-l3-mc06",
     "type": "mc",
     "instruction": "기공이 뒷면에 많은 어떤 식물의 잎 뒷면에 바셀린을 두껍게 발라 기공을 막고 햇빛을 비추었어요. 광합성량의 변화와 그 까닭으로 옳은 것을 고르세요.",
     "text": "",
     "options": [
      "줄어든다. 이산화 탄소가 잘 들어오지 못하기 때문이다.",
      "늘어난다. 산소가 밖으로 나가지 않기 때문이다.",
      "줄어든다. 뿌리에서 물이 흡수되지 않기 때문이다.",
      "늘어난다. 이산화 탄소가 더 많이 들어오기 때문이다.",
      "변함없다. 광합성에는 기체가 필요하지 않기 때문이다."
     ],
     "answer": 0,
     "explanation": "바셀린이 기공을 막으면 광합성의 재료인 이산화 탄소가 들어올 길이 막혀요. 재료가 모자라니 광합성량이 줄어들어요.",
     "cardRef": "s2-5-1-l3-c3",
     "star": true
    },
    {
     "id": "s2-5-1-l3-mc07",
     "type": "mc",
     "instruction": "햇빛이 강한 낮에 광합성이 활발한 잎의 기공으로 주로 들어오는 기체와 나가는 기체를 차례대로 나타낸 것을 고르세요.",
     "text": "",
     "options": [
      "이산화 탄소, 산소",
      "산소, 이산화 탄소",
      "수소, 산소",
      "산소, 질소",
      "이산화 탄소, 수소"
     ],
     "answer": 0,
     "explanation": "광합성의 재료인 이산화 탄소가 들어오고, 산물인 산소가 나가요.",
     "cardRef": "s2-5-1-l3-c3",
     "star": true
    },
    {
     "id": "s2-5-1-l3-mc08",
     "type": "mc",
     "instruction": "잎의 표피를 벗겨 현미경으로 관찰했어요. 공변세포를 표피 세포와 구별하는 방법으로 가장 알맞은 것을 고르세요.",
     "text": "",
     "options": [
      "초록색 알갱이(엽록체)가 보이는지 확인한다.",
      "세포의 수가 더 많은 것을 찾는다.",
      "청람색으로 보이는 것을 찾는다.",
      "물관이 들어 있는 세포를 찾는다.",
      "퍼즐 조각처럼 맞물린 세포를 찾는다."
     ],
     "answer": 0,
     "explanation": "표피 세포에는 엽록체가 거의 없지만 공변세포에는 엽록체가 있어요. 퍼즐 조각처럼 맞물린 것은 표피 세포예요.",
     "cardRef": "s2-5-1-l3-c2",
     "star": false
    },
    {
     "id": "s2-5-1-l3-mc09",
     "type": "mc",
     "instruction": "잎의 표피 세포가 대부분 투명한 것이 광합성에 유리한 까닭을 고르세요.",
     "text": "",
     "options": [
      "빛이 안쪽의 잎살 세포까지 잘 도달하기 때문",
      "표피에서 광합성이 가장 활발하게 일어나기 때문",
      "물이 표피로 흡수되기 쉽기 때문",
      "빛을 모두 반사하기 때문",
      "엽록체를 많이 저장할 수 있기 때문"
     ],
     "answer": 0,
     "explanation": "투명한 표피는 유리창처럼 빛을 통과시켜요. 그래서 엽록체가 많은 잎살 세포가 빛을 많이 받을 수 있어요.",
     "cardRef": "s2-5-1-l3-c1",
     "star": false
    },
    {
     "id": "s2-5-1-l3-ox01",
     "type": "ox",
     "instruction": "맞으면 O, 틀리면 X를 고르세요.",
     "text": "기공은 공변세포 두 개가 둘러싸고 있는 구멍이다.",
     "answer": true,
     "explanation": "공변세포의 모양이 변하면서 기공이 열리고 닫혀요.",
     "cardRef": "s2-5-1-l3-c2",
     "star": true
    },
    {
     "id": "s2-5-1-l3-ox02",
     "type": "ox",
     "instruction": "맞으면 O, 틀리면 X를 고르세요.",
     "text": "기공은 하루 종일 활짝 열려 있고 닫히지 않는다.",
     "answer": false,
     "explanation": "보통 빛이 있는 낮에 열리고 밤에 닫혀요. 공변세포가 여닫는 문지기 역할을 해요.",
     "cardRef": "s2-5-1-l3-c2",
     "star": true
    },
    {
     "id": "s2-5-1-l3-ox03",
     "type": "ox",
     "instruction": "맞으면 O, 틀리면 X를 고르세요.",
     "text": "뿌리에서 흡수한 물은 물관을 따라 잎까지 올라간다.",
     "answer": true,
     "explanation": "물은 뿌리, 줄기, 잎맥으로 이어진 물관을 따라 올라가서 광합성에 쓰여요.",
     "cardRef": "s2-5-1-l3-c3",
     "star": true
    },
    {
     "id": "s2-5-1-l3-sa01",
     "type": "short",
     "instruction": "빈칸에 알맞은 말을 쓰세요.",
     "text": "콩팥 모양 두 개가 마주 보며 기공을 여닫는 세포의 이름은 ___이다.",
     "answers": [
      "공변세포",
      "공변 세포"
     ],
     "explanation": "표피에 있지만 엽록체가 있다는 점도 함께 기억하세요.",
     "cardRef": "s2-5-1-l3-c2",
     "star": true
    },
    {
     "id": "s2-5-1-l3-sa02",
     "type": "short",
     "instruction": "빈칸에 알맞은 말을 쓰세요.",
     "text": "광합성에 필요한 이산화 탄소는 잎의 표피에 있는 작은 구멍인 ___(으)로 들어온다.",
     "answers": [
      "기공"
     ],
     "explanation": "산소도 기공으로 나가요. 기체는 기공, 물은 물관이에요.",
     "cardRef": "s2-5-1-l3-c3",
     "star": true
    },
    {
     "id": "s2-5-1-l3-sa03",
     "type": "short",
     "instruction": "빈칸에 알맞은 말을 쓰세요.",
     "text": "잎의 표피 안쪽에 있고 엽록체가 많아 광합성이 활발하게 일어나는 세포를 ___ 세포라고 한다.",
     "answers": [
      "잎살",
      "잎살 세포",
      "엽육"
     ],
     "explanation": "잎살 세포에는 엽록체가 많이 들어 있어요. 표피는 투명해서 빛을 잘 통과시켜요.",
     "cardRef": "s2-5-1-l3-c1",
     "star": true
    }
   ]
  },
  "s2-5-2-l1": {
   "id": "s2-5-2-l1",
   "subject": "science",
   "grade": "중2",
   "book": "과학2",
   "unit": {
    "id": "s2-5",
    "order": 5,
    "title": "식물과 에너지"
   },
   "chapter": {
    "id": "s2-5-2",
    "order": 2,
    "title": "식물의 호흡과 에너지"
   },
   "order": 1,
   "title": "식물의 호흡",
   "goals": [
    "식물의 호흡에 쓰이는 물질과 생기는 물질을 말할 수 있다.",
    "식물의 호흡이 일어나는 곳과 때를 말할 수 있다.",
    "식물이 호흡하는 것을 확인하는 실험을 설명할 수 있다."
   ],
   "testPlan": {
    "mc": 3,
    "ox": 1,
    "short": 1
   },
   "review": {
    "status": "reviewed",
    "note": "Claude 작성, Gemini·GPT 검토 (2026-12-28). 부모님이 정한 곳을 고침."
   },
   "cards": [
    {
     "id": "s2-5-2-l1-c1",
     "title": "식물도 숨을 쉬어요",
     "star": 3,
     "blocks": [
      {
       "type": "key",
       "star": true,
       "text": "**식물의 호흡**: ==산소를 이용해 포도당을 분해하여 생활에 필요한 에너지를 얻는 과정==이에요."
      },
      {
       "type": "formula",
       "text": "포도당 + 산소 → 이산화 탄소 + 물 + 에너지",
       "unit": ""
      },
      {
       "type": "figure",
       "src": "science/img/s2-5-2-resp.svg",
       "alt": "화분에 심은 식물로 포도당과 산소가 들어가고, 이산화 탄소와 물, 에너지가 나온다",
       "caption": "호흡에 쓰이는 물질과 생기는 물질"
      },
      {
       "type": "key",
       "star": true,
       "text": "호흡은 ==살아 있는 모든 세포==에서 ==낮과 밤에 항상== 일어나요. 잎뿐 아니라 줄기, 뿌리, 꽃, 씨에서도 일어나요."
      },
      {
       "type": "tip",
       "kind": "이해",
       "title": "살아 있으면 멈추지 않아요",
       "text": "잠을 잘 때도 우리가 숨을 쉬듯, 식물도 살아 있는 동안 **쉬지 않고** 호흡해요."
      },
      {
       "type": "mistake",
       "wrong": "식물은 낮에는 호흡하지 않고 밤에만 호흡한다.",
       "right": "식물은 낮과 밤에 항상 호흡한다.",
       "why": "낮에는 광합성에 가려져 눈에 띄지 않을 뿐이에요."
      },
      {
       "type": "exam",
       "text": "호흡이 일어나는 **때(항상)**와 **곳(살아 있는 모든 세포)**을 묻는 문제가 단골이에요."
      }
     ]
    },
    {
     "id": "s2-5-2-l1-c2",
     "title": "호흡으로 얻은 에너지의 쓰임",
     "star": 2,
     "blocks": [
      {
       "type": "key",
       "star": true,
       "text": "호흡으로 얻은 에너지는 ==싹을 틔우고, 자라고, 꽃을 피우고, 열매를 맺는 데== 쓰여요."
      },
      {
       "type": "key",
       "star": true,
       "text": "그래서 **싹이 틀 때, 꽃이 필 때**처럼 에너지가 많이 필요한 때에 호흡이 특히 활발해요."
      },
      {
       "type": "figure",
       "src": "science/img/s2-5-2-bean.svg",
       "alt": "보온병 두 개에 싹이 트는 콩과 삶은 콩을 넣고 하루 두었다. 싹이 트는 콩은 온도가 올라가고 삶은 콩은 변화가 없다",
       "caption": "싹이 트는 콩과 삶은 콩의 온도"
      },
      {
       "type": "key",
       "star": true,
       "text": "싹이 트는 콩은 활발하게 호흡해요. 이때 나온 에너지의 일부가 ==열==이 되어 온도가 올라가요."
      },
      {
       "type": "tip",
       "kind": "이해",
       "title": "운동하면 더워지듯",
       "text": "우리 몸도 많이 움직이면 더워져요. 호흡이 활발하면 **열**도 많이 나요."
      },
      {
       "type": "mistake",
       "wrong": "삶은 콩도 호흡하므로 온도가 올라간다.",
       "right": "삶은 콩은 호흡하지 않아 온도가 변하지 않는다.",
       "why": "삶으면 세포가 죽어요. 호흡은 살아 있는 세포에서만 일어나요."
      },
      {
       "type": "more",
       "title": "더 알아보기",
       "text": "앉은부채라는 식물은 꽃이 필 때 호흡으로 많은 열을 내요. 그래서 이른 봄에 둘레의 눈을 녹이며 꽃을 피우기도 해요."
      }
     ]
    },
    {
     "id": "s2-5-2-l1-c3",
     "title": "호흡을 확인하는 실험",
     "star": 3,
     "blocks": [
      {
       "type": "key",
       "star": true,
       "text": "석회수는 이산화 탄소를 만나면 ==뿌옇게 흐려져요==."
      },
      {
       "type": "figure",
       "src": "science/img/s2-5-2-spinach.svg",
       "alt": "시금치를 넣고 묶은 봉지를 어두운 곳에 하루 둔 뒤, 봉지 속 기체를 석회수에 넣었더니 뿌옇게 흐려졌다",
       "caption": "시금치의 호흡을 확인하는 실험"
      },
      {
       "type": "table",
       "head": [
        "실험 과정",
        "하는 까닭"
       ],
       "rows": [
        [
         "봉지를 어두운 곳에 두기",
         "광합성이 일어나지 않게 하려고"
        ],
        [
         "빈 봉지도 함께 준비하기",
         "시금치 때문에 생긴 변화인지 비교하려고"
        ],
        [
         "기체를 석회수에 넣기",
         "이산화 탄소가 생겼는지 확인하려고"
        ]
       ]
      },
      {
       "type": "key",
       "star": true,
       "text": "시금치를 넣은 봉지의 기체만 석회수를 흐리게 해요. 시금치가 호흡하여 ==이산화 탄소==를 내보냈기 때문이에요."
      },
      {
       "type": "tip",
       "kind": "구분",
       "title": "어둠이 필요한 까닭",
       "text": "빛이 있으면 **광합성**으로 이산화 탄소를 다시 써 버려요. 호흡만 보려면 빛을 막아야 해요."
      },
      {
       "type": "mistake",
       "wrong": "석회수가 흐려진 것은 산소가 생겼기 때문이다.",
       "right": "이산화 탄소가 생겼기 때문이다.",
       "why": "산소는 석회수를 흐리게 하지 못해요. 산소는 향불로 확인해요."
      },
      {
       "type": "exam",
       "text": "**어두운 곳에 두는 까닭**과 **석회수의 변화**를 함께 물어요."
      }
     ]
    }
   ],
   "questions": [
    {
     "id": "s2-5-2-l1-mc01",
     "type": "mc",
     "instruction": "식물이 호흡할 때 일어나는 일로 옳은 것을 고르세요.",
     "text": "",
     "options": [
      "포도당을 분해하여 에너지를 얻는다.",
      "빛에너지를 흡수하여 포도당을 만든다.",
      "엽록체에서 물과 이산화 탄소를 쓴다.",
      "낮에는 멈추었다가 밤에만 일어난다.",
      "산소를 만들어 밖으로 내보낸다."
     ],
     "answer": 0,
     "explanation": "호흡은 포도당과 산소로 이산화 탄소와 물을 만들며 에너지를 얻는 과정이에요. 호흡은 낮과 밤에 항상 일어나고, 산소는 만드는 것이 아니라 써요.",
     "cardRef": "s2-5-2-l1-c1",
     "star": true
    },
    {
     "id": "s2-5-2-l1-mc02",
     "type": "mc",
     "instruction": "식물의 호흡에 쓰이는 물질과 생기는 물질을 바르게 짝 지은 것을 고르세요.",
     "text": "",
     "options": [
      "포도당, 산소 → 이산화 탄소, 물",
      "이산화 탄소, 물 → 포도당, 산소",
      "포도당, 이산화 탄소 → 산소, 물",
      "산소, 물 → 포도당, 이산화 탄소",
      "포도당, 물 → 산소, 이산화 탄소"
     ],
     "answer": 0,
     "explanation": "호흡은 포도당과 산소를 써서 이산화 탄소와 물을 만들어요. 순서가 거꾸로 된 것은 광합성이에요.",
     "cardRef": "s2-5-2-l1-c1",
     "star": true
    },
    {
     "id": "s2-5-2-l1-mc03",
     "type": "mc",
     "instruction": "식물에서 호흡이 일어나는 곳과 때를 바르게 나타낸 것을 고르세요.",
     "text": "",
     "options": [
      "살아 있는 모든 세포에서, 낮과 밤에 항상",
      "엽록체가 있는 세포에서, 낮에만",
      "살아 있는 모든 세포에서, 밤에만",
      "잎의 기공에서만, 낮과 밤에 항상",
      "뿌리의 세포에서만, 밤에만"
     ],
     "answer": 0,
     "explanation": "호흡은 에너지를 얻는 과정이라 살아 있는 세포라면 언제나 해야 해요. 잎뿐 아니라 뿌리, 줄기, 씨에서도 일어나요.",
     "cardRef": "s2-5-2-l1-c1",
     "star": true
    },
    {
     "id": "s2-5-2-l1-mc04",
     "type": "mc",
     "instruction": "그림의 (가)와 (나) 봉지를 어두운 곳에 하루 둔 뒤 봉지 속 기체를 각각 석회수에 넣었어요. <보기>에서 옳은 것만 있는 대로 고른 것을 고르세요.",
     "text": "",
     "figure": {
      "src": "science/img/s2-5-2-q-bags.svg",
      "alt": "입구를 묶은 봉지 두 개와 석회수. (가) 봉지에는 시금치가 들어 있고 (나) 봉지는 비어 있다. 두 봉지를 어두운 곳에 하루 두었다"
     },
     "statements": [
      "ㄱ. (가)의 기체를 넣은 석회수는 뿌옇게 흐려진다.",
      "ㄴ. (나)의 기체를 넣은 석회수도 (가)만큼 흐려진다.",
      "ㄷ. (가)의 시금치는 호흡하여 이산화 탄소를 내보냈다."
     ],
     "options": [
      "ㄱ",
      "ㄴ",
      "ㄱ, ㄷ",
      "ㄴ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
     ],
     "answer": 2,
     "fixedOrder": true,
     "explanation": "(가)의 시금치가 호흡하여 이산화 탄소를 내보냈으니 석회수가 뿌옇게 흐려져요. ㄴ: (나)는 시금치가 없어 이산화 탄소가 늘지 않으니 석회수가 거의 변하지 않아요.",
     "cardRef": "s2-5-2-l1-c3",
     "star": true
    },
    {
     "id": "s2-5-2-l1-mc05",
     "type": "mc",
     "instruction": "시금치의 호흡을 확인하는 실험에서 봉지를 어두운 곳에 두는 까닭을 고르세요.",
     "text": "",
     "options": [
      "광합성이 일어나지 않게 하려고",
      "호흡이 일어나지 않게 하려고",
      "시금치의 온도를 높이려고",
      "석회수의 색깔을 바꾸려고",
      "시금치가 산소를 더 많이 만들게 하려고"
     ],
     "answer": 0,
     "explanation": "빛이 있으면 시금치가 호흡으로 생긴 이산화 탄소를 광합성에 다시 써요. 호흡만 알아보려면 빛을 막아야 해요.",
     "cardRef": "s2-5-2-l1-c3",
     "star": true
    },
    {
     "id": "s2-5-2-l1-mc06",
     "type": "mc",
     "instruction": "표는 보온병에 넣은 콩의 온도 변화예요. (가)의 온도만 올라간 까닭으로 옳은 것을 고르세요.",
     "text": "",
     "figure": {
      "src": "science/img/s2-5-2-q-seeds.svg",
      "alt": "보온병 두 개의 온도 표. (가) 싹이 트는 콩은 처음 20 ℃에서 하루 뒤 27 ℃가 되었다. (나) 삶은 콩은 처음과 하루 뒤 모두 20 ℃이다"
     },
     "options": [
      "싹이 트는 콩이 호흡하면서 열이 나왔기 때문",
      "싹이 트는 콩이 광합성으로 빛을 냈기 때문",
      "삶은 콩이 열을 모두 흡수했기 때문",
      "싹이 트는 콩이 이산화 탄소를 흡수했기 때문",
      "보온병이 바깥의 열을 빨아들였기 때문"
     ],
     "answer": 0,
     "explanation": "싹이 틀 때는 호흡이 활발해요. 호흡으로 얻은 에너지의 일부가 열로 나와 온도가 올라가요. 삶은 콩은 죽어서 호흡하지 않아요.",
     "cardRef": "s2-5-2-l1-c2",
     "star": true
    },
    {
     "id": "s2-5-2-l1-mc07",
     "type": "mc",
     "instruction": "다음 가운데 호흡이 가장 활발하게 일어나는 것을 고르세요.",
     "text": "",
     "options": [
      "물을 머금고 싹이 트기 시작한 씨",
      "봉투에 넣어 둔 바싹 마른 씨",
      "끓는 물에 삶은 씨",
      "오래전에 말라 죽은 잎",
      "불에 볶은 씨"
     ],
     "answer": 0,
     "explanation": "싹이 틀 때는 에너지가 많이 필요해서 호흡이 활발해요. 삶거나 볶은 씨와 죽은 잎은 호흡하지 않고, 마른 씨는 호흡을 아주 조금만 해요.",
     "cardRef": "s2-5-2-l1-c2",
     "star": true
    },
    {
     "id": "s2-5-2-l1-mc08",
     "type": "mc",
     "instruction": "식물이 호흡으로 얻은 에너지를 쓰는 예로 알맞지 않은 것을 고르세요.",
     "text": "",
     "options": [
      "햇볕을 받은 잎이 따뜻해진다.",
      "씨에서 싹이 튼다.",
      "꽃봉오리가 열려 꽃이 핀다.",
      "줄기가 길게 자란다.",
      "열매가 커진다."
     ],
     "answer": 0,
     "explanation": "잎이 햇볕에 데워지는 것은 햇빛 때문이지 식물이 에너지를 쓴 것이 아니에요. 나머지는 모두 호흡으로 얻은 에너지가 필요해요.",
     "cardRef": "s2-5-2-l1-c2",
     "star": false
    },
    {
     "id": "s2-5-2-l1-mc09",
     "type": "mc",
     "instruction": "시금치를 넣고 묶은 봉지를 어두운 곳에 하루 두었어요. 봉지 속 기체의 변화를 바르게 나타낸 것을 고르세요.",
     "text": "",
     "options": [
      "산소는 줄고 이산화 탄소는 늘었다.",
      "산소는 늘고 이산화 탄소는 줄었다.",
      "산소와 이산화 탄소가 모두 늘었다.",
      "산소와 이산화 탄소가 모두 줄었다.",
      "산소와 이산화 탄소가 모두 그대로이다."
     ],
     "answer": 0,
     "explanation": "호흡할 때는 산소를 쓰고 이산화 탄소를 내보내요. 빛이 없어 광합성은 일어나지 않아요.",
     "cardRef": "s2-5-2-l1-c3",
     "star": false
    },
    {
     "id": "s2-5-2-l1-ox01",
     "type": "ox",
     "instruction": "맞으면 O, 틀리면 X를 고르세요.",
     "text": "식물은 햇빛이 강한 낮에도 호흡을 한다.",
     "answer": true,
     "explanation": "호흡은 낮과 밤에 항상 일어나요. 낮에는 광합성이 더 활발해서 눈에 띄지 않을 뿐이에요.",
     "cardRef": "s2-5-2-l1-c1",
     "star": true
    },
    {
     "id": "s2-5-2-l1-ox02",
     "type": "ox",
     "instruction": "맞으면 O, 틀리면 X를 고르세요.",
     "text": "식물의 뿌리에는 엽록체가 없으므로 뿌리에서는 호흡이 일어나지 않는다.",
     "answer": false,
     "explanation": "호흡은 엽록체와 관계없이 살아 있는 모든 세포에서 일어나요. 뿌리도 호흡해요.",
     "cardRef": "s2-5-2-l1-c1",
     "star": true
    },
    {
     "id": "s2-5-2-l1-ox03",
     "type": "ox",
     "instruction": "맞으면 O, 틀리면 X를 고르세요.",
     "text": "석회수는 산소를 만나면 뿌옇게 흐려진다.",
     "answer": false,
     "explanation": "석회수를 흐리게 하는 것은 이산화 탄소예요. 산소는 꺼져 가는 향불로 확인해요.",
     "cardRef": "s2-5-2-l1-c3",
     "star": true
    },
    {
     "id": "s2-5-2-l1-sa01",
     "type": "short",
     "instruction": "빈칸에 알맞은 말을 쓰세요.",
     "text": "식물은 호흡할 때 포도당과 함께 기체인 ___을/를 써서 에너지를 얻는다.",
     "answers": [
      "산소"
     ],
     "explanation": "포도당 + 산소 → 이산화 탄소 + 물 + 에너지예요.",
     "cardRef": "s2-5-2-l1-c1",
     "star": true
    },
    {
     "id": "s2-5-2-l1-sa02",
     "type": "short",
     "instruction": "빈칸에 알맞은 말을 쓰세요.",
     "text": "어두운 곳에 둔 시금치 봉지의 기체가 석회수를 뿌옇게 흐린 것은 시금치가 ___을/를 내보냈기 때문이다.",
     "answers": [
      "이산화 탄소",
      "이산화탄소",
      "CO₂",
      "CO2"
     ],
     "explanation": "호흡으로 이산화 탄소가 생겨요. 석회수는 이산화 탄소를 확인하는 데 써요.",
     "cardRef": "s2-5-2-l1-c3",
     "star": true
    },
    {
     "id": "s2-5-2-l1-sa03",
     "type": "short",
     "instruction": "빈칸에 알맞은 말을 쓰세요.",
     "text": "식물이 호흡하는 까닭은 싹을 틔우고 자라는 데 필요한 ___을/를 얻기 위해서이다.",
     "answers": [
      "에너지"
     ],
     "explanation": "호흡은 양분을 분해하여 생활에 필요한 에너지를 얻는 과정이에요.",
     "cardRef": "s2-5-2-l1-c1",
     "star": true
    }
   ]
  },
  "s2-5-2-l2": {
   "id": "s2-5-2-l2",
   "subject": "science",
   "grade": "중2",
   "book": "과학2",
   "unit": {
    "id": "s2-5",
    "order": 5,
    "title": "식물과 에너지"
   },
   "chapter": {
    "id": "s2-5-2",
    "order": 2,
    "title": "식물의 호흡과 에너지"
   },
   "order": 2,
   "title": "광합성과 호흡 비교",
   "goals": [
    "광합성과 호흡을 일어나는 곳, 때, 드나드는 물질로 비교할 수 있다.",
    "광합성과 호흡에서 에너지가 어떻게 변하는지 설명할 수 있다.",
    "낮과 밤에 식물이 흡수하고 내보내는 기체를 설명할 수 있다."
   ],
   "testPlan": {
    "mc": 3,
    "ox": 1,
    "short": 1
   },
   "review": {
    "status": "reviewed",
    "note": "Claude 작성, Gemini·GPT 검토 (2026-12-28). 부모님이 정한 곳을 고침."
   },
   "cards": [
    {
     "id": "s2-5-2-l2-c1",
     "title": "한눈에 비교하기",
     "star": 3,
     "blocks": [
      {
       "type": "key",
       "star": true,
       "text": "광합성과 호흡은 ==쓰는 물질과 생기는 물질이 서로 반대==예요."
      },
      {
       "type": "figure",
       "src": "science/img/s2-5-2-cycle.svg",
       "alt": "광합성에서 만들어진 포도당과 산소가 호흡에 쓰이고, 호흡에서 생긴 이산화 탄소와 물이 다시 광합성에 쓰인다. 광합성에는 빛에너지가 들어가고 호흡에서는 생활에 쓰는 에너지가 나온다",
       "caption": "광합성과 호흡의 관계"
      },
      {
       "type": "table",
       "head": [
        "비교",
        "광합성",
        "호흡"
       ],
       "rows": [
        [
         "일어나는 곳",
         "엽록체가 있는 세포",
         "살아 있는 모든 세포"
        ],
        [
         "일어나는 때",
         "빛이 있을 때",
         "항상"
        ],
        [
         "쓰는 물질",
         "이산화 탄소, 물",
         "포도당, 산소"
        ],
        [
         "생기는 물질",
         "포도당, 산소",
         "이산화 탄소, 물"
        ],
        [
         "양분",
         "만들어요",
         "분해해요"
        ]
       ]
      },
      {
       "type": "tip",
       "kind": "구분",
       "title": "식을 거꾸로 읽어 보세요",
       "text": "광합성 식 하나만 외우면 돼요. **화살표를 거꾸로** 읽으면 호흡 식이 돼요."
      },
      {
       "type": "mistake",
       "wrong": "광합성은 식물이 하고 호흡은 동물만 한다.",
       "right": "식물은 광합성과 호흡을 모두 한다.",
       "why": "식물도 살아가려면 에너지가 필요하니 호흡을 해요."
      },
      {
       "type": "exam",
       "text": "표의 **빈칸**을 채우거나 틀린 칸을 찾는 문제가 꼭 나와요. '일어나는 곳'과 '때'가 가장 자주 나와요."
      }
     ]
    },
    {
     "id": "s2-5-2-l2-c2",
     "title": "에너지가 들어오고 나가는 과정",
     "star": 2,
     "blocks": [
      {
       "type": "key",
       "star": true,
       "text": "광합성은 ==빛에너지를 포도당에 저장==하는 과정이에요."
      },
      {
       "type": "key",
       "star": true,
       "text": "호흡은 ==포도당에 저장된 에너지를 꺼내는== 과정이에요."
      },
      {
       "type": "figure",
       "src": "science/img/s2-5-2-energy.svg",
       "alt": "빛에너지가 광합성으로 포도당에 저장되고, 호흡으로 포도당에서 에너지를 꺼내 자라기와 꽃 피우기에 쓴다",
       "caption": "광합성과 호흡에서 에너지의 이동"
      },
      {
       "type": "tip",
       "kind": "이해",
       "title": "충전과 사용",
       "text": "광합성은 배터리를 **충전**하는 것, 호흡은 배터리를 **꺼내 쓰는** 것과 같아요. 배터리는 포도당이에요."
      },
      {
       "type": "mistake",
       "wrong": "호흡은 빛에너지를 흡수하는 과정이다.",
       "right": "빛에너지를 흡수하는 것은 광합성이다.",
       "why": "호흡은 빛이 없어도 일어나고, 에너지를 내놓아요."
      },
      {
       "type": "exam",
       "text": "에너지를 **저장하는 과정**과 **꺼내는 과정**을 구별하는 문제가 나와요."
      },
      {
       "type": "more",
       "title": "더 알아보기",
       "text": "우리가 먹는 밥의 에너지도 처음에는 햇빛이었어요. 벼가 광합성으로 저장한 에너지를 우리가 먹고, 호흡으로 꺼내 쓰는 거예요."
      }
     ]
    },
    {
     "id": "s2-5-2-l2-c3",
     "title": "낮과 밤에 드나드는 기체",
     "star": 3,
     "blocks": [
      {
       "type": "key",
       "star": true,
       "text": "빛이 강한 낮에는 ==광합성량이 호흡량보다 많아서== 이산화 탄소를 흡수하고 산소를 내보내요."
      },
      {
       "type": "key",
       "star": true,
       "text": "밤에는 ==호흡만 일어나서== 산소를 흡수하고 이산화 탄소를 내보내요."
      },
      {
       "type": "figure",
       "src": "science/img/s2-5-2-daynight.svg",
       "alt": "빛이 강한 낮에는 식물이 이산화 탄소를 흡수하고 산소를 내보낸다. 밤에는 산소를 흡수하고 이산화 탄소를 내보낸다",
       "caption": "낮과 밤에 드나드는 기체"
      },
      {
       "type": "table",
       "head": [
        "때",
        "광합성량과 호흡량",
        "드나드는 기체"
       ],
       "rows": [
        [
         "빛이 강한 낮",
         "광합성량 > 호흡량",
         "이산화 탄소 흡수, 산소 방출"
        ],
        [
         "빛이 약한 아침·저녁의 어느 때",
         "광합성량 = 호흡량",
         "겉으로는 드나들지 않음"
        ],
        [
         "밤",
         "호흡만 일어남",
         "산소 흡수, 이산화 탄소 방출"
        ]
       ]
      },
      {
       "type": "tip",
       "kind": "이해",
       "title": "용돈으로 생각해요",
       "text": "낮에는 번 돈(광합성)이 쓴 돈(호흡)보다 많아 **남고**, 밤에는 쓰기만 해요. 밖으로 드나드는 기체는 그 **차이**예요."
      },
      {
       "type": "mistake",
       "wrong": "낮에는 광합성만 하고 밤에는 호흡만 한다.",
       "right": "낮에는 광합성과 호흡을 모두 한다.",
       "why": "호흡은 항상 일어나요. 낮에 산소가 나오는 것은 호흡에 쓰고도 남기 때문이에요."
      },
      {
       "type": "exam",
       "text": "낮과 밤의 식물 그림에 **화살표로 표시된 기체의 이름**을 묻는 문제가 단골이에요."
      }
     ]
    },
    {
     "id": "s2-5-2-l2-c4",
     "title": "BTB 용액으로 비교하기",
     "star": 2,
     "blocks": [
      {
       "type": "key",
       "star": false,
       "text": "초록색 BTB 용액은 이산화 탄소가 ==줄어도, 늘어도 색깔이 변해서== 광합성과 호흡을 함께 비교하기 좋아요."
      },
      {
       "type": "figure",
       "src": "science/img/s2-5-2-btb.svg",
       "alt": "초록색 BTB 용액이 든 시험관 세 개에 빛을 비춘 결과. A는 검정말이 없고 초록색 그대로이다. B는 검정말이 있고 파란색으로 변했다. C는 검정말을 넣고 포일로 감쌌으며, 포일을 벗겨 보니 노란색으로 변했다",
       "caption": "초록색 BTB 용액에 빛을 비춘 결과"
      },
      {
       "type": "table",
       "head": [
        "시험관",
        "일어난 일",
        "이산화 탄소",
        "색깔"
       ],
       "rows": [
        [
         "A",
         "없음",
         "그대로",
         "초록색"
        ],
        [
         "B",
         "광합성량 > 호흡량",
         "줄어듦",
         "파란색"
        ],
        [
         "C",
         "호흡만",
         "늘어남",
         "노란색"
        ]
       ]
      },
      {
       "type": "tip",
       "kind": "암기",
       "title": "줄면 파랑, 늘면 노랑",
       "text": "이산화 탄소가 **줄면 파란색**, **늘면 노란색**이에요."
      },
      {
       "type": "mistake",
       "wrong": "포일로 감싼 C에서는 아무 일도 일어나지 않는다.",
       "right": "C에서는 호흡이 일어난다.",
       "why": "빛이 없어도 검정말은 살아 있으니 호흡해요. 그래서 이산화 탄소가 늘어나요."
      },
      {
       "type": "exam",
       "text": "노란색 용액으로 시작했는지, 초록색 용액으로 시작했는지 **처음 색깔**을 꼭 확인하세요."
      }
     ]
    }
   ],
   "questions": [
    {
     "id": "s2-5-2-l2-mc01",
     "type": "mc",
     "instruction": "광합성과 호흡을 바르게 비교한 것을 고르세요.",
     "text": "",
     "options": [
      "광합성은 빛이 있을 때, 호흡은 항상 일어난다.",
      "광합성은 항상, 호흡은 밤에만 일어난다.",
      "광합성은 모든 세포에서, 호흡은 엽록체에서 일어난다.",
      "광합성은 양분을 분해하고, 호흡은 양분을 만든다.",
      "광합성은 산소를 쓰고, 호흡은 산소를 만든다."
     ],
     "answer": 0,
     "explanation": "광합성은 빛에너지가 필요해서 빛이 있을 때만 일어나고, 호흡은 살아 있는 동안 항상 일어나요. 나머지는 광합성과 호흡이 서로 바뀌었어요.",
     "cardRef": "s2-5-2-l2-c1",
     "star": true
    },
    {
     "id": "s2-5-2-l2-mc02",
     "type": "mc",
     "instruction": "그림은 식물에서 일어나는 두 과정 (가)와 (나)의 관계예요. (가), (나), ㉠, ㉡을 차례대로 나타낸 것을 고르세요.",
     "text": "",
     "figure": {
      "src": "science/img/s2-5-2-q-cycle.svg",
      "alt": "두 과정이 서로 이어진 그림. (가)에는 빛에너지가 들어가고 포도당과 ㉠이 (나)로 간다. (나)에서는 생활에 쓰는 에너지가 나오고 ㉡과 물이 (가)로 간다"
     },
     "options": [
      "광합성, 호흡, 산소, 이산화 탄소",
      "호흡, 광합성, 산소, 이산화 탄소",
      "광합성, 호흡, 이산화 탄소, 산소",
      "호흡, 광합성, 이산화 탄소, 산소",
      "광합성, 호흡, 물, 산소"
     ],
     "answer": 0,
     "explanation": "빛에너지가 들어가는 (가)가 광합성이에요. 광합성은 포도당과 산소(㉠)를 만들고, 호흡은 이산화 탄소(㉡)와 물을 만들어요.",
     "cardRef": "s2-5-2-l2-c1",
     "star": true
    },
    {
     "id": "s2-5-2-l2-mc03",
     "type": "mc",
     "instruction": "광합성과 호흡에서 에너지의 변화를 바르게 설명한 것을 고르세요.",
     "text": "",
     "options": [
      "광합성은 빛에너지를 포도당에 저장하고, 호흡은 그 에너지를 꺼낸다.",
      "호흡은 빛에너지를 포도당에 저장하고, 광합성은 그 에너지를 꺼낸다.",
      "광합성과 호흡은 모두 빛에너지를 흡수한다.",
      "광합성과 호흡은 모두 포도당의 에너지를 꺼낸다.",
      "광합성과 호흡에서는 에너지가 드나들지 않는다."
     ],
     "answer": 0,
     "explanation": "광합성은 충전, 호흡은 사용이에요. 빛에너지가 포도당에 저장되었다가 호흡으로 나와 생활에 쓰여요.",
     "cardRef": "s2-5-2-l2-c2",
     "star": true
    },
    {
     "id": "s2-5-2-l2-mc04",
     "type": "mc",
     "instruction": "그림의 (가)는 빛이 강한 낮, (나)는 밤에 식물이 흡수하고 내보내는 기체예요. 기체 A와 B를 바르게 짝 지은 것을 고르세요.",
     "text": "",
     "figure": {
      "src": "science/img/s2-5-2-q-daynight.svg",
      "alt": "빛이 강한 낮 (가)에는 식물이 기체 A를 흡수하고 기체 B를 내보낸다. 밤 (나)에는 기체 B를 흡수하고 기체 A를 내보낸다"
     },
     "options": [
      "A – 이산화 탄소, B – 산소",
      "A – 산소, B – 이산화 탄소",
      "A – 질소, B – 산소",
      "A – 이산화 탄소, B – 수소",
      "A – 수증기, B – 질소"
     ],
     "answer": 0,
     "explanation": "낮에는 광합성이 활발해 이산화 탄소(A)를 흡수하고 산소(B)를 내보내요. 밤에는 호흡만 하니 반대가 돼요.",
     "cardRef": "s2-5-2-l2-c3",
     "star": true
    },
    {
     "id": "s2-5-2-l2-mc05",
     "type": "mc",
     "instruction": "그림은 빛의 세기가 다른 세 때의 광합성량과 호흡량이에요. <보기>에서 옳은 것만 있는 대로 고른 것을 고르세요.",
     "text": "",
     "figure": {
      "src": "science/img/s2-5-2-q-bars.svg",
      "alt": "세 때의 광합성량과 호흡량 막대그래프. (가)는 광합성량 0, 호흡량 2. (나)는 광합성량 2, 호흡량 2. (다)는 광합성량 8, 호흡량 2이다"
     },
     "statements": [
      "ㄱ. (가)는 빛이 없는 밤에 해당한다.",
      "ㄴ. (나)에서는 광합성도 호흡도 일어나지 않는다.",
      "ㄷ. (다)에서 식물은 산소를 밖으로 내보낸다."
     ],
     "options": [
      "ㄱ",
      "ㄴ",
      "ㄱ, ㄷ",
      "ㄴ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
     ],
     "answer": 2,
     "fixedOrder": true,
     "explanation": "(가)는 호흡만 하는 때라 빛이 없는 밤이에요. (다)는 광합성량이 훨씬 많아 산소를 내보내요. ㄴ: (나)는 두 양이 2로 같을 뿐, 광합성도 호흡도 일어나고 있어요.",
     "cardRef": "s2-5-2-l2-c3",
     "star": true
    },
    {
     "id": "s2-5-2-l2-mc06",
     "type": "mc",
     "instruction": "초록색 BTB 용액에 검정말을 넣고 시험관을 알루미늄 포일로 감쌌어요. 몇 시간 뒤 용액이 노란색으로 변한 까닭을 고르세요.",
     "text": "",
     "options": [
      "검정말이 호흡하여 이산화 탄소가 늘었기 때문",
      "검정말이 광합성을 하여 이산화 탄소가 줄었기 때문",
      "검정말이 호흡하여 산소가 늘었기 때문",
      "포일의 색깔이 용액에 녹아 나왔기 때문",
      "검정말이 아무 일도 하지 않았기 때문"
     ],
     "answer": 0,
     "explanation": "빛이 없으니 광합성은 못 하고 호흡만 해요. 이산화 탄소가 늘면 BTB 용액은 노란색이 돼요.",
     "cardRef": "s2-5-2-l2-c4",
     "star": true
    },
    {
     "id": "s2-5-2-l2-mc07",
     "type": "mc",
     "instruction": "그림의 숫자는 1시간 동안 광합성에 쓴 이산화 탄소의 양과 호흡으로 생긴 이산화 탄소의 양이에요. (다)에서 식물이 1시간 동안 밖에서 흡수한 이산화 탄소의 양을 고르세요.",
     "text": "",
     "figure": {
      "src": "science/img/s2-5-2-q-bars.svg",
      "alt": "세 때의 광합성량과 호흡량 막대그래프. (가)는 광합성량 0, 호흡량 2. (나)는 광합성량 2, 호흡량 2. (다)는 광합성량 8, 호흡량 2이다"
     },
     "options": [
      "2",
      "4",
      "6",
      "8",
      "10"
     ],
     "answer": 2,
     "fixedOrder": true,
     "explanation": "광합성에 8이 필요한데, 호흡으로 생긴 2를 먼저 다시 써요. 그래서 밖에서는 8 − 2 = 6만 흡수하면 돼요.",
     "cardRef": "s2-5-2-l2-c3",
     "star": false
    },
    {
     "id": "s2-5-2-l2-mc08",
     "type": "mc",
     "instruction": "빛이 잘 드는 곳에 유리종 두 개를 두었어요. 한쪽에는 쥐만, 다른 쪽에는 쥐와 식물을 함께 넣었더니 식물과 함께 있던 쥐가 더 오래 살았어요. 그 까닭을 고르세요.",
     "text": "",
     "options": [
      "식물이 광합성을 하여 산소를 내보냈기 때문",
      "식물이 호흡을 하여 산소를 내보냈기 때문",
      "식물이 이산화 탄소를 많이 내보냈기 때문",
      "식물이 쥐의 호흡을 멈추게 했기 때문",
      "식물이 유리종 안의 산소를 모두 흡수했기 때문"
     ],
     "answer": 0,
     "explanation": "빛이 있으면 식물이 광합성으로 산소를 내보내요. 쥐는 이 산소로 호흡할 수 있어요. 빛이 없었다면 식물도 호흡만 해서 산소가 더 빨리 줄어요.",
     "cardRef": "s2-5-2-l2-c1",
     "star": true
    },
    {
     "id": "s2-5-2-l2-mc09",
     "type": "mc",
     "instruction": "초록색 BTB 용액에 검정말을 넣고 빛을 충분히 비추었더니 파란색으로 변했어요. 이때 검정말에서 일어난 일로 옳은 것을 고르세요.",
     "text": "",
     "options": [
      "광합성량이 호흡량보다 많았다.",
      "호흡량이 광합성량보다 많았다.",
      "광합성만 일어나고 호흡은 멈추었다.",
      "광합성량과 호흡량이 같았다.",
      "광합성과 호흡이 모두 멈추었다."
     ],
     "answer": 0,
     "explanation": "파란색은 이산화 탄소가 줄었다는 뜻이에요. 호흡으로 생긴 것보다 광합성에 쓴 이산화 탄소가 더 많았어요. 호흡은 항상 일어나니 멈춘 것은 아니에요.",
     "cardRef": "s2-5-2-l2-c4",
     "star": true
    },
    {
     "id": "s2-5-2-l2-ox01",
     "type": "ox",
     "instruction": "맞으면 O, 틀리면 X를 고르세요.",
     "text": "식물은 낮에는 광합성만 하고 밤에는 호흡만 한다.",
     "answer": false,
     "explanation": "호흡은 항상 일어나요. 낮에는 광합성과 호흡을 모두 해요.",
     "cardRef": "s2-5-2-l2-c3",
     "star": true
    },
    {
     "id": "s2-5-2-l2-ox02",
     "type": "ox",
     "instruction": "맞으면 O, 틀리면 X를 고르세요.",
     "text": "호흡은 포도당에 저장된 에너지를 꺼내는 과정이다.",
     "answer": true,
     "explanation": "광합성으로 저장한 에너지를 호흡으로 꺼내 생활에 써요.",
     "cardRef": "s2-5-2-l2-c2",
     "star": true
    },
    {
     "id": "s2-5-2-l2-ox03",
     "type": "ox",
     "instruction": "맞으면 O, 틀리면 X를 고르세요.",
     "text": "식물이 겉으로 기체를 흡수하지도 내보내지도 않을 때는 광합성과 호흡이 모두 멈춘 때이다.",
     "answer": false,
     "explanation": "빛이 약한 때 광합성량과 호흡량이 같으면 겉으로 드나드는 기체가 없어 보여요. 두 과정은 모두 일어나고 있어요.",
     "cardRef": "s2-5-2-l2-c3",
     "star": true
    },
    {
     "id": "s2-5-2-l2-sa01",
     "type": "short",
     "instruction": "빈칸에 알맞은 말을 쓰세요.",
     "text": "빛이 없는 밤에 식물이 흡수하는 기체는 ___이다.",
     "answers": [
      "산소"
     ],
     "explanation": "밤에는 호흡만 하니 산소를 흡수하고 이산화 탄소를 내보내요.",
     "cardRef": "s2-5-2-l2-c3",
     "star": true
    },
    {
     "id": "s2-5-2-l2-sa02",
     "type": "short",
     "instruction": "빈칸에 알맞은 말을 쓰세요.",
     "text": "호흡으로 생기고 광합성에는 재료로 쓰이는 기체는 ___이다.",
     "answers": [
      "이산화 탄소",
      "이산화탄소",
      "CO₂",
      "CO2"
     ],
     "explanation": "광합성과 호흡은 쓰는 물질과 생기는 물질이 서로 반대예요.",
     "cardRef": "s2-5-2-l2-c1",
     "star": true
    },
    {
     "id": "s2-5-2-l2-sa03",
     "type": "short",
     "instruction": "빈칸에 알맞은 말을 쓰세요.",
     "text": "광합성은 태양의 ___에너지를 포도당에 저장하는 과정이다.",
     "answers": [
      "빛",
      "빛에너지"
     ],
     "explanation": "엽록소가 빛에너지를 흡수하고, 이 에너지가 포도당에 저장돼요.",
     "cardRef": "s2-5-2-l2-c2",
     "star": true
    }
   ]
  },
  "s2-5-2-l3": {
   "id": "s2-5-2-l3",
   "subject": "science",
   "grade": "중2",
   "book": "과학2",
   "unit": {
    "id": "s2-5",
    "order": 5,
    "title": "식물과 에너지"
   },
   "chapter": {
    "id": "s2-5-2",
    "order": 2,
    "title": "식물의 호흡과 에너지"
   },
   "order": 3,
   "title": "양분의 이동과 저장",
   "goals": [
    "광합성으로 만든 양분이 이동하는 과정을 설명할 수 있다.",
    "식물이 양분을 저장하는 곳과 물질을 말할 수 있다.",
    "광합성으로 만든 양분이 쓰이는 곳을 말할 수 있다."
   ],
   "testPlan": {
    "mc": 3,
    "ox": 1,
    "short": 1
   },
   "review": {
    "status": "reviewed",
    "note": "Claude 작성, Gemini·GPT 검토 (2026-12-28). 부모님이 정한 곳을 고침."
   },
   "cards": [
    {
     "id": "s2-5-2-l3-c1",
     "title": "양분의 이동",
     "star": 3,
     "blocks": [
      {
       "type": "key",
       "star": true,
       "text": "잎에서 만든 포도당은 낮 동안 ==녹말로 바뀌어 잎에 잠시 저장==돼요."
      },
      {
       "type": "key",
       "star": true,
       "text": "녹말은 주로 밤에 ==설탕으로 바뀌어 체관을 따라== 식물의 온몸으로 이동해요."
      },
      {
       "type": "figure",
       "src": "science/img/s2-5-2-move.svg",
       "alt": "잎에서 만든 포도당은 낮에 녹말로 바뀌어 잎에 저장된다. 주로 밤에 녹말이 설탕으로 바뀌고, 체관을 따라 온몸으로 이동하여 뿌리·줄기·열매·씨에 저장되거나 쓰인다",
       "caption": "양분이 이동하는 과정"
      },
      {
       "type": "tip",
       "kind": "암기",
       "title": "포녹설체",
       "text": "**포**도당 → **녹**말 → **설**탕 → **체**관! 만들고, 쌓고, 바꾸고, 나르는 순서예요."
      },
      {
       "type": "mistake",
       "wrong": "잎의 양분은 녹말인 채로 체관을 따라 이동한다.",
       "right": "설탕으로 바뀌어 이동한다.",
       "why": "녹말은 물에 잘 녹지 않아 옮기기 어려워요. 설탕은 물에 잘 녹아서 옮기기 쉬워요."
      },
      {
       "type": "table",
       "head": [
        "관",
        "지나가는 것",
        "방향"
       ],
       "rows": [
        [
         "물관",
         "뿌리에서 흡수한 물",
         "뿌리 → 잎"
        ],
        [
         "체관",
         "잎에서 만든 양분",
         "잎 → 온몸"
        ]
       ]
      },
      {
       "type": "exam",
       "text": "**포도당, 녹말, 설탕**이 각각 어느 단계의 물질인지 순서를 묻는 문제가 단골이에요."
      }
     ]
    },
    {
     "id": "s2-5-2-l3-c2",
     "title": "양분의 저장",
     "star": 2,
     "blocks": [
      {
       "type": "key",
       "star": true,
       "text": "이동한 양분은 여러 가지 물질로 바뀌어 ==뿌리, 줄기, 열매, 씨==에 저장돼요."
      },
      {
       "type": "figure",
       "src": "science/img/s2-5-2-store.svg",
       "alt": "감자는 줄기에 녹말, 고구마는 뿌리에 녹말, 벼는 씨에 녹말, 콩은 씨에 단백질, 땅콩은 씨에 지방, 포도는 열매에 포도당을 주로 저장한다",
       "caption": "저장하는 곳과 주로 저장하는 물질"
      },
      {
       "type": "table",
       "head": [
        "저장하는 물질",
        "식물"
       ],
       "rows": [
        [
         "녹말",
         "감자, 고구마, 벼, 밀, 옥수수"
        ],
        [
         "단백질",
         "콩"
        ],
        [
         "지방",
         "땅콩, 깨, 해바라기"
        ],
        [
         "포도당",
         "포도, 양파"
        ],
        [
         "설탕",
         "사탕수수, 사탕무"
        ]
       ]
      },
      {
       "type": "tip",
       "kind": "구분",
       "title": "감자는 줄기, 고구마는 뿌리",
       "text": "감자는 **줄기**가 굵어진 것이고, 고구마는 **뿌리**가 굵어진 것이에요. '감줄고뿌'로 외워요."
      },
      {
       "type": "mistake",
       "wrong": "땅속에서 캔 것은 모두 뿌리이다.",
       "right": "감자는 땅속에 있지만 줄기이다.",
       "why": "감자의 움푹한 눈은 줄기에 있는 싹눈이에요. 뿌리인 고구마에는 이런 눈이 없어요."
      },
      {
       "type": "exam",
       "text": "식물과 **저장하는 물질**을 짝 짓는 문제가 나와요. 콩은 단백질, 땅콩은 지방이에요."
      }
     ]
    },
    {
     "id": "s2-5-2-l3-c3",
     "title": "양분의 이용",
     "star": 3,
     "blocks": [
      {
       "type": "key",
       "star": true,
       "text": "광합성으로 만든 양분은 식물의 ==생명 활동에 필요한 에너지원==이에요. 호흡으로 분해하여 에너지를 얻어요."
      },
      {
       "type": "figure",
       "src": "science/img/s2-5-2-use.svg",
       "alt": "광합성 산물은 호흡에 쓰여 생활에 쓸 에너지를 내고, 세포벽 등 몸을 만드는 데 쓰이고, 남은 것은 열매·씨·뿌리·줄기에 저장된다",
       "caption": "광합성 산물의 이용"
      },
      {
       "type": "table",
       "head": [
        "쓰임",
        "예"
       ],
       "rows": [
        [
         "에너지를 얻는 데",
         "호흡으로 분해하여 싹을 틔우고 자라요"
        ],
        [
         "몸을 만드는 데",
         "세포벽 같은 식물의 몸을 이루는 물질이 돼요"
        ],
        [
         "저장",
         "남은 양분을 모아 두었다가 나중에 써요"
        ]
       ]
      },
      {
       "type": "tip",
       "kind": "이해",
       "title": "용돈의 세 가지 쓰임",
       "text": "**쓰고**(호흡), **필요한 물건을 사고**(몸 만들기), 남으면 **저금해요**(저장)."
      },
      {
       "type": "mistake",
       "wrong": "식물이 만든 양분은 모두 열매와 씨에 저장된다.",
       "right": "일부는 호흡과 몸을 만드는 데 쓰고, 남은 것을 저장한다.",
       "why": "살아가는 데 필요한 만큼 먼저 써요."
      },
      {
       "type": "key",
       "star": false,
       "text": "식물이 저장한 양분은 사람과 동물의 먹이가 되어 **다른 생물의 에너지원**도 돼요."
      },
      {
       "type": "exam",
       "text": "광합성 산물이 만들어져 **이동하고, 저장되고, 쓰이는 과정**을 그림 모형으로 나타내는 문제가 나와요."
      }
     ]
    }
   ],
   "questions": [
    {
     "id": "s2-5-2-l3-mc01",
     "type": "mc",
     "instruction": "광합성으로 만들어진 양분이 이동하기까지 바뀌는 순서를 바르게 나타낸 것을 고르세요.",
     "text": "",
     "options": [
      "포도당 → 녹말 → 설탕",
      "녹말 → 포도당 → 단백질",
      "설탕 → 녹말 → 포도당",
      "녹말 → 설탕 → 포도당",
      "포도당 → 지방 → 녹말"
     ],
     "answer": 0,
     "explanation": "처음에 포도당이 만들어지고, 낮에는 녹말로 저장되었다가, 설탕으로 바뀌어 체관을 따라 이동해요. '포녹설체'예요.",
     "cardRef": "s2-5-2-l3-c1",
     "star": true
    },
    {
     "id": "s2-5-2-l3-mc02",
     "type": "mc",
     "instruction": "그림은 감자의 잎에서 만든 양분이 저장되기까지의 과정이에요. A, B, C에 해당하는 물질을 차례대로 나타낸 것을 고르세요.",
     "text": "",
     "figure": {
      "src": "science/img/s2-5-2-q-move.svg",
      "alt": "감자의 잎에서 저장되기까지의 과정. A는 낮에 잎에 잠시 저장되는 물질, B는 체관을 따라 이동하는 물질, C는 감자에 저장되는 물질이다"
     },
     "options": [
      "녹말, 설탕, 녹말",
      "설탕, 녹말, 설탕",
      "포도당, 녹말, 설탕",
      "녹말, 녹말, 설탕",
      "설탕, 설탕, 지방"
     ],
     "answer": 0,
     "explanation": "낮에 잎에는 녹말(A)로 저장되고, 이동할 때는 설탕(B)으로, 감자에는 다시 녹말(C)로 바뀌어 저장돼요.",
     "cardRef": "s2-5-2-l3-c1",
     "star": true
    },
    {
     "id": "s2-5-2-l3-mc03",
     "type": "mc",
     "instruction": "잎에서 만든 양분의 이동에 대한 설명으로 옳은 것을 고르세요.",
     "text": "",
     "options": [
      "설탕으로 바뀌어 체관을 따라 이동한다.",
      "녹말로 바뀌어 체관을 따라 이동한다.",
      "설탕으로 바뀌어 물관을 따라 이동한다.",
      "포도당인 채로 기공을 따라 이동한다.",
      "만들어지면 이동하지 않고 잎에만 머무른다."
     ],
     "answer": 0,
     "explanation": "물에 잘 녹는 설탕으로 바뀌어 체관으로 이동해요. 물관은 뿌리에서 흡수한 물이 지나가는 관이에요.",
     "cardRef": "s2-5-2-l3-c1",
     "star": true
    },
    {
     "id": "s2-5-2-l3-mc04",
     "type": "mc",
     "instruction": "표는 식물이 양분을 저장하는 기관과 물질을 정리한 거예요. (가), (나), (다)에 들어갈 말을 차례대로 나타낸 것을 고르세요.",
     "text": "",
     "figure": {
      "src": "science/img/s2-5-2-q-store.svg",
      "alt": "네 식물의 표. 감자는 줄기에 녹말을, 고구마는 (가)에 녹말을, 콩은 씨에 (나)를, 땅콩은 씨에 (다)를 주로 저장한다"
     },
     "options": [
      "뿌리, 단백질, 지방",
      "줄기, 지방, 단백질",
      "뿌리, 지방, 단백질",
      "줄기, 단백질, 지방",
      "열매, 녹말, 지방"
     ],
     "answer": 0,
     "explanation": "고구마는 뿌리에 양분을 저장해요. 콩에는 단백질이, 땅콩에는 지방이 많이 들어 있어요.",
     "cardRef": "s2-5-2-l3-c2",
     "star": true
    },
    {
     "id": "s2-5-2-l3-mc05",
     "type": "mc",
     "instruction": "광합성으로 만들어진 양분의 이용에 대해 <보기>에서 옳은 것만 있는 대로 고른 것을 고르세요.",
     "text": "",
     "statements": [
      "ㄱ. 호흡으로 분해되어 에너지를 내는 데 쓰인다.",
      "ㄴ. 식물의 몸을 이루는 물질을 만드는 데 쓰인다.",
      "ㄷ. 쓰고 남은 양분은 모두 몸 밖으로 버려진다."
     ],
     "options": [
      "ㄱ",
      "ㄷ",
      "ㄱ, ㄴ",
      "ㄴ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
     ],
     "answer": 2,
     "fixedOrder": true,
     "explanation": "양분은 호흡으로 에너지를 얻고 몸을 만드는 데 쓰여요. ㄷ: 쓰고 남은 양분은 버려지는 것이 아니라 열매, 씨, 뿌리, 줄기 등에 저장돼요.",
     "cardRef": "s2-5-2-l3-c3",
     "star": true
    },
    {
     "id": "s2-5-2-l3-mc06",
     "type": "mc",
     "instruction": "맑은 날 같은 나무에서 해 뜨기 전에 딴 잎과 해 질 무렵에 딴 잎을 탈색하고 아이오딘-아이오딘화 칼륨 용액을 떨어뜨렸어요. 결과와 까닭으로 옳은 것을 고르세요.",
     "text": "",
     "options": [
      "해 질 무렵에 딴 잎이 더 진한 청람색이다. 낮 동안 녹말이 쌓였기 때문이다.",
      "해 뜨기 전에 딴 잎이 더 진한 청람색이다. 밤에 녹말을 만들었기 때문이다.",
      "두 잎이 똑같이 진한 청람색이다. 잎의 녹말은 이동하지 않기 때문이다.",
      "두 잎이 모두 변하지 않는다. 잎에는 녹말이 생기지 않기 때문이다.",
      "해 뜨기 전에 딴 잎이 더 진한 청람색이다. 새벽에 빛이 가장 세기 때문이다."
     ],
     "answer": 0,
     "explanation": "낮에는 광합성으로 만든 양분이 녹말로 쌓이고, 밤에는 설탕으로 바뀌어 잎에서 빠져나가요. 그래서 해 질 무렵의 잎에 녹말이 더 많아요.",
     "cardRef": "s2-5-2-l3-c1",
     "star": true
    },
    {
     "id": "s2-5-2-l3-mc07",
     "type": "mc",
     "instruction": "감자를 자른 면에 아이오딘-아이오딘화 칼륨 용액을 떨어뜨렸더니 청람색으로 변했어요. 이것으로 알 수 있는 것을 고르세요.",
     "text": "",
     "options": [
      "감자에 녹말이 저장되어 있다.",
      "감자에 지방이 저장되어 있다.",
      "감자에서 광합성이 활발하게 일어난다.",
      "감자에 엽록체가 많이 들어 있다.",
      "감자에 산소가 많이 들어 있다."
     ],
     "answer": 0,
     "explanation": "녹말이 있으면 청람색으로 변해요. 잎에서 만든 양분이 땅속의 감자로 옮겨 와 녹말로 저장된 거예요.",
     "cardRef": "s2-5-2-l3-c2",
     "star": true
    },
    {
     "id": "s2-5-2-l3-mc08",
     "type": "mc",
     "instruction": "빛이 들지 않는 땅속에서 씨가 싹을 틔우려면 에너지가 필요해요. 이 에너지를 얻는 방법으로 옳은 것을 고르세요.",
     "text": "",
     "options": [
      "씨에 저장된 양분을 호흡으로 분해하여 얻는다.",
      "땅속에서 광합성을 하여 얻는다.",
      "흙 속의 빛에너지를 흡수하여 얻는다.",
      "이산화 탄소를 흡수하여 얻는다.",
      "물을 산소로 바꾸어 얻는다."
     ],
     "answer": 0,
     "explanation": "씨에는 어미 식물이 광합성으로 만든 양분이 저장되어 있어요. 싹이 틀 때는 이 양분을 호흡으로 분해하여 에너지를 얻어요.",
     "cardRef": "s2-5-2-l3-c3",
     "star": true
    },
    {
     "id": "s2-5-2-l3-mc09",
     "type": "mc",
     "instruction": "잎에 저장된 녹말이 설탕으로 바뀐 뒤에 이동하는 까닭으로 가장 알맞은 것을 고르세요.",
     "text": "",
     "options": [
      "설탕이 녹말보다 물에 잘 녹아 옮기기 쉽기 때문",
      "녹말이 설탕보다 물에 잘 녹기 때문",
      "설탕이 청람색으로 변하기 때문",
      "녹말은 밤에 빛을 내기 때문",
      "설탕은 기공으로 빠져나갈 수 있기 때문"
     ],
     "answer": 0,
     "explanation": "체관 속에서는 양분이 물에 녹아 이동해요. 녹말은 물에 잘 녹지 않아서 물에 잘 녹는 설탕으로 바뀌어요.",
     "cardRef": "s2-5-2-l3-c1",
     "star": false
    },
    {
     "id": "s2-5-2-l3-ox01",
     "type": "ox",
     "instruction": "맞으면 O, 틀리면 X를 고르세요.",
     "text": "잎에서 만든 양분은 물관을 따라 온몸으로 이동한다.",
     "answer": false,
     "explanation": "양분은 체관을 따라 이동해요. 물관은 뿌리에서 흡수한 물이 지나가요.",
     "cardRef": "s2-5-2-l3-c1",
     "star": true
    },
    {
     "id": "s2-5-2-l3-ox02",
     "type": "ox",
     "instruction": "맞으면 O, 틀리면 X를 고르세요.",
     "text": "고구마는 뿌리에 양분을 저장한다.",
     "answer": true,
     "explanation": "고구마는 뿌리가 굵어진 것이고, 감자는 줄기가 굵어진 것이에요.",
     "cardRef": "s2-5-2-l3-c2",
     "star": true
    },
    {
     "id": "s2-5-2-l3-ox03",
     "type": "ox",
     "instruction": "맞으면 O, 틀리면 X를 고르세요.",
     "text": "광합성으로 만든 양분의 일부는 세포벽 같은 식물의 몸을 만드는 데 쓰인다.",
     "answer": true,
     "explanation": "양분은 에너지를 얻는 데뿐 아니라 식물의 몸을 이루는 물질을 만드는 데도 쓰여요.",
     "cardRef": "s2-5-2-l3-c3",
     "star": true
    },
    {
     "id": "s2-5-2-l3-sa01",
     "type": "short",
     "instruction": "빈칸에 알맞은 말을 쓰세요.",
     "text": "잎에서 만든 양분이 온몸으로 이동할 때 지나가는 관을 ___(이)라고 한다.",
     "answers": [
      "체관"
     ],
     "explanation": "양분은 체관, 물은 물관으로 이동해요.",
     "cardRef": "s2-5-2-l3-c1",
     "star": true
    },
    {
     "id": "s2-5-2-l3-sa02",
     "type": "short",
     "instruction": "빈칸에 알맞은 말을 쓰세요.",
     "text": "땅콩과 깨의 씨에는 광합성으로 만든 양분이 주로 ___(으)로 바뀌어 저장된다.",
     "answers": [
      "지방"
     ],
     "explanation": "그래서 땅콩이나 깨를 짜면 기름이 나와요. 콩은 단백질을 많이 저장해요.",
     "cardRef": "s2-5-2-l3-c2",
     "star": true
    },
    {
     "id": "s2-5-2-l3-sa03",
     "type": "short",
     "instruction": "빈칸에 알맞은 말을 쓰세요.",
     "text": "식물은 ___ 과정에서 산소를 이용해 저장해 둔 양분을 분해하고, 생활에 필요한 에너지를 얻는다.",
     "answers": [
      "호흡",
      "호흡 과정"
     ],
     "explanation": "광합성은 양분을 만드는 과정, 호흡은 양분을 분해하여 에너지를 얻는 과정이에요.",
     "cardRef": "s2-5-2-l3-c3",
     "star": true
    }
   ]
  },
  "s2-6-1-l1": {
   "id": "s2-6-1-l1",
   "subject": "science",
   "grade": "중2",
   "book": "과학2",
   "unit": {
    "id": "s2-6",
    "order": 6,
    "title": "동물과 에너지"
   },
   "chapter": {
    "id": "s2-6-1",
    "order": 1,
    "title": "에너지원의 흡수"
   },
   "order": 1,
   "title": "영양소와 검출 반응",
   "goals": [
    "영양소의 종류와 하는 일을 말할 수 있다.",
    "에너지를 내는 영양소와 내지 않는 영양소를 구분할 수 있다.",
    "음식물에 들어 있는 영양소를 찾아낼 수 있다."
   ],
   "testPlan": {
    "mc": 3,
    "ox": 1,
    "short": 1
   },
   "review": {
    "status": "reviewed",
    "note": "Claude 작성, Gemini·GPT 검토 (2026-12-28). 부모님이 정한 곳을 고침."
   },
   "cards": [
    {
     "id": "s2-6-1-l1-c1",
     "title": "에너지를 내는 영양소",
     "star": 3,
     "blocks": [
      {
       "type": "key",
       "star": true,
       "text": "**영양소**: 음식물에 들어 있는 물질 가운데 ==몸을 구성하거나, 에너지를 내거나, 몸의 기능을 조절하는 물질==이에요."
      },
      {
       "type": "figure",
       "src": "science/img/s2-6-1-nutrients.svg",
       "alt": "에너지를 내는 영양소 세 가지. 탄수화물은 밥, 빵, 고구마에 많고 주된 에너지원이다. 단백질은 고기, 달걀, 콩에 많고 몸을 구성한다. 지방은 기름, 버터, 땅콩에 많고 몸에 저장된다",
       "caption": "에너지를 내는 세 가지 영양소"
      },
      {
       "type": "key",
       "star": true,
       "text": "영양소 가운데 ==탄수화물, 단백질, 지방==은 에너지원으로 쓰여요."
      },
      {
       "type": "table",
       "head": [
        "영양소",
        "하는 일",
        "1 g이 내는 에너지"
       ],
       "rows": [
        [
         "탄수화물",
         "주된 에너지원",
         "약 4 kcal"
        ],
        [
         "단백질",
         "몸을 이루는 주된 성분, 몸의 기능 조절",
         "약 4 kcal"
        ],
        [
         "지방",
         "몸을 구성, 에너지를 몸에 저장",
         "약 9 kcal"
        ]
       ]
      },
      {
       "type": "tip",
       "kind": "암기",
       "title": "탄·단·지는 4·4·9",
       "text": "**탄**수화물 4, **단**백질 4, **지**방 9예요. 지방이 같은 질량에서 에너지를 가장 많이 내요."
      },
      {
       "type": "mistake",
       "wrong": "단백질은 몸을 구성할 뿐 에너지를 내지 못한다.",
       "right": "단백질도 에너지원으로 쓰인다.",
       "why": "단백질은 몸을 이루는 재료이면서 에너지도 낼 수 있어요."
      },
      {
       "type": "exam",
       "text": "**에너지원인 영양소 세 가지**를 고르거나, 설명을 읽고 **영양소 이름**을 찾는 문제가 나와요."
      }
     ]
    },
    {
     "id": "s2-6-1-l1-c2",
     "title": "에너지를 내지 않는 영양소",
     "star": 2,
     "blocks": [
      {
       "type": "key",
       "star": true,
       "text": "==물, 무기염류, 바이타민(비타민)==은 에너지를 내지 않지만 몸에 꼭 필요해요."
      },
      {
       "type": "table",
       "head": [
        "영양소",
        "하는 일",
        "특징"
       ],
       "rows": [
        [
         "물",
         "영양소와 노폐물 운반, 체온 조절",
         "우리 몸에 가장 많은 성분"
        ],
        [
         "무기염류",
         "뼈·이·혈액 등을 구성, 몸의 기능 조절",
         "칼슘, 철, 나트륨, 칼륨 등"
        ],
        [
         "바이타민",
         "몸의 기능 조절",
         "아주 적은 양만 필요함"
        ]
       ]
      },
      {
       "type": "tip",
       "kind": "구분",
       "title": "몸을 이루나요?",
       "text": "**물**과 **무기염류**는 몸을 이루는 성분이에요. **바이타민**은 몸을 이루지 않고 기능만 조절해요."
      },
      {
       "type": "mistake",
       "wrong": "에너지를 내지 않는 물은 영양소가 아니다.",
       "right": "물도 영양소이다.",
       "why": "에너지를 내지 않아도 몸을 구성하거나 몸의 기능을 조절하면 영양소예요."
      },
      {
       "type": "exam",
       "text": "**에너지를 내지 않는 영양소**끼리 묶은 것을 고르는 문제가 나와요."
      },
      {
       "type": "more",
       "title": "더 알아보기",
       "text": "바이타민이 모자라면 몸에 이상이 생겨요. 바이타민 C가 모자라면 잇몸에서 피가 나고, 바이타민 D가 모자라면 뼈가 약해져요."
      }
     ]
    },
    {
     "id": "s2-6-1-l1-c3",
     "title": "영양소를 찾아내는 용액",
     "star": 3,
     "blocks": [
      {
       "type": "key",
       "star": true,
       "text": "영양소마다 ==정해진 용액을 만나면 고유한 색깔==로 변해요. 이것으로 음식물에 든 영양소를 알아내요."
      },
      {
       "type": "figure",
       "src": "science/img/s2-6-1-detect.svg",
       "alt": "시험관 네 개의 색깔 변화. 녹말에 아이오딘 용액을 넣으면 청람색, 포도당에 베네딕트 용액을 넣고 가열하면 황적색, 단백질에 뷰렛 용액을 넣으면 보라색, 지방에 수단 Ⅲ 용액을 넣으면 선홍색이 된다",
       "caption": "영양소를 찾아내는 용액과 색깔"
      },
      {
       "type": "table",
       "head": [
        "영양소",
        "넣는 용액",
        "색깔"
       ],
       "rows": [
        [
         "녹말",
         "아이오딘-아이오딘화 칼륨 용액",
         "청람색"
        ],
        [
         "포도당",
         "베네딕트 용액 (넣고 가열)",
         "황적색"
        ],
        [
         "단백질",
         "뷰렛 용액",
         "보라색"
        ],
        [
         "지방",
         "수단 Ⅲ 용액",
         "선홍색"
        ]
       ]
      },
      {
       "type": "key",
       "star": true,
       "text": "포도당을 찾을 때는 베네딕트 용액을 넣고 ==반드시 가열==해야 색깔이 변해요."
      },
      {
       "type": "tip",
       "kind": "암기",
       "title": "녹청, 포황, 단보, 지선",
       "text": "**녹**말은 **청**람색, **포**도당은 **황**적색, **단**백질은 **보**라색, **지**방은 **선**홍색이에요."
      },
      {
       "type": "mistake",
       "wrong": "녹말에 베네딕트 용액을 넣고 가열하면 황적색이 된다.",
       "right": "녹말은 아이오딘 용액으로 찾는다.",
       "why": "베네딕트 용액은 포도당이나 엿당처럼 작은 당을 만났을 때 변해요."
      },
      {
       "type": "exam",
       "text": "**영양소, 용액, 색깔**을 짝 짓는 문제와 **가열**이 필요한 용액을 묻는 문제가 단골이에요."
      }
     ]
    },
    {
     "id": "s2-6-1-l1-c4",
     "title": "실험 결과 읽기",
     "star": 2,
     "blocks": [
      {
       "type": "key",
       "star": true,
       "text": "음식물에는 영양소가 여러 가지 들어 있어요. ==색깔이 변한 용액==을 찾으면 들어 있는 영양소를 알 수 있어요."
      },
      {
       "type": "table",
       "head": [
        "음식물",
        "색깔이 변한 용액",
        "들어 있는 영양소"
       ],
       "rows": [
        [
         "쌀밥을 간 물",
         "아이오딘 용액",
         "녹말"
        ],
        [
         "달걀흰자",
         "뷰렛 용액",
         "단백질"
        ],
        [
         "식용유",
         "수단 Ⅲ 용액",
         "지방"
        ],
        [
         "양파즙",
         "베네딕트 용액 (가열)",
         "포도당"
        ]
       ]
      },
      {
       "type": "tip",
       "kind": "이해",
       "title": "나누어 담는 까닭",
       "text": "용액마다 찾는 영양소가 달라요. 그래서 음식물을 **시험관 여러 개에 나누어** 담고 용액을 하나씩 넣어요."
      },
      {
       "type": "mistake",
       "wrong": "용액을 넣어도 색깔이 변하지 않으면 실험을 잘못한 것이다.",
       "right": "그 영양소가 들어 있지 않은 것이다.",
       "why": "변화가 없는 것도 중요한 결과예요."
      },
      {
       "type": "exam",
       "text": "**결과표**를 주고 음식물에 든 영양소를 모두 고르는 문제가 나와요."
      }
     ]
    }
   ],
   "questions": [
    {
     "id": "s2-6-1-l1-mc01",
     "type": "mc",
     "instruction": "에너지원으로 쓰이는 영양소끼리 묶은 것을 고르세요.",
     "text": "",
     "options": [
      "탄수화물, 단백질, 지방",
      "탄수화물, 물, 지방",
      "단백질, 무기염류, 바이타민",
      "물, 무기염류, 바이타민",
      "지방, 바이타민, 물"
     ],
     "answer": 0,
     "explanation": "탄수화물, 단백질, 지방은 세포에서 분해되어 에너지를 내요. 물, 무기염류, 바이타민은 에너지를 내지 않아요.",
     "cardRef": "s2-6-1-l1-c1",
     "star": true
    },
    {
     "id": "s2-6-1-l1-mc02",
     "type": "mc",
     "instruction": "다음 설명에 맞는 영양소를 고르세요. (고기, 달걀, 콩에 많아요. 근육처럼 몸을 이루는 주된 성분이고 에너지도 내요.)",
     "text": "",
     "options": [
      "단백질",
      "탄수화물",
      "지방",
      "무기염류",
      "바이타민"
     ],
     "answer": 0,
     "explanation": "몸을 이루는 주된 성분이면서 에너지원인 영양소는 단백질이에요. 무기염류도 몸을 이루지만 에너지는 내지 않아요.",
     "cardRef": "s2-6-1-l1-c1",
     "star": true
    },
    {
     "id": "s2-6-1-l1-mc03",
     "type": "mc",
     "instruction": "탄수화물 50 g, 단백질 10 g, 지방 10 g이 든 간식을 먹었어요. 이 영양소들이 내는 에너지는 모두 몇 kcal인지 고르세요. (1 g이 내는 에너지는 탄수화물 4 kcal, 단백질 4 kcal, 지방 9 kcal예요.)",
     "text": "",
     "options": [
      "330",
      "280",
      "380",
      "630",
      "70"
     ],
     "answer": 0,
     "explanation": "탄수화물 50 × 4 = 200, 단백질 10 × 4 = 40, 지방 10 × 9 = 90이에요. 모두 더하면 330 kcal예요.",
     "cardRef": "s2-6-1-l1-c1",
     "star": false
    },
    {
     "id": "s2-6-1-l1-mc04",
     "type": "mc",
     "instruction": "우리 몸에 가장 많은 성분이고, 영양소와 노폐물을 나르며 체온을 조절하는 영양소를 고르세요.",
     "text": "",
     "options": [
      "물",
      "지방",
      "탄수화물",
      "바이타민",
      "무기염류"
     ],
     "answer": 0,
     "explanation": "물은 몸무게의 절반이 넘는 성분이에요. 에너지는 내지 않지만 물질을 나르고 땀으로 체온을 조절해요.",
     "cardRef": "s2-6-1-l1-c2",
     "star": true
    },
    {
     "id": "s2-6-1-l1-mc05",
     "type": "mc",
     "instruction": "영양소, 넣는 용액, 색깔을 바르게 짝 지은 것을 고르세요.",
     "text": "",
     "options": [
      "단백질 – 뷰렛 용액 – 보라색",
      "녹말 – 베네딕트 용액 – 황적색",
      "포도당 – 수단 Ⅲ 용액 – 선홍색",
      "지방 – 아이오딘 용액 – 청람색",
      "포도당 – 뷰렛 용액 – 청람색"
     ],
     "answer": 0,
     "explanation": "단백질은 뷰렛 용액에서 보라색이 돼요. 녹말은 아이오딘 용액, 포도당은 베네딕트 용액, 지방은 수단 Ⅲ 용액으로 찾아요.",
     "cardRef": "s2-6-1-l1-c3",
     "star": true
    },
    {
     "id": "s2-6-1-l1-mc06",
     "type": "mc",
     "instruction": "표는 음식물 A와 B에 네 가지 용액을 넣은 결과예요. 음식물 A에 들어 있는 영양소를 모두 고른 것을 고르세요.",
     "text": "",
     "figure": {
      "src": "science/img/s2-6-1-q-detect.svg",
      "alt": "음식물 A와 B의 검출 결과 표. A는 아이오딘 용액에서 청람색, 뷰렛 용액에서 보라색으로 변했고 베네딕트 용액과 수단 Ⅲ 용액은 변화가 없다. B는 베네딕트 용액에서 황적색, 수단 Ⅲ 용액에서 선홍색으로 변했고 아이오딘 용액과 뷰렛 용액은 변화가 없다"
     },
     "options": [
      "녹말, 단백질",
      "녹말, 지방",
      "포도당, 지방",
      "포도당, 단백질",
      "녹말, 포도당, 단백질"
     ],
     "answer": 0,
     "explanation": "A는 아이오딘 용액에서 청람색, 뷰렛 용액에서 보라색으로 변했어요. 그래서 녹말과 단백질이 들어 있어요.",
     "cardRef": "s2-6-1-l1-c4",
     "star": true
    },
    {
     "id": "s2-6-1-l1-mc07",
     "type": "mc",
     "instruction": "그림은 어떤 음료를 시험관 네 개에 나누어 용액을 넣은 결과예요. (나)는 넣고 가열했어요. <보기>에서 옳은 것만 있는 대로 고른 것을 고르세요.",
     "text": "",
     "figure": {
      "src": "science/img/s2-6-1-q-tubes.svg",
      "alt": "어떤 음료를 시험관 네 개에 나누어 용액을 넣은 결과. (가) 아이오딘 용액은 변화 없음, (나) 베네딕트 용액은 황적색, (다) 뷰렛 용액은 보라색, (라) 수단 Ⅲ 용액은 변화 없음"
     },
     "statements": [
      "ㄱ. 이 음료에는 단백질이 들어 있다.",
      "ㄴ. 이 음료에는 지방이 많이 들어 있다.",
      "ㄷ. 이 음료에는 녹말이 들어 있지 않다."
     ],
     "options": [
      "ㄱ",
      "ㄴ",
      "ㄱ, ㄷ",
      "ㄴ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
     ],
     "answer": 2,
     "fixedOrder": true,
     "explanation": "(나)와 (다)가 변했으니 포도당이나 엿당 같은 당과 단백질이 들어 있어요. ㄴ: (라)가 변하지 않았으니 지방은 들어 있지 않아요.",
     "cardRef": "s2-6-1-l1-c4",
     "star": true
    },
    {
     "id": "s2-6-1-l1-mc08",
     "type": "mc",
     "instruction": "포도당이 든 시험관에 베네딕트 용액을 넣었는데 색깔이 변하지 않았어요. 다음에 해야 할 일로 옳은 것을 고르세요.",
     "text": "",
     "options": [
      "시험관을 가열한다.",
      "시험관을 얼음물에 넣는다.",
      "물을 더 넣어 묽게 한다.",
      "뷰렛 용액을 더 넣는다.",
      "햇빛이 드는 곳에 둔다."
     ],
     "answer": 0,
     "explanation": "베네딕트 용액은 가열해야 포도당과 반응하여 황적색이 돼요. 다른 세 용액은 가열하지 않아도 돼요.",
     "cardRef": "s2-6-1-l1-c3",
     "star": true
    },
    {
     "id": "s2-6-1-l1-mc09",
     "type": "mc",
     "instruction": "바이타민(비타민)에 대한 설명으로 옳은 것을 고르세요.",
     "text": "",
     "options": [
      "적은 양으로 몸의 기능을 조절한다.",
      "1 g에 약 9 kcal의 에너지를 낸다.",
      "뼈와 이를 이루는 주된 성분이다.",
      "우리 몸에 가장 많이 들어 있는 성분이다.",
      "모자라도 몸에 이상이 생기지 않는다."
     ],
     "answer": 0,
     "explanation": "바이타민은 에너지를 내거나 몸을 이루지 않아요. 하지만 적은 양으로 몸의 기능을 조절해서, 모자라면 몸에 이상이 생겨요.",
     "cardRef": "s2-6-1-l1-c2",
     "star": false
    },
    {
     "id": "s2-6-1-l1-ox01",
     "type": "ox",
     "instruction": "맞으면 O, 틀리면 X를 고르세요.",
     "text": "질량이 같을 때 지방은 탄수화물보다 에너지를 더 많이 낸다.",
     "answer": true,
     "explanation": "1 g이 내는 에너지는 지방이 약 9 kcal, 탄수화물이 약 4 kcal예요.",
     "cardRef": "s2-6-1-l1-c1",
     "star": true
    },
    {
     "id": "s2-6-1-l1-ox02",
     "type": "ox",
     "instruction": "맞으면 O, 틀리면 X를 고르세요.",
     "text": "물은 에너지를 내지 않으므로 영양소가 아니다.",
     "answer": false,
     "explanation": "물은 몸을 이루고 물질을 나르며 체온을 조절해요. 에너지를 내지 않아도 영양소예요.",
     "cardRef": "s2-6-1-l1-c2",
     "star": true
    },
    {
     "id": "s2-6-1-l1-ox03",
     "type": "ox",
     "instruction": "맞으면 O, 틀리면 X를 고르세요.",
     "text": "식용유에 수단 Ⅲ 용액을 넣으면 선홍색으로 변한다.",
     "answer": true,
     "explanation": "식용유는 지방이에요. 지방은 수단 Ⅲ 용액을 만나면 선홍색이 돼요.",
     "cardRef": "s2-6-1-l1-c3",
     "star": true
    },
    {
     "id": "s2-6-1-l1-sa01",
     "type": "short",
     "instruction": "빈칸에 알맞은 말을 쓰세요.",
     "text": "두부에 단백질이 들어 있는지 알아보려고 한다. 단백질을 만나면 보라색이 되는 ___ 용액을 넣으면 된다.",
     "answers": [
      "뷰렛",
      "뷰렛 용액"
     ],
     "explanation": "단백질은 뷰렛 용액으로 찾아요. 두부는 콩으로 만들어 단백질이 많아요.",
     "cardRef": "s2-6-1-l1-c3",
     "star": true
    },
    {
     "id": "s2-6-1-l1-sa02",
     "type": "short",
     "instruction": "빈칸에 알맞은 말을 쓰세요.",
     "text": "탄수화물, 단백질, 지방 가운데 1 g이 내는 에너지가 가장 큰 영양소는 ___이다.",
     "answers": [
      "지방"
     ],
     "explanation": "지방은 1 g에 약 9 kcal를 내요. 탄수화물과 단백질은 약 4 kcal예요.",
     "cardRef": "s2-6-1-l1-c1",
     "star": true
    },
    {
     "id": "s2-6-1-l1-sa03",
     "type": "short",
     "instruction": "빈칸에 알맞은 말을 쓰세요.",
     "text": "뼈를 이루는 칼슘과 혈액에 필요한 철처럼, 에너지를 내지 않으면서 몸을 이루고 기능을 조절하는 영양소는 ___이다.",
     "answers": [
      "무기염류",
      "무기 염류",
      "무기질",
      "미네랄"
     ],
     "explanation": "무기염류에는 칼슘, 철, 나트륨, 칼륨 등이 있어요.",
     "cardRef": "s2-6-1-l1-c2",
     "star": true
    }
   ]
  },
  "s2-6-1-l2": {
   "id": "s2-6-1-l2",
   "subject": "science",
   "grade": "중2",
   "book": "과학2",
   "unit": {
    "id": "s2-6",
    "order": 6,
    "title": "동물과 에너지"
   },
   "chapter": {
    "id": "s2-6-1",
    "order": 1,
    "title": "에너지원의 흡수"
   },
   "order": 2,
   "title": "소화 기관과 소화 효소",
   "goals": [
    "소화가 필요한 까닭과 소화계의 구조를 설명할 수 있다.",
    "소화 효소가 분해하는 영양소를 말할 수 있다.",
    "침의 소화 작용 실험 결과를 설명할 수 있다."
   ],
   "testPlan": {
    "mc": 3,
    "ox": 1,
    "short": 1
   },
   "review": {
    "status": "reviewed",
    "note": "Claude 작성, Gemini·GPT 검토 (2026-12-28). 부모님이 정한 곳을 고침."
   },
   "cards": [
    {
     "id": "s2-6-1-l2-c1",
     "title": "소화가 필요한 까닭",
     "star": 3,
     "blocks": [
      {
       "type": "key",
       "star": true,
       "text": "**소화**: ==음식물 속의 큰 영양소를 몸이 흡수할 수 있게 작게 분해하는 과정==이에요."
      },
      {
       "type": "key",
       "star": true,
       "text": "녹말, 단백질, 지방은 알갱이가 커서 ==세포막을 통과하지 못해요==. 그래서 잘게 분해해야 몸속으로 흡수돼요."
      },
      {
       "type": "figure",
       "src": "science/img/s2-6-1-organs.svg",
       "alt": "사람의 소화계. 입, 식도, 위, 소장, 대장, 항문이 차례로 이어지고, 위 가까이에 간, 쓸개, 이자가 있다",
       "caption": "사람의 소화계"
      },
      {
       "type": "formula",
       "text": "입 → 식도 → 위 → 소장 → 대장 → 항문",
       "unit": ""
      },
      {
       "type": "tip",
       "kind": "구분",
       "title": "음식물이 지나지 않는 곳",
       "text": "**간, 쓸개, 이자**는 소화를 도와주지만 음식물이 지나가지는 않아요."
      },
      {
       "type": "mistake",
       "wrong": "음식물은 위에서 나와 간과 이자를 지나간다.",
       "right": "음식물은 위에서 나와 소장으로 간다.",
       "why": "간과 이자는 소화를 돕는 액체를 만들어 소장으로 보내기만 해요."
      },
      {
       "type": "exam",
       "text": "그림에서 **음식물이 지나지 않는 기관**을 고르는 문제가 자주 나와요."
      }
     ]
    },
    {
     "id": "s2-6-1-l2-c2",
     "title": "입과 위에서의 소화",
     "star": 3,
     "blocks": [
      {
       "type": "key",
       "star": true,
       "text": "**소화 효소**: 영양소를 분해하는 물질이에요. ==효소마다 분해하는 영양소가 정해져 있고==, 체온과 비슷한 온도에서 잘 작용해요."
      },
      {
       "type": "table",
       "head": [
        "곳",
        "소화액",
        "소화 효소",
        "분해하는 영양소"
       ],
       "rows": [
        [
         "입",
         "침",
         "아밀레이스",
         "녹말 → 엿당"
        ],
        [
         "위",
         "위액",
         "펩신",
         "단백질 → 더 작은 단백질"
        ]
       ]
      },
      {
       "type": "key",
       "star": true,
       "text": "위액에는 ==염산==이 있어요. 염산은 ==펩신이 잘 작용하게 돕고== 음식물 속 세균을 죽여요."
      },
      {
       "type": "tip",
       "kind": "이해",
       "title": "밥이 달아지는 까닭",
       "text": "밥을 오래 씹으면 단맛이 나요. **침 속 아밀레이스**가 녹말을 단맛이 나는 **엿당**으로 분해하기 때문이에요."
      },
      {
       "type": "mistake",
       "wrong": "위에서는 녹말과 지방도 소화된다.",
       "right": "위에서는 단백질이 소화된다.",
       "why": "위액의 소화 효소인 펩신은 단백질만 분해해요."
      },
      {
       "type": "exam",
       "text": "**입은 녹말, 위는 단백질**이에요. **염산이 하는 일** 두 가지도 함께 나와요."
      }
     ]
    },
    {
     "id": "s2-6-1-l2-c3",
     "title": "소장에서의 소화",
     "star": 3,
     "blocks": [
      {
       "type": "key",
       "star": true,
       "text": "소장에서는 ==녹말, 단백질, 지방이 모두== 소화돼요. 이자액과 쓸개즙이 소장으로 나와요."
      },
      {
       "type": "figure",
       "src": "science/img/s2-6-1-enzyme.svg",
       "alt": "영양소가 분해되는 과정. 녹말은 입에서 아밀레이스로 분해되기 시작하여 소장에서 포도당이 된다. 단백질은 위에서 펩신으로 분해되기 시작하여 소장에서 아미노산이 된다. 지방은 소장에서 라이페이스로 분해되어 지방산과 모노글리세리드가 된다",
       "caption": "소화 기관에서 영양소가 분해되는 과정"
      },
      {
       "type": "table",
       "head": [
        "이자액의 효소",
        "분해하는 영양소"
       ],
       "rows": [
        [
         "아밀레이스",
         "녹말"
        ],
        [
         "트립신",
         "단백질"
        ],
        [
         "라이페이스",
         "지방"
        ]
       ]
      },
      {
       "type": "key",
       "star": true,
       "text": "**쓸개즙**은 간에서 만들어져 쓸개에 저장돼요. ==소화 효소는 없지만== 지방 덩어리를 작은 알갱이로 만들어 소화를 도와요."
      },
      {
       "type": "key",
       "star": true,
       "text": "소장 벽의 소화 효소까지 작용하면 녹말은 ==포도당==, 단백질은 **아미노산**, 지방은 **지방산과 모노글리세리드**가 돼요."
      },
      {
       "type": "tip",
       "kind": "암기",
       "title": "아녹, 펩트단, 라지",
       "text": "**아**밀레이스는 **녹**말, **펩**신과 **트**립신은 **단**백질, **라**이페이스는 **지**방이에요."
      },
      {
       "type": "mistake",
       "wrong": "쓸개즙은 지방을 분해하는 소화 효소이다.",
       "right": "쓸개즙에는 소화 효소가 없다.",
       "why": "지방을 분해하는 효소는 이자액의 라이페이스예요. 쓸개즙은 돕기만 해요."
      },
      {
       "type": "exam",
       "text": "**이자액**에 세 영양소의 효소가 모두 있다는 것과 **마지막에 생기는 물질**을 꼭 물어요."
      }
     ]
    },
    {
     "id": "s2-6-1-l2-c4",
     "title": "침의 소화 작용 실험",
     "star": 2,
     "blocks": [
      {
       "type": "key",
       "star": true,
       "text": "녹말 용액에 물을 넣은 A와 침을 넣은 B를 따뜻한 물에 두고 비교해요."
      },
      {
       "type": "figure",
       "src": "science/img/s2-6-1-saliva.svg",
       "alt": "35~40 ℃ 물에 담근 시험관 두 개. A는 녹말 용액과 물, B는 녹말 용액과 침이다. 아이오딘 용액을 넣으면 A는 청람색, B는 변화 없음이고, 베네딕트 용액을 넣고 가열하면 A는 변화 없음, B는 황적색이다",
       "caption": "침의 소화 작용을 알아보는 실험"
      },
      {
       "type": "key",
       "star": true,
       "text": "B에서는 ==침 속 아밀레이스가 녹말을 엿당으로 분해==했어요. 그래서 아이오딘 용액은 변하지 않고 베네딕트 용액은 황적색이 돼요."
      },
      {
       "type": "tip",
       "kind": "이해",
       "title": "35~40 ℃로 하는 까닭",
       "text": "소화 효소는 **체온과 비슷한 온도**에서 가장 잘 작용해요. 너무 차거나 뜨거우면 잘 작용하지 못해요."
      },
      {
       "type": "mistake",
       "wrong": "B에서 베네딕트 용액이 변한 것은 녹말이 그대로 있기 때문이다.",
       "right": "녹말이 엿당으로 분해되었기 때문이다.",
       "why": "베네딕트 용액은 포도당뿐 아니라 엿당을 만나도 황적색이 돼요."
      },
      {
       "type": "exam",
       "text": "A와 B에서 **아이오딘 용액과 베네딕트 용액의 색깔**을 각각 묻는 문제가 단골이에요."
      }
     ]
    }
   ],
   "questions": [
    {
     "id": "s2-6-1-l2-mc01",
     "type": "mc",
     "instruction": "우리 몸에서 소화가 필요한 까닭으로 옳은 것을 고르세요.",
     "text": "",
     "options": [
      "큰 영양소는 세포막을 통과하지 못하기 때문",
      "음식물의 온도를 체온까지 높이기 위해",
      "물에 잘 녹는 영양소를 녹지 않게 바꾸기 위해",
      "무기염류를 더 작은 물질로 분해하기 위해",
      "음식물에서 산소를 얻기 위해"
     ],
     "answer": 0,
     "explanation": "녹말, 단백질, 지방은 커서 세포막을 통과하지 못해요. 작게 분해해야 몸속으로 흡수돼요. 무기염류는 이미 작아서 소화가 필요 없어요.",
     "cardRef": "s2-6-1-l2-c1",
     "star": true
    },
    {
     "id": "s2-6-1-l2-mc02",
     "type": "mc",
     "instruction": "그림은 소화계를 나타낸 거예요. A~E 가운데 음식물이 지나가지 않는 기관을 모두 고른 것을 고르세요.",
     "text": "",
     "figure": {
      "src": "science/img/s2-6-1-q-organs.svg",
      "alt": "소화계의 그림. A는 배 위쪽의 크고 갈색인 기관, B는 가운데에 구불구불한 관, C는 식도와 이어진 주머니 모양 기관, D는 C의 아래쪽에 있는 길쭉한 노란색 기관, E는 B를 둘러싼 굵은 관이다"
     },
     "options": [
      "A, D",
      "A, C",
      "B, E",
      "C, D",
      "B, D"
     ],
     "answer": 0,
     "explanation": "A는 간, D는 이자예요. 간과 이자는 소화를 돕는 액체를 만들지만 음식물이 지나가지는 않아요. 음식물은 위(C), 소장(B), 대장(E)을 차례로 지나요.",
     "cardRef": "s2-6-1-l2-c1",
     "star": true
    },
    {
     "id": "s2-6-1-l2-mc03",
     "type": "mc",
     "instruction": "그림에서 A, C, D가 소화를 돕는 방법을 설명했어요. <보기>에서 옳은 것만 있는 대로 고른 것을 고르세요.",
     "text": "",
     "figure": {
      "src": "science/img/s2-6-1-q-organs.svg",
      "alt": "소화계의 그림. A는 배 위쪽의 크고 갈색인 기관, B는 가운데에 구불구불한 관, C는 식도와 이어진 주머니 모양 기관, D는 C의 아래쪽에 있는 길쭉한 노란색 기관, E는 B를 둘러싼 굵은 관이다"
     },
     "statements": [
      "ㄱ. A에서 만든 소화액은 지방의 소화를 돕는다.",
      "ㄴ. C에서는 지방이 소화되기 시작한다.",
      "ㄷ. D에서 만든 소화액에는 녹말, 단백질, 지방을 분해하는 효소가 모두 들어 있다."
     ],
     "options": [
      "ㄱ",
      "ㄴ",
      "ㄱ, ㄷ",
      "ㄴ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
     ],
     "answer": 2,
     "fixedOrder": true,
     "explanation": "A(간)는 쓸개즙을 만들고, D(이자)의 이자액에는 세 영양소의 소화 효소가 모두 있어요. ㄴ: C(위)에서는 단백질이 소화돼요.",
     "cardRef": "s2-6-1-l2-c3",
     "star": true
    },
    {
     "id": "s2-6-1-l2-mc04",
     "type": "mc",
     "instruction": "그림은 영양소가 분해되는 과정이에요. ㉠, ㉡, ㉢에 들어갈 소화 효소를 차례대로 나타낸 것을 고르세요.",
     "text": "",
     "figure": {
      "src": "science/img/s2-6-1-q-enzyme.svg",
      "alt": "녹말, 단백질, 지방이 입, 위, 소장을 지나며 분해되는 과정. 입에서 녹말을 분해하는 효소는 ㉠, 위에서 단백질을 분해하는 효소는 ㉡, 소장에서 지방을 분해하는 효소는 ㉢이다"
     },
     "options": [
      "아밀레이스, 펩신, 라이페이스",
      "아밀레이스, 라이페이스, 펩신",
      "펩신, 아밀레이스, 트립신",
      "트립신, 펩신, 아밀레이스",
      "라이페이스, 트립신, 펩신"
     ],
     "answer": 0,
     "explanation": "녹말은 아밀레이스, 위에서 단백질은 펩신, 지방은 라이페이스가 분해해요. 트립신은 이자액에 있는 단백질 소화 효소예요.",
     "cardRef": "s2-6-1-l2-c3",
     "star": true
    },
    {
     "id": "s2-6-1-l2-mc05",
     "type": "mc",
     "instruction": "위액에 들어 있는 염산이 하는 일로 옳은 것을 고르세요.",
     "text": "",
     "options": [
      "펩신의 작용을 돕고 세균을 죽인다.",
      "녹말을 엿당으로 분해한다.",
      "지방을 작은 알갱이로 만든다.",
      "아밀레이스가 잘 작용하게 돕는다.",
      "포도당을 위벽으로 흡수시킨다."
     ],
     "answer": 0,
     "explanation": "염산은 강한 산성이라 펩신이 잘 작용하게 돕고, 음식물에 섞여 들어온 세균을 죽여요.",
     "cardRef": "s2-6-1-l2-c2",
     "star": true
    },
    {
     "id": "s2-6-1-l2-mc06",
     "type": "mc",
     "instruction": "쓸개즙에 대한 설명으로 옳은 것을 고르세요.",
     "text": "",
     "options": [
      "간에서 만들어지고 소화 효소가 없다.",
      "쓸개에서 만들어지고 지방을 분해하는 효소가 있다.",
      "이자에서 만들어지고 단백질을 분해한다.",
      "위로 나와 염산의 작용을 돕는다.",
      "간에서 만들어지고 녹말을 엿당으로 분해한다."
     ],
     "answer": 0,
     "explanation": "쓸개즙은 간에서 만들어져 쓸개에 저장되었다가 소장으로 나와요. 효소는 없지만 지방 덩어리를 작게 만들어 라이페이스가 잘 작용하게 해요.",
     "cardRef": "s2-6-1-l2-c3",
     "star": true
    },
    {
     "id": "s2-6-1-l2-mc07",
     "type": "mc",
     "instruction": "영양소와 소화가 끝났을 때 생기는 물질을 바르게 짝 지은 것을 고르세요.",
     "text": "",
     "options": [
      "단백질 – 아미노산",
      "녹말 – 엿당",
      "지방 – 포도당과 지방산",
      "단백질 – 모노글리세리드",
      "녹말 – 아미노산"
     ],
     "answer": 0,
     "explanation": "단백질은 아미노산, 녹말은 포도당, 지방은 지방산과 모노글리세리드까지 분해돼요. 엿당은 중간에 생기는 물질이에요.",
     "cardRef": "s2-6-1-l2-c3",
     "star": true
    },
    {
     "id": "s2-6-1-l2-mc08",
     "type": "mc",
     "instruction": "그림처럼 시험관 세 개를 두었다가 아이오딘-아이오딘화 칼륨 용액을 넣었어요. 청람색으로 변하는 시험관을 모두 고른 것을 고르세요.",
     "text": "",
     "figure": {
      "src": "science/img/s2-6-1-q-saliva.svg",
      "alt": "녹말 용액이 든 시험관 세 개. (가)는 증류수를 넣어 37 ℃ 물에, (나)는 침을 넣어 37 ℃ 물에, (다)는 침을 넣어 0 ℃ 얼음물에 담갔다"
     },
     "options": [
      "(가), (다)",
      "(가)",
      "(나)",
      "(나), (다)",
      "(가), (나), (다)"
     ],
     "answer": 0,
     "explanation": "(가)는 침이 없고, (다)는 너무 차가워 아밀레이스가 거의 작용하지 못해요. 두 곳에는 녹말이 남아 있어서 청람색이 돼요.",
     "cardRef": "s2-6-1-l2-c4",
     "star": true
    },
    {
     "id": "s2-6-1-l2-mc09",
     "type": "mc",
     "instruction": "그림의 실험에서 온도가 침의 소화 작용에 주는 영향을 알아보려고 해요. 비교해야 할 시험관을 고르세요.",
     "text": "",
     "figure": {
      "src": "science/img/s2-6-1-q-saliva.svg",
      "alt": "녹말 용액이 든 시험관 세 개. (가)는 증류수를 넣어 37 ℃ 물에, (나)는 침을 넣어 37 ℃ 물에, (다)는 침을 넣어 0 ℃ 얼음물에 담갔다"
     },
     "options": [
      "(나)와 (다)",
      "(가)와 (나)",
      "(가)와 (다)",
      "(가)만",
      "(나)만"
     ],
     "answer": 0,
     "explanation": "(나)와 (다)는 둘 다 녹말 용액에 침을 넣었고 온도만 달라요. (가)와 (나)를 비교하면 침이 하는 일을 알 수 있어요.",
     "cardRef": "s2-6-1-l2-c4",
     "star": false
    },
    {
     "id": "s2-6-1-l2-ox01",
     "type": "ox",
     "instruction": "맞으면 O, 틀리면 X를 고르세요.",
     "text": "밥을 오래 씹으면 단맛이 나는 것은 녹말이 엿당으로 분해되기 때문이다.",
     "answer": true,
     "explanation": "침 속의 아밀레이스가 녹말을 단맛이 나는 엿당으로 분해해요.",
     "cardRef": "s2-6-1-l2-c2",
     "star": true
    },
    {
     "id": "s2-6-1-l2-ox02",
     "type": "ox",
     "instruction": "맞으면 O, 틀리면 X를 고르세요.",
     "text": "단백질을 분해하는 소화 효소는 위액에만 들어 있다.",
     "answer": false,
     "explanation": "위액에는 펩신, 이자액에는 트립신이 있어요. 소장 벽에도 단백질의 소화를 마무리하는 효소가 있어요.",
     "cardRef": "s2-6-1-l2-c3",
     "star": true
    },
    {
     "id": "s2-6-1-l2-ox03",
     "type": "ox",
     "instruction": "맞으면 O, 틀리면 X를 고르세요.",
     "text": "한 가지 소화 효소는 녹말, 단백질, 지방을 모두 분해할 수 있다.",
     "answer": false,
     "explanation": "효소마다 분해하는 영양소가 정해져 있어요. 아밀레이스는 녹말, 펩신은 단백질만 분해해요.",
     "cardRef": "s2-6-1-l2-c2",
     "star": true
    },
    {
     "id": "s2-6-1-l2-sa01",
     "type": "short",
     "instruction": "빈칸에 알맞은 말을 쓰세요.",
     "text": "음식물은 입, 식도, 위, ___, 대장, 항문의 차례로 지나간다.",
     "answers": [
      "소장",
      "작은창자",
      "작은 창자"
     ],
     "explanation": "위에서 나온 음식물은 소장으로 가요. 소장에서 소화가 끝나고 영양소가 흡수돼요.",
     "cardRef": "s2-6-1-l2-c1",
     "star": true
    },
    {
     "id": "s2-6-1-l2-sa02",
     "type": "short",
     "instruction": "빈칸에 알맞은 말을 쓰세요.",
     "text": "이자액에 들어 있고 지방을 지방산과 모노글리세리드로 분해하는 소화 효소는 ___이다.",
     "answers": [
      "라이페이스",
      "라이페이즈",
      "리페이스",
      "리파아제",
      "리파제"
     ],
     "explanation": "라이페이스는 지방만 분해해요. 쓸개즙이 지방을 작은 알갱이로 만들어 도와요.",
     "cardRef": "s2-6-1-l2-c3",
     "star": true
    },
    {
     "id": "s2-6-1-l2-sa03",
     "type": "short",
     "instruction": "빈칸에 알맞은 말을 쓰세요.",
     "text": "간에서 만들어져 쓸개에 저장되었다가 소장으로 나오는 소화액은 ___이다.",
     "answers": [
      "쓸개즙",
      "담즙"
     ],
     "explanation": "이름 때문에 쓸개에서 만든다고 헷갈리기 쉬워요. 만드는 곳은 간이에요.",
     "cardRef": "s2-6-1-l2-c3",
     "star": true
    }
   ]
  },
  "s2-6-1-l3": {
   "id": "s2-6-1-l3",
   "subject": "science",
   "grade": "중2",
   "book": "과학2",
   "unit": {
    "id": "s2-6",
    "order": 6,
    "title": "동물과 에너지"
   },
   "chapter": {
    "id": "s2-6-1",
    "order": 1,
    "title": "에너지원의 흡수"
   },
   "order": 3,
   "title": "영양소의 흡수",
   "goals": [
    "소장 안쪽 벽의 구조와 유리한 점을 설명할 수 있다.",
    "융털의 모세혈관과 암죽관으로 흡수되는 영양소를 구분할 수 있다.",
    "흡수된 영양소가 온몸으로 가는 길을 말할 수 있다."
   ],
   "testPlan": {
    "mc": 3,
    "ox": 1,
    "short": 1
   },
   "review": {
    "status": "reviewed",
    "note": "Claude 작성, Gemini·GPT 검토 (2026-12-28). 부모님이 정한 곳을 고침."
   },
   "cards": [
    {
     "id": "s2-6-1-l3-c1",
     "title": "소장의 주름과 융털",
     "star": 3,
     "blocks": [
      {
       "type": "key",
       "star": true,
       "text": "**융털**: 소장 안쪽 벽의 ==주름 겉에 촘촘하게 돋은 작은 돌기==예요."
      },
      {
       "type": "figure",
       "src": "science/img/s2-6-1-villus.svg",
       "alt": "소장 안쪽 벽의 주름, 주름 겉에 촘촘하게 돋은 융털, 융털 하나의 단면을 차례로 확대한 그림. 융털 가운데에 암죽관이 있고 그 둘레를 모세혈관이 둘러싼다",
       "caption": "소장 안쪽의 주름과 융털"
      },
      {
       "type": "key",
       "star": true,
       "text": "주름과 융털 덕분에 영양소와 닿는 ==표면적이 매우 넓어져서== 영양소를 빠르게 흡수할 수 있어요."
      },
      {
       "type": "table",
       "head": [
        "융털의 구조",
        "특징"
       ],
       "rows": [
        [
         "모세혈관",
         "암죽관을 그물처럼 둘러싼 가는 혈관"
        ],
        [
         "암죽관",
         "융털 가운데에 있는 관"
        ]
       ]
      },
      {
       "type": "tip",
       "kind": "이해",
       "title": "수건이 물을 잘 닦는 까닭",
       "text": "수건 겉에는 짧은 **올**이 촘촘해요. 물과 닿는 넓이가 넓어서 물을 잘 빨아들여요. 융털도 같은 원리예요."
      },
      {
       "type": "mistake",
       "wrong": "융털은 음식물을 잘게 부수는 일을 한다.",
       "right": "융털은 소화된 영양소를 흡수한다.",
       "why": "융털은 영양소와 닿는 넓이를 넓혀 흡수를 도와요."
      },
      {
       "type": "exam",
       "text": "**융털이 있어서 유리한 점**을 '표면적'이라는 말을 넣어 쓰는 문제가 단골이에요."
      }
     ]
    },
    {
     "id": "s2-6-1-l3-c2",
     "title": "모세혈관과 암죽관",
     "star": 3,
     "blocks": [
      {
       "type": "key",
       "star": true,
       "text": "==물에 잘 녹는 영양소==는 융털의 **모세혈관**으로 흡수돼요."
      },
      {
       "type": "key",
       "star": true,
       "text": "==물에 잘 녹지 않는 영양소==는 융털의 **암죽관**으로 흡수돼요."
      },
      {
       "type": "figure",
       "src": "science/img/s2-6-1-absorb.svg",
       "alt": "융털에서 영양소가 흡수되는 곳. 물에 잘 녹는 포도당, 아미노산, 무기염류는 모세혈관으로, 물에 잘 녹지 않는 지방산과 모노글리세리드는 암죽관으로 흡수된다",
       "caption": "영양소가 흡수되는 곳"
      },
      {
       "type": "tip",
       "kind": "암기",
       "title": "지방은 암죽관",
       "text": "지방에서 나온 **지방산**과 **모노글리세리드**만 암죽관이에요. 포도당, 아미노산, 무기염류는 모두 모세혈관이에요."
      },
      {
       "type": "mistake",
       "wrong": "영양소는 모두 모세혈관으로 흡수된다.",
       "right": "지방산과 모노글리세리드는 암죽관으로 흡수된다.",
       "why": "물에 잘 녹지 않는 영양소는 들어가는 길이 달라요."
      },
      {
       "type": "exam",
       "text": "융털 그림의 **A와 B로 흡수되는 영양소**를 나누는 문제가 가장 자주 나와요."
      }
     ]
    },
    {
     "id": "s2-6-1-l3-c3",
     "title": "영양소의 이동과 대장",
     "star": 2,
     "blocks": [
      {
       "type": "key",
       "star": true,
       "text": "흡수된 영양소는 ==심장으로 이동한 뒤 혈액을 따라 온몸의 세포==로 운반돼요."
      },
      {
       "type": "formula",
       "text": "소장의 융털 → 심장 → 온몸의 세포",
       "unit": ""
      },
      {
       "type": "key",
       "star": true,
       "text": "**대장**에서는 소화 효소가 나오지 않아요. 주로 ==남은 물을 흡수==하고, 찌꺼기는 대변이 되어 나가요."
      },
      {
       "type": "table",
       "head": [
        "기관",
        "흡수하는 것"
       ],
       "rows": [
        [
         "소장",
         "영양소와 대부분의 물"
        ],
        [
         "대장",
         "남은 물"
        ]
       ]
      },
      {
       "type": "tip",
       "kind": "구분",
       "title": "소장은 영양소, 대장은 물",
       "text": "소화와 흡수는 **소장**에서 거의 끝나요. **대장**은 남은 찌꺼기에서 물을 빨아들여요."
      },
      {
       "type": "mistake",
       "wrong": "대장에서 영양소가 가장 많이 흡수된다.",
       "right": "영양소는 대부분 소장에서 흡수된다.",
       "why": "대장에는 융털이 없고 소화 효소도 나오지 않아요."
      },
      {
       "type": "exam",
       "text": "**영양소가 흡수되는 곳**과 **대장이 하는 일**을 구별하는 문제가 나와요."
      },
      {
       "type": "more",
       "title": "더 알아보기",
       "text": "모세혈관으로 흡수된 영양소는 간을 지나 심장으로 가요. 암죽관으로 흡수된 영양소는 간을 지나지 않고 심장으로 가요."
      }
     ]
    }
   ],
   "questions": [
    {
     "id": "s2-6-1-l3-mc01",
     "type": "mc",
     "instruction": "소장 안쪽 벽에 주름과 융털이 많아서 유리한 점을 고르세요.",
     "text": "",
     "options": [
      "영양소와 닿는 표면적이 넓어진다.",
      "음식물이 더 빨리 지나간다.",
      "소장의 온도가 높아진다.",
      "소화 효소가 필요 없어진다.",
      "음식물이 거꾸로 올라가지 않는다."
     ],
     "answer": 0,
     "explanation": "표면적이 넓어지면 영양소와 닿는 곳이 많아져요. 그래서 영양소를 짧은 시간에 많이 흡수할 수 있어요.",
     "cardRef": "s2-6-1-l3-c1",
     "star": true
    },
    {
     "id": "s2-6-1-l3-mc02",
     "type": "mc",
     "instruction": "그림은 융털의 구조예요. A와 B의 이름, B로 흡수되는 영양소를 바르게 나타낸 것을 고르세요.",
     "text": "",
     "figure": {
      "src": "science/img/s2-6-1-q-villus.svg",
      "alt": "융털 하나의 단면. A는 융털 둘레에 그물처럼 퍼진 가는 혈관이고, B는 융털 가운데에 있는 굵은 관이다"
     },
     "options": [
      "A 모세혈관, B 암죽관, 지방산",
      "A 모세혈관, B 암죽관, 포도당",
      "A 암죽관, B 모세혈관, 아미노산",
      "A 암죽관, B 모세혈관, 지방산",
      "A 모세혈관, B 암죽관, 무기염류"
     ],
     "answer": 0,
     "explanation": "가운데 있는 B가 암죽관이고, 둘레의 A가 모세혈관이에요. 암죽관으로는 물에 잘 녹지 않는 지방산과 모노글리세리드가 흡수돼요.",
     "cardRef": "s2-6-1-l3-c2",
     "star": true
    },
    {
     "id": "s2-6-1-l3-mc03",
     "type": "mc",
     "instruction": "융털에서 흡수되는 곳이 나머지 넷과 다른 영양소를 고르세요.",
     "text": "",
     "options": [
      "모노글리세리드",
      "포도당",
      "아미노산",
      "칼슘",
      "나트륨"
     ],
     "answer": 0,
     "explanation": "모노글리세리드는 물에 잘 녹지 않아 암죽관으로 흡수돼요. 포도당, 아미노산, 무기염류(칼슘, 나트륨)는 모세혈관으로 흡수돼요.",
     "cardRef": "s2-6-1-l3-c2",
     "star": true
    },
    {
     "id": "s2-6-1-l3-mc04",
     "type": "mc",
     "instruction": "그림의 A와 B로 영양소가 들어가는 모습을 설명했어요. <보기>에서 옳은 것만 있는 대로 고른 것을 고르세요.",
     "text": "",
     "figure": {
      "src": "science/img/s2-6-1-q-villus.svg",
      "alt": "융털 하나의 단면. A는 융털 둘레에 그물처럼 퍼진 가는 혈관이고, B는 융털 가운데에 있는 굵은 관이다"
     },
     "statements": [
      "ㄱ. A로 녹말이 그대로 흡수된다.",
      "ㄴ. A와 B로 흡수된 영양소는 모두 심장을 거쳐 온몸으로 간다.",
      "ㄷ. 융털이 많으면 영양소를 흡수하는 넓이가 넓어진다."
     ],
     "options": [
      "ㄱ",
      "ㄷ",
      "ㄱ, ㄴ",
      "ㄴ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
     ],
     "answer": 3,
     "fixedOrder": true,
     "explanation": "A(모세혈관)와 B(암죽관)로 들어간 영양소는 모두 심장을 거쳐 온몸으로 가요. ㄱ: 녹말은 너무 커서 그대로 흡수되지 못해요.",
     "cardRef": "s2-6-1-l3-c3",
     "star": true
    },
    {
     "id": "s2-6-1-l3-mc05",
     "type": "mc",
     "instruction": "대장에서 주로 일어나는 일을 고르세요.",
     "text": "",
     "options": [
      "남은 찌꺼기에서 물을 흡수한다.",
      "지방을 지방산으로 분해한다.",
      "암죽관으로 포도당을 흡수한다.",
      "펩신으로 단백질을 분해한다.",
      "쓸개즙을 만들어 내보낸다."
     ],
     "answer": 0,
     "explanation": "대장에서는 소화 효소가 나오지 않아요. 물을 흡수하고 남은 찌꺼기는 대변이 되어 몸 밖으로 나가요.",
     "cardRef": "s2-6-1-l3-c3",
     "star": true
    },
    {
     "id": "s2-6-1-l3-mc06",
     "type": "mc",
     "instruction": "융털이 영양소를 잘 흡수하는 것과 같은 원리로 설명할 수 있는 것을 고르세요.",
     "text": "",
     "options": [
      "올이 촘촘한 수건이 물을 잘 빨아들인다.",
      "뜨거운 물에서 설탕이 빨리 녹는다.",
      "얼음이 물 위에 뜬다.",
      "높은 산에서 물이 낮은 온도에서 끓는다.",
      "바람이 불면 땀이 빨리 마른다."
     ],
     "answer": 0,
     "explanation": "수건은 짧은 올이 많아 물과 닿는 넓이가 넓어요. 융털도 겉에 닿는 넓이를 넓혀서 흡수를 잘하게 해요.",
     "cardRef": "s2-6-1-l3-c1",
     "star": false
    },
    {
     "id": "s2-6-1-l3-mc07",
     "type": "mc",
     "instruction": "밥에 든 녹말이 소화된 뒤 근육 세포까지 가는 차례로 옳은 것을 고르세요.",
     "text": "",
     "options": [
      "융털의 모세혈관 → 심장 → 근육 세포",
      "융털의 암죽관 → 대장 → 근육 세포",
      "대장의 벽 → 간 → 근육 세포",
      "위의 벽 → 폐 → 근육 세포",
      "융털의 암죽관 → 방광 → 근육 세포"
     ],
     "answer": 0,
     "explanation": "녹말은 포도당이 되어 융털의 모세혈관으로 흡수돼요. 그다음 심장으로 갔다가 혈액을 따라 온몸의 세포로 운반돼요.",
     "cardRef": "s2-6-1-l3-c3",
     "star": true
    },
    {
     "id": "s2-6-1-l3-mc08",
     "type": "mc",
     "instruction": "어떤 사람의 소장 융털이 손상되어 납작해졌어요. 이 사람에게 나타날 수 있는 일로 가장 알맞은 것을 고르세요.",
     "text": "",
     "options": [
      "음식을 먹어도 영양소가 모자라기 쉽다.",
      "침이 나오지 않아 녹말을 분해하지 못한다.",
      "음식물이 식도를 지나지 못한다.",
      "쓸개즙이 만들어지지 않는다.",
      "영양소가 평소보다 더 많이 흡수된다."
     ],
     "answer": 0,
     "explanation": "융털이 납작해지면 영양소를 흡수하는 표면적이 줄어요. 그래서 음식을 충분히 먹어도 영양소가 모자라기 쉬워요.",
     "cardRef": "s2-6-1-l3-c1",
     "star": true
    },
    {
     "id": "s2-6-1-l3-mc09",
     "type": "mc",
     "instruction": "다음 가운데 융털의 모세혈관으로 흡수되는 영양소끼리 묶은 것을 고르세요.",
     "text": "",
     "options": [
      "포도당, 아미노산",
      "포도당, 지방산",
      "아미노산, 모노글리세리드",
      "지방산, 모노글리세리드",
      "무기염류, 지방산"
     ],
     "answer": 0,
     "explanation": "모세혈관으로는 물에 잘 녹는 포도당, 아미노산, 무기염류가 흡수돼요.",
     "cardRef": "s2-6-1-l3-c2",
     "star": false
    },
    {
     "id": "s2-6-1-l3-ox01",
     "type": "ox",
     "instruction": "맞으면 O, 틀리면 X를 고르세요.",
     "text": "지방산과 포도당은 융털에서 서로 다른 곳으로 흡수된다.",
     "answer": true,
     "explanation": "지방산은 물에 잘 녹지 않아 암죽관으로, 포도당은 물에 잘 녹아 모세혈관으로 흡수돼요.",
     "cardRef": "s2-6-1-l3-c2",
     "star": true
    },
    {
     "id": "s2-6-1-l3-ox02",
     "type": "ox",
     "instruction": "맞으면 O, 틀리면 X를 고르세요.",
     "text": "융털은 위의 안쪽 벽에 있는 돌기이다.",
     "answer": false,
     "explanation": "융털은 소장 안쪽 벽의 주름 겉에 돋아 있어요. 영양소는 대부분 소장에서 흡수돼요.",
     "cardRef": "s2-6-1-l3-c1",
     "star": true
    },
    {
     "id": "s2-6-1-l3-ox03",
     "type": "ox",
     "instruction": "맞으면 O, 틀리면 X를 고르세요.",
     "text": "대장에서는 소화 효소가 나와 남은 영양소를 마저 분해한다.",
     "answer": false,
     "explanation": "소화는 소장에서 끝나요. 대장에서는 소화 효소가 나오지 않고 주로 물을 흡수해요.",
     "cardRef": "s2-6-1-l3-c3",
     "star": true
    },
    {
     "id": "s2-6-1-l3-sa01",
     "type": "short",
     "instruction": "빈칸에 알맞은 말을 쓰세요.",
     "text": "소장 안쪽 벽의 주름 겉에 촘촘하게 돋아 표면적을 넓혀 주는 작은 돌기를 ___(이)라고 한다.",
     "answers": [
      "융털",
      "융모"
     ],
     "explanation": "융털 속에는 모세혈관과 암죽관이 있어요.",
     "cardRef": "s2-6-1-l3-c1",
     "star": true
    },
    {
     "id": "s2-6-1-l3-sa02",
     "type": "short",
     "instruction": "빈칸에 알맞은 말을 쓰세요.",
     "text": "단백질이 분해되어 생긴 아미노산은 융털의 ___(으)로 흡수된다.",
     "answers": [
      "모세혈관",
      "모세 혈관"
     ],
     "explanation": "아미노산은 물에 잘 녹아서 모세혈관으로 흡수돼요.",
     "cardRef": "s2-6-1-l3-c2",
     "star": true
    },
    {
     "id": "s2-6-1-l3-sa03",
     "type": "short",
     "instruction": "빈칸에 알맞은 말을 쓰세요.",
     "text": "소화가 끝난 찌꺼기가 대장을 지나는 동안 주로 ___이/가 흡수되고, 나머지는 대변이 된다.",
     "answers": [
      "물",
      "수분"
     ],
     "explanation": "대장에서 물이 충분히 흡수되지 않으면 설사를 하게 돼요.",
     "cardRef": "s2-6-1-l3-c3",
     "star": true
    }
   ]
  },
  "s2-6-2-l1": {
   "id": "s2-6-2-l1",
   "subject": "science",
   "grade": "중2",
   "book": "과학2",
   "unit": {
    "id": "s2-6",
    "order": 6,
    "title": "동물과 에너지"
   },
   "chapter": {
    "id": "s2-6-2",
    "order": 2,
    "title": "에너지원의 운반"
   },
   "order": 1,
   "title": "심장과 혈관",
   "goals": [
    "심장의 구조와 각 부분이 하는 일을 설명할 수 있다.",
    "판막이 하는 일을 말할 수 있다.",
    "동맥, 모세혈관, 정맥의 특징을 비교할 수 있다."
   ],
   "testPlan": {
    "mc": 3,
    "ox": 1,
    "short": 1
   },
   "review": {
    "status": "reviewed",
    "note": "Claude 작성, Gemini·GPT 검토 (2026-12-28). 부모님이 정한 곳을 고침."
   },
   "cards": [
    {
     "id": "s2-6-2-l1-c1",
     "title": "심장의 구조",
     "star": 3,
     "blocks": [
      {
       "type": "key",
       "star": true,
       "text": "**순환계**: 심장, 혈관, 혈액으로 이루어져 영양소, 산소, 노폐물 등을 온몸으로 운반해요."
      },
      {
       "type": "figure",
       "src": "science/img/s2-6-2-heart.svg",
       "alt": "마주 본 심장의 단면. 그림의 왼쪽 위가 우심방, 왼쪽 아래가 우심실, 오른쪽 위가 좌심방, 오른쪽 아래가 좌심실이다. 대정맥은 우심방에, 폐동맥은 우심실에, 폐정맥은 좌심방에, 대동맥은 좌심실에 이어져 있다",
       "caption": "심장의 구조와 이어진 혈관"
      },
      {
       "type": "key",
       "star": true,
       "text": "==심방은 혈액을 받아들이고, 심실은 혈액을 내보내요==. 심방에는 정맥, 심실에는 동맥이 이어져 있어요."
      },
      {
       "type": "table",
       "head": [
        "심장의 방",
        "이어진 혈관",
        "하는 일"
       ],
       "rows": [
        [
         "우심방",
         "대정맥",
         "온몸을 돌고 온 혈액을 받음"
        ],
        [
         "우심실",
         "폐동맥",
         "혈액을 폐로 내보냄"
        ],
        [
         "좌심방",
         "폐정맥",
         "폐를 지나온 혈액을 받음"
        ],
        [
         "좌심실",
         "대동맥",
         "혈액을 온몸으로 내보냄"
        ]
       ]
      },
      {
       "type": "key",
       "star": true,
       "text": "혈액을 온몸으로 밀어내야 하는 ==좌심실의 벽이 가장 두꺼워요==."
      },
      {
       "type": "tip",
       "kind": "암기",
       "title": "방정, 실동",
       "text": "심**방**에는 **정**맥, 심**실**에는 **동**맥이 이어져요. 방으로 들어오고 실에서 나가요."
      },
      {
       "type": "mistake",
       "wrong": "심장 그림에서 왼쪽에 보이는 것이 좌심방과 좌심실이다.",
       "right": "그림의 왼쪽은 우심방과 우심실이다.",
       "why": "그림은 마주 보고 있는 사람의 심장이에요. 그래서 왼쪽과 오른쪽이 반대로 보여요."
      },
      {
       "type": "exam",
       "text": "그림에서 **네 방의 이름**과 **벽이 가장 두꺼운 곳**을 찾는 문제가 단골이에요."
      }
     ]
    },
    {
     "id": "s2-6-2-l1-c2",
     "title": "심장 박동과 판막",
     "star": 2,
     "blocks": [
      {
       "type": "key",
       "star": true,
       "text": "**심장 박동**: 심장이 ==수축과 이완을 되풀이하는 운동==이에요. 이 힘으로 혈액이 온몸을 돌아요."
      },
      {
       "type": "formula",
       "text": "심방 → 심실 → 동맥",
       "unit": ""
      },
      {
       "type": "key",
       "star": true,
       "text": "**판막**은 ==혈액이 거꾸로 흐르지 않게 막아요==. 심방과 심실 사이, 심실과 동맥 사이, 그리고 정맥 속에 있어요."
      },
      {
       "type": "figure",
       "src": "science/img/s2-6-2-valve.svg",
       "alt": "정맥 속 판막. 혈액이 심장 쪽으로 흐를 때는 열리고, 거꾸로 흐르려 하면 닫힌다",
       "caption": "정맥 속 판막"
      },
      {
       "type": "tip",
       "kind": "이해",
       "title": "한쪽으로만 열리는 문",
       "text": "판막은 **한쪽으로만 열리는 문**과 같아요. 혈액이 되돌아오려 하면 문이 닫혀요."
      },
      {
       "type": "mistake",
       "wrong": "판막은 동맥 속 곳곳에 있다.",
       "right": "판막은 정맥 속 곳곳에 있다.",
       "why": "정맥은 혈압이 낮아 혈액이 거꾸로 흐르기 쉬워요. 그래서 판막이 필요해요."
      },
      {
       "type": "exam",
       "text": "**판막이 있는 곳**과 **판막이 하는 일**을 함께 물어요."
      }
     ]
    },
    {
     "id": "s2-6-2-l1-c3",
     "title": "동맥, 모세혈관, 정맥",
     "star": 3,
     "blocks": [
      {
       "type": "formula",
       "text": "심장 → 동맥 → 모세혈관 → 정맥 → 심장",
       "unit": ""
      },
      {
       "type": "figure",
       "src": "science/img/s2-6-2-vessels.svg",
       "alt": "혈관의 단면. 동맥은 벽이 두껍고 탄력이 크다. 모세혈관은 매우 가늘고 벽이 한 겹의 세포로 얇다. 정맥은 벽이 얇고 판막이 있다",
       "caption": "세 가지 혈관의 단면"
      },
      {
       "type": "table",
       "head": [
        "혈관",
        "하는 일",
        "특징"
       ],
       "rows": [
        [
         "동맥",
         "심장에서 나가는 혈액이 흐름",
         "벽이 두껍고 탄력이 커서 높은 혈압을 견딤"
        ],
        [
         "모세혈관",
         "세포와 물질을 주고받음",
         "온몸에 그물처럼 퍼져 있고 벽이 매우 얇음"
        ],
        [
         "정맥",
         "심장으로 들어오는 혈액이 흐름",
         "벽이 동맥보다 얇고 탄력이 작음. 판막이 있음"
        ]
       ]
      },
      {
       "type": "key",
       "star": true,
       "text": "모세혈관은 ==벽이 한 겹의 세포로 되어 있어서== 물질이 쉽게 드나들어요."
      },
      {
       "type": "tip",
       "kind": "암기",
       "title": "나가면 동, 들어오면 정",
       "text": "심장에서 **나가면 동맥**, 심장으로 **들어오면 정맥**이에요."
      },
      {
       "type": "mistake",
       "wrong": "동맥은 심장으로 들어오는 혈액이 흐르는 혈관이다.",
       "right": "동맥은 심장에서 나가는 혈액이 흐르는 혈관이다.",
       "why": "심장으로 들어오는 혈액이 흐르는 혈관은 정맥이에요."
      },
      {
       "type": "exam",
       "text": "혈관의 **특징을 보고 이름**을 찾는 문제가 자주 나와요. 벽이 두꺼우면 동맥, 판막이 있으면 정맥이에요."
      }
     ]
    },
    {
     "id": "s2-6-2-l1-c4",
     "title": "혈압과 혈액의 빠르기",
     "star": 2,
     "blocks": [
      {
       "type": "key",
       "star": true,
       "text": "**혈압**: 혈액이 혈관 벽을 미는 압력이에요. 심장에서 나온 혈액이 흘러갈수록 ==혈압은 점점 낮아져요==."
      },
      {
       "type": "figure",
       "src": "science/img/s2-6-2-press.svg",
       "alt": "혈관에 따른 혈압 그래프. 동맥에서 가장 높고 모세혈관을 지나며 낮아져 정맥에서 가장 낮다",
       "caption": "혈관에 따른 혈압"
      },
      {
       "type": "table",
       "head": [
        "비교하는 것",
        "차례"
       ],
       "rows": [
        [
         "혈압",
         "동맥 > 모세혈관 > 정맥"
        ],
        [
         "혈관 벽의 두께",
         "동맥 > 정맥 > 모세혈관"
        ],
        [
         "혈액이 흐르는 빠르기",
         "동맥 > 정맥 > 모세혈관"
        ]
       ]
      },
      {
       "type": "key",
       "star": true,
       "text": "혈액은 ==모세혈관에서 가장 느리게== 흘러요. 그래서 세포와 물질을 주고받을 시간이 충분해요."
      },
      {
       "type": "tip",
       "kind": "구분",
       "title": "혈압만 차례가 달라요",
       "text": "벽의 두께와 빠르기는 **모세혈관이 꼴찌**, 혈압은 **정맥이 꼴찌**예요."
      },
      {
       "type": "mistake",
       "wrong": "모세혈관은 가늘어서 혈압이 가장 높다.",
       "right": "혈압은 심장에서 바로 나온 동맥에서 가장 높다.",
       "why": "혈압은 심장에서 멀어질수록 낮아져서 정맥에서 가장 낮아요."
      },
      {
       "type": "exam",
       "text": "**혈압 그래프**에서 A, B, C가 어떤 혈관인지 찾는 문제가 나와요."
      }
     ]
    }
   ],
   "questions": [
    {
     "id": "s2-6-2-l1-mc01",
     "type": "mc",
     "instruction": "그림은 마주 본 심장의 단면이에요. 벽이 가장 두꺼운 방의 기호와 이름을 바르게 짝 지은 것을 고르세요.",
     "text": "",
     "figure": {
      "src": "science/img/s2-6-2-q-heart.svg",
      "alt": "마주 본 심장의 단면. A는 왼쪽 위의 방, B는 왼쪽 아래의 방, C는 오른쪽 위의 방, D는 오른쪽 아래의 방이다. ㉠은 A로 들어오는 혈관, ㉡은 B에서 나가는 혈관, ㉢은 D에서 나가는 혈관, ㉣은 C로 들어오는 혈관이다"
     },
     "options": [
      "D – 좌심실",
      "D – 우심실",
      "B – 좌심실",
      "B – 우심방",
      "C – 좌심방"
     ],
     "answer": 0,
     "explanation": "그림의 오른쪽 아래 D가 좌심실이에요. 혈액을 온몸으로 밀어내야 해서 벽이 가장 두꺼워요.",
     "cardRef": "s2-6-2-l1-c1",
     "star": true
    },
    {
     "id": "s2-6-2-l1-mc02",
     "type": "mc",
     "instruction": "그림에서 심장의 방과 혈관이 하는 일을 살펴보세요. <보기>에서 옳은 것만 있는 대로 고른 것을 고르세요.",
     "text": "",
     "figure": {
      "src": "science/img/s2-6-2-q-heart.svg",
      "alt": "마주 본 심장의 단면. A는 왼쪽 위의 방, B는 왼쪽 아래의 방, C는 오른쪽 위의 방, D는 오른쪽 아래의 방이다. ㉠은 A로 들어오는 혈관, ㉡은 B에서 나가는 혈관, ㉢은 D에서 나가는 혈관, ㉣은 C로 들어오는 혈관이다"
     },
     "statements": [
      "ㄱ. A는 온몸을 돌고 온 혈액을 받아들인다.",
      "ㄴ. B는 혈액을 폐로 내보낸다.",
      "ㄷ. ㉣은 대동맥이다."
     ],
     "options": [
      "ㄱ",
      "ㄷ",
      "ㄱ, ㄴ",
      "ㄴ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
     ],
     "answer": 2,
     "fixedOrder": true,
     "explanation": "A는 우심방, B는 우심실이에요. ㄷ: ㉣은 C(좌심방)로 들어오는 폐정맥이에요. 대동맥은 D(좌심실)에서 나가는 ㉢이에요.",
     "cardRef": "s2-6-2-l1-c1",
     "star": true
    },
    {
     "id": "s2-6-2-l1-mc03",
     "type": "mc",
     "instruction": "그림에서 ㉠, ㉡, ㉢, ㉣ 혈관의 이름을 차례대로 나타낸 것을 고르세요.",
     "text": "",
     "figure": {
      "src": "science/img/s2-6-2-q-heart.svg",
      "alt": "마주 본 심장의 단면. A는 왼쪽 위의 방, B는 왼쪽 아래의 방, C는 오른쪽 위의 방, D는 오른쪽 아래의 방이다. ㉠은 A로 들어오는 혈관, ㉡은 B에서 나가는 혈관, ㉢은 D에서 나가는 혈관, ㉣은 C로 들어오는 혈관이다"
     },
     "options": [
      "대정맥, 폐동맥, 대동맥, 폐정맥",
      "대동맥, 폐동맥, 대정맥, 폐정맥",
      "대정맥, 폐정맥, 대동맥, 폐동맥",
      "폐정맥, 대동맥, 폐동맥, 대정맥",
      "폐동맥, 대정맥, 폐정맥, 대동맥"
     ],
     "answer": 0,
     "explanation": "우심방에는 대정맥, 우심실에는 폐동맥, 좌심실에는 대동맥, 좌심방에는 폐정맥이 이어져 있어요.",
     "cardRef": "s2-6-2-l1-c1",
     "star": true
    },
    {
     "id": "s2-6-2-l1-mc04",
     "type": "mc",
     "instruction": "심방과 심실을 비교한 것으로 옳은 것을 고르세요.",
     "text": "",
     "options": [
      "심방에는 정맥, 심실에는 동맥이 이어져 있다.",
      "심방은 혈액을 내보내고 심실은 받아들인다.",
      "심방의 벽이 심실의 벽보다 두껍다.",
      "심방은 심실의 아래쪽에 있다.",
      "심방과 심실 사이에는 판막이 없다."
     ],
     "answer": 0,
     "explanation": "심방은 정맥에서 온 혈액을 받아들이고, 심실은 동맥으로 혈액을 내보내요. 혈액을 밀어내는 심실의 벽이 더 두꺼워요.",
     "cardRef": "s2-6-2-l1-c1",
     "star": true
    },
    {
     "id": "s2-6-2-l1-mc05",
     "type": "mc",
     "instruction": "다음 가운데 판막이 있는 곳이 아닌 것을 고르세요.",
     "text": "",
     "options": [
      "모세혈관 속",
      "우심방과 우심실 사이",
      "좌심방과 좌심실 사이",
      "좌심실과 대동맥 사이",
      "다리의 정맥 속"
     ],
     "answer": 0,
     "explanation": "판막은 심방과 심실 사이, 심실과 동맥 사이, 정맥 속에 있어요. 모세혈관에는 판막이 없어요.",
     "cardRef": "s2-6-2-l1-c2",
     "star": true
    },
    {
     "id": "s2-6-2-l1-mc06",
     "type": "mc",
     "instruction": "그림은 세 가지 혈관의 단면이에요. <보기>에서 옳은 것만 있는 대로 고른 것을 고르세요.",
     "text": "",
     "figure": {
      "src": "science/img/s2-6-2-q-vessels.svg",
      "alt": "혈관 세 가지의 단면. (가)는 벽이 두껍고, (나)는 매우 가늘고 벽이 얇으며, (다)는 벽이 (가)보다 얇고 판막이 있다"
     },
     "statements": [
      "ㄱ. (가)에는 심장에서 나가는 혈액이 흐른다.",
      "ㄴ. (나)에서는 혈액과 조직 세포가 물질을 주고받는다.",
      "ㄷ. 혈압은 (가)가 가장 높고 (다)가 가장 낮다."
     ],
     "options": [
      "ㄱ",
      "ㄴ",
      "ㄱ, ㄷ",
      "ㄴ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
     ],
     "answer": 4,
     "fixedOrder": true,
     "explanation": "(가)는 동맥, (나)는 모세혈관, (다)는 정맥이에요. 세 설명이 모두 맞아요.",
     "cardRef": "s2-6-2-l1-c3",
     "star": true
    },
    {
     "id": "s2-6-2-l1-mc07",
     "type": "mc",
     "instruction": "모세혈관이 물질을 주고받기에 알맞은 까닭으로 옳지 않은 것을 고르세요.",
     "text": "",
     "options": [
      "혈액이 가장 빠르게 흐른다.",
      "벽이 한 겹의 세포로 되어 있다.",
      "온몸에 그물처럼 퍼져 있다.",
      "세포와 가까운 곳까지 뻗어 있다.",
      "세포와 맞닿는 넓이가 넓다."
     ],
     "answer": 0,
     "explanation": "모세혈관에서는 혈액이 가장 느리게 흘러요. 그래서 물질을 주고받을 시간이 충분해요.",
     "cardRef": "s2-6-2-l1-c3",
     "star": true
    },
    {
     "id": "s2-6-2-l1-mc08",
     "type": "mc",
     "instruction": "그림은 혈액이 혈관 A, B, C를 지날 때의 혈압이에요. 옳은 설명을 고르세요.",
     "text": "",
     "figure": {
      "src": "science/img/s2-6-2-q-press.svg",
      "alt": "혈압 그래프. 심장에서 나간 혈액이 A, B, C 혈관을 차례로 지나며 혈압이 점점 낮아진다"
     },
     "options": [
      "C에는 판막이 있다.",
      "A의 벽이 가장 얇다.",
      "B에서 혈액이 가장 빠르게 흐른다.",
      "C는 심장에서 나가는 혈액이 흐른다.",
      "B의 벽이 가장 두껍고 탄력이 크다."
     ],
     "answer": 0,
     "explanation": "A는 동맥, B는 모세혈관, C는 정맥이에요. 정맥은 혈압이 낮아서 혈액이 거꾸로 흐르지 않게 막는 판막이 있어요.",
     "cardRef": "s2-6-2-l1-c4",
     "star": true
    },
    {
     "id": "s2-6-2-l1-mc09",
     "type": "mc",
     "instruction": "좌심실에서 나온 혈액이 우심방으로 돌아올 때까지 지나는 혈관의 차례로 옳은 것을 고르세요.",
     "text": "",
     "options": [
      "동맥 → 모세혈관 → 정맥",
      "정맥 → 모세혈관 → 동맥",
      "동맥 → 정맥 → 모세혈관",
      "모세혈관 → 동맥 → 정맥",
      "정맥 → 동맥 → 모세혈관"
     ],
     "answer": 0,
     "explanation": "심장에서 나가는 혈관은 동맥, 심장으로 들어오는 혈관은 정맥이에요. 그 사이를 모세혈관이 이어 줘요.",
     "cardRef": "s2-6-2-l1-c3",
     "star": true
    },
    {
     "id": "s2-6-2-l1-ox01",
     "type": "ox",
     "instruction": "맞으면 O, 틀리면 X를 고르세요.",
     "text": "마주 본 심장 그림에서 왼쪽 아래에 보이는 방은 우심실이다.",
     "answer": true,
     "explanation": "마주 보고 있어서 왼쪽과 오른쪽이 반대로 보여요. 그림의 왼쪽이 그 사람의 오른쪽이에요.",
     "cardRef": "s2-6-2-l1-c1",
     "star": true
    },
    {
     "id": "s2-6-2-l1-ox02",
     "type": "ox",
     "instruction": "맞으면 O, 틀리면 X를 고르세요.",
     "text": "정맥은 동맥보다 벽이 두껍고 탄력이 크다.",
     "answer": false,
     "explanation": "동맥의 벽이 더 두껍고 탄력이 커요. 심장에서 밀려 나온 혈액의 높은 압력을 견뎌야 하기 때문이에요.",
     "cardRef": "s2-6-2-l1-c3",
     "star": true
    },
    {
     "id": "s2-6-2-l1-ox03",
     "type": "ox",
     "instruction": "맞으면 O, 틀리면 X를 고르세요.",
     "text": "심방이 수축하면 혈액은 심방에서 심실로 이동한다.",
     "answer": true,
     "explanation": "혈액은 심방에서 심실로, 심실에서 동맥으로 흘러요. 판막이 거꾸로 흐르는 것을 막아요.",
     "cardRef": "s2-6-2-l1-c2",
     "star": true
    },
    {
     "id": "s2-6-2-l1-sa01",
     "type": "short",
     "instruction": "빈칸에 알맞은 말을 쓰세요.",
     "text": "심장의 네 방 가운데 혈액을 온몸으로 내보내는 곳은 ___이다.",
     "answers": [
      "좌심실"
     ],
     "explanation": "좌심실은 대동맥으로 혈액을 내보내요. 벽이 가장 두꺼운 방이에요.",
     "cardRef": "s2-6-2-l1-c1",
     "star": true
    },
    {
     "id": "s2-6-2-l1-sa02",
     "type": "short",
     "instruction": "빈칸에 알맞은 말을 쓰세요.",
     "text": "심장과 정맥에서 혈액이 거꾸로 흐르는 것을 막아 주는 구조는 ___이다.",
     "answers": [
      "판막"
     ],
     "explanation": "판막은 한쪽으로만 열려서 혈액이 한 방향으로 흐르게 해요.",
     "cardRef": "s2-6-2-l1-c2",
     "star": true
    },
    {
     "id": "s2-6-2-l1-sa03",
     "type": "short",
     "instruction": "빈칸에 알맞은 말을 쓰세요.",
     "text": "동맥과 정맥을 이어 주며 온몸에 그물처럼 퍼져 있는 가는 혈관은 ___이다.",
     "answers": [
      "모세혈관",
      "모세 혈관",
      "실핏줄"
     ],
     "explanation": "모세혈관은 벽이 매우 얇아서 조직 세포와 물질을 주고받아요.",
     "cardRef": "s2-6-2-l1-c3",
     "star": true
    }
   ]
  },
  "s2-6-2-l2": {
   "id": "s2-6-2-l2",
   "subject": "science",
   "grade": "중2",
   "book": "과학2",
   "unit": {
    "id": "s2-6",
    "order": 6,
    "title": "동물과 에너지"
   },
   "chapter": {
    "id": "s2-6-2",
    "order": 2,
    "title": "에너지원의 운반"
   },
   "order": 2,
   "title": "혈액과 혈액 순환",
   "goals": [
    "혈액을 이루는 성분과 하는 일을 말할 수 있다.",
    "온몸 순환과 폐순환의 경로를 설명할 수 있다.",
    "동맥혈과 정맥혈이 흐르는 곳을 구분할 수 있다."
   ],
   "testPlan": {
    "mc": 3,
    "ox": 1,
    "short": 1
   },
   "review": {
    "status": "reviewed",
    "note": "Claude 작성, Gemini·GPT 검토 (2026-12-28). 부모님이 정한 곳을 고침."
   },
   "cards": [
    {
     "id": "s2-6-2-l2-c1",
     "title": "혈액을 이루는 것",
     "star": 2,
     "blocks": [
      {
       "type": "key",
       "star": true,
       "text": "혈액은 액체 성분인 ==혈장==과 세포 성분인 ==혈구==로 이루어져 있어요."
      },
      {
       "type": "figure",
       "src": "science/img/s2-6-2-blood.svg",
       "alt": "시험관에 담아 가라앉힌 혈액. 위층은 액체 성분인 노란색 혈장, 아래층은 세포 성분인 붉은색 혈구이다. 혈구에는 산소를 운반하는 적혈구, 세균을 잡아먹는 백혈구, 피를 굳게 하는 혈소판이 있다",
       "caption": "혈액을 이루는 혈장과 혈구"
      },
      {
       "type": "key",
       "star": true,
       "text": "**혈장**은 대부분 물이에요. ==영양소, 이산화 탄소, 노폐물== 등을 녹여 운반해요."
      },
      {
       "type": "tip",
       "kind": "이해",
       "title": "가만히 두면 나뉘어요",
       "text": "혈액이 굳지 않게 하여 시험관에 두면 무거운 **혈구**가 가라앉고, 위에 노르스름한 **혈장**이 남아요."
      },
      {
       "type": "mistake",
       "wrong": "혈액은 모두 붉은색 액체로 되어 있다.",
       "right": "혈액에는 액체인 혈장과 세포인 혈구가 있다.",
       "why": "혈액이 붉게 보이는 것은 적혈구가 많이 들어 있기 때문이에요."
      },
      {
       "type": "exam",
       "text": "**혈장이 운반하는 것**을 고르는 문제가 나와요. 산소는 주로 적혈구가 운반해요."
      }
     ]
    },
    {
     "id": "s2-6-2-l2-c2",
     "title": "적혈구, 백혈구, 혈소판",
     "star": 3,
     "blocks": [
      {
       "type": "table",
       "head": [
        "혈구",
        "모양과 핵",
        "하는 일"
       ],
       "rows": [
        [
         "적혈구",
         "가운데가 오목한 원반 모양, 핵 없음",
         "산소 운반"
        ],
        [
         "백혈구",
         "모양이 일정하지 않음, 핵 있음",
         "몸에 들어온 세균을 잡아먹음"
        ],
        [
         "혈소판",
         "모양이 일정하지 않음, 핵 없음",
         "상처가 났을 때 피를 굳게 함"
        ]
       ]
      },
      {
       "type": "key",
       "star": true,
       "text": "적혈구에는 붉은 색소인 ==헤모글로빈==이 있어요. 헤모글로빈은 산소가 많은 곳에서 산소와 붙고, 적은 곳에서 산소와 떨어져요."
      },
      {
       "type": "key",
       "star": true,
       "text": "==수가 가장 많은 것은 적혈구==, 크기가 가장 큰 것은 백혈구예요."
      },
      {
       "type": "tip",
       "kind": "암기",
       "title": "적산, 백세, 소딱",
       "text": "**적**혈구는 **산**소, **백**혈구는 **세**균, 혈**소**판은 **딱**지예요."
      },
      {
       "type": "mistake",
       "wrong": "세균을 잡아먹는 혈구는 적혈구이다.",
       "right": "세균을 잡아먹는 혈구는 백혈구이다.",
       "why": "적혈구는 산소를 나르고, 백혈구는 몸을 지켜요."
      },
      {
       "type": "exam",
       "text": "현미경 그림에서 **핵이 있는 것은 백혈구**, **수가 가장 많은 것은 적혈구**로 찾아요."
      },
      {
       "type": "more",
       "title": "더 알아보기",
       "text": "몸에 세균이 들어와 염증이 생기면 백혈구 수가 늘어나요. 그래서 병원에서 혈액 검사로 염증이 있는지 알아볼 수 있어요."
      }
     ]
    },
    {
     "id": "s2-6-2-l2-c3",
     "title": "온몸 순환",
     "star": 3,
     "blocks": [
      {
       "type": "key",
       "star": true,
       "text": "**온몸 순환**: 좌심실에서 나온 혈액이 온몸을 돌고 우심방으로 들어와요."
      },
      {
       "type": "formula",
       "text": "좌심실 → 대동맥 → 온몸의 모세혈관 → 대정맥 → 우심방",
       "unit": ""
      },
      {
       "type": "figure",
       "src": "science/img/s2-6-2-exchange.svg",
       "alt": "온몸의 모세혈관과 조직 세포. 혈액에서 조직 세포로 산소와 영양소가 가고, 조직 세포에서 혈액으로 이산화 탄소와 노폐물이 간다",
       "caption": "모세혈관과 조직 세포의 물질 교환"
      },
      {
       "type": "key",
       "star": true,
       "text": "온몸의 모세혈관에서 조직 세포에 ==산소와 영양소를 주고, 이산화 탄소와 노폐물을 받아요==."
      },
      {
       "type": "tip",
       "kind": "이해",
       "title": "택배 기사와 닮았어요",
       "text": "혈액은 집집마다 물건(산소·영양소)을 **내려 주고**, 버릴 것(이산화 탄소·노폐물)을 **받아 와요**."
      },
      {
       "type": "mistake",
       "wrong": "온몸 순환은 우심실에서 시작한다.",
       "right": "온몸 순환은 좌심실에서 시작한다.",
       "why": "벽이 가장 두꺼운 좌심실이 온몸으로 혈액을 밀어내요."
      },
      {
       "type": "exam",
       "text": "**시작하는 방과 끝나는 방**, 지나는 **혈관 이름**을 차례대로 묻는 문제가 단골이에요."
      }
     ]
    },
    {
     "id": "s2-6-2-l2-c4",
     "title": "폐순환과 동맥혈·정맥혈",
     "star": 3,
     "blocks": [
      {
       "type": "key",
       "star": true,
       "text": "**폐순환**: 우심실에서 나온 혈액이 폐를 지나며 ==이산화 탄소를 내보내고 산소를 받아== 좌심방으로 들어와요."
      },
      {
       "type": "formula",
       "text": "우심실 → 폐동맥 → 폐의 모세혈관 → 폐정맥 → 좌심방",
       "unit": ""
      },
      {
       "type": "figure",
       "src": "science/img/s2-6-2-loop.svg",
       "alt": "혈액의 순환. 우심실에서 나온 혈액은 폐동맥, 폐, 폐정맥을 지나 좌심방으로 들어온다. 좌심실에서 나온 혈액은 대동맥, 온몸, 대정맥을 지나 우심방으로 들어온다. 폐정맥과 대동맥은 붉은색, 폐동맥과 대정맥은 파란색이다",
       "caption": "온몸 순환과 폐순환"
      },
      {
       "type": "table",
       "head": [
        "혈액",
        "뜻",
        "흐르는 곳"
       ],
       "rows": [
        [
         "동맥혈",
         "산소가 많은 혈액",
         "폐정맥, 좌심방, 좌심실, 대동맥"
        ],
        [
         "정맥혈",
         "산소가 적은 혈액",
         "대정맥, 우심방, 우심실, 폐동맥"
        ]
       ]
      },
      {
       "type": "key",
       "star": true,
       "text": "폐에서 나온 혈액은 산소가 많아요. 그래서 ==폐정맥에는 동맥혈, 폐동맥에는 정맥혈==이 흘러요."
      },
      {
       "type": "tip",
       "kind": "구분",
       "title": "'폐'가 붙으면 반대",
       "text": "대동맥은 동맥혈, 대정맥은 정맥혈이에요. **폐**동맥과 **폐**정맥만 이름과 반대예요."
      },
      {
       "type": "mistake",
       "wrong": "동맥에는 언제나 동맥혈이 흐른다.",
       "right": "폐동맥에는 정맥혈이 흐른다.",
       "why": "동맥은 심장에서 나가는 혈관이라는 뜻이에요. 산소의 양과는 관계없어요."
      },
      {
       "type": "exam",
       "text": "그림에서 **산소가 많은 혈액이 흐르는 혈관**을 모두 고르는 문제가 가장 자주 나와요."
      }
     ]
    }
   ],
   "questions": [
    {
     "id": "s2-6-2-l2-mc01",
     "type": "mc",
     "instruction": "혈장에 대한 설명으로 옳은 것을 고르세요.",
     "text": "",
     "options": [
      "대부분 물이고 영양소와 노폐물을 운반한다.",
      "가운데가 오목한 원반 모양이다.",
      "핵이 있고 세균을 잡아먹는다.",
      "붉은 색소인 헤모글로빈이 들어 있다.",
      "상처가 나면 피를 굳게 하는 세포이다."
     ],
     "answer": 0,
     "explanation": "혈장은 혈액의 액체 성분이에요. 영양소, 이산화 탄소, 노폐물 등을 녹여 운반해요. 나머지는 혈구에 대한 설명이에요.",
     "cardRef": "s2-6-2-l2-c1",
     "star": true
    },
    {
     "id": "s2-6-2-l2-mc02",
     "type": "mc",
     "instruction": "그림은 현미경으로 본 혈액이에요. <보기>에서 옳은 것만 있는 대로 고른 것을 고르세요.",
     "text": "",
     "figure": {
      "src": "science/img/s2-6-2-q-cells.svg",
      "alt": "현미경으로 본 혈액. A는 가운데가 오목한 붉은 원반 모양이고 수가 가장 많다. B는 가장 크고 보라색 핵이 있다. C는 작은 조각 모양이다"
     },
     "statements": [
      "ㄱ. A에는 헤모글로빈이 들어 있다.",
      "ㄴ. B에는 핵이 있다.",
      "ㄷ. C는 산소를 운반한다."
     ],
     "options": [
      "ㄱ",
      "ㄷ",
      "ㄱ, ㄴ",
      "ㄴ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
     ],
     "answer": 2,
     "fixedOrder": true,
     "explanation": "A는 적혈구, B는 백혈구, C는 혈소판이에요. ㄷ: 산소를 운반하는 것은 적혈구이고, 혈소판은 피를 굳게 해요.",
     "cardRef": "s2-6-2-l2-c2",
     "star": true
    },
    {
     "id": "s2-6-2-l2-mc03",
     "type": "mc",
     "instruction": "상처가 났을 때 피가 잘 멎지 않는 사람이 있어요. 이 사람에게 모자랄 가능성이 가장 큰 것을 고르세요.",
     "text": "",
     "options": [
      "혈소판",
      "적혈구",
      "백혈구",
      "헤모글로빈",
      "포도당"
     ],
     "answer": 0,
     "explanation": "혈소판은 상처가 난 곳에서 피를 굳게 해요. 혈소판이 모자라면 피가 잘 멎지 않아요.",
     "cardRef": "s2-6-2-l2-c2",
     "star": true
    },
    {
     "id": "s2-6-2-l2-mc04",
     "type": "mc",
     "instruction": "높은 산에 오래 사는 사람은 평지에 사는 사람보다 적혈구 수가 많아요. 이것이 유리한 까닭을 고르세요.",
     "text": "",
     "options": [
      "한 번에 들이마시는 산소의 양이 적어도 산소를 충분히 운반할 수 있다.",
      "세균을 더 많이 잡아먹을 수 있다.",
      "상처가 났을 때 피가 빨리 굳는다.",
      "소화 효소를 더 많이 만들 수 있다.",
      "혈액 속 물의 양을 늘릴 수 있다."
     ],
     "answer": 0,
     "explanation": "높은 산은 공기가 희박해서 한 번에 들이마시는 산소의 양이 적어요. 산소를 나르는 적혈구가 많으면 온몸에 산소를 충분히 보낼 수 있어요.",
     "cardRef": "s2-6-2-l2-c2",
     "star": false
    },
    {
     "id": "s2-6-2-l2-mc05",
     "type": "mc",
     "instruction": "온몸 순환의 경로로 옳은 것을 고르세요.",
     "text": "",
     "options": [
      "좌심실 → 대동맥 → 온몸 → 대정맥 → 우심방",
      "우심실 → 대동맥 → 온몸 → 대정맥 → 좌심방",
      "좌심방 → 대정맥 → 온몸 → 대동맥 → 우심실",
      "우심실 → 폐동맥 → 폐 → 폐정맥 → 좌심방",
      "좌심실 → 폐동맥 → 온몸 → 폐정맥 → 우심방"
     ],
     "answer": 0,
     "explanation": "온몸 순환은 좌심실에서 시작해 우심방에서 끝나요. 우심실에서 시작해 폐를 지나 좌심방으로 오는 것은 폐순환이에요.",
     "cardRef": "s2-6-2-l2-c3",
     "star": true
    },
    {
     "id": "s2-6-2-l2-mc06",
     "type": "mc",
     "instruction": "그림의 혈관 A~D 가운데 산소가 많은 혈액이 흐르는 혈관을 모두 고른 것을 고르세요.",
     "text": "",
     "figure": {
      "src": "science/img/s2-6-2-q-loop.svg",
      "alt": "혈액의 순환. ㉡에서 나온 혈액은 A 혈관, 폐, B 혈관을 지나 ㉢으로 들어간다. ㉣에서 나온 혈액은 C 혈관, 온몸, D 혈관을 지나 ㉠으로 들어간다"
     },
     "options": [
      "B, C",
      "A, C",
      "A, D",
      "B, D",
      "A, B"
     ],
     "answer": 0,
     "explanation": "폐를 지나온 혈액이 흐르는 B(폐정맥)와 C(대동맥)에 산소가 많아요. A(폐동맥)와 D(대정맥)에는 온몸에 산소를 주고 온 혈액이 흘러요.",
     "cardRef": "s2-6-2-l2-c4",
     "star": true
    },
    {
     "id": "s2-6-2-l2-mc07",
     "type": "mc",
     "instruction": "그림에서 혈액이 A~D 혈관을 지나는 길을 따라가 보세요. <보기>에서 옳은 것만 있는 대로 고른 것을 고르세요.",
     "text": "",
     "figure": {
      "src": "science/img/s2-6-2-q-loop.svg",
      "alt": "혈액의 순환. ㉡에서 나온 혈액은 A 혈관, 폐, B 혈관을 지나 ㉢으로 들어간다. ㉣에서 나온 혈액은 C 혈관, 온몸, D 혈관을 지나 ㉠으로 들어간다"
     },
     "statements": [
      "ㄱ. A는 폐정맥이다.",
      "ㄴ. ㉣에서 나온 혈액은 온몸으로 간다.",
      "ㄷ. D를 지난 혈액은 ㉠으로 들어간다."
     ],
     "options": [
      "ㄱ",
      "ㄷ",
      "ㄱ, ㄴ",
      "ㄴ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
     ],
     "answer": 3,
     "fixedOrder": true,
     "explanation": "㉣(좌심실)에서 나온 혈액이 온몸을 돌고 D(대정맥)를 지나 ㉠(우심방)으로 들어와요. ㄱ: A는 심장에서 폐로 나가는 폐동맥이에요.",
     "cardRef": "s2-6-2-l2-c4",
     "star": true
    },
    {
     "id": "s2-6-2-l2-mc08",
     "type": "mc",
     "instruction": "혈액이 온몸의 모세혈관을 지나는 동안 일어나는 변화로 옳은 것을 고르세요.",
     "text": "",
     "options": [
      "산소는 줄고 이산화 탄소는 늘어난다.",
      "산소는 늘고 이산화 탄소는 줄어든다.",
      "산소와 이산화 탄소가 모두 늘어난다.",
      "영양소는 늘고 노폐물은 줄어든다.",
      "정맥혈이 동맥혈로 바뀐다."
     ],
     "answer": 0,
     "explanation": "혈액은 조직 세포에 산소와 영양소를 주고 이산화 탄소와 노폐물을 받아요. 그래서 동맥혈이 정맥혈로 바뀌어요.",
     "cardRef": "s2-6-2-l2-c3",
     "star": true
    },
    {
     "id": "s2-6-2-l2-mc09",
     "type": "mc",
     "instruction": "폐순환에 대한 설명으로 옳은 것을 고르세요.",
     "text": "",
     "options": [
      "우심실에서 나온 혈액이 폐를 지나 좌심방으로 온다.",
      "좌심실에서 나온 혈액이 폐를 지나 우심방으로 온다.",
      "폐를 지나면서 혈액의 산소가 줄어든다.",
      "폐동맥에는 산소가 많은 혈액이 흐른다.",
      "조직 세포에 영양소를 주는 것이 목적이다."
     ],
     "answer": 0,
     "explanation": "폐순환은 혈액이 폐에서 이산화 탄소를 내보내고 산소를 받아 오는 길이에요. 폐를 지난 혈액은 산소가 많아져요.",
     "cardRef": "s2-6-2-l2-c4",
     "star": true
    },
    {
     "id": "s2-6-2-l2-ox01",
     "type": "ox",
     "instruction": "맞으면 O, 틀리면 X를 고르세요.",
     "text": "폐정맥에는 산소가 많은 동맥혈이 흐른다.",
     "answer": true,
     "explanation": "폐에서 산소를 받은 혈액이 폐정맥을 지나 좌심방으로 와요. 이름은 정맥이지만 동맥혈이 흘러요.",
     "cardRef": "s2-6-2-l2-c4",
     "star": true
    },
    {
     "id": "s2-6-2-l2-ox02",
     "type": "ox",
     "instruction": "맞으면 O, 틀리면 X를 고르세요.",
     "text": "혈구 가운데 수가 가장 많은 것은 백혈구이다.",
     "answer": false,
     "explanation": "수가 가장 많은 것은 적혈구예요. 백혈구는 수가 적지만 크기가 가장 커요.",
     "cardRef": "s2-6-2-l2-c2",
     "star": true
    },
    {
     "id": "s2-6-2-l2-ox03",
     "type": "ox",
     "instruction": "맞으면 O, 틀리면 X를 고르세요.",
     "text": "혈액을 이루는 혈구는 혈장에 섞여 온몸을 돈다.",
     "answer": true,
     "explanation": "혈장은 액체라서 혈구가 그 속에 섞여 함께 흘러요.",
     "cardRef": "s2-6-2-l2-c1",
     "star": true
    },
    {
     "id": "s2-6-2-l2-sa01",
     "type": "short",
     "instruction": "빈칸에 알맞은 말을 쓰세요.",
     "text": "적혈구에 들어 있으며 산소와 붙었다 떨어지는 붉은 색소는 ___이다.",
     "answers": [
      "헤모글로빈"
     ],
     "explanation": "헤모글로빈 때문에 적혈구와 혈액이 붉게 보여요.",
     "cardRef": "s2-6-2-l2-c2",
     "star": true
    },
    {
     "id": "s2-6-2-l2-sa02",
     "type": "short",
     "instruction": "빈칸에 알맞은 말을 쓰세요.",
     "text": "우심실에서 나온 혈액은 ___을/를 지나 폐로 간다.",
     "answers": [
      "폐동맥",
      "허파동맥"
     ],
     "explanation": "심장에서 나가는 혈관이니 동맥이에요. 폐로 가서 폐동맥이라고 해요.",
     "cardRef": "s2-6-2-l2-c4",
     "star": true
    },
    {
     "id": "s2-6-2-l2-sa03",
     "type": "short",
     "instruction": "빈칸에 알맞은 말을 쓰세요.",
     "text": "온몸을 돌고 온 혈액은 대정맥을 지나 심장의 네 방 가운데 ___(으)로 들어온다.",
     "answers": [
      "우심방"
     ],
     "explanation": "온몸 순환은 좌심실에서 시작해 우심방에서 끝나요.",
     "cardRef": "s2-6-2-l2-c3",
     "star": true
    }
   ]
  },
  "s2-6-3-l1": {
   "id": "s2-6-3-l1",
   "subject": "science",
   "grade": "중2",
   "book": "과학2",
   "unit": {
    "id": "s2-6",
    "order": 6,
    "title": "동물과 에너지"
   },
   "chapter": {
    "id": "s2-6-3",
    "order": 3,
    "title": "세포호흡과 에너지"
   },
   "order": 1,
   "title": "호흡 기관과 호흡 운동",
   "goals": [
    "호흡계의 구조와 하는 일을 설명할 수 있다.",
    "폐와 온몸에서 일어나는 기체 교환을 설명할 수 있다.",
    "들숨과 날숨이 일어나는 원리를 모형으로 설명할 수 있다."
   ],
   "testPlan": {
    "mc": 3,
    "ox": 1,
    "short": 1
   },
   "review": {
    "status": "reviewed",
    "note": "Claude 작성, Gemini·GPT 검토 (2026-12-28). 부모님이 정한 곳을 고침."
   },
   "cards": [
    {
     "id": "s2-6-3-l1-c1",
     "title": "공기가 지나는 길",
     "star": 3,
     "blocks": [
      {
       "type": "formula",
       "text": "코 → 기관 → 기관지 → 폐 (폐포)",
       "unit": ""
      },
      {
       "type": "figure",
       "src": "science/img/s2-6-3-lung.svg",
       "alt": "사람의 호흡계. 코에서 기관, 기관지를 지나 폐로 이어지고, 폐 속에는 모세혈관으로 둘러싸인 작은 공기주머니인 폐포가 모여 있다",
       "caption": "사람의 호흡계"
      },
      {
       "type": "table",
       "head": [
        "곳",
        "하는 일"
       ],
       "rows": [
        [
         "코",
         "차고 마른 공기를 따뜻하고 축축하게 하고 먼지를 거름"
        ],
        [
         "기관, 기관지",
         "안쪽 벽의 섬모가 먼지와 세균을 걸러 냄"
        ],
        [
         "폐",
         "갈비뼈와 가로막으로 둘러싸인 가슴속에 있음"
        ]
       ]
      },
      {
       "type": "key",
       "star": true,
       "text": "**폐포**: 폐를 이루는 작은 공기주머니예요. 벽이 ==한 겹의 얇은 세포==로 되어 있고 겉을 모세혈관이 둘러싸요."
      },
      {
       "type": "key",
       "star": true,
       "text": "폐포가 매우 많아서 공기와 닿는 ==표면적이 넓어요==. 그래서 기체를 빠르게 주고받아요."
      },
      {
       "type": "tip",
       "kind": "이해",
       "title": "융털과 닮았어요",
       "text": "소장의 **융털**은 영양소와 닿는 넓이를, 폐의 **폐포**는 공기와 닿는 넓이를 넓혀요."
      },
      {
       "type": "mistake",
       "wrong": "폐는 커다란 빈 주머니 하나로 되어 있다.",
       "right": "폐는 수많은 폐포로 이루어져 있다.",
       "why": "폐포로 나뉘어 있어서 표면적이 아주 넓어요."
      },
      {
       "type": "exam",
       "text": "**폐포가 많아서 유리한 점**을 표면적과 함께 쓰는 문제가 자주 나와요."
      }
     ]
    },
    {
     "id": "s2-6-3-l1-c2",
     "title": "산소와 이산화 탄소의 교환",
     "star": 3,
     "blocks": [
      {
       "type": "key",
       "star": true,
       "text": "기체는 ==농도가 높은 쪽에서 낮은 쪽==으로 저절로 퍼져 나가요. 이것을 **확산**이라고 해요."
      },
      {
       "type": "figure",
       "src": "science/img/s2-6-3-gas.svg",
       "alt": "기체 교환. 폐에서는 산소가 폐포에서 모세혈관으로, 이산화 탄소가 모세혈관에서 폐포로 이동한다. 온몸에서는 산소가 모세혈관에서 조직 세포로, 이산화 탄소가 조직 세포에서 모세혈관으로 이동한다",
       "caption": "폐와 온몸에서의 기체 교환"
      },
      {
       "type": "table",
       "head": [
        "곳",
        "산소",
        "이산화 탄소"
       ],
       "rows": [
        [
         "폐",
         "폐포 → 모세혈관",
         "모세혈관 → 폐포"
        ],
        [
         "온몸",
         "모세혈관 → 조직 세포",
         "조직 세포 → 모세혈관"
        ]
       ]
      },
      {
       "type": "key",
       "star": true,
       "text": "그래서 날숨에는 들숨보다 ==산소가 적고 이산화 탄소가 많아요==."
      },
      {
       "type": "tip",
       "kind": "구분",
       "title": "산소는 세포 쪽으로",
       "text": "**산소**는 늘 폐포에서 혈액, 혈액에서 세포 쪽으로 가요. **이산화 탄소**는 그 반대예요."
      },
      {
       "type": "mistake",
       "wrong": "날숨에는 산소가 들어 있지 않다.",
       "right": "날숨에도 산소가 들어 있다.",
       "why": "들숨에는 산소가 약 21 %, 날숨에는 약 16 % 들어 있어요. 산소가 줄었을 뿐이에요."
      },
      {
       "type": "exam",
       "text": "그림의 **화살표를 보고 기체 이름**을 찾는 문제가 단골이에요."
      }
     ]
    },
    {
     "id": "s2-6-3-l1-c3",
     "title": "숨을 쉬는 원리",
     "star": 3,
     "blocks": [
      {
       "type": "key",
       "star": true,
       "text": "폐에는 ==스스로 커지거나 작아지게 하는 근육이 없어요==. 갈비뼈와 **가로막(횡격막)**이 움직여 숨을 쉬어요."
      },
      {
       "type": "figure",
       "src": "science/img/s2-6-3-breath.svg",
       "alt": "들숨과 날숨. 들숨 때는 갈비뼈가 올라가고 가로막이 내려가 가슴이 넓어진다. 날숨 때는 갈비뼈가 내려가고 가로막이 올라가 가슴이 좁아진다",
       "caption": "들숨과 날숨"
      },
      {
       "type": "table",
       "head": [
        "비교",
        "들숨",
        "날숨"
       ],
       "rows": [
        [
         "갈비뼈",
         "올라감",
         "내려감"
        ],
        [
         "가로막",
         "내려감",
         "올라감"
        ],
        [
         "가슴속 부피",
         "커짐",
         "작아짐"
        ],
        [
         "가슴속 압력",
         "낮아짐",
         "높아짐"
        ],
        [
         "공기의 이동",
         "밖 → 폐",
         "폐 → 밖"
        ]
       ]
      },
      {
       "type": "key",
       "star": true,
       "text": "==부피가 커지면 압력이 낮아져서== 공기가 밖에서 안으로 들어와요."
      },
      {
       "type": "tip",
       "kind": "암기",
       "title": "들숨은 갈비 업, 가로 다운",
       "text": "**들숨**에는 **갈비뼈가 위로**, **가로막이 아래로** 가서 가슴이 넓어져요. 날숨은 모두 반대예요."
      },
      {
       "type": "mistake",
       "wrong": "공기가 들어와서 가슴속이 커진다.",
       "right": "가슴속이 커져서 공기가 들어온다.",
       "why": "갈비뼈와 가로막이 먼저 움직여 가슴속을 넓혀요. 그다음에 공기가 들어와요."
      },
      {
       "type": "exam",
       "text": "**갈비뼈, 가로막, 부피, 압력**의 변화를 들숨과 날숨으로 나누는 문제가 거의 꼭 나와요."
      }
     ]
    },
    {
     "id": "s2-6-3-l1-c4",
     "title": "호흡 운동 모형",
     "star": 2,
     "blocks": [
      {
       "type": "key",
       "star": true,
       "text": "병과 고무풍선으로 숨을 쉬는 원리를 나타낼 수 있어요."
      },
      {
       "type": "figure",
       "src": "science/img/s2-6-3-model.svg",
       "alt": "호흡 운동 모형. 병 속에 유리관으로 이어진 고무풍선 두 개가 있고 병 아래를 고무막으로 막았다. 고무막을 아래로 당기면 고무풍선이 부풀어 오른다",
       "caption": "호흡 운동 모형"
      },
      {
       "type": "table",
       "head": [
        "모형",
        "우리 몸"
       ],
       "rows": [
        [
         "유리관",
         "기관과 기관지"
        ],
        [
         "고무풍선",
         "폐"
        ],
        [
         "고무막",
         "가로막"
        ],
        [
         "병 속 공간",
         "가슴속 공간"
        ]
       ]
      },
      {
       "type": "key",
       "star": true,
       "text": "고무막을 아래로 당기면 ==병 속의 압력이 낮아져 고무풍선이 부풀어요==. 이것은 **들숨**에 해당해요."
      },
      {
       "type": "tip",
       "kind": "이해",
       "title": "바람을 불지 않아도 부풀어요",
       "text": "풍선을 불지 않아도 병 속이 **넓어지면** 바깥 공기가 저절로 밀려 들어가요."
      },
      {
       "type": "mistake",
       "wrong": "이 모형으로 갈비뼈의 움직임도 볼 수 있다.",
       "right": "병은 단단해서 갈비뼈의 움직임은 나타내지 못한다.",
       "why": "이 모형에서 움직이는 것은 가로막에 해당하는 고무막뿐이에요."
      },
      {
       "type": "exam",
       "text": "**고무막을 당길 때**가 들숨인지 날숨인지, 풍선이 **우리 몸의 어디**인지 물어요."
      }
     ]
    }
   ],
   "questions": [
    {
     "id": "s2-6-3-l1-mc01",
     "type": "mc",
     "instruction": "그림의 호흡계에서 산소와 이산화 탄소를 주고받는 곳의 기호와 이름을 바르게 짝 지은 것을 고르세요.",
     "text": "",
     "figure": {
      "src": "science/img/s2-6-3-q-lung.svg",
      "alt": "호흡계의 그림. A는 공기가 처음 들어오는 곳, B는 목에서 내려오는 굵은 관, C는 B가 둘로 갈라진 관, D는 가슴 양쪽에 있는 기관, E는 D 속에 포도송이처럼 모인 작은 공기주머니이다"
     },
     "options": [
      "E – 폐포",
      "A – 코",
      "B – 기관",
      "C – 폐포",
      "E – 기관지"
     ],
     "answer": 0,
     "explanation": "기체 교환은 폐포(E)와 폐포를 둘러싼 모세혈관 사이에서 일어나요. A는 코, B는 기관, C는 기관지, D는 폐예요.",
     "cardRef": "s2-6-3-l1-c1",
     "star": true
    },
    {
     "id": "s2-6-3-l1-mc02",
     "type": "mc",
     "instruction": "그림의 호흡 기관들이 들이마신 공기에 하는 일을 설명했어요. <보기>에서 옳은 것만 있는 대로 고른 것을 고르세요.",
     "text": "",
     "figure": {
      "src": "science/img/s2-6-3-q-lung.svg",
      "alt": "호흡계의 그림. A는 공기가 처음 들어오는 곳, B는 목에서 내려오는 굵은 관, C는 B가 둘로 갈라진 관, D는 가슴 양쪽에 있는 기관, E는 D 속에 포도송이처럼 모인 작은 공기주머니이다"
     },
     "statements": [
      "ㄱ. A를 지나는 공기는 따뜻하고 축축해진다.",
      "ㄴ. B의 안쪽 벽에 있는 섬모는 먼지를 걸러 낸다.",
      "ㄷ. C의 벽은 한 겹의 얇은 세포로 되어 있어 기체 교환이 활발하다."
     ],
     "options": [
      "ㄱ",
      "ㄷ",
      "ㄱ, ㄴ",
      "ㄴ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
     ],
     "answer": 2,
     "fixedOrder": true,
     "explanation": "A(코)와 B(기관)는 공기를 깨끗하게 해서 폐로 보내요. ㄷ: C(기관지)의 벽이 아니라 E(폐포)의 벽이 한 겹의 얇은 세포로 되어 있어요.",
     "cardRef": "s2-6-3-l1-c1",
     "star": true
    },
    {
     "id": "s2-6-3-l1-mc03",
     "type": "mc",
     "instruction": "폐가 수많은 폐포로 이루어져 있어서 유리한 점을 고르세요.",
     "text": "",
     "options": [
      "공기와 닿는 표면적이 넓어 기체를 잘 주고받는다.",
      "폐가 스스로 커지고 작아질 수 있다.",
      "공기 속의 먼지를 모두 걸러 낼 수 있다.",
      "공기가 거꾸로 흐르는 것을 막을 수 있다.",
      "산소를 오랫동안 저장해 둘 수 있다."
     ],
     "answer": 0,
     "explanation": "폐포로 나뉘어 있으면 표면적이 매우 넓어져요. 그래서 산소와 이산화 탄소를 빠르게 주고받을 수 있어요.",
     "cardRef": "s2-6-3-l1-c1",
     "star": true
    },
    {
     "id": "s2-6-3-l1-mc04",
     "type": "mc",
     "instruction": "그림은 폐와 온몸에서 일어나는 기체 교환이에요. 기체 A와 B의 이름을 바르게 짝 지은 것을 고르세요.",
     "text": "",
     "figure": {
      "src": "science/img/s2-6-3-q-gas.svg",
      "alt": "폐포와 조직 세포에서의 기체 이동. (가)에서 기체 A는 폐포에서 모세혈관으로, 기체 B는 모세혈관에서 폐포로 간다. (나)에서 기체 A는 모세혈관에서 조직 세포로, 기체 B는 조직 세포에서 모세혈관으로 간다"
     },
     "options": [
      "A – 산소, B – 이산화 탄소",
      "A – 이산화 탄소, B – 산소",
      "A – 산소, B – 질소",
      "A – 질소, B – 이산화 탄소",
      "A – 수증기, B – 산소"
     ],
     "answer": 0,
     "explanation": "폐포에서 혈액으로, 혈액에서 조직 세포로 가는 A가 산소예요. 거꾸로 가는 B는 세포에서 생긴 이산화 탄소예요.",
     "cardRef": "s2-6-3-l1-c2",
     "star": true
    },
    {
     "id": "s2-6-3-l1-mc05",
     "type": "mc",
     "instruction": "온몸의 모세혈관에서 조직 세포로 산소가 이동하는 까닭을 고르세요.",
     "text": "",
     "options": [
      "산소의 농도가 조직 세포보다 모세혈관에서 높기 때문",
      "산소의 농도가 모세혈관보다 조직 세포에서 높기 때문",
      "조직 세포에 산소를 빨아들이는 근육이 있기 때문",
      "백혈구가 산소를 밀어내기 때문",
      "이산화 탄소가 산소로 바뀌기 때문"
     ],
     "answer": 0,
     "explanation": "기체는 농도가 높은 쪽에서 낮은 쪽으로 확산해요. 조직 세포는 산소를 계속 쓰기 때문에 산소의 농도가 낮아요.",
     "cardRef": "s2-6-3-l1-c2",
     "star": true
    },
    {
     "id": "s2-6-3-l1-mc06",
     "type": "mc",
     "instruction": "그림은 숨을 쉴 때의 모습이에요. (가)에서 일어나는 변화로 옳은 것을 고르세요.",
     "text": "",
     "figure": {
      "src": "science/img/s2-6-3-q-breath.svg",
      "alt": "숨을 쉴 때의 가슴. (가)는 갈비뼈가 내려가고 가로막이 올라간 모습, (나)는 갈비뼈가 올라가고 가로막이 내려간 모습이다"
     },
     "options": [
      "가슴속 부피가 작아지고 압력이 높아진다.",
      "가슴속 부피가 커지고 압력이 낮아진다.",
      "가슴속 부피가 작아지고 압력이 낮아진다.",
      "공기가 밖에서 폐로 들어온다.",
      "폐가 부풀어 커진다."
     ],
     "answer": 0,
     "explanation": "(가)는 갈비뼈가 내려가고 가로막이 올라간 날숨이에요. 가슴속이 좁아져 압력이 높아지고 공기가 밖으로 나가요.",
     "cardRef": "s2-6-3-l1-c3",
     "star": true
    },
    {
     "id": "s2-6-3-l1-mc07",
     "type": "mc",
     "instruction": "숨을 들이마실 때 일어나는 일의 차례로 옳은 것을 고르세요.",
     "text": "",
     "options": [
      "가로막이 내려감 → 가슴속 부피가 커짐 → 압력이 낮아짐 → 공기가 들어옴",
      "공기가 들어옴 → 압력이 낮아짐 → 가슴속 부피가 커짐 → 가로막이 내려감",
      "가로막이 올라감 → 가슴속 부피가 커짐 → 압력이 높아짐 → 공기가 들어옴",
      "압력이 높아짐 → 가로막이 내려감 → 공기가 들어옴 → 가슴속 부피가 작아짐",
      "가로막이 올라감 → 가슴속 부피가 작아짐 → 압력이 낮아짐 → 공기가 들어옴"
     ],
     "answer": 0,
     "explanation": "가로막과 갈비뼈가 먼저 움직여 가슴속을 넓혀요. 그러면 압력이 낮아져 바깥 공기가 들어와요.",
     "cardRef": "s2-6-3-l1-c3",
     "star": true
    },
    {
     "id": "s2-6-3-l1-mc08",
     "type": "mc",
     "instruction": "그림의 호흡 운동 모형에서 A와 B는 우리 몸의 어느 부분에 해당하는지 차례대로 나타낸 것을 고르세요.",
     "text": "",
     "figure": {
      "src": "science/img/s2-6-3-q-model.svg",
      "alt": "호흡 운동 모형. (가)는 병 아래의 고무막이 평평하고 고무풍선이 작다. (나)는 고무막을 아래로 당겼고 고무풍선이 부풀었다. A는 고무풍선, B는 고무막이다"
     },
     "options": [
      "폐, 가로막",
      "폐, 갈비뼈",
      "기관, 가로막",
      "기관지, 폐",
      "가로막, 폐"
     ],
     "answer": 0,
     "explanation": "고무풍선(A)은 폐, 고무막(B)은 가로막에 해당해요. 유리관은 기관과 기관지예요.",
     "cardRef": "s2-6-3-l1-c4",
     "star": true
    },
    {
     "id": "s2-6-3-l1-mc09",
     "type": "mc",
     "instruction": "그림의 (가)에서 고무막을 당겨 (나)처럼 만들었어요. <보기>에서 옳은 것만 있는 대로 고른 것을 고르세요.",
     "text": "",
     "figure": {
      "src": "science/img/s2-6-3-q-model.svg",
      "alt": "호흡 운동 모형. (가)는 병 아래의 고무막이 평평하고 고무풍선이 작다. (나)는 고무막을 아래로 당겼고 고무풍선이 부풀었다. A는 고무풍선, B는 고무막이다"
     },
     "statements": [
      "ㄱ. (나)는 숨을 내쉴 때에 해당한다.",
      "ㄴ. 병 속의 압력은 (가)보다 (나)에서 낮다.",
      "ㄷ. 바깥 공기가 유리관을 지나 A로 들어갔다."
     ],
     "options": [
      "ㄱ",
      "ㄷ",
      "ㄱ, ㄴ",
      "ㄴ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
     ],
     "answer": 3,
     "fixedOrder": true,
     "explanation": "고무막을 당기면 병 속의 부피가 커지고 압력이 낮아져 바깥 공기가 고무풍선으로 들어가요. ㄱ: 이것은 들숨에 해당해요.",
     "cardRef": "s2-6-3-l1-c4",
     "star": true
    },
    {
     "id": "s2-6-3-l1-ox01",
     "type": "ox",
     "instruction": "맞으면 O, 틀리면 X를 고르세요.",
     "text": "날숨에는 들숨보다 이산화 탄소가 많이 들어 있다.",
     "answer": true,
     "explanation": "몸속에서 생긴 이산화 탄소가 폐포로 나와 날숨에 섞여 나가기 때문이에요.",
     "cardRef": "s2-6-3-l1-c2",
     "star": true
    },
    {
     "id": "s2-6-3-l1-ox02",
     "type": "ox",
     "instruction": "맞으면 O, 틀리면 X를 고르세요.",
     "text": "숨을 내쉴 때 가로막은 아래로 내려간다.",
     "answer": false,
     "explanation": "숨을 내쉴 때 가로막은 위로 올라가고 갈비뼈는 내려가요. 그래서 가슴속 부피가 작아져요.",
     "cardRef": "s2-6-3-l1-c3",
     "star": true
    },
    {
     "id": "s2-6-3-l1-ox03",
     "type": "ox",
     "instruction": "맞으면 O, 틀리면 X를 고르세요.",
     "text": "폐는 근육으로 되어 있어서 스스로 부풀었다 줄어들 수 있다.",
     "answer": false,
     "explanation": "폐에는 스스로 커지거나 작아지게 하는 근육이 없어요. 갈비뼈와 가로막의 움직임에 따라 커지고 작아져요.",
     "cardRef": "s2-6-3-l1-c3",
     "star": true
    },
    {
     "id": "s2-6-3-l1-sa01",
     "type": "short",
     "instruction": "빈칸에 알맞은 말을 쓰세요.",
     "text": "폐를 이루는 작은 공기주머니로, 모세혈관에 둘러싸여 있는 것은 ___이다.",
     "answers": [
      "폐포",
      "허파꽈리"
     ],
     "explanation": "폐포와 모세혈관 사이에서 산소와 이산화 탄소를 주고받아요.",
     "cardRef": "s2-6-3-l1-c1",
     "star": true
    },
    {
     "id": "s2-6-3-l1-sa02",
     "type": "short",
     "instruction": "빈칸에 알맞은 말을 쓰세요.",
     "text": "폐의 아래쪽에서 가슴과 배를 나누며, 숨을 쉴 때 위아래로 움직이는 막은 ___이다.",
     "answers": [
      "가로막",
      "횡격막"
     ],
     "explanation": "가로막이 내려가면 들숨, 올라가면 날숨이에요.",
     "cardRef": "s2-6-3-l1-c3",
     "star": true
    },
    {
     "id": "s2-6-3-l1-sa03",
     "type": "short",
     "instruction": "빈칸에 알맞은 말을 쓰세요.",
     "text": "기체의 농도가 높은 쪽에서 낮은 쪽으로 저절로 퍼져 나가는 현상을 ___(이)라고 한다.",
     "answers": [
      "확산"
     ],
     "explanation": "폐와 온몸의 기체 교환은 모두 확산으로 일어나요. 에너지가 따로 필요하지 않아요.",
     "cardRef": "s2-6-3-l1-c2",
     "star": true
    }
   ]
  },
  "s2-6-3-l2": {
   "id": "s2-6-3-l2",
   "subject": "science",
   "grade": "중2",
   "book": "과학2",
   "unit": {
    "id": "s2-6",
    "order": 6,
    "title": "동물과 에너지"
   },
   "chapter": {
    "id": "s2-6-3",
    "order": 3,
    "title": "세포호흡과 에너지"
   },
   "order": 2,
   "title": "배설",
   "goals": [
    "노폐물이 생기고 몸 밖으로 나가는 과정을 설명할 수 있다.",
    "배설계의 구조와 하는 일을 말할 수 있다.",
    "오줌이 만들어지는 과정을 설명할 수 있다."
   ],
   "testPlan": {
    "mc": 3,
    "ox": 1,
    "short": 1
   },
   "review": {
    "status": "reviewed",
    "note": "Claude 작성, Gemini·GPT 검토 (2026-12-28). 부모님이 정한 곳을 고침."
   },
   "cards": [
    {
     "id": "s2-6-3-l2-c1",
     "title": "노폐물이 생기고 나가는 길",
     "star": 3,
     "blocks": [
      {
       "type": "key",
       "star": true,
       "text": "**배설**: 세포에서 영양소를 분해할 때 생긴 ==노폐물을 몸 밖으로 내보내는 것==이에요."
      },
      {
       "type": "figure",
       "src": "science/img/s2-6-3-waste.svg",
       "alt": "노폐물이 나가는 과정. 탄수화물, 지방, 단백질이 분해되면 이산화 탄소와 물이 생기고, 단백질이 분해되면 암모니아도 생긴다. 이산화 탄소는 날숨으로, 물은 날숨과 오줌으로 나간다. 암모니아는 간에서 요소로 바뀌어 오줌으로 나간다",
       "caption": "노폐물이 생기고 나가는 과정"
      },
      {
       "type": "table",
       "head": [
        "노폐물",
        "어떤 영양소에서",
        "나가는 길"
       ],
       "rows": [
        [
         "이산화 탄소",
         "탄수화물, 지방, 단백질",
         "폐 → 날숨"
        ],
        [
         "물",
         "탄수화물, 지방, 단백질",
         "폐 → 날숨, 콩팥 → 오줌"
        ],
        [
         "암모니아",
         "단백질",
         "간에서 요소로 → 콩팥 → 오줌"
        ]
       ]
      },
      {
       "type": "key",
       "star": true,
       "text": "암모니아는 독성이 강해요. ==간에서 독성이 약한 요소로 바뀐 뒤== 콩팥으로 가요."
      },
      {
       "type": "tip",
       "kind": "이해",
       "title": "단백질만 암모니아",
       "text": "단백질에는 **질소**가 들어 있어요. 그래서 단백질이 분해될 때만 질소가 든 **암모니아**가 생겨요."
      },
      {
       "type": "mistake",
       "wrong": "대변을 내보내는 것은 배설이다.",
       "right": "대변을 내보내는 것은 배출이다.",
       "why": "대변은 소화되지 않고 남은 찌꺼기예요. 세포에서 생긴 노폐물이 아니에요."
      },
      {
       "type": "exam",
       "text": "**암모니아 → 간 → 요소 → 콩팥** 차례와 **단백질**을 묶어서 물어요."
      }
     ]
    },
    {
     "id": "s2-6-3-l2-c2",
     "title": "배설계의 구조",
     "star": 2,
     "blocks": [
      {
       "type": "formula",
       "text": "콩팥 → 오줌관 → 방광 → 요도 → 몸 밖",
       "unit": ""
      },
      {
       "type": "figure",
       "src": "science/img/s2-6-3-kidney.svg",
       "alt": "사람의 배설계. 콩팥 두 개에서 오줌관이 나와 방광으로 이어지고 방광 아래에 요도가 있다. 콩팥의 단면은 바깥쪽부터 겉질, 속질, 콩팥 깔때기이다",
       "caption": "배설계와 콩팥의 단면"
      },
      {
       "type": "table",
       "head": [
        "기관",
        "하는 일"
       ],
       "rows": [
        [
         "콩팥",
         "혈액 속의 노폐물을 걸러 오줌을 만듦"
        ],
        [
         "오줌관",
         "오줌이 콩팥에서 방광으로 가는 길"
        ],
        [
         "방광",
         "오줌을 모아 둠"
        ],
        [
         "요도",
         "오줌이 몸 밖으로 나가는 길"
        ]
       ]
      },
      {
       "type": "key",
       "star": true,
       "text": "콩팥에는 오줌을 만드는 단위인 **네프론**이 아주 많아요. ==네프론은 사구체, 보먼주머니, 세뇨관==으로 이루어져요."
      },
      {
       "type": "tip",
       "kind": "구분",
       "title": "만드는 곳과 모으는 곳",
       "text": "오줌을 **만드는** 곳은 콩팥, **모아 두는** 곳은 방광이에요."
      },
      {
       "type": "mistake",
       "wrong": "오줌은 방광에서 만들어진다.",
       "right": "오줌은 콩팥에서 만들어진다.",
       "why": "방광은 만들어진 오줌을 모아 두었다가 내보내는 곳이에요."
      },
      {
       "type": "exam",
       "text": "그림에서 **콩팥, 오줌관, 방광, 요도**의 이름과 하는 일을 짝 지어요."
      }
     ]
    },
    {
     "id": "s2-6-3-l2-c3",
     "title": "오줌이 만들어지는 과정",
     "star": 3,
     "blocks": [
      {
       "type": "figure",
       "src": "science/img/s2-6-3-nephron.svg",
       "alt": "오줌이 만들어지는 과정. 사구체에서 보먼주머니로 여과가 일어나고, 세뇨관에서 모세혈관으로 재흡수가, 모세혈관에서 세뇨관으로 분비가 일어난다. 세뇨관의 액체는 콩팥 깔때기로 간다",
       "caption": "여과, 재흡수, 분비"
      },
      {
       "type": "table",
       "head": [
        "과정",
        "이동하는 방향",
        "이동하는 물질"
       ],
       "rows": [
        [
         "여과",
         "사구체 → 보먼주머니",
         "물, 포도당, 아미노산, 무기염류, 요소"
        ],
        [
         "재흡수",
         "세뇨관 → 모세혈관",
         "포도당과 아미노산은 모두, 물과 무기염류는 대부분"
        ],
        [
         "분비",
         "모세혈관 → 세뇨관",
         "여과되지 않고 남은 노폐물"
        ]
       ]
      },
      {
       "type": "key",
       "star": true,
       "text": "혈구와 단백질은 ==크기가 커서 여과되지 않아요==."
      },
      {
       "type": "key",
       "star": true,
       "text": "건강한 사람은 ==포도당과 아미노산을 모두 재흡수==해요. 그래서 오줌에 들어 있지 않아요."
      },
      {
       "type": "tip",
       "kind": "이해",
       "title": "서랍 정리처럼",
       "text": "작은 것을 일단 모두 꺼낸 뒤(**여과**) 필요한 것은 도로 넣고(**재흡수**), 남은 쓰레기는 더 꺼내 버려요(**분비**)."
      },
      {
       "type": "mistake",
       "wrong": "재흡수는 모세혈관에서 세뇨관으로 물질이 가는 것이다.",
       "right": "재흡수는 세뇨관에서 모세혈관으로 가는 것이다.",
       "why": "'다시 혈액 속으로 흡수한다'고 생각하면 방향이 헷갈리지 않아요."
      },
      {
       "type": "exam",
       "text": "그림의 화살표를 보고 **과정의 이름**과 **이동하는 물질**을 고르는 문제가 단골이에요."
      }
     ]
    },
    {
     "id": "s2-6-3-l2-c4",
     "title": "성분 표 읽기",
     "star": 2,
     "blocks": [
      {
       "type": "key",
       "star": true,
       "text": "혈장, 여과액, 오줌의 성분을 비교하면 물질이 어떻게 이동했는지 알 수 있어요."
      },
      {
       "type": "table",
       "head": [
        "성분",
        "혈장 → 여과액 → 오줌",
        "까닭"
       ],
       "rows": [
        [
         "단백질",
         "있음 → 없음 → 없음",
         "커서 여과되지 않음"
        ],
        [
         "포도당",
         "있음 → 있음 → 없음",
         "여과된 뒤 모두 재흡수됨"
        ],
        [
         "요소",
         "적음 → 적음 → 많음",
         "물이 재흡수되어 진해짐"
        ]
       ]
      },
      {
       "type": "key",
       "star": true,
       "text": "요소의 농도가 오줌에서 크게 높아지는 까닭은 ==물이 대부분 재흡수되기 때문==이에요."
      },
      {
       "type": "tip",
       "kind": "구분",
       "title": "0이 처음 나온 칸을 보세요",
       "text": "**여과액부터 0**이면 단백질, **오줌에서만 0**이면 포도당이에요. 오줌에서 **크게 늘면** 요소예요."
      },
      {
       "type": "mistake",
       "wrong": "콩팥에서 요소를 만들어서 오줌에 요소가 많다.",
       "right": "물이 재흡수되어 요소의 농도가 높아진 것이다.",
       "why": "요소는 간에서 만들어져요. 콩팥은 걸러 내기만 해요."
      },
      {
       "type": "exam",
       "text": "성분 표에서 **A, B, C가 무엇인지** 찾는 문제가 어려운 문제로 자주 나와요."
      },
      {
       "type": "more",
       "title": "더 알아보기",
       "text": "건강 검진에서 오줌을 검사하기도 해요. 오줌에 포도당이나 단백질이 섞여 나오면 몸에 이상이 있는지 더 알아봐요."
      }
     ]
    }
   ],
   "questions": [
    {
     "id": "s2-6-3-l2-mc01",
     "type": "mc",
     "instruction": "다음 가운데 배설에 해당하지 않는 것을 고르세요.",
     "text": "",
     "options": [
      "소화되지 않은 찌꺼기를 대변으로 내보낸다.",
      "이산화 탄소를 날숨으로 내보낸다.",
      "요소를 오줌으로 내보낸다.",
      "물을 오줌으로 내보낸다.",
      "세포에서 생긴 물을 날숨으로 내보낸다."
     ],
     "answer": 0,
     "explanation": "배설은 세포에서 영양소를 분해할 때 생긴 노폐물을 내보내는 거예요. 대변은 소화되지 않은 찌꺼기라서 배출이라고 해요.",
     "cardRef": "s2-6-3-l2-c1",
     "star": true
    },
    {
     "id": "s2-6-3-l2-mc02",
     "type": "mc",
     "instruction": "그림은 노폐물이 생기고 나가는 과정이에요. ㉠, ㉡, ㉢에 들어갈 말을 차례대로 나타낸 것을 고르세요.",
     "text": "",
     "figure": {
      "src": "science/img/s2-6-3-q-waste.svg",
      "alt": "노폐물의 생성과 배설 과정. 탄수화물, 지방, 단백질에서 이산화 탄소와 물이 생기고, 단백질에서는 ㉠도 생긴다. ㉠은 기관 ㉢에서 ㉡으로 바뀌어 콩팥에서 오줌으로 나간다"
     },
     "options": [
      "암모니아, 요소, 간",
      "요소, 암모니아, 간",
      "암모니아, 요소, 콩팥",
      "요소, 암모니아, 콩팥",
      "암모니아, 포도당, 이자"
     ],
     "answer": 0,
     "explanation": "단백질이 분해되면 암모니아가 생겨요. 암모니아는 간에서 독성이 약한 요소로 바뀌어 콩팥에서 걸러져요.",
     "cardRef": "s2-6-3-l2-c1",
     "star": true
    },
    {
     "id": "s2-6-3-l2-mc03",
     "type": "mc",
     "instruction": "노폐물과 몸 밖으로 나가는 길을 바르게 짝 지은 것을 고르세요.",
     "text": "",
     "options": [
      "이산화 탄소 – 폐에서 날숨으로",
      "요소 – 폐에서 날숨으로",
      "이산화 탄소 – 콩팥에서 오줌으로",
      "요소 – 대장에서 대변으로",
      "물 – 대장에서만 나감"
     ],
     "answer": 0,
     "explanation": "이산화 탄소는 폐에서 날숨으로 나가요. 요소는 콩팥에서 오줌으로, 물은 날숨과 오줌 등으로 나가요.",
     "cardRef": "s2-6-3-l2-c1",
     "star": true
    },
    {
     "id": "s2-6-3-l2-mc04",
     "type": "mc",
     "instruction": "그림에서 오줌을 만드는 곳과 모아 두는 곳의 기호를 차례대로 나타낸 것을 고르세요.",
     "text": "",
     "figure": {
      "src": "science/img/s2-6-3-q-kidney.svg",
      "alt": "배설계의 그림. A는 강낭콩 모양의 기관 두 개, B는 A에서 내려오는 가는 관, C는 B가 이어진 주머니, D는 C에서 몸 밖으로 이어진 관이다. A의 단면은 바깥쪽부터 ㉠, ㉡, ㉢이다"
     },
     "options": [
      "A, C",
      "A, B",
      "C, A",
      "B, C",
      "C, D"
     ],
     "answer": 0,
     "explanation": "오줌을 만드는 곳은 콩팥(A), 모아 두는 곳은 방광(C)이에요. B는 오줌관, D는 요도예요.",
     "cardRef": "s2-6-3-l2-c2",
     "star": true
    },
    {
     "id": "s2-6-3-l2-mc05",
     "type": "mc",
     "instruction": "그림은 콩팥에서 오줌이 만들어지는 과정이에요. (가), (나), (다)의 이름을 차례대로 나타낸 것을 고르세요.",
     "text": "",
     "figure": {
      "src": "science/img/s2-6-3-q-nephron.svg",
      "alt": "오줌이 만들어지는 과정. (가)는 혈관 뭉치 A에서 A를 둘러싼 주머니로, (나)는 B 관에서 모세혈관으로, (다)는 모세혈관에서 B 관으로 물질이 이동하는 것이다"
     },
     "options": [
      "여과, 재흡수, 분비",
      "여과, 분비, 재흡수",
      "재흡수, 여과, 분비",
      "분비, 재흡수, 여과",
      "재흡수, 분비, 여과"
     ],
     "answer": 0,
     "explanation": "사구체에서 걸러지는 것이 여과, 세뇨관에서 모세혈관으로 되돌아가는 것이 재흡수, 모세혈관에서 세뇨관으로 나오는 것이 분비예요.",
     "cardRef": "s2-6-3-l2-c3",
     "star": true
    },
    {
     "id": "s2-6-3-l2-mc06",
     "type": "mc",
     "instruction": "그림의 (가)~(다)에 대한 설명이에요. <보기>에서 옳은 것만 있는 대로 고른 것을 고르세요. (건강한 사람이에요.)",
     "text": "",
     "figure": {
      "src": "science/img/s2-6-3-q-nephron.svg",
      "alt": "오줌이 만들어지는 과정. (가)는 혈관 뭉치 A에서 A를 둘러싼 주머니로, (나)는 B 관에서 모세혈관으로, (다)는 모세혈관에서 B 관으로 물질이 이동하는 것이다"
     },
     "statements": [
      "ㄱ. (가)에서 혈구와 단백질이 함께 걸러진다.",
      "ㄴ. (나)에서 포도당이 모두 이동한다.",
      "ㄷ. (나)에서 요소가 모두 이동하여 오줌에는 요소가 없다."
     ],
     "options": [
      "ㄱ",
      "ㄴ",
      "ㄱ, ㄷ",
      "ㄴ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
     ],
     "answer": 1,
     "fixedOrder": true,
     "explanation": "(나)는 재흡수예요. 포도당은 모두 재흡수돼요. ㄱ: 혈구와 단백질은 커서 여과되지 않아요. ㄷ: 요소는 일부만 재흡수되어서 오줌에 남아 있어요.",
     "cardRef": "s2-6-3-l2-c3",
     "star": true
    },
    {
     "id": "s2-6-3-l2-mc07",
     "type": "mc",
     "instruction": "표는 건강한 사람의 혈장, 여과액, 오줌의 성분이에요. A, B, C를 차례대로 나타낸 것을 고르세요.",
     "text": "",
     "figure": {
      "src": "science/img/s2-6-3-q-urine.svg",
      "alt": "성분 비교표(%). A는 혈장 8.0, 여과액 0, 오줌 0이다. B는 혈장 0.1, 여과액 0.1, 오줌 0이다. C는 혈장 0.03, 여과액 0.03, 오줌 2.0이다"
     },
     "options": [
      "단백질, 포도당, 요소",
      "포도당, 단백질, 요소",
      "단백질, 요소, 포도당",
      "요소, 포도당, 단백질",
      "포도당, 요소, 단백질"
     ],
     "answer": 0,
     "explanation": "A는 여과되지 않은 단백질, B는 여과된 뒤 모두 재흡수된 포도당, C는 오줌에서 진해진 요소예요.",
     "cardRef": "s2-6-3-l2-c4",
     "star": true
    },
    {
     "id": "s2-6-3-l2-mc08",
     "type": "mc",
     "instruction": "건강한 사람의 여과액에는 들어 있지만 오줌에는 들어 있지 않은 물질끼리 묶은 것을 고르세요.",
     "text": "",
     "options": [
      "포도당, 아미노산",
      "물, 요소",
      "혈구, 단백질",
      "물, 무기염류",
      "요소, 무기염류"
     ],
     "answer": 0,
     "explanation": "포도당과 아미노산은 여과된 뒤 모두 재흡수돼요. 혈구와 단백질은 처음부터 여과되지 않아서 여과액에도 없어요.",
     "cardRef": "s2-6-3-l2-c3",
     "star": true
    },
    {
     "id": "s2-6-3-l2-mc09",
     "type": "mc",
     "instruction": "여과액보다 오줌에서 요소의 농도가 훨씬 높은 까닭으로 가장 알맞은 것을 고르세요.",
     "text": "",
     "options": [
      "물이 대부분 재흡수되기 때문",
      "콩팥에서 요소를 만들기 때문",
      "요소가 모두 재흡수되기 때문",
      "방광에서 물을 더 넣기 때문",
      "단백질이 여과되기 때문"
     ],
     "answer": 0,
     "explanation": "세뇨관을 지나는 동안 물이 대부분 혈액으로 되돌아가요. 그래서 남은 액체에서 요소가 진해져요.",
     "cardRef": "s2-6-3-l2-c4",
     "star": false
    },
    {
     "id": "s2-6-3-l2-ox01",
     "type": "ox",
     "instruction": "맞으면 O, 틀리면 X를 고르세요.",
     "text": "암모니아는 콩팥에서 요소로 바뀐다.",
     "answer": false,
     "explanation": "암모니아가 요소로 바뀌는 곳은 간이에요. 콩팥은 요소를 걸러 오줌으로 내보내요.",
     "cardRef": "s2-6-3-l2-c1",
     "star": true
    },
    {
     "id": "s2-6-3-l2-ox02",
     "type": "ox",
     "instruction": "맞으면 O, 틀리면 X를 고르세요.",
     "text": "탄수화물이 분해될 때는 암모니아가 생기지 않는다.",
     "answer": true,
     "explanation": "암모니아는 질소가 든 단백질이 분해될 때 생겨요. 탄수화물과 지방에서는 이산화 탄소와 물만 생겨요.",
     "cardRef": "s2-6-3-l2-c1",
     "star": true
    },
    {
     "id": "s2-6-3-l2-ox03",
     "type": "ox",
     "instruction": "맞으면 O, 틀리면 X를 고르세요.",
     "text": "콩팥에서 만들어진 오줌은 오줌관을 지나 방광으로 간다.",
     "answer": true,
     "explanation": "오줌은 콩팥, 오줌관, 방광, 요도를 차례로 지나 몸 밖으로 나가요.",
     "cardRef": "s2-6-3-l2-c2",
     "star": true
    },
    {
     "id": "s2-6-3-l2-sa01",
     "type": "short",
     "instruction": "빈칸에 알맞은 말을 쓰세요.",
     "text": "콩팥에서 가는 혈관이 실뭉치처럼 뭉쳐 있고, 혈액이 여과되는 곳을 ___(이)라고 한다.",
     "answers": [
      "사구체",
      "토리"
     ],
     "explanation": "사구체에서 보먼주머니로 크기가 작은 물질이 걸러져요.",
     "cardRef": "s2-6-3-l2-c3",
     "star": true
    },
    {
     "id": "s2-6-3-l2-sa02",
     "type": "short",
     "instruction": "빈칸에 알맞은 말을 쓰세요.",
     "text": "사구체, 보먼주머니, 세뇨관으로 이루어져 오줌을 만드는 단위를 ___(이)라고 한다.",
     "answers": [
      "네프론",
      "콩팥 단위",
      "신단위"
     ],
     "explanation": "콩팥 하나에 네프론이 약 100만 개 있어요.",
     "cardRef": "s2-6-3-l2-c2",
     "star": true
    },
    {
     "id": "s2-6-3-l2-sa03",
     "type": "short",
     "instruction": "빈칸에 알맞은 말을 쓰세요.",
     "text": "여과액 속의 포도당이 세뇨관에서 모세혈관으로 이동하는 과정을 ___(이)라고 한다.",
     "answers": [
      "재흡수"
     ],
     "explanation": "몸에 필요한 물질을 다시 혈액으로 거두어들이는 과정이에요.",
     "cardRef": "s2-6-3-l2-c3",
     "star": true
    }
   ]
  },
  "s2-6-3-l3": {
   "id": "s2-6-3-l3",
   "subject": "science",
   "grade": "중2",
   "book": "과학2",
   "unit": {
    "id": "s2-6",
    "order": 6,
    "title": "동물과 에너지"
   },
   "chapter": {
    "id": "s2-6-3",
    "order": 3,
    "title": "세포호흡과 에너지"
   },
   "order": 3,
   "title": "세포호흡과 기관계의 협력",
   "goals": [
    "세포호흡의 뜻과 필요한 물질, 생기는 물질을 말할 수 있다.",
    "세포호흡으로 얻은 에너지가 쓰이는 곳을 말할 수 있다.",
    "세포호흡과 네 기관계의 관계를 설명할 수 있다."
   ],
   "testPlan": {
    "mc": 3,
    "ox": 1,
    "short": 1
   },
   "review": {
    "status": "reviewed",
    "note": "Claude 작성, Gemini·GPT 검토 (2026-12-28). 부모님이 정한 곳을 고침."
   },
   "cards": [
    {
     "id": "s2-6-3-l3-c1",
     "title": "세포호흡",
     "star": 3,
     "blocks": [
      {
       "type": "key",
       "star": true,
       "text": "**세포호흡**: 세포에서 ==영양소를 산소와 반응시켜 분해하고 에너지를 얻는 과정==이에요."
      },
      {
       "type": "formula",
       "text": "포도당 + 산소 → 이산화 탄소 + 물 + 에너지",
       "unit": ""
      },
      {
       "type": "figure",
       "src": "science/img/s2-6-3-cell.svg",
       "alt": "세포 속 마이토콘드리아로 포도당과 산소가 들어가고, 이산화 탄소와 물과 에너지가 나온다",
       "caption": "마이토콘드리아에서 일어나는 세포호흡"
      },
      {
       "type": "key",
       "star": true,
       "text": "세포호흡은 주로 세포 속의 ==마이토콘드리아==에서 일어나요. 온몸의 살아 있는 세포가 모두 세포호흡을 해요."
      },
      {
       "type": "tip",
       "kind": "구분",
       "title": "숨쉬기와 세포호흡",
       "text": "**숨쉬기**는 폐로 공기가 드나드는 것이고, **세포호흡**은 세포가 산소를 이용해 에너지를 얻는 것이에요."
      },
      {
       "type": "mistake",
       "wrong": "세포호흡은 폐를 이루는 세포에서만 일어난다.",
       "right": "세포호흡은 온몸의 세포에서 일어난다.",
       "why": "폐는 세포호흡에 필요한 산소를 받아들이는 곳이에요. 에너지는 모든 세포에 필요해요."
      },
      {
       "type": "exam",
       "text": "세포호흡에 **필요한 물질 2가지**와 **생기는 것 3가지**를 묻는 문제가 기본이에요."
      }
     ]
    },
    {
     "id": "s2-6-3-l3-c2",
     "title": "에너지의 쓰임과 운동",
     "star": 2,
     "blocks": [
      {
       "type": "key",
       "star": true,
       "text": "세포호흡으로 얻은 에너지는 ==체온 유지, 근육 운동, 생장, 두뇌 활동== 등에 쓰여요."
      },
      {
       "type": "table",
       "head": [
        "운동할 때의 변화",
        "까닭"
       ],
       "rows": [
        [
         "호흡이 빨라진다",
         "산소를 더 많이 받아들이려고"
        ],
        [
         "심장 박동이 빨라진다",
         "산소와 영양소를 세포에 더 빨리 보내려고"
        ],
        [
         "몸이 더워지고 땀이 난다",
         "세포호흡으로 열이 많이 나와서"
        ]
       ]
      },
      {
       "type": "key",
       "star": true,
       "text": "운동을 하면 에너지가 많이 필요해서 ==세포호흡이 활발해져요==."
      },
      {
       "type": "tip",
       "kind": "이해",
       "title": "추운 날에도 따뜻한 까닭",
       "text": "세포호흡으로 얻은 에너지의 많은 부분이 **열**이 돼요. 이 열로 체온을 일정하게 지켜요."
      },
      {
       "type": "mistake",
       "wrong": "가만히 누워 있으면 에너지를 쓰지 않는다.",
       "right": "가만히 있어도 체온 유지, 심장 박동 등에 에너지를 쓴다.",
       "why": "살아 있는 동안에는 에너지가 계속 필요해서 세포호흡도 멈추지 않아요."
      },
      {
       "type": "exam",
       "text": "**운동할 때 맥박과 호흡이 빨라지는 까닭**을 세포호흡과 이어서 묻는 문제가 나와요."
      }
     ]
    },
    {
     "id": "s2-6-3-l3-c3",
     "title": "네 기관계의 협력",
     "star": 3,
     "blocks": [
      {
       "type": "key",
       "star": true,
       "text": "세포호흡이 잘 일어나려면 ==소화계, 순환계, 호흡계, 배설계가 함께== 일해야 해요."
      },
      {
       "type": "figure",
       "src": "science/img/s2-6-3-systems.svg",
       "alt": "기관계의 협력. 소화계는 영양소를, 호흡계는 산소를 순환계로 보낸다. 순환계는 영양소와 산소를 조직 세포에 주고 이산화 탄소와 노폐물을 받는다. 이산화 탄소는 호흡계로, 요소 등은 배설계로 간다",
       "caption": "세포호흡을 돕는 기관계의 협력"
      },
      {
       "type": "table",
       "head": [
        "기관계",
        "세포호흡을 돕는 일"
       ],
       "rows": [
        [
         "소화계",
         "영양소를 분해하고 흡수함"
        ],
        [
         "호흡계",
         "산소를 받아들이고 이산화 탄소를 내보냄"
        ],
        [
         "순환계",
         "영양소와 산소를 세포에 주고, 이산화 탄소와 노폐물을 옮김"
        ],
        [
         "배설계",
         "요소 등의 노폐물을 오줌으로 내보냄"
        ]
       ]
      },
      {
       "type": "tip",
       "kind": "이해",
       "title": "순환계는 도로예요",
       "text": "소화계, 호흡계, 배설계는 저마다 다른 일을 해요. **순환계**는 이들과 세포를 잇는 **도로**예요."
      },
      {
       "type": "mistake",
       "wrong": "기관계는 서로 관계없이 따로 일한다.",
       "right": "기관계는 서로 이어져 함께 일한다.",
       "why": "한 기관계에 이상이 생기면 세포가 에너지를 얻는 데 모두 영향을 줘요."
      },
      {
       "type": "exam",
       "text": "그림의 빈칸에 **기관계 이름**을 넣고, 드나드는 **물질**을 고르는 문제가 단골이에요."
      }
     ]
    }
   ],
   "questions": [
    {
     "id": "s2-6-3-l3-mc01",
     "type": "mc",
     "instruction": "동물의 세포호흡에 대한 설명으로 옳은 것을 고르세요.",
     "text": "",
     "options": [
      "영양소를 분해하여 생활에 필요한 에너지를 얻는다.",
      "빛에너지를 써서 포도당을 만든다.",
      "산소를 만들어 폐로 내보낸다.",
      "폐의 세포에서만 일어난다.",
      "숨을 들이마실 때만 일어난다."
     ],
     "answer": 0,
     "explanation": "세포호흡은 온몸의 세포에서 쉬지 않고 일어나요. 산소를 이용해 영양소를 분해하고 에너지를 얻어요.",
     "cardRef": "s2-6-3-l3-c1",
     "star": true
    },
    {
     "id": "s2-6-3-l3-mc02",
     "type": "mc",
     "instruction": "그림은 세포호흡을 나타낸 거예요. A, ㉠, ㉡을 차례대로 나타낸 것을 고르세요.",
     "text": "",
     "figure": {
      "src": "science/img/s2-6-3-q-cell.svg",
      "alt": "세포의 그림. 세포 속 기관 A로 포도당과 기체 ㉠이 들어가고, 기체 ㉡과 물과 에너지가 나온다"
     },
     "options": [
      "마이토콘드리아, 산소, 이산화 탄소",
      "마이토콘드리아, 이산화 탄소, 산소",
      "핵, 산소, 이산화 탄소",
      "엽록체, 이산화 탄소, 산소",
      "세포막, 산소, 질소"
     ],
     "answer": 0,
     "explanation": "세포호흡은 주로 마이토콘드리아에서 일어나요. 산소를 쓰고 이산화 탄소를 내보내요.",
     "cardRef": "s2-6-3-l3-c1",
     "star": true
    },
    {
     "id": "s2-6-3-l3-mc03",
     "type": "mc",
     "instruction": "그림의 ㉠, ㉡이 드나드는 길과 에너지의 쓰임을 생각해 보세요. <보기>에서 옳은 것만 있는 대로 고른 것을 고르세요.",
     "text": "",
     "figure": {
      "src": "science/img/s2-6-3-q-cell.svg",
      "alt": "세포의 그림. 세포 속 기관 A로 포도당과 기체 ㉠이 들어가고, 기체 ㉡과 물과 에너지가 나온다"
     },
     "statements": [
      "ㄱ. ㉠은 호흡계를 통해 몸속으로 들어온다.",
      "ㄴ. ㉡은 주로 콩팥에서 오줌으로 나간다.",
      "ㄷ. 이때 나온 에너지의 일부는 체온을 유지하는 데 쓰인다."
     ],
     "options": [
      "ㄱ",
      "ㄴ",
      "ㄱ, ㄷ",
      "ㄴ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
     ],
     "answer": 2,
     "fixedOrder": true,
     "explanation": "㉠은 산소, ㉡은 이산화 탄소예요. ㄴ: 이산화 탄소는 콩팥이 아니라 폐에서 날숨으로 나가요.",
     "cardRef": "s2-6-3-l3-c1",
     "star": true
    },
    {
     "id": "s2-6-3-l3-mc04",
     "type": "mc",
     "instruction": "다음 가운데 세포호흡으로 얻은 에너지를 쓰지 않는 것을 고르세요.",
     "text": "",
     "options": [
      "폐포에서 모세혈관으로 산소가 확산한다.",
      "다리 근육을 움직여 달린다.",
      "추운 날에도 체온을 일정하게 유지한다.",
      "키가 자란다.",
      "수학 문제를 풀려고 생각한다."
     ],
     "answer": 0,
     "explanation": "확산은 농도 차이 때문에 저절로 일어나서 에너지가 필요 없어요. 나머지는 모두 세포호흡으로 얻은 에너지를 써요.",
     "cardRef": "s2-6-3-l3-c2",
     "star": false
    },
    {
     "id": "s2-6-3-l3-mc05",
     "type": "mc",
     "instruction": "그림은 세포호흡을 돕는 기관계예요. (가), (나), (다), (라)를 차례대로 나타낸 것을 고르세요.",
     "text": "",
     "figure": {
      "src": "science/img/s2-6-3-q-systems.svg",
      "alt": "기관계의 관계. (가)는 영양소를 (라)로 보낸다. (나)는 산소를 (라)로 보내고 이산화 탄소를 받는다. (다)는 (라)에서 요소 등을 받는다. (라)는 조직 세포에 영양소와 산소를 주고 이산화 탄소와 노폐물을 받는다"
     },
     "options": [
      "소화계, 호흡계, 배설계, 순환계",
      "소화계, 배설계, 호흡계, 순환계",
      "호흡계, 소화계, 배설계, 순환계",
      "순환계, 호흡계, 배설계, 소화계",
      "소화계, 호흡계, 순환계, 배설계"
     ],
     "answer": 0,
     "explanation": "영양소를 흡수하는 (가)는 소화계, 산소를 받아들이는 (나)는 호흡계, 요소를 내보내는 (다)는 배설계, 물질을 나르는 (라)는 순환계예요.",
     "cardRef": "s2-6-3-l3-c3",
     "star": true
    },
    {
     "id": "s2-6-3-l3-mc06",
     "type": "mc",
     "instruction": "그림의 (가)~(라)에 속하는 기관과 맡은 일을 알아보세요. <보기>에서 옳은 것만 있는 대로 고른 것을 고르세요.",
     "text": "",
     "figure": {
      "src": "science/img/s2-6-3-q-systems.svg",
      "alt": "기관계의 관계. (가)는 영양소를 (라)로 보낸다. (나)는 산소를 (라)로 보내고 이산화 탄소를 받는다. (다)는 (라)에서 요소 등을 받는다. (라)는 조직 세포에 영양소와 산소를 주고 이산화 탄소와 노폐물을 받는다"
     },
     "statements": [
      "ㄱ. 콩팥은 (가)에 속하는 기관이다.",
      "ㄴ. (나)의 폐포에서 기체 교환이 일어난다.",
      "ㄷ. (라)의 혈액은 조직 세포에 산소와 영양소를 운반한다."
     ],
     "options": [
      "ㄱ",
      "ㄷ",
      "ㄱ, ㄴ",
      "ㄴ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
     ],
     "answer": 3,
     "fixedOrder": true,
     "explanation": "(나)는 호흡계, (라)는 순환계예요. ㄱ: (가)는 소화계예요. 콩팥은 배설계인 (다)에 속해요.",
     "cardRef": "s2-6-3-l3-c3",
     "star": true
    },
    {
     "id": "s2-6-3-l3-mc07",
     "type": "mc",
     "instruction": "표는 쉴 때와 달린 뒤에 1분 동안 잰 맥박 수와 호흡 수예요. 이렇게 달라진 까닭으로 옳은 것을 고르세요.",
     "text": "",
     "figure": {
      "src": "science/img/s2-6-3-q-run.svg",
      "alt": "1분 동안의 맥박 수와 호흡 수 표. 쉴 때는 맥박 72회, 호흡 18회이고 달린 뒤에는 맥박 140회, 호흡 38회이다"
     },
     "options": [
      "근육 세포에 산소와 영양소를 더 빨리 보내려고",
      "세포호흡이 멈추어 산소가 필요 없어져서",
      "이산화 탄소를 몸속에 더 많이 모아 두려고",
      "소화가 더 활발하게 일어나게 하려고",
      "체온을 평소보다 낮추려고"
     ],
     "answer": 0,
     "explanation": "달리면 근육에 에너지가 많이 필요해 세포호흡이 활발해져요. 그래서 산소와 영양소를 더 빨리 보내고 이산화 탄소를 더 빨리 내보내요.",
     "cardRef": "s2-6-3-l3-c2",
     "star": true
    },
    {
     "id": "s2-6-3-l3-mc08",
     "type": "mc",
     "instruction": "기관계와 하는 일을 짝 지은 것 가운데 옳지 않은 것을 고르세요.",
     "text": "",
     "options": [
      "배설계 – 소화되지 않은 찌꺼기를 대변으로 내보낸다.",
      "소화계 – 음식물 속의 영양소를 분해하여 흡수한다.",
      "순환계 – 영양소와 산소를 온몸의 세포로 나른다.",
      "호흡계 – 산소를 받아들이고 이산화 탄소를 내보낸다.",
      "순환계 – 세포에서 생긴 노폐물을 옮긴다."
     ],
     "answer": 0,
     "explanation": "대변을 내보내는 것은 소화계가 하는 일이에요. 배설계는 혈액 속의 노폐물을 걸러 오줌으로 내보내요.",
     "cardRef": "s2-6-3-l3-c3",
     "star": true
    },
    {
     "id": "s2-6-3-l3-mc09",
     "type": "mc",
     "instruction": "점심에 먹은 밥이 근육을 움직이는 에너지가 되기까지의 차례로 옳은 것을 고르세요.",
     "text": "",
     "options": [
      "소화계에서 포도당 흡수 → 순환계가 운반 → 근육 세포의 세포호흡",
      "호흡계에서 포도당 흡수 → 소화계가 운반 → 근육 세포의 세포호흡",
      "소화계에서 포도당 흡수 → 배설계가 운반 → 폐의 세포호흡",
      "순환계에서 녹말 분해 → 호흡계가 운반 → 위의 세포호흡",
      "근육 세포의 세포호흡 → 순환계가 운반 → 소화계에서 포도당 흡수"
     ],
     "answer": 0,
     "explanation": "녹말은 소화계에서 포도당으로 분해되어 흡수돼요. 순환계가 근육 세포로 나르면 세포호흡으로 에너지를 얻어요.",
     "cardRef": "s2-6-3-l3-c3",
     "star": true
    },
    {
     "id": "s2-6-3-l3-ox01",
     "type": "ox",
     "instruction": "맞으면 O, 틀리면 X를 고르세요.",
     "text": "세포호흡은 잠을 자는 동안에도 일어난다.",
     "answer": true,
     "explanation": "잠을 잘 때도 심장이 뛰고 체온을 유지해야 해요. 그래서 세포호흡은 쉬지 않고 일어나요.",
     "cardRef": "s2-6-3-l3-c1",
     "star": true
    },
    {
     "id": "s2-6-3-l3-ox02",
     "type": "ox",
     "instruction": "맞으면 O, 틀리면 X를 고르세요.",
     "text": "운동을 하면 세포호흡이 활발해져서 이산화 탄소가 더 많이 생긴다.",
     "answer": true,
     "explanation": "에너지를 많이 얻으려고 세포호흡이 활발해지면 이산화 탄소도 더 많이 생겨요. 그래서 호흡이 빨라져요.",
     "cardRef": "s2-6-3-l3-c2",
     "star": true
    },
    {
     "id": "s2-6-3-l3-ox03",
     "type": "ox",
     "instruction": "맞으면 O, 틀리면 X를 고르세요.",
     "text": "호흡계에 이상이 생겨도 세포가 에너지를 얻는 데에는 영향이 없다.",
     "answer": false,
     "explanation": "호흡계가 산소를 받아들이지 못하면 세포호흡이 잘 일어나지 못해요. 기관계는 서로 이어져 함께 일해요.",
     "cardRef": "s2-6-3-l3-c3",
     "star": true
    },
    {
     "id": "s2-6-3-l3-sa01",
     "type": "short",
     "instruction": "빈칸에 알맞은 말을 쓰세요.",
     "text": "동물 세포에서 세포호흡이 주로 일어나는 세포 속의 작은 기관은 ___이다.",
     "answers": [
      "마이토콘드리아",
      "미토콘드리아"
     ],
     "explanation": "근육 세포처럼 에너지를 많이 쓰는 세포에는 마이토콘드리아가 많아요.",
     "cardRef": "s2-6-3-l3-c1",
     "star": true
    },
    {
     "id": "s2-6-3-l3-sa02",
     "type": "short",
     "instruction": "빈칸에 알맞은 말을 쓰세요.",
     "text": "소화계가 흡수한 영양소와 호흡계가 받아들인 산소를 온몸의 세포로 나르는 기관계는 ___이다.",
     "answers": [
      "순환계"
     ],
     "explanation": "순환계는 심장, 혈관, 혈액으로 이루어져 다른 기관계와 세포를 이어 줘요.",
     "cardRef": "s2-6-3-l3-c3",
     "star": true
    },
    {
     "id": "s2-6-3-l3-sa03",
     "type": "short",
     "instruction": "빈칸에 알맞은 말을 쓰세요.",
     "text": "세포호흡이 일어나면 포도당과 산소가 반응하여 이산화 탄소와 ___이/가 생기고 에너지가 나온다.",
     "answers": [
      "물"
     ],
     "explanation": "물은 몸에서 다시 쓰이거나 날숨과 오줌 등으로 나가요.",
     "cardRef": "s2-6-3-l3-c1",
     "star": true
    }
   ]
  },
  "s2-7-1-l1": {
   "id": "s2-7-1-l1",
   "subject": "science",
   "grade": "중2",
   "book": "과학2",
   "unit": {
    "id": "s2-7",
    "order": 7,
    "title": "전기와 자기"
   },
   "chapter": {
    "id": "s2-7-1",
    "order": 1,
    "title": "전기의 발생"
   },
   "order": 1,
   "title": "마찰 전기",
   "goals": [
    "물체가 전기를 띠는 까닭을 전자의 이동으로 설명할 수 있다.",
    "마찰 전기가 생기는 과정을 설명할 수 있다.",
    "전하의 종류에 따라 작용하는 전기력을 구분할 수 있다."
   ],
   "testPlan": {
    "mc": 3,
    "ox": 1,
    "short": 1
   },
   "review": {
    "status": "reviewed",
    "note": "Claude 작성, Gemini·GPT 검토 (2026-12-28). 부모님이 정한 곳을 고침."
   },
   "cards": [
    {
     "id": "s2-7-1-l1-c1",
     "title": "물체가 전기를 띠는 까닭",
     "star": 2,
     "blocks": [
      {
       "type": "key",
       "star": true,
       "text": "모든 물체는 원자로 이루어져 있어요. 원자에는 (+)전하를 띠는 **원자핵**과 (−)전하를 띠는 **전자**가 있어요."
      },
      {
       "type": "key",
       "star": true,
       "text": "평소에는 (+)전하와 (−)전하의 양이 같아서 전기를 띠지 않아요(중성)."
      },
      {
       "type": "figure",
       "src": "science/img/s2-7-1-charge.svg",
       "alt": "물체 속의 전하. 중성인 물체는 (+)전하와 (−)전하의 양이 같다. 전자를 잃으면 (+)전하가 더 많아져 (+)전기를 띠고, 전자를 얻으면 (−)전하가 더 많아져 (−)전기를 띤다",
       "caption": "물체가 전기를 띠는 까닭"
      },
      {
       "type": "key",
       "star": true,
       "text": "**대전**: 물체가 전기를 띠게 되는 현상이에요. ==전자를 잃으면 (+)전기, 전자를 얻으면 (−)전기==를 띠어요. 전기를 띤 물체를 **대전체**라고 해요."
      },
      {
       "type": "tip",
       "kind": "이해",
       "title": "(−)를 잃으면 (+)가 남아요",
       "text": "전자는 (−)전하예요. (−)가 **빠져나가면** (+)가 더 많이 남고, (−)가 **들어오면** (−)가 더 많아져요."
      },
      {
       "type": "mistake",
       "wrong": "(+)전기를 띤 물체는 (+)전하를 얻은 것이다.",
       "right": "(+)전기를 띤 물체는 전자를 잃은 것이다.",
       "why": "움직이는 것은 전자예요. 원자핵은 자리를 옮기지 않아요."
      },
      {
       "type": "exam",
       "text": "물체 속 (+)와 (−)의 **개수를 세어** 어떤 전기를 띠는지 고르는 문제가 나와요."
      }
     ]
    },
    {
     "id": "s2-7-1-l1-c2",
     "title": "마찰 전기",
     "star": 3,
     "blocks": [
      {
       "type": "key",
       "star": true,
       "text": "**마찰 전기**: 서로 다른 두 물체를 문지를 때 생기는 전기예요. 흐르지 않고 물체에 머물러 있어서 **정전기**라고도 해요."
      },
      {
       "type": "figure",
       "src": "science/img/s2-7-1-rub.svg",
       "alt": "털가죽과 플라스틱 막대를 문지르면 전자가 털가죽에서 플라스틱 막대로 옮겨 가, 털가죽은 (+)전기를 띠고 플라스틱 막대는 (−)전기를 띤다",
       "caption": "털가죽과 플라스틱 막대의 전자 이동"
      },
      {
       "type": "key",
       "star": true,
       "text": "문지르면 ==전자가 한 물체에서 다른 물체로 옮겨 가요==. 그래서 두 물체는 ==서로 다른 종류의 전기==를 띠어요."
      },
      {
       "type": "table",
       "head": [
        "물체",
        "전자",
        "띠는 전기"
       ],
       "rows": [
        [
         "털가죽",
         "잃음",
         "(+)전기"
        ],
        [
         "플라스틱 막대",
         "얻음",
         "(−)전기"
        ]
       ]
      },
      {
       "type": "tip",
       "kind": "구분",
       "title": "짝에 따라 달라져요",
       "text": "같은 물체라도 **무엇과 문지르느냐**에 따라 전자를 잃기도 하고 얻기도 해요."
      },
      {
       "type": "mistake",
       "wrong": "두 물체를 문지르면 원자핵이 옮겨 간다.",
       "right": "두 물체를 문지르면 전자가 옮겨 간다.",
       "why": "원자핵은 무겁고 원자의 가운데에 있어서 옮겨 가지 않아요."
      },
      {
       "type": "exam",
       "text": "문지르기 **전과 뒤의 그림**을 비교해 전자가 어디서 어디로 갔는지 묻는 문제가 단골이에요."
      }
     ]
    },
    {
     "id": "s2-7-1-l1-c3",
     "title": "전기력",
     "star": 3,
     "blocks": [
      {
       "type": "key",
       "star": true,
       "text": "**전기력**: 전기를 띤 물체 사이에 작용하는 힘이에요."
      },
      {
       "type": "figure",
       "src": "science/img/s2-7-1-force.svg",
       "alt": "실에 매단 공. 같은 종류의 전하를 띤 두 공은 서로 밀어내고, 다른 종류의 전하를 띤 두 공은 서로 끌어당긴다",
       "caption": "전하의 종류와 전기력"
      },
      {
       "type": "table",
       "head": [
        "전하의 종류",
        "힘",
        "이름"
       ],
       "rows": [
        [
         "(+)와 (+), (−)와 (−)",
         "서로 밀어냄",
         "척력"
        ],
        [
         "(+)와 (−)",
         "서로 끌어당김",
         "인력"
        ]
       ]
      },
      {
       "type": "key",
       "star": true,
       "text": "전기력은 ==물체가 띠는 전하의 양이 많을수록, 거리가 가까울수록== 커요."
      },
      {
       "type": "tip",
       "kind": "암기",
       "title": "자석과 같아요",
       "text": "자석의 극처럼 **같으면 밀고, 다르면 당겨요**."
      },
      {
       "type": "mistake",
       "wrong": "(−)전하를 띤 두 물체는 서로 끌어당긴다.",
       "right": "(−)전하를 띤 두 물체는 서로 밀어낸다.",
       "why": "같은 종류의 전하 사이에는 언제나 척력이 작용해요."
      },
      {
       "type": "exam",
       "text": "실에 매단 공이 **벌어졌는지 모였는지** 보고 전하의 종류를 찾는 문제가 자주 나와요."
      }
     ]
    },
    {
     "id": "s2-7-1-l1-c4",
     "title": "생활 속의 정전기",
     "star": 1,
     "blocks": [
      {
       "type": "key",
       "star": true,
       "text": "정전기는 ==공기가 건조한 날== 잘 생겨요. 습도가 높으면 물체의 겉면에 물기가 조금 생겨서, 전하가 쌓이지 않고 쉽게 빠져나가요."
      },
      {
       "type": "table",
       "head": [
        "정전기",
        "예"
       ],
       "rows": [
        [
         "불편한 것",
         "빗에 달라붙는 머리카락, 문손잡이를 잡을 때의 찌릿함"
        ],
        [
         "이용하는 것",
         "복사기, 공기 청정기, 먼지떨이"
        ]
       ]
      },
      {
       "type": "tip",
       "kind": "이해",
       "title": "공기 청정기의 원리",
       "text": "먼지가 전기를 띠게 만든 뒤 **다른 종류의 전하**를 띤 판에 달라붙게 해요."
      },
      {
       "type": "mistake",
       "wrong": "정전기는 비 오는 날에 잘 생긴다.",
       "right": "정전기는 건조한 날에 잘 생긴다.",
       "why": "겨울에 정전기가 자주 생기는 것도 공기가 건조하기 때문이에요."
      },
      {
       "type": "exam",
       "text": "정전기를 **줄이는 방법**과 **이용하는 예**를 고르는 문제가 나와요."
      },
      {
       "type": "more",
       "title": "더 알아보기",
       "text": "번개도 정전기 때문에 생겨요. 구름 속에 모인 전하가 한꺼번에 이동하면서 빛과 소리가 나요."
      }
     ]
    }
   ],
   "questions": [
    {
     "id": "s2-7-1-l1-mc01",
     "type": "mc",
     "instruction": "그림은 물체 (가), (나), (다) 속의 전하예요. 각 물체가 띠는 전기를 차례대로 나타낸 것을 고르세요.",
     "text": "",
     "figure": {
      "src": "science/img/s2-7-1-q-charge.svg",
      "alt": "물체 속의 전하. (가)는 (+) 5개와 (−) 3개, (나)는 (+) 5개와 (−) 5개, (다)는 (+) 5개와 (−) 7개이다"
     },
     "options": [
      "(+)전기, 중성, (−)전기",
      "(−)전기, 중성, (+)전기",
      "중성, (+)전기, (−)전기",
      "(+)전기, (−)전기, 중성",
      "(−)전기, (+)전기, 중성"
     ],
     "answer": 0,
     "explanation": "(가)는 (+)가 더 많고, (나)는 (+)와 (−)의 수가 같고, (다)는 (−)가 더 많아요.",
     "cardRef": "s2-7-1-l1-c1",
     "star": true
    },
    {
     "id": "s2-7-1-l1-mc02",
     "type": "mc",
     "instruction": "그림은 전기를 띠지 않던 두 물체 A와 B를 서로 문지른 결과예요. <보기>에서 옳은 것만 있는 대로 고른 것을 고르세요.",
     "text": "",
     "figure": {
      "src": "science/img/s2-7-1-q-rub.svg",
      "alt": "문지르기 전에는 A가 (+) 5개와 (−) 5개, B가 (+) 4개와 (−) 4개이다. 문지른 뒤에는 A가 (+) 5개와 (−) 3개, B가 (+) 4개와 (−) 6개이다"
     },
     "statements": [
      "ㄱ. 전자가 A에서 B로 옮겨 갔다.",
      "ㄴ. 문지른 뒤 B는 (+)전기를 띤다.",
      "ㄷ. 문지른 뒤 A와 B 사이에는 끌어당기는 힘이 작용한다."
     ],
     "options": [
      "ㄱ",
      "ㄴ",
      "ㄱ, ㄷ",
      "ㄴ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
     ],
     "answer": 2,
     "fixedOrder": true,
     "explanation": "A에서 (−) 2개가 B로 갔어요. A는 (+), B는 (−)전기를 띠니 서로 끌어당겨요. ㄴ: B는 (−)가 더 많아서 (−)전기를 띠어요.",
     "cardRef": "s2-7-1-l1-c2",
     "star": true
    },
    {
     "id": "s2-7-1-l1-mc03",
     "type": "mc",
     "instruction": "전기를 띠지 않던 서로 다른 두 물체를 문질렀어요. 문지르기 전과 뒤에 변하지 않는 것을 고르세요.",
     "text": "",
     "options": [
      "두 물체의 전자를 모두 합한 수",
      "전자를 잃은 물체의 전자 수",
      "전자를 얻은 물체의 전자 수",
      "두 물체가 띠는 전기의 종류",
      "두 물체 사이에 작용하는 전기력의 크기"
     ],
     "answer": 0,
     "explanation": "전자는 없어지거나 새로 생기지 않고 한 물체에서 다른 물체로 옮겨 갈 뿐이에요. 그래서 합한 수는 그대로예요.",
     "cardRef": "s2-7-1-l1-c2",
     "star": false
    },
    {
     "id": "s2-7-1-l1-mc04",
     "type": "mc",
     "instruction": "그림은 여러 물질을 문질렀을 때 전기를 띠기 쉬운 차례예요. 유리 막대를 명주 천으로 문지를 때 두 물체가 띠는 전기를 바르게 나타낸 것을 고르세요.",
     "text": "",
     "figure": {
      "src": "science/img/s2-7-1-q-order.svg",
      "alt": "문질렀을 때 전기를 띠기 쉬운 차례. (+)전기를 띠기 쉬운 쪽부터 털가죽, 유리, 명주, 고무, 플라스틱이다"
     },
     "options": [
      "유리 (+)전기, 명주 (−)전기",
      "유리 (−)전기, 명주 (+)전기",
      "유리와 명주 모두 (+)전기",
      "유리와 명주 모두 (−)전기",
      "유리와 명주 모두 전기를 띠지 않음"
     ],
     "answer": 0,
     "explanation": "유리가 명주보다 (+)전기를 띠기 쉬운 쪽에 있어요. 전자가 유리에서 명주로 옮겨 가요.",
     "cardRef": "s2-7-1-l1-c2",
     "star": true
    },
    {
     "id": "s2-7-1-l1-mc05",
     "type": "mc",
     "instruction": "그림의 차례를 보고, 명주가 (+)전기를 띠게 하려면 무엇과 문질러야 하는지 고르세요.",
     "text": "",
     "figure": {
      "src": "science/img/s2-7-1-q-order.svg",
      "alt": "문질렀을 때 전기를 띠기 쉬운 차례. (+)전기를 띠기 쉬운 쪽부터 털가죽, 유리, 명주, 고무, 플라스틱이다"
     },
     "options": [
      "고무",
      "털가죽",
      "유리",
      "다른 명주 천",
      "털가죽이나 유리"
     ],
     "answer": 0,
     "explanation": "명주보다 (−)전기를 띠기 쉬운 물질과 문질러야 명주가 전자를 잃어요. 보기 가운데에는 고무뿐이에요.",
     "cardRef": "s2-7-1-l1-c2",
     "star": true
    },
    {
     "id": "s2-7-1-l1-mc06",
     "type": "mc",
     "instruction": "그림의 공 A, B, C는 모두 전기를 띠고 있어요. A가 (+)전하를 띨 때 B와 C가 띠는 전하를 차례대로 나타낸 것을 고르세요.",
     "text": "",
     "figure": {
      "src": "science/img/s2-7-1-q-force.svg",
      "alt": "실에 매단 공. (가)에서 A와 B는 서로 멀어지는 쪽으로 벌어져 있고, (나)에서 B와 C는 서로 가까워지는 쪽으로 모여 있다"
     },
     "options": [
      "(+)전하, (−)전하",
      "(+)전하, (+)전하",
      "(−)전하, (+)전하",
      "(−)전하, (−)전하",
      "그림만으로는 알 수 없음"
     ],
     "answer": 0,
     "explanation": "(가)에서 A와 B는 밀어내니 같은 종류인 (+)예요. (나)에서 B와 C는 끌어당기니 C는 다른 종류인 (−)예요.",
     "cardRef": "s2-7-1-l1-c3",
     "star": true
    },
    {
     "id": "s2-7-1-l1-mc07",
     "type": "mc",
     "instruction": "전기를 띤 두 공 사이에 작용하는 전기력이 가장 큰 경우를 고르세요.",
     "text": "",
     "options": [
      "전하의 양이 많고 거리가 가까울 때",
      "전하의 양이 많고 거리가 멀 때",
      "전하의 양이 적고 거리가 가까울 때",
      "전하의 양이 적고 거리가 멀 때",
      "전하의 양, 거리와 관계없이 늘 같다."
     ],
     "answer": 0,
     "explanation": "전기력은 전하의 양이 많을수록, 거리가 가까울수록 커요. 두 조건이 모두 맞을 때 가장 커요.",
     "cardRef": "s2-7-1-l1-c3",
     "star": true
    },
    {
     "id": "s2-7-1-l1-mc08",
     "type": "mc",
     "instruction": "마찰 전기 때문에 생기는 현상이 아닌 것을 고르세요.",
     "text": "",
     "options": [
      "나침반의 바늘이 북쪽을 가리킨다.",
      "머리를 빗을 때 머리카락이 빗에 달라붙는다.",
      "털옷을 벗을 때 '타닥' 소리가 난다.",
      "겨울에 문손잡이를 잡으면 손끝이 찌릿하다.",
      "걸을 때 치마가 스타킹에 달라붙는다."
     ],
     "answer": 0,
     "explanation": "나침반이 북쪽을 가리키는 것은 지구가 큰 자석과 같기 때문이에요. 나머지는 모두 마찰 전기 때문이에요.",
     "cardRef": "s2-7-1-l1-c4",
     "star": true
    },
    {
     "id": "s2-7-1-l1-mc09",
     "type": "mc",
     "instruction": "겨울철에 마찰 전기로 생기는 불편을 줄이는 방법으로 알맞은 것을 고르세요.",
     "text": "",
     "options": [
      "가습기를 틀어 방 안의 습도를 높인다.",
      "제습기를 틀어 방 안을 더 건조하게 한다.",
      "마른 머리를 플라스틱 빗으로 빠르게 빗는다.",
      "털옷 위에 합성 섬유 옷을 겹쳐 입는다.",
      "신발을 카펫에 여러 번 문지른다."
     ],
     "answer": 0,
     "explanation": "습도가 높으면 물체의 겉면에 생긴 물기를 따라 전하가 쉽게 빠져나가서 잘 쌓이지 않아요. 나머지는 마찰 전기가 더 잘 생겨요.",
     "cardRef": "s2-7-1-l1-c4",
     "star": false
    },
    {
     "id": "s2-7-1-l1-ox01",
     "type": "ox",
     "instruction": "맞으면 O, 틀리면 X를 고르세요.",
     "text": "털가죽으로 문지른 플라스틱 막대가 (−)전기를 띠는 것은 막대가 전자를 얻었기 때문이다.",
     "answer": true,
     "explanation": "털가죽에서 플라스틱 막대로 전자가 옮겨 갔어요. 막대에는 (−)전하가 더 많아져요.",
     "cardRef": "s2-7-1-l1-c2",
     "star": true
    },
    {
     "id": "s2-7-1-l1-ox02",
     "type": "ox",
     "instruction": "맞으면 O, 틀리면 X를 고르세요.",
     "text": "두 물체를 문지르면 한 물체의 원자핵이 다른 물체로 옮겨 간다.",
     "answer": false,
     "explanation": "옮겨 가는 것은 전자예요. 원자핵은 원자의 가운데에 그대로 있어요.",
     "cardRef": "s2-7-1-l1-c2",
     "star": true
    },
    {
     "id": "s2-7-1-l1-ox03",
     "type": "ox",
     "instruction": "맞으면 O, 틀리면 X를 고르세요.",
     "text": "(−)전하를 띤 두 풍선을 가까이 하면 서로 끌어당긴다.",
     "answer": false,
     "explanation": "같은 종류의 전하를 띤 물체는 서로 밀어내요. 그래서 두 풍선은 멀어져요.",
     "cardRef": "s2-7-1-l1-c3",
     "star": true
    },
    {
     "id": "s2-7-1-l1-sa01",
     "type": "short",
     "instruction": "빈칸에 알맞은 말을 쓰세요.",
     "text": "물체가 전자를 잃거나 얻어서 전기를 띠게 되는 현상을 ___(이)라고 한다.",
     "answers": [
      "대전"
     ],
     "explanation": "대전되어 전기를 띠는 물체를 대전체라고 해요.",
     "cardRef": "s2-7-1-l1-c1",
     "star": true
    },
    {
     "id": "s2-7-1-l1-sa02",
     "type": "short",
     "instruction": "빈칸에 알맞은 말을 쓰세요.",
     "text": "(+)전하를 띤 물체와 (−)전하를 띤 물체 사이에 작용하는, 서로 끌어당기는 힘을 ___(이)라고 한다.",
     "answers": [
      "인력"
     ],
     "explanation": "다른 종류의 전하 사이에는 인력, 같은 종류의 전하 사이에는 척력이 작용해요.",
     "cardRef": "s2-7-1-l1-c3",
     "star": true
    },
    {
     "id": "s2-7-1-l1-sa03",
     "type": "short",
     "instruction": "빈칸에 알맞은 말을 쓰세요.",
     "text": "마찰 전기처럼 다른 곳으로 흐르지 않고 물체에 머물러 있는 전기를 ___(이)라고 한다.",
     "answers": [
      "정전기"
     ],
     "explanation": "'정'은 멈추어 있다는 뜻이에요. 도선을 따라 흐르는 전기와 구별해요.",
     "cardRef": "s2-7-1-l1-c2",
     "star": true
    }
   ]
  },
  "s2-7-1-l2": {
   "id": "s2-7-1-l2",
   "subject": "science",
   "grade": "중2",
   "book": "과학2",
   "unit": {
    "id": "s2-7",
    "order": 7,
    "title": "전기와 자기"
   },
   "chapter": {
    "id": "s2-7-1",
    "order": 1,
    "title": "전기의 발생"
   },
   "order": 2,
   "title": "정전기 유도와 검전기",
   "goals": [
    "정전기 유도가 일어나는 과정을 전자의 이동으로 설명할 수 있다.",
    "대전체에 물체가 끌려오는 까닭을 말할 수 있다.",
    "검전기로 물체가 띠는 전기를 알아볼 수 있다."
   ],
   "testPlan": {
    "mc": 3,
    "ox": 1,
    "short": 1
   },
   "review": {
    "status": "reviewed",
    "note": "Claude 작성, Gemini·GPT 검토 (2026-12-28). 부모님이 정한 곳을 고침."
   },
   "cards": [
    {
     "id": "s2-7-1-l2-c1",
     "title": "정전기 유도",
     "star": 3,
     "blocks": [
      {
       "type": "key",
       "star": true,
       "text": "금속 속에는 자유롭게 움직이는 전자가 많아요. 이것을 **자유 전자**라고 해요."
      },
      {
       "type": "key",
       "star": true,
       "text": "**정전기 유도**: 전기를 띠지 않은 금속에 대전체를 가까이 할 때 ==금속의 양 끝이 전기를 띠는 현상==이에요."
      },
      {
       "type": "figure",
       "src": "science/img/s2-7-1-induct.svg",
       "alt": "금속 막대의 오른쪽에 (−)대전체를 가까이 하면 전자가 왼쪽으로 밀려나, 가까운 쪽은 (+)전하를 띠고 먼 쪽은 (−)전하를 띤다",
       "caption": "(−)대전체를 가까이 했을 때"
      },
      {
       "type": "key",
       "star": true,
       "text": "==대전체와 가까운 쪽은 다른 종류, 먼 쪽은 같은 종류의 전하==를 띠어요. 대전체를 치우면 원래대로 돌아가요."
      },
      {
       "type": "tip",
       "kind": "이해",
       "title": "전자만 따라가면 돼요",
       "text": "(−)대전체는 전자를 **밀어내고**, (+)대전체는 전자를 **끌어당겨요**. 전자가 모인 쪽이 (−), 떠난 쪽이 (+)예요."
      },
      {
       "type": "mistake",
       "wrong": "대전체에서 나온 전자가 금속으로 옮겨 간다.",
       "right": "금속 안의 전자가 금속 안에서 움직인다.",
       "why": "대전체와 금속은 닿지 않았어요. 그래서 금속 전체의 전자 수는 그대로예요."
      },
      {
       "type": "exam",
       "text": "금속 막대의 **양 끝이 띠는 전하**와 **전자의 이동 방향**을 묻는 문제가 거의 꼭 나와요."
      }
     ]
    },
    {
     "id": "s2-7-1-l2-c2",
     "title": "대전체에 끌려오는 물체",
     "star": 2,
     "blocks": [
      {
       "type": "figure",
       "src": "science/img/s2-7-1-can.svg",
       "alt": "(−)대전체를 알루미늄 캔의 오른쪽에 가까이 한 모습. 캔의 가까운 쪽은 (+)전하, 먼 쪽은 (−)전하를 띠고 캔이 대전체 쪽으로 끌려온다",
       "caption": "대전체에 끌려오는 알루미늄 캔"
      },
      {
       "type": "key",
       "star": true,
       "text": "대전체와 가까운 쪽에는 인력, 먼 쪽에는 척력이 작용해요. ==가까운 쪽의 인력이 더 커서== 캔이 끌려와요."
      },
      {
       "type": "key",
       "star": true,
       "text": "대전체가 (+)이든 (−)이든 가까운 쪽은 늘 다른 종류의 전하를 띠어요. 그래서 ==언제나 끌려와요==."
      },
      {
       "type": "tip",
       "kind": "이해",
       "title": "거리가 힘을 정해요",
       "text": "전기력은 **가까울수록** 커요. 그래서 가까운 쪽의 힘이 이겨요."
      },
      {
       "type": "mistake",
       "wrong": "(+)대전체를 가까이 하면 캔이 밀려난다.",
       "right": "(+)대전체를 가까이 해도 캔은 끌려온다.",
       "why": "대전체의 종류가 바뀌면 캔의 양 끝이 띠는 전하도 함께 바뀌어요."
      },
      {
       "type": "exam",
       "text": "전기를 띠지 않은 캔이 **왜 끌려오는지** 두 힘의 크기를 비교해 쓰는 문제가 나와요."
      },
      {
       "type": "more",
       "title": "더 알아보기",
       "text": "문지른 플라스틱 빗에 작은 종이 조각이 붙는 것도 비슷해요. 종이는 금속이 아니지만, 대전체 쪽에 다른 종류의 전하가 조금 치우쳐 끌려와요."
      }
     ]
    },
    {
     "id": "s2-7-1-l2-c3",
     "title": "검전기",
     "star": 3,
     "blocks": [
      {
       "type": "key",
       "star": true,
       "text": "**검전기**: 정전기 유도를 이용해 ==물체가 전기를 띠는지 알아보는 기구==예요."
      },
      {
       "type": "figure",
       "src": "science/img/s2-7-1-escope.svg",
       "alt": "검전기는 위쪽의 금속판, 금속 막대, 유리병 속의 얇은 금속박 두 장으로 이루어져 있다. (−)대전체를 금속판에 가까이 하면 금속판은 (+)전하, 금속박은 (−)전하를 띠고 금속박이 벌어진다",
       "caption": "검전기의 구조와 변화"
      },
      {
       "type": "table",
       "head": [
        "부분",
        "대전체를 가까이 할 때 띠는 전하"
       ],
       "rows": [
        [
         "금속판",
         "대전체와 다른 종류"
        ],
        [
         "금속박",
         "대전체와 같은 종류"
        ]
       ]
      },
      {
       "type": "key",
       "star": true,
       "text": "==두 금속박이 같은 종류의 전하를 띠어 서로 밀어내서== 벌어져요. 물체가 띠는 전하의 양이 많을수록 더 많이 벌어져요."
      },
      {
       "type": "tip",
       "kind": "암기",
       "title": "판은 반대, 박은 같게",
       "text": "가까운 **금속판은 반대**, 먼 **금속박은 같은** 종류의 전하를 띠어요."
      },
      {
       "type": "mistake",
       "wrong": "금속박이 벌어지면 대전체가 (+)인지 (−)인지 알 수 있다.",
       "right": "벌어진 것만으로는 전하의 종류를 알 수 없다.",
       "why": "(+)대전체를 가까이 해도, (−)대전체를 가까이 해도 금속박은 벌어져요."
      },
      {
       "type": "exam",
       "text": "**금속판과 금속박이 띠는 전하**를 짝 짓는 문제가 단골이에요."
      }
     ]
    },
    {
     "id": "s2-7-1-l2-c4",
     "title": "전하의 종류 알아내기",
     "star": 2,
     "blocks": [
      {
       "type": "key",
       "star": true,
       "text": "검전기를 ==미리 대전시켜 두면== 대전체가 띠는 전하의 종류를 알아낼 수 있어요."
      },
      {
       "type": "figure",
       "src": "science/img/s2-7-1-escope2.svg",
       "alt": "(−)전하로 대전되어 금속박이 벌어져 있는 검전기. (−)대전체를 가까이 하면 금속박이 더 벌어지고, (+)대전체를 가까이 하면 오므라든다",
       "caption": "(−)전하로 대전된 검전기의 변화"
      },
      {
       "type": "table",
       "head": [
        "가까이 한 대전체",
        "금속박"
       ],
       "rows": [
        [
         "검전기와 같은 종류의 전하",
         "더 벌어짐"
        ],
        [
         "검전기와 다른 종류의 전하",
         "오므라듦"
        ]
       ]
      },
      {
       "type": "tip",
       "kind": "이해",
       "title": "전자가 어디로 갈까요",
       "text": "(−)대전체는 전자를 금속박 쪽으로 **더 밀어내요**. (+)대전체는 금속박의 전자를 위로 **끌어 올려요**."
      },
      {
       "type": "mistake",
       "wrong": "(−)로 대전된 검전기에 (+)대전체를 가까이 하면 더 벌어진다.",
       "right": "(+)대전체를 가까이 하면 오므라든다.",
       "why": "금속박에 있던 전자가 금속판 쪽으로 올라가 금속박의 전하가 줄어들어요."
      },
      {
       "type": "exam",
       "text": "금속박이 **더 벌어졌는지 오므라들었는지** 보고 대전체의 전하를 찾는 문제가 나와요."
      }
     ]
    }
   ],
   "questions": [
    {
     "id": "s2-7-1-l2-mc01",
     "type": "mc",
     "instruction": "그림처럼 전기를 띠지 않은 금속 막대에 (+)대전체를 가까이 했어요. A와 B가 띠는 전하와 전자의 이동 방향을 바르게 나타낸 것을 고르세요.",
     "text": "",
     "figure": {
      "src": "science/img/s2-7-1-q-induct.svg",
      "alt": "금속 막대의 왼쪽 끝이 A, 오른쪽 끝이 B이다. (+)대전체를 B 쪽에 가까이 했다"
     },
     "options": [
      "A는 (+), B는 (−), 전자는 A → B",
      "A는 (−), B는 (+), 전자는 B → A",
      "A는 (+), B는 (−), 전자는 B → A",
      "A와 B 모두 (−), 전자는 대전체 → B",
      "A와 B 모두 (+), 전자는 B → 대전체"
     ],
     "answer": 0,
     "explanation": "(+)대전체가 전자를 끌어당겨 B 쪽으로 모여요. 전자가 모인 B는 (−), 전자가 떠난 A는 (+)전하를 띠어요.",
     "cardRef": "s2-7-1-l2-c1",
     "star": true
    },
    {
     "id": "s2-7-1-l2-mc02",
     "type": "mc",
     "instruction": "그림의 금속 막대에서 일어나는 일을 설명했어요. <보기>에서 옳은 것만 있는 대로 고른 것을 고르세요.",
     "text": "",
     "figure": {
      "src": "science/img/s2-7-1-q-induct.svg",
      "alt": "금속 막대의 왼쪽 끝이 A, 오른쪽 끝이 B이다. (+)대전체를 B 쪽에 가까이 했다"
     },
     "statements": [
      "ㄱ. 막대 전체에 들어 있는 전자의 수는 변하지 않는다.",
      "ㄴ. 대전체를 멀리 치우면 A와 B는 전기를 띠지 않게 된다.",
      "ㄷ. 대전체에서 전자가 건너와 B에 쌓인다."
     ],
     "options": [
      "ㄱ",
      "ㄷ",
      "ㄱ, ㄴ",
      "ㄴ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
     ],
     "answer": 2,
     "fixedOrder": true,
     "explanation": "전자는 막대 안에서 자리만 옮겨서 전체 수는 그대로예요. ㄷ: 대전체와 막대는 닿지 않아서 전자가 건너오지 않아요.",
     "cardRef": "s2-7-1-l2-c1",
     "star": true
    },
    {
     "id": "s2-7-1-l2-mc03",
     "type": "mc",
     "instruction": "그림의 캔은 전기를 띠지 않은 알루미늄 캔이에요. (−)대전체를 다가가게 할 때 캔에 일어나는 일을 고르세요.",
     "text": "",
     "figure": {
      "src": "science/img/s2-7-1-q-can.svg",
      "alt": "바닥에 놓인 알루미늄 캔의 왼쪽이 A, 오른쪽이 B이다. (−)대전체를 A 쪽에 가까이 했다"
     },
     "options": [
      "A가 (+)전하를 띠고, 캔은 왼쪽으로 굴러간다.",
      "A가 (−)전하를 띠고, 캔은 왼쪽으로 굴러간다.",
      "A가 (+)전하를 띠고, 캔은 오른쪽으로 굴러간다.",
      "A가 (−)전하를 띠고, 캔은 오른쪽으로 굴러간다.",
      "A와 B 모두 전기를 띠지 않고, 캔은 움직이지 않는다."
     ],
     "answer": 0,
     "explanation": "대전체와 가까운 A는 다른 종류인 (+)전하를 띠어요. 가까운 쪽의 인력이 더 커서 대전체가 있는 왼쪽으로 끌려와요.",
     "cardRef": "s2-7-1-l2-c2",
     "star": true
    },
    {
     "id": "s2-7-1-l2-mc04",
     "type": "mc",
     "instruction": "전기를 띠지 않은 알루미늄 캔이 대전체에 끌려오는 까닭으로 옳은 것을 고르세요.",
     "text": "",
     "options": [
      "가까운 쪽의 인력이 먼 쪽의 척력보다 크기 때문",
      "캔 전체가 대전체와 같은 종류의 전하를 띠기 때문",
      "대전체의 원자핵이 캔으로 옮겨 가기 때문",
      "캔이 자석의 성질을 띠게 되기 때문",
      "먼 쪽의 인력이 가까운 쪽의 척력보다 크기 때문"
     ],
     "answer": 0,
     "explanation": "가까운 쪽은 다른 종류의 전하를 띠어 인력, 먼 쪽은 척력을 받아요. 전기력은 가까울수록 커서 끌려와요.",
     "cardRef": "s2-7-1-l2-c2",
     "star": true
    },
    {
     "id": "s2-7-1-l2-mc05",
     "type": "mc",
     "instruction": "그림은 검전기 위에 (+)대전체를 두었을 때 금속박이 벌어진 모습이에요. 이때 검전기에서 일어난 일로 옳은 것을 고르세요. (검전기는 처음에 전기를 띠지 않았어요.)",
     "text": "",
     "figure": {
      "src": "science/img/s2-7-1-q-escope.svg",
      "alt": "금속박이 벌어진 검전기. 위쪽 금속판이 A, 아래쪽 금속박이 B이고, 금속판 위에 (+)대전체를 가까이 했다"
     },
     "options": [
      "전자가 B에서 A로 올라가 B가 (+)전하를 띤다.",
      "전자가 A에서 B로 내려가 B가 (−)전하를 띤다.",
      "전자가 A에서 대전체로 옮겨 가 A가 (+)전하를 띤다.",
      "전자가 대전체에서 A로 옮겨 와 A가 (−)전하를 띤다.",
      "원자핵이 A에서 B로 내려가 B가 (+)전하를 띤다."
     ],
     "answer": 0,
     "explanation": "(+)대전체가 전자를 위로 끌어당겨요. 전자가 모인 금속판은 (−), 전자가 떠난 금속박은 (+)전하를 띠어요.",
     "cardRef": "s2-7-1-l2-c3",
     "star": true
    },
    {
     "id": "s2-7-1-l2-mc06",
     "type": "mc",
     "instruction": "검전기에 대전체를 가까이 하면 금속박 두 장이 벌어지는 까닭을 고르세요.",
     "text": "",
     "options": [
      "두 금속박이 같은 종류의 전하를 띠어 서로 밀어내기 때문",
      "두 금속박이 다른 종류의 전하를 띠어 서로 끌어당기기 때문",
      "유리병 속의 공기가 금속박을 밀어내기 때문",
      "금속박이 뜨거워져 길이가 늘어나기 때문",
      "대전체가 금속박을 직접 끌어 올리기 때문"
     ],
     "answer": 0,
     "explanation": "두 금속박은 모두 대전체와 같은 종류의 전하를 띠어요. 그래서 서로 밀어내며 벌어져요.",
     "cardRef": "s2-7-1-l2-c3",
     "star": true
    },
    {
     "id": "s2-7-1-l2-mc07",
     "type": "mc",
     "instruction": "그림은 전기를 띠지 않은 똑같은 검전기에 물체 A, B, C를 같은 거리까지 가까이 한 결과예요. <보기>에서 옳은 것만 있는 대로 고른 것을 고르세요.",
     "text": "",
     "figure": {
      "src": "science/img/s2-7-1-q-escope2.svg",
      "alt": "검전기에 물체를 가까이 한 결과. 물체 A는 금속박이 벌어지지 않았고, 물체 B는 조금 벌어졌으며, 물체 C는 많이 벌어졌다"
     },
     "statements": [
      "ㄱ. A는 전기를 띠지 않는다.",
      "ㄴ. B와 C가 띠는 전하의 종류를 알 수 있다.",
      "ㄷ. 띠고 있는 전하의 양은 B보다 C가 많다."
     ],
     "options": [
      "ㄱ",
      "ㄴ",
      "ㄱ, ㄷ",
      "ㄴ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
     ],
     "answer": 2,
     "fixedOrder": true,
     "explanation": "벌어지지 않은 A는 전기를 띠지 않고, 많이 벌어진 C의 전하가 B보다 많아요. ㄴ: (+)이든 (−)이든 벌어지므로 종류는 알 수 없어요.",
     "cardRef": "s2-7-1-l2-c3",
     "star": true
    },
    {
     "id": "s2-7-1-l2-mc08",
     "type": "mc",
     "instruction": "(−)전하로 대전되어 금속박이 벌어진 검전기에 대전체 X를 가까이 했더니 금속박이 더 벌어졌어요. 이에 대한 설명으로 옳은 것을 고르세요.",
     "text": "",
     "options": [
      "X는 (−)전하를 띤다.",
      "X는 (+)전하를 띤다.",
      "X는 전기를 띠지 않는다.",
      "X의 원자핵이 금속박으로 옮겨 갔다.",
      "금속박의 전자가 금속판으로 올라갔다."
     ],
     "answer": 0,
     "explanation": "X가 전자를 금속박 쪽으로 밀어내 금속박의 (−)전하가 더 많아졌어요. 전자를 밀어내는 X는 (−)전하를 띠어요.",
     "cardRef": "s2-7-1-l2-c4",
     "star": true
    },
    {
     "id": "s2-7-1-l2-mc09",
     "type": "mc",
     "instruction": "검전기를 써서 알아볼 수 있는 것이 아닌 것을 고르세요.",
     "text": "",
     "options": [
      "대전체의 질량",
      "물체가 전기를 띠는지",
      "문지른 빗이 전기를 띠게 되었는지",
      "두 대전체 가운데 어느 쪽의 전하가 더 많은지",
      "대전된 검전기에 가까이 한 대전체의 전하의 종류"
     ],
     "answer": 0,
     "explanation": "검전기는 금속박이 벌어지는 정도로 전기에 대한 것만 알려 줘요. 질량은 저울로 재야 해요.",
     "cardRef": "s2-7-1-l2-c3",
     "star": false
    },
    {
     "id": "s2-7-1-l2-ox01",
     "type": "ox",
     "instruction": "맞으면 O, 틀리면 X를 고르세요.",
     "text": "금속 막대에 대전체를 가까이 하면, 대전체와 가까운 쪽은 대전체와 같은 종류의 전하를 띤다.",
     "answer": false,
     "explanation": "가까운 쪽은 다른 종류, 먼 쪽은 같은 종류의 전하를 띠어요.",
     "cardRef": "s2-7-1-l2-c1",
     "star": true
    },
    {
     "id": "s2-7-1-l2-ox02",
     "type": "ox",
     "instruction": "맞으면 O, 틀리면 X를 고르세요.",
     "text": "전기를 띠지 않은 검전기의 금속판에 (−)대전체를 가까이 하면 금속박은 (−)전하를 띤다.",
     "answer": true,
     "explanation": "(−)대전체가 전자를 금속박 쪽으로 밀어내요. 금속박은 대전체와 같은 종류의 전하를 띠어요.",
     "cardRef": "s2-7-1-l2-c3",
     "star": true
    },
    {
     "id": "s2-7-1-l2-ox03",
     "type": "ox",
     "instruction": "맞으면 O, 틀리면 X를 고르세요.",
     "text": "(+)대전체를 전기를 띠지 않은 알루미늄 캔에 가까이 하면 캔은 밀려난다.",
     "answer": false,
     "explanation": "캔의 가까운 쪽이 (−)전하를 띠어 끌려와요. 대전체가 (+)이든 (−)이든 끌려와요.",
     "cardRef": "s2-7-1-l2-c2",
     "star": true
    },
    {
     "id": "s2-7-1-l2-sa01",
     "type": "short",
     "instruction": "빈칸에 알맞은 말을 쓰세요.",
     "text": "전기를 띠지 않은 금속에 대전체를 가까이 할 때 금속의 양 끝이 전기를 띠는 현상을 ___(이)라고 한다.",
     "answers": [
      "정전기 유도",
      "정전 유도"
     ],
     "explanation": "검전기도 이 현상을 이용한 기구예요.",
     "cardRef": "s2-7-1-l2-c1",
     "star": true
    },
    {
     "id": "s2-7-1-l2-sa02",
     "type": "short",
     "instruction": "빈칸에 알맞은 말을 쓰세요.",
     "text": "대전체를 가까이 한 검전기에서 두 금속박 사이에 작용하는, 서로 밀어내는 힘을 ___(이)라고 한다.",
     "answers": [
      "척력"
     ],
     "explanation": "두 금속박이 같은 종류의 전하를 띠어서 척력이 작용해요.",
     "cardRef": "s2-7-1-l2-c3",
     "star": true
    },
    {
     "id": "s2-7-1-l2-sa03",
     "type": "short",
     "instruction": "빈칸에 알맞은 말을 쓰세요.",
     "text": "(−)대전체를 금속 막대에 가까이 하면, 막대 속의 자유 전자는 대전체에서 ___ 쪽으로 이동한다.",
     "answers": [
      "먼",
      "멀어지는",
      "반대"
     ],
     "explanation": "(−)대전체와 전자는 같은 (−)전하라서 서로 밀어내요. 그래서 전자가 먼 쪽으로 가요.",
     "cardRef": "s2-7-1-l2-c1",
     "star": true
    }
   ]
  },
  "s2-7-2-l1": {
   "id": "s2-7-2-l1",
   "subject": "science",
   "grade": "중2",
   "book": "과학2",
   "unit": {
    "id": "s2-7",
    "order": 7,
    "title": "전기와 자기"
   },
   "chapter": {
    "id": "s2-7-2",
    "order": 2,
    "title": "전기 회로와 에너지"
   },
   "order": 1,
   "title": "전류·전압·저항(옴의 법칙)",
   "goals": [
    "전류의 방향과 전자의 이동 방향을 구분할 수 있다.",
    "전압과 저항의 뜻을 설명할 수 있다.",
    "옴의 법칙으로 전류·전압·저항을 구할 수 있다."
   ],
   "testPlan": {
    "mc": 3,
    "ox": 1,
    "short": 1
   },
   "review": {
    "status": "reviewed",
    "note": "Claude 작성, Gemini·GPT 검토 (2026-12-28). 부모님이 정한 곳을 고침."
   },
   "cards": [
    {
     "id": "s2-7-2-l1-c1",
     "title": "전류",
     "star": 3,
     "blocks": [
      {
       "type": "key",
       "star": true,
       "text": "**전류**: 전하의 흐름이에요. 도선에서는 ==전자가 이동하면서 전류가 흘러요==. 단위는 **A(암페어)**를 써요."
      },
      {
       "type": "formula",
       "text": "1 A = 1000 mA",
       "unit": ""
      },
      {
       "type": "figure",
       "src": "science/img/s2-7-2-flow.svg",
       "alt": "전지와 전구를 연결한 회로. 전류는 전지의 (+)극에서 나와 전구를 지나 (−)극으로 흐르고, 전자는 그 반대로 (−)극에서 (+)극 쪽으로 이동한다",
       "caption": "전류의 방향과 전자의 이동 방향"
      },
      {
       "type": "key",
       "star": true,
       "text": "전류는 전지의 (+)극 → (−)극, 전자는 (−)극 → (+)극으로 움직여요. ==전류와 전자의 방향은 서로 반대==예요."
      },
      {
       "type": "tip",
       "kind": "이해",
       "title": "왜 반대가 되었을까요",
       "text": "전자가 알려지기 **전에** 전류의 방향을 (+) → (−)로 먼저 정했기 때문이에요."
      },
      {
       "type": "mistake",
       "wrong": "전류의 방향은 전자가 이동하는 방향과 같다.",
       "right": "전류의 방향은 전자가 이동하는 방향과 반대이다.",
       "why": "전자는 (−)전하라서 (+)극 쪽으로 끌려가요."
      },
      {
       "type": "exam",
       "text": "도선 속 그림에서 전자가 움직이는 방향을 보고 **전지의 어느 극 쪽인지** 찾는 문제가 단골이에요."
      },
      {
       "type": "more",
       "title": "더 알아보기",
       "text": "전류의 세기는 1초 동안 도선의 한 곳을 지나가는 전하의 양으로 정해요."
      }
     ]
    },
    {
     "id": "s2-7-2-l1-c2",
     "title": "전압과 측정 기구",
     "star": 3,
     "blocks": [
      {
       "type": "key",
       "star": true,
       "text": "**전압**: ==전기 회로에 전류를 흐르게 하는 능력==이에요. 단위는 **V(볼트)**를 써요."
      },
      {
       "type": "figure",
       "src": "science/img/s2-7-2-water.svg",
       "alt": "물의 흐름 모형과 전기 회로. 펌프는 전지, 물의 높이 차는 전압, 물의 흐름은 전류, 물레방아는 전구에 견줄 수 있다",
       "caption": "물의 흐름과 전기 회로 견주기"
      },
      {
       "type": "table",
       "head": [
        "물의 흐름",
        "전기 회로"
       ],
       "rows": [
        [
         "펌프",
         "전지"
        ],
        [
         "물의 높이 차",
         "전압"
        ],
        [
         "물의 흐름",
         "전류"
        ],
        [
         "물레방아",
         "전구"
        ]
       ]
      },
      {
       "type": "figure",
       "src": "science/img/s2-7-2-meter.svg",
       "alt": "전류계는 전구와 한 줄로 직렬연결하고, 전압계는 전구의 양 끝에 병렬연결한 회로",
       "caption": "전류계와 전압계의 연결"
      },
      {
       "type": "key",
       "star": true,
       "text": "==전류계는 직렬로, 전압계는 병렬로== 연결해요. 두 기구 모두 (+)단자를 전지의 (+)극 쪽에 연결해요."
      },
      {
       "type": "tip",
       "kind": "암기",
       "title": "류는 줄 서고, 압은 나란히",
       "text": "전**류**계는 회로에 한 **줄**로 끼워 넣고, 전**압**계는 재려는 곳 양 끝에 **나란히** 붙여요."
      },
      {
       "type": "mistake",
       "wrong": "전압은 전하의 흐름이다.",
       "right": "전압은 전류를 흐르게 하는 능력이다.",
       "why": "전하의 흐름은 전류예요."
      },
      {
       "type": "exam",
       "text": "물의 흐름 모형과 회로를 **짝 짓는** 문제가 자주 나와요."
      }
     ]
    },
    {
     "id": "s2-7-2-l1-c3",
     "title": "저항",
     "star": 2,
     "blocks": [
      {
       "type": "key",
       "star": true,
       "text": "**저항**: ==전류의 흐름을 방해하는 정도==예요. 단위는 **Ω(옴)**을 써요. 전자가 이동하면서 원자와 부딪치기 때문에 생겨요."
      },
      {
       "type": "figure",
       "src": "science/img/s2-7-2-resist.svg",
       "alt": "도선의 길이가 길수록 저항이 크고, 도선이 굵을수록 저항이 작다",
       "caption": "도선의 길이, 굵기와 저항"
      },
      {
       "type": "key",
       "star": true,
       "text": "같은 물질로 만든 도선은 ==길수록, 가늘수록== 저항이 커요."
      },
      {
       "type": "table",
       "head": [
        "물질",
        "저항",
        "예"
       ],
       "rows": [
        [
         "도체",
         "작아서 전류가 잘 흐름",
         "구리, 은, 알루미늄"
        ],
        [
         "부도체",
         "매우 커서 전류가 거의 흐르지 않음",
         "고무, 유리, 플라스틱"
        ],
        [
         "반도체",
         "도체와 부도체의 중간",
         "규소(실리콘)"
        ]
       ]
      },
      {
       "type": "tip",
       "kind": "이해",
       "title": "복도를 떠올려요",
       "text": "**길고 좁은** 복도는 지나가기 힘들고, **짧고 넓은** 복도는 쉽게 지나가요."
      },
      {
       "type": "mistake",
       "wrong": "도선이 굵을수록 저항이 크다.",
       "right": "도선이 굵을수록 저항이 작다.",
       "why": "굵으면 전자가 지나갈 길이 넓어요."
      },
      {
       "type": "exam",
       "text": "길이와 굵기가 다른 도선의 **저항 크기를 비교**하는 문제가 나와요."
      }
     ]
    },
    {
     "id": "s2-7-2-l1-c4",
     "title": "옴의 법칙",
     "star": 3,
     "blocks": [
      {
       "type": "key",
       "star": true,
       "text": "**옴의 법칙**: 전류의 세기는 ==전압에 비례하고 저항에 반비례==해요."
      },
      {
       "type": "formula",
       "text": "전류(A) = 전압(V) ÷ 저항(Ω)",
       "unit": ""
      },
      {
       "type": "formula",
       "text": "전압(V) = 전류(A) × 저항(Ω)",
       "unit": ""
      },
      {
       "type": "figure",
       "src": "science/img/s2-7-2-ohm.svg",
       "alt": "가로축은 전압, 세로축은 전류인 그래프. 2 Ω과 6 Ω의 저항 모두 원점을 지나는 직선이고, 2 Ω의 직선이 더 가파르다",
       "caption": "저항이 다를 때의 전압과 전류"
      },
      {
       "type": "key",
       "star": true,
       "text": "그래프는 원점을 지나는 직선이에요. 가로축이 전압, 세로축이 전류이면 ==가파를수록 저항이 작아요==."
      },
      {
       "type": "tip",
       "kind": "이해",
       "title": "같은 전압에서 비교해요",
       "text": "그래프에서 **전압이 같은 곳**을 세로로 보면, 전류가 많이 흐르는 쪽이 저항이 작은 쪽이에요."
      },
      {
       "type": "mistake",
       "wrong": "전압을 크게 하면 저항도 커진다.",
       "right": "전압을 크게 하면 전류가 커진다.",
       "why": "저항은 도선의 물질·길이·굵기로 정해져요. 전압을 바꿔도 거의 그대로예요."
      },
      {
       "type": "exam",
       "text": "**표나 그래프**에서 전압과 전류를 읽어 저항을 구하는 문제가 거의 꼭 나와요."
      }
     ]
    }
   ],
   "questions": [
    {
     "id": "s2-7-2-l1-mc01",
     "type": "mc",
     "instruction": "그림은 전류가 흐르는 도선 속에서 전자가 이동하는 모습이에요. 전류의 방향과, 전지의 (+)극에 연결된 쪽을 바르게 나타낸 것을 고르세요.",
     "text": "",
     "figure": {
      "src": "science/img/s2-7-2-q-wire.svg",
      "alt": "A와 B를 양 끝으로 하는 도선 속. 모든 전자가 A에서 B 쪽으로 이동하고 있다"
     },
     "options": [
      "B → A, (+)극 쪽은 B",
      "B → A, (+)극 쪽은 A",
      "A → B, (+)극 쪽은 A",
      "A → B, (+)극 쪽은 B",
      "전류가 흐르지 않고, (+)극 쪽은 알 수 없음"
     ],
     "answer": 0,
     "explanation": "전자는 (−)극에서 (+)극 쪽으로 가니 B가 (+)극 쪽이에요. 전류의 방향은 전자와 반대인 B → A예요.",
     "cardRef": "s2-7-2-l1-c1",
     "star": true
    },
    {
     "id": "s2-7-2-l1-mc02",
     "type": "mc",
     "instruction": "그림에서 물의 흐름 모형의 ㉠~㉣을 전기 회로에 견주었어요. 바르게 짝 지은 것을 고르세요.",
     "text": "",
     "figure": {
      "src": "science/img/s2-7-2-q-water.svg",
      "alt": "물의 흐름 모형에서 물을 끌어 올리는 장치가 ㉠, 물의 흐름이 ㉡, 위아래 물의 높이 차가 ㉢, 떨어지는 물에 도는 물레방아가 ㉣이다. 옆에는 전지와 전구를 연결한 전기 회로가 있다"
     },
     "options": [
      "㉢ - 전압",
      "㉠ - 전류",
      "㉡ - 전지",
      "㉣ - 전압",
      "㉢ - 전구"
     ],
     "answer": 0,
     "explanation": "물의 높이 차 ㉢이 물을 흐르게 하듯 전압이 전류를 흐르게 해요. ㉠은 전지, ㉡은 전류, ㉣은 전구에 견줄 수 있어요.",
     "cardRef": "s2-7-2-l1-c2",
     "star": true
    },
    {
     "id": "s2-7-2-l1-mc03",
     "type": "mc",
     "instruction": "그림은 전구에 흐르는 전류와 전구에 걸리는 전압을 재는 회로예요. (가)와 (나)의 이름을 차례대로 나타낸 것을 고르세요.",
     "text": "",
     "figure": {
      "src": "science/img/s2-7-2-q-meter.svg",
      "alt": "전지와 전구를 연결한 회로. 계기 (가)는 전구와 한 줄로 이어져 있고, 계기 (나)는 전구의 양 끝에 나란히 이어져 있다"
     },
     "options": [
      "전류계, 전압계",
      "전압계, 전류계",
      "전류계, 전류계",
      "전압계, 전압계",
      "검전기, 전압계"
     ],
     "answer": 0,
     "explanation": "(가)는 전구와 한 줄로 직렬연결했으니 전류계, (나)는 전구의 양 끝에 병렬연결했으니 전압계예요.",
     "cardRef": "s2-7-2-l1-c2",
     "star": true
    },
    {
     "id": "s2-7-2-l1-mc04",
     "type": "mc",
     "instruction": "그림은 같은 물질로 만든 도선 A, B, C예요. 저항이 큰 것부터 차례대로 나타낸 것을 고르세요.",
     "text": "",
     "figure": {
      "src": "science/img/s2-7-2-q-resist.svg",
      "alt": "같은 물질로 만든 도선. A는 길이 10 cm에 가늘고, B는 길이 20 cm에 A와 굵기가 같으며, C는 길이 10 cm에 A보다 굵다"
     },
     "options": [
      "B, A, C",
      "A, B, C",
      "C, A, B",
      "B, C, A",
      "C, B, A"
     ],
     "answer": 0,
     "explanation": "B는 A보다 길어서 저항이 더 크고, C는 A보다 굵어서 저항이 더 작아요.",
     "cardRef": "s2-7-2-l1-c3",
     "star": true
    },
    {
     "id": "s2-7-2-l1-mc05",
     "type": "mc",
     "instruction": "그림은 저항 A와 B에 걸리는 전압과 흐르는 전류를 나타낸 그래프예요. <보기>에서 옳은 것만 있는 대로 고른 것을 고르세요.",
     "text": "",
     "figure": {
      "src": "science/img/s2-7-2-q-ohm.svg",
      "alt": "가로축은 전압, 세로축은 전류인 그래프. 6 V일 때 A에는 2 A, B에는 1 A의 전류가 흐른다"
     },
     "statements": [
      "ㄱ. A의 저항은 3 Ω이다.",
      "ㄴ. 같은 전압을 걸면 A에 흐르는 전류가 B의 2배이다.",
      "ㄷ. B에 걸리는 전압을 크게 하면 B의 저항도 커진다."
     ],
     "options": [
      "ㄱ",
      "ㄷ",
      "ㄱ, ㄴ",
      "ㄴ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
     ],
     "answer": 2,
     "fixedOrder": true,
     "explanation": "6 V일 때 A는 2 A이니 3 Ω, B는 1 A이니 6 Ω이에요. ㄷ: 전압을 바꾸면 전류가 바뀌고, 저항은 그대로예요.",
     "cardRef": "s2-7-2-l1-c4",
     "star": true
    },
    {
     "id": "s2-7-2-l1-mc06",
     "type": "mc",
     "instruction": "표는 어떤 저항에 걸리는 전압을 바꾸면서 전류를 잰 결과예요. 저항의 크기와 ㉠에 알맞은 값을 차례대로 나타낸 것을 고르세요.",
     "text": "",
     "figure": {
      "src": "science/img/s2-7-2-q-table.svg",
      "alt": "어떤 저항에 걸린 전압과 전류의 표. 2 V일 때 0.2 A, 4 V일 때 0.4 A, 6 V일 때 0.6 A, 8 V일 때 ㉠이다"
     },
     "options": [
      "10 Ω, 0.8",
      "10 Ω, 0.7",
      "0.1 Ω, 0.8",
      "0.4 Ω, 1.0",
      "20 Ω, 0.4"
     ],
     "answer": 0,
     "explanation": "2 V ÷ 0.2 A = 10 Ω이에요. 8 V를 걸면 8 V ÷ 10 Ω = 0.8 A가 흘러요.",
     "cardRef": "s2-7-2-l1-c4",
     "star": true
    },
    {
     "id": "s2-7-2-l1-mc07",
     "type": "mc",
     "instruction": "도체와 부도체에 대한 설명으로 옳은 것을 고르세요.",
     "text": "",
     "options": [
      "구리는 도체여서 전선의 속에 쓴다.",
      "고무는 도체여서 전선의 겉을 감싼다.",
      "유리는 저항이 작아서 전류가 잘 흐른다.",
      "부도체는 도체보다 자유 전자가 많다.",
      "반도체는 도체보다 저항이 작다."
     ],
     "answer": 0,
     "explanation": "전선의 속은 전류가 잘 흐르는 구리, 겉은 전류가 거의 흐르지 않는 고무나 플라스틱으로 만들어요.",
     "cardRef": "s2-7-2-l1-c3",
     "star": true
    },
    {
     "id": "s2-7-2-l1-mc08",
     "type": "mc",
     "instruction": "저항이 일정한 니크롬선에 3 V의 전압을 걸었더니 0.5 A의 전류가 흘렀어요. 이 니크롬선에 1.5 A의 전류가 흐르게 하려면 몇 V의 전압을 걸어야 하는지 고르세요.",
     "text": "",
     "options": [
      "9 V",
      "1 V",
      "4.5 V",
      "6 V",
      "12 V"
     ],
     "answer": 0,
     "explanation": "저항이 같으면 전류는 전압에 비례해요. 전류를 3배로 하려면 전압도 3배인 9 V를 걸어야 해요.",
     "cardRef": "s2-7-2-l1-c4",
     "star": true
    },
    {
     "id": "s2-7-2-l1-mc09",
     "type": "mc",
     "instruction": "전류에 대한 설명으로 옳지 않은 것을 고르세요.",
     "text": "",
     "options": [
      "500 mA는 5 A와 같다.",
      "도선에서 전류는 전자가 이동하면서 흐른다.",
      "전지를 연결한 회로에서 전류는 (+)극에서 나와 (−)극으로 흐른다.",
      "전류의 단위로 A(암페어)를 쓴다.",
      "전류의 세기는 전류계로 잰다."
     ],
     "answer": 0,
     "explanation": "1 A는 1000 mA예요. 그래서 500 mA는 0.5 A와 같아요.",
     "cardRef": "s2-7-2-l1-c1",
     "star": false
    },
    {
     "id": "s2-7-2-l1-ox01",
     "type": "ox",
     "instruction": "맞으면 O, 틀리면 X를 고르세요.",
     "text": "전압계는 전압을 재려는 곳의 양 끝에 병렬로 연결한다.",
     "answer": true,
     "explanation": "전압계는 병렬로, 전류계는 직렬로 연결해요.",
     "cardRef": "s2-7-2-l1-c2",
     "star": true
    },
    {
     "id": "s2-7-2-l1-ox02",
     "type": "ox",
     "instruction": "맞으면 O, 틀리면 X를 고르세요.",
     "text": "재질과 굵기가 같으면 길이가 짧은 도선이 긴 도선보다 저항이 크다.",
     "answer": false,
     "explanation": "도선이 길수록 전자가 원자와 더 많이 부딪쳐서 저항이 커요.",
     "cardRef": "s2-7-2-l1-c3",
     "star": true
    },
    {
     "id": "s2-7-2-l1-ox03",
     "type": "ox",
     "instruction": "맞으면 O, 틀리면 X를 고르세요.",
     "text": "전압이 일정할 때 저항이 2배가 되면 전류의 세기도 2배가 된다.",
     "answer": false,
     "explanation": "전압이 같으면 전류는 저항에 반비례해요. 저항이 2배이면 전류는 절반이 돼요.",
     "cardRef": "s2-7-2-l1-c4",
     "star": true
    },
    {
     "id": "s2-7-2-l1-sa01",
     "type": "short",
     "instruction": "빈칸에 알맞은 말을 쓰세요.",
     "text": "전기 회로에서 전류의 흐름을 방해하는 정도를 ___(이)라고 한다.",
     "answers": [
      "저항",
      "전기 저항"
     ],
     "explanation": "전자가 이동하면서 원자와 부딪치기 때문에 생겨요. 단위는 Ω(옴)이에요.",
     "cardRef": "s2-7-2-l1-c3",
     "star": true
    },
    {
     "id": "s2-7-2-l1-sa02",
     "type": "short",
     "instruction": "빈칸에 알맞은 수를 쓰세요.",
     "text": "20 Ω인 저항에 0.3 A의 전류가 흐를 때, 저항에 걸린 전압은 ___ V이다.",
     "answers": [
      "6",
      "6V",
      "6볼트"
     ],
     "explanation": "전압 = 전류 × 저항 = 0.3 A × 20 Ω = 6 V예요.",
     "cardRef": "s2-7-2-l1-c4",
     "star": true
    },
    {
     "id": "s2-7-2-l1-sa03",
     "type": "short",
     "instruction": "빈칸에 알맞은 말을 쓰세요.",
     "text": "전기 회로에 전류를 흐르게 하는 능력을 ___(이)라고 하며, 단위로 V(볼트)를 쓴다.",
     "answers": [
      "전압"
     ],
     "explanation": "물의 높이 차가 물을 흐르게 하듯, 전압이 전류를 흐르게 해요.",
     "cardRef": "s2-7-2-l1-c2",
     "star": true
    }
   ]
  },
  "s2-7-2-l2": {
   "id": "s2-7-2-l2",
   "subject": "science",
   "grade": "중2",
   "book": "과학2",
   "unit": {
    "id": "s2-7",
    "order": 7,
    "title": "전기와 자기"
   },
   "chapter": {
    "id": "s2-7-2",
    "order": 2,
    "title": "전기 회로와 에너지"
   },
   "order": 2,
   "title": "저항의 직렬·병렬 연결",
   "goals": [
    "직렬연결과 병렬연결에서 전류와 전압의 특징을 구분할 수 있다.",
    "저항을 더 연결할 때 전체 저항과 전류의 변화를 말할 수 있다.",
    "가정에서 전기 기구를 병렬로 연결하는 까닭을 설명할 수 있다."
   ],
   "testPlan": {
    "mc": 3,
    "ox": 1,
    "short": 1
   },
   "review": {
    "status": "reviewed",
    "note": "Claude 작성, Gemini·GPT 검토 (2026-12-28). 부모님이 정한 곳을 고침."
   },
   "cards": [
    {
     "id": "s2-7-2-l2-c1",
     "title": "저항의 직렬연결",
     "star": 3,
     "blocks": [
      {
       "type": "key",
       "star": true,
       "text": "**직렬연결**: 저항을 한 줄로 잇는 방법이에요. 전류가 흐르는 길이 하나뿐이에요."
      },
      {
       "type": "figure",
       "src": "science/img/s2-7-2-series.svg",
       "alt": "1 Ω과 2 Ω의 저항을 직렬연결한 회로. 회로 어디에서나 전류는 3 A이고, 저항에 걸린 전압은 3 V와 6 V로 더하면 전체 전압 9 V가 된다",
       "caption": "저항의 직렬연결"
      },
      {
       "type": "key",
       "star": true,
       "text": "==각 저항에 흐르는 전류의 세기가 같아요==. 전체 전압은 각 저항에 나뉘어 걸려요."
      },
      {
       "type": "table",
       "head": [
        "직렬연결",
        "특징"
       ],
       "rows": [
        [
         "전류",
         "어디에서나 같음"
        ],
        [
         "전압",
         "나뉘어 걸림. 저항이 클수록 큰 전압"
        ],
        [
         "전체 저항",
         "저항을 더 이을수록 커짐"
        ]
       ]
      },
      {
       "type": "tip",
       "kind": "이해",
       "title": "도선이 길어진 것과 같아요",
       "text": "저항을 한 줄로 이으면 **길이가 길어진** 것과 같아서 전체 저항이 커지고 전류가 약해져요."
      },
      {
       "type": "mistake",
       "wrong": "직렬연결에서는 저항을 지날 때마다 전류가 줄어든다.",
       "right": "직렬연결에서는 어디에서나 전류가 같다.",
       "why": "전류는 저항에서 써서 없어지는 것이 아니에요."
      },
      {
       "type": "exam",
       "text": "한 저항의 **전압과 전체 전압**을 주고 다른 저항의 전압을 찾는 문제가 자주 나와요."
      }
     ]
    },
    {
     "id": "s2-7-2-l2-c2",
     "title": "저항의 병렬연결",
     "star": 3,
     "blocks": [
      {
       "type": "key",
       "star": true,
       "text": "**병렬연결**: 저항의 양 끝을 나란히 묶어 잇는 방법이에요. 전류가 흐르는 길이 여러 갈래로 나뉘어요."
      },
      {
       "type": "figure",
       "src": "science/img/s2-7-2-parallel.svg",
       "alt": "3 Ω과 6 Ω의 저항을 6 V인 전지에 병렬연결한 회로. 두 저항에 걸린 전압은 모두 6 V이고, 전류는 2 A와 1 A로 나뉘어 흐르며 더하면 전체 전류 3 A가 된다",
       "caption": "저항의 병렬연결"
      },
      {
       "type": "key",
       "star": true,
       "text": "==각 저항에 걸리는 전압이 같아요==. 전체 전류는 각 저항으로 나뉘어 흘러요."
      },
      {
       "type": "table",
       "head": [
        "병렬연결",
        "특징"
       ],
       "rows": [
        [
         "전압",
         "모두 같음"
        ],
        [
         "전류",
         "나뉘어 흐름. 저항이 작을수록 센 전류"
        ],
        [
         "전체 저항",
         "저항을 더 이을수록 작아짐"
        ]
       ]
      },
      {
       "type": "tip",
       "kind": "이해",
       "title": "길이 넓어진 것과 같아요",
       "text": "저항을 나란히 이으면 **굵기가 굵어진** 것과 같아서 전체 저항이 작아지고 전체 전류가 세져요."
      },
      {
       "type": "mistake",
       "wrong": "병렬연결에서는 각 저항에 흐르는 전류가 언제나 같다.",
       "right": "병렬연결에서는 각 저항에 걸리는 전압이 같다.",
       "why": "전류는 저항이 작은 쪽으로 더 많이 흘러요."
      },
      {
       "type": "exam",
       "text": "각 저항에 **옴의 법칙**을 써서 전류를 구하고, 더해서 전체 전류를 찾는 문제가 나와요."
      }
     ]
    },
    {
     "id": "s2-7-2-l2-c3",
     "title": "전구의 연결 비교",
     "star": 2,
     "blocks": [
      {
       "type": "figure",
       "src": "science/img/s2-7-2-bulbs.svg",
       "alt": "전구 두 개를 직렬연결한 회로와 병렬연결한 회로. 직렬에서는 전구 하나를 빼면 모두 꺼지고, 병렬에서는 하나를 빼도 다른 전구가 켜져 있다",
       "caption": "전구의 직렬연결과 병렬연결"
      },
      {
       "type": "table",
       "head": [
        "비교",
        "직렬연결",
        "병렬연결"
       ],
       "rows": [
        [
         "전구 하나를 빼면",
         "모두 꺼짐",
         "나머지는 켜져 있음"
        ],
        [
         "전구를 더 이으면",
         "모두 어두워짐",
         "밝기가 거의 그대로"
        ]
       ]
      },
      {
       "type": "key",
       "star": true,
       "text": "같은 전지에 같은 전구 두 개를 이으면 ==병렬로 연결한 전구가 더 밝아요==. 전구마다 전지의 전압이 그대로 걸리기 때문이에요."
      },
      {
       "type": "tip",
       "kind": "구분",
       "title": "직렬은 줄, 병렬은 갈래",
       "text": "길이 **하나**면 한 곳만 끊겨도 모두 멈추고, 길이 **여러 갈래**면 다른 길로 흘러요."
      },
      {
       "type": "mistake",
       "wrong": "병렬로 연결한 전구 하나가 꺼지면 다른 전구도 꺼진다.",
       "right": "병렬로 연결한 전구 하나가 꺼져도 다른 전구는 켜져 있다.",
       "why": "다른 갈래로는 전류가 그대로 흘러요."
      },
      {
       "type": "exam",
       "text": "전구 하나를 **뺐을 때** 나머지 전구의 변화를 묻는 문제가 단골이에요."
      }
     ]
    },
    {
     "id": "s2-7-2-l2-c4",
     "title": "생활 속의 직렬과 병렬",
     "star": 2,
     "blocks": [
      {
       "type": "figure",
       "src": "science/img/s2-7-2-home.svg",
       "alt": "가정의 전기 배선. 전등, 텔레비전, 냉장고는 220 V에 병렬로 연결되어 있고, 차단기는 전체와 직렬로 연결되어 있다",
       "caption": "가정에서 전기 기구를 연결하는 방법"
      },
      {
       "type": "key",
       "star": true,
       "text": "가정의 전기 기구는 ==병렬로== 연결해요. 모두 220 V의 전압이 걸리고, 하나를 꺼도 다른 것을 쓸 수 있어요."
      },
      {
       "type": "key",
       "star": true,
       "text": "한꺼번에 많은 기구를 쓰면 ==전체 전류가 세져서== 위험해요. 그래서 센 전류가 흐르면 회로를 끊는 **차단기**를 직렬로 연결해요."
      },
      {
       "type": "tip",
       "kind": "이해",
       "title": "멀티탭도 병렬이에요",
       "text": "멀티탭 하나에 기구를 **많이 꽂으면** 전체 전류가 세져서 뜨거워지고 불이 날 수 있어요."
      },
      {
       "type": "mistake",
       "wrong": "가정의 전기 기구는 직렬로 연결되어 있다.",
       "right": "가정의 전기 기구는 병렬로 연결되어 있다.",
       "why": "직렬이라면 냉장고의 플러그를 뽑을 때 전등도 꺼져야 해요."
      },
      {
       "type": "exam",
       "text": "가정에서 **병렬연결을 하는 까닭**을 고르거나 쓰는 문제가 나와요."
      }
     ]
    }
   ],
   "questions": [
    {
     "id": "s2-7-2-l2-mc01",
     "type": "mc",
     "instruction": "그림은 두 저항 A와 B를 직렬로 연결한 회로예요. B에 흐르는 전류와 ㉠에 알맞은 값을 차례대로 나타낸 것을 고르세요.",
     "text": "",
     "figure": {
      "src": "science/img/s2-7-2-q-series.svg",
      "alt": "저항 A와 B를 직렬연결하고 전체 전압이 6 V인 회로. A에 걸린 전압은 2 V, A에 흐르는 전류는 1 A이고, B에 걸린 전압은 ㉠이다"
     },
     "options": [
      "1 A, 4 V",
      "1 A, 2 V",
      "2 A, 4 V",
      "0.5 A, 6 V",
      "1 A, 8 V"
     ],
     "answer": 0,
     "explanation": "직렬연결에서는 전류가 같으니 B에도 1 A가 흘러요. 전체 6 V 가운데 A에 2 V가 걸렸으니 B에는 4 V가 걸려요.",
     "cardRef": "s2-7-2-l2-c1",
     "star": true
    },
    {
     "id": "s2-7-2-l2-mc02",
     "type": "mc",
     "instruction": "그림의 회로에서 저항 A와 B의 크기를 바르게 비교한 것을 고르세요.",
     "text": "",
     "figure": {
      "src": "science/img/s2-7-2-q-series.svg",
      "alt": "저항 A와 B를 직렬연결하고 전체 전압이 6 V인 회로. A에 걸린 전압은 2 V, A에 흐르는 전류는 1 A이고, B에 걸린 전압은 ㉠이다"
     },
     "options": [
      "B의 저항이 A의 2배이다.",
      "A의 저항이 B의 2배이다.",
      "A와 B의 저항이 같다.",
      "B의 저항이 A의 4배이다.",
      "전체 전류를 몰라서 비교할 수 없다."
     ],
     "answer": 0,
     "explanation": "A는 2 V ÷ 1 A = 2 Ω, B는 4 V ÷ 1 A = 4 Ω이에요. 직렬연결에서는 저항이 큰 쪽에 큰 전압이 걸려요.",
     "cardRef": "s2-7-2-l2-c1",
     "star": true
    },
    {
     "id": "s2-7-2-l2-mc03",
     "type": "mc",
     "instruction": "그림은 두 저항을 전압이 8 V인 전지에 병렬로 연결한 회로예요. ㉠, ㉡, ㉢에 알맞은 값을 차례대로 나타낸 것을 고르세요.",
     "text": "",
     "figure": {
      "src": "science/img/s2-7-2-q-parallel.svg",
      "alt": "2 Ω과 4 Ω의 저항을 8 V인 전지에 병렬연결한 회로. 2 Ω에 흐르는 전류는 ㉠, 4 Ω에 흐르는 전류는 ㉡, 전체 전류는 ㉢이다"
     },
     "options": [
      "4 A, 2 A, 6 A",
      "2 A, 4 A, 6 A",
      "4 A, 4 A, 8 A",
      "4 A, 2 A, 2 A",
      "6 A, 2 A, 4 A"
     ],
     "answer": 0,
     "explanation": "두 저항에 모두 8 V가 걸려요. 8 ÷ 2 = 4 A, 8 ÷ 4 = 2 A이고, 전체 전류는 둘을 더한 6 A예요.",
     "cardRef": "s2-7-2-l2-c2",
     "star": true
    },
    {
     "id": "s2-7-2-l2-mc04",
     "type": "mc",
     "instruction": "그림은 똑같은 전구 A~D를 똑같은 전지에 연결한 회로예요. 이 회로에 대한 <보기>의 설명 가운데 옳은 것만 있는 대로 고른 것을 고르세요.",
     "text": "",
     "figure": {
      "src": "science/img/s2-7-2-q-bulbs.svg",
      "alt": "(가)는 전구 A와 B를 직렬연결한 회로이고, (나)는 전구 C와 D를 병렬연결한 회로이다. 전지는 하나씩이다"
     },
     "statements": [
      "ㄱ. A보다 C가 더 밝다.",
      "ㄴ. (가)에서 A를 빼도 B는 켜져 있다.",
      "ㄷ. (나)에서 C를 빼도 D는 켜져 있다."
     ],
     "options": [
      "ㄱ",
      "ㄴ",
      "ㄱ, ㄷ",
      "ㄴ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
     ],
     "answer": 2,
     "fixedOrder": true,
     "explanation": "(나)는 병렬이라 전구마다 전지의 전압이 모두 걸려 (가)보다 밝아요. ㄴ: (가)는 직렬이라 A를 빼면 B도 꺼져요.",
     "cardRef": "s2-7-2-l2-c3",
     "star": true
    },
    {
     "id": "s2-7-2-l2-mc05",
     "type": "mc",
     "instruction": "그림은 가정의 전기 배선을 간단히 나타낸 거예요. 이에 대한 설명으로 옳은 것을 고르세요.",
     "text": "",
     "figure": {
      "src": "science/img/s2-7-2-q-home.svg",
      "alt": "가정의 전기 배선. 전등, 선풍기, 냉장고가 두 전선 사이에 나란히 연결되어 있고, 차단기는 220 V에서 들어오는 전선에 한 줄로 연결되어 있다"
     },
     "options": [
      "전등을 꺼도 선풍기와 냉장고를 쓸 수 있다.",
      "선풍기에는 전등보다 낮은 전압이 걸린다.",
      "세 전기 기구는 직렬로 연결되어 있다.",
      "전기 기구를 더 연결하면 차단기에 흐르는 전류가 약해진다.",
      "차단기는 전기 기구와 병렬로 연결되어 있다."
     ],
     "answer": 0,
     "explanation": "전기 기구는 병렬로 연결되어 모두 220 V가 걸리고 따로 켜고 끌 수 있어요. 기구를 더 연결하면 전체 전류는 세져요.",
     "cardRef": "s2-7-2-l2-c4",
     "star": true
    },
    {
     "id": "s2-7-2-l2-mc06",
     "type": "mc",
     "instruction": "저항 하나가 연결된 회로에 똑같은 저항을 하나 더 병렬로 연결했어요. 전지의 전압이 일정할 때 일어나는 변화로 옳은 것을 고르세요.",
     "text": "",
     "options": [
      "전체 저항이 작아지고 전체 전류가 세진다.",
      "전체 저항이 커지고 전체 전류가 약해진다.",
      "전체 저항이 작아지고 전체 전류가 약해진다.",
      "전체 저항이 커지고 전체 전류가 세진다.",
      "전체 저항과 전체 전류가 모두 그대로이다."
     ],
     "answer": 0,
     "explanation": "병렬로 이으면 도선이 굵어진 것과 같아서 전체 저항이 작아져요. 그래서 전체 전류가 세져요.",
     "cardRef": "s2-7-2-l2-c2",
     "star": true
    },
    {
     "id": "s2-7-2-l2-mc07",
     "type": "mc",
     "instruction": "멀티탭 하나에 여러 전기 기구를 한꺼번에 꽂아 쓰면 위험한 까닭을 고르세요.",
     "text": "",
     "options": [
      "전체 전류가 세져서 전선이 뜨거워지기 때문",
      "전기 기구마다 걸리는 전압이 커지기 때문",
      "전체 저항이 커져서 전류가 흐르지 않기 때문",
      "전기 기구에 흐르는 전류가 모두 같아지기 때문",
      "전기 기구가 직렬로 연결되기 때문"
     ],
     "answer": 0,
     "explanation": "멀티탭에 꽂은 기구는 병렬로 연결돼요. 많이 꽂을수록 전체 전류가 세져서 전선에 열이 많이 나요.",
     "cardRef": "s2-7-2-l2-c4",
     "star": true
    },
    {
     "id": "s2-7-2-l2-mc08",
     "type": "mc",
     "instruction": "전기 기구를 연결하는 방법이 나머지 넷과 다른 것을 고르세요.",
     "text": "",
     "options": [
      "퓨즈와 보호하려는 전기 기구의 연결",
      "거실 전등과 주방 전등의 연결",
      "멀티탭에 꽂은 선풍기와 텔레비전의 연결",
      "교실의 형광등과 컴퓨터의 연결",
      "거리의 가로등과 가로등의 연결"
     ],
     "answer": 0,
     "explanation": "퓨즈는 센 전류가 흐르면 끊어져 회로 전체를 멈추어야 하니 직렬로 연결해요. 나머지는 따로 켜고 끌 수 있는 병렬이에요.",
     "cardRef": "s2-7-2-l2-c4",
     "star": true
    },
    {
     "id": "s2-7-2-l2-mc09",
     "type": "mc",
     "instruction": "저항 여러 개를 직렬로 연결할 때 모든 저항에서 값이 같은 것을 고르세요.",
     "text": "",
     "options": [
      "저항에 흐르는 전류의 세기",
      "저항에 걸리는 전압",
      "저항의 크기",
      "저항에서 1초 동안 나는 열의 양",
      "저항에 걸린 전압을 전류로 나눈 값"
     ],
     "answer": 0,
     "explanation": "직렬연결은 길이 하나뿐이라 전류가 어디에서나 같아요. 전압은 저항의 크기에 따라 나뉘어 걸려요.",
     "cardRef": "s2-7-2-l2-c1",
     "star": false
    },
    {
     "id": "s2-7-2-l2-ox01",
     "type": "ox",
     "instruction": "맞으면 O, 틀리면 X를 고르세요.",
     "text": "직렬연결한 회로에서는 전류가 첫 번째 저항을 지나면 약해져서 두 번째 저항에는 더 약한 전류가 흐른다.",
     "answer": false,
     "explanation": "전류는 저항에서 써서 없어지지 않아요. 직렬연결에서는 어디에서나 전류가 같아요.",
     "cardRef": "s2-7-2-l2-c1",
     "star": true
    },
    {
     "id": "s2-7-2-l2-ox02",
     "type": "ox",
     "instruction": "맞으면 O, 틀리면 X를 고르세요.",
     "text": "크기가 다른 두 저항을 병렬로 연결하면 저항이 작은 쪽에 더 센 전류가 흐른다.",
     "answer": true,
     "explanation": "두 저항에 걸리는 전압이 같아요. 전압이 같으면 저항이 작을수록 전류가 세요.",
     "cardRef": "s2-7-2-l2-c2",
     "star": true
    },
    {
     "id": "s2-7-2-l2-ox03",
     "type": "ox",
     "instruction": "맞으면 O, 틀리면 X를 고르세요.",
     "text": "똑같은 전구를 직렬로 하나 더 연결하면 전구가 처음보다 밝아진다.",
     "answer": false,
     "explanation": "직렬로 더 이으면 전체 저항이 커지고 전류가 약해져서 전구가 어두워져요.",
     "cardRef": "s2-7-2-l2-c3",
     "star": true
    },
    {
     "id": "s2-7-2-l2-sa01",
     "type": "short",
     "instruction": "빈칸에 알맞은 말을 쓰세요.",
     "text": "가정에서는 전기 기구를 따로 켜고 끌 수 있도록 ___ 연결한다.",
     "answers": [
      "병렬",
      "병렬로"
     ],
     "explanation": "병렬로 연결하면 모든 기구에 220 V가 걸리고, 하나를 꺼도 다른 기구를 쓸 수 있어요.",
     "cardRef": "s2-7-2-l2-c4",
     "star": true
    },
    {
     "id": "s2-7-2-l2-sa02",
     "type": "short",
     "instruction": "빈칸에 알맞은 수를 쓰세요.",
     "text": "두 저항을 직렬로 연결하고 12 V의 전압을 걸었다. 한 저항에 걸린 전압이 5 V이면, 다른 저항에 걸린 전압은 ___ V이다.",
     "answers": [
      "7",
      "7V",
      "7볼트"
     ],
     "explanation": "직렬연결에서는 전체 전압이 나뉘어 걸려요. 12 V − 5 V = 7 V예요.",
     "cardRef": "s2-7-2-l2-c1",
     "star": true
    },
    {
     "id": "s2-7-2-l2-sa03",
     "type": "short",
     "instruction": "빈칸에 알맞은 수를 쓰세요.",
     "text": "병렬로 연결한 두 저항에 각각 0.5 A, 1.5 A의 전류가 흐를 때, 회로 전체에 흐르는 전류는 ___ A이다.",
     "answers": [
      "2",
      "2A",
      "2.0",
      "2.0A",
      "2암페어"
     ],
     "explanation": "병렬연결에서는 각 갈래의 전류를 더하면 전체 전류가 돼요. 0.5 A + 1.5 A = 2 A예요.",
     "cardRef": "s2-7-2-l2-c2",
     "star": true
    }
   ]
  },
  "s2-7-2-l3": {
   "id": "s2-7-2-l3",
   "subject": "science",
   "grade": "중2",
   "book": "과학2",
   "unit": {
    "id": "s2-7",
    "order": 7,
    "title": "전기와 자기"
   },
   "chapter": {
    "id": "s2-7-2",
    "order": 2,
    "title": "전기 회로와 에너지"
   },
   "order": 3,
   "title": "전기 에너지와 전력",
   "goals": [
    "전기 에너지가 여러 에너지로 바뀌는 예를 말할 수 있다.",
    "소비 전력의 뜻을 설명할 수 있다.",
    "전기 에너지를 효율적으로 쓰는 방법을 말할 수 있다."
   ],
   "testPlan": {
    "mc": 3,
    "ox": 1,
    "short": 1
   },
   "review": {
    "status": "reviewed",
    "note": "Claude 작성, Gemini·GPT 검토 (2026-12-28). 부모님이 정한 곳을 고침."
   },
   "cards": [
    {
     "id": "s2-7-2-l3-c1",
     "title": "전기 에너지의 전환",
     "star": 2,
     "blocks": [
      {
       "type": "key",
       "star": true,
       "text": "**전기 에너지**: 전류가 흐를 때 생기는 에너지예요. 단위는 **J(줄)**을 써요."
      },
      {
       "type": "key",
       "star": true,
       "text": "전기 기구는 ==전기 에너지를 다른 에너지로 바꾸어== 써요."
      },
      {
       "type": "figure",
       "src": "science/img/s2-7-2-convert.svg",
       "alt": "전기 에너지가 빛에너지(전등, 텔레비전), 열에너지(전기다리미, 전기밥솥), 운동 에너지(선풍기, 세탁기), 소리 에너지(스피커), 화학 에너지(배터리 충전)로 바뀐다",
       "caption": "전기 에너지의 전환"
      },
      {
       "type": "tip",
       "kind": "이해",
       "title": "쓸모로 찾아요",
       "text": "그 기구를 **왜 쓰는지** 떠올리면 어떤 에너지로 바뀌는지 바로 알 수 있어요."
      },
      {
       "type": "mistake",
       "wrong": "선풍기는 전기 에너지를 모두 운동 에너지로 바꾼다.",
       "right": "선풍기에서는 열에너지와 소리 에너지도 생긴다.",
       "why": "오래 켜 둔 선풍기를 만지면 따뜻해요. 하나의 기구에서 여러 에너지로 바뀌어요."
      },
      {
       "type": "exam",
       "text": "전기 기구와 **주로 바뀌는 에너지**를 짝 짓는 문제가 나와요."
      }
     ]
    },
    {
     "id": "s2-7-2-l3-c2",
     "title": "소비 전력",
     "star": 3,
     "blocks": [
      {
       "type": "key",
       "star": true,
       "text": "**소비 전력**: 전기 기구가 ==1초 동안 쓰는 전기 에너지의 양==이에요. 단위는 **W(와트)**를 써요."
      },
      {
       "type": "formula",
       "text": "1 W = 1초 동안 1 J의 전기 에너지를 쓸 때의 전력",
       "unit": ""
      },
      {
       "type": "figure",
       "src": "science/img/s2-7-2-label.svg",
       "alt": "전기 주전자의 표시. 정격 전압 220 V는 220 V에 연결해 쓰는 제품이라는 뜻이고, 소비 전력 1100 W는 1초마다 1100 J의 전기 에너지를 쓴다는 뜻이다",
       "caption": "전기 기구에 붙어 있는 표시"
      },
      {
       "type": "key",
       "star": true,
       "text": "소비 전력이 클수록 ==같은 시간에 전기 에너지를 더 많이== 써요."
      },
      {
       "type": "tip",
       "kind": "암기",
       "title": "와트는 1초에 몇 줄",
       "text": "**60 W**이면 **1초에 60 J**이에요. 숫자를 그대로 읽으면 돼요."
      },
      {
       "type": "mistake",
       "wrong": "소비 전력이 큰 기구는 언제나 전기 에너지를 더 많이 쓴다.",
       "right": "쓰는 시간까지 함께 보아야 한다.",
       "why": "소비 전력이 작아도 냉장고처럼 하루 종일 켜 두면 많이 쓰게 돼요."
      },
      {
       "type": "exam",
       "text": "표시에 적힌 **220 V와 W의 뜻**을 묻는 문제가 자주 나와요."
      },
      {
       "type": "more",
       "title": "더 알아보기",
       "text": "전기 요금은 '소비 전력 × 사용한 시간'으로 구한 전력량으로 매겨요. 단위로 kWh(킬로와트시)를 써요."
      }
     ]
    },
    {
     "id": "s2-7-2-l3-c3",
     "title": "전기 에너지의 효율적 이용",
     "star": 2,
     "blocks": [
      {
       "type": "figure",
       "src": "science/img/s2-7-2-led.svg",
       "alt": "밝기가 같은 두 전구가 1초 동안 쓰는 전기 에너지. 백열전구는 60 J 가운데 빛이 3 J, 열이 57 J이고, LED 전구는 8 J 가운데 빛이 3 J, 열이 5 J이다",
       "caption": "밝기가 같은 두 전구 비교"
      },
      {
       "type": "key",
       "star": true,
       "text": "백열전구는 전기 에너지가 대부분 열로 바뀌어 버려져요. ==LED 전구는 적은 전기 에너지로 같은 밝기==를 내요."
      },
      {
       "type": "key",
       "star": true,
       "text": "**에너지 소비 효율 등급**은 1~5등급으로 나타내요. ==1등급에 가까울수록 에너지를 효율적으로== 써요."
      },
      {
       "type": "table",
       "head": [
        "방법",
        "까닭"
       ],
       "rows": [
        [
         "쓰지 않는 기구의 플러그 뽑기",
         "꺼 두어도 쓰이는 대기 전력을 줄임"
        ],
        [
         "1등급 제품 고르기",
         "같은 일을 적은 전기 에너지로 함"
        ],
        [
         "LED 전등 쓰기",
         "열로 버려지는 에너지가 적음"
        ]
       ]
      },
      {
       "type": "tip",
       "kind": "이해",
       "title": "버려지는 에너지를 줄여요",
       "text": "효율이 좋다는 것은 **원하는 에너지로 많이** 바뀌고 **버려지는 열이 적다**는 뜻이에요."
      },
      {
       "type": "mistake",
       "wrong": "등급의 숫자가 클수록 효율이 좋다.",
       "right": "1등급이 가장 효율이 좋다.",
       "why": "달리기 등수처럼 숫자가 작을수록 좋아요."
      },
      {
       "type": "exam",
       "text": "두 전구의 **빛과 열의 양을 비교**해 어느 쪽이 효율적인지 고르는 문제가 나와요."
      }
     ]
    }
   ],
   "questions": [
    {
     "id": "s2-7-2-l3-mc01",
     "type": "mc",
     "instruction": "전기 기구와, 전기 에너지가 주로 바뀌는 에너지를 바르게 짝 지은 것을 고르세요.",
     "text": "",
     "options": [
      "전기다리미 - 열에너지",
      "선풍기 - 화학 에너지",
      "스피커 - 빛에너지",
      "전등 - 운동 에너지",
      "세탁기 - 소리 에너지"
     ],
     "answer": 0,
     "explanation": "전기다리미는 뜨거워지는 것이 쓸모예요. 선풍기와 세탁기는 운동, 스피커는 소리, 전등은 빛에너지로 주로 바꿔요.",
     "cardRef": "s2-7-2-l3-c1",
     "star": true
    },
    {
     "id": "s2-7-2-l3-mc02",
     "type": "mc",
     "instruction": "표는 세 전기 기구에 적힌 정격 전압과 소비 전력이에요. 모두 220 V에 연결해 쓸 때에 대한 <보기>의 설명 가운데 옳은 것만 있는 대로 고른 것을 고르세요.",
     "text": "",
     "figure": {
      "src": "science/img/s2-7-2-q-power.svg",
      "alt": "정격 전압이 모두 220 V인 전기 기구의 소비 전력. LED 전등은 20 W, 선풍기는 50 W, 전기다리미는 1200 W이다"
     },
     "statements": [
      "ㄱ. LED 전등은 1초 동안 20 J의 전기 에너지를 쓴다.",
      "ㄴ. 같은 시간 동안 쓰면 전기다리미가 전기 에너지를 가장 많이 쓴다.",
      "ㄷ. 전기다리미는 전기 에너지를 주로 운동 에너지로 바꾼다."
     ],
     "options": [
      "ㄱ",
      "ㄷ",
      "ㄱ, ㄴ",
      "ㄴ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
     ],
     "answer": 2,
     "fixedOrder": true,
     "explanation": "1초에 쓰는 전기 에너지는 전등 20 J, 선풍기 50 J, 전기다리미 1200 J이에요. ㄷ: 전기다리미는 주로 열에너지로 바꿔요.",
     "cardRef": "s2-7-2-l3-c2",
     "star": true
    },
    {
     "id": "s2-7-2-l3-mc03",
     "type": "mc",
     "instruction": "그림은 밝기가 같은 두 전구 (가)와 (나)가 1초 동안 쓰는 전기 에너지예요. 이에 대한 설명으로 옳은 것을 고르세요.",
     "text": "",
     "figure": {
      "src": "science/img/s2-7-2-q-led.svg",
      "alt": "밝기가 같은 두 전구가 1초 동안 쓰는 전기 에너지. (가)는 60 J 가운데 빛이 3 J, 열이 57 J이고, (나)는 8 J 가운데 빛이 3 J, 열이 5 J이다"
     },
     "options": [
      "(나)가 전기 에너지를 더 효율적으로 쓴다.",
      "(가)가 (나)보다 소비 전력이 작다.",
      "(가)에서는 전기 에너지가 대부분 빛에너지로 바뀐다.",
      "(나)는 (가)보다 빛에너지를 더 많이 낸다.",
      "(나)를 켜면 (가)보다 열이 더 많이 난다."
     ],
     "answer": 0,
     "explanation": "빛은 3 J로 같은데 (가)는 60 J, (나)는 8 J을 써요. (나)는 열로 버려지는 에너지가 적어서 효율적이에요.",
     "cardRef": "s2-7-2-l3-c3",
     "star": true
    },
    {
     "id": "s2-7-2-l3-mc04",
     "type": "mc",
     "instruction": "'220 V - 1100 W'라고 적힌 전기 주전자를 220 V에 연결했어요. 이에 대한 설명으로 옳은 것을 고르세요.",
     "text": "",
     "options": [
      "1초 동안 1100 J의 전기 에너지를 쓴다.",
      "1시간 동안 모두 1100 J의 전기 에너지를 쓴다.",
      "1초 동안 220 J의 전기 에너지를 쓴다.",
      "물 1100 g을 끓일 수 있다는 뜻이다.",
      "1100 V의 전압에 연결해야 한다는 뜻이다."
     ],
     "answer": 0,
     "explanation": "소비 전력 1100 W는 1초 동안 1100 J의 전기 에너지를 쓴다는 뜻이에요. 220 V는 연결해 쓰는 전압이에요.",
     "cardRef": "s2-7-2-l3-c2",
     "star": true
    },
    {
     "id": "s2-7-2-l3-mc05",
     "type": "mc",
     "instruction": "전기 에너지가 화학 에너지로 바뀌는 경우를 고르세요.",
     "text": "",
     "options": [
      "휴대 전화의 배터리를 충전한다.",
      "전기밥솥으로 밥을 짓는다.",
      "승강기가 위층으로 올라간다.",
      "이어폰으로 음악을 듣는다.",
      "신호등에 빨간불이 켜진다."
     ],
     "answer": 0,
     "explanation": "배터리를 충전하면 전기 에너지가 화학 에너지로 저장돼요. 쓸 때는 다시 전기 에너지로 바뀌어요.",
     "cardRef": "s2-7-2-l3-c1",
     "star": true
    },
    {
     "id": "s2-7-2-l3-mc06",
     "type": "mc",
     "instruction": "가정에서 전기 에너지를 효율적으로 쓰는 방법으로 알맞지 않은 것을 고르세요.",
     "text": "",
     "options": [
      "에너지 소비 효율 등급이 5등급인 냉장고를 고른다.",
      "쓰지 않는 전기 기구의 플러그를 뽑는다.",
      "백열전구를 LED 전구로 바꾼다.",
      "세탁물을 모아서 한 번에 세탁한다.",
      "빈방의 전등을 끈다."
     ],
     "answer": 0,
     "explanation": "1등급에 가까울수록 같은 일을 하는 데 전기 에너지를 적게 써요. 5등급은 효율이 낮은 제품이에요.",
     "cardRef": "s2-7-2-l3-c3",
     "star": true
    },
    {
     "id": "s2-7-2-l3-mc07",
     "type": "mc",
     "instruction": "소비 전력이 40 W인 선풍기를 10초 동안 켰을 때 쓴 전기 에너지를 고르세요.",
     "text": "",
     "options": [
      "400 J",
      "4 J",
      "40 J",
      "50 J",
      "4000 J"
     ],
     "answer": 0,
     "explanation": "40 W는 1초에 40 J을 쓴다는 뜻이에요. 10초 동안에는 40 J의 10배인 400 J을 써요.",
     "cardRef": "s2-7-2-l3-c2",
     "star": true
    },
    {
     "id": "s2-7-2-l3-mc08",
     "type": "mc",
     "instruction": "텔레비전을 볼 때 일어나는 에너지 전환을 가장 바르게 설명한 것을 고르세요.",
     "text": "",
     "options": [
      "전기 에너지가 빛, 소리, 열에너지로 바뀐다.",
      "전기 에너지가 빛에너지로만 바뀐다.",
      "빛에너지와 소리 에너지가 전기 에너지로 바뀐다.",
      "전기 에너지가 주로 운동 에너지로 바뀐다.",
      "전기 에너지가 바뀌지 않고 그대로 사라진다."
     ],
     "answer": 0,
     "explanation": "화면에서 빛, 스피커에서 소리가 나오고 텔레비전이 따뜻해지기도 해요. 한 기구에서 여러 에너지로 바뀌어요.",
     "cardRef": "s2-7-2-l3-c1",
     "star": false
    },
    {
     "id": "s2-7-2-l3-mc09",
     "type": "mc",
     "instruction": "대기 전력에 대한 설명으로 옳은 것을 고르세요.",
     "text": "",
     "options": [
      "플러그를 꽂아 두기만 해도 쓰이는 전력이다.",
      "전기 기구를 가장 세게 틀 때의 전력이다.",
      "발전소에서 만들어 저장해 둔 전력이다.",
      "플러그를 뽑아 두면 더 커지는 전력이다.",
      "공기 중으로 흘러 나가는 정전기이다."
     ],
     "answer": 0,
     "explanation": "텔레비전이나 전자레인지는 꺼 두어도 조금씩 전기를 써요. 플러그를 뽑으면 대기 전력을 줄일 수 있어요.",
     "cardRef": "s2-7-2-l3-c3",
     "star": true
    },
    {
     "id": "s2-7-2-l3-ox01",
     "type": "ox",
     "instruction": "맞으면 O, 틀리면 X를 고르세요.",
     "text": "소비 전력이 100 W인 기구는 50 W인 기구보다 같은 시간 동안 전기 에너지를 더 많이 쓴다.",
     "answer": true,
     "explanation": "소비 전력은 1초 동안 쓰는 전기 에너지예요. 같은 시간이면 100 W인 기구가 2배를 써요.",
     "cardRef": "s2-7-2-l3-c2",
     "star": true
    },
    {
     "id": "s2-7-2-l3-ox02",
     "type": "ox",
     "instruction": "맞으면 O, 틀리면 X를 고르세요.",
     "text": "에너지 소비 효율 등급은 5등급에 가까울수록 전기 에너지를 효율적으로 쓰는 제품이다.",
     "answer": false,
     "explanation": "1등급에 가까울수록 효율이 좋아요. 같은 일을 적은 전기 에너지로 해요.",
     "cardRef": "s2-7-2-l3-c3",
     "star": true
    },
    {
     "id": "s2-7-2-l3-ox03",
     "type": "ox",
     "instruction": "맞으면 O, 틀리면 X를 고르세요.",
     "text": "세탁기의 통이 돌아갈 때 전기 에너지는 운동 에너지로만 바뀌고 다른 에너지는 생기지 않는다.",
     "answer": false,
     "explanation": "소리도 나고 따뜻해지기도 해요. 소리 에너지와 열에너지도 함께 생겨요.",
     "cardRef": "s2-7-2-l3-c1",
     "star": true
    },
    {
     "id": "s2-7-2-l3-sa01",
     "type": "short",
     "instruction": "빈칸에 알맞은 말을 쓰세요.",
     "text": "전기 기구가 1초 동안 쓰는 전기 에너지의 양을 ___(이)라고 하며, 단위로 W(와트)를 쓴다.",
     "answers": [
      "소비 전력",
      "전력"
     ],
     "explanation": "60 W는 1초 동안 60 J의 전기 에너지를 쓴다는 뜻이에요.",
     "cardRef": "s2-7-2-l3-c2",
     "star": true
    },
    {
     "id": "s2-7-2-l3-sa02",
     "type": "short",
     "instruction": "빈칸에 알맞은 말을 쓰세요.",
     "text": "백열전구는 전기 에너지의 대부분이 ___에너지로 바뀌어 버려지므로 효율이 낮다.",
     "answers": [
      "열",
      "열에너지"
     ],
     "explanation": "백열전구가 뜨거운 것은 전기 에너지가 대부분 열로 바뀌기 때문이에요.",
     "cardRef": "s2-7-2-l3-c3",
     "star": true
    },
    {
     "id": "s2-7-2-l3-sa03",
     "type": "short",
     "instruction": "빈칸에 알맞은 수를 쓰세요.",
     "text": "어떤 전기 기구가 5초 동안 300 J의 전기 에너지를 썼다면, 이 기구의 소비 전력은 ___ W이다.",
     "answers": [
      "60",
      "60W",
      "60와트"
     ],
     "explanation": "1초 동안 쓴 양은 300 J ÷ 5 = 60 J이에요. 그래서 소비 전력은 60 W예요.",
     "cardRef": "s2-7-2-l3-c2",
     "star": true
    }
   ]
  },
  "s2-7-3-l1": {
   "id": "s2-7-3-l1",
   "subject": "science",
   "grade": "중2",
   "book": "과학2",
   "unit": {
    "id": "s2-7",
    "order": 7,
    "title": "전기와 자기"
   },
   "chapter": {
    "id": "s2-7-3",
    "order": 3,
    "title": "전류의 자기 작용"
   },
   "order": 1,
   "title": "자기장과 전류가 만드는 자기장",
   "goals": [
    "자기장의 방향과 세기를 자기력선으로 설명할 수 있다.",
    "코일에 흐르는 전류의 방향을 보고 N극과 S극을 찾을 수 있다.",
    "전류의 세기와 방향에 따른 자기장의 변화를 말할 수 있다."
   ],
   "testPlan": {
    "mc": 3,
    "ox": 1,
    "short": 1
   },
   "review": {
    "status": "reviewed",
    "note": "Claude 작성, Gemini·GPT 검토 (2026-12-28). 부모님이 정한 곳을 고침."
   },
   "cards": [
    {
     "id": "s2-7-3-l1-c1",
     "title": "자기장과 자기력선",
     "star": 2,
     "blocks": [
      {
       "type": "key",
       "star": true,
       "text": "**자기장**: 자석 주위처럼 ==자기력이 작용하는 공간==이에요. 자기장의 방향은 ==나침반의 N극이 가리키는 방향==이에요."
      },
      {
       "type": "figure",
       "src": "science/img/s2-7-3-bar.svg",
       "alt": "막대자석 주위의 자기력선. 자기력선은 N극에서 나와 S극으로 들어가고, 나침반의 N극은 자기력선의 화살표와 같은 쪽을 가리킨다",
       "caption": "막대자석 주위의 자기장"
      },
      {
       "type": "key",
       "star": true,
       "text": "**자기력선**: 자기장의 모습을 선으로 나타낸 거예요. ==N극에서 나와 S극으로== 들어가요."
      },
      {
       "type": "table",
       "head": [
        "자기력선의 특징",
        "뜻"
       ],
       "rows": [
        [
         "촘촘한 곳",
         "자기장이 세다"
        ],
        [
         "듬성듬성한 곳",
         "자기장이 약하다"
        ],
        [
         "서로 만나거나 끊어지지 않음",
         "한 곳의 자기장 방향은 하나"
        ]
       ]
      },
      {
       "type": "tip",
       "kind": "암기",
       "title": "N에서 나와 S로 쏙",
       "text": "**N**극에서 **나**와서 **S**극으로 **쏙** 들어가요."
      },
      {
       "type": "mistake",
       "wrong": "자기력선은 S극에서 나와 N극으로 들어간다.",
       "right": "자기력선은 N극에서 나와 S극으로 들어간다.",
       "why": "나침반의 N극은 자석의 N극에서 밀려나고 S극 쪽으로 끌려가요."
      },
      {
       "type": "exam",
       "text": "자석 둘레의 여러 곳에서 **나침반이 가리키는 방향**을 찾는 문제가 단골이에요."
      }
     ]
    },
    {
     "id": "s2-7-3-l1-c2",
     "title": "코일 주위의 자기장",
     "star": 3,
     "blocks": [
      {
       "type": "key",
       "star": true,
       "text": "도선에 전류가 흐르면 주위에 자기장이 생겨요. 도선을 여러 번 감은 **코일**에 전류가 흐르면 ==막대자석과 비슷한 자기장==이 생겨요."
      },
      {
       "type": "figure",
       "src": "science/img/s2-7-3-coil.svg",
       "alt": "전류가 흐르는 코일. 앞쪽 도선에서 전류가 위로 흐르면 코일의 왼쪽이 N극, 오른쪽이 S극이 되고, 막대자석과 비슷한 자기장이 생긴다",
       "caption": "전류가 흐르는 코일 주위의 자기장"
      },
      {
       "type": "key",
       "star": true,
       "text": "**오른손**의 네 손가락을 전류의 방향으로 감아쥐면 ==엄지손가락이 가리키는 쪽이 N극==이에요."
      },
      {
       "type": "table",
       "head": [
        "바꾸는 것",
        "자기장의 변화"
       ],
       "rows": [
        [
         "전류의 방향을 반대로",
         "N극과 S극이 서로 바뀜"
        ],
        [
         "전류를 세게",
         "자기장이 세짐"
        ],
        [
         "감은 수를 많게",
         "자기장이 세짐"
        ]
       ]
      },
      {
       "type": "tip",
       "kind": "이해",
       "title": "앞쪽 전류만 보면 돼요",
       "text": "코일의 **앞쪽 도선**에서 전류가 위로 흐르는지 아래로 흐르는지 먼저 보고, 오른손을 그대로 감아쥐세요."
      },
      {
       "type": "mistake",
       "wrong": "코일에 흐르는 전류를 세게 하면 N극과 S극이 바뀐다.",
       "right": "전류의 방향을 바꾸어야 N극과 S극이 바뀐다.",
       "why": "전류의 세기는 자기장의 세기만 바꿔요."
      },
      {
       "type": "exam",
       "text": "코일의 전류 방향을 보고 **N극이 어느 쪽인지** 찾는 문제가 거의 꼭 나와요."
      },
      {
       "type": "more",
       "title": "더 알아보기",
       "text": "곧은 도선에 전류가 흐르면 도선을 중심으로 동그란 모양의 자기장이 생겨요."
      }
     ]
    },
    {
     "id": "s2-7-3-l1-c3",
     "title": "전자석",
     "star": 2,
     "blocks": [
      {
       "type": "key",
       "star": true,
       "text": "**전자석**: 코일 속에 ==철심을 넣어== 만든 자석이에요. 전류가 흐를 때만 자석이 돼요."
      },
      {
       "type": "figure",
       "src": "science/img/s2-7-3-emag.svg",
       "alt": "전류의 세기가 같은 두 전자석. 감은 수가 적은 전자석에는 클립이 적게, 감은 수가 많은 전자석에는 클립이 많이 붙는다",
       "caption": "감은 수가 다른 전자석"
      },
      {
       "type": "table",
       "head": [
        "비교",
        "막대자석",
        "전자석"
       ],
       "rows": [
        [
         "자석의 성질",
         "늘 있음",
         "전류가 흐를 때만"
        ],
        [
         "세기",
         "바꾸기 어려움",
         "전류나 감은 수로 바꿈"
        ],
        [
         "극",
         "정해져 있음",
         "전류의 방향으로 바꿈"
        ]
       ]
      },
      {
       "type": "key",
       "star": true,
       "text": "전자석 기중기, 자기 부상 열차, 스피커, 자기 공명 영상(MRI) 장치 등에 써요."
      },
      {
       "type": "tip",
       "kind": "이해",
       "title": "켜고 끌 수 있는 자석",
       "text": "전자석 기중기는 전류를 흘려 고철을 **붙이고**, 전류를 끊어 **내려놓아요**."
      },
      {
       "type": "mistake",
       "wrong": "전자석은 전류를 끊어도 센 자석이다.",
       "right": "전자석은 전류를 끊으면 자석의 성질을 거의 잃는다.",
       "why": "전류가 만들던 자기장이 사라지기 때문이에요."
      },
      {
       "type": "exam",
       "text": "실험 결과 표에서 **한 가지만 다른 두 줄**을 골라 비교하는 문제가 나와요."
      }
     ]
    }
   ],
   "questions": [
    {
     "id": "s2-7-3-l1-mc01",
     "type": "mc",
     "instruction": "그림의 점 A~D에 나침반을 놓았을 때, 나침반의 N극이 가리키는 방향이 오른쪽인 곳을 모두 고른 것을 고르세요. (지구 자기장은 생각하지 않아요.)",
     "text": "",
     "figure": {
      "src": "science/img/s2-7-3-q-bar.svg",
      "alt": "가운데에 왼쪽이 N극, 오른쪽이 S극인 막대자석이 있다. 점 A는 자석의 위쪽 가운데, B는 N극의 왼쪽, C는 S극의 오른쪽, D는 자석의 아래쪽 가운데에 있다"
     },
     "options": [
      "A, D",
      "B, C",
      "A, B",
      "C, D",
      "A, B, C, D"
     ],
     "answer": 0,
     "explanation": "자기력선은 N극에서 나와 S극으로 들어가요. 자석 위와 아래의 A와 D에서는 오른쪽, 양 끝의 B와 C에서는 왼쪽이에요.",
     "cardRef": "s2-7-3-l1-c1",
     "star": true
    },
    {
     "id": "s2-7-3-l1-mc02",
     "type": "mc",
     "instruction": "그림은 마주 보는 두 자석의 극 사이에 생긴 자기력선이에요. ㉠과 ㉡의 극, 두 극 사이에 작용하는 힘을 차례대로 나타낸 것을 고르세요.",
     "text": "",
     "figure": {
      "src": "science/img/s2-7-3-q-poles.svg",
      "alt": "두 자석의 극 ㉠과 ㉡이 마주 보고 있다. 자기력선의 화살표는 ㉠에서 나와 ㉡으로 들어간다"
     },
     "options": [
      "N극, S극, 끌어당기는 힘",
      "S극, N극, 끌어당기는 힘",
      "N극, N극, 밀어내는 힘",
      "S극, S극, 밀어내는 힘",
      "N극, S극, 밀어내는 힘"
     ],
     "answer": 0,
     "explanation": "자기력선이 나오는 ㉠이 N극, 들어가는 ㉡이 S극이에요. 다른 극끼리는 서로 끌어당겨요.",
     "cardRef": "s2-7-3-l1-c1",
     "star": true
    },
    {
     "id": "s2-7-3-l1-mc03",
     "type": "mc",
     "instruction": "그림은 전류가 흐르는 코일이에요. 화살표는 코일의 앞쪽에서 전류가 흐르는 방향이에요. 이 코일에 대한 <보기>의 설명 가운데 옳은 것만 있는 대로 고른 것을 고르세요.",
     "text": "",
     "figure": {
      "src": "science/img/s2-7-3-q-coil.svg",
      "alt": "전지에 연결한 코일. 코일의 앞쪽 도선에서 전류가 아래로 흐른다. 점 A는 코일의 왼쪽 끝 바깥, 점 B는 오른쪽 끝 바깥에 있다"
     },
     "statements": [
      "ㄱ. 코일의 오른쪽 끝이 N극이 된다.",
      "ㄴ. B에 놓은 나침반의 N극은 왼쪽을 가리킨다.",
      "ㄷ. 전지의 두 극을 바꾸어 연결하면 코일의 N극과 S극이 바뀐다."
     ],
     "options": [
      "ㄱ",
      "ㄴ",
      "ㄱ, ㄷ",
      "ㄴ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
     ],
     "answer": 2,
     "fixedOrder": true,
     "explanation": "오른손으로 감아쥐면 엄지가 오른쪽을 가리켜 B 쪽이 N극이에요. 전지를 반대로 연결하면 극도 바뀌어요. ㄴ: B에서는 오른쪽을 가리켜요.",
     "cardRef": "s2-7-3-l1-c2",
     "star": true
    },
    {
     "id": "s2-7-3-l1-mc04",
     "type": "mc",
     "instruction": "표는 전자석의 조건을 바꾸면서 붙은 클립의 수를 센 결과예요. 전류의 세기가 자석의 세기에 주는 영향을 알아보려면 비교해야 하는 두 전자석을 고르세요.",
     "text": "",
     "figure": {
      "src": "science/img/s2-7-3-q-emag.svg",
      "alt": "전자석 실험 결과 표. (가)는 1 A, 50회에 클립 4개, (나)는 2 A, 50회에 클립 8개, (다)는 2 A, 100회에 클립 16개가 붙었다"
     },
     "options": [
      "(가)와 (나)",
      "(가)와 (다)",
      "(나)와 (다)",
      "(가), (나), (다) 모두",
      "비교할 수 있는 것이 없다."
     ],
     "answer": 0,
     "explanation": "알아보려는 전류의 세기만 다르고 감은 수는 50회로 같은 (가)와 (나)를 비교해야 해요.",
     "cardRef": "s2-7-3-l1-c3",
     "star": true
    },
    {
     "id": "s2-7-3-l1-mc05",
     "type": "mc",
     "instruction": "표의 결과로 알 수 있는 사실로 옳은 것을 고르세요. (다른 조건은 모두 같아요.)",
     "text": "",
     "figure": {
      "src": "science/img/s2-7-3-q-emag.svg",
      "alt": "전자석 실험 결과 표. (가)는 1 A, 50회에 클립 4개, (나)는 2 A, 50회에 클립 8개, (다)는 2 A, 100회에 클립 16개가 붙었다"
     },
     "options": [
      "감은 수가 많을수록 전자석의 세기가 세다.",
      "감은 수가 많을수록 전자석의 세기가 약하다.",
      "전류가 셀수록 전자석의 세기가 약하다.",
      "전자석의 세기는 전류의 세기와 관계없다.",
      "전류의 방향을 바꾸면 전자석의 세기가 2배가 된다."
     ],
     "answer": 0,
     "explanation": "전류가 2 A로 같은 (나)와 (다)를 비교하면, 감은 수가 많은 (다)에 클립이 더 많이 붙었어요.",
     "cardRef": "s2-7-3-l1-c3",
     "star": true
    },
    {
     "id": "s2-7-3-l1-mc06",
     "type": "mc",
     "instruction": "자석 주위에 그린 자기력선의 특징이 아닌 것을 고르세요.",
     "text": "",
     "options": [
      "두 자기력선이 서로 만나 엇갈리는 곳이 있다.",
      "N극에서 나와 S극으로 들어간다.",
      "촘촘할수록 자기장이 세다.",
      "자석의 양 극 근처에서 가장 촘촘하다.",
      "나침반의 N극이 가리키는 방향을 이은 선이다."
     ],
     "answer": 0,
     "explanation": "한 곳에서 자기장의 방향은 하나뿐이에요. 그래서 자기력선은 서로 만나거나 엇갈리지 않아요.",
     "cardRef": "s2-7-3-l1-c1",
     "star": true
    },
    {
     "id": "s2-7-3-l1-mc07",
     "type": "mc",
     "instruction": "전류가 흐르는 코일의 N극과 S극을 서로 바꾸는 방법으로 옳은 것을 고르세요.",
     "text": "",
     "options": [
      "코일에 흐르는 전류의 방향을 반대로 한다.",
      "코일에 흐르는 전류를 더 세게 한다.",
      "코일의 감은 수를 늘린다.",
      "코일 속에 철심을 넣는다.",
      "코일에 흐르는 전류를 끊는다."
     ],
     "answer": 0,
     "explanation": "극은 전류의 방향에 따라 정해져요. 전류의 세기, 감은 수, 철심은 자기장의 세기만 바꿔요.",
     "cardRef": "s2-7-3-l1-c2",
     "star": true
    },
    {
     "id": "s2-7-3-l1-mc08",
     "type": "mc",
     "instruction": "전자석이 막대자석과 다른 점으로 옳은 것을 고르세요.",
     "text": "",
     "options": [
      "전류를 끊으면 자석의 성질을 거의 잃는다.",
      "N극만 있고 S극은 없다.",
      "철로 된 물체를 끌어당기지 못한다.",
      "자석의 세기를 바꿀 수 없다.",
      "주위에 자기장이 생기지 않는다."
     ],
     "answer": 0,
     "explanation": "전자석은 전류가 흐를 때만 자석이 돼요. 그래서 고철을 붙였다가 내려놓는 기중기에 쓸 수 있어요.",
     "cardRef": "s2-7-3-l1-c3",
     "star": true
    },
    {
     "id": "s2-7-3-l1-mc09",
     "type": "mc",
     "instruction": "전자석을 이용한 예가 아닌 것을 고르세요.",
     "text": "",
     "options": [
      "북쪽을 찾는 나침반",
      "고철을 옮기는 기중기",
      "자기 부상 열차",
      "소리를 내는 스피커",
      "몸속을 찍는 자기 공명 영상(MRI) 장치"
     ],
     "answer": 0,
     "explanation": "나침반의 바늘은 전류 없이도 늘 자석이에요. 나머지는 코일에 전류를 흘려 만든 자석을 이용해요.",
     "cardRef": "s2-7-3-l1-c3",
     "star": false
    },
    {
     "id": "s2-7-3-l1-ox01",
     "type": "ox",
     "instruction": "맞으면 O, 틀리면 X를 고르세요.",
     "text": "막대자석 주위에서 자기력선이 촘촘한 곳일수록 자기장이 약하다.",
     "answer": false,
     "explanation": "자기력선이 촘촘할수록 자기장이 세요. 자석의 양 극 근처가 가장 촘촘해요.",
     "cardRef": "s2-7-3-l1-c1",
     "star": true
    },
    {
     "id": "s2-7-3-l1-ox02",
     "type": "ox",
     "instruction": "맞으면 O, 틀리면 X를 고르세요.",
     "text": "코일에 흐르는 전류가 셀수록 코일 주위의 자기장이 세다.",
     "answer": true,
     "explanation": "전류가 셀수록, 같은 길이에 많이 감을수록 자기장이 세요.",
     "cardRef": "s2-7-3-l1-c2",
     "star": true
    },
    {
     "id": "s2-7-3-l1-ox03",
     "type": "ox",
     "instruction": "맞으면 O, 틀리면 X를 고르세요.",
     "text": "전자석에서 N극과 S극의 위치는 한 번 만들면 바꿀 수 없다.",
     "answer": false,
     "explanation": "전류의 방향을 반대로 하면 N극과 S극이 서로 바뀌어요.",
     "cardRef": "s2-7-3-l1-c3",
     "star": true
    },
    {
     "id": "s2-7-3-l1-sa01",
     "type": "short",
     "instruction": "빈칸에 알맞은 말을 쓰세요.",
     "text": "자석 주위처럼 자기력이 작용하는 공간을 ___(이)라고 한다.",
     "answers": [
      "자기장"
     ],
     "explanation": "자기장의 방향은 나침반의 N극이 가리키는 방향이에요.",
     "cardRef": "s2-7-3-l1-c1",
     "star": true
    },
    {
     "id": "s2-7-3-l1-sa02",
     "type": "short",
     "instruction": "빈칸에 알맞은 말을 쓰세요.",
     "text": "오른손의 네 손가락을 코일에 흐르는 전류의 방향으로 감아쥘 때, 엄지손가락이 가리키는 쪽은 코일의 ___극이다.",
     "answers": [
      "N",
      "N극",
      "엔",
      "엔극"
     ],
     "explanation": "엄지가 가리키는 쪽이 N극이고, 그 반대쪽이 S극이에요.",
     "cardRef": "s2-7-3-l1-c2",
     "star": true
    },
    {
     "id": "s2-7-3-l1-sa03",
     "type": "short",
     "instruction": "빈칸에 알맞은 말을 쓰세요.",
     "text": "코일 속에 철심을 넣어, 전류가 흐를 때만 자석이 되게 만든 것을 ___(이)라고 한다.",
     "answers": [
      "전자석"
     ],
     "explanation": "철심을 넣으면 코일만 있을 때보다 자기장이 훨씬 세져요.",
     "cardRef": "s2-7-3-l1-c3",
     "star": true
    }
   ]
  },
  "s2-7-3-l2": {
   "id": "s2-7-3-l2",
   "subject": "science",
   "grade": "중2",
   "book": "과학2",
   "unit": {
    "id": "s2-7",
    "order": 7,
    "title": "전기와 자기"
   },
   "chapter": {
    "id": "s2-7-3",
    "order": 3,
    "title": "전류의 자기 작용"
   },
   "order": 2,
   "title": "자기장 속 전류가 받는 힘과 전동기",
   "goals": [
    "전류가 흐르는 도선이 자기장에서 받는 힘의 방향을 찾을 수 있다.",
    "힘의 크기와 방향을 바꾸는 방법을 말할 수 있다.",
    "전동기가 회전하는 원리를 설명할 수 있다."
   ],
   "testPlan": {
    "mc": 3,
    "ox": 1,
    "short": 1
   },
   "review": {
    "status": "reviewed",
    "note": "Claude 작성, Gemini·GPT 검토 (2026-12-28). 부모님이 정한 곳을 고침."
   },
   "cards": [
    {
     "id": "s2-7-3-l2-c1",
     "title": "힘의 방향",
     "star": 3,
     "blocks": [
      {
       "type": "key",
       "star": true,
       "text": "자기장 속에 놓인 도선에 전류가 흐르면 ==도선이 힘을 받아요==. 이 힘을 **자기력**이라고 해요."
      },
      {
       "type": "figure",
       "src": "science/img/s2-7-3-force.svg",
       "alt": "위쪽 N극과 아래쪽 S극 사이의 자기장은 아래로 향한다. 전류가 앞에서 뒤로 흐르면 도선은 왼쪽으로 힘을 받는다. 오른손의 네 손가락은 자기장, 엄지는 전류, 손바닥이 향하는 쪽은 힘의 방향이다",
       "caption": "힘의 방향을 찾는 오른손"
      },
      {
       "type": "table",
       "head": [
        "오른손",
        "나타내는 것"
       ],
       "rows": [
        [
         "엄지손가락",
         "전류의 방향"
        ],
        [
         "네 손가락",
         "자기장의 방향 (N극 → S극)"
        ],
        [
         "손바닥이 향하는 쪽",
         "힘의 방향"
        ]
       ]
      },
      {
       "type": "key",
       "star": true,
       "text": "힘의 방향은 ==전류와 자기장의 방향에 모두 수직==이에요."
      },
      {
       "type": "tip",
       "kind": "암기",
       "title": "엄지 전류, 손바닥 힘",
       "text": "엄지는 하나니까 **한 줄기 전류**, 네 손가락은 여러 개니까 **여러 줄기 자기력선**, 손바닥은 **미는 힘**이에요."
      },
      {
       "type": "mistake",
       "wrong": "도선은 전류가 흐르는 방향으로 힘을 받는다.",
       "right": "도선은 전류와 자기장에 모두 수직인 방향으로 힘을 받는다.",
       "why": "그림에서 전류는 앞뒤, 자기장은 위아래, 힘은 왼쪽이에요."
      },
      {
       "type": "exam",
       "text": "자석의 극과 전류의 방향을 주고 **도선이 움직이는 방향**을 묻는 문제가 거의 꼭 나와요."
      }
     ]
    },
    {
     "id": "s2-7-3-l2-c2",
     "title": "힘의 방향과 크기 바꾸기",
     "star": 2,
     "blocks": [
      {
       "type": "table",
       "head": [
        "바꾸는 것",
        "힘의 방향"
       ],
       "rows": [
        [
         "전류의 방향만",
         "반대로 바뀜"
        ],
        [
         "자석의 극만",
         "반대로 바뀜"
        ],
        [
         "둘 다",
         "그대로"
        ]
       ]
      },
      {
       "type": "key",
       "star": true,
       "text": "힘의 크기는 ==전류가 셀수록, 자기장이 셀수록== 커요."
      },
      {
       "type": "figure",
       "src": "science/img/s2-7-3-angle.svg",
       "alt": "전류와 자기장이 서로 수직이면 힘이 가장 크고, 비스듬하면 작아지고, 서로 나란하면 힘을 받지 않는다",
       "caption": "전류와 자기장이 이루는 각"
      },
      {
       "type": "key",
       "star": true,
       "text": "전류와 자기장이 ==서로 수직일 때 힘이 가장 크고==, 나란하면 힘을 받지 않아요."
      },
      {
       "type": "tip",
       "kind": "이해",
       "title": "두 번 뒤집으면 제자리",
       "text": "하나를 바꾸면 힘이 **반대**, 둘을 바꾸면 반대의 반대라서 **그대로**예요."
      },
      {
       "type": "mistake",
       "wrong": "전류를 세게 하면 힘의 방향이 바뀐다.",
       "right": "전류를 세게 하면 힘이 커진다.",
       "why": "방향을 바꾸려면 전류의 방향이나 자석의 극을 바꾸어야 해요."
      },
      {
       "type": "exam",
       "text": "전류의 방향과 자석의 극을 **하나만, 또는 둘 다** 바꿀 때를 비교하는 문제가 나와요."
      }
     ]
    },
    {
     "id": "s2-7-3-l2-c3",
     "title": "전동기",
     "star": 3,
     "blocks": [
      {
       "type": "key",
       "star": true,
       "text": "**전동기**: 자기장 속에서 전류가 흐르는 코일이 받는 힘으로 회전하는 장치예요. ==전기 에너지를 운동 에너지로== 바꿔요."
      },
      {
       "type": "figure",
       "src": "science/img/s2-7-3-motor.svg",
       "alt": "왼쪽 N극과 오른쪽 S극 사이에 놓인 코일 ABCD. AB 부분은 아래쪽, CD 부분은 위쪽으로 힘을 받아 코일이 돈다. 코일의 끝은 정류자에 이어져 있다",
       "caption": "전동기의 구조와 원리"
      },
      {
       "type": "key",
       "star": true,
       "text": "코일의 두 옆면에는 전류가 서로 반대로 흘러요. 그래서 ==서로 반대 방향으로 힘을 받아 코일이 돌아요==."
      },
      {
       "type": "key",
       "star": true,
       "text": "**정류자**: 코일이 반 바퀴 돌 때마다 전류의 방향을 바꾸어, 코일이 ==한 방향으로 계속 돌게== 해요."
      },
      {
       "type": "key",
       "star": true,
       "text": "이용: 선풍기, 세탁기, 승강기, 전기 자동차"
      },
      {
       "type": "tip",
       "kind": "이해",
       "title": "시소처럼 돌아요",
       "text": "한쪽은 **위로**, 다른 쪽은 **아래로** 밀면 가운데를 축으로 빙글 돌아요."
      },
      {
       "type": "mistake",
       "wrong": "전동기는 운동 에너지를 전기 에너지로 바꾼다.",
       "right": "전동기는 전기 에너지를 운동 에너지로 바꾼다.",
       "why": "전기를 넣어 주면 도는 장치예요."
      },
      {
       "type": "exam",
       "text": "코일의 **AB, CD 부분이 받는 힘**과 도는 방향을 묻는 문제가 자주 나와요."
      }
     ]
    }
   ],
   "questions": [
    {
     "id": "s2-7-3-l2-mc01",
     "type": "mc",
     "instruction": "그림처럼 두 자극 사이에 놓인 도선에 앞에서 뒤로 전류가 흘러요. 자기장의 방향과 도선이 받는 힘의 방향을 차례대로 나타낸 것을 고르세요.",
     "text": "",
     "figure": {
      "src": "science/img/s2-7-3-q-force.svg",
      "alt": "위쪽 자석은 N극, 아래쪽 자석은 S극이다. 두 극 사이에 놓인 도선에 앞에서 뒤로 전류가 흐른다. 도선에서 왼쪽 화살표가 ㉠, 오른쪽 화살표가 ㉡이다"
     },
     "options": [
      "아래쪽, ㉠",
      "아래쪽, ㉡",
      "위쪽, ㉠",
      "위쪽, ㉡",
      "뒤쪽, ㉠"
     ],
     "answer": 0,
     "explanation": "자기장은 N극에서 S극 쪽인 아래로 향해요. 네 손가락을 아래로, 엄지를 뒤로 향하면 손바닥은 왼쪽인 ㉠을 향해요.",
     "cardRef": "s2-7-3-l2-c1",
     "star": true
    },
    {
     "id": "s2-7-3-l2-mc02",
     "type": "mc",
     "instruction": "그림의 장치에서 도선이 ㉡ 쪽으로 힘을 받게 하는 방법으로 옳은 것을 고르세요.",
     "text": "",
     "figure": {
      "src": "science/img/s2-7-3-q-force.svg",
      "alt": "위쪽 자석은 N극, 아래쪽 자석은 S극이다. 두 극 사이에 놓인 도선에 앞에서 뒤로 전류가 흐른다. 도선에서 왼쪽 화살표가 ㉠, 오른쪽 화살표가 ㉡이다"
     },
     "options": [
      "전류의 방향만 반대로 한다.",
      "전류의 방향과 자석의 두 극을 모두 반대로 한다.",
      "전류의 세기를 2배로 한다.",
      "더 센 자석으로 바꾼다.",
      "전류를 흐르지 않게 한다."
     ],
     "answer": 0,
     "explanation": "지금은 ㉠ 쪽으로 힘을 받아요. 하나만 바꾸면 힘이 반대가 되고, 둘 다 바꾸면 처음과 같아요.",
     "cardRef": "s2-7-3-l2-c2",
     "star": true
    },
    {
     "id": "s2-7-3-l2-mc03",
     "type": "mc",
     "instruction": "그림의 도선 (가), (나), (다)에는 같은 세기의 전류가 흘러요. 도선이 받는 힘의 크기를 바르게 비교한 것을 고르세요. (자석의 세기와 자기장 속에 놓인 도선의 길이는 같아요.)",
     "text": "",
     "figure": {
      "src": "science/img/s2-7-3-q-angle.svg",
      "alt": "왼쪽 N극, 오른쪽 S극 사이의 자기장은 오른쪽으로 향한다. (가)는 전류가 자기장과 수직, (나)는 비스듬하고, (다)는 나란하다"
     },
     "options": [
      "(가)가 가장 크고, (다)는 힘을 받지 않는다.",
      "(다)가 가장 크고, (가)는 힘을 받지 않는다.",
      "(나)가 가장 크고, (가)와 (다)는 같다.",
      "세 도선이 받는 힘의 크기가 모두 같다.",
      "세 도선 모두 힘을 받지 않는다."
     ],
     "answer": 0,
     "explanation": "전류와 자기장이 수직인 (가)에서 가장 크고, 비스듬한 (나)는 그보다 작아요. 나란한 (다)는 힘을 받지 않아요.",
     "cardRef": "s2-7-3-l2-c2",
     "star": true
    },
    {
     "id": "s2-7-3-l2-mc04",
     "type": "mc",
     "instruction": "그림은 전동기의 구조예요. 전류는 D → C → B → A로 흘러요. <보기>의 설명 가운데 옳은 것만 있는 대로 고른 것을 고르세요.",
     "text": "",
     "figure": {
      "src": "science/img/s2-7-3-q-motor.svg",
      "alt": "왼쪽 N극과 오른쪽 S극 사이에 놓인 전동기의 코일 ABCD. 전류는 D에서 C, B를 지나 A로 흐른다. 코일의 끝은 정류자에 이어져 있다"
     },
     "statements": [
      "ㄱ. AB 부분은 위쪽으로 힘을 받는다.",
      "ㄴ. CD 부분은 아래쪽으로 힘을 받는다.",
      "ㄷ. AB와 CD가 받는 힘의 방향이 같아서 코일은 돌지 않는다."
     ],
     "options": [
      "ㄱ",
      "ㄷ",
      "ㄱ, ㄴ",
      "ㄴ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
     ],
     "answer": 2,
     "fixedOrder": true,
     "explanation": "카드 그림과 전류가 반대라서 힘도 반대예요. AB는 뒤에서 앞으로 흘러 위쪽, CD는 앞에서 뒤로 흘러 아래쪽으로 힘을 받아요. ㄷ: 힘이 서로 반대라서 코일이 돌아요.",
     "cardRef": "s2-7-3-l2-c3",
     "star": true
    },
    {
     "id": "s2-7-3-l2-mc05",
     "type": "mc",
     "instruction": "그림의 순간에 코일의 BC 부분이 받는 힘에 대한 설명으로 옳은 것을 고르세요.",
     "text": "",
     "figure": {
      "src": "science/img/s2-7-3-q-motor.svg",
      "alt": "왼쪽 N극과 오른쪽 S극 사이에 놓인 전동기의 코일 ABCD. 전류는 D에서 C, B를 지나 A로 흐른다. 코일의 끝은 정류자에 이어져 있다"
     },
     "options": [
      "전류가 자기장과 나란하여 힘을 받지 않는다.",
      "전류가 자기장과 수직이어서 가장 큰 힘을 받는다.",
      "AB 부분과 같은 방향으로 힘을 받는다.",
      "N극 쪽으로 힘을 받는다.",
      "정류자가 있어서 위쪽으로 힘을 받는다."
     ],
     "answer": 0,
     "explanation": "자기장은 N극에서 S극 쪽인 오른쪽, BC의 전류는 왼쪽으로 흘러 서로 나란해요. 나란하면 힘을 받지 않아요.",
     "cardRef": "s2-7-3-l2-c3",
     "star": true
    },
    {
     "id": "s2-7-3-l2-mc06",
     "type": "mc",
     "instruction": "전동기에서 정류자가 하는 일로 옳은 것을 고르세요.",
     "text": "",
     "options": [
      "코일이 반 바퀴 돌 때마다 전류의 방향을 바꾼다.",
      "코일이 반 바퀴 돌 때마다 자석의 극을 바꾼다.",
      "전지의 전압을 더 크게 만든다.",
      "코일의 감은 수를 늘린다.",
      "코일이 돌지 않도록 멈추게 한다."
     ],
     "answer": 0,
     "explanation": "전류의 방향이 바뀌지 않으면 코일은 반 바퀴마다 반대로 힘을 받아 계속 돌지 못해요.",
     "cardRef": "s2-7-3-l2-c3",
     "star": true
    },
    {
     "id": "s2-7-3-l2-mc07",
     "type": "mc",
     "instruction": "전동기의 코일이 더 빠르게 돌게 하는 방법으로 알맞은 것을 고르세요.",
     "text": "",
     "options": [
      "코일에 더 센 전류를 흐르게 한다.",
      "코일에 흐르는 전류의 방향만 바꾼다.",
      "더 약한 자석으로 바꾼다.",
      "자석을 코일에서 멀리 떨어뜨린다.",
      "전지의 두 극을 바꾸어 연결한다."
     ],
     "answer": 0,
     "explanation": "전류가 셀수록, 자기장이 셀수록 코일이 받는 힘이 커져요. 전류의 방향이나 전지의 극을 바꾸면 도는 방향만 바뀌어요.",
     "cardRef": "s2-7-3-l2-c2",
     "star": true
    },
    {
     "id": "s2-7-3-l2-mc08",
     "type": "mc",
     "instruction": "전동기를 이용한 기구끼리 짝 지은 것을 고르세요.",
     "text": "",
     "options": [
      "선풍기, 세탁기",
      "선풍기, 전기다리미",
      "백열전구, 세탁기",
      "전기밥솥, 전기장판",
      "나침반, 전기 자동차"
     ],
     "answer": 0,
     "explanation": "전동기는 전기 에너지를 운동 에너지로 바꿔요. 날개나 통이 도는 선풍기와 세탁기에 들어 있어요.",
     "cardRef": "s2-7-3-l2-c3",
     "star": true
    },
    {
     "id": "s2-7-3-l2-mc09",
     "type": "mc",
     "instruction": "자기장 속에서 전류가 흐르는 도선이 받는 힘을 오른손으로 찾을 때, 손의 각 부분이 나타내는 것을 바르게 짝 지은 것을 고르세요.",
     "text": "",
     "options": [
      "엄지손가락 - 전류의 방향",
      "네 손가락 - 힘의 방향",
      "손바닥이 향하는 쪽 - 전류의 방향",
      "엄지손가락 - 자기장의 방향",
      "손등이 향하는 쪽 - 자기장의 방향"
     ],
     "answer": 0,
     "explanation": "엄지는 전류, 네 손가락은 자기장, 손바닥이 향하는 쪽은 힘의 방향이에요.",
     "cardRef": "s2-7-3-l2-c1",
     "star": false
    },
    {
     "id": "s2-7-3-l2-ox01",
     "type": "ox",
     "instruction": "맞으면 O, 틀리면 X를 고르세요.",
     "text": "전류의 방향과 자기장의 방향을 모두 반대로 바꾸면 도선이 받는 힘의 방향은 그대로이다.",
     "answer": true,
     "explanation": "하나를 바꾸면 힘이 반대가 되고, 나머지 하나까지 바꾸면 다시 처음 방향이 돼요.",
     "cardRef": "s2-7-3-l2-c2",
     "star": true
    },
    {
     "id": "s2-7-3-l2-ox02",
     "type": "ox",
     "instruction": "맞으면 O, 틀리면 X를 고르세요.",
     "text": "자기장 속에 놓인 도선은 전류가 흐르지 않아도 힘을 받는다.",
     "answer": false,
     "explanation": "구리 도선은 전류가 흐를 때만 힘을 받아요. 전류를 끊으면 힘도 사라져요.",
     "cardRef": "s2-7-3-l2-c1",
     "star": true
    },
    {
     "id": "s2-7-3-l2-ox03",
     "type": "ox",
     "instruction": "맞으면 O, 틀리면 X를 고르세요.",
     "text": "전동기는 운동 에너지를 전기 에너지로 바꾸는 장치이다.",
     "answer": false,
     "explanation": "전동기는 전기 에너지를 운동 에너지로 바꿔요. 전류를 흘려 주면 코일이 돌아요.",
     "cardRef": "s2-7-3-l2-c3",
     "star": true
    },
    {
     "id": "s2-7-3-l2-sa01",
     "type": "short",
     "instruction": "빈칸에 알맞은 말을 쓰세요.",
     "text": "자기장 속에서 전류가 흐르는 코일이 받는 힘을 이용해 코일을 회전시키는 장치를 ___(이)라고 한다.",
     "answers": [
      "전동기",
      "모터"
     ],
     "explanation": "선풍기, 세탁기, 전기 자동차에 들어 있어요.",
     "cardRef": "s2-7-3-l2-c3",
     "star": true
    },
    {
     "id": "s2-7-3-l2-sa02",
     "type": "short",
     "instruction": "빈칸에 알맞은 말을 쓰세요.",
     "text": "전동기에서 코일이 반 바퀴 돌 때마다 전류의 방향을 바꾸어 코일이 한 방향으로 계속 돌게 하는 것은 ___이다.",
     "answers": [
      "정류자"
     ],
     "explanation": "정류자 덕분에 두 옆면이 늘 같은 쪽으로 돌리는 힘을 받아요.",
     "cardRef": "s2-7-3-l2-c3",
     "star": true
    },
    {
     "id": "s2-7-3-l2-sa03",
     "type": "short",
     "instruction": "빈칸에 알맞은 말을 쓰세요.",
     "text": "자기장의 방향과 전류의 방향이 서로 ___일 때 도선이 받는 힘이 가장 크다.",
     "answers": [
      "수직",
      "직각",
      "90도",
      "90°"
     ],
     "explanation": "수직일 때 가장 크고, 비스듬하면 작아지고, 나란하면 힘을 받지 않아요.",
     "cardRef": "s2-7-3-l2-c2",
     "star": true
    }
   ]
  },
  "s2-8-1-l1": {
   "id": "s2-8-1-l1",
   "subject": "science",
   "grade": "중2",
   "book": "과학2",
   "unit": {
    "id": "s2-8",
    "order": 8,
    "title": "별과 우주"
   },
   "chapter": {
    "id": "s2-8-1",
    "order": 1,
    "title": "별"
   },
   "order": 1,
   "title": "별까지의 거리(연주 시차)",
   "goals": [
    "시차의 뜻을 말할 수 있다.",
    "6개월 간격으로 관측한 결과에서 연주 시차를 구할 수 있다.",
    "연주 시차로 별까지의 거리를 비교할 수 있다."
   ],
   "testPlan": {
    "mc": 3,
    "ox": 1,
    "short": 1
   },
   "review": {
    "status": "reviewed",
    "note": "Claude 작성, Gemini·GPT 검토 (2026-12-28). 부모님이 정한 곳을 고침."
   },
   "cards": [
    {
     "id": "s2-8-1-l1-c1",
     "title": "시차",
     "star": 2,
     "blocks": [
      {
       "type": "key",
       "star": true,
       "text": "**시차**: 관측하는 위치가 달라질 때, ==물체가 보이는 방향의 차이==를 각도로 나타낸 거예요."
      },
      {
       "type": "figure",
       "src": "science/img/s2-8-1-finger.svg",
       "alt": "연필을 두 눈으로 번갈아 보는 모습. 왼쪽 눈으로 보면 연필이 배경의 6 앞에, 오른쪽 눈으로 보면 3 앞에 있는 것처럼 보인다. 두 방향 사이의 각도가 시차이다",
       "caption": "두 눈으로 번갈아 본 연필"
      },
      {
       "type": "key",
       "star": true,
       "text": "물체가 ==가까이 있을수록 시차가 커요==. 멀리 있으면 두 눈으로 번갈아 보아도 거의 같은 곳에 보여요."
      },
      {
       "type": "tip",
       "kind": "이해",
       "title": "차 안에서 창밖을 떠올려요",
       "text": "가까운 가로수는 **휙휙** 지나가지만, 먼 산은 **거의 그대로** 있는 것처럼 보여요."
      },
      {
       "type": "mistake",
       "wrong": "물체가 멀리 있을수록 시차가 크다.",
       "right": "물체가 가까이 있을수록 시차가 크다.",
       "why": "연필을 눈앞으로 가져오면 두 눈에 보이는 위치가 훨씬 크게 달라져요."
      },
      {
       "type": "exam",
       "text": "연필과 눈 사이의 **거리를 바꿀 때 시차가 어떻게 되는지** 묻는 문제가 나와요."
      }
     ]
    },
    {
     "id": "s2-8-1-l1-c2",
     "title": "연주 시차",
     "star": 3,
     "blocks": [
      {
       "type": "key",
       "star": true,
       "text": "지구가 태양 둘레를 공전하기 때문에, 가까운 별은 멀리 있는 별들 앞에서 위치가 달라져 보여요."
      },
      {
       "type": "figure",
       "src": "science/img/s2-8-1-parallax.svg",
       "alt": "태양 둘레를 도는 지구에서 6개월 간격으로 별을 본 모습. 별이 멀리 있는 별들 앞에서 다른 곳에 보인다. 두 방향 사이의 각도가 시차이고, 그 절반이 연주 시차이다",
       "caption": "별의 연주 시차"
      },
      {
       "type": "key",
       "star": true,
       "text": "**연주 시차**: 지구에서 ==6개월 간격으로 별을 관측하여 잰 시차의 절반==이에요."
      },
      {
       "type": "key",
       "star": true,
       "text": "연주 시차는 아주 작아서 **초(″)** 단위를 써요. 1″는 1°를 3600으로 나눈 각도예요."
      },
      {
       "type": "tip",
       "kind": "이해",
       "title": "왜 6개월일까요",
       "text": "지구가 태양의 **반대쪽**으로 가서 두 관측 위치가 가장 멀어지는 때가 6개월 뒤예요."
      },
      {
       "type": "mistake",
       "wrong": "6개월 간격으로 잰 시차가 연주 시차이다.",
       "right": "6개월 간격으로 잰 시차의 절반이 연주 시차이다.",
       "why": "시차가 0.8″이면 연주 시차는 0.4″예요."
      },
      {
       "type": "exam",
       "text": "그림의 각도를 주고 **절반으로 나누어** 연주 시차를 구하는 문제가 거의 꼭 나와요."
      },
      {
       "type": "more",
       "title": "더 알아보기",
       "text": "연주 시차는 지구가 태양 둘레를 공전하기 때문에 생겨요. 그래서 지구가 공전한다는 증거가 돼요."
      }
     ]
    },
    {
     "id": "s2-8-1-l1-c3",
     "title": "연주 시차와 별까지의 거리",
     "star": 3,
     "blocks": [
      {
       "type": "key",
       "star": true,
       "text": "==연주 시차가 클수록 가까운 별==, 작을수록 먼 별이에요."
      },
      {
       "type": "figure",
       "src": "science/img/s2-8-1-near.svg",
       "alt": "가까운 별은 6개월 간격으로 본 두 방향 사이의 각도가 크고, 먼 별은 그 각도가 작다",
       "caption": "별까지의 거리와 시차"
      },
      {
       "type": "table",
       "head": [
        "거리의 단위",
        "뜻"
       ],
       "rows": [
        [
         "1 pc(파섹)",
         "연주 시차가 1″인 별까지의 거리"
        ],
        [
         "1광년",
         "빛이 1년 동안 가는 거리"
        ],
        [
         "둘의 관계",
         "1 pc는 약 3.26광년"
        ]
       ]
      },
      {
       "type": "key",
       "star": true,
       "text": "아주 멀리 있는 별은 ==연주 시차가 너무 작아서== 재기 어려워요. 연주 시차는 비교적 가까운 별의 거리를 알아낼 때 써요."
      },
      {
       "type": "tip",
       "kind": "암기",
       "title": "시차가 크면 가깝다",
       "text": "'**크**면 **가**깝다'만 외우면 표에서 숫자가 가장 큰 별이 가장 가까운 별이에요."
      },
      {
       "type": "mistake",
       "wrong": "광년은 시간의 단위이다.",
       "right": "광년은 거리의 단위이다.",
       "why": "'년'이 들어가지만 빛이 1년 동안 간 거리를 뜻해요."
      },
      {
       "type": "exam",
       "text": "연주 시차 **표**를 보고 가까운 별부터 차례대로 늘어놓는 문제가 단골이에요."
      }
     ]
    }
   ],
   "questions": [
    {
     "id": "s2-8-1-l1-mc01",
     "type": "mc",
     "instruction": "팔을 뻗어 연필을 들고 두 눈을 번갈아 감으며 보았어요. 연필을 얼굴 쪽으로 더 가까이 가져오면 어떻게 되는지 고르세요.",
     "text": "",
     "options": [
      "연필이 보이는 위치가 더 크게 달라져 시차가 커진다.",
      "연필이 보이는 위치가 덜 달라져 시차가 작아진다.",
      "연필이 보이는 위치가 그대로여서 시차가 0이 된다.",
      "연필이 커 보일 뿐 시차는 변하지 않는다.",
      "두 눈 사이의 거리가 멀어져 시차가 작아진다."
     ],
     "answer": 0,
     "explanation": "물체가 가까이 있을수록 두 눈에 보이는 방향의 차이가 커요. 그래서 시차가 커져요.",
     "cardRef": "s2-8-1-l1-c1",
     "star": true
    },
    {
     "id": "s2-8-1-l1-mc02",
     "type": "mc",
     "instruction": "그림은 지구가 E₁과 E₂에 있을 때 별 S를 관측한 모습이에요. 별 S의 연주 시차를 고르세요.",
     "text": "",
     "figure": {
      "src": "science/img/s2-8-1-q-parallax.svg",
      "alt": "태양 둘레를 도는 지구가 E₁과 E₂에 있을 때 별 S를 본 모습. E₁과 E₂는 태양을 사이에 두고 서로 반대쪽에 있다. 두 방향 사이의 각도는 0.4″이다"
     },
     "options": [
      "0.2″",
      "0.1″",
      "0.4″",
      "0.8″",
      "1.6″"
     ],
     "answer": 0,
     "explanation": "6개월 간격으로 잰 시차가 0.4″예요. 연주 시차는 그 절반이니 0.2″예요.",
     "cardRef": "s2-8-1-l1-c2",
     "star": true
    },
    {
     "id": "s2-8-1-l1-mc03",
     "type": "mc",
     "instruction": "그림은 6개월 간격으로 별 S를 본 모습이에요. <보기>에서 옳은 것만 있는 대로 고른 것을 고르세요.",
     "text": "",
     "figure": {
      "src": "science/img/s2-8-1-q-parallax.svg",
      "alt": "태양 둘레를 도는 지구가 E₁과 E₂에 있을 때 별 S를 본 모습. E₁과 E₂는 태양을 사이에 두고 서로 반대쪽에 있다. 두 방향 사이의 각도는 0.4″이다"
     },
     "statements": [
      "ㄱ. 지구가 E₁에서 E₂까지 가는 데 약 6개월이 걸린다.",
      "ㄴ. 별 S가 지금보다 멀리 있다면 각도는 0.4″보다 커진다.",
      "ㄷ. 별 S의 위치가 달라져 보이는 것은 지구가 공전하기 때문이다."
     ],
     "options": [
      "ㄱ",
      "ㄴ",
      "ㄱ, ㄷ",
      "ㄴ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
     ],
     "answer": 2,
     "fixedOrder": true,
     "explanation": "지구가 공전하여 E₁에서 E₂로 가면 보는 방향이 달라져요. ㄴ: 별이 더 멀리 있으면 각도가 0.4″보다 작아져요.",
     "cardRef": "s2-8-1-l1-c2",
     "star": true
    },
    {
     "id": "s2-8-1-l1-mc04",
     "type": "mc",
     "instruction": "그림은 두 별 A와 B를 같은 방법으로 관측한 모습이에요. A와 B를 바르게 비교한 것을 고르세요.",
     "text": "",
     "figure": {
      "src": "science/img/s2-8-1-q-near.svg",
      "alt": "같은 방법으로 6개월 간격으로 관측한 두 별 A와 B. 두 방향 사이의 각도는 A가 B보다 크다"
     },
     "options": [
      "연주 시차는 A가 크고, 거리는 A가 가깝다.",
      "연주 시차는 A가 크고, 거리는 A가 멀다.",
      "연주 시차는 B가 크고, 거리는 B가 가깝다.",
      "연주 시차는 B가 크고, 거리는 B가 멀다.",
      "연주 시차는 같고, 거리는 A가 가깝다."
     ],
     "answer": 0,
     "explanation": "두 방향 사이의 각도가 큰 A의 연주 시차가 커요. 연주 시차가 클수록 가까운 별이에요.",
     "cardRef": "s2-8-1-l1-c3",
     "star": true
    },
    {
     "id": "s2-8-1-l1-mc05",
     "type": "mc",
     "instruction": "그림은 6개월 간격으로 같은 하늘을 찍은 두 사진이에요. 지구에서 가까운 별부터 차례대로 나타낸 것을 고르세요.",
     "text": "",
     "figure": {
      "src": "science/img/s2-8-1-q-sky.svg",
      "alt": "6개월 간격으로 같은 하늘을 찍은 두 사진. 배경의 별들 앞에서 A는 4칸, B는 1칸 옮겨 갔고 C는 그대로이다"
     },
     "options": [
      "A, B, C",
      "C, B, A",
      "B, A, C",
      "A, C, B",
      "B, C, A"
     ],
     "answer": 0,
     "explanation": "배경의 별들 앞에서 많이 움직인 별일수록 시차가 커서 가까워요. A는 4칸, B는 1칸 움직였고 C는 그대로예요.",
     "cardRef": "s2-8-1-l1-c3",
     "star": true
    },
    {
     "id": "s2-8-1-l1-mc06",
     "type": "mc",
     "instruction": "세 별의 연주 시차를 재어 표에 적었어요. 가장 멀리 있는 별이 맨 앞에 오도록 늘어놓은 것을 고르세요.",
     "text": "",
     "figure": {
      "src": "science/img/s2-8-1-q-partable.svg",
      "alt": "연주 시차는 별 A가 0.38″, B가 0.05″, C가 0.13″이다"
     },
     "options": [
      "B, C, A",
      "A, C, B",
      "A, B, C",
      "B, A, C",
      "C, A, B"
     ],
     "answer": 0,
     "explanation": "연주 시차가 작을수록 멀어요. 0.05″인 B가 가장 멀고, 0.38″인 A가 가장 가까워요.",
     "cardRef": "s2-8-1-l1-c3",
     "star": true
    },
    {
     "id": "s2-8-1-l1-mc07",
     "type": "mc",
     "instruction": "거리의 단위 1 pc(파섹)의 뜻으로 옳은 것을 고르세요.",
     "text": "",
     "options": [
      "연주 시차가 1″인 별까지의 거리",
      "빛이 1년 동안 가는 거리",
      "지구에서 태양까지의 거리",
      "태양에서 가장 먼 별까지의 거리",
      "6개월 간격으로 잰 시차가 1″인 별까지의 거리"
     ],
     "answer": 0,
     "explanation": "연주 시차가 1″인 별까지의 거리가 1 pc예요. 빛이 1년 동안 가는 거리는 1광년이고, 1 pc는 약 3.26광년이에요.",
     "cardRef": "s2-8-1-l1-c3",
     "star": true
    },
    {
     "id": "s2-8-1-l1-mc08",
     "type": "mc",
     "instruction": "별의 연주 시차에 대한 설명으로 옳은 것을 고르세요.",
     "text": "",
     "options": [
      "지구가 태양 둘레를 공전하기 때문에 생긴다.",
      "지구가 하루에 한 바퀴 자전하기 때문에 생긴다.",
      "멀리 있는 별일수록 크다.",
      "밝게 보이는 별일수록 크다.",
      "한 달 간격으로 잰 시차의 절반이다."
     ],
     "answer": 0,
     "explanation": "지구가 공전하면 별을 보는 위치가 바뀌어요. 그래서 6개월 간격으로 재고, 멀리 있는 별일수록 작아요.",
     "cardRef": "s2-8-1-l1-c2",
     "star": true
    },
    {
     "id": "s2-8-1-l1-mc09",
     "type": "mc",
     "instruction": "아주 멀리 있는 별까지의 거리를 연주 시차로 알아내기 어려운 까닭을 고르세요.",
     "text": "",
     "options": [
      "연주 시차가 너무 작아서 재기 어렵기 때문",
      "연주 시차가 너무 커서 재기 어렵기 때문",
      "멀리 있는 별은 6개월 동안 볼 수 없기 때문",
      "멀리 있는 별은 모두 어두워서 보이지 않기 때문",
      "멀리 있는 별에는 빛이 닿지 않기 때문"
     ],
     "answer": 0,
     "explanation": "별이 멀수록 연주 시차가 작아져요. 아주 멀면 위치가 달라지는 것을 알아보기 어려워요.",
     "cardRef": "s2-8-1-l1-c3",
     "star": false
    },
    {
     "id": "s2-8-1-l1-ox01",
     "type": "ox",
     "instruction": "맞으면 O, 틀리면 X를 고르세요.",
     "text": "광년은 빛이 1년 동안 가는 거리를 나타내는 거리의 단위이다.",
     "answer": true,
     "explanation": "'년'이 들어 있어도 시간이 아니라 거리의 단위예요.",
     "cardRef": "s2-8-1-l1-c3",
     "star": true
    },
    {
     "id": "s2-8-1-l1-ox02",
     "type": "ox",
     "instruction": "맞으면 O, 틀리면 X를 고르세요.",
     "text": "똑같은 두 곳에서 번갈아 볼 때, 멀리 있는 물체일수록 시차가 크다.",
     "answer": false,
     "explanation": "가까이 있는 물체일수록 시차가 커요. 먼 산은 자리를 조금 옮겨도 거의 같은 방향에 보여요.",
     "cardRef": "s2-8-1-l1-c1",
     "star": true
    },
    {
     "id": "s2-8-1-l1-ox03",
     "type": "ox",
     "instruction": "맞으면 O, 틀리면 X를 고르세요.",
     "text": "연주 시차를 구하려면 같은 별을 6개월 간격으로 관측해야 한다.",
     "answer": true,
     "explanation": "6개월 뒤에 지구가 태양의 반대쪽으로 가서 두 관측 위치가 가장 멀어져요.",
     "cardRef": "s2-8-1-l1-c2",
     "star": true
    },
    {
     "id": "s2-8-1-l1-sa01",
     "type": "short",
     "instruction": "빈칸에 알맞은 말을 쓰세요.",
     "text": "관측하는 위치가 달라질 때 물체가 보이는 방향의 차이를 각도로 나타낸 것을 ___(이)라고 한다.",
     "answers": [
      "시차"
     ],
     "explanation": "두 눈을 번갈아 감고 볼 때 연필의 위치가 달라져 보이는 것도 시차 때문이에요.",
     "cardRef": "s2-8-1-l1-c1",
     "star": true
    },
    {
     "id": "s2-8-1-l1-sa02",
     "type": "short",
     "instruction": "빈칸에 알맞은 수를 쓰세요.",
     "text": "어떤 별을 6개월 간격으로 관측했더니 시차가 0.6″였다. 이 별의 연주 시차는 ___″이다.",
     "answers": [
      "0.3",
      "0.3″",
      "0.3초",
      "0.3\""
     ],
     "explanation": "연주 시차는 6개월 간격으로 잰 시차의 절반이에요. 0.6″ ÷ 2 = 0.3″예요.",
     "cardRef": "s2-8-1-l1-c2",
     "star": true
    },
    {
     "id": "s2-8-1-l1-sa03",
     "type": "short",
     "instruction": "빈칸에 알맞은 말을 쓰세요.",
     "text": "두 별 가운데 연주 시차가 더 ___ 별이 지구에서 더 멀리 있다.",
     "answers": [
      "작은",
      "작"
     ],
     "explanation": "연주 시차가 작을수록 멀고, 클수록 가까워요.",
     "cardRef": "s2-8-1-l1-c3",
     "star": true
    }
   ]
  },
  "s2-8-1-l2": {
   "id": "s2-8-1-l2",
   "subject": "science",
   "grade": "중2",
   "book": "과학2",
   "unit": {
    "id": "s2-8",
    "order": 8,
    "title": "별과 우주"
   },
   "chapter": {
    "id": "s2-8-1",
    "order": 1,
    "title": "별"
   },
   "order": 2,
   "title": "별의 밝기와 등급",
   "goals": [
    "별의 밝기와 거리의 관계를 말할 수 있다.",
    "등급과 밝기의 관계를 설명할 수 있다.",
    "겉보기 등급과 절대 등급을 구분하고 별까지의 거리를 어림할 수 있다."
   ],
   "testPlan": {
    "mc": 3,
    "ox": 1,
    "short": 1
   },
   "review": {
    "status": "reviewed",
    "note": "Claude 작성, Gemini·GPT 검토 (2026-12-28). 부모님이 정한 곳을 고침."
   },
   "cards": [
    {
     "id": "s2-8-1-l2-c1",
     "title": "별의 밝기와 거리",
     "star": 2,
     "blocks": [
      {
       "type": "key",
       "star": true,
       "text": "별빛은 사방으로 퍼져 나가요. 그래서 같은 별도 멀리 있으면 어둡게 보여요."
      },
      {
       "type": "figure",
       "src": "science/img/s2-8-1-dist.svg",
       "alt": "전구에서 나온 빛이 퍼지는 모습. 거리가 2배가 되면 빛이 4칸에, 3배가 되면 9칸에 퍼져서 밝기가 1/4, 1/9로 줄어든다",
       "caption": "거리에 따라 퍼지는 빛"
      },
      {
       "type": "key",
       "star": true,
       "text": "별의 밝기는 ==거리의 제곱에 반비례==해요. 거리가 2배가 되면 밝기는 1/4, 3배가 되면 1/9이 돼요."
      },
      {
       "type": "tip",
       "kind": "이해",
       "title": "칸 수를 세어 보세요",
       "text": "거리가 3배이면 빛이 가로 **3칸**, 세로 **3칸**으로 퍼져요. 한 칸에 오는 빛은 **9분의 1**이에요."
      },
      {
       "type": "mistake",
       "wrong": "거리가 2배가 되면 밝기는 1/2이 된다.",
       "right": "거리가 2배가 되면 밝기는 1/4이 된다.",
       "why": "빛은 가로와 세로로 함께 퍼져서 2 × 2 = 4칸에 나뉘어요."
      },
      {
       "type": "exam",
       "text": "거리가 몇 배일 때 **밝기가 몇 분의 1인지** 묻는 문제가 자주 나와요."
      }
     ]
    },
    {
     "id": "s2-8-1-l2-c2",
     "title": "별의 등급",
     "star": 3,
     "blocks": [
      {
       "type": "key",
       "star": true,
       "text": "**등급**: 별의 밝기를 숫자로 나타낸 거예요. ==숫자가 작을수록 밝은 별==이에요."
      },
      {
       "type": "figure",
       "src": "science/img/s2-8-1-mag.svg",
       "alt": "1등급부터 6등급까지의 별. 숫자가 작을수록 밝고, 1등급 차이는 약 2.5배, 5등급 차이는 약 100배이다",
       "caption": "별의 등급과 밝기"
      },
      {
       "type": "key",
       "star": true,
       "text": "1등급 차이는 약 2.5배, ==5등급 차이는 약 100배==의 밝기 차이예요."
      },
      {
       "type": "key",
       "star": true,
       "text": "1등급보다 밝으면 0등급, −1등급처럼 나타내고, 6등급보다 어두우면 7등급, 8등급으로 나타내요."
      },
      {
       "type": "tip",
       "kind": "암기",
       "title": "등수와 똑같아요",
       "text": "달리기에서 **1등**이 가장 빠르듯, 별도 **숫자가 작을수록** 더 밝아요."
      },
      {
       "type": "mistake",
       "wrong": "6등급인 별이 1등급인 별보다 밝다.",
       "right": "1등급인 별이 6등급인 별보다 밝다.",
       "why": "맨눈으로 겨우 보이는 어두운 별이 6등급이에요."
      },
      {
       "type": "exam",
       "text": "**등급 차이가 5일 때 밝기 차이**는 약 100배라는 것을 묻는 문제가 거의 꼭 나와요."
      }
     ]
    },
    {
     "id": "s2-8-1-l2-c3",
     "title": "겉보기 등급과 절대 등급",
     "star": 3,
     "blocks": [
      {
       "type": "table",
       "head": [
        "등급",
        "뜻",
        "알 수 있는 것"
       ],
       "rows": [
        [
         "겉보기 등급",
         "맨눈에 보이는 밝기를 나타낸 등급",
         "지구에서 보이는 밝기"
        ],
        [
         "절대 등급",
         "별을 10 pc에 두었다고 할 때의 등급",
         "별의 실제 밝기"
        ]
       ]
      },
      {
       "type": "figure",
       "src": "science/img/s2-8-1-abs.svg",
       "alt": "지구에서 10 pc보다 가까운 별을 10 pc로 옮기면 어두워지고, 10 pc보다 먼 별을 10 pc로 옮기면 밝아진다",
       "caption": "모든 별을 10 pc에 두고 견주기"
      },
      {
       "type": "key",
       "star": true,
       "text": "==겉보기 등급은 지구에서 보이는 밝기==, ==절대 등급은 별의 실제 밝기==를 견줄 때 써요."
      },
      {
       "type": "tip",
       "kind": "이해",
       "title": "출발선을 맞춰요",
       "text": "거리가 다르면 공평하게 견줄 수 없어요. 모든 별을 **똑같이 10 pc**에 놓고 견준 것이 절대 등급이에요."
      },
      {
       "type": "mistake",
       "wrong": "겉보기 등급이 작은 별은 실제로도 밝은 별이다.",
       "right": "실제로 밝은지는 절대 등급으로 견준다.",
       "why": "어두운 별도 가까이 있으면 밝게 보여요."
      },
      {
       "type": "exam",
       "text": "표에서 **가장 밝게 보이는 별**과 **실제로 가장 밝은 별**을 따로 찾는 문제가 단골이에요."
      },
      {
       "type": "more",
       "title": "더 알아보기",
       "text": "태양의 겉보기 등급은 약 −27등급이지만 절대 등급은 약 5등급이에요. 아주 가까이 있어서 밝게 보일 뿐이에요."
      }
     ]
    },
    {
     "id": "s2-8-1-l2-c4",
     "title": "등급으로 거리 견주기",
     "star": 2,
     "blocks": [
      {
       "type": "key",
       "star": true,
       "text": "두 등급을 견주면 별이 10 pc보다 가까운지 먼지 알 수 있어요."
      },
      {
       "type": "table",
       "head": [
        "두 등급의 비교",
        "별까지의 거리"
       ],
       "rows": [
        [
         "겉보기 등급이 절대 등급보다 작다",
         "10 pc보다 가깝다"
        ],
        [
         "두 등급이 같다",
         "10 pc이다"
        ],
        [
         "겉보기 등급이 절대 등급보다 크다",
         "10 pc보다 멀다"
        ]
       ]
      },
      {
       "type": "key",
       "star": true,
       "text": "==겉보기 등급이 절대 등급보다 작으면== 실제보다 밝게 보이는 거예요. 그래서 가까운 별이에요."
      },
      {
       "type": "tip",
       "kind": "이해",
       "title": "10 pc로 옮겨 보세요",
       "text": "10 pc로 옮길 때 **어두워지면** 원래 더 가까이, **밝아지면** 원래 더 멀리 있던 별이에요."
      },
      {
       "type": "mistake",
       "wrong": "절대 등급이 작을수록 가까운 별이다.",
       "right": "절대 등급만으로는 거리를 알 수 없다.",
       "why": "겉보기 등급과 함께 견주어야 거리를 어림할 수 있어요."
      },
      {
       "type": "exam",
       "text": "**10 pc보다 가까운 별**을 표에서 고르는 문제가 나와요."
      }
     ]
    }
   ],
   "questions": [
    {
     "id": "s2-8-1-l2-mc01",
     "type": "mc",
     "instruction": "그림은 전구에서 나온 빛이 거리에 따라 퍼지는 모습이에요. 3 m 떨어진 곳에서 한 칸이 받는 빛의 밝기는 1 m 떨어진 곳의 몇 배인지 고르세요.",
     "text": "",
     "figure": {
      "src": "science/img/s2-8-1-q-dist.svg",
      "alt": "전구에서 1 m, 2 m, 3 m 떨어진 곳에 빛이 퍼지는 모습. 1 m에서는 1칸, 2 m에서는 4칸, 3 m에서는 9칸에 퍼진다"
     },
     "options": [
      "1/9배",
      "1/3배",
      "1/6배",
      "3배",
      "9배"
     ],
     "answer": 0,
     "explanation": "1 m에서 한 칸에 오던 빛이 3 m에서는 9칸으로 퍼져요. 그래서 한 칸이 받는 빛은 1/9배예요.",
     "cardRef": "s2-8-1-l2-c1",
     "star": true
    },
    {
     "id": "s2-8-1-l2-mc02",
     "type": "mc",
     "instruction": "표는 전구에서 떨어진 거리에 따른 빛의 밝기를 잰 결과예요. ㉠에 알맞은 값을 고르세요.",
     "text": "",
     "figure": {
      "src": "science/img/s2-8-1-q-lux.svg",
      "alt": "전구에서 10 cm 떨어진 곳의 밝기는 144, 20 cm는 36, 30 cm는 16이고, 40 cm는 ㉠이다"
     },
     "options": [
      "9",
      "4",
      "8",
      "12",
      "36"
     ],
     "answer": 0,
     "explanation": "40 cm는 10 cm의 4배예요. 밝기는 거리의 제곱에 반비례하니 144의 1/16인 9가 돼요.",
     "cardRef": "s2-8-1-l2-c1",
     "star": true
    },
    {
     "id": "s2-8-1-l2-mc03",
     "type": "mc",
     "instruction": "표는 세 별의 겉보기 등급과 절대 등급이에요. 지구에서 가장 밝게 보이는 별과 실제로 가장 밝은 별을 차례대로 나타낸 것을 고르세요.",
     "text": "",
     "figure": {
      "src": "science/img/s2-8-1-q-mag.svg",
      "alt": "겉보기 등급은 A가 −1, B가 1, C가 3이고, 절대 등급은 A가 2, B가 −5, C가 3이다"
     },
     "options": [
      "A, B",
      "A, C",
      "B, A",
      "C, A",
      "C, B"
     ],
     "answer": 0,
     "explanation": "겉보기 등급이 가장 작은 A가 가장 밝게 보이고, 절대 등급이 가장 작은 B가 실제로 가장 밝아요.",
     "cardRef": "s2-8-1-l2-c3",
     "star": true
    },
    {
     "id": "s2-8-1-l2-mc04",
     "type": "mc",
     "instruction": "표의 두 등급을 견주어 별까지의 거리를 어림했어요. <보기>에서 맞는 말을 모두 고른 것을 찾으세요.",
     "text": "",
     "figure": {
      "src": "science/img/s2-8-1-q-mag.svg",
      "alt": "겉보기 등급은 A가 −1, B가 1, C가 3이고, 절대 등급은 A가 2, B가 −5, C가 3이다"
     },
     "statements": [
      "ㄱ. 지구에서 C까지의 거리는 10 pc이다.",
      "ㄴ. A는 10 pc보다 가까이 있다.",
      "ㄷ. B를 10 pc로 옮기면 지금보다 어둡게 보인다."
     ],
     "options": [
      "ㄱ",
      "ㄷ",
      "ㄱ, ㄴ",
      "ㄴ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
     ],
     "answer": 2,
     "fixedOrder": true,
     "explanation": "C는 두 등급이 같아서 10 pc, A는 겉보기 등급이 더 작아서 10 pc보다 가까워요. ㄷ: B는 10 pc보다 멀어서 옮기면 더 밝게 보여요.",
     "cardRef": "s2-8-1-l2-c4",
     "star": true
    },
    {
     "id": "s2-8-1-l2-mc05",
     "type": "mc",
     "instruction": "그림의 세 별 A, B, C는 지구에서 모두 같은 밝기로 보여요. 실제로 가장 밝은 별과 그 까닭을 바르게 나타낸 것을 고르세요.",
     "text": "",
     "figure": {
      "src": "science/img/s2-8-1-q-line.svg",
      "alt": "지구에서 별 A까지는 5 pc, B까지는 10 pc, C까지는 20 pc이다"
     },
     "options": [
      "C, 가장 멀리 있는데도 같은 밝기로 보이므로",
      "A, 지구에서 가장 가까이 있으므로",
      "B, 거리가 10 pc이므로",
      "C, 겉보기 등급이 가장 작으므로",
      "A, 절대 등급이 가장 작으므로"
     ],
     "answer": 0,
     "explanation": "멀수록 어둡게 보이는데도 C가 A, B와 같은 밝기로 보여요. 그래서 실제로는 C가 가장 밝아요.",
     "cardRef": "s2-8-1-l2-c3",
     "star": true
    },
    {
     "id": "s2-8-1-l2-mc06",
     "type": "mc",
     "instruction": "1등급인 별은 6등급인 별보다 약 몇 배 밝은지 고르세요.",
     "text": "",
     "options": [
      "약 100배",
      "약 2.5배",
      "약 5배",
      "약 12.5배",
      "약 600배"
     ],
     "answer": 0,
     "explanation": "두 별의 등급 차이는 5등급이에요. 5등급 차이는 약 100배의 밝기 차이예요.",
     "cardRef": "s2-8-1-l2-c2",
     "star": true
    },
    {
     "id": "s2-8-1-l2-mc07",
     "type": "mc",
     "instruction": "겉보기 등급이 3등급인 별보다 약 2.5배 밝게 보이는 별의 겉보기 등급을 고르세요.",
     "text": "",
     "options": [
      "2등급",
      "4등급",
      "0.5등급",
      "5.5등급",
      "8등급"
     ],
     "answer": 0,
     "explanation": "약 2.5배의 밝기 차이는 1등급 차이예요. 더 밝으면 숫자가 작아지니 2등급이에요.",
     "cardRef": "s2-8-1-l2-c2",
     "star": true
    },
    {
     "id": "s2-8-1-l2-mc08",
     "type": "mc",
     "instruction": "별의 밝기를 나타내는 등급을 잘못 설명한 것을 고르세요.",
     "text": "",
     "options": [
      "등급의 숫자가 클수록 밝은 별이다.",
      "1등급보다 밝은 별은 0등급이나 −1등급으로 나타낸다.",
      "1등급 차이는 약 2.5배의 밝기 차이이다.",
      "절대 등급으로 별의 실제 밝기를 견준다.",
      "6등급보다 어두운 별도 등급으로 나타낸다."
     ],
     "answer": 0,
     "explanation": "등급은 숫자가 작을수록 밝아요. 1등급인 별이 2등급인 별보다 밝아요.",
     "cardRef": "s2-8-1-l2-c2",
     "star": true
    },
    {
     "id": "s2-8-1-l2-mc09",
     "type": "mc",
     "instruction": "어떤 별까지의 거리가 지금의 절반으로 줄어든다고 생각해 봐요. 이 별의 밝기와 등급이 어떻게 되는지 고르세요.",
     "text": "",
     "options": [
      "4배 밝게 보이고, 절대 등급은 그대로이다.",
      "2배 밝게 보이고, 절대 등급은 그대로이다.",
      "4배 밝게 보이고, 절대 등급은 작아진다.",
      "1/4배로 어둡게 보이고, 절대 등급은 커진다.",
      "밝기와 절대 등급이 모두 그대로이다."
     ],
     "answer": 0,
     "explanation": "거리가 1/2이면 밝기는 4배가 돼요. 절대 등급은 늘 10 pc에 두고 정하니 거리가 달라져도 그대로예요.",
     "cardRef": "s2-8-1-l2-c1",
     "star": false
    },
    {
     "id": "s2-8-1-l2-ox01",
     "type": "ox",
     "instruction": "맞으면 O, 틀리면 X를 고르세요.",
     "text": "겉보기 등급이 작은 별은 언제나 실제로도 밝은 별이다.",
     "answer": false,
     "explanation": "가까이 있어서 밝게 보이는 별도 있어요. 실제 밝기는 절대 등급으로 견줘요.",
     "cardRef": "s2-8-1-l2-c3",
     "star": true
    },
    {
     "id": "s2-8-1-l2-ox02",
     "type": "ox",
     "instruction": "맞으면 O, 틀리면 X를 고르세요.",
     "text": "겉보기 등급과 절대 등급이 같은 별은 지구에서 10 pc 떨어진 곳에 있다.",
     "answer": true,
     "explanation": "절대 등급은 별을 10 pc에 두었다고 할 때의 등급이에요. 두 등급이 같으면 원래 10 pc에 있는 거예요.",
     "cardRef": "s2-8-1-l2-c4",
     "star": true
    },
    {
     "id": "s2-8-1-l2-ox03",
     "type": "ox",
     "instruction": "맞으면 O, 틀리면 X를 고르세요.",
     "text": "2등급인 별은 5등급인 별보다 밝다.",
     "answer": true,
     "explanation": "등급의 숫자가 작을수록 밝은 별이에요.",
     "cardRef": "s2-8-1-l2-c2",
     "star": true
    },
    {
     "id": "s2-8-1-l2-sa01",
     "type": "short",
     "instruction": "빈칸에 알맞은 말을 쓰세요.",
     "text": "맨눈에 보이는 별의 밝기를 나타낸 등급을 ___ 등급이라고 한다.",
     "answers": [
      "겉보기",
      "겉보기 등급"
     ],
     "explanation": "겉보기 등급이 작을수록 지구에서 밝게 보여요. 별까지의 거리는 생각하지 않은 등급이에요.",
     "cardRef": "s2-8-1-l2-c3",
     "star": true
    },
    {
     "id": "s2-8-1-l2-sa02",
     "type": "short",
     "instruction": "빈칸에 알맞은 수를 쓰세요.",
     "text": "별까지의 거리가 5배로 멀어지면 별의 밝기는 처음의 1/___이 된다.",
     "answers": [
      "25",
      "25배"
     ],
     "explanation": "밝기는 거리의 제곱에 반비례해요. 5 × 5 = 25이니 1/25이 돼요.",
     "cardRef": "s2-8-1-l2-c1",
     "star": true
    },
    {
     "id": "s2-8-1-l2-sa03",
     "type": "short",
     "instruction": "빈칸에 알맞은 말을 쓰세요.",
     "text": "별의 실제 밝기를 견주려고, 별이 지구에서 10 pc 떨어진 곳에 있다고 생각하고 정한 등급을 ___ 등급이라고 한다.",
     "answers": [
      "절대",
      "절대 등급"
     ],
     "explanation": "거리를 똑같이 맞추면 별의 실제 밝기를 견줄 수 있어요.",
     "cardRef": "s2-8-1-l2-c3",
     "star": true
    }
   ]
  },
  "s2-8-1-l3": {
   "id": "s2-8-1-l3",
   "subject": "science",
   "grade": "중2",
   "book": "과학2",
   "unit": {
    "id": "s2-8",
    "order": 8,
    "title": "별과 우주"
   },
   "chapter": {
    "id": "s2-8-1",
    "order": 1,
    "title": "별"
   },
   "order": 3,
   "title": "별의 색과 표면 온도",
   "goals": [
    "별의 색과 표면 온도의 관계를 설명할 수 있다.",
    "색으로 별의 표면 온도를 비교할 수 있다.",
    "등급과 색이 있는 자료를 읽고 별의 성질을 말할 수 있다."
   ],
   "testPlan": {
    "mc": 3,
    "ox": 1,
    "short": 1
   },
   "review": {
    "status": "reviewed",
    "note": "Claude 작성, Gemini·GPT 검토 (2026-12-28). 부모님이 정한 곳을 고침."
   },
   "cards": [
    {
     "id": "s2-8-1-l3-c1",
     "title": "별의 색과 표면 온도",
     "star": 3,
     "blocks": [
      {
       "type": "key",
       "star": true,
       "text": "별의 색이 다른 것은 ==표면 온도가 다르기 때문==이에요."
      },
      {
       "type": "figure",
       "src": "science/img/s2-8-1-color.svg",
       "alt": "별의 색을 표면 온도가 높은 것부터 늘어놓은 그림. 파란색, 청백색, 흰색, 황백색, 노란색, 주황색, 붉은색 차례이다",
       "caption": "표면 온도와 별의 색"
      },
      {
       "type": "key",
       "star": true,
       "text": "표면 온도가 높을수록 ==파란색==, 낮을수록 ==붉은색==으로 보여요."
      },
      {
       "type": "tip",
       "kind": "암기",
       "title": "파-흰-노-빨",
       "text": "**파**란색 → **흰**색 → **노**란색 → **빨**간색으로 갈수록 표면 온도가 낮아져요."
      },
      {
       "type": "mistake",
       "wrong": "붉은색 별이 파란색 별보다 뜨겁다.",
       "right": "파란색 별이 붉은색 별보다 뜨겁다.",
       "why": "수도꼭지의 빨간색·파란색 표시와는 반대예요."
      },
      {
       "type": "exam",
       "text": "여러 별의 색을 주고 **표면 온도가 높은 것부터** 늘어놓는 문제가 거의 꼭 나와요."
      }
     ]
    },
    {
     "id": "s2-8-1-l3-c2",
     "title": "색이 달라지는 까닭과 예",
     "star": 2,
     "blocks": [
      {
       "type": "key",
       "star": true,
       "text": "쇠를 달구면 온도가 높아질수록 붉은색 → 노란색 → 흰색으로 빛나요. 별도 이와 같이 ==온도에 따라 내는 빛의 색이 달라요==."
      },
      {
       "type": "figure",
       "src": "science/img/s2-8-1-iron.svg",
       "alt": "쇠막대의 온도가 높아질수록 붉은색, 노란색, 흰색으로 바뀐다",
       "caption": "달군 쇠막대의 색"
      },
      {
       "type": "figure",
       "src": "science/img/s2-8-1-orion.svg",
       "alt": "오리온자리. 왼쪽 위의 베텔게우스는 붉은색이고, 오른쪽 아래의 리겔은 청백색이다",
       "caption": "오리온자리의 베텔게우스와 리겔"
      },
      {
       "type": "key",
       "star": true,
       "text": "태양은 ==노란색== 별이에요. 리겔(청백색)보다 표면 온도가 낮고, 베텔게우스(붉은색)보다 높아요."
      },
      {
       "type": "tip",
       "kind": "이해",
       "title": "밤하늘에서 찾아봐요",
       "text": "겨울 밤 남쪽 하늘의 **오리온자리**에서 붉은 별과 푸르스름한 별을 함께 볼 수 있어요."
      },
      {
       "type": "mistake",
       "wrong": "별은 모두 흰색이다.",
       "right": "별은 표면 온도에 따라 색이 다르다.",
       "why": "너무 어두운 별은 색을 알아보기 어려워서 모두 희게 보일 뿐이에요."
      },
      {
       "type": "exam",
       "text": "**태양과 다른 별의 표면 온도**를 색으로 견주는 문제가 나와요."
      }
     ]
    },
    {
     "id": "s2-8-1-l3-c3",
     "title": "별의 자료 읽기",
     "star": 3,
     "blocks": [
      {
       "type": "key",
       "star": true,
       "text": "별의 자료에서 ==무엇을 보고 무엇을 알 수 있는지== 정리해요."
      },
      {
       "type": "table",
       "head": [
        "알고 싶은 것",
        "보는 자료"
       ],
       "rows": [
        [
         "지구에서 보이는 밝기",
         "겉보기 등급"
        ],
        [
         "실제 밝기",
         "절대 등급"
        ],
        [
         "표면 온도",
         "색"
        ],
        [
         "별까지의 거리",
         "연주 시차, 또는 두 등급의 비교"
        ]
       ]
      },
      {
       "type": "key",
       "star": true,
       "text": "겉보기 등급이 같은 두 별은 ==절대 등급이 작은 쪽이 더 멀리== 있어요. 실제로 더 밝은데 똑같이 보이기 때문이에요."
      },
      {
       "type": "tip",
       "kind": "구분",
       "title": "밝기와 온도는 따로",
       "text": "**색**은 표면 온도, **등급**은 밝기예요. 붉은색 별도 실제로 아주 밝을 수 있어요."
      },
      {
       "type": "mistake",
       "wrong": "파란색 별은 언제나 붉은색 별보다 밝게 보인다.",
       "right": "색만으로는 밝기를 알 수 없다.",
       "why": "베텔게우스는 붉은색이지만 밤하늘에서 매우 밝게 보여요."
      },
      {
       "type": "exam",
       "text": "등급과 색이 함께 있는 **표를 읽는 문제**가 단골이에요."
      }
     ]
    }
   ],
   "questions": [
    {
     "id": "s2-8-1-l3-mc01",
     "type": "mc",
     "instruction": "표는 네 별의 색이에요. 표면 온도가 높은 별부터 차례대로 나타낸 것을 고르세요.",
     "text": "",
     "figure": {
      "src": "science/img/s2-8-1-q-color.svg",
      "alt": "별의 색은 (가) 노란색, (나) 청백색, (다) 붉은색, (라) 흰색이다"
     },
     "options": [
      "(나), (라), (가), (다)",
      "(다), (가), (라), (나)",
      "(나), (가), (라), (다)",
      "(라), (나), (가), (다)",
      "(가), (나), (라), (다)"
     ],
     "answer": 0,
     "explanation": "청백색 → 흰색 → 노란색 → 붉은색으로 갈수록 표면 온도가 낮아요.",
     "cardRef": "s2-8-1-l3-c1",
     "star": true
    },
    {
     "id": "s2-8-1-l3-mc02",
     "type": "mc",
     "instruction": "그림은 오리온자리예요. 두 별 A와 B의 표면 온도에 대한 설명으로 옳은 것을 고르세요.",
     "text": "",
     "figure": {
      "src": "science/img/s2-8-1-q-orion.svg",
      "alt": "오리온자리의 두 별. 왼쪽 위의 A는 붉은색이고 오른쪽 아래의 B는 청백색이다"
     },
     "options": [
      "청백색인 B의 표면 온도가 더 높다.",
      "붉은색인 A의 표면 온도가 더 높다.",
      "같은 별자리에 있어서 표면 온도가 같다.",
      "거리를 알아야 표면 온도를 비교할 수 있다.",
      "색으로는 표면 온도를 비교할 수 없다."
     ],
     "answer": 0,
     "explanation": "표면 온도가 높을수록 파란색, 낮을수록 붉은색으로 보여요. 거리와는 관계없어요.",
     "cardRef": "s2-8-1-l3-c2",
     "star": true
    },
    {
     "id": "s2-8-1-l3-mc03",
     "type": "mc",
     "instruction": "세 별 A, B, C의 등급과 색을 표로 정리했어요. <보기>에서 옳은 것만 모두 고른 것을 고르세요.",
     "text": "",
     "figure": {
      "src": "science/img/s2-8-1-q-stars.svg",
      "alt": "별 A는 겉보기 등급 0, 절대 등급 −7, 청백색이고, B는 겉보기 등급 0, 절대 등급 1, 흰색이며, C는 겉보기 등급 2, 절대 등급 −4, 붉은색이다"
     },
     "statements": [
      "ㄱ. 표면 온도가 가장 높은 별은 A이다.",
      "ㄴ. 지구에서 가장 어둡게 보이는 별은 C이다.",
      "ㄷ. 실제로 가장 밝은 별은 B이다."
     ],
     "options": [
      "ㄱ",
      "ㄷ",
      "ㄱ, ㄴ",
      "ㄴ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
     ],
     "answer": 2,
     "fixedOrder": true,
     "explanation": "색으로 보면 청백색인 A가 가장 뜨겁고, 겉보기 등급이 가장 큰 C가 가장 어둡게 보여요. ㄷ: 절대 등급이 가장 작은 별은 A예요.",
     "cardRef": "s2-8-1-l3-c3",
     "star": true
    },
    {
     "id": "s2-8-1-l3-mc04",
     "type": "mc",
     "instruction": "표에서 A와 B는 겉보기 등급이 0으로 같아요. 두 별을 바르게 비교한 것을 고르세요.",
     "text": "",
     "figure": {
      "src": "science/img/s2-8-1-q-stars.svg",
      "alt": "별 A는 겉보기 등급 0, 절대 등급 −7, 청백색이고, B는 겉보기 등급 0, 절대 등급 1, 흰색이며, C는 겉보기 등급 2, 절대 등급 −4, 붉은색이다"
     },
     "options": [
      "실제로 더 밝은 A가 B보다 멀리 있다.",
      "실제로 더 밝은 A가 B보다 가까이 있다.",
      "실제로 더 밝은 B가 A보다 멀리 있다.",
      "겉보기 등급이 같으므로 거리도 같다.",
      "겉보기 등급이 같으므로 표면 온도도 같다."
     ],
     "answer": 0,
     "explanation": "절대 등급이 작은 A가 실제로 더 밝아요. 그런데도 똑같은 밝기로 보이니 A가 더 멀리 있어요.",
     "cardRef": "s2-8-1-l3-c3",
     "star": true
    },
    {
     "id": "s2-8-1-l3-mc05",
     "type": "mc",
     "instruction": "태양은 노란색 별이에요. 태양보다 표면 온도가 낮은 별의 색을 고르세요.",
     "text": "",
     "options": [
      "주황색",
      "황백색",
      "흰색",
      "청백색",
      "파란색"
     ],
     "answer": 0,
     "explanation": "노란색보다 표면 온도가 낮은 것은 주황색과 붉은색이에요. 보기에는 주황색만 있어요.",
     "cardRef": "s2-8-1-l3-c2",
     "star": true
    },
    {
     "id": "s2-8-1-l3-mc06",
     "type": "mc",
     "instruction": "쇠막대를 점점 뜨겁게 달구면 붉은색 → 노란색 → 흰색으로 빛나요. 이 사실을 별에 견주어 알 수 있는 것을 고르세요.",
     "text": "",
     "options": [
      "흰색 별은 붉은색 별보다 표면 온도가 높다.",
      "붉은색 별은 노란색 별보다 표면 온도가 높다.",
      "별은 모두 쇠로 이루어져 있다.",
      "별의 색은 별까지의 거리에 따라 달라진다.",
      "흰색 별은 빛을 내지 않는다."
     ],
     "answer": 0,
     "explanation": "뜨거울수록 붉은색에서 흰색 쪽으로 바뀌어요. 별도 표면 온도가 높을수록 흰색, 파란색을 띠어요.",
     "cardRef": "s2-8-1-l3-c2",
     "star": true
    },
    {
     "id": "s2-8-1-l3-mc07",
     "type": "mc",
     "instruction": "밤하늘의 별들이 서로 다른 색으로 보이는 까닭을 고르세요.",
     "text": "",
     "options": [
      "별마다 표면 온도가 다르기 때문",
      "별마다 지구까지의 거리가 다르기 때문",
      "별마다 크기가 다르기 때문",
      "별마다 비추는 햇빛의 양이 다르기 때문",
      "별마다 뜨는 시각이 다르기 때문"
     ],
     "answer": 0,
     "explanation": "별은 스스로 빛을 내고, 표면 온도에 따라 내는 빛의 색이 달라요.",
     "cardRef": "s2-8-1-l3-c1",
     "star": true
    },
    {
     "id": "s2-8-1-l3-mc08",
     "type": "mc",
     "instruction": "별에 대해 알고 싶은 것과 보아야 하는 자료를 바르게 짝 지은 것을 고르세요.",
     "text": "",
     "options": [
      "표면 온도 - 색",
      "실제 밝기 - 겉보기 등급",
      "지구에서 보이는 밝기 - 절대 등급",
      "별까지의 거리 - 색",
      "실제 밝기 - 연주 시차"
     ],
     "answer": 0,
     "explanation": "색은 표면 온도, 겉보기 등급은 보이는 밝기, 절대 등급은 실제 밝기, 연주 시차는 거리를 알려 줘요.",
     "cardRef": "s2-8-1-l3-c3",
     "star": true
    },
    {
     "id": "s2-8-1-l3-mc09",
     "type": "mc",
     "instruction": "표면 온도가 가장 낮은 별을 고르세요.",
     "text": "",
     "options": [
      "베텔게우스 (붉은색)",
      "태양 (노란색)",
      "북극성 (황백색)",
      "시리우스 (흰색)",
      "리겔 (청백색)"
     ],
     "answer": 0,
     "explanation": "붉은색 별의 표면 온도가 가장 낮고, 청백색인 리겔이 이 가운데 가장 높아요.",
     "cardRef": "s2-8-1-l3-c1",
     "star": false
    },
    {
     "id": "s2-8-1-l3-ox01",
     "type": "ox",
     "instruction": "맞으면 O, 틀리면 X를 고르세요.",
     "text": "노란색 별인 태양은 청백색 별인 리겔보다 표면 온도가 낮다.",
     "answer": true,
     "explanation": "파란색에 가까울수록 표면 온도가 높아요. 노란색은 청백색보다 낮아요.",
     "cardRef": "s2-8-1-l3-c2",
     "star": true
    },
    {
     "id": "s2-8-1-l3-ox02",
     "type": "ox",
     "instruction": "맞으면 O, 틀리면 X를 고르세요.",
     "text": "별의 색은 지구에서 별까지의 거리에 따라 정해진다.",
     "answer": false,
     "explanation": "별의 색은 표면 온도에 따라 정해져요. 거리는 보이는 밝기에 영향을 줘요.",
     "cardRef": "s2-8-1-l3-c1",
     "star": true
    },
    {
     "id": "s2-8-1-l3-ox03",
     "type": "ox",
     "instruction": "맞으면 O, 틀리면 X를 고르세요.",
     "text": "붉은색 별은 표면 온도가 낮으므로 언제나 어둡게 보인다.",
     "answer": false,
     "explanation": "색과 밝기는 따로 보아야 해요. 베텔게우스는 붉은색이지만 매우 밝게 보여요.",
     "cardRef": "s2-8-1-l3-c3",
     "star": true
    },
    {
     "id": "s2-8-1-l3-sa01",
     "type": "short",
     "instruction": "빈칸에 알맞은 말을 쓰세요.",
     "text": "별의 색을 보면 별의 ___을/를 비교할 수 있다.",
     "answers": [
      "표면 온도",
      "온도"
     ],
     "explanation": "표면 온도가 높으면 파란색, 낮으면 붉은색으로 보여요.",
     "cardRef": "s2-8-1-l3-c1",
     "star": true
    },
    {
     "id": "s2-8-1-l3-sa02",
     "type": "short",
     "instruction": "빈칸에 알맞은 말을 쓰세요.",
     "text": "태양은 ___색 별이다.",
     "answers": [
      "노란",
      "노랑",
      "황",
      "노란색",
      "황색"
     ],
     "explanation": "태양은 노란색 별이에요. 흰색 별보다 표면 온도가 낮고 붉은색 별보다 높아요.",
     "cardRef": "s2-8-1-l3-c2",
     "star": true
    },
    {
     "id": "s2-8-1-l3-sa03",
     "type": "short",
     "instruction": "빈칸에 알맞은 말을 쓰세요.",
     "text": "붉은색, 노란색, 흰색, 파란색 별 가운데 표면 온도가 가장 높은 별은 ___색 별이다.",
     "answers": [
      "파란",
      "파랑",
      "청",
      "파란색",
      "청색"
     ],
     "explanation": "표면 온도는 파란색 → 흰색 → 노란색 → 붉은색 차례로 낮아져요.",
     "cardRef": "s2-8-1-l3-c1",
     "star": true
    }
   ]
  },
  "s2-8-2-l1": {
   "id": "s2-8-2-l1",
   "subject": "science",
   "grade": "중2",
   "book": "과학2",
   "unit": {
    "id": "s2-8",
    "order": 8,
    "title": "별과 우주"
   },
   "chapter": {
    "id": "s2-8-2",
    "order": 2,
    "title": "우리은하와 우주 탐사"
   },
   "order": 1,
   "title": "우리은하와 성단·성운",
   "goals": [
    "우리은하의 모양과 크기, 태양계의 위치를 설명할 수 있다.",
    "산개 성단과 구상 성단을 비교할 수 있다.",
    "방출 성운, 반사 성운, 암흑 성운을 구분할 수 있다."
   ],
   "testPlan": {
    "mc": 3,
    "ox": 1,
    "short": 1
   },
   "review": {
    "status": "reviewed",
    "note": "Claude 작성, Gemini·GPT 검토 (2026-12-28). 부모님이 정한 곳을 고침."
   },
   "cards": [
    {
     "id": "s2-8-2-l1-c1",
     "title": "우리은하의 모양과 크기",
     "star": 3,
     "blocks": [
      {
       "type": "key",
       "star": true,
       "text": "**우리은하**: ==태양계가 속해 있는 은하==예요. 수많은 별과 성단, 성운, 가스와 티끌이 모여 있어요."
      },
      {
       "type": "figure",
       "src": "science/img/s2-8-2-galaxy.svg",
       "alt": "우리은하를 위에서 보면 가운데 막대 모양의 구조와 나선팔이 있고, 옆에서 보면 가운데가 부푼 납작한 원반 모양이다. 지름은 약 10만 광년이고, 태양계는 은하 중심에서 약 3만 광년 떨어진 나선팔에 있다",
       "caption": "우리은하의 모양과 크기"
      },
      {
       "type": "table",
       "head": [
        "본 방향",
        "모양"
       ],
       "rows": [
        [
         "위에서 본 모습",
         "가운데에 막대 모양이 있고 나선팔이 휘감은 모양"
        ],
        [
         "옆에서 본 모습",
         "가운데가 부푼 납작한 원반 모양"
        ]
       ]
      },
      {
       "type": "key",
       "star": true,
       "text": "지름은 ==약 10만 광년(30 kpc)==이고, 태양계는 은하 중심에서 ==약 3만 광년 떨어진 나선팔==에 있어요."
      },
      {
       "type": "tip",
       "kind": "이해",
       "title": "달걀프라이를 떠올려요",
       "text": "옆에서 보면 **노른자**처럼 가운데가 볼록하고, 둘레는 **흰자**처럼 납작해요."
      },
      {
       "type": "mistake",
       "wrong": "태양계는 우리은하의 중심에 있다.",
       "right": "태양계는 우리은하의 나선팔에 있다.",
       "why": "중심에서 약 3만 광년이나 떨어져 있어요."
      },
      {
       "type": "exam",
       "text": "그림에서 **태양계의 위치**와 **우리은하의 지름**을 찾는 문제가 거의 꼭 나와요."
      }
     ]
    },
    {
     "id": "s2-8-2-l1-c2",
     "title": "은하수",
     "star": 2,
     "blocks": [
      {
       "type": "key",
       "star": true,
       "text": "**은하수**: 밤하늘을 가로지르는 ==희미한 띠 모양의 별 무리==예요. 지구에서 본 우리은하의 모습이에요."
      },
      {
       "type": "key",
       "star": true,
       "text": "띠 모양으로 보이는 것은 ==원반 모양의 우리은하를 그 안에서 보기 때문==이에요."
      },
      {
       "type": "table",
       "head": [
        "보는 방향",
        "은하수의 모습"
       ],
       "rows": [
        [
         "은하 중심 방향",
         "폭이 넓고 밝다"
        ],
        [
         "은하 중심의 반대 방향",
         "폭이 좁고 희미하다"
        ]
       ]
      },
      {
       "type": "tip",
       "kind": "이해",
       "title": "숲속에 서 있다고 생각해요",
       "text": "나무가 **많은 쪽**을 보면 빽빽하고, 숲의 **가장자리 쪽**을 보면 듬성듬성해요."
      },
      {
       "type": "mistake",
       "wrong": "은하수는 구름이 띠처럼 떠 있는 것이다.",
       "right": "은하수는 수많은 별이 모여 띠처럼 보이는 것이다.",
       "why": "망원경으로 보면 하나하나의 별로 나뉘어 보여요."
      },
      {
       "type": "exam",
       "text": "은하수가 **어느 방향에서 가장 밝고 넓게** 보이는지, 그 까닭을 묻는 문제가 나와요."
      },
      {
       "type": "more",
       "title": "더 알아보기",
       "text": "우리나라에서는 여름 밤에 은하 중심이 있는 궁수자리 쪽을 볼 수 있어서 은하수가 가장 잘 보여요."
      }
     ]
    },
    {
     "id": "s2-8-2-l1-c3",
     "title": "성단",
     "star": 3,
     "blocks": [
      {
       "type": "key",
       "star": true,
       "text": "**성단**: ==많은 별이 무리 지어 모여 있는 것==이에요. 모인 모양에 따라 두 가지로 나눠요."
      },
      {
       "type": "figure",
       "src": "science/img/s2-8-2-cluster.svg",
       "alt": "산개 성단은 파란색 별들이 듬성듬성 모여 있고, 구상 성단은 붉은색 별들이 공 모양으로 빽빽하게 모여 있다",
       "caption": "산개 성단과 구상 성단"
      },
      {
       "type": "table",
       "head": [
        "비교",
        "산개 성단",
        "구상 성단"
       ],
       "rows": [
        [
         "모인 모양",
         "듬성듬성",
         "공 모양으로 빽빽"
        ],
        [
         "별의 수",
         "수십~수만 개",
         "수만~수십만 개"
        ],
        [
         "별의 색",
         "파란색이 많음",
         "붉은색이 많음"
        ],
        [
         "나이",
         "젊은 별",
         "늙은 별"
        ]
       ]
      },
      {
       "type": "key",
       "star": true,
       "text": "==파란색 별이 많은 산개 성단의 별이 표면 온도가 더 높아요.== 산개 성단은 주로 나선팔에 있어요."
      },
      {
       "type": "tip",
       "kind": "암기",
       "title": "구상은 '공'",
       "text": "**구**상의 '구'는 **공**이라는 뜻이에요. 야구공처럼 둥글게 뭉쳐 있어요."
      },
      {
       "type": "mistake",
       "wrong": "구상 성단에는 젊고 파란 별이 많다.",
       "right": "구상 성단에는 늙고 붉은 별이 많다.",
       "why": "젊고 파란 별이 많은 것은 산개 성단이에요."
      },
      {
       "type": "exam",
       "text": "그림을 보고 두 성단의 **별의 수, 색, 나이**를 비교하는 문제가 단골이에요."
      }
     ]
    },
    {
     "id": "s2-8-2-l1-c4",
     "title": "성운",
     "star": 2,
     "blocks": [
      {
       "type": "key",
       "star": true,
       "text": "**성운**: ==가스와 티끌이 모여 구름처럼 보이는 것==이에요."
      },
      {
       "type": "figure",
       "src": "science/img/s2-8-2-nebula.svg",
       "alt": "방출 성운은 스스로 빛을 내고, 반사 성운은 가까운 별의 빛을 반사하며, 암흑 성운은 뒤쪽에서 오는 별빛을 가린다",
       "caption": "세 가지 성운"
      },
      {
       "type": "table",
       "head": [
        "성운",
        "보이는 까닭"
       ],
       "rows": [
        [
         "방출 성운",
         "가까운 별에서 에너지를 받아 스스로 빛을 냄"
        ],
        [
         "반사 성운",
         "가까운 별의 빛을 반사함"
        ],
        [
         "암흑 성운",
         "뒤쪽에서 오는 별빛을 가려 어둡게 보임"
        ]
       ]
      },
      {
       "type": "tip",
       "kind": "구분",
       "title": "이름에 답이 있어요",
       "text": "**방출**은 빛을 내보내고, **반사**는 되돌려 보내고, **암흑**은 가려서 어두워요."
      },
      {
       "type": "mistake",
       "wrong": "암흑 성운은 아무것도 없는 빈 곳이다.",
       "right": "암흑 성운에는 가스와 티끌이 많다.",
       "why": "가스와 티끌이 빽빽해서 뒤쪽의 별빛을 가려요."
      },
      {
       "type": "exam",
       "text": "**성단과 성운의 차이**, 그리고 성운의 종류를 짝 짓는 문제가 나와요."
      }
     ]
    }
   ],
   "questions": [
    {
     "id": "s2-8-2-l1-mc01",
     "type": "mc",
     "instruction": "그림은 우리은하를 위와 옆에서 본 모습이에요. ㉠의 길이와 태양계의 위치를 바르게 나타낸 것을 고르세요.",
     "text": "",
     "figure": {
      "src": "science/img/s2-8-2-q-galaxy.svg",
      "alt": "우리은하를 위와 옆에서 본 모습. A는 은하의 가운데이고, B는 중심에서 떨어진 나선팔에 있다. ㉠은 옆에서 본 우리은하의 양 끝 사이의 길이이다"
     },
     "options": [
      "약 10만 광년, B",
      "약 10만 광년, A",
      "약 3만 광년, B",
      "약 3만 광년, A",
      "약 1000광년, B"
     ],
     "answer": 0,
     "explanation": "우리은하의 지름은 약 10만 광년이에요. 태양계는 중심에서 약 3만 광년 떨어진 나선팔 B에 있어요.",
     "cardRef": "s2-8-2-l1-c1",
     "star": true
    },
    {
     "id": "s2-8-2-l1-mc02",
     "type": "mc",
     "instruction": "그림을 보고 우리은하의 생김새를 이야기했어요. 알맞은 말만 <보기>에서 모두 고른 것을 고르세요.",
     "text": "",
     "figure": {
      "src": "science/img/s2-8-2-q-galaxy.svg",
      "alt": "우리은하를 위와 옆에서 본 모습. A는 은하의 가운데이고, B는 중심에서 떨어진 나선팔에 있다. ㉠은 옆에서 본 우리은하의 양 끝 사이의 길이이다"
     },
     "statements": [
      "ㄱ. 옆에서 보면 가운데가 부푼 원반 모양이다.",
      "ㄴ. 별만 있고 가스나 티끌은 없다.",
      "ㄷ. B에서 A 쪽을 보면 은하수가 가장 넓고 밝게 보인다."
     ],
     "options": [
      "ㄱ",
      "ㄴ",
      "ㄱ, ㄷ",
      "ㄴ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
     ],
     "answer": 2,
     "fixedOrder": true,
     "explanation": "B에 있는 지구에서 별이 많은 중심 A 쪽을 보면 은하수가 넓고 밝아요. ㄴ: 가스와 티끌, 성단, 성운도 있어요.",
     "cardRef": "s2-8-2-l1-c2",
     "star": true
    },
    {
     "id": "s2-8-2-l1-mc03",
     "type": "mc",
     "instruction": "그림의 (가)와 (나)는 모양이 다른 두 성단이에요. 이름을 차례대로 나타낸 것을 고르세요.",
     "text": "",
     "figure": {
      "src": "science/img/s2-8-2-q-cluster.svg",
      "alt": "(가)는 파란색 별들이 듬성듬성 모여 있고, (나)는 붉은색 별들이 공 모양으로 빽빽하게 모여 있다"
     },
     "options": [
      "산개 성단, 구상 성단",
      "구상 성단, 산개 성단",
      "반사 성운, 방출 성운",
      "산개 성단, 방출 성운",
      "암흑 성운, 구상 성단"
     ],
     "answer": 0,
     "explanation": "별이 듬성듬성 모인 (가)는 산개 성단, 공 모양으로 빽빽하게 모인 (나)는 구상 성단이에요.",
     "cardRef": "s2-8-2-l1-c3",
     "star": true
    },
    {
     "id": "s2-8-2-l1-mc04",
     "type": "mc",
     "instruction": "그림에서 (가)와 (나)를 이루는 별들을 바르게 비교한 것을 고르세요.",
     "text": "",
     "figure": {
      "src": "science/img/s2-8-2-q-cluster.svg",
      "alt": "(가)는 파란색 별들이 듬성듬성 모여 있고, (나)는 붉은색 별들이 공 모양으로 빽빽하게 모여 있다"
     },
     "options": [
      "(가)의 별이 대체로 젊고 표면 온도가 높다.",
      "(나)의 별이 대체로 젊고 표면 온도가 높다.",
      "(가)의 별이 대체로 늙고 표면 온도가 높다.",
      "(나)의 별이 대체로 늙고 표면 온도가 높다.",
      "두 성단의 별은 나이와 표면 온도가 같다."
     ],
     "answer": 0,
     "explanation": "파란색 별이 많은 (가)는 젊고 뜨거운 별들이에요. 붉은색 별이 많은 (나)는 늙고 표면 온도가 낮은 별들이에요.",
     "cardRef": "s2-8-2-l1-c3",
     "star": true
    },
    {
     "id": "s2-8-2-l1-mc05",
     "type": "mc",
     "instruction": "그림은 세 가지 성운이 보이는 원리를 나타낸 거예요. (가), (나), (다)의 이름을 차례대로 나타낸 것을 고르세요.",
     "text": "",
     "figure": {
      "src": "science/img/s2-8-2-q-nebula.svg",
      "alt": "(가)는 가운데 별 둘레의 가스가 사방으로 빛을 내고, (나)는 가까운 별에서 온 빛이 구름에 부딪쳐 되돌아 나오며, (다)는 구름이 있는 곳에서 뒤쪽의 별이 보이지 않는다"
     },
     "options": [
      "방출 성운, 반사 성운, 암흑 성운",
      "반사 성운, 방출 성운, 암흑 성운",
      "방출 성운, 암흑 성운, 반사 성운",
      "암흑 성운, 반사 성운, 방출 성운",
      "반사 성운, 암흑 성운, 방출 성운"
     ],
     "answer": 0,
     "explanation": "(가)는 스스로 빛을 내고, (나)는 가까운 별의 빛을 반사하고, (다)는 뒤쪽의 별빛을 가려요.",
     "cardRef": "s2-8-2-l1-c4",
     "star": true
    },
    {
     "id": "s2-8-2-l1-mc06",
     "type": "mc",
     "instruction": "암흑 성운이 어둡게 보이는 까닭을 고르세요.",
     "text": "",
     "options": [
      "가스와 티끌이 뒤쪽에서 오는 별빛을 가리기 때문",
      "가스와 티끌이 전혀 없는 빈 곳이기 때문",
      "늙은 별이 많이 모여 있기 때문",
      "가까운 별의 빛을 모두 반사하기 때문",
      "지구에서 가장 멀리 있기 때문"
     ],
     "answer": 0,
     "explanation": "암흑 성운에는 가스와 티끌이 빽빽해요. 뒤쪽 별빛이 지나오지 못해서 어둡게 보여요.",
     "cardRef": "s2-8-2-l1-c4",
     "star": true
    },
    {
     "id": "s2-8-2-l1-mc07",
     "type": "mc",
     "instruction": "지구에서 은하수가 띠 모양으로 보이는 까닭을 고르세요.",
     "text": "",
     "options": [
      "원반 모양의 우리은하를 그 안에서 보기 때문",
      "공 모양의 우리은하를 밖에서 보기 때문",
      "지구의 구름이 별빛을 가리기 때문",
      "별들이 한 줄로 늘어서 있기 때문",
      "태양이 은하수를 비추기 때문"
     ],
     "answer": 0,
     "explanation": "태양계는 납작한 원반 안에 있어요. 원반을 따라 보면 별이 많이 겹쳐서 띠처럼 보여요.",
     "cardRef": "s2-8-2-l1-c2",
     "star": true
    },
    {
     "id": "s2-8-2-l1-mc08",
     "type": "mc",
     "instruction": "성단과 성운이 어떻게 다른지 알맞게 말한 것을 고르세요.",
     "text": "",
     "options": [
      "성단은 별의 무리이고, 성운은 가스와 티끌이 모인 것이다.",
      "성단은 가스와 티끌이 모인 것이고, 성운은 별의 무리이다.",
      "성단과 성운은 모두 태양계 안에 있다.",
      "성단은 어둡게 보이고, 성운은 모두 밝게 보인다.",
      "성단은 은하 밖에만 있고, 성운은 은하 안에만 있다."
     ],
     "answer": 0,
     "explanation": "성'단'은 별이 모인 무리, 성'운'은 구름처럼 보이는 가스와 티끌이에요.",
     "cardRef": "s2-8-2-l1-c4",
     "star": true
    },
    {
     "id": "s2-8-2-l1-mc09",
     "type": "mc",
     "instruction": "크기가 작은 것부터 차례대로 나타낸 것을 고르세요.",
     "text": "",
     "options": [
      "태양계 → 산개 성단 → 우리은하 → 우주",
      "산개 성단 → 태양계 → 우리은하 → 우주",
      "태양계 → 우리은하 → 산개 성단 → 우주",
      "우리은하 → 태양계 → 우주 → 산개 성단",
      "태양계 → 산개 성단 → 우주 → 우리은하"
     ],
     "answer": 0,
     "explanation": "산개 성단은 태양 같은 별이 많이 모인 것이고, 우리은하에는 그런 성단이 아주 많아요. 우주에는 수많은 은하가 있어요.",
     "cardRef": "s2-8-2-l1-c1",
     "star": false
    },
    {
     "id": "s2-8-2-l1-ox01",
     "type": "ox",
     "instruction": "맞으면 O, 틀리면 X를 고르세요.",
     "text": "우리은하를 위에서 보면 나선팔이 보인다.",
     "answer": true,
     "explanation": "가운데에 막대 모양의 구조가 있고, 나선팔이 휘감고 있어요.",
     "cardRef": "s2-8-2-l1-c1",
     "star": true
    },
    {
     "id": "s2-8-2-l1-ox02",
     "type": "ox",
     "instruction": "맞으면 O, 틀리면 X를 고르세요.",
     "text": "구상 성단은 젊고 파란 별들이 듬성듬성 모여 있는 성단이다.",
     "answer": false,
     "explanation": "젊고 파란 별이 듬성듬성 모인 것은 산개 성단이에요. 구상 성단에는 늙고 붉은 별이 빽빽해요.",
     "cardRef": "s2-8-2-l1-c3",
     "star": true
    },
    {
     "id": "s2-8-2-l1-ox03",
     "type": "ox",
     "instruction": "맞으면 O, 틀리면 X를 고르세요.",
     "text": "반사 성운은 가스가 스스로 빛을 내서 밝게 보인다.",
     "answer": false,
     "explanation": "스스로 빛을 내는 것은 방출 성운이에요. 반사 성운은 가까운 별의 빛을 반사해요.",
     "cardRef": "s2-8-2-l1-c4",
     "star": true
    },
    {
     "id": "s2-8-2-l1-sa01",
     "type": "short",
     "instruction": "빈칸에 알맞은 말을 쓰세요.",
     "text": "밤하늘을 가로지르는 희미한 띠 모양의 별 무리로, 지구에서 본 우리은하의 모습을 ___(이)라고 한다.",
     "answers": [
      "은하수"
     ],
     "explanation": "은하 중심 쪽을 볼 때 폭이 가장 넓고 밝아요.",
     "cardRef": "s2-8-2-l1-c2",
     "star": true
    },
    {
     "id": "s2-8-2-l1-sa02",
     "type": "short",
     "instruction": "빈칸에 알맞은 말을 쓰세요.",
     "text": "태양계가 속해 있는 은하를 ___(이)라고 한다.",
     "answers": [
      "우리은하"
     ],
     "explanation": "우리은하의 지름은 약 10만 광년이고, 태양계는 나선팔에 있어요.",
     "cardRef": "s2-8-2-l1-c1",
     "star": true
    },
    {
     "id": "s2-8-2-l1-sa03",
     "type": "short",
     "instruction": "빈칸에 알맞은 말을 쓰세요.",
     "text": "별 수만~수십만 개가 공 모양으로 빽빽하게 모여 있는 성단을 ___ 성단이라고 한다.",
     "answers": [
      "구상",
      "구상 성단"
     ],
     "explanation": "늙고 붉은 별이 많아요. 듬성듬성 모인 성단은 산개 성단이에요.",
     "cardRef": "s2-8-2-l1-c3",
     "star": true
    }
   ]
  },
  "s2-8-2-l2": {
   "id": "s2-8-2-l2",
   "subject": "science",
   "grade": "중2",
   "book": "과학2",
   "unit": {
    "id": "s2-8",
    "order": 8,
    "title": "별과 우주"
   },
   "chapter": {
    "id": "s2-8-2",
    "order": 2,
    "title": "우리은하와 우주 탐사"
   },
   "order": 2,
   "title": "팽창하는 우주",
   "goals": [
    "풍선 모형으로 우주의 팽창을 설명할 수 있다.",
    "멀리 있는 은하일수록 더 빨리 멀어진다는 것을 말할 수 있다.",
    "대폭발 우주론의 뜻을 말할 수 있다."
   ],
   "testPlan": {
    "mc": 3,
    "ox": 1,
    "short": 1
   },
   "review": {
    "status": "reviewed",
    "note": "Claude 작성, Gemini·GPT 검토 (2026-12-28). 부모님이 정한 곳을 고침."
   },
   "cards": [
    {
     "id": "s2-8-2-l2-c1",
     "title": "우주의 팽창",
     "star": 3,
     "blocks": [
      {
       "type": "key",
       "star": true,
       "text": "우주에는 우리은하 말고도 수많은 은하가 있어요. 관측해 보니 ==은하들이 서로 멀어지고== 있었어요."
      },
      {
       "type": "key",
       "star": true,
       "text": "==우주 공간이 커지면서 은하 사이의 거리가 멀어지는 것==을 **우주의 팽창**이라고 해요."
      },
      {
       "type": "figure",
       "src": "science/img/s2-8-2-balloon.svg",
       "alt": "은하 모양의 스티커 세 개를 붙인 풍선을 불면 스티커의 크기는 그대로인데 스티커 사이의 거리가 모두 멀어진다",
       "caption": "풍선 모형"
      },
      {
       "type": "table",
       "head": [
        "풍선 모형",
        "실제 우주"
       ],
       "rows": [
        [
         "풍선의 표면",
         "우주 공간"
        ],
        [
         "스티커",
         "은하"
        ],
        [
         "풍선을 부는 것",
         "우주가 팽창하는 것"
        ]
       ]
      },
      {
       "type": "tip",
       "kind": "이해",
       "title": "왜 스티커를 붙일까요",
       "text": "스티커는 풍선을 불어도 **크기가 그대로**예요. 은하도 커지지 않고 은하 **사이**만 멀어져요."
      },
      {
       "type": "mistake",
       "wrong": "은하의 크기가 커져서 은하 사이가 멀어진다.",
       "right": "우주 공간이 커져서 은하 사이가 멀어진다.",
       "why": "은하 안의 별들은 서로 끌어당기고 있어서 은하는 커지지 않아요."
      },
      {
       "type": "exam",
       "text": "풍선 모형에서 **풍선과 스티커가 무엇을 나타내는지** 짝 짓는 문제가 거의 꼭 나와요."
      }
     ]
    },
    {
     "id": "s2-8-2-l2-c2",
     "title": "멀어지는 은하",
     "star": 2,
     "blocks": [
      {
       "type": "figure",
       "src": "science/img/s2-8-2-far.svg",
       "alt": "처음에 우리은하에서 1칸, 2칸, 3칸 떨어져 있던 은하 가, 나, 다가 나중에는 2칸, 4칸, 6칸 떨어져 있다. 가는 1칸, 나는 2칸, 다는 3칸 멀어졌다",
       "caption": "우주가 2배로 커질 때"
      },
      {
       "type": "key",
       "star": true,
       "text": "같은 시간 동안 ==멀리 있는 은하일수록 더 많이== 멀어져요. 그래서 ==더 빨리== 멀어지는 것으로 보여요."
      },
      {
       "type": "key",
       "star": true,
       "text": "==팽창의 중심은 없어요.== 어느 은하에서 보아도 다른 은하들이 자기에게서 멀어지는 것으로 보여요."
      },
      {
       "type": "tip",
       "kind": "이해",
       "title": "고무줄에 점을 찍어 봐요",
       "text": "점을 찍은 고무줄을 늘이면 **모든 점 사이**가 멀어져요. 어느 점이 중심인지 정할 수 없어요."
      },
      {
       "type": "mistake",
       "wrong": "모든 은하가 우리은하를 중심으로 멀어진다.",
       "right": "팽창하는 우주에는 중심이 없다.",
       "why": "다른 은하에서 보면 우리은하도 멀어지고 있어요."
      },
      {
       "type": "exam",
       "text": "스티커 사이의 **거리가 어떻게 변했는지 표**로 주고 해석하는 문제가 단골이에요."
      }
     ]
    },
    {
     "id": "s2-8-2-l2-c3",
     "title": "대폭발 우주론",
     "star": 2,
     "blocks": [
      {
       "type": "key",
       "star": true,
       "text": "**대폭발(빅뱅) 우주론**: ==약 138억 년 전, 매우 뜨겁고 밀도가 큰 상태였던 우주가 대폭발로 팽창하기 시작했다==는 이론이에요."
      },
      {
       "type": "figure",
       "src": "science/img/s2-8-2-bigbang.svg",
       "alt": "약 138억 년 전 대폭발이 일어난 뒤 우주가 계속 커지면서 은하 사이의 거리가 멀어지는 모습",
       "caption": "대폭발과 우주의 팽창"
      },
      {
       "type": "key",
       "star": true,
       "text": "우주가 팽창하면서 온도는 낮아지고, 별과 은하가 만들어졌어요. 우주는 ==지금도 팽창==하고 있어요."
      },
      {
       "type": "tip",
       "kind": "이해",
       "title": "영상을 거꾸로 돌려 봐요",
       "text": "우주가 커지는 영상을 **거꾸로** 돌리면 은하들이 점점 **가까워져서** 빽빽하게 모여요."
      },
      {
       "type": "mistake",
       "wrong": "우주의 크기는 처음부터 지금까지 같다.",
       "right": "우주는 대폭발 뒤로 계속 커졌다.",
       "why": "은하들이 서로 멀어지는 것이 우주가 커지고 있다는 증거예요."
      },
      {
       "type": "exam",
       "text": "그림을 **과거에서 현재 차례**로 늘어놓는 문제가 나와요."
      },
      {
       "type": "more",
       "title": "더 알아보기",
       "text": "'우주는 한 점에서 시작되었다'고 쓴 책도 있어요. 우주 안의 어느 한 곳에서 터졌다는 뜻이 아니라, 처음에는 우주 전체가 아주 빽빽하게 모여 있었다는 뜻이에요."
      }
     ]
    }
   ],
   "questions": [
    {
     "id": "s2-8-2-l2-mc01",
     "type": "mc",
     "instruction": "그림은 스티커 A, B, C를 붙인 풍선을 부는 모습이에요. 이 실험을 우주의 팽창에 견줄 때, 스티커와 풍선의 표면이 나타내는 것을 차례대로 고르세요.",
     "text": "",
     "figure": {
      "src": "science/img/s2-8-2-q-balloon.svg",
      "alt": "스티커 A, B, C를 붙인 풍선을 분 모습. 스티커의 크기는 그대로인데 스티커 사이의 거리가 멀어졌다"
     },
     "options": [
      "은하, 우주 공간",
      "우주 공간, 은하",
      "별, 태양계",
      "은하, 태양계",
      "행성, 은하"
     ],
     "answer": 0,
     "explanation": "풍선이 커지면 스티커 사이가 멀어지듯, 우주 공간이 커지면 은하 사이의 거리가 멀어져요.",
     "cardRef": "s2-8-2-l2-c1",
     "star": true
    },
    {
     "id": "s2-8-2-l2-mc02",
     "type": "mc",
     "instruction": "표는 풍선을 불기 전과 분 뒤에 스티커 사이의 거리를 잰 결과예요. ㉠에 알맞은 값을 고르세요.",
     "text": "",
     "figure": {
      "src": "science/img/s2-8-2-q-btable.svg",
      "alt": "스티커 사이의 거리. 불기 전에는 A와 B가 2 cm, B와 C가 3 cm, A와 C가 4 cm이고, 분 뒤에는 A와 B가 4 cm, B와 C가 6 cm, A와 C가 ㉠이다"
     },
     "options": [
      "8",
      "5",
      "6",
      "7",
      "10"
     ],
     "answer": 0,
     "explanation": "A~B는 2 → 4 cm, B~C는 3 → 6 cm로 모두 2배가 되었어요. A~C도 4 cm의 2배인 8 cm예요.",
     "cardRef": "s2-8-2-l2-c2",
     "star": true
    },
    {
     "id": "s2-8-2-l2-mc03",
     "type": "mc",
     "instruction": "스티커 사이의 거리가 표와 같이 변했어요. 이 결과를 바르게 풀이한 것만 <보기>에서 모두 고른 것을 고르세요.",
     "text": "",
     "figure": {
      "src": "science/img/s2-8-2-q-btable.svg",
      "alt": "스티커 사이의 거리. 불기 전에는 A와 B가 2 cm, B와 C가 3 cm, A와 C가 4 cm이고, 분 뒤에는 A와 B가 4 cm, B와 C가 6 cm, A와 C가 ㉠이다"
     },
     "statements": [
      "ㄱ. 스티커 사이의 거리는 모두 같은 비율로 늘어났다.",
      "ㄴ. 처음에 멀리 있던 스티커일수록 더 많이 멀어졌다.",
      "ㄷ. 스티커 A가 팽창의 중심이다."
     ],
     "options": [
      "ㄱ",
      "ㄷ",
      "ㄱ, ㄴ",
      "ㄴ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
     ],
     "answer": 2,
     "fixedOrder": true,
     "explanation": "모두 2배로 늘었고, 2 cm는 2 cm, 3 cm는 3 cm가 더 늘었어요. ㄷ: 어느 스티커에서 보아도 나머지가 멀어져서 중심이 없어요.",
     "cardRef": "s2-8-2-l2-c2",
     "star": true
    },
    {
     "id": "s2-8-2-l2-mc04",
     "type": "mc",
     "instruction": "그림은 우주가 팽창할 때 은하들의 위치 변화예요. 우리은하에서 볼 때 가장 빨리 멀어지는 은하를 고르세요.",
     "text": "",
     "figure": {
      "src": "science/img/s2-8-2-q-far.svg",
      "alt": "처음에 우리은하에서 A는 1칸, B는 2칸, C는 3칸 떨어져 있고, 나중에는 A가 2칸, B가 4칸, C가 6칸 떨어져 있다"
     },
     "options": [
      "C",
      "A",
      "B",
      "A와 B",
      "세 은하가 모두 같다."
     ],
     "answer": 0,
     "explanation": "같은 시간 동안 A는 1칸, B는 2칸, C는 3칸 멀어졌어요. 가장 많이 멀어진 C가 가장 빨라요.",
     "cardRef": "s2-8-2-l2-c2",
     "star": true
    },
    {
     "id": "s2-8-2-l2-mc05",
     "type": "mc",
     "instruction": "그림에서 은하 B에 사는 관측자가 있다고 생각해 봐요. 이 관측자가 보게 될 모습을 고르세요.",
     "text": "",
     "figure": {
      "src": "science/img/s2-8-2-q-far.svg",
      "alt": "처음에 우리은하에서 A는 1칸, B는 2칸, C는 3칸 떨어져 있고, 나중에는 A가 2칸, B가 4칸, C가 6칸 떨어져 있다"
     },
     "options": [
      "우리은하와 A, C가 모두 B에서 멀어진다.",
      "우리은하와 A는 가까워지고 C는 멀어진다.",
      "우리은하만 멀어지고 A와 C는 그대로이다.",
      "우리은하와 A, C가 모두 B에 가까워진다.",
      "모든 은하가 제자리에 있다."
     ],
     "answer": 0,
     "explanation": "B에서 우리은하까지는 2칸 → 4칸, A와 C까지는 1칸 → 2칸이 되었어요. 어느 은하에서 보아도 다른 은하들이 멀어져요.",
     "cardRef": "s2-8-2-l2-c2",
     "star": true
    },
    {
     "id": "s2-8-2-l2-mc06",
     "type": "mc",
     "instruction": "그림은 서로 다른 때의 우주를 나타낸 거예요. 과거부터 시간 차례대로 나타낸 것을 고르세요.",
     "text": "",
     "figure": {
      "src": "science/img/s2-8-2-q-expand.svg",
      "alt": "같은 은하 9개가 있는 우주의 모습. 은하 사이의 거리는 (나)에서 가장 멀고, (가)가 그다음이며, (다)에서 가장 가깝다"
     },
     "options": [
      "(다), (가), (나)",
      "(나), (가), (다)",
      "(가), (나), (다)",
      "(다), (나), (가)",
      "(가), (다), (나)"
     ],
     "answer": 0,
     "explanation": "우주는 계속 팽창하고 있어요. 은하 사이가 가장 가까운 (다)가 가장 먼 과거예요.",
     "cardRef": "s2-8-2-l2-c3",
     "star": true
    },
    {
     "id": "s2-8-2-l2-mc07",
     "type": "mc",
     "instruction": "우주의 팽창에 대한 설명으로 옳은 것을 고르세요.",
     "text": "",
     "options": [
      "은하 사이의 거리가 멀어진다.",
      "은하 하나하나의 크기가 커진다.",
      "우리은하는 팽창의 중심에 있다.",
      "우주의 팽창은 오래전에 멈추었다.",
      "가까운 은하일수록 더 빨리 멀어진다."
     ],
     "answer": 0,
     "explanation": "우주 공간이 커지면서 은하 사이의 거리가 멀어져요. 은하의 크기는 그대로이고, 우주는 지금도 팽창해요.",
     "cardRef": "s2-8-2-l2-c1",
     "star": true
    },
    {
     "id": "s2-8-2-l2-mc08",
     "type": "mc",
     "instruction": "대폭발(빅뱅) 우주론에 대한 설명으로 옳은 것을 고르세요.",
     "text": "",
     "options": [
      "우주는 매우 뜨겁고 밀도가 큰 상태에서 시작되었다.",
      "우주는 시작도 없이 늘 같은 크기였다.",
      "우주는 시간이 지날수록 점점 뜨거워졌다.",
      "대폭발은 태양이 만들어질 때 일어났다.",
      "대폭발 뒤에 우주는 점점 작아졌다."
     ],
     "answer": 0,
     "explanation": "약 138억 년 전 매우 뜨겁고 밀도가 컸던 우주가 커지면서 식었고, 그 뒤에 별과 은하가 만들어졌어요.",
     "cardRef": "s2-8-2-l2-c3",
     "star": true
    },
    {
     "id": "s2-8-2-l2-mc09",
     "type": "mc",
     "instruction": "풍선 모형에서 은하를 펜으로 그리지 않고 스티커로 붙이는 까닭을 고르세요.",
     "text": "",
     "options": [
      "풍선을 불어도 스티커의 크기는 변하지 않기 때문",
      "스티커가 풍선보다 빨리 커지기 때문",
      "스티커를 붙이면 풍선이 커지지 않기 때문",
      "펜으로 그린 점은 서로 멀어지지 않기 때문",
      "스티커가 풍선의 중심을 나타내기 때문"
     ],
     "answer": 0,
     "explanation": "펜으로 그리면 그림도 풍선과 함께 커져요. 실제 은하는 커지지 않으니 스티커가 더 알맞아요.",
     "cardRef": "s2-8-2-l2-c1",
     "star": false
    },
    {
     "id": "s2-8-2-l2-ox01",
     "type": "ox",
     "instruction": "맞으면 O, 틀리면 X를 고르세요.",
     "text": "아주 먼 과거에는 은하들 사이의 거리가 지금보다 가까웠다.",
     "answer": true,
     "explanation": "우주가 계속 팽창해 왔으니, 과거로 갈수록 은하 사이의 거리가 가까워요.",
     "cardRef": "s2-8-2-l2-c3",
     "star": true
    },
    {
     "id": "s2-8-2-l2-ox02",
     "type": "ox",
     "instruction": "맞으면 O, 틀리면 X를 고르세요.",
     "text": "은하 자체가 점점 커지기 때문에 은하 사이의 거리가 멀어진다.",
     "answer": false,
     "explanation": "커지는 것은 우주 공간이에요. 은하의 크기는 거의 그대로예요.",
     "cardRef": "s2-8-2-l2-c1",
     "star": true
    },
    {
     "id": "s2-8-2-l2-ox03",
     "type": "ox",
     "instruction": "맞으면 O, 틀리면 X를 고르세요.",
     "text": "다른 은하에서 보면 우리은하도 멀어지는 것으로 보인다.",
     "answer": true,
     "explanation": "팽창에는 중심이 없어요. 어느 은하에서 보아도 다른 은하들이 멀어져요.",
     "cardRef": "s2-8-2-l2-c2",
     "star": true
    },
    {
     "id": "s2-8-2-l2-sa01",
     "type": "short",
     "instruction": "빈칸에 알맞은 말을 쓰세요.",
     "text": "약 138억 년 전, 매우 뜨겁고 밀도가 큰 상태였던 우주가 팽창하기 시작했다는 이론을 ___ 우주론이라고 한다.",
     "answers": [
      "대폭발",
      "빅뱅",
      "대폭발(빅뱅)",
      "빅뱅(대폭발)"
     ],
     "explanation": "우주는 대폭발 뒤로 지금까지 계속 팽창하고 있어요.",
     "cardRef": "s2-8-2-l2-c3",
     "star": true
    },
    {
     "id": "s2-8-2-l2-sa02",
     "type": "short",
     "instruction": "빈칸에 알맞은 말을 쓰세요.",
     "text": "우주 공간이 커지면서 은하 사이의 거리가 멀어지는 현상을 우주의 ___(이)라고 한다.",
     "answers": [
      "팽창"
     ],
     "explanation": "풍선을 불면 스티커 사이가 멀어지는 것에 견줄 수 있어요.",
     "cardRef": "s2-8-2-l2-c1",
     "star": true
    },
    {
     "id": "s2-8-2-l2-sa03",
     "type": "short",
     "instruction": "빈칸에 알맞은 수를 쓰세요.",
     "text": "풍선에 붙인 두 스티커 사이의 거리가 3 cm에서 9 cm로 늘어났다. 같은 풍선에서 처음에 5 cm 떨어져 있던 다른 두 스티커 사이의 거리는 ___ cm가 된다.",
     "answers": [
      "15",
      "15cm"
     ],
     "explanation": "풍선 위의 거리는 모두 같은 비율로 늘어나요. 3배가 되었으니 5 cm × 3 = 15 cm예요.",
     "cardRef": "s2-8-2-l2-c2",
     "star": true
    }
   ]
  },
  "s2-8-2-l3": {
   "id": "s2-8-2-l3",
   "subject": "science",
   "grade": "중2",
   "book": "과학2",
   "unit": {
    "id": "s2-8",
    "order": 8,
    "title": "별과 우주"
   },
   "chapter": {
    "id": "s2-8-2",
    "order": 2,
    "title": "우리은하와 우주 탐사"
   },
   "order": 3,
   "title": "우주 탐사",
   "goals": [
    "우주를 탐사하는 방법을 구분할 수 있다.",
    "우주 탐사의 역사에서 중요한 일을 말할 수 있다.",
    "우주 탐사가 우리 생활에 준 영향을 설명할 수 있다."
   ],
   "testPlan": {
    "mc": 3,
    "ox": 1,
    "short": 1
   },
   "review": {
    "status": "reviewed",
    "note": "Claude 작성, Gemini·GPT 검토 (2026-12-28). 부모님이 정한 곳을 고침."
   },
   "cards": [
    {
     "id": "s2-8-2-l3-c1",
     "title": "우주 탐사의 방법",
     "star": 3,
     "blocks": [
      {
       "type": "key",
       "star": true,
       "text": "**우주 탐사**: 우주를 이해하려고 우주를 조사하는 활동이에요. 알고 싶은 것에 따라 여러 장비를 써요."
      },
      {
       "type": "figure",
       "src": "science/img/s2-8-2-probe.svg",
       "alt": "지구 둘레를 도는 인공위성, 대기 밖에서 관측하는 우주 망원경, 천체의 표면을 돌아다니는 탐사차, 사람이 머무는 우주 정거장",
       "caption": "우주 탐사 장비"
      },
      {
       "type": "table",
       "head": [
        "장비",
        "하는 일"
       ],
       "rows": [
        [
         "인공위성",
         "지구 같은 천체의 둘레를 돌며 관측·통신을 함"
        ],
        [
         "우주 망원경",
         "지구 대기 밖에서 천체를 관측함"
        ],
        [
         "우주 탐사선",
         "천체 가까이 가거나 둘레를 돌거나 표면에 내려 조사함"
        ],
        [
         "우주 정거장",
         "사람이 머물며 실험을 함"
        ]
       ]
      },
      {
       "type": "key",
       "star": true,
       "text": "우주 망원경은 ==지구 대기의 영향을 받지 않아서== 땅 위의 망원경보다 선명하게 볼 수 있어요."
      },
      {
       "type": "tip",
       "kind": "이해",
       "title": "물속에서 밖을 보는 것처럼",
       "text": "흔들리는 물속에서 밖을 보면 흐릿하듯, **대기**를 거치면 별빛이 흔들려요. 대기 **밖**으로 나가면 또렷해요."
      },
      {
       "type": "mistake",
       "wrong": "우주 망원경은 별에 더 가까이 가려고 우주에 띄운다.",
       "right": "우주 망원경은 대기의 영향을 받지 않으려고 우주에 띄운다.",
       "why": "별은 아주 멀어서 지구 가까이의 우주로 나가도 거리는 거의 그대로예요."
      },
      {
       "type": "exam",
       "text": "장비의 **그림이나 설명**을 주고 이름을 찾는 문제가 나와요."
      }
     ]
    },
    {
     "id": "s2-8-2-l3-c2",
     "title": "우주 탐사의 역사",
     "star": 2,
     "blocks": [
      {
       "type": "figure",
       "src": "science/img/s2-8-2-history.svg",
       "alt": "1957년 스푸트니크 1호, 1969년 아폴로 11호 달 착륙, 1977년 보이저 1호와 2호, 1990년 허블 우주 망원경, 2021년 제임스 웹 우주 망원경, 2022년 누리호와 다누리",
       "caption": "우주 탐사의 역사"
      },
      {
       "type": "key",
       "star": true,
       "text": "==스푸트니크 1호==는 최초의 인공위성(1957년)이고, ==아폴로 11호==의 우주인이 처음으로 달에 내렸어요(1969년)."
      },
      {
       "type": "table",
       "head": [
        "우리나라의 우주 탐사",
        "뜻깊은 점"
       ],
       "rows": [
        [
         "누리호 (2022년 발사 성공)",
         "우리 기술로 만든 로켓으로 위성을 우주에 올림"
        ],
        [
         "다누리 (2022년 발사)",
         "달 둘레를 도는 우리나라의 첫 달 탐사선"
        ]
       ]
      },
      {
       "type": "tip",
       "kind": "구분",
       "title": "누리호와 다누리",
       "text": "**누리호**는 위성을 싣고 가는 **로켓**이고, **다누리**는 달을 도는 **탐사선**이에요."
      },
      {
       "type": "mistake",
       "wrong": "다누리는 달 표면에 내려앉은 탐사차이다.",
       "right": "다누리는 달 둘레를 돌며 달을 관측하는 탐사선이다.",
       "why": "달에 내리지 않고 둘레를 돌면서 사진을 찍고 자료를 모아요."
      },
      {
       "type": "exam",
       "text": "중요한 사건을 **일어난 차례대로** 늘어놓는 문제가 나와요."
      },
      {
       "type": "more",
       "title": "더 알아보기",
       "text": "보이저 1호와 2호는 목성과 토성을 지나 지금도 태양에서 멀어지며 날아가고 있어요."
      }
     ]
    },
    {
     "id": "s2-8-2-l3-c3",
     "title": "우주 탐사가 준 영향",
     "star": 2,
     "blocks": [
      {
       "type": "key",
       "star": true,
       "text": "우주 탐사로 우주를 이해할 뿐 아니라, 새로 얻은 기술을 ==생활에 이용==해요."
      },
      {
       "type": "table",
       "head": [
        "이용",
        "예"
       ],
       "rows": [
        [
         "기상 위성",
         "날씨 예보, 태풍 관측"
        ],
        [
         "방송 통신 위성",
         "먼 나라의 방송과 통신"
        ],
        [
         "위성 위치 확인 시스템(GPS)",
         "길 찾기, 내 위치 알기"
        ],
        [
         "우주에서 쓰려고 발전시킨 기술",
         "메모리 폼, 정수기, 동결 건조 식품"
        ]
       ]
      },
      {
       "type": "figure",
       "src": "science/img/s2-8-2-debris.svg",
       "alt": "지구 둘레를 도는 수많은 우주 쓰레기와 그 바깥의 인공위성",
       "caption": "우주 쓰레기"
      },
      {
       "type": "key",
       "star": true,
       "text": "**우주 쓰레기**: 고장 난 위성이나 로켓의 조각이에요. ==매우 빠르게 돌고 있어서== 인공위성이나 우주선과 부딪치면 위험해요."
      },
      {
       "type": "tip",
       "kind": "이해",
       "title": "작아도 위험해요",
       "text": "우주 쓰레기는 **총알보다 빠르게** 움직여서 작은 조각도 큰 피해를 줄 수 있어요."
      },
      {
       "type": "mistake",
       "wrong": "우주 쓰레기는 작아서 위험하지 않다.",
       "right": "우주 쓰레기는 매우 빨라서 작아도 위험하다.",
       "why": "우주 쓰레기를 줄이고 치우는 방법을 연구하고 있어요."
      },
      {
       "type": "exam",
       "text": "우주 탐사 기술을 **생활에 이용한 예**를 고르는 문제가 나와요."
      }
     ]
    }
   ],
   "questions": [
    {
     "id": "s2-8-2-l3-mc01",
     "type": "mc",
     "instruction": "그림은 우주를 탐사하는 여러 장비예요. 이에 대한 설명으로 옳은 것을 고르세요.",
     "text": "",
     "figure": {
      "src": "science/img/s2-8-2-q-probe.svg",
      "alt": "(가) 지구 둘레를 도는 인공위성, (나) 통 모양의 우주 망원경, (다) 바퀴를 달고 천체의 표면에 있는 탐사차, (라) 커다란 태양 전지판이 여러 장 달린 우주 정거장"
     },
     "options": [
      "(나)는 대기의 영향을 받지 않고 천체를 관측한다.",
      "(가)는 달의 표면을 돌아다니며 흙을 조사한다.",
      "(다)는 지구 둘레를 돌며 날씨를 관측한다.",
      "(라)는 사람이 탈 수 없는 장비이다.",
      "(가)~(라)는 모두 땅 위에서만 쓴다."
     ],
     "answer": 0,
     "explanation": "(나)는 우주 망원경이라 지구 대기 밖에서 관측해요. (가)는 인공위성, (다)는 탐사차, (라)는 우주 정거장이에요.",
     "cardRef": "s2-8-2-l3-c1",
     "star": true
    },
    {
     "id": "s2-8-2-l3-mc02",
     "type": "mc",
     "instruction": "그림의 네 장비가 하는 일을 <보기>에 적었어요. 옳은 것끼리 묶은 것을 고르세요.",
     "text": "",
     "figure": {
      "src": "science/img/s2-8-2-q-probe.svg",
      "alt": "(가) 지구 둘레를 도는 인공위성, (나) 통 모양의 우주 망원경, (다) 바퀴를 달고 천체의 표면에 있는 탐사차, (라) 커다란 태양 전지판이 여러 장 달린 우주 정거장"
     },
     "statements": [
      "ㄱ. (다)는 화성 같은 천체의 표면을 돌아다니며 조사한다.",
      "ㄴ. (라)에서는 우주인이 머물며 실험을 한다.",
      "ㄷ. (가)는 저절로 생겨나 지구 둘레를 도는 천체이다."
     ],
     "options": [
      "ㄱ",
      "ㄷ",
      "ㄱ, ㄴ",
      "ㄴ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
     ],
     "answer": 2,
     "fixedOrder": true,
     "explanation": "(다)는 탐사차, (라)는 우주인이 머무는 우주 정거장이에요. ㄷ: 인공위성 (가)는 사람이 만들어 띄운 장비예요.",
     "cardRef": "s2-8-2-l3-c1",
     "star": true
    },
    {
     "id": "s2-8-2-l3-mc03",
     "type": "mc",
     "instruction": "우주 망원경으로 천체를 관측하면 땅 위의 망원경보다 좋은 점을 고르세요.",
     "text": "",
     "options": [
      "대기의 영향을 받지 않아 선명하게 보인다.",
      "별까지의 거리가 절반으로 줄어든다.",
      "망원경을 만들고 고치기가 쉽다.",
      "낮에 태양빛을 받지 않는다.",
      "빛이 없는 천체도 스스로 빛나게 한다."
     ],
     "answer": 0,
     "explanation": "대기가 별빛을 흔들고 일부를 막아요. 대기 밖에서는 이런 영향이 없어서 선명하게 보여요.",
     "cardRef": "s2-8-2-l3-c1",
     "star": true
    },
    {
     "id": "s2-8-2-l3-mc04",
     "type": "mc",
     "instruction": "인공위성을 이용하는 예가 아닌 것을 고르세요.",
     "text": "",
     "options": [
      "지진파로 지구 내부의 구조를 조사한다.",
      "구름의 움직임을 보고 날씨를 예보한다.",
      "다른 나라의 운동 경기를 실시간으로 본다.",
      "휴대 전화로 내 위치를 찾는다.",
      "태풍이 움직이는 길을 관측한다."
     ],
     "answer": 0,
     "explanation": "지진파는 땅속으로 전해지는 떨림이라 인공위성이 아니라 지진계로 조사해요.",
     "cardRef": "s2-8-2-l3-c3",
     "star": true
    },
    {
     "id": "s2-8-2-l3-mc05",
     "type": "mc",
     "instruction": "우주 탐사의 역사에서 먼저 일어난 일부터 차례대로 나타낸 것을 고르세요.",
     "text": "",
     "options": [
      "스푸트니크 1호 발사 → 아폴로 11호 달 착륙 → 허블 우주 망원경 발사 → 누리호 발사 성공",
      "아폴로 11호 달 착륙 → 스푸트니크 1호 발사 → 허블 우주 망원경 발사 → 누리호 발사 성공",
      "스푸트니크 1호 발사 → 허블 우주 망원경 발사 → 아폴로 11호 달 착륙 → 누리호 발사 성공",
      "허블 우주 망원경 발사 → 스푸트니크 1호 발사 → 누리호 발사 성공 → 아폴로 11호 달 착륙",
      "누리호 발사 성공 → 허블 우주 망원경 발사 → 아폴로 11호 달 착륙 → 스푸트니크 1호 발사"
     ],
     "answer": 0,
     "explanation": "스푸트니크 1호는 1957년, 아폴로 11호는 1969년, 허블 우주 망원경은 1990년, 누리호는 2022년이에요.",
     "cardRef": "s2-8-2-l3-c2",
     "star": true
    },
    {
     "id": "s2-8-2-l3-mc06",
     "type": "mc",
     "instruction": "우리나라의 달 탐사선 다누리에 대한 설명으로 옳은 것을 고르세요.",
     "text": "",
     "options": [
      "달 둘레를 돌며 달을 관측한다.",
      "달 표면에 내려 흙을 가지고 돌아왔다.",
      "위성을 싣고 우주로 가는 로켓이다.",
      "우주인을 태우고 달에 다녀왔다.",
      "화성의 표면을 돌아다닌다."
     ],
     "answer": 0,
     "explanation": "다누리는 2022년에 발사된 우리나라의 첫 달 탐사선이에요. 달 둘레를 돌면서 자료를 모아요.",
     "cardRef": "s2-8-2-l3-c2",
     "star": true
    },
    {
     "id": "s2-8-2-l3-mc07",
     "type": "mc",
     "instruction": "우주 쓰레기에 대한 설명으로 옳은 것을 고르세요.",
     "text": "",
     "options": [
      "매우 빠르게 움직여 인공위성과 부딪치면 위험하다.",
      "크기가 작은 조각은 위험하지 않다.",
      "우주에서 저절로 생겨난 별의 조각이다.",
      "지구 둘레에서 멈추어 있다.",
      "인공위성을 많이 쏘아 올릴수록 줄어든다."
     ],
     "answer": 0,
     "explanation": "고장 난 위성이나 로켓의 조각이 지구 둘레를 매우 빠르게 돌아요. 작은 조각도 큰 피해를 줄 수 있어요.",
     "cardRef": "s2-8-2-l3-c3",
     "star": true
    },
    {
     "id": "s2-8-2-l3-mc08",
     "type": "mc",
     "instruction": "우주 탐사를 위해 발전시킨 기술을 생활에 이용한 예로 알맞은 것을 고르세요.",
     "text": "",
     "options": [
      "충격을 줄여 주는 메모리 폼 베개",
      "방바닥을 데우는 온돌",
      "그림자로 시각을 아는 해시계",
      "방향을 알려 주는 나침반",
      "글자를 찍어 내는 활판 인쇄"
     ],
     "answer": 0,
     "explanation": "메모리 폼은 우주선과 비행기 의자의 충격을 줄이려고 만든 소재예요. 나머지는 우주 탐사보다 훨씬 전부터 썼어요.",
     "cardRef": "s2-8-2-l3-c3",
     "star": true
    },
    {
     "id": "s2-8-2-l3-mc09",
     "type": "mc",
     "instruction": "우주 탐사의 의의로 알맞지 않은 것을 고르세요.",
     "text": "",
     "options": [
      "태풍이나 지진이 일어나지 않게 막을 수 있다.",
      "우주와 지구를 더 잘 이해할 수 있다.",
      "새로운 과학 기술을 발전시킬 수 있다.",
      "우주에서 지구에 부족한 자원을 찾아볼 수 있다.",
      "새로 얻은 기술을 생활에 이용할 수 있다."
     ],
     "answer": 0,
     "explanation": "인공위성으로 태풍을 관측해 대비할 수는 있지만, 태풍이나 지진이 일어나는 것을 막을 수는 없어요.",
     "cardRef": "s2-8-2-l3-c3",
     "star": false
    },
    {
     "id": "s2-8-2-l3-ox01",
     "type": "ox",
     "instruction": "맞으면 O, 틀리면 X를 고르세요.",
     "text": "사람이 처음으로 달에 내린 것은 아폴로 11호 때이다.",
     "answer": true,
     "explanation": "1969년에 아폴로 11호의 우주인이 처음으로 달 표면을 걸었어요.",
     "cardRef": "s2-8-2-l3-c2",
     "star": true
    },
    {
     "id": "s2-8-2-l3-ox02",
     "type": "ox",
     "instruction": "맞으면 O, 틀리면 X를 고르세요.",
     "text": "우주 망원경을 우주에 띄우는 까닭은 별까지의 거리를 크게 줄이기 위해서이다.",
     "answer": false,
     "explanation": "별은 아주 멀어서 거리는 거의 그대로예요. 지구 대기의 영향을 받지 않으려고 띄워요.",
     "cardRef": "s2-8-2-l3-c1",
     "star": true
    },
    {
     "id": "s2-8-2-l3-ox03",
     "type": "ox",
     "instruction": "맞으면 O, 틀리면 X를 고르세요.",
     "text": "우주에서 쓰려고 발전시킨 기술은 생활에는 쓸 수 없다.",
     "answer": false,
     "explanation": "메모리 폼, 정수기, 동결 건조 식품처럼 생활에 쓰는 예가 많아요.",
     "cardRef": "s2-8-2-l3-c3",
     "star": true
    },
    {
     "id": "s2-8-2-l3-sa01",
     "type": "short",
     "instruction": "빈칸에 알맞은 말을 쓰세요.",
     "text": "지구 같은 천체의 둘레를 돌도록 사람이 만들어 쏘아 올린 장치를 ___(이)라고 한다.",
     "answers": [
      "인공위성",
      "위성"
     ],
     "explanation": "날씨 예보, 방송 통신, 길 찾기에 이용해요. 최초의 인공위성은 스푸트니크 1호예요.",
     "cardRef": "s2-8-2-l3-c1",
     "star": true
    },
    {
     "id": "s2-8-2-l3-sa02",
     "type": "short",
     "instruction": "빈칸에 알맞은 말을 쓰세요.",
     "text": "지구 둘레를 돌고 있는 고장 난 인공위성이나 로켓의 조각을 ___(이)라고 한다.",
     "answers": [
      "우주 쓰레기",
      "우주쓰레기"
     ],
     "explanation": "매우 빠르게 움직여서 인공위성이나 우주선과 부딪치면 위험해요.",
     "cardRef": "s2-8-2-l3-c3",
     "star": true
    },
    {
     "id": "s2-8-2-l3-sa03",
     "type": "short",
     "instruction": "빈칸에 알맞은 말을 쓰세요.",
     "text": "사람이 오랫동안 머물며 과학 실험을 할 수 있게 만든, 지구 둘레를 도는 시설을 우주 ___(이)라고 한다.",
     "answers": [
      "정거장",
      "우주 정거장"
     ],
     "explanation": "여러 나라가 함께 만든 국제 우주 정거장이 있어요.",
     "cardRef": "s2-8-2-l3-c1",
     "star": true
    }
   ]
  }
 }
};
