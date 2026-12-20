# 문법 문제끼리 너무 닮은 문제(겹치는 문제)를 찾는 도구 (2026-12-20)
#
# 새 문제를 만들거나 고친 뒤에 돌린다. 앱에는 들어가지 않고, 문제를 만드는 사람(또는 AI)이 쓴다.
#   python3 tools/check_grammar_similar.py advanced/m1-g01 final/m1-g01   ← 그 파일의 문제만 검사
#   python3 tools/check_grammar_similar.py m1                              ← 중1 고난이도·종합 전부 검사
#   python3 tools/check_grammar_similar.py m1-g01                          ← 중1 기본 1단원 검사(기본 문제끼리 보기)
#
# 검사하는 파일의 문제 하나하나를 grammar/ 안의 모든 문제(기본·고난이도·종합, 모든 학년,
# 같은 파일의 다른 문제까지)와 두 가지로 비교한다.
#   [문장] 영어 문장이 거의 같다 (정답을 넣은 빈칸 문장, 4단어 이상 보기 문장, 주관식 문장, 모범답안 앞 2개)
#   [문제] 지시·문장·보기·답을 합친 문제 전체가 거의 같다 (단어 몇 개만 바꾼 문제)
# 비슷하다고 나온 문제는 사람이 보고 판단한다. 단어만 바꾼 문제면 새 문장으로 다시 쓴다.
# 끝에 "겹침 없음"이 나오면 기준을 넘는 문제가 없다는 뜻이다.
import difflib
import glob
import json
import os
import re
import sys

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'grammar')
SENT_LIMIT = 0.85   # 문장 비교 기준 (이 값 이상이면 "거의 같은 문장")
WHOLE_LIMIT = 0.75  # 문제 전체 비교 기준


def norm(t):
    # 예: "I don't know." → "i dont know"
    return re.sub(r'[^a-z ]', '', re.sub(r'\s+', ' ', t.lower())).strip()


def sentences(q):
    """문제에서 영어 문장을 뽑는다. 예: text "I ___ a student." + 정답 "am" → ["i am a student"]"""
    out = []
    t = q.get('text') or ''
    if q['type'] == 'mc':
        o = q['options']
        if t and '___' in t:
            out.append(t.replace('___', o[q['answer']]))
        else:
            out += [x for x in o if len(x.split()) >= 4]
    elif q['type'] == 'short':
        out.append(t.split(' (')[0].replace('___', q['answers'][0]))
    else:
        out += q['modelAnswers'][:2]
    return [s for s in (norm(x) for x in out) if len(s.split()) >= 3]


def whole_key(q):
    """문제 전체를 한 줄로 만든다 (지시 두 번째 줄·문장·보기·답·첫 모범답안)."""
    ins = q['instruction'].split('\n', 1)
    t = (q.get('text') or q.get('korean') or '') + (' ' + ins[1] if len(ins) > 1 else '')
    t += ' ' + ' '.join(q.get('options', [])) + ' ' + ' '.join(q.get('answers', []))
    t += ' ' + (q.get('modelAnswers') or [''])[0]
    return re.sub(r'\s+', ' ', t.lower()).strip()


def load_all():
    files = sorted(glob.glob(os.path.join(ROOT, 'm*-g*.json')))
    files += sorted(glob.glob(os.path.join(ROOT, 'advanced', 'm*-g*.json')))
    files += sorted(glob.glob(os.path.join(ROOT, 'final', 'm*-g*.json')))
    out = {}
    for f in files:
        rel = os.path.relpath(f, ROOT)[:-5]
        out[rel] = json.load(open(f, encoding='utf-8'))['questions']
    return out


def best_match(target, pool, limit):
    """target과 가장 닮은 (비율, id, 문장)을 찾는다. limit보다 낮으면 (0, '', '')."""
    sm = difflib.SequenceMatcher(None, autojunk=False)
    sm.set_seq2(target)
    best = (0.0, '', '')
    floor = max(limit, 0.0)
    for qid, s in pool:
        sm.set_seq1(s)
        if sm.real_quick_ratio() < floor or sm.quick_ratio() < floor:
            continue
        r = sm.ratio()
        if r >= floor and r > best[0]:
            best = (r, qid, s)
            floor = r
    return best


def pick_targets(args, banks):
    names = []
    for a in args:
        if re.fullmatch(r'm\d', a):
            names += [k for k in banks if k.startswith(('advanced/' + a + '-', 'final/' + a + '-'))]
        elif a in banks:
            names.append(a)
        else:
            sys.exit('그런 파일이 없어요: %s (예: advanced/m1-g01, final/m1-g01, m1-g01, m1)' % a)
    return names


def main():
    if len(sys.argv) < 2:
        sys.exit("사용법: python3 tools/check_grammar_similar.py m1  (또는 advanced/m1-g01, final/m1-g01, m1-g01). 자세한 설명은 이 파일 맨 위에 있어요.")
    banks = load_all()
    targets = pick_targets(sys.argv[1:], banks)
    sent_pool, whole_pool = [], []
    for qs in banks.values():
        for q in qs:
            whole_pool.append((q['id'], whole_key(q)))
            for s in sentences(q):
                sent_pool.append((q['id'], s))
    found = 0
    for name in targets:
        for q in banks[name]:
            others_s = [(i, s) for i, s in sent_pool if i != q['id']]
            for s in sentences(q):
                r, oid, os_ = best_match(s, others_s, SENT_LIMIT)
                if r:
                    found += 1
                    print('[문장] %.2f %s | %s ~ %s | %s' % (r, q['id'], s, oid, os_))
            others_w = [(i, k) for i, k in whole_pool if i != q['id']]
            r, oid, _ = best_match(whole_key(q), others_w, WHOLE_LIMIT)
            if r:
                found += 1
                print('[문제] %.2f %s ~ %s' % (r, q['id'], oid))
    print('검사한 파일 %d개, 비슷한 것 %d건%s' % (len(targets), found, ' (겹침 없음)' if not found else ''))


if __name__ == '__main__':
    main()
