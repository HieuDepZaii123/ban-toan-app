export type Box = readonly [number, number, number];
export const axes = [0, 1, 2] as const;
export type Axis = typeof axes[number];

// A route and the one with the two faces reversed have the same minimum.
// Keep the squared lengths integral so ties are exact for the workshop sliders.
export function routes(box: Box) {
  if (box.length !== 3 || box.some(x => !Number.isInteger(x) || x < 2 || x > 12))
    throw new RangeError("Box edges must be whole centimetres from 2 to 12.");
  const choices = axes.map(axis => {
    const left = box[(axis+1)%3]!, right = box[(axis+2)%3]!, height = box[axis];
    const width = left + right;
    const square = width**2 + height**2;
    return { axis, left, right, height, width, square, length: Math.sqrt(square), target: left/width };
  });
  const best = Math.min(...choices.map(c => c.square));
  return choices.map(c => ({ ...c, shortest: c.square === best }));
}

export type Route = ReturnType<typeof routes>[number];

export function viaPoint(route: Route, fraction: number) {
  if (!(fraction >= 0 && fraction <= 1)) throw new RangeError("P is outside the seam.");
  const rise = fraction * route.height;
  const first = Math.hypot(route.left, rise);
  const second = Math.hypot(route.right, route.height - rise);
  return { rise, first, second, total: first+second };
}

// Interpolate by travelled distance on the real panels, never by screen pixels.
export function walk(first:number,second:number,progress:number) {
  const distance = progress*(first+second);
  return distance <= first
    ? { leg:"AP", part:distance/first, distance }
    : { leg:"PG", part:(distance-first)/second, distance };
}

// Rotate both panels about their common vertical edge, then project
// orthographically. At 100% the view is head-on and the net is to scale.
export function panels(route: Route, opening: number) {
  if (!(opening >= 0 && opening <= 100)) throw new RangeError("Invalid opening.");
  const fold = (1-opening/100)*Math.PI/4;
  const tilt = fold * 0.56;
  const across = Math.cos(fold), depth = Math.sin(fold)*Math.sin(tilt);
  const { left, right, width, height } = route;
  const vertical = height*Math.cos(tilt);
  const scale = Math.min(486/(width*across), 284/(vertical+width*depth));
  const x = 300+(left-right)*across*scale/2;
  const bottom = 183+(vertical+width*depth)*scale/2;
  const top = bottom-vertical*scale;
  return {
    x, bottom, top, xL:x-left*across*scale, xR:x+right*across*scale,
    yL:top-left*depth*scale, yR:top-right*depth*scale,
    backX:x+(right-left)*across*scale, backY:top-width*depth*scale,
    at:(fraction:number) => bottom-fraction*(bottom-top),
    fractionAt:(y:number) => Math.min(1,Math.max(0,(bottom-y)/(bottom-top))),
  };
}
