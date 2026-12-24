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
        "status": "ready"
       },
       {
        "id": "s2-2-1-l2",
        "order": 2,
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
        "status": "review"
       },
       {
        "id": "s2-2-3-l2",
        "order": 2,
        "title": "판과 판의 경계",
        "file": "s2-2-3-l2.json",
        "status": "review"
       },
       {
        "id": "s2-2-3-l3",
        "order": 3,
        "title": "화산대와 지진대",
        "file": "s2-2-3-l3.json",
        "status": "review"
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
   "order": 1,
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
   "order": 2,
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
    "note": "Claude 작성 (2026-12-24). Gemini·GPT 검토(2026-12-24) 뒤 부모님이 정한 것만 고침: OX 2."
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
         "셰일"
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
       "title": "큰 것부터 역·사·셰",
       "text": "알갱이가 큰 순서로 **자갈→역암, 모래→사암, 진흙→셰일**이에요. 응**회**암의 '회'는 재 회(灰)라서 **화산재**가 굳은 암석이에요."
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
    "note": "Claude 작성 (2026-12-24). Gemini·GPT 검토(2026-12-24) 뒤 부모님이 정한 것만 고침: 5지선다 3 <보기>."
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
         "역암, 사암, 셰일, 석회암, 응회암, 암염",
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
  }
 }
};
