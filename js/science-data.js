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
        "status": "review"
       },
       {
        "id": "s2-1-1-l3",
        "order": 3,
        "title": "용해도",
        "file": "s2-1-1-l3.json",
        "status": "review"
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
        "file": null,
        "status": "planned"
       },
       {
        "id": "s2-1-2-l2",
        "order": 2,
        "title": "밀도 차로 분리하기",
        "file": null,
        "status": "planned"
       },
       {
        "id": "s2-1-2-l3",
        "order": 3,
        "title": "용해도 차로 분리하기(거름·재결정)",
        "file": null,
        "status": "planned"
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
        "id": "s2-2-1-l1",
        "order": 1,
        "title": "지구 내부 구조",
        "file": null,
        "status": "planned"
       },
       {
        "id": "s2-2-1-l2",
        "order": 2,
        "title": "광물과 광물 구별",
        "file": null,
        "status": "planned"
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
        "file": null,
        "status": "planned"
       },
       {
        "id": "s2-2-2-l2",
        "order": 2,
        "title": "퇴적암과 변성암",
        "file": null,
        "status": "planned"
       },
       {
        "id": "s2-2-2-l3",
        "order": 3,
        "title": "암석의 순환",
        "file": null,
        "status": "planned"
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
        "file": null,
        "status": "planned"
       },
       {
        "id": "s2-2-3-l2",
        "order": 2,
        "title": "판과 판의 경계",
        "file": null,
        "status": "planned"
       },
       {
        "id": "s2-2-3-l3",
        "order": 3,
        "title": "화산대와 지진대",
        "file": null,
        "status": "planned"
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
        "file": null,
        "status": "planned"
       },
       {
        "id": "s2-3-1-l2",
        "order": 2,
        "title": "빛의 반사와 평면거울",
        "file": null,
        "status": "planned"
       },
       {
        "id": "s2-3-1-l3",
        "order": 3,
        "title": "빛의 굴절과 렌즈",
        "file": null,
        "status": "planned"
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
        "title": "파동의 종류와 표현",
        "file": null,
        "status": "planned"
       },
       {
        "id": "s2-3-2-l2",
        "order": 2,
        "title": "소리의 세 요소",
        "file": null,
        "status": "planned"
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
        "file": null,
        "status": "planned"
       },
       {
        "id": "s2-4-1-l2",
        "order": 2,
        "title": "원소 기호와 원소 확인(불꽃 반응)",
        "file": null,
        "status": "planned"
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
        "file": null,
        "status": "planned"
       },
       {
        "id": "s2-4-2-l2",
        "order": 2,
        "title": "분자와 화학식",
        "file": null,
        "status": "planned"
       },
       {
        "id": "s2-4-2-l3",
        "order": 3,
        "title": "이온과 이온식",
        "file": null,
        "status": "planned"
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
        "file": null,
        "status": "planned"
       },
       {
        "id": "s2-5-1-l2",
        "order": 2,
        "title": "광합성에 영향을 주는 조건",
        "file": null,
        "status": "planned"
       },
       {
        "id": "s2-5-1-l3",
        "order": 3,
        "title": "잎의 구조와 증산 작용",
        "file": null,
        "status": "planned"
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
        "file": null,
        "status": "planned"
       },
       {
        "id": "s2-5-2-l2",
        "order": 2,
        "title": "광합성과 호흡 비교",
        "file": null,
        "status": "planned"
       },
       {
        "id": "s2-5-2-l3",
        "order": 3,
        "title": "양분의 이동과 저장",
        "file": null,
        "status": "planned"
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
        "file": null,
        "status": "planned"
       },
       {
        "id": "s2-6-1-l2",
        "order": 2,
        "title": "소화 기관과 소화 효소",
        "file": null,
        "status": "planned"
       },
       {
        "id": "s2-6-1-l3",
        "order": 3,
        "title": "영양소의 흡수",
        "file": null,
        "status": "planned"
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
        "file": null,
        "status": "planned"
       },
       {
        "id": "s2-6-2-l2",
        "order": 2,
        "title": "혈액과 혈액 순환",
        "file": null,
        "status": "planned"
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
        "file": null,
        "status": "planned"
       },
       {
        "id": "s2-6-3-l2",
        "order": 2,
        "title": "배설",
        "file": null,
        "status": "planned"
       },
       {
        "id": "s2-6-3-l3",
        "order": 3,
        "title": "세포호흡과 기관계의 협력",
        "file": null,
        "status": "planned"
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
        "file": null,
        "status": "planned"
       },
       {
        "id": "s2-7-1-l2",
        "order": 2,
        "title": "정전기 유도와 검전기",
        "file": null,
        "status": "planned"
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
        "file": null,
        "status": "planned"
       },
       {
        "id": "s2-7-2-l2",
        "order": 2,
        "title": "저항의 직렬·병렬 연결",
        "file": null,
        "status": "planned"
       },
       {
        "id": "s2-7-2-l3",
        "order": 3,
        "title": "전기 에너지와 전력",
        "file": null,
        "status": "planned"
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
        "file": null,
        "status": "planned"
       },
       {
        "id": "s2-7-3-l2",
        "order": 2,
        "title": "자기장 속 전류가 받는 힘과 전동기",
        "file": null,
        "status": "planned"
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
        "file": null,
        "status": "planned"
       },
       {
        "id": "s2-8-1-l2",
        "order": 2,
        "title": "별의 밝기와 등급",
        "file": null,
        "status": "planned"
       },
       {
        "id": "s2-8-1-l3",
        "order": 3,
        "title": "별의 색과 표면 온도",
        "file": null,
        "status": "planned"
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
        "file": null,
        "status": "planned"
       },
       {
        "id": "s2-8-2-l2",
        "order": 2,
        "title": "팽창하는 우주",
        "file": null,
        "status": "planned"
       },
       {
        "id": "s2-8-2-l3",
        "order": 3,
        "title": "우주 탐사",
        "file": null,
        "status": "planned"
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
     "instruction": "그림은 액체 A, B, C를 같은 세기의 불꽃으로 가열할 때의 온도 변화예요. B의 평평한 구간이 A보다 긴 까닭을 고르세요.",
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
    "status": "draft",
    "note": "Claude 작성 견본. Gemini·GPT 과학 내용 검토 전."
   }
  }
 }
};
