#!/usr/bin/env python3
"""과학 자료(science/*.json)를 앱이 읽는 js/science-data.js 하나로 묶는다 (SC1, docs/science/S1_OVERVIEW.md 6장).

문법 묶음(tools/build_grammar_data.py)과 같은 방식이다. PC 파일(file://)로 열면 브라우저가 fetch로 JSON을
읽지 못해서, JSON을 그대로 window.SCIENCE_BANK = {...} 로 감싼 JS 파일을 만들고 앱은 <script>로 읽는다.
그림(science/img/*.svg)은 앱이 <img src>로 바로 불러오므로 묶지 않는다.

쓰는 법 (저장소 맨 위 폴더에서, 파이썬 3 표준 라이브러리만 씀):
    python3 tools/build_science_data.py           # js/science-data.js를 다시 만든다
    python3 tools/build_science_data.py --check   # 다시 만들 필요가 있는지만 본다 (다르면 1로 끝남)

카드·문제 내용(글·정답·해설·그림)은 바꾸지 않고 그대로 옮긴다. 모양이 틀린 곳을 찾으면 알려 주고 멈춘다.
목차(science/index.json)에서 status가 "ready"인 레슨 파일만 묶는다. 검토 전(review)·만들기 전(planned) 레슨은
목차에만 있고 내용은 묶지 않는다 (웹에 올라가지 않게, docs/science/S6_ROADMAP.md 2장).

묶은 모양:
    window.SCIENCE_BANK = {
      "index": science/index.json 내용,
      "lessons": { "s2-1-1-l1": science/s2-1-1-l1.json 내용, ... },
      "final": { "s2-1-1": science/final/s2-1-1.json 내용, ... }
    };

종합 시험 문제은행(SC7, S4 7장)은 science/final/{중단원 id}.json이다. 검토가 끝난(review.status "reviewed") 파일만 묶는다.
문제의 cardRef는 그 중단원의 묶인 레슨 카드여야 한다 ([카드 다시 보기]가 그 카드를 연다).
"""

import json
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SCIENCE_DIR = os.path.join(ROOT, "science")
FINAL_DIR = os.path.join(SCIENCE_DIR, "final")
INDEX_PATH = os.path.join(SCIENCE_DIR, "index.json")
OUT_PATH = os.path.join(ROOT, "js", "science-data.js")
TYPES = ("mc", "ox", "short")
BLOCK_TYPES = ("key", "formula", "table", "figure", "photo", "tip", "mistake", "exam", "more")
TIP_KINDS = ("암기", "이해", "구분")

HEADER = (
    "// science-data.js — 과학 자료(science/*.json)를 묶은 파일. 손으로 고치지 마세요\n"
    "// 과학 자료를 고쳤으면 저장소 맨 위 폴더에서 다시 만든다: python3 tools/build_science_data.py\n"
    "// PC 파일(file://)에서도 열리게 fetch 대신 <script>로 읽는다 (docs/science/S1_OVERVIEW.md 6장)\n"
)


def is_text(x):
    return isinstance(x, str) and x.strip() != ""


def is_text_list(x):
    return isinstance(x, list) and len(x) > 0 and all(is_text(s) for s in x)


def rel(path):
    return os.path.relpath(path, ROOT).replace(os.sep, "/")


def read_json(path, problems):
    try:
        with open(path, encoding="utf-8") as f:
            return json.load(f)
    except (OSError, ValueError) as e:
        problems.append("%s: 읽지 못했어요 (%s)" % (rel(path), e))
        return None


def check_image(src, where, problems):
    # 그림 주소는 index.html에서 본 자리: science/img/이름.svg (jpg·png도 됨). 파일이 실제로 있어야 한다
    # 예: "science/img/s2-1-1-heating-curve.svg" → 통과, "https://..." → 문제
    if not is_text(src) or not re.match(r"^science/img/[A-Za-z0-9._-]+\.(svg|jpg|jpeg|png)$", src):
        problems.append("%s: 그림 주소는 science/img/ 안 파일이어야 해요 (%s)" % (where, src))
        return
    if not os.path.isfile(os.path.join(ROOT, src)):
        problems.append("%s: 그림 파일이 없어요 (%s)" % (where, src))


def check_block(block, where, problems):
    if not isinstance(block, dict) or block.get("type") not in BLOCK_TYPES:
        problems.append("%s: 블록 종류가 틀렸어요 (%s)" % (where, block.get("type") if isinstance(block, dict) else block))
        return
    kind = block["type"]
    if kind in ("key", "formula", "exam", "more") and not is_text(block.get("text")):
        problems.append("%s: %s 블록에 text가 없어요" % (where, kind))
    elif kind == "table":
        head, rows = block.get("head"), block.get("rows")
        if not is_text_list(head) or not isinstance(rows, list) or not rows:
            problems.append("%s: table 블록에 head와 rows가 있어야 해요" % where)
        elif any(not isinstance(r, list) or len(r) != len(head) or not all(isinstance(c, str) for c in r) for r in rows):
            problems.append("%s: table 줄마다 칸 수가 head와 같아야 해요" % where)
    elif kind == "figure":
        check_image(block.get("src"), where, problems)
        if not is_text(block.get("alt")):
            problems.append("%s: figure 블록에 alt(그림 설명)가 없어요" % where)
    elif kind == "photo":
        # 출처가 다 채워진(status ok) 사진만 파일을 확인한다. 나머지는 앱이 숨긴다 (S5 3장)
        if block.get("status") == "ok":
            check_image(block.get("src"), where, problems)
            for k in ("author", "license", "sourceUrl"):
                if not is_text(block.get(k)):
                    problems.append("%s: status가 ok인 사진에 %s가 없어요" % (where, k))
    elif kind == "tip":
        if block.get("kind") not in TIP_KINDS or not is_text(block.get("text")):
            problems.append("%s: tip 블록은 kind(암기·이해·구분)와 text가 있어야 해요" % where)
    elif kind == "mistake":
        if not is_text(block.get("wrong")) or not is_text(block.get("right")):
            problems.append("%s: mistake 블록에 wrong과 right가 있어야 해요" % where)


def check_question(q, lesson_id, card_ids, problems, seen_ids):
    qid = q.get("id") if isinstance(q, dict) else None
    where = "%s 문제 %s" % (lesson_id, qid)
    if not is_text(qid) or not qid.startswith(lesson_id + "-"):
        problems.append("%s: 문제 id는 레슨 id로 시작해야 해요" % where)
        return None
    if qid in seen_ids:
        problems.append("%s: 문제 id가 두 번 있어요" % where)
    seen_ids.add(qid)
    kind = q.get("type")
    if kind not in TYPES:
        problems.append("%s: 문제 종류(type)는 mc·ox·short 중 하나예요" % where)
        return None
    if not is_text(q.get("instruction")) or not isinstance(q.get("text"), str):
        problems.append("%s: instruction과 text가 있어야 해요" % where)
    if not is_text(q.get("explanation")):
        problems.append("%s: explanation(해설)이 없어요" % where)
    if q.get("cardRef") not in card_ids:
        problems.append("%s: cardRef가 이 레슨의 카드가 아니에요 (%s)" % (where, q.get("cardRef")))
    if kind == "mc":
        opts, ans = q.get("options"), q.get("answer")
        if not is_text_list(opts) or len(opts) != 5:
            problems.append("%s: 5지선다 보기는 5개여야 해요" % where)
        elif not isinstance(ans, int) or isinstance(ans, bool) or not 0 <= ans < len(opts):
            problems.append("%s: answer는 0~4 번호여야 해요" % where)
        if "statements" in q and not is_text_list(q.get("statements")):
            problems.append("%s: statements(<보기>)는 글 목록이어야 해요" % where)
    elif kind == "ox":
        if not isinstance(q.get("answer"), bool):
            problems.append("%s: OX 문제의 answer는 true나 false여야 해요" % where)
    elif kind == "short":
        if not is_text_list(q.get("answers")):
            problems.append("%s: 단답 문제에 answers 목록이 없어요" % where)
    if "figure" in q:
        fig = q.get("figure")
        if not isinstance(fig, dict) or not is_text(fig.get("alt")):
            problems.append("%s: figure에 alt(그림 설명)가 없어요" % where)
        else:
            check_image(fig.get("src"), where, problems)
    return kind


def check_lesson(lesson, entry, plan, problems, seen_ids):
    lesson_id = entry["id"]
    if not isinstance(lesson, dict) or lesson.get("id") != lesson_id:
        problems.append("science/%s: 파일의 id가 목차의 %s와 달라요" % (entry["file"], lesson_id))
        return
    cards, questions = lesson.get("cards"), lesson.get("questions")
    if not isinstance(cards, list) or not cards:
        problems.append("%s: 카드(cards)가 없어요" % lesson_id)
        cards = []
    if not isinstance(questions, list) or not questions:
        problems.append("%s: 문제(questions)가 없어요" % lesson_id)
        questions = []
    card_ids = set()
    for card in cards:
        cid = card.get("id") if isinstance(card, dict) else None
        if not is_text(cid) or not cid.startswith(lesson_id + "-c") or cid in card_ids:
            problems.append("%s: 카드 id가 틀렸거나 두 번 있어요 (%s)" % (lesson_id, cid))
            continue
        card_ids.add(cid)
        if not is_text(card.get("title")) or not isinstance(card.get("blocks"), list) or not card["blocks"]:
            problems.append("%s: 카드에 title과 blocks가 있어야 해요" % cid)
            continue
        for block in card["blocks"]:
            check_block(block, cid, problems)
    counts = dict((t, 0) for t in TYPES)
    for q in questions:
        kind = check_question(q, lesson_id, card_ids, problems, seen_ids)
        if kind:
            counts[kind] += 1
    # 한 번 시험에 나오는 문제 수보다 문제은행이 적으면 시험을 낼 수 없다
    use = lesson.get("testPlan") if isinstance(lesson.get("testPlan"), dict) else plan
    for t in TYPES:
        if counts[t] < use.get(t, 0):
            problems.append("%s: %s 문제가 %d개라 시험 %d문제를 낼 수 없어요" % (lesson_id, t, counts[t], use.get(t, 0)))


def check_final(data, chapter_id, card_ids, plan, problems, seen_ids):
    # 종합 시험 문제은행 하나 (SC7). OX는 없다. 예: s2-1-1.json → 문제 id는 "s2-1-1-fmc01"·"s2-1-1-fsa01"
    if not isinstance(data, dict) or data.get("id") != chapter_id or data.get("kind") != "final":
        problems.append("science/final/%s.json: id는 중단원 id, kind는 final이어야 해요" % chapter_id)
        return
    questions = data.get("questions")
    if not isinstance(questions, list) or not questions:
        problems.append("%s 종합: 문제(questions)가 없어요" % chapter_id)
        return
    counts = dict((t, 0) for t in TYPES)
    for q in questions:
        kind = check_question(q, chapter_id, card_ids, problems, seen_ids)
        if kind:
            counts[kind] += 1
        if kind == "ox":
            problems.append("%s 종합 문제 %s: 종합 시험에는 OX를 넣지 않아요" % (chapter_id, q.get("id")))
        if isinstance(q, dict) and not re.match(r"^%s-f(mc|sa)\d+$" % re.escape(chapter_id), str(q.get("id"))):
            problems.append("%s 종합 문제 %s: 문제 id는 -fmc01·-fsa01 모양이어야 해요" % (chapter_id, q.get("id")))
    # 중단원 하나에서 가장 많이 나오는 때는 3개를 골랐을 때다 (5지선다 20 ÷ 3, 단답 5 ÷ 3)
    for t in TYPES:
        need = -(-plan.get(t, 0) // 3)
        if counts[t] < need:
            problems.append("%s 종합: %s 문제가 %d개라 모자라요 (%d개 이상)" % (chapter_id, t, counts[t], need))


def build():
    problems = []
    bank = {"index": None, "lessons": {}, "final": {}}
    index = read_json(INDEX_PATH, problems)
    if index is None:
        return None, problems
    bank["index"] = index
    plan = (index.get("testPlan") or {}).get("lesson") if isinstance(index, dict) else None
    if not isinstance(plan, dict) or any(not isinstance(plan.get(t), int) or plan.get(t) < 0 for t in TYPES):
        problems.append("science/index.json: testPlan.lesson에 mc, ox, short 개수가 있어야 해요")
        plan = {}
    final_plan = (index.get("testPlan") or {}).get("final") if isinstance(index, dict) else None
    if not isinstance(final_plan, dict) or any(not isinstance(final_plan.get(t), int) or final_plan.get(t) < 0 for t in TYPES):
        problems.append("science/index.json: testPlan.final에 mc, ox, short 개수가 있어야 해요")
        final_plan = {}
    seen_ids, ids, chapter_ids = set(), set(), set()
    for unit in index.get("units") or []:
        for chapter in unit.get("chapters") or []:
            chapter_ids.add(chapter.get("id"))
            for entry in chapter.get("lessons") or []:
                lid = entry.get("id")
                if not is_text(lid) or lid in ids:
                    problems.append("science/index.json: 레슨 id가 없거나 두 번 있어요 (%s)" % lid)
                    continue
                ids.add(lid)
                if entry.get("status") != "ready":
                    continue
                name = entry.get("file")
                if not is_text(name) or os.path.basename(name) != name:
                    problems.append("science/index.json: %s의 file은 science 폴더 안 파일 이름이어야 해요" % lid)
                    continue
                lesson = read_json(os.path.join(SCIENCE_DIR, name), problems)
                if lesson is None:
                    continue
                check_lesson(lesson, entry, plan, problems, seen_ids)
                bank["lessons"][lid] = lesson
            # 종합 시험 문제은행 (SC7): 파일이 있고 검토가 끝났을 때만
            path = os.path.join(FINAL_DIR, "%s.json" % chapter.get("id"))
            if os.path.isfile(path):
                data = read_json(path, problems)
                if isinstance(data, dict) and (data.get("review") or {}).get("status") == "reviewed":
                    card_ids = set(card.get("id") for entry in chapter.get("lessons") or [] if entry.get("id") in bank["lessons"]
                                   for card in bank["lessons"][entry["id"]].get("cards") or [])
                    check_final(data, chapter["id"], card_ids, final_plan, problems, seen_ids)
                    bank["final"][chapter["id"]] = data
    if not ids:
        problems.append("science/index.json: 레슨이 하나도 없어요")
    for name in sorted(os.listdir(FINAL_DIR)) if os.path.isdir(FINAL_DIR) else []:
        if name.endswith(".json") and name[:-5] not in chapter_ids:
            problems.append("science/final/%s: 목차에 없는 중단원이에요" % name)
    body = json.dumps(bank, ensure_ascii=False, indent=1)
    return HEADER + "window.SCIENCE_BANK = " + body + ";\n", problems


def main(argv):
    check_only = "--check" in argv[1:]
    text, problems = build()
    if problems:
        for p in problems:
            print("문제: " + p)
        print("모양이 틀린 곳이 있어서 js/science-data.js를 만들지 않았어요.")
        return 1
    old = None
    if os.path.exists(OUT_PATH):
        with open(OUT_PATH, encoding="utf-8") as f:
            old = f.read()
    if check_only:
        if old == text:
            print("js/science-data.js가 science/*.json과 같아요.")
            return 0
        print("js/science-data.js가 science/*.json과 달라요. python3 tools/build_science_data.py로 다시 만들어 주세요.")
        return 1
    if old == text:
        print("js/science-data.js가 이미 science/*.json과 같아요. 바꾸지 않았어요.")
        return 0
    with open(OUT_PATH, "w", encoding="utf-8", newline="\n") as f:
        f.write(text)
    print("js/science-data.js를 다시 만들었어요 (%d바이트, 묶은 레슨 %d개, 종합 시험 중단원 %d개)."
          % (len(text.encode("utf-8")), text.count('"cards":'), text.count('"kind": "final"')))
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv))
