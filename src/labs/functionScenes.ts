export type SceneSelection = { scene?: number; onScene?: (id: number) => void };

export const limitScenes = [
  { id: 0, slug: "lien-tuc", section: 5, vi: "Liên tục tại một điểm", en: "Continuity at a point" },
  { id: 1, slug: "buoc-nhay", section: 6, vi: "Bước nhảy", en: "Jump discontinuity" },
  { id: 2, slug: "nguoi", vi: "Nguội", en: "Cooling" },
  { id: 3, slug: "tiem-can", section: 3, vi: "Tiệm cận", en: "Asymptotes" },
];

export const derivativeScenes = [
  { id: 0, slug: "cat-tuyen", vi: "Cát tuyến", en: "Secant" },
  { id: 1, slug: "nem-bong", vi: "Ném bóng", en: "Throw" },
  { id: 2, slug: "phanh", vi: "Phanh", en: "Brake" },
  { id: 3, slug: "don-dieu", section: 4, vi: "Đơn điệu", en: "Monotonicity" },
  { id: 4, slug: "gtln-gtnn", section: 5, vi: "GTLN – GTNN", en: "Max – min" },
];

export function functionScenes(topic: string) {
  return topic === "limit" ? limitScenes : topic === "derivative" ? derivativeScenes : [];
}

export function sceneHref(topic: string, slug: string) {
  return `/t/${topic}?tab=mo-phong&hinh=${slug}`;
}
