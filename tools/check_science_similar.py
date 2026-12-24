# 과학 문제끼리 너무 닮은 문제(겹치는 문제)를 찾는 도구 (SC7, docs/science/S4_QUIZ_RULES.md 7장)
#
# 종합 문제를 만들거나 고친 뒤에 돌린다. 앱에는 들어가지 않고, 문제를 만드는 사람(또는 AI)이 쓴다.
#   python3 tools/check_science_similar.py final/s2-1-1            ← 그 파일의 문제만 검사
#   python3 tools/check_science_similar.py final                    ← 종합 문제 전부 검사
#   python3 tools/check_science_similar.py s2-2-3-l1                ← 레슨 문제 검사
#
# 검사하는 파일의 문제 하나하나를 science/ 안의 모든 문제(레슨·종합, 같은 파일의 다른 문제까지)와 비교한다.
#   [문제] 지시·글·<보기>·보기·답을 합친 문제 전체가 많이 닮았다
#   [지시] 지시와 글(묻는 말)이 거의 같다
#   [숫자] 단위가 붙은 숫자가 3개 이상 같다 (숫자만 그대로 쓴 계산 문제)
#   [그림] 레슨에서 쓴 그림을 다시 쓴다
# 비슷하다고 나온 문제는 사람이 보고 판단한다. 묻는 유형은 비슷해도 되지만 같은 문장·숫자·그림 상황이면 새로 쓴다.
# 끝에 "겹침 없음"이 나오면 기준을 넘는 문제가 없다는 뜻이다.
import difflib
import glob
import json
import os
import re
import sys

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'science')
WHOLE_LIMIT = 0.62  # 문제 전체 비교 기준
ASK_LIMIT = 0.72    # 묻는 말 비교 기준
# 어느 문제에나 있는 말은 빼고 비교한다
COMMON = ['고르세요', '옳은 것을', '바르게 짝 지은 것을', '<보기>에서 옳은 것만 있는 대로 고른 것을', '빈칸에 알맞은 말을 쓰세요',
          '빈칸에 알맞은 수를 쓰세요', '맞으면 O, 틀리면 X를', '나타낸 거예요', '그림은', '설명으로']


def squash(t):
    # 예: "물의 양이  많다." → "물의양이많다"
    for c in COMMON:
        t = t.replace(c, '')
    return re.sub(r'[\s.,?!()\'"“”]', '', t.lower())


def ask_key(q):
    return squash((q.get('instruction') or '') + ' ' + (q.get('text') or ''))


def whole_key(q):
    parts = [q.get('instruction') or '', q.get('text') or '']
    parts += q.get('statements', [])
    if q['type'] == 'mc':
        parts += sorted(q['options'])  # 보기 순서만 바꾼 것도 찾는다
    elif q['type'] == 'short':
        parts += q['answers'][:1]
    return squash(' '.join(parts))


def numbers(q):
    # 예: "60 ℃ 물 100 g에 A 40 g" → {"60℃", "40g"} (물 100 g·100 ℃처럼 늘 나오는 값은 뺀다)
    t = ' '.join([q.get('instruction') or '', q.get('text') or ''] + q.get('statements', []))
    found = re.findall(r'(\d+(?:\.\d+)?)\s*(g/cm³|g/물|℃|cm³|mL|km|cm|g|%)', t)
    return set(n + u for n, u in found) - {'100g', '100℃', '20℃', '1g/cm³', '1.0g/cm³'}


def load_all():
    files = sorted(glob.glob(os.path.join(ROOT, 's*-l*.json'))) + sorted(glob.glob(os.path.join(ROOT, 'final', 's*.json')))
    out = []
    for f in files:
        name = os.path.relpath(f, ROOT)[:-5].replace(os.sep, '/')
        with open(f, encoding='utf-8') as fp:
            for q in json.load(fp)['questions']:
                out.append((name, q, ask_key(q), whole_key(q), numbers(q), (q.get('figure') or {}).get('src')))
    return out


def ratio(a, b, limit):
    m = difflib.SequenceMatcher(None, a, b, autojunk=False)
    if m.real_quick_ratio() < limit or m.quick_ratio() < limit:
        return 0
    return m.ratio()


def main():
    if len(sys.argv) < 2:
        print(__doc__ or '쓰는 법: python3 tools/check_science_similar.py final/s2-1-1')
        return 1
    qs = load_all()
    targets = [i for i, x in enumerate(qs) if any(x[0] == a or x[0].startswith(a + '/') for a in sys.argv[1:])]
    if not targets:
        print('검사할 문제가 없어요:', ' '.join(sys.argv[1:]))
        return 1
    seen, found = set(), 0
    for i in targets:
        name, q, ask, whole, nums, fig = qs[i]
        for j, (n2, q2, ask2, whole2, nums2, fig2) in enumerate(qs):
            if i == j or (j, i) in seen:
                continue
            seen.add((i, j))
            why = []
            r = ratio(whole, whole2, WHOLE_LIMIT)
            if r >= WHOLE_LIMIT:
                why.append('[문제 %.2f]' % r)
            r = ratio(ask, ask2, ASK_LIMIT) if min(len(ask), len(ask2)) >= 8 else 0
            if r >= ASK_LIMIT:
                why.append('[지시 %.2f]' % r)
            if len(nums & nums2) >= 3:
                why.append('[숫자 %s]' % ', '.join(sorted(nums & nums2)))
            if fig and fig == fig2 and (n2.startswith('final/') != name.startswith('final/')):
                why.append('[그림 %s]' % os.path.basename(fig))
            if why:
                found += 1
                print(' '.join(why), q['id'], '↔', q2['id'])
                print('   ', (q.get('instruction', '') + ' ' + q.get('text', '')).strip()[:110])
                print('   ', (q2.get('instruction', '') + ' ' + q2.get('text', '')).strip()[:110])
    print('검사한 문제 %d개, 비교한 문제 모두 %d개.' % (len(targets), len(qs)), '비슷한 짝 %d개' % found if found else '겹침 없음')
    return 0


if __name__ == '__main__':
    sys.exit(main())
