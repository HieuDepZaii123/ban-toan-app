// PDF files often store formulas after the plain text, so read by position, not by file order.
export type PdfItem = { str: string; transform: number[]; width: number; height: number };

export function pageText(items: PdfItem[]) {
  const words = items.filter(item => item.str.trim()).map(item => ({
    str: item.str.trim(), x: item.transform[4]!, y: item.transform[5]!,
    width: item.width, size: item.height || Math.abs(item.transform[3]!) || 10,
  }));
  // Large text first on each row, so small raised or lowered text joins the row it belongs to.
  const lines: { y: number; size: number; words: typeof words }[] = [];
  for (const word of [...words].sort((a, b) => b.size - a.size || b.y - a.y)) {
    const line = lines.find(l => Math.abs(l.y - word.y) <= l.size * (word.size < l.size * 0.85 ? 0.55 : 0.3));
    if (line) line.words.push(word);
    else lines.push({ y: word.y, size: word.size, words: [word] });
  }
  return lines.sort((a, b) => b.y - a.y).map(line => {
    let text = "", end = 0, level = "";
    for (const word of line.words.sort((a, b) => a.x - b.x)) {
      const small = word.size < line.size * 0.85, shift = word.y - line.y;
      const next = small && shift > line.size * 0.2 ? "^" : small && shift < -line.size * 0.08 ? "_" : "";
      const gap = text && word.x - end > line.size * 0.15;
      if (next && next !== level) text += next + word.str;
      else text += (gap || (!next && level) ? " " : "") + word.str;
      level = next;
      end = word.x + word.width;
    }
    return text;
  }).join("\n").replace(/\^′/g, "′");
}
