import type { Lang } from "../../lib/math.ts";
import { specs, type Control, type Model, type Pair, type Settings } from "./models.ts";

export function local(lang: Lang) {
  const index = lang === "vi" ? 0 : 1;
  const text = (vi: string, en: string) => index === 0 ? vi : en;
  const read = (pair: Pair) => pair[index];
  const number = (n: number, digits = 2) => n.toLocaleString(lang === "vi" ? "vi-VN" : "en-US", { maximumFractionDigits: digits });
  return { text, read, number };
}

export function inputValue(control: Control, value: number, lang: Lang) {
  const { read, number } = local(lang);
  if ("options" in control) return read(control.options[value]!);
  const unit = control.unit;
  return number(value) + (!unit || unit === "°" || unit === "%" ? "" : " ") + unit;
}

export function parameters(model: Model, values: Settings, lang: Lang) {
  const { read } = local(lang);
  return specs[model.id].controls.map((control, i) => control
    ? ("options" in control ? "" : read(control.label) + " ") + inputValue(control, values[i]!, lang)
    : "").filter(Boolean).join(" · ");
}

type Reading = {
  metrics: [string, string][];
  formula: string;
  calculation: string;
  note: string;
  limit: string;
  legend: string;
};

export function describe(model: Model, lang: Lang): Reading {
  const { text: t, number: f, read } = local(lang);
  switch (model.id) {
    case "membrane": return {
      metrics: [
        [t("Tần số", "Frequency"), f(model.frequency) + " Hz"],
        [t("Số bụng", "Antinodes"), f(model.lobes)],
        [t("Đường nút bên trong", "Interior nodal lines"), f(model.nodes)],
      ],
      formula: "f = c √(m² + n²) / (2L)",
      calculation: "L = 1 m · f = " + f(model.speed / 2) + "√" + (model.m ** 2 + model.n ** 2) + " Hz",
      note: t("Dạng (" + model.m + ", " + model.n + ") có " + (model.m - 1) + " đường nút vuông góc trục x và " + (model.n - 1) + " đường vuông góc trục z. Thay c để thử xem đường nút có di chuyển không.",
        "In mode (" + model.m + ", " + model.n + "), the counts of interior nodal lines perpendicular to x and z are " + (model.m - 1) + " and " + (model.n - 1) + " respectively. Change c and see whether the nodes move."),
      limit: t("Màng vuông đồng chất, cạnh L = 1 m, căng đều và cố định bốn cạnh. Chỉ xét một dạng rung, bỏ qua tắt dần. Biên độ được phóng đại. 1 giây phát ứng với 0,01 giây thực.",
        "Uniform 1 m square membrane under uniform tension with fixed edges. One undamped mode, exaggerated amplitude. One second of playback represents 0.01 s."),
      legend: t("Xanh và cam đánh dấu hai nhóm rung ngược pha. Đường đậm là các nút và biên cố định.", "Teal and orange regions oscillate in opposite phase. Dark lines mark nodes and fixed edges."),
    };
    case "helix": return {
      metrics: [
        [t("Bán kính", "Radius"), f(model.radiusCm) + " cm"],
        [t("Chu kỳ", "Period"), f(model.periodUs) + " µs"],
        [t("Bước xoắn", "Pitch"), f(model.pitchCm) + " cm"],
      ],
      formula: "r = v⊥ / [(q/m) B]   ·   h = |v∥| T",
      calculation: "v⊥ = 120 km/s · B = " + f(model.field / 1000, 3) + " T",
      note: model.axial === 0
        ? t("Tốc độ dọc trục bằng 0 nên quỹ đạo là đường tròn. Tăng v∥ để tách các vòng.", "At zero axial speed the path is a circle. Increase v∥ to separate the turns.")
        : t("Sau mỗi vòng, proton đi thêm khoảng " + f(model.pitchCm) + " cm lên trên. Đảo chiều B để đổi chiều quay và giữ nguyên độ lớn bước xoắn.",
          "Each turn carries the proton about " + f(model.pitchCm) + " cm upwards. Reverse B to reverse the rotation without changing the pitch magnitude."),
      limit: t("Từ trường đều, không có điện trường hay va chạm. Lấy v⊥ = 120 km/s, q/m ≈ 9,57883 × 10⁷ C/kg. Vận tốc dọc trục luôn hướng lên hoặc bằng 0. Phát chậm, 1 giây ứng với 1 µs. Hết đường vẽ thì phát lại.",
        "Uniform magnetic field, no electric field or collisions. v⊥ = 120 km/s and q/m ≈ 9.57883 × 10⁷ C/kg. Axial velocity is upward or zero. One second represents 1 µs. Playback repeats at the end of the drawn path."),
      legend: t("Quả cầu cam là proton. Mũi tên chỉ chiều B. Đoạn nối với trục là bán kính.", "The orange ball is the proton. Arrows show B. The segment to the axis is the radius."),
    };
    case "molecule": {
      const a = model.atom;
      return {
        metrics: [
          [t("Dạng phân tử", "Molecular shape"), read(a.shape)],
          [t("Góc liên kết", "Bond angle"), f(a.angle, 1) + "°"],
          [t("Cặp e tự do ở tâm", "Central lone pairs"), f(a.lone)],
        ],
        formula: a.symbol + "  ·  " + read(a.name),
        calculation: a.bonds + t(" miền liên kết + ", " bonding regions + ") + a.lone +
          t(" cặp tự do = ", a.lone === 1 ? " lone pair = " : " lone pairs = ") + (a.bonds + a.lone) + t(" miền", " regions"),
        note: a.bonds + a.lone === 2
          ? t("Hai liên kết đôi C=O tạo hai miền electron đối nhau. Nhìn dọc trục liên kết, các nguyên tử có thể che nhau.",
            "The two C=O double bonds form two opposite electron regions. Viewed along the bond axis, the atoms can hide one another.")
          : t("Bốn miền electron quanh " + a.centre + " sắp xếp gần tứ diện. Để gọi tên hình dạng phân tử, chỉ xét vị trí các hạt nhân.",
            "The four electron regions around " + a.centre + " are roughly tetrahedral. Only the positions of the nuclei determine the name of the molecular shape."),
        limit: t("Mô hình cầu và que dùng góc tham khảo, không theo tỉ lệ kích thước. Dấu chấm chỉ minh họa cặp electron ở nguyên tử trung tâm. Góc trên hình chiếu có thể khác góc trong không gian.",
          "The ball-and-stick model uses reference angles and is not to scale. Dots only represent lone pairs on the central atom. Projected angles may differ from true 3D angles."),
        legend: t("O đỏ, C xám, N xanh lam, H trắng." + (model.overlay && a.lone ? " Mỗi đôi chấm vàng là một cặp e tự do." : ""),
          "O red, C grey, N blue, H white." + (model.overlay && a.lone ? " Each pair of gold dots is a lone pair." : "")),
      };
    }
    case "crystal": {
      const { lattice: l, atoms, points, fraction } = model;
      return {
        metrics: [
          [t("Nguyên tử mỗi ô", "Atoms per cell"), f(atoms)],
          [t("Số phối trí", "Coordination"), f(l.coordination)],
          [t("Đặc khít khi tiếp xúc", "Packing at contact"), f(fraction * 100) + "%"],
        ],
        formula: l.tag + "  ·  " + read(l.name),
        calculation: "8 × ⅛" + (l.tag === "SC" ? "" : l.tag === "BCC" ? " + 1" : " + 6 × ½") + " = " + atoms +
          t(" nguyên tử/ô", atoms === 1 ? " atom per cell" : " atoms per cell"),
        note: t("Có " + points.length + " tâm cầu trong hình, quy đổi thành " + atoms + " nguyên tử mỗi ô. " + read(l.path) + " là phương tiếp xúc. Kéo bán kính đến 100% để kiểm tra.",
          "There are " + points.length + " visible centres, equivalent to " + atoms + (atoms === 1 ? " atom" : " atoms") + " per cell. Contact runs along the " + read(l.path).toLowerCase() + ". Set the radius to 100% to check."),
        limit: t("Chỉ xét mạng gồm các quả cầu cứng giống nhau. Số phối trí đếm láng giềng gần nhất trong mạng lặp vô hạn. Thu nhỏ quả cầu giúp nhìn vào trong ô, số liệu luôn tính ở kích thước tiếp xúc.",
          "Identical hard spheres only. Coordination counts nearest neighbours in the infinite lattice. Smaller spheres reveal the interior. The figures always refer to contact size."),
        legend: t("Cầu xanh ở đỉnh. Cầu cam ở tâm khối hoặc tâm mặt. Đoạn màu đất đánh dấu phương tiếp xúc.", "Teal spheres mark corners. Orange marks body or face centres. The rust line traces contact."),
      };
    }
    case "cells": return {
      metrics: [
        [t("Số khối", "Cubes"), f(model.count)],
        [t("Tổng diện tích", "Total area"), f(model.totalArea) + " µm²"],
        ["S/V", f(model.ratio, 3) + " µm⁻¹"],
      ],
      formula: "S = 6L²n   ·   V = L³   ·   S/V = 6n/L",
      calculation: "S = 6 × " + model.side + "² × " + model.n + " = " + f(model.totalArea) + " µm²",
      note: t("Mỗi khối có cạnh " + f(model.edge) + " µm. Tổng thể tích là " + f(model.totalVolume) + " µm³. Diện tích hiện bằng " + model.n + " lần diện tích của một khối ban đầu.",
        "Each cube has an edge of " + f(model.edge) + " µm. Total volume is " + f(model.totalVolume) + " µm³. " +
          (model.n === 1 ? "The area is unchanged." : "The area is " + model.n + " times that of the initial cube.")),
      limit: t("Mỗi tế bào được lý tưởng hóa thành một khối rời, cả sáu mặt đều tiếp xúc môi trường. Hình tự vừa khung. Không dùng tỉ số này để suy ra chính xác tốc độ trao đổi chất của mô sống.",
        "Each cell is idealised as a separate cube with all faces exposed. The drawing fits the frame. This ratio alone cannot determine the exchange rate of living tissue."),
      legend: t("Một khối được tô cam để dễ đếm. Khe hở chỉ để tách hình, không tính vào L hoặc thể tích.", "One cube is highlighted for counting. Gaps are visual only and do not contribute to L or volume."),
    };
    case "leaf": return {
      metrics: [
        [t("Diện tích bóng", "Shadow area"), f(model.area) + " cm²"],
        [t("Tỉ lệ hứng sáng", "Projected fraction"), f(model.fraction * 100, 1) + "%"],
        [t("Công suất tới", "Incident power"), f(model.power) + " W"],
      ],
      formula: "A′ = A cos θ   ·   P = I A′",
      calculation: "P = " + model.irradiance + " × " + f(.01) + " × cos " + model.tilt + "° " +
        (model.tilt === 0 || model.tilt === 60 || model.tilt === 90 ? "= " : "≈ ") + f(model.power) + " W",
      note: t("Diện tích thật luôn là 100 cm². Với góc " + model.tilt + "°, diện tích chiếu bằng " + f(model.area / 1e4, 5) + " m². Đổi I để xem công suất thay đổi trong khi bóng giữ nguyên.",
        "Actual area stays at 100 cm². At " + model.tilt + "° the projected area is " + f(model.area / 1e4, 5) + " m². Change I to vary the power while keeping the shadow fixed."),
      limit: t("Lá phẳng, tia song song chiếu thẳng đứng, không có che khuất hay ánh sáng tán xạ. Công suất tới khác công suất hấp thụ. Tốc độ quang hợp còn phụ thuộc nhiều yếu tố.",
        "Flat leaf under vertical parallel rays, with no shade or diffuse light. Incident power differs from absorbed power. Photosynthesis depends on other factors too."),
      legend: t("Mũi tên vàng chỉ tia sáng, n là pháp tuyến của lá. Hình bên dưới là bóng chiếu.", "Gold arrows mark light rays, n is the leaf normal. Its projected shadow is below."),
    };
  }
}
