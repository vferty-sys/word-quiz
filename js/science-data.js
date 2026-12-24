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
        "id": "s2-2-1-l1",
        "order": 1,
        "title": "지구 내부 구조",
        "file": "s2-2-1-l1.json",
        "status": "review"
       },
       {
        "id": "s2-2-1-l2",
        "order": 2,
        "title": "광물과 광물 구별",
        "file": "s2-2-1-l2.json",
        "status": "review"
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
  }
 }
};
