import {
  AmbientLight,
  Box3,
  BoxGeometry,
  BufferGeometry,
  CylinderGeometry,
  DirectionalLight,
  DoubleSide,
  Float32BufferAttribute,
  Group,
  Mesh,
  MeshLambertMaterial,
  OrthographicCamera,
  Scene,
  SphereGeometry,
  Vector3,
  WebGLRenderer,
} from "three";
import { SVGRenderer } from "three/addons/renderers/SVGRenderer.js";
import type { Color, Shape } from "./model.ts";

const colors = { jade: 0x079683, gold: 0xf6ab31, blue: 0x437ccb, coral: 0xf16a46, slate: 0x415467, mist: 0xc1d0d6 };
const up = new Vector3(0, 1, 0);

function rendererFor(host: HTMLElement, onLoss: () => void, forceSvg: boolean) {
  if (!forceSvg && window.WebGL2RenderingContext) {
    try {
      const canvas = document.createElement("canvas");
      const context = canvas.getContext("webgl2", { alpha: true, antialias: true });
      if (context) {
        const gpu = new WebGLRenderer({ canvas, context, alpha: true, antialias: true });
        gpu.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
        canvas.addEventListener("webglcontextlost", onLoss);
        host.append(canvas);
        return gpu;
      }
    } catch {
      // Some browsers expose WebGL but disallow context creation.
    }
  }
  const svg = new SVGRenderer();
  svg.setPrecision(2);
  host.append(svg.domElement);
  return svg;
}

export function mountScene(host: HTMLElement, onLoss: () => void, forceSvg: boolean) {
  const renderer = rendererFor(host, onLoss, forceSvg);
  const gpu = renderer instanceof WebGLRenderer;
  const scene = new Scene();
  const camera = new OrthographicCamera(-1, 1, 1, -1, 0.01, 100);
  const root = new Group();
  const light = new DirectionalLight(0xfff4dc, 2.12);
  light.position.set(-4, 8, 5);
  const rim = new DirectionalLight(0xd6f1ff, 1.18);
  rim.position.set(6, 3, -4);
  scene.add(root, light, rim, new AmbientLight(0xffffff, 1.38));

  // Reuse geometry and materials across slider changes. Free only custom faces on each rebuild.
  const cube = new BoxGeometry();
  const sphere = new SphereGeometry(1, gpu ? 24 : 9, gpu ? 16 : 6);
  const column = new CylinderGeometry(1, 1, 1, gpu ? 18 : 6);
  const materials = new Map<Color, MeshLambertMaterial>();
  const faces: BufferGeometry[] = [];
  const center = new Vector3();
  let radius = 1;
  let yaw = 0.5,
    pitch = 0.52,
    zoom = 1;
  let width = 0,
    height = 0;
  let raf = 0;

  function draw() {
    raf = 0;
    if (!width || !height) return;
    const aspect = width / height;
    const h = (radius * 1.08) / (Math.min(1, aspect) * zoom);
    camera.left = -h * aspect;
    camera.right = h * aspect;
    camera.top = h;
    camera.bottom = -h;
    camera.near = 0.01;
    camera.far = radius * 10;
    camera.position
      .set(Math.sin(yaw) * Math.cos(pitch), Math.sin(pitch), Math.cos(yaw) * Math.cos(pitch))
      .multiplyScalar(radius * 4)
      .add(center);
    camera.lookAt(center);
    camera.updateProjectionMatrix();
    renderer.render(scene, camera);
  }
  function schedule() {
    if (!raf) raf = requestAnimationFrame(draw);
  }
  function resize() {
    width = host.clientWidth;
    height = host.clientHeight;
    if (width && height) renderer.setSize(width, height);
    schedule();
  }
  const observer = new ResizeObserver(resize);
  observer.observe(host);
  resize();

  function clear() {
    root.clear();
    for (const geometry of faces) geometry.dispose();
    faces.length = 0;
  }
  function mesh(geo: BufferGeometry, color: Color) {
    let material = materials.get(color);
    if (!material) {
      material = new MeshLambertMaterial({ color: colors[color], side: DoubleSide });
      materials.set(color, material);
    }
    const item = new Mesh(geo, material);
    root.add(item);
    return item;
  }
  return {
    setModel(shapes: Shape[]) {
      clear();
      for (const shape of shapes) {
        switch (shape.kind) {
          case "box": {
            const m = mesh(cube, shape.color);
            m.position.set(...shape.center);
            m.scale.set(...shape.size);
            break;
          }
          case "ball": {
            const m = mesh(sphere, shape.color);
            m.position.set(...shape.center);
            m.scale.setScalar(shape.radius);
            break;
          }
          case "rod": {
            const m = mesh(column, shape.color);
            const v = new Vector3(...shape.to).sub(new Vector3(...shape.from));
            m.scale.set(shape.radius, v.length(), shape.radius);
            m.position.set(...shape.from).addScaledVector(v, 0.5);
            m.quaternion.setFromUnitVectors(up, v.normalize());
            break;
          }
          case "face": {
            const g = new BufferGeometry();
            g.setAttribute("position", new Float32BufferAttribute(shape.points.flat(), 3));
            g.setIndex(shape.points.length === 4 ? [0, 1, 2, 0, 2, 3] : [0, 1, 2]);
            g.computeVertexNormals();
            faces.push(g);
            mesh(g, shape.color);
          }
        }
      }
      const bounds = new Box3().setFromObject(root);
      bounds.getCenter(center);
      radius = Math.max(0.1, bounds.getSize(new Vector3()).length() / 2);
      schedule();
    },
    orbit(dx: number, dy: number) {
      yaw += dx;
      pitch = Math.max(-1.5, Math.min(1.5, pitch + dy));
      schedule();
    },
    zoom(factor: number) {
      zoom = Math.max(0.65, Math.min(2.4, zoom * factor));
      schedule();
    },
    reset() {
      yaw = 0.5;
      pitch = 0.52;
      zoom = 1;
      schedule();
    },
    dispose() {
      observer.disconnect();
      cancelAnimationFrame(raf);
      clear();
      for (const geometry of [cube, sphere, column]) geometry.dispose();
      for (const material of materials.values()) material.dispose();
      renderer.domElement.removeEventListener("webglcontextlost", onLoss);
      if (renderer instanceof WebGLRenderer) {
        renderer.dispose();
        renderer.forceContextLoss();
      }
      renderer.domElement.remove();
    },
  };
}
