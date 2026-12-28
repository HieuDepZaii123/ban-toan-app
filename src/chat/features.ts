export function tokens(s: string) {
  const a = s.toLowerCase().normalize("NFC").match(/\p{L}+/gu) ?? [];
  return [...new Set([...a,...a.slice(1).map((w,i)=>a[i]+" "+w)])];
}
