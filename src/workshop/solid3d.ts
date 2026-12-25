/**
 * Khối 3D thật cho Xưởng hình, vẽ bằng three.js. Tệp này chỉ được nạp khi máy có WebGL và người học
 * mở bàn khối, nên trang đầu vẫn nhẹ. Hướng nhìn dùng đúng yaw và pitch của bản vẽ khung dây,
 * để nút xoay, Tự xoay, Hoàn tác và thanh trượt chạy giống hệt ở cả hai chế độ.
 */
import {
  AmbientLight,
  BufferGeometry,
  ConeGeometry,
  CylinderGeometry,
  DirectionalLight,
  DoubleSide,
  Float32BufferAttribute,
  Group,
  LineBasicMaterial,
  LineSegments,
  Mesh,
  MeshStandardMaterial,
  PerspectiveCamera,
  Scene,
  SphereGeometry,
  Vector3,
  WebGLRenderer,
} from "three";
import { ConvexGeometry } from "three/addons/geometries/ConvexGeometry.js";
import { solidMesh, type SolidKind, type SolidParams } from "./solids.ts";

export type SolidView = { kind: SolidKind; params: SolidParams };
export type SolidLook = { yaw: number; pitch: number; zoom: number; axes: boolean };
export type SolidColors = { ink: string; accent: string; bg: string };
export type ScreenPoint = { x: number; y: number; text: string };

const FOV = 30;
const HEIGHT = 320;

/** Vị trí máy ảnh ứng với phép quay yaw quanh trục y rồi pitch quanh trục x của bản khung dây. */
export function cameraDirection(yaw: number, pitch: number): [number, number, number] {
  return [Math.cos(pitch) * Math.sin(yaw), Math.sin(pitch), Math.cos(pitch) * Math.cos(yaw)];
}

/** Tâm hộp bao và bán kính mặt cầu bao của khối, để khối luôn nằm giữa khung ở mọi góc xoay. */
export function solidBounds(view: SolidView): { center: [number, number, number]; radius: number } {
  const { verts } = solidMesh(view.kind, view.params);
  const center = [0, 1, 2].map((axis) => {
    const values = verts.map((v) => v[axis] ?? 0);
    return (Math.min(...values) + Math.max(...values)) / 2;
  }) as [number, number, number];
  const radius = Math.max(1e-6, ...verts.map((v) => Math.hypot(v[0] - center[0], v[1] - center[1], v[2] - center[2])));
  return { center, radius };
}

function faces(view: SolidView): BufferGeometry {
  const { a, b } = view.params;
  if (view.kind === "cau") return new SphereGeometry(a, 48, 32);
  if (view.kind === "tru") return new CylinderGeometry(a, a, b, 64, 1).translate(0, b / 2, 0);
  if (view.kind === "non") return new ConeGeometry(a, b, 64, 1).translate(0, b / 2, 0);
  const { verts } = solidMesh(view.kind, view.params);
  return new ConvexGeometry(verts.map((v) => new Vector3(v[0], v[1], v[2])));
}

function edges(view: SolidView): BufferGeometry {
  const { verts, edges: pairs } = solidMesh(view.kind, view.params);
  const positions: number[] = [];
  for (const [i, j] of pairs) {
    const p = verts[i];
    const q = verts[j];
    if (p && q) positions.push(...p, ...q);
  }
  return new BufferGeometry().setAttribute("position", new Float32BufferAttribute(positions, 3));
}

function axisLines(): BufferGeometry {
  const positions = [0, 0, 0, 4, 0, 0, 0, 0, 0, 0, 4, 0, 0, 0, 0, 0, 0, 4];
  return new BufferGeometry().setAttribute("position", new Float32BufferAttribute(positions, 3));
}

/** Dựng cảnh trên `canvas`. Trả về hàm vẽ lại, đổi cỡ và dọn dẹp. */
export function createSolidScene(canvas: HTMLCanvasElement) {
  const renderer = new WebGLRenderer({ canvas, antialias: true, alpha: false, preserveDrawingBuffer: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  const scene = new Scene();
  const camera = new PerspectiveCamera(FOV, 1, 0.01, 1000);
  scene.add(new AmbientLight(0xffffff, 1.4));
  const sun = new DirectionalLight(0xffffff, 2.2);
  scene.add(sun);
  const rim = new DirectionalLight(0xffffff, 0.8);
  scene.add(rim);
  const root = new Group();
  scene.add(root);

  const faceMaterial = new MeshStandardMaterial({
    transparent: true, opacity: 0.34, side: DoubleSide, depthWrite: false, roughness: 0.55, metalness: 0.05,
  });
  const edgeMaterial = new LineBasicMaterial();
  const axisMaterial = new LineBasicMaterial({ transparent: true, opacity: 0.45 });
  const axes = new LineSegments(axisLines(), axisMaterial);
  let body: Mesh | null = null;
  let frame: LineSegments | null = null;
  let shown: SolidView | null = null;

  function rebuild(view: SolidView) {
    if (shown && shown.kind === view.kind && shown.params.a === view.params.a
      && shown.params.b === view.params.b && shown.params.h === view.params.h) return;
    body?.geometry.dispose();
    frame?.geometry.dispose();
    root.clear();
    const { center } = solidBounds(view);
    body = new Mesh(faces(view).translate(-center[0], -center[1], -center[2]), faceMaterial);
    frame = new LineSegments(edges(view).translate(-center[0], -center[1], -center[2]), edgeMaterial);
    root.add(body, frame, axes);
    shown = view;
  }

  function size(): { width: number; height: number } {
    const width = canvas.getBoundingClientRect().width || 280;
    renderer.setSize(width, HEIGHT, false);
    canvas.style.height = `${HEIGHT}px`;
    camera.aspect = width / HEIGHT;
    camera.updateProjectionMatrix();
    return { width, height: HEIGHT };
  }

  /** Vẽ một khung hình và trả về vị trí trên màn hình của các đỉnh và đầu trục, để đặt nhãn. */
  function draw(view: SolidView, look: SolidLook, colors: SolidColors, labels: boolean): ScreenPoint[] {
    rebuild(view);
    const { width, height } = size();
    renderer.setClearColor(colors.bg);
    faceMaterial.color.set(colors.accent);
    edgeMaterial.color.set(colors.accent);
    axisMaterial.color.set(colors.ink);
    axes.visible = look.axes;

    const { radius } = solidBounds(view);
    const half = (FOV * Math.PI) / 360;
    const fitAngle = Math.min(half, Math.atan(Math.tan(half) * camera.aspect));
    const distance = (radius * 1.12) / Math.sin(fitAngle) / Math.max(0.2, look.zoom);
    const [dx, dy, dz] = cameraDirection(look.yaw, look.pitch);
    camera.position.set(dx * distance, dy * distance, dz * distance);
    camera.up.set(0, 1, 0);
    camera.lookAt(0, 0, 0);
    sun.position.set(dx * 4 + 3, dy * 4 + 6, dz * 4 + 2);
    rim.position.set(-dx * 4, -dy * 2 + 2, -dz * 4);
    renderer.render(scene, camera);

    const out: ScreenPoint[] = [];
    const toScreen = (point: Vector3, text: string) => {
      const p = point.clone().project(camera);
      if (p.z > 1) return;
      out.push({ x: ((p.x + 1) / 2) * width, y: ((1 - p.y) / 2) * height, text });
    };
    if (labels) {
      const { verts } = solidMesh(view.kind, view.params);
      const { center } = solidBounds(view);
      verts.forEach((v, index) => {
        if (verts.length > 16 && index % Math.ceil(verts.length / 12) !== 0) return;
        toScreen(new Vector3(v[0] - center[0], v[1] - center[1], v[2] - center[2]), String(index + 1));
      });
    }
    if (look.axes) {
      toScreen(new Vector3(4.3, 0, 0), "x");
      toScreen(new Vector3(0, 4.3, 0), "y");
      toScreen(new Vector3(0, 0, 4.3), "z");
    }
    return out;
  }

  function dispose() {
    body?.geometry.dispose();
    frame?.geometry.dispose();
    axes.geometry.dispose();
    faceMaterial.dispose();
    edgeMaterial.dispose();
    axisMaterial.dispose();
    renderer.dispose();
  }

  return { draw, dispose };
}
