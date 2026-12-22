#!/usr/bin/env python3
"""문법 문제은행(grammar/*.json)을 앱이 읽는 js/grammar-data.js 하나로 묶는다 (U4, docs/08_MODE_GRAMMAR.md 2장).

PC 파일(file://)로 열면 브라우저가 fetch로 JSON을 읽지 못한다. 그래서 JSON을 그대로
window.GRAMMAR_BANK = {...} 로 감싼 JS 파일을 만들고, 앱은 <script>로 이 파일만 읽는다.

쓰는 법 (저장소 맨 위 폴더에서, 파이썬 3 표준 라이브러리만 씀):
    python3 tools/build_grammar_data.py           # js/grammar-data.js를 다시 만든다
    python3 tools/build_grammar_data.py --check   # 다시 만들 필요가 있는지만 본다 (다르면 1로 끝남)

문제은행 JSON을 고쳤으면 이 스크립트로 js/grammar-data.js를 다시 만들어 함께 커밋한다.
문제 내용(문제·정답·해설)은 바꾸지 않고 그대로 옮긴다. 모양이 틀린 문제를 찾으면 알려 주고 멈춘다.

묶은 모양:
    window.GRAMMAR_BANK = {
      "indexes": [ grammar/index.json 내용, (나중에) grammar/index-m2.json 내용, ... ],
      "units": { "m1-g01": grammar/m1-g01.json 내용, ... },
      "advanced": { "m1-g01": grammar/advanced/m1-g01.json 내용, ... },  (U6 고난이도, docs/08_MODE_GRAMMAR.md 11장)
      "final": { "m1-g01": grammar/final/m1-g01.json 내용, ... }         (U8 종합 시험, docs/08_MODE_GRAMMAR.md 13장)
    };

고난이도 파일(grammar/advanced/*.json)은 index 없이 폴더 안 파일을 모두 읽는다. 파일의 unitId가 기본 문제은행에 있는
단원이어야 하고, 문제 id는 기본 문제와도 겹치면 안 된다. 문제마다 있는 trap(검토용 함정 한 줄)도 그대로 옮긴다 (화면에는 안 보인다).
종합 시험 파일(grammar/final/*.json, level "final")도 고난이도 파일과 같은 규칙으로 확인해서 묶는다.
"""

import json
import os
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
GRAMMAR_DIR = os.path.join(ROOT, "grammar")
ADVANCED_DIR = os.path.join(GRAMMAR_DIR, "advanced")
FINAL_DIR = os.path.join(GRAMMAR_DIR, "final")
# 따로 둔 문제 폴더: (폴더 이름, 파일의 level, 묶은 자료의 칸 이름)
EXTRA_LEVELS = (("advanced", "advanced", "advanced"), ("final", "final", "final"))
OUT_PATH = os.path.join(ROOT, "js", "grammar-data.js")
TYPES = ("mc", "short", "writing")

HEADER = (
    "// grammar-data.js — 문법 문제은행(grammar/*.json)을 묶은 파일. 손으로 고치지 마세요\n"
    "// 문제은행을 고쳤으면 저장소 맨 위 폴더에서 다시 만든다: python3 tools/build_grammar_data.py\n"
    "// PC 파일(file://)에서도 열리게 fetch 대신 <script>로 읽는다 (docs/08_MODE_GRAMMAR.md 2장)\n"
)


def is_text(x):
    return isinstance(x, str) and x.strip() != ""


def is_text_list(x):
    return isinstance(x, list) and len(x) > 0 and all(is_text(s) for s in x)


def read_json(path, problems):
    try:
        with open(path, encoding="utf-8") as f:
            return json.load(f)
    except (OSError, ValueError) as e:
        problems.append("%s: 읽지 못했어요 (%s)" % (os.path.relpath(path, ROOT), e))
        return None


def check_question(q, where, problems):
    """문제 하나의 모양을 본다. 내용(맞는 답인지)은 보지 않는다."""
    if not isinstance(q, dict):
        problems.append("%s: 문제가 객체가 아니에요" % where)
        return
    qid = q.get("id")
    here = "%s %s" % (where, qid)
    if not is_text(qid):
        problems.append("%s: id가 없어요" % where)
    if q.get("type") not in TYPES:
        problems.append("%s: type은 mc, short, writing 가운데 하나여야 해요" % here)
        return
    if not isinstance(q.get("instruction"), str):
        problems.append("%s: instruction이 없어요" % here)
    if not isinstance(q.get("explanation"), str):
        problems.append("%s: explanation이 없어요" % here)
    if q["type"] == "mc":
        options = q.get("options")
        if not is_text_list(options) or len(options) < 2:
            problems.append("%s: options는 보기 글 2개 이상이어야 해요" % here)
        elif not (isinstance(q.get("answer"), int) and not isinstance(q.get("answer"), bool)
                  and 0 <= q["answer"] < len(options)):
            problems.append("%s: answer는 options의 0부터 세는 번호여야 해요" % here)
        if not isinstance(q.get("text"), str):
            problems.append("%s: text가 없어요 (없으면 빈 글 \"\")" % here)
    elif q["type"] == "short":
        if not is_text(q.get("text")):
            problems.append("%s: text가 없어요" % here)
        if not is_text_list(q.get("answers")):
            problems.append("%s: answers는 정답 글 1개 이상이어야 해요" % here)
    else:
        if not is_text(q.get("korean")):
            problems.append("%s: korean이 없어요" % here)
        if not isinstance(q.get("hint", ""), str):
            problems.append("%s: hint는 글이어야 해요" % here)
        if not is_text_list(q.get("modelAnswers")):
            problems.append("%s: modelAnswers는 모범답안 1개 이상이어야 해요" % here)


def check_concept(concept, where, problems):
    """개념 카드 (U10, docs/08_MODE_GRAMMAR.md 15장).

    옛 모양: summary(글), points(글 목록), examples([{en, ko}])
    새 모양: 위에 더해 formula(핵심 공식 글 목록), sections([{title, points, table, mistakes}]),
             examples마다 mark(밑줄 칠 말, 예문 안에 그대로 있어야 함)와 tag(꼬리표 글)
             tips(팁 글 목록, 3개까지, 한 줄 80자 안쪽, U19)
    예: {"sections": [{"title": "모양", "table": {"head": ["주어", "be동사"], "rows": [["I", "am"]]},
                       "mistakes": [{"wrong": "I is", "right": "I am", "why": "I 뒤에는 am"}]}]} → 문제 없음
        {"examples": [{"en": "I am a student.", "mark": "is"}]} → "mark(is)가 예문 안에 없어요"
    """
    if not isinstance(concept, dict) or not isinstance(concept.get("summary", ""), str) \
            or not isinstance(concept.get("points", []), list) or not isinstance(concept.get("examples", []), list):
        problems.append("%s: concept 모양이 틀려요 (summary 글, points 목록, examples 목록)" % where)
        return
    for i, ex in enumerate(concept.get("examples", [])):
        if not isinstance(ex, dict) or not is_text(ex.get("en")):
            problems.append("%s: concept.examples %d번째에 en이 없어요" % (where, i + 1))
            continue
        mark = ex.get("mark")
        if mark is not None and (not is_text(mark) or mark not in ex["en"]):
            problems.append("%s: concept.examples %d번째 mark(%s)가 예문 안에 없어요" % (where, i + 1, mark))
        tag = ex.get("tag")
        if tag is not None and not is_text(tag):
            problems.append("%s: concept.examples %d번째 tag는 글이어야 해요" % (where, i + 1))
    formula = concept.get("formula", [])
    if not isinstance(formula, list) or not all(is_text(x) for x in formula):
        problems.append("%s: concept.formula는 글 목록이어야 해요" % where)
    tips = concept.get("tips", [])
    if not isinstance(tips, list) or not all(is_text(x) for x in tips):
        problems.append("%s: concept.tips는 글 목록이어야 해요" % where)
    elif len(tips) > 3 or any(len(x) > 80 for x in tips):
        problems.append("%s: concept.tips는 3개까지, 한 줄 80자 안쪽이어야 해요" % where)
    sections = concept.get("sections", [])
    if not isinstance(sections, list):
        problems.append("%s: concept.sections는 목록이어야 해요" % where)
        return
    for i, sec in enumerate(sections):
        here = "%s: concept.sections %d번째" % (where, i + 1)
        if not isinstance(sec, dict) or not is_text(sec.get("title")):
            problems.append("%s에 title이 없어요" % here)
            continue
        points = sec.get("points", [])
        if not isinstance(points, list) or not all(is_text(x) for x in points):
            problems.append("%s의 points는 글 목록이어야 해요" % here)
        table = sec.get("table")
        if table is not None:
            head = table.get("head") if isinstance(table, dict) else None
            rows = table.get("rows") if isinstance(table, dict) else None
            if not is_text_list(head) or not isinstance(rows, list) or not rows or not all(
                    isinstance(r, list) and len(r) == len(head) and all(isinstance(c, str) for c in r) for r in rows):
                problems.append("%s의 table은 head(글 목록)와 rows(head와 칸 수가 같은 줄 목록)가 있어야 해요" % here)
        mistakes = sec.get("mistakes", [])
        if not isinstance(mistakes, list):
            mistakes = [None]
        for j, m in enumerate(mistakes):
            if not isinstance(m, dict) or not is_text(m.get("wrong")) or not is_text(m.get("right")) \
                    or not isinstance(m.get("why", ""), str):
                problems.append("%s의 mistakes %d번째에는 wrong과 right(글)가 있어야 해요" % (here, j + 1))


def check_unit(unit, entry, file_name, problems, warnings, seen_ids):
    where = "grammar/" + file_name
    if not isinstance(unit, dict):
        problems.append("%s: 단원이 객체가 아니에요" % where)
        return
    if unit.get("id") != entry.get("id"):
        problems.append("%s: 단원 id(%s)가 index의 id(%s)와 달라요" % (where, unit.get("id"), entry.get("id")))
    if not is_text(unit.get("title")):
        problems.append("%s: title이 없어요" % where)
    check_concept(unit.get("concept"), where, problems)
    questions = unit.get("questions")
    if not isinstance(questions, list):
        problems.append("%s: questions 목록이 없어요" % where)
        return
    counts = dict((t, 0) for t in TYPES)
    for i, q in enumerate(questions):
        check_question(q, "%s %d번째 문제" % (where, i + 1), problems)
        if isinstance(q, dict):
            if q.get("type") in counts:
                counts[q["type"]] += 1
            qid = q.get("id")
            if is_text(qid):
                if qid in seen_ids:
                    problems.append("%s: 문제 id %s가 %s에도 있어요 (id는 겹치면 안 돼요)" % (where, qid, seen_ids[qid]))
                seen_ids[qid] = where
    want = entry.get("counts")
    if isinstance(want, dict) and any(want.get(t) != counts[t] for t in TYPES):
        warnings.append("%s: index의 counts %s와 실제 문제 수 %s가 달라요 (앱은 실제 문제를 다 읽어요)"
                        % (where, json.dumps(want, ensure_ascii=False), json.dumps(counts, ensure_ascii=False)))


def check_advanced(adv, file_name, units, problems, seen_ids, folder="advanced", level="advanced"):
    """고난이도(U6)·종합 시험(U8) 파일 하나의 모양을 본다. 내용(맞는 답인지)은 보지 않는다."""
    where = "grammar/%s/%s" % (folder, file_name)
    if not isinstance(adv, dict):
        problems.append("%s: 파일이 객체가 아니에요" % where)
        return None
    unit_id = adv.get("unitId")
    if not is_text(unit_id) or unit_id not in units:
        problems.append("%s: unitId(%s)가 기본 문제은행에 있는 단원이 아니에요" % (where, unit_id))
        return None
    if adv.get("level") != level:
        problems.append("%s: level은 \"%s\"여야 해요" % (where, level))
    if file_name != unit_id + ".json":
        problems.append("%s: 파일 이름은 단원 id와 같아야 해요 (%s.json)" % (where, unit_id))
    questions = adv.get("questions")
    if not isinstance(questions, list) or len(questions) == 0:
        problems.append("%s: questions 목록이 없어요" % where)
        return None
    for i, q in enumerate(questions):
        check_question(q, "%s %d번째 문제" % (where, i + 1), problems)
        qid = q.get("id") if isinstance(q, dict) else None
        if is_text(qid):
            if qid in seen_ids:
                problems.append("%s: 문제 id %s가 %s에도 있어요 (id는 겹치면 안 돼요)" % (where, qid, seen_ids[qid]))
            seen_ids[qid] = where
    return unit_id


def level_files(folder):
    path = os.path.join(GRAMMAR_DIR, folder)
    if not os.path.isdir(path):
        return []
    return sorted(n for n in os.listdir(path) if n.endswith(".json"))


def index_files():
    names = sorted(n for n in os.listdir(GRAMMAR_DIR)
                   if n.endswith(".json") and (n == "index.json" or n.startswith("index-")))
    # index.json을 맨 앞에
    names.sort(key=lambda n: (n != "index.json", n))
    return names


def build():
    """묶은 JS 글, 문제 목록, 알림 목록을 돌려준다."""
    problems, warnings = [], []
    bank = {"indexes": [], "units": {}, "advanced": {}, "final": {}}
    seen_ids = {}
    names = index_files()
    if not names:
        problems.append("grammar/index.json이 없어요")
    for name in names:
        index = read_json(os.path.join(GRAMMAR_DIR, name), problems)
        if index is None:
            continue
        units = index.get("units") if isinstance(index, dict) else None
        plan = index.get("testPlan") if isinstance(index, dict) else None
        if not isinstance(units, list):
            problems.append("grammar/%s: units 목록이 없어요" % name)
            continue
        if not isinstance(plan, dict) or any(not isinstance(plan.get(t), int) or plan.get(t) < 0 for t in TYPES):
            problems.append("grammar/%s: testPlan에 mc, short, writing 개수가 있어야 해요" % name)
        bank["indexes"].append(index)
        for entry in units:
            if not isinstance(entry, dict) or not is_text(entry.get("id")) or not is_text(entry.get("file")):
                problems.append("grammar/%s: 단원마다 id와 file이 있어야 해요" % name)
                continue
            if entry["id"] in bank["units"]:
                problems.append("grammar/%s: 단원 id %s가 두 번 있어요" % (name, entry["id"]))
                continue
            file_name = entry["file"]
            if os.path.basename(file_name) != file_name:
                problems.append("grammar/%s: file은 grammar 폴더 안 파일 이름이어야 해요 (%s)" % (name, file_name))
                continue
            unit = read_json(os.path.join(GRAMMAR_DIR, file_name), problems)
            if unit is None:
                continue
            check_unit(unit, entry, file_name, problems, warnings, seen_ids)
            bank["units"][entry["id"]] = unit
    for folder, level, key in EXTRA_LEVELS:
        for name in level_files(folder):
            extra = read_json(os.path.join(GRAMMAR_DIR, folder, name), problems)
            if extra is None:
                continue
            unit_id = check_advanced(extra, name, bank["units"], problems, seen_ids, folder, level)
            if unit_id is not None:
                bank[key][unit_id] = extra
    body = json.dumps(bank, ensure_ascii=False, indent=1)
    text = HEADER + "window.GRAMMAR_BANK = " + body + ";\n"
    return text, problems, warnings


def main(argv):
    check_only = "--check" in argv[1:]
    text, problems, warnings = build()
    for w in warnings:
        print("알림: " + w)
    if problems:
        for p in problems:
            print("문제: " + p)
        print("모양이 틀린 곳이 있어서 js/grammar-data.js를 만들지 않았어요.")
        return 1
    old = None
    if os.path.exists(OUT_PATH):
        with open(OUT_PATH, encoding="utf-8") as f:
            old = f.read()
    if check_only:
        if old == text:
            print("js/grammar-data.js가 grammar/*.json과 같아요.")
            return 0
        print("js/grammar-data.js가 grammar/*.json과 달라요. python3 tools/build_grammar_data.py로 다시 만들어 주세요.")
        return 1
    if old == text:
        print("js/grammar-data.js가 이미 grammar/*.json과 같아요. 바꾸지 않았어요.")
        return 0
    with open(OUT_PATH, "w", encoding="utf-8", newline="\n") as f:
        f.write(text)
    print("js/grammar-data.js를 다시 만들었어요 (%d바이트, 고난이도 %d단원, 종합 %d단원)."
          % (len(text.encode("utf-8")), text.count('"level": "advanced"'), text.count('"level": "final"')))
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv))
