// A signed rational number of degrees, kept exact even at the axes.
function sector(n: bigint, d: bigint) {
  const turn = 360n * d;
  const r = ((n % turn) + turn) % turn;
  return Number(r / (90n*d))*2 + Number(r % (90n*d) !== 0n);
}

export function trigSigns(input: string, en: boolean, hint: boolean, next = false) {
  if (input.length > 400) return;
  const s = input.toLowerCase().normalize("NFC").replace(/[−–]/g,"-")
    .replace(/\\(?:left|right|,)|[$]/g,"").replace(/\\(sin|cos)/g,"$1")
    .replace(/\\pi|pi\b/g,"π").replace(/\^?\{?\\circ\}?/g,"°")
    .replace(/\\(?:d?frac)\{(-?\d*π)\}\{(\d+)\}/g,"$1/$2")
    .replace(/\s+/g," ").trim();
  const names = [...s.matchAll(/(?<!\p{L})(sin|cos)(?:ine|e)?(?=[xθα]\b|π|[^\p{L}]|$)/gu)];
  if (!names.length || !/(?:dấu|âm|dương|\b(?:signs?|positive|negative)\b)/u.test(s)) return;
  if (names.length > 1) {
    if (names.length !== 2 || names[0]![1] === names[1]![1]) return;
    const between = s.slice(names[0]!.index! + names[0]![0].length,names[1]!.index);
    if (!/(?:,|&|\band\b|và|cùng|với|hay|\bor\b)/u.test(between)) return;
  }
  // A single angle and untransformed functions only. Leave compound tasks to the other routes.
  if (/[<>≤≥²^%×]|phương trình|đạo hàm|tích phân|tổng|hiệu|tích |không thuộc|không nằm|ngoài|khoảng/u.test(s)) return;
  if (/\b(?:tan|cot|sec|csc|product|difference|sum|not in|outside|solve|between)\b/u.test(s)) return;
  if (/(?:sin|cos)\s*\(?\s*[-+]\s*[a-zαθ]|[-+*/]\s*(?:sin|cos)|[xθα]\s*[+-]\s*(?:π|\d)/u.test(s)) return;
  const quadrants = [...s.matchAll(/(?:góc phần tư|phần tư|quadrant)\s*(?:thứ\s*)?(iv|iii|ii|i|[1-4]|nhất|hai|ba|tư|bốn|một)(?![\p{L}\d])|\b(first|second|third|fourth)\s+quadrant\b/gu)];
  const angles = [...s.matchAll(/([+-]?\s*\d+(?:[.,]\d+)?)\s*(?:°|độ(?!\p{L})|deg(?:rees?)?\b)|([+-]?)\s*(?:(\d+)\s*[*·]?\s*)?π(?:\s*\/\s*(\d+))?(?:\s*rad(?:ians?)?\b)?/gu)];
  if (quadrants.length > 1 || angles.length > 1 || (!quadrants.length && !angles.length)) return;
  let rest = s;
  const a = angles[0], q = quadrants[0];
  let pos: number | undefined;
  const reference = /reference angle|góc (?:tham chiếu|phụ trợ|quy chiếu)/.test(s);
  if (reference && (!q || !a)) return;
  if (a) {
    rest = rest.replace(a[0]," @ ");
    let n: bigint, d: bigint;
    if (a[1]) {
      const num = a[1].replace(/\s/g,"");
      d = 10n ** BigInt(num.split(/[.,]/)[1]?.length ?? 0);
      n = BigInt(num.replace(/[.,]/,""));
    } else {
      d = BigInt(a[4] ?? "1");
      if (!d) return;
      n = (a[2] === "-" ? -180n : 180n)*BigInt(a[3] ?? "1");
    }
    if (reference && (n <= 0n || n >= 90n*d)) return;
    pos = sector(n,d);
  }
  if (q) {
    rest = rest.replace(q[0]," # ");
    const groups = [["i","1","nhất","một","first"],["ii","2","hai","second"],["iii","3","ba","third"],["iv","4","tư","bốn","fourth"]];
    const index = groups.findIndex(g=>g.includes(q[1] ?? q[2]!));
    if (index < 0 || (pos !== undefined && !reference && pos !== 2*index+1)) return;
    pos = 2*index+1;
  }
  if (pos === undefined || /[\dπ+*/\\-]|@\s*(?:rad|độ|deg)|(?:sin|cos)\s*\(?\s*[a-zαθ]\s*=/u.test(rest)) return;
  if (hint) return next
    ? (en ? "On the unit circle, sine is the vertical coordinate and cosine is the horizontal one." : "Trên đường tròn đơn vị, sin là tung độ và cos là hoành độ.")
    : (en ? "Locate the terminal ray on the unit circle. Is it on an axis or inside a quadrant?" : "Xác định tia cuối trên đường tròn đơn vị. Tia nằm trên trục hay trong góc phần tư nào?");
  const locations = en
    ? ["positive x-axis","quadrant I","positive y-axis","quadrant II","negative x-axis","quadrant III","negative y-axis","quadrant IV"]
    : ["nửa trục Ox dương","góc phần tư I","nửa trục Oy dương","góc phần tư II","nửa trục Ox âm","góc phần tư III","nửa trục Oy âm","góc phần tư IV"];
  const pair = ["0+","++","+0","+-","0-","--","-0","-+"][pos]!;
  const result = [...new Set(names.map(m=>m[1]!))].map(name=>{
    const sign = pair[name==="sin"?0:1];
    return name+" "+(sign==="0" ? "= 0" : sign==="+" ? "> 0" : "< 0");
  });
  return (en ? "Terminal ray on the unit circle" : "Vị trí tia cuối trên đường tròn đơn vị")+
    " ("+locations[pos]+"). "+(en ? "Sine gives the vertical coordinate and cosine the horizontal coordinate. " : "Sin là tung độ, cos là hoành độ. ")+result.join(", ")+".";
}
