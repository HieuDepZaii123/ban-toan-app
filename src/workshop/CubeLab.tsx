import { useState } from "react";
import { slice, solid } from "./polyhedron.ts";
import { StudyButton, polygonStudy } from "./FigureStudy.tsx";
import { useLang } from "../ui/useLang.ts";
import "./studio.css";
import { cubeOffset, edges, net, section, type Point } from "./cubeGeometry.ts";

export function CubeLab() {
  const vi = useLang() === "vi";
  const l = (v: string, e: string) => (vi ? v : e);
  const [fold, setFold] = useState(false);
  const [open, setOpen] = useState(65);
  const [slope, setSlope] = useState(1);
  const [offset, setOffset] = useState(50);
  const [angle, setAngle] = useState(28);
  const d = cubeOffset(slope, offset);
  // Sliders advance by 1/4 and 1/100, so 400d is an integer. Keep the
  // exact value available when rounding would change the cutting plane.
  const numerator = Math.round(d * 400);
  const exact = numerator / 400;
  const rounded = Math.sign(numerator) * Math.round(Math.abs(numerator) / 4) / 100;
  const zTerm =
    slope === 0 ? "" : (slope < 0 ? " − " : " + ") + (Math.abs(slope) === 1 ? "" : Math.abs(slope)) + "z";
  const cut = section(slope, d);
  const [pin, setPin] = useState<{ k: number; position: number } | null>(null);
  const fmt = new Intl.NumberFormat(vi ? "vi" : "en", { maximumFractionDigits: 5 });
  function measures(k: number, position: number) {
    const result = slice(solid(0, 1, 1), [1, 1, k], cubeOffset(k, position));
    const volume = Math.max(0, Math.min(1, result.volume));
    return [
      fmt.format(k) + " · " + position + "%",
      result.lengths.length ? fmt.format(result.lengths.reduce((a, b) => a + b, 0)) : "—",
      fmt.format(result.area),
      fmt.format(volume * 100) + "%",
      fmt.format((1 - volume) * 100) + "%",
    ];
  }
  const current = measures(slope, offset);
  const saved = pin && measures(pin.k, pin.position);
  const shape = [
    l("Không giao", "No intersection"),
    l("Một đỉnh", "One vertex"),
    l("Một cạnh", "One edge"),
    l("Tam giác", "Triangle"),
    l("Tứ giác", "Quadrilateral"),
    l("Ngũ giác", "Pentagon"),
    l("Lục giác", "Hexagon"),
  ][cut.length];
  const f = fold ? open / 100 : 0;
  const a = ((angle * Math.PI) / 180) * (1 - f),
    b = 0.58 + (Math.PI / 2 - 0.58) * f;
  function rotate([x, y, z]: Point) {
    x -= 0.5;
    y -= 0.5 + 0.5 * f;
    z -= 0.5 * (1 - f);
    const u = x * Math.cos(a) - y * Math.sin(a);
    const v = x * Math.sin(a) + y * Math.cos(a);
    return { u, w: v * Math.sin(b) - z * Math.cos(b), depth: v * Math.cos(b) + z * Math.sin(b) };
  }
  const mesh = net(f);
  const coords = mesh.flat().map(rotate);
  const scale = Math.max(
    1,
    ...coords.map(({ u, w }) => Math.max((Math.abs(u) * 154) / 170, (Math.abs(w) * 154) / 155)),
  );
  function project(p: Point) {
    const { u, w, depth } = rotate(p);
    const size = 154 / scale;
    return {
      xy: [190 + size * u, 175 + size * w].join(","),
      depth,
    };
  }
  const faces = mesh
    .map((face, i) => ({
      i,
      points: face.map((p) => project(p).xy).join(" "),
      depth: face.reduce((sum, p) => sum + project(p).depth, 0),
    }))
    .sort((x, y) => x.depth - y.depth);
  const centered = offset === 50 && Math.abs(slope) === 1;
  function range(
    label: string,
    value: number,
    update: (n: number) => void,
    min = 0,
    max = 100,
    unit = "%",
    step = 1,
  ) {
    return (
      <label>
        {label} · {value}
        {unit}
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={(e) => update(Number(e.target.value))}
        />
      </label>
    );
  }
  return (
    <section className="geometryStudio">
      <h2>{l("Khám phá hình lập phương", "Explore a cube")}</h2>
      {fold ? <StudyButton data={{title:l("Khai triển lập phương","Cube net"),given:"a = 1",tasks:[["S",6,"S = 6a²"]]}}/> :
        <StudyButton data={polygonStudy(l("Thiết diện lập phương","Cube section"),cut.map(({u,v})=>({x:u,y:v})),vi)}/>}
      <div className="read-switch">
        <button type="button" aria-pressed={!fold} onClick={() => setFold(false)}>
          {l("Thiết diện", "Cross-section")}
        </button>
        <button type="button" aria-pressed={fold} onClick={() => setFold(true)}>
          {l("Khai triển", "Unfold")}
        </button>
      </div>
      <div className="studioGrid">
        <svg
          className="cubeView"
          viewBox="0 0 380 350"
          role="img"
          aria-label={fold ? l("Sáu mặt có bản lề", "Six hinged faces") : shape}
        >
          {fold ? (
            faces.map(({ i, points }) => (
              <polygon
                key={i}
                points={points}
                stroke="currentColor"
                strokeWidth="1.6"
                fill={i === 5 ? "#e89742" : i === 0 ? "#339e92" : "var(--accent)"}
                fillOpacity={i === 5 || i === 0 ? 0.84 : 0.18}
              />
            ))
          ) : (
            <>
              {edges.map(([p, q], i) => (
                <polyline
                  key={i}
                  points={project(p).xy + " " + project(q).xy}
                  stroke="currentColor"
                  strokeOpacity=".64"
                  strokeWidth="1.7"
                />
              ))}
              <polygon
                points={cut.map(({ p }) => project(p).xy).join(" ")}
                fill="#eb9434"
                fillOpacity=".62"
                stroke="currentColor"
                strokeWidth="2"
              />
              {cut.map(({ p }, i) => (
                <circle key={i} transform={"translate(" + project(p).xy + ")"} r="4" fill="currentColor" />
              ))}
            </>
          )}
        </svg>
        <aside>
          {fold ? (
            <>
              <h3>{l("Từ khối đến hình chữ thập", "From cube to cross")}</h3>
              <p>
                {l(
                  "Theo dõi nắp màu cam và đáy xanh. Khi gấp lại, hai mặt này đối diện nhau.",
                  "Follow the orange lid and teal base. They face each other when folded.",
                )}
              </p>
              {range(l("Độ mở", "Opening"), open, setOpen)}
              <div className="read-switch">
                <button type="button" onClick={() => setOpen(0)}>
                  {l("Gấp kín", "Close cube")}
                </button>
                <button type="button" onClick={() => setOpen(100)}>
                  {l("Trải phẳng", "Flatten")}
                </button>
              </div>
              <p>
                {l(
                  "Mỗi mặt là một hình vuông cạnh a. Khi trải phẳng, sáu mặt không chồng lên nhau nên diện tích toàn phần là 6a².",
                  "Each face is a square of side a. The six squares do not overlap in the net, so total surface area is 6a².",
                )}
              </p>
            </>
          ) : (
            <>
              <div className="cubeSection">
                <svg
                  width="112"
                  height="112"
                  viewBox="-1 -1 2 2"
                  role="img"
                  aria-label={l("Hình thật của thiết diện", "True shape of section")}
                >
                  {cut.length < 3 &&
                    cut.map(({ u, v }, i) => <circle key={i} cx={u} cy={v} r=".055" fill="currentColor" />)}
                  <polygon
                    points={cut.map(({ u, v }) => u + "," + v).join(" ")}
                    fill="#eb9434"
                    fillOpacity=".65"
                    stroke="currentColor"
                    strokeWidth=".035"
                  />
                </svg>
                <div>
                  <strong aria-live="polite">{centered ? l("Lục giác đều", "Regular hexagon") : shape}</strong>
                  <br />
                  {l("Nhìn vuông góc mặt cắt", "Viewed perpendicular to the cut")}
                </div>
              </div>
              {range(l("Vị trí mặt cắt", "Slice position"), offset, setOffset, 0, 100)}
              {range(l("Hệ số k", "Coefficient k"), slope, setSlope, -10, 10, "", 0.25)}
              <p className="cubeEquation">
                {l("Khối đơn vị, mặt cắt", "Unit cube, cutting plane")} x + y{zTerm}{" "}
                {exact === rounded ? "=" : "≈"} {rounded}
                {exact !== rounded && (
                  <small>
                    {l("Giá trị chính xác", "Exact value")} · d = {exact}
                  </small>
                )}
              </p>
              <table className="cubeMeasures">
                <caption>{l("Số đo gần đúng · cạnh khối bằng 1", "Approximate measures · unit cube")}</caption>
                <thead>
                  <tr>
                    <th scope="col">{l("Đại lượng", "Measure")}</th>
                    <th scope="col">{l("Hiện tại", "Current")}</th>
                    {saved && <th scope="col">{l("Đã ghim", "Pinned")}</th>}
                  </tr>
                </thead>
                <tbody>
                  {[
                    l("k · Vị trí", "k · Position"),
                    l("Chu vi", "Perimeter"),
                    l("Diện tích", "Area"),
                    "V (x + y + kz ≤ d)",
                    "V (x + y + kz ≥ d)",
                  ].map((label, i) => (
                    <tr key={i}>
                      <th scope="row">{label}</th>
                      <td>{current[i]}</td>
                      {saved && <td>{saved[i]}</td>}
                    </tr>
                  ))}
                </tbody>
              </table>
              <div className="read-switch">
                <button type="button" onClick={() => setPin({ k: slope, position: offset })}>
                  {pin ? l("Ghim lại", "Update pin") : l("Ghim để so sánh", "Pin to compare")}
                </button>
                {pin && (
                  <>
                    <button type="button" onClick={() => {
                      setSlope(pin.k);
                      setOffset(pin.position);
                    }}>
                      {l("Xem lại mặt cắt", "Restore slice")}
                    </button>
                    <button type="button" onClick={() => setPin(null)}>
                      {l("Bỏ ghim", "Unpin")}
                    </button>
                  </>
                )}
              </div>
              {cut.length < 3 && (
                <p>
                  {l(
                    "Mặt phẳng chỉ chạm khối. Diện tích thiết diện bằng 0.",
                    "The plane only touches the cube. The section has zero area.",
                  )}
                </p>
              )}
              <div className="read-switch">
                {[
                  [1, 20],
                  [3, 50],
                  [1.5, 35],
                  [1, 50],
                ].map(([k, pos], i) => (
                  <button
                    type="button"
                    key={i}
                    onClick={() => {
                      setSlope(k!);
                      setOffset(pos!);
                    }}
                  >
                    {i + 3} {l("cạnh", "sides")}
                  </button>
                ))}
              </div>
            </>
          )}
          {f < 1 && range(l("Góc xoay", "Rotation"), angle, setAngle, 0, 360, "°")}
        </aside>
      </div>
      {!fold && (
        <details>
          <summary>
            {l(
              "Vì sao mặt cắt qua tâm, vuông góc đường chéo khối là lục giác đều?",
              "Why does a central cut perpendicular to a body diagonal give a regular hexagon?",
            )}
          </summary>
          <p>
            {l(
              "Chọn 6 cạnh rồi xoay khối. Thử dịch mặt cắt khỏi tâm. Sáu cạnh có còn dài bằng nhau?",
              "Choose 6 sides and rotate the cube. Slide the plane away from the centre. Are all six sides still equal?",
            )}
          </p>
          <p>
            {l(
              "Chứng minh với khối đơn vị. Đường chéo có hướng (1,1,1). Mặt phẳng vuông góc với nó qua tâm có phương trình x + y + z = 1,5. Trên mỗi cạnh, hai tọa độ cố định bằng 0 hoặc 1. Để tọa độ còn lại nằm trong [0,1], hai số cố định phải là 0 và 1, nên tọa độ còn lại bằng 0,5.",
              "Proof for the unit cube. The diagonal has direction (1,1,1). The perpendicular plane through the centre is x + y + z = 1.5. On any edge two coordinates are fixed at 0 or 1. They must be 0 and 1 in either order for the third coordinate to lie in [0,1], so it equals 0.5.",
            )}
          </p>
          <p>
            {l(
              "Sáu giao điểm là các hoán vị của (0; 0,5; 1). Mỗi điểm cách tâm √2/2. Trên từng mặt vuông, đoạn nối hai trung điểm của hai cạnh kề cũng dài √2/2 theo định lý Pythagoras. Sáu tam giác có chung đỉnh ở tâm đều là tam giác đều, nên sáu góc ở tâm bằng 60°. Vậy thiết diện là lục giác đều.",
              "The six points are permutations of (0, 0.5, 1), each at distance √2/2 from the centre. On each face the segment joining adjacent edge midpoints also measures √2/2 by Pythagoras. The six triangles at the centre are equilateral, giving six central angles of 60°. The section is a regular hexagon.",
            )}
          </p>
        </details>
      )}
    </section>
  );
}
