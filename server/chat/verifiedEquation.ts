// Real equations with quadratic numerators, radicands and absolute values. Parse the entire request, never execute input.
type Line = [bigint, bigint];
type Kind = "sqrt" | "abs" | "fraction";
type Equation = { kind: Kind; square: bigint; left: Line; right: Line; denominator: Line };
const one: Line = [0n, 1n];

function affine(s: string): Line | undefined {
  if (/^[+-]?\d{1,16}$/.test(s)) return [0n, BigInt(s)];
  const reversed = /^([+-]?\d{1,16})([+-](?:\d{1,16}\*?)?x)$/.exec(s);
  if (reversed) {
    const term = affine(reversed[2]!)!;
    return [term[0], BigInt(reversed[1]!)];
  }
  const m = /^([+-]?)(?:(\d{1,16})\*?)?x([+-]\d{1,16})?$/.exec(s);
  if (m) return [(m[1] === "-" ? -1n : 1n) * BigInt(m[2] ?? 1), BigInt(m[3] ?? 0)];
}

// Scale by a common power of ten, squared for a radicand or numerator.
// This keeps the entire calculation integral, including decimal input.
function scaled(s: string, factor: bigint) {
  return s.replace(/(?:\d+(?:\.\d+)?(?=\*?x)|(?<![\d*])(?=x)|\d+(?:\.\d+)?)/g, (token, offset: number) => {
    if (offset && s[offset-1] === "^") return token;
    const [whole,tail=""] = token.split(".");
    return String(BigInt(token ? whole!+tail : "1")*factor/10n**BigInt(tail.length));
  });
}

function polynomial(s: string, factor: bigint) {
  const m = /^([+-]?(?:\d+(?:\.\d+)?\*?)?x)\^2([+-].+)?$/.exec(s);
  const linear = affine(scaled(m ? m[2] ?? "0" : s, factor));
  const leading = m ? affine(scaled(m[1]!,factor)) : [0n];
  if (linear && leading) return {left:linear, square:leading[0]!};
}

function parse(text: string): Equation | undefined {
  if (text.length > 350) return;
  const raw = text.trim().toLowerCase().replace(/^(?:hãy\s+)?(?:giải(?:\s+(?:phương trình|pt))?|solve(?:\s+the equation)?|tìm x)\s*:?\s*/, "")
    .replace(/[?.]$/, "").trim().replace(/^\$(.*)\$$/, "$1").replace(/−/g, "-");
  if (/\d\s+\d/.test(raw)) return;
  const s = raw.replace(/x\\?\^\{2\}/g,'x^2').replace(/\s/g, "").replace(/\\sqrt\{([^{}]+)\}/g, "sqrt($1)")
    .replace(/\\d?frac\{([^{}]+)\}\{([^{}]+)\}/g, "($1)/($2)").replace(/(?:√|căn)\(/g, "sqrt(");
  const normalized = s.replace(/²|\^\{2\}/g,"^2").replace(/(\d),(\d)/g,"$1.$2");
  if (/\d{7}|\.\d{5}|(?<!\d)\.|\.(?!\d)|\d+\.\d+\./.test(normalized)) return;
  const digits = Math.max(0,...Array.from(normalized.matchAll(/\.(\d+)/g), m=>m[1]!.length));
  const scale = 10n**BigInt(digits);
  const sides = normalized.split("=");
  if (sides.length !== 2) return;
  for (const [lhs, rhs] of [[sides[0]!, sides[1]!], [sides[1]!, sides[0]!]] as const) {
    const right = affine(scaled(rhs,scale));
    if (!right) continue;
    const m = /^(?:sqrt\(([^()]+)\)|\|([^|]+)\||abs\(([^()]+)\))$/.exec(lhs);
    if (m) {
      const poly = polynomial(m[1] ?? m[2] ?? m[3]!,m[1] ? scale*scale : scale);
      if (poly) return { kind: m[1] ? "sqrt" : "abs", ...poly, right, denominator: one };
    }
    const f = /^(?:\(([^()]+)\)|([+-]?\d{1,6}|[+-]?x))\/(?:\(([^()]+)\)|(x))$/.exec(lhs);
    if (f) {
      const poly = polynomial(f[1] ?? f[2]!,scale*scale);
      const denominator = affine(scaled(f[3] ?? f[4]!,scale));
      if (poly && denominator) return { kind: "fraction", ...poly, right, denominator };
    }
  }
}

function line([a,b]: Line) {
  return !a ? String(b) : (a === 1n ? "" : a === -1n ? "-" : String(a)) + "x" + (b > 0n ? "+" : "") + (b || "");
}

// (p + q sqrt(D)) / r, with positive r. Compare signs without floating point.
type Root = { p: bigint; q: bigint; D: bigint; r: bigint };
function evaluate([a,b]: Line, z: Root): Root {
  return { ...z, p: a*z.p + b*z.r, q: a*z.q };
}
function sign({p,q,D}: Root) {
  const v = p*q >= 0n ? p+q : p*(p*p-q*q*D);
  return v < 0n ? -1 : v > 0n ? 1 : 0;
}
function show({p,q,D,r}: Root) {
  let a = p < 0n ? -p : p, b = r;
  while (b) [a,b] = [b,a%b];
  if (q) a = 1n;
  const num = q ? (p || "") + (q < 0n ? "-" : p ? "+" : "") + "\\sqrt{" + D + "}" : String(p/a);
  return r === a ? num : "\\frac{" + num + "}{" + r/a + "}";
}
function roots(A: bigint, B: bigint, C: bigint): Root[] | null {
  if (!A) {
    if (!B) return C ? [] : null; // identity
    return [{p:B < 0n ? C : -C, r:B < 0n ? -B : B, q:0n, D:0n}];
  }
  if (A < 0n) return roots(-A,-B,-C);
  // Divide out common factors before forming a radical.
  let g = A;
  for (let t of [B,C]) {
    if (t < 0n) t = -t;
    while (t) [g,t] = [t,g%t];
  }
  if (g > 1n) return roots(A/g,B/g,C/g);
  const D = B*B-4n*A*C;
  if (D < 0n) return [];
  let k = D;
  while (k && k*k > D) k = (k+D/k)/2n;
  return (D ? [-1n,1n] : [0n]).map(t => k*k === D
    ? {p:-B+t*k,q:0n,r:2n*A,D:0n} : {p:-B,q:t,r:2n*A,D});
}

// Verify the original equation in the basis 1, sqrt(D), including both sign restrictions.
function verify(eq: Equation, z: Root) {
  const linear = evaluate(eq.left,z);
  const P = linear.p*z.r + eq.square*(z.p*z.p+z.q*z.q*z.D);
  const Q = linear.q*z.r + eq.square*2n*z.p*z.q;
  const L = {...z,p:P,q:Q,r:z.r*z.r};
  const R = evaluate(eq.right,z), H = evaluate(eq.denominator,z);
  if (eq.kind === "abs") {
    const t = sign(L) < 0 ? -1n : 1n;
    return P*t === R.p*z.r && Q*t === R.q*z.r;
  }
  if (eq.kind === "fraction" ? !sign(H) : sign(L)<0 || sign(R)<0) return false;
  const T = eq.kind === "sqrt" ? R : H;
  return P === R.p*T.p+R.q*T.q*z.D && Q === R.p*T.q+R.q*T.p;
}

export type Certificate = {eq:Equation; solutions:Root[] | "domain"};
export function verifiedEquation(text: string, english: boolean, hint = false, next = false, record?: (data:Certificate)=>void) {
  const eq = parse(text);
  if (!eq) return;
  const en = /^(?:solve)\b/i.test(text.trim()) || (english && !/giải|tìm|căn/i.test(text));
  const tr = (vi:string, eng:string) => en ? eng : vi;
  const {kind,left,right,denominator} = eq;
  const [a,b] = left, [c,d] = right, [e,f] = denominator;
  const tail = line(left), h = eq.square;
  const L = !h ? tail : (h===1n?"":h===-1n?"-":String(h))+"x^2"+(tail==="0"?"":(tail.startsWith("-")?"":"+")+tail), R = line(right), H = line(denominator);
  const abs = kind === "abs", sqrt = kind === "sqrt";
  const domain = sqrt ? L+"\\ge0,\\quad "+R+"\\ge0" : abs ? R+"\\ge0" : H+"\\ne0";
  const transform = sqrt ? L+"=("+R+")^2" : abs ? L+"="+R+tr("$ hoặc $","$ or $")+L+"=-("+R+")" : L+"=("+R+")("+H+")";
  const start = (/[.,]\d/.test(text) ? tr("Khử số thập phân bằng cách nhân hai vế với cùng một lũy thừa dương của 10. ","Clear decimals with a common power of ten. ") : "") + tr("Điều kiện","Conditions")+" $"+domain+"$.";
  const step = sqrt ? tr("Bình phương hai vế","Square both sides") : abs ? tr("Xét hai trường hợp","Split into two cases") : tr("Nhân hai vế với mẫu","Multiply by the denominator");
  if (hint) return next ? step+" $"+transform+"$." : start+" "+tr("Hãy giữ điều kiện này khi biến đổi.","Keep these restrictions throughout.");
  if (kind === "fraction" ? !e && !f : (!c && d<0n) || (sqrt && !h && !a && b<0n)) {
    record?.({eq,solutions:[]});
    return start+" "+tr("Điều kiện không thể thỏa mãn. Vô nghiệm trong tập số thực.","The conditions are impossible. No real solution.");
  }
  const parts = [start, step+" $"+transform+"$."];
  const A = (sqrt ? c*c : c*e)-h, B = (sqrt ? 2n*c*d : c*f+d*e)-a, C = (sqrt ? d*d : d*f)-b;
  const groups = abs ? [roots(h,a-c,b-d), roots(h,a+c,b+d)] : [roots(A,B,C)];
  if (groups.includes(null)) {
    // An identity leaves only the original domain.
    const [m,n] = kind === "fraction" ? denominator : right;
    const boundary = roots(0n,m,n)?.[0];
    const set = boundary ? "x"+(kind === "fraction" ? "\\ne " : m>0n ? "\\ge " : "\\le ")+show(boundary)
      : (kind === "fraction" ? !!n : n>=0n) ? "x\\in\\mathbb R" : "S=\\varnothing";
    record?.({eq,solutions:"domain"});
    return parts.concat(tr("Đẳng thức đúng trên toàn miền thỏa điều kiện.","The identity holds throughout the allowed domain.")+" $"+set+"$.").join("\n");
  }
  if (!abs && A) {
    const linear = line([B,C]);
    parts.push(tr("Thu gọn","Simplify")+" $"+(A===1n?"":A===-1n?"-":String(A))+"x^2"+(linear==="0"?"":(linear.startsWith("-")?"":"+")+linear)+"=0$.");
  }
  if (!abs && A) parts.push("$\\Delta=("+B+")^2-4("+A+")("+C+")="+(B*B-4n*A*C)+"$.");
  const accepted = new Set<string>();
  const solutions:Root[] = [];
  for (const z of groups.flat()) {
    if (!z) continue;
    const x = show(z);
    if (accepted.has(x)) continue;
    const ok = verify(eq,z);
    if (ok) { accepted.add(x); solutions.push(z); }
    parts.push("$x="+x+"$ "+(ok ? tr("thỏa phương trình gốc.","satisfies the original equation.") :
      kind === "fraction" ? tr("bị loại vì mẫu bằng 0.","is excluded because the denominator vanishes.") :
      tr("bị loại vì vế phải âm.","is excluded because the right side is negative.")));
  }
  record?.({eq,solutions});
  parts.push(accepted.size ? "$S=\\{"+[...accepted].join(";\\,")+"\\}$." : tr("Vô nghiệm trong tập số thực.","No real solution."));
  return parts.join("\n");
}
