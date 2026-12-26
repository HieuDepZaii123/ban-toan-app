/** Check the Python 3 examples at every selectable input. Run with tsx scripts/programming.test.ts. */
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import katex from "katex";
import { programTopics, programHref } from "../src/science/programmingIndex.ts";
import { programUnits } from "../src/science/programmingLessons.ts";
import { controls, runExample, trials } from "../src/science/programmingExamples.ts";
import { scienceLessons } from "../src/science/lessons.ts";
import { searchSite } from "../src/lib/search.ts";

const cases: { id: string; inputs: number[]; code: string; output: string }[] = [];
let formulas = 0;
const answers: Record<string, string> = {};
assert.equal(new Set(programTopics.map(item => item.id)).size, 24);
for (const level of ["basic", "exam", "adv"] as const) {
  const lesson = scienceLessons.python[level];
  const topics = programTopics.filter(item => item.level === level);
  assert.equal(topics.length, 8);
  assert.equal(lesson.extraDrills?.length, 7);
  assert.deepEqual([lesson.drill, ...lesson.extraDrills!], topics.map(({ id }) => programUnits[id].drill));
  assert.equal(lesson.code, runExample(topics[0]!.id, "vi").code);
}

for (const topic of programTopics) {
  const { id } = topic;
  const unit = programUnits[id];
  answers[id] = unit.drill.answer.replaceAll("$", "");
  assert.equal(unit.drill.answer, unit.drill.answerEn);
  assert.notDeepEqual(controls[id].map(item => item[4]), trials[id].values);
  assert.doesNotThrow(() => runExample(id, "vi", trials[id].values));
  assert.throws(() => runExample(id, "vi", []), RangeError);
  const defaults = controls[id].map(item => item[4]);
  controls[id].forEach(([, , min, max], i) => {
    for (const bad of [min - 1, max + 1, min + 0.1, NaN]) {
      assert.throws(() => runExample(id, "vi", defaults.with(i, bad)), RangeError);
    }
  });
  for (const lang of ["vi", "en"] as const) {
    const results = await searchSite(topic[lang], lang);
    assert(results.some(item => item.href === programHref(id)), topic[lang]);
    const { bits, bitsEn, pitfall, drill } = unit;
    const texts = lang === "vi" ? [...bits, pitfall[0], drill.q, ...drill.steps, drill.answer] :
      [...bitsEn, pitfall[1], drill.qEn, ...drill.stepsEn, drill.answerEn];
    for (const text of [...texts, trials[id][lang], trials[id].result[lang]]) {
      assert(text.trim() && !text.includes("�"), id);
      if (lang === "en") assert(!/[ăâđêôơưạ-ỹ]/iu.test(text), text);
      const parts = text.split("$");
      assert.equal(parts.length % 2, 1, text);
      parts.forEach((part, i) => {
        if (i % 2) {
          katex.renderToString(part, { throwOnError: true, strict: "error" });
          formulas++;
        }
      });
    }
  }
  function enumerate(inputs: number[]) {
    const control = controls[id][inputs.length];
    if (control) {
      for (let n = control[2]; n <= control[3]; n++) enumerate([...inputs, n]);
      return;
    }
    const { code, frames, output } = runExample(id, "vi", inputs);
    const en = runExample(id, "en", inputs);
    assert.equal(code, en.code);
    assert.equal(output, en.output);
    assert(frames.length > 0 && frames.length === en.frames.length, id);
    assert([...frames, ...en.frames].every(frame => frame.caption && !/NaN|undefined|Infinity/.test(frame.caption)), id);
    assert.deepEqual(frames.map(f => f.picture), en.frames.map(f => f.picture), id);
    cases.push({ id, inputs, code, output });
  }
  enumerate([]);
}

// Only the bundled, fixed lesson snippets are run by this local test, never form or browser input.
const python = String.raw`import calendar, contextlib, io, json, math, sys
from fractions import Fraction
from itertools import product

def expected(name, inputs, output):
    n, *rest = inputs
    if name == 'sum': return str(n * (n+1)//2)
    if name == 'modulo': return '%d %d' % divmod(22+n, 24)
    if name == 'logic': return str(calendar.isleap(n))
    if name == 'bits': return format(n, 'b')
    if name == 'distance':
        d = n*n + rest[0]**2
        return f'{d} {math.hypot(n, rest[0]) <= 5}'
    if name == 'precision':
        total = 0.
        for i in range(n): total += .1
        return f'{total}\n{total == n/10}\n{math.isclose(total,n/10,rel_tol=0,abs_tol=1e-12)}'
    if name == 'roots':
        a, b, c = inputs
        if not a and not b: return '[]' if c else 'R'
        disc = b*b - 4*a*c
        if disc < 0: return '[]'
        roots = list(map(float, output.split()))
        assert len(roots) == (2 if a and disc > 0 else 1)
        for x in roots: assert abs(a*x*x + b*x + c) < 1e-6
        if len(roots) == 2:
            x,y = roots
            assert abs(x+y+b/a) < 1e-7 and abs(x*y-c/a) < 1e-6
        return output
    if name == 'gcd': return str(math.gcd(*inputs))
    if name == 'sieve':
        return str(sum(all(k%d for d in range(2,k)) for k in range(2,n+1)))
    if name == 'prefix': return str(sum([3,-1,4,2,-2,5][n:n+rest[0]]))
    if name == 'search':
        items = [1,3,5,8,11,14,17,19,22]
        return str(items.index(n) if n in items else -1)
    if name == 'dice':
        pairs = [p for p in product(range(1,7), repeat=2) if 6 in p]
        return str(Fraction(sum(sum(p)==n for p in pairs),len(pairs)))
    if name == 'integral':
        assert abs(float(output) - (n+1)*(2*n+1)/(6*n*n)) <= 5.01e-9
        return output
    if name == 'bisect':
        assert abs(float(output) - math.sqrt(2)) <= 2**(-n-1)
        return output
    if name == 'power': return str(pow(3,n,17))
    if name == 'paths': return str(math.comb(sum(inputs),n))
    if name == 'bfs': return str([0,1,1,2,2,3][n])
    if name == 'rotation': return ['3 2','-2 3','-3 -2','2 -3'][n%4]
    if name == 'collatz':
        steps = 0
        while n != 1:
            n = n // 2 if n % 2 == 0 else 3*n + 1
            steps += 1
        return str(steps)
    if name == 'pairs': return str(math.comb(n, 2))
    if name == 'bubble':
        a = [5,1,4,2,8,3]
        inversions = lambda b: sum(b[i] > b[j] for i in range(len(b)) for j in range(i+1, len(b)))
        before = inversions(a)
        for p in range(n):
            for i in range(len(a)-1-p):
                if a[i] > a[i+1]: a[i], a[i+1] = a[i+1], a[i]
        assert n < 5 or a == sorted(a)
        return f'{a} {before - inversions(a)}'
    if name == 'insertion':
        a = [n,8,2,6,4]
        inversions = sum(a[i] > a[j] for i in range(5) for j in range(i+1, 5))
        return f'{sorted(a)} {inversions}'
    if name == 'merge':
        a = [38,27,43,3,9,82,10,5][:n]
        comparisons = int(output.split()[-1])
        rounds = math.ceil(math.log2(n)) if n > 1 else 0
        assert comparisons <= n * rounds
        return f'{sorted(a)} {comparisons}'
    if name == 'counting': return str(sorted([7,3,9,3,10,7,5,n]))
    raise AssertionError(name)

data = json.load(sys.stdin)
for case in data['cases']:
    name = case['id']
    buffer = io.StringIO()
    with contextlib.redirect_stdout(buffer):
        exec(compile(case['code'],name+'.py','exec'),{})
    actual = buffer.getvalue().strip()
    assert actual == case['output'], (name,case['inputs'],actual,case['output'])
    assert actual == expected(name,case['inputs'],actual), (name,case['inputs'],actual)

# The practice questions use their own data, distinct from the sample inputs.
def midpoint_probes(a, target):
    probes = 0
    while a:
        probes += 1
        i = (len(a) - 1) // 2
        if a[i] == target: return probes
        a = a[i+1:] if a[i] < target else a[:i]
    raise AssertionError(target)

edges = ['AB','AC','BD','CD','DE','EF']
seen = {'A'}
hops = 0
while 'F' not in seen:
    reached = {v for edge in edges if seen.intersection(edge) for v in edge}
    assert reached - seen
    seen.update(reached)
    hops += 1
drills = {
    'sum': sum(range(1,11)), 'modulo': (21+31)%24,
    'logic': sum(map(calendar.isleap,[1900,2000,2024,2100,2400])),
    'bits': int('10110',2), 'distance': (5-2)**2 + (5-1)**2,
    'precision': abs(Fraction('1.997') - 2) * 1000,
    'roots': (-5)**2 - 4*1*6, 'gcd': math.gcd(252,105),
    'sieve': sum(all(k%d for d in range(2,k)) for k in range(2,26)),
    'prefix': sum([4,-2,7,3,9][1:4]), 'search': midpoint_probes([2,4,6,8,10,12,14],14),
    'dice': expected('dice',[9],''), 'integral': Fraction(1**3-0**3,3),
    'bisect': next(k for k in range(20) if Fraction(1,2**k) <= Fraction(1,100)),
    'power': pow(3,13,17), 'paths': math.comb(7,3),
    'bfs': hops, 'rotation': int(((4-3j)*1j**3).real),
    'collatz': expected('collatz',[12],''),
    'pairs': sum((i+j) % 3 == 0 for i in range(1,9) for j in range(i+1,9)),
    'bubble': sum(a > b for k,a in enumerate([3,1,2,5,4]) for b in [3,1,2,5,4][k+1:]),
    'insertion': sum(a > b for k,a in enumerate([6,5,4,3,2,1]) for b in [6,5,4,3,2,1][k+1:]),
    'merge': 4 + 5 - 1,
    'counting': sorted([4,1,3,4,2,4,1]).index(3) + 1,
}
assert {key:str(value) for key,value in drills.items()} == data['answers']
`;
execFileSync(process.platform === "win32" ? "python" : "python3", ["-I", "-c", python], {
  input: JSON.stringify({ cases, answers }), stdio: ["pipe", "inherit", "inherit"], timeout: 60_000,
});
console.log("Python OK:", cases.length, "input combinations,", formulas, "formulas,", Object.keys(answers).length, "practice answers");
