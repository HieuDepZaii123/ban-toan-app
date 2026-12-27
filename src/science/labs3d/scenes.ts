import {
  AmbientLight, BoxGeometry, BufferGeometry, Color, ConeGeometry, CylinderGeometry, DirectionalLight,
  DoubleSide, Float32BufferAttribute, Group, Line, LineBasicMaterial, LineSegments, Mesh, MeshPhongMaterial,
  Scene, SphereGeometry, Vector3, type Material, type Object3D,
} from "three";
import { displacement, protonPosition, type Model, type ModelOf } from "./models.ts";

const v = (x = 0, y = 0, z = 0) => new Vector3(x, y, z);
const up = v(0, 1, 0);
const teal = 0x0c968c, amber = 0xe98b32, slate = 0x355973, blue = 0x4c86c0;
type Label = { text: string; at: Vector3 };
type Motion = (phase: number) => void;
export type Assembly = {
  scene: Scene;
  labels: Label[];
  animate?: Motion;
  /** Seconds of playback for one complete animation, independent of frame rate. */
  duration: number;
  span: number;
};

function solid(root: Object3D, geometry: BufferGeometry, color: number) {
  const mesh = new Mesh(geometry, new MeshPhongMaterial({ color, shininess: 30, specular: 0x303030, side: DoubleSide }));
  root.add(mesh);
  return mesh;
}

function ball(root: Object3D, centre: Vector3, r: number, color: number, lite: boolean) {
  const mesh = solid(root, new SphereGeometry(r, lite ? 12 : 32, lite ? 8 : 24), color);
  mesh.position.copy(centre);
  return mesh;
}

function line(root: Object3D, points: Vector3[], color: number) {
  const stroke = new Line(new BufferGeometry().setFromPoints(points), new LineBasicMaterial({ color }));
  root.add(stroke);
  return stroke;
}

function bar(root: Object3D, a: Vector3, b: Vector3, color: number, r: number, lite: boolean, tip = false) {
  const direction = b.clone().sub(a);
  const distance = direction.length();
  if (distance < 1e-7) return;
  const geometry = tip ? new ConeGeometry(r, distance, lite ? 6 : 16) : new CylinderGeometry(r, r, distance, lite ? 6 : 16);
  const mesh = solid(root, geometry, color);
  mesh.position.copy(a).lerp(b, .5);
  mesh.quaternion.setFromUnitVectors(up, direction.normalize());
}

function arrow(root: Object3D, a: Vector3, b: Vector3, color: number, lite: boolean) {
  const neck = b.clone().addScaledVector(a.clone().sub(b).normalize(), .17);
  bar(root, a, neck, color, .019, lite);
  bar(root, neck, b, color, .075, lite, true);
}

function membrane(stage: Assembly, model: ModelOf<"membrane">, lite: boolean) {
  const { scene, labels } = stage;
  const { m, n, frequency } = model;
  // 24 and 48 both include the exact nodes and antinodes of all supported modes.
  const steps = lite ? 24 : 48, stride = steps + 1;
  const vertices: number[] = [], colors: number[] = [], faces: number[] = [], envelope: number[] = [];
  const neutral = new Color(0xe9e8c7), positive = new Color(teal), negative = new Color(amber);
  for (let j = 0; j <= steps; j++) for (let i = 0; i <= steps; i++) {
    const x = i / steps, z = j / steps, k = j * stride + i;
    const amp = displacement(m, n, x, z, 0);
    envelope.push(.64 * amp);
    vertices.push(4 * x - 2, 0, 4 * z - 2);
    const tint = neutral.clone().lerp(amp > 0 ? positive : negative, Math.sqrt(Math.abs(amp)));
    colors.push(tint.r, tint.g, tint.b);
    if (i && j) faces.push(k - stride - 1, k - 1, k, k - stride - 1, k, k - stride);
  }
  const geometry = new BufferGeometry(), positions = new Float32BufferAttribute(vertices, 3);
  geometry.setAttribute("position", positions);
  geometry.setAttribute("color", new Float32BufferAttribute(colors, 3));
  geometry.setIndex(faces);
  const mesh = solid(scene, geometry, 0xffffff);
  mesh.material.vertexColors = true;
  mesh.material.specular.set(0x111111);
  // A moving grid distinguishes the real height of the membrane from its phase colours.
  const grid = new BufferGeometry(), edges: number[] = [];
  for (let i = 1; i < 12; i++) for (let j = 0; j < steps; j++) {
    const k = steps * i / 12;
    if ((i * n) % 12) edges.push(k * stride + j, k * stride + j + 1);
    if ((i * m) % 12) edges.push(j * stride + k, (j + 1) * stride + k);
  }
  grid.setAttribute("position", positions);
  grid.setIndex(edges);
  mesh.material.polygonOffset = true;
  mesh.material.polygonOffsetFactor = 1;
  mesh.material.polygonOffsetUnits = 1;
  scene.add(new LineSegments(grid, new LineBasicMaterial({ color: 0x194a53, transparent: true, opacity: .34 })));
  for (let i = 0; i <= m; i++) {
    const x = 4 * i / m - 2;
    bar(scene, v(x, 0, -2), v(x, 0, 2), slate, i && i < m ? .017 : .043, lite);
  }
  for (let j = 0; j <= n; j++) {
    const z = 4 * j / n - 2;
    bar(scene, v(-2, 0, z), v(2, 0, z), slate, j && j < n ? .017 : .043, lite);
  }
  for (const x of [-2, 2]) for (const z of [-2, 2]) ball(scene, v(x, 0, z), .075, slate, lite);
  labels.push({ text: "x", at: v(0, 0, 2.25) }, { text: "z", at: v(2.25, 0, 0) });
  stage.duration = 100 / frequency; // 1 s on screen represents 0.01 s of physical time.
  stage.span = 5.65;
  stage.animate = phase => {
    const wave = Math.cos(2 * Math.PI * phase);
    for (let k = 0; k < positions.count; k++) positions.setY(k, envelope[k]! * wave);
    positions.needsUpdate = true;
    geometry.computeVertexNormals();
  };
}

function helix(stage: Assembly, model: ModelOf<"helix">, lite: boolean) {
  const { scene, labels } = stage;
  const point = (turns: number) => v(...protonPosition(model, turns)).multiplyScalar(.116);
  const { turns } = model;
  const count = turns * (lite ? 36 : 80);
  const path = Array.from({ length: count + 1 }, (_, i) => point(i * turns / count));
  // A continuous strip with a circular cross-section avoids hundreds of draw calls.
  const vertices = [], faces = [], sides = lite ? 4 : 8;
  for (let i = 0; i <= count; i++) {
    const p = path[i]!;
    const tangent = point((i + .01) * turns / count).sub(point((i - .01) * turns / count)).normalize();
    const radial = v(p.x, 0, p.z).normalize();
    for (let j = 0; j < sides; j++) {
      const d = radial.clone().applyAxisAngle(tangent, j * 2 * Math.PI / sides);
      vertices.push(...p.clone().addScaledVector(d, .029).toArray());
      if (i) {
        const k = i * sides + j, next = i * sides + (j + 1) % sides;
        faces.push(k - sides, next - sides, k, next - sides, next, k);
      }
    }
  }
  const track = new BufferGeometry();
  track.setAttribute("position", new Float32BufferAttribute(vertices, 3));
  track.setIndex(faces);
  track.computeVertexNormals();
  solid(scene, track, teal);
  const direction = model.direction;
  for (const [x, z] of [[0, 0], [-1.55, -.82], [1.55, -.82], [-1.55, .82], [1.55, .82]] as const) {
    arrow(scene, v(x, -1.85 * direction, z), v(x, 1.85 * direction, z), x ? 0x87a9bf : blue, lite);
  }
  labels.push({ text: "B", at: v(0, 2.08 * direction, 0) });
  const particle = ball(scene, point(0), .134, amber, lite);
  const radius = line(scene, [v(), v()], slate);
  radius.frustumCulled = false;
  stage.span = 4.95;
  stage.duration = model.periodUs * turns; // 1 s of playback per microsecond.
  stage.animate = phase => {
    const p = point(phase * turns);
    particle.position.copy(p);
    const attr = radius.geometry.getAttribute("position");
    attr.setXYZ(0, 0, p.y, 0);
    attr.setXYZ(1, p.x, p.y, p.z);
    attr.needsUpdate = true;
  };
}

const elements = { H: 0xfaf6e9, N: 0x4372c6, O: 0xd34b3d, C: 0x42576a };

function molecule(stage: Assembly, model: ModelOf<"molecule">, lite: boolean) {
  const { scene, labels } = stage;
  const { atom, vectors, overlay } = model;
  const directions = vectors.map(p => v(...p));
  const double = atom.symbol === "CO₂";
  ball(scene, v(), .52, elements[atom.centre], lite);
  const length = 1.6;
  for (const d of directions) {
    const p = d.clone().multiplyScalar(length);
    ball(scene, p, double ? .49 : .34, elements[atom.outer], lite);
    for (const dy of double ? [-.12, .12] : [0]) {
      bar(scene, v(0, dy, 0), p.clone().add(v(0, dy, 0)), 0x849cac, double ? .072 : .108, lite);
    }
  }
  stage.span = 4.85;
  if (!overlay) return;
  const a = directions[0]!, b = directions[1]!;
  const axis = double ? v(0, 0, -1) : v().crossVectors(a, b).normalize();
  const arc = (fraction: number, r: number) => a.clone().applyAxisAngle(axis, atom.angle * Math.PI / 180 * fraction).multiplyScalar(r);
  const path = Array.from({ length: 25 }, (_, i) => arc(i / 24, .93));
  for (let i = 1; i < path.length; i++) bar(scene, path[i - 1]!, path[i]!, teal, .022, lite);
  labels.push({ text: Number(atom.angle.toFixed(1)) + "°", at: arc(.5, 1.25) });
  const pairs = atom.lone === 2 ? [v(0, .80, 1.03), v(0, .80, -1.03)] : atom.lone === 1 ? [v(0, 1, 0)] : [];
  for (const p of pairs) for (const side of [-.11, .11]) {
    ball(scene, p.clone().add(v(side, 0, 0)), .093, amber, lite);
  }
}

function crystal(stage: Assembly, model: ModelOf<"crystal">, lite: boolean) {
  const { scene } = stage;
  const { lattice, points, display } = model;
  const edge = 2.55;
  for (const { position, share } of points) {
    const p = v(...position).multiplyScalar(edge);
    ball(scene, p, display * lattice.radius * edge, share === .125 ? teal : amber, lite);
    if (share === .125) for (const axis of ["x", "y", "z"] as const) {
      if (p[axis] > 0) continue;
      const end = p.clone();
      end[axis] += edge;
      bar(scene, p, end, slate, .024, lite);
    }
  }
  const a = edge / 2;
  bar(scene, v(-a, -a, a), v(a, lattice.tag === "SC" ? -a : a, lattice.tag === "BCC" ? -a : a), 0xc4552a, .04, lite);
  stage.span = 7.1;
}

function cells(stage: Assembly, model: ModelOf<"cells">, lite: boolean) {
  const { scene } = stage;
  const { n, side } = model;
  const edge = 3 / n, step = edge * 1.17;
  const cube = new BoxGeometry(edge, edge, edge);
  const group = new Group();
  scene.add(group);
  const coord = (i: number) => (i - (n - 1) / 2) * step;
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) for (let k = 0; k < n; k++) {
    const mark = i === n - 1 && j === n - 1 && k === n - 1;
    const mesh = solid(group, cube, mark ? amber : (i + j + k) % 2 ? 0x3ea79d : 0x57bdb2);
    mesh.position.set(coord(i), coord(j), coord(k));
  }
  // The little spaces separate the pieces visually. They are not part of the volume.
  const a = coord(n - 1) + edge / 2;
  const lineY = -a - .22;
  for (const x of [-a, a]) bar(group, v(x, lineY - .075, a), v(x, lineY + .075, a), slate, .018, lite);
  bar(group, v(-a, lineY, a), v(a, lineY, a), slate, .014, lite);
  stage.labels.push({ text: "L = " + side + " µm", at: v(0, lineY - .19, a) });
  stage.span = 6.7;
}

function leaf(stage: Assembly, model: ModelOf<"leaf">, lite: boolean) {
  const { scene, labels } = stage;
  // One planar blade with a distinct midrib. Reuse its vertices for the exact vertical projection.
  const blade = new Group();
  scene.add(blade);
  const steps = 40, vertices = [], faces = [];
  const width = (t: number) => .96 * Math.sin(Math.PI * t) ** .85 * (1.18 - .36 * t);
  for (let i = 0; i <= steps; i++) {
    const t = i / steps, x = 3.4 * (t - .5), w = width(t);
    vertices.push(x, 0, -w, x, 0, w);
    const k = 2 * i;
    if (i) faces.push(k - 2, k - 1, k, k, k - 1, k + 1);
  }
  const surface = new BufferGeometry();
  surface.setAttribute("position", new Float32BufferAttribute(vertices, 3));
  surface.setIndex(faces);
  surface.computeVertexNormals();
  solid(blade, surface, 0x30844a);
  const shade = solid(scene, surface, 0x8eaa93);
  shade.scale.x = model.fraction;
  shade.visible = model.fraction > 0;
  shade.position.y = -1.92;
  bar(blade, v(-1.9, .018, 0), v(1.6, .018, 0), 0x9ac558, .031, lite);
  for (let i = 1; i <= 6; i++) {
    const t = i / 8;
    for (const sign of [-1, 1]) bar(blade, v(3.4 * (t - .5), .013, 0),
      v(3.4 * (t - .35), .013, sign * width(t + .15) * .88), 0xa3d180, .014, lite);
  }
  blade.rotation.z = model.angle;
  arrow(blade, v(), v(0, 1.08, 0), blue, lite);
  labels.push({ text: "n", at: v(-Math.sin(model.angle) * 1.27, Math.cos(model.angle) * 1.27, 0) });
  const rayColor = new Color(0xd77624).lerp(new Color(0xffbd21), model.irradiance / 1000).getHex();
  for (const x of [-1.5, -.75, 0, .75, 1.5]) {
    const z = x === 0 ? .56 : -.25;
    const intercept = model.fraction > 0 && Math.abs(x) < 1.7 * model.fraction &&
      Math.abs(z) < width(.5 + x / (3.4 * model.fraction));
    const y = intercept ? x * Math.tan(model.angle) : -1.92;
    arrow(scene, v(x, 2.05, z), v(x, y, z), rayColor, lite);
    if (intercept) line(scene, [v(x, y, z), v(x, -1.92, z)], 0x8da18a);
  }
  for (let i = -4; i <= 4; i++) {
    line(scene, [v(i / 2, -1.96, -1.3), v(i / 2, -1.96, 1.3)], 0xcbd2bb);
    line(scene, [v(-2, -1.96, i / 3), v(2, -1.96, i / 3)], 0xcbd2bb);
  }
  if (model.fraction === 0) bar(scene, v(0, -1.92, -.96), v(0, -1.92, .96), teal, .023, lite);
  stage.span = 5.75;
}

export function buildScene(model: Model, lite: boolean): Assembly {
  const stage: Assembly = { scene: new Scene(), labels: [], duration: 20, span: 5 };
  // SVGRenderer uses the ambient colour directly and omits the WebGL Lambert factor 1/π.
  const key = new DirectionalLight(0xfffaf1, lite ? .72 : 2.1);
  key.position.set(3, 6, 4);
  const fill = new DirectionalLight(0xdcefff, lite ? .38 : 1.15);
  fill.position.set(-4, 2, -3);
  stage.scene.add(new AmbientLight(lite ? 0xb6b6b6 : 0xffffff, 1.45), key, fill);
  switch (model.id) {
    case "membrane": membrane(stage, model, lite); break;
    case "helix": helix(stage, model, lite); break;
    case "molecule": molecule(stage, model, lite); break;
    case "crystal": crystal(stage, model, lite); break;
    case "cells": cells(stage, model, lite); break;
    case "leaf": leaf(stage, model, lite); break;
  }
  stage.animate?.(0);
  return stage;
}

export function disposeScene(stage: Assembly) {
  const resources = new Set<BufferGeometry | Material>();
  stage.scene.traverse(object => {
    if (object instanceof Mesh || object instanceof Line) {
      resources.add(object.geometry);
      for (const material of Array.isArray(object.material) ? object.material : [object.material]) resources.add(material);
    }
  });
  for (const resource of resources) resource.dispose();
  stage.scene.clear();
}
