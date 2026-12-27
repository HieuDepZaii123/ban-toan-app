export type Pair = [number, number];
export const motions = ["quarter", "half", "mirror", "swap"] as const;
export type Motion = typeof motions[number];

// All four orthogonal maps preserve the integer grid exactly.
export function move([x,y]: Pair, kind: Motion, inverse=false): Pair {
  switch (kind) {
    // Subtraction from zero avoids a signed zero on the axes.
    case "quarter": return inverse ? [y,0-x] : [0-y,x];
    case "half": return [0-x,0-y];
    case "mirror": return [x,0-y];
    case "swap": return [y,x];
  }
}
const add = ([x,y]: Pair, [u,v]: Pair): Pair => [x+u,y+v];
const subtract = ([x,y]: Pair, [u,v]: Pair): Pair => [x-u,y-v];

export function compareOrders(point: Pair, shift: Pair, kind: Motion) {
  const first = move(point,kind), translated = add(point,shift);
  const end = add(first,shift), reverse = move(translated,kind);
  const offset = subtract(shift,move(shift,kind));
  return { point, first, translated, end, reverse, offset,
    same: offset[0]===0 && offset[1]===0,
    undo: move(subtract(end,shift),kind,true) };
}
