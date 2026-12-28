import {LEAN_KINDS, type LeanKind, type BoardRequest} from "../src/workshop/boardRequest.ts";

type Point = [number, number];
// Each counterexample replaces one point (the last by default) without
// degenerating the figure. For Leibniz move the centroid, not the test point.
const pairs: Record<LeanKind, [Point[], Point, number?]> = {
  parallel: [[[0,0], [4,0], [1,3], [5,3]], [5,4]],
  perpendicular: [[[0,0], [4,0], [1,3], [1,6]], [2,6]],
  equal: [[[0,0], [4,0], [1,3], [1,7]], [1,8]],
  half: [[[0,0], [2,0], [1,3], [1,7]], [1,8]],
  collinear: [[[0,0], [2,3], [4,6]], [4,7]],
  midpoint: [[[0,0], [6,4], [3,2]], [4,2]],
  circle: [[[0,0], [5,0], [3,4]], [3,5]],
  cyclic: [[[0,0], [6,0], [6,4], [0,4]], [0,5]],
  pythagoras: [[[0,0], [3,0], [0,4]], [1,4]],
  midsegment: [[[0,0], [6,0], [0,8], [3,0], [0,4]], [0,5]],
  perpBisector: [[[0,5], [-3,0], [3,0], [0,0]], [1,0]],
  median: [[[0,0], [6,0], [0,8], [3,4]], [4,4]],
  parallelogram: [[[0,0], [6,0], [8,3], [2,3]], [2,4]],
  isosceles: [[[0,4], [-3,0], [3,0]], [4,0]],
  thales: [[[-5,0], [5,0], [3,4], [0,0]], [0,1]],
  tangent: [[[0,0], [5,0], [0,5], [4,5]], [4,6]],
  inverse: [[[0,0], [0,6], [9,0], [4,0]], [-4,0]],
  product: [[[0,0], [2,0], [6,0], [0,3], [0,4]], [0,5]],
  ratio: [[[-3,0], [0,4], [3,0], [0,0]], [1,0]],
  twoTangents: [[[0,0], [0,15], [25,0], [9,12], [9,-12]], [9,-13]],
  polar: [[[0,0], [0,15], [25,0], [9,12], [9,-12], [9,0]], [10,0]],
  angle: [[[3,0], [0,0], [0,4], [8,2], [5,2], [5,8]], [6,8]],
  equalArea: [[[0,0], [3,0], [0,4], [5,0], [11,0], [5,2]], [5,3]],
  similar: [[[0,0], [3,0], [0,4], [5,0], [11,0], [5,8]], [5,7]],
  congruent: [[[0,0], [3,0], [0,4], [5,0], [8,0], [5,4]], [5,5]],
  concurrent: [[[-1,0], [1,0], [0,-2], [0,2], [-3,-3], [3,3]], [3,4]],
  leibniz: [[[0,0], [6,0], [0,12], [2,4], [3,5]], [3,4], 3],
  euler: [[[0,0], [6,0], [0,12], [3,6], [2,4], [0,0]], [1,0]],
  equalChords: [[[0,0], [5,0], [0,5], [-5,0], [0,-5]], [3,-4]],
  stewart: [[[0,0], [6,0], [0,6], [2,4]], [2,5]],
  ceva: [[[0,0], [6,0], [0,6], [3,3], [0,3], [3,0]], [4,0]],
  menelaus: [[[0,0], [6,0], [0,6], [3,3], [0,2], [-6,0]], [-5,0]],
  ninePoint: [[[0,0], [12,0], [0,16], [6,8], [0,0], [3,4]], [3,5]],
  ptolemy: [[[0,0], [6,0], [6,4], [0,4]], [0,5]],
};

export function* boardSnapshots() {
  for (const kind of LEAN_KINDS) {
    const [points, replacement, index = points.length - 1] = pairs[kind];
    for (const verified of [true, false]) {
      const path = points.map((p, i) => {
        const [x, y] = !verified && i === index ? replacement : p;
        return {name: String.fromCharCode(65 + i), x, y};
      });
      const request: BoardRequest = {kind, path, links: []};
      yield {request, verified};
    }
  }
}
