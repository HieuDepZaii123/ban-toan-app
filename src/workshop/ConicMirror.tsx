import { along, type Aim, type Optics } from "./conicOptics.ts";
import type { Curve, XY } from "./locus.ts";

type Translate = (vi: string, en: string) => string;
const mint = "#67ead1", peach = "#ffae83", gold = "#ffe28a";
const pixel = ([x,y]: XY) => [306+34*x,238-34*y] as const;
const degrees = ([dx,dy]: XY) => Math.atan2(-dy,dx)*180/Math.PI;

export function MirrorPrompt({curve,left,tr}: {curve: Curve; left:boolean; tr: Translate}) {
  if (curve === "ellipse") return tr("Đèn đặt ở F₁. Kéo gương dọc theo elip. Làm thế nào để tia phản xạ luôn đi qua F₂?",
    "A lamp sits at F₁. Move the mirror along the ellipse. How can the reflected ray keep passing through F₂?");
  if (curve === "parabola") return tr("Chùm sáng song song với trục Ox chiếu từ phải sang trái. Nên đặt đầu thu ở đâu trên một máng parabol?",
    "Light travels parallel to the x-axis from right to left. Where should the receiver sit in a parabolic trough?");
  const [a,b] = left ? ["F₁","F₂"] : ["F₂","F₁"];
  return tr(`Chiếu từ ${a} vào gương trên nhánh gần nhất. Vì sao người nhìn tia phản xạ có thể tưởng ánh sáng đến từ ${b}?`,
    `Shine a light from ${a} onto the nearer branch. Why might an observer think the reflected light came from ${b}?`);
}

export function MirrorDrawing({ light, aim }: {light: Optics; aim: Aim | null}) {
  const {m,source,incoming,outgoing,virtual,base,normal,tilt} = light;
  const target = aim?.receiver ?? light.target, foot = aim?.foot ?? light.foot;
  const a = pixel(m), toSource = Math.hypot(m[0]-source[0],m[1]-source[1]);
  const rayEnd = aim ? 5 : virtual ? 24 : Math.abs(light.distance)+.6;
  const side = incoming[0]*normal[0]+incoming[1]*normal[1] < 0 ? 1 : -1;
  const radius = Math.min(36,toSource*12,rayEnd*11);
  const arcStart = pixel(along(m,normal,side*radius/34));
  function arc(d: XY, color: string) {
    const end = pixel(along(m,d,radius/34));
    const sweep = side*(normal[0]*d[1]-normal[1]*d[0]) < 0 ? 1 : 0;
    return <path d={`M${a}L${arcStart}A${radius} ${radius} 0 0 ${sweep} ${end}Z`}
      stroke={color} strokeWidth="1.5" fill={color} fillOpacity=".24"/>;
  }
  function arrow(d: XY, distance: number, color: string) {
    return <path transform={`translate(${pixel(along(m,d,distance))}) rotate(${degrees(d)})`}
      d="M10 0L-8 -8L-5 0L-8 8Z" fill={color} stroke="#102f38" strokeWidth="1.5"/>;
  }
  return <g strokeLinecap="round">
    {tilt !== 0 && <path d={`M${a}m-110 0h220`}
      transform={`rotate(${degrees(base)+90} ${a[0]} ${a[1]})`} stroke="#ffe28a" strokeDasharray="4 6" strokeWidth="2"/>}
    <g transform={`translate(${a}) rotate(${degrees(normal)})`}>
      <path d="M-130 0H130" stroke="#e4e8ff" strokeWidth="2" strokeDasharray="9 6"/>
      <path d="M0 -70V70" stroke="#102f38" strokeWidth="12"/>
      <path d="M0 -70V70" stroke={gold} strokeWidth="7"/>
      <path d={`M0 -20H${-20*side}V0`} stroke="#e4e8ff" strokeWidth="1.8" fill="none"/>
    </g>
    {arc([-incoming[0],-incoming[1]],mint)}
    {arc(outgoing,peach)}
    {virtual && !aim && <path d={`M${a}L${pixel(foot)}`} stroke={peach} strokeWidth="3" strokeDasharray="7 7"/>}
    <path d={`M${pixel(source)}L${a}`} stroke={mint} strokeWidth="5"/>
    <path d={`M${a}L${pixel(along(m,outgoing,rayEnd))}`} stroke={peach} strokeWidth="3.5"/>
    {arrow(incoming,-Math.min(3.3,toSource*.66),mint)}
    {arrow(outgoing,virtual ? 1.05 : Math.min(1.85,rayEnd*.42),peach)}
    {(aim ? !aim.hit : tilt !== 0) && <g stroke="#faf7ff">
      <path d={`M${pixel(foot)}L${pixel(target)}`} strokeDasharray="2 5" strokeWidth="3"/>
      <circle cx={pixel(foot)[0]} cy={pixel(foot)[1]} r="4" fill="#faf7ff"/>
    </g>}
    <g transform={`translate(${pixel(target)})`}>
      <circle r="12" stroke={aim?.hit ? mint : peach} strokeWidth="2.5" fill="none"/>
      {aim && <>
        <path d="M-20 0H20M0 -20V20" stroke={aim.hit ? mint : peach} strokeWidth="2"/>
        <text x="0" y="-25" textAnchor="middle" fill={aim.hit ? mint : peach}>B</text>
      </>}
    </g>
  </g>;
}

type Props = { light: Optics; tr: Translate; fmt: (x:number)=>string };
export function MirrorReadout({light,tr,fmt,aim}: Props & {aim: Aim | null}) {
  const {incidence,reflection,tilt,virtual,miss} = light;
  const angle = (x:number) => fmt(Math.round(x*10)/10)+"°";
  return <div className="locNumbers locLight">
    <span>{tr("Góc tới","Incidence")} {angle(incidence)}</span>
    <span>{tr("Góc phản xạ","Reflection")} {angle(reflection)}</span>
    {aim ? <div className="locVerdict" role="status">
      <b>{aim.hit ? tr("Trúng tâm B!","On target B!") : tr("Cách tâm B","Distance to B")+" "+fmt(aim.miss)+tr(" ô"," units")}</b>
      <div>{tr("Tia xoay","Ray turn")} {tilt*2}° / {aim.turn}°</div>
    </div> : <div className="locVerdict">
      <b>{tilt ? tr("Lệch hướng","Deflection")+" "+Math.abs(2*tilt)+"°"
        : virtual ? tr("Đường kéo dài qua tiêu điểm","Extension through focus") : tr("Tia đi qua tiêu điểm","Ray through focus")}</b>
      <div>{tr("Cách đích","Miss")} {fmt(miss)} {tr("ô","units")}</div>
    </div>}
  </div>;
}

export function MirrorNotes({curve,light,tr,fmt}: Props & {curve: Curve}) {
  const {m, target, virtual, tilt, miss} = light;
  const range = Math.hypot(m[0]-target[0],m[1]-target[1]);
  const parallel = curve === "parabola";
  const ideal = parallel ? tr("Tia tới song song trục Ox từ bên phải phản xạ qua F. Đó là cách máng parabol gom ánh sáng vào đầu thu.",
      "A ray arriving from the right parallel to the x-axis reflects through F. A parabolic trough uses this to concentrate light at its receiver.")
    : virtual ? tr("Tia phản xạ đi ra xa tiêu điểm bên kia. Chỉ đường kéo dài ngược chiều tia (nét đứt màu cam) đi qua tiêu điểm ấy.",
      "The reflected ray travels away from the other focus. Only its backward extension (orange dashes) passes through that focus.")
    : tr("Tia từ F₁ phản xạ qua F₂ ở mọi vị trí M. Thử đặt đèn và cảm biến tại hai tiêu điểm rồi kéo M.",
      "A ray from F₁ reflects through F₂ for every M. Imagine placing a lamp and a sensor at the two foci, then drag M.");
  return <>
    <div className="locConclusion">
      <div><strong>{tr("Khi gương trùng tiếp tuyến","With the mirror tangent")}</strong><p>{ideal}</p></div>
      <div><strong>{tr("Xoay gương","Mirror turn")} {tilt}° → {tr("tia lệch","ray turns")} {Math.abs(tilt*2)}°</strong>
        <p>{tr("Khoảng cách vuông góc từ tiêu điểm đích đến đường chứa tia phản xạ là",
          "The perpendicular distance from the target focus to the reflected line is")} {fmt(range)} × sin({Math.abs(2*tilt)}°) ≈ {fmt(miss)} {tr("ô","units")}.</p>
      </div>
    </div>
    <details className="locProof" key={curve}>
      <summary>{tr("Vì sao xoay gương 5° làm tia lệch 10°?", "Why does a 5° mirror turn move the ray by 10°?")}</summary>
      <p>{tr("Xét một lần phản xạ trên gương phẳng nhỏ tại M. Góc tới và góc phản xạ đều đo với pháp tuyến, tức đường vuông góc với gương tại M.",
        "Consider one reflection from a small flat mirror at M. Both angles are measured from the normal, the line perpendicular to the mirror at M.")}</p>
      <p>{tr("Gọi α là góc định hướng của tia tới, β là góc của gương so với Ox. Phép đối xứng qua gương biến α thành β + (β − α) = 2β − α. Giữ nguyên tia tới, tăng β thêm δ thì hướng tia phản xạ tăng 2δ.",
        "Let α be the incoming direction and β the mirror angle from the x-axis. Reflection maps α to β + (β − α) = 2β − α. With the incoming ray fixed, increasing β by δ turns the reflected ray by 2δ.")}</p>
      <p>{tr("Gọi D là khoảng cách từ M đến tiêu điểm đích. Khi gương tiếp xúc với đường cong, đường chứa tia phản xạ đi qua đích. Hạ vuông góc từ đích xuống đường mới, ta có cạnh đối dài D × |sin(2δ)|. Nếu δ = 0 thì khoảng cách bằng 0.",
        "Let D be the distance from M to the target focus. With the tangent mirror the reflected line contains the target. Drop a perpendicular from the target to the new line. Its length is D × |sin(2δ)|, zero when δ = 0.")}</p>
    </details>
    <details className="locProof" key={curve+"proof"}>
      <summary>{tr("Vì sao tiếp tuyến đưa tia về đúng hướng?", "Why does the tangent give the right direction?")}</summary>
      <p>{tr("Gọi i là vectơ đơn vị theo chiều tia tới, r là vectơ đơn vị theo hướng phản xạ cần chứng minh. Đạo hàm của khoảng cách MA theo hướng M chuyển động là tích vô hướng của vectơ đơn vị từ A tới M với vận tốc của M.",
        "Let i be the incoming unit vector and r the proposed reflected unit vector. The rate of change of MA is the dot product of the unit vector from A to M with the velocity of M.")}</p>
      <p>{parallel ? tr("i = (−1, 0), r hướng từ M đến F. Trên parabol, MF − (x + c) = 0. Lấy đạo hàm dọc đường cong với vận tốc v cho (−r + i) · v = 0.",
        "Here i = (−1, 0) and r points from M to F. On the parabola MF − (x + c) = 0. Differentiating along the curve with velocity v gives (−r + i) · v = 0.")
        : virtual ? tr("Gọi A là tiêu điểm gần, B là tiêu điểm xa. i hướng từ A tới M, r từ B tới M. Vì MA − MB = −6, lấy đạo hàm với vận tốc v dọc nhánh cho (i − r) · v = 0.",
          "Let A and B be the near and far foci. The directions i and r run from A and B to M respectively. Since MA − MB = −6, differentiation along the branch with velocity v gives (i − r) · v = 0.")
        : tr("i hướng từ F₁ tới M, r từ M tới F₂. Vì MF₁ + MF₂ = 10, lấy đạo hàm dọc elip với vận tốc v cho (i − r) · v = 0.",
          "Here i points from F₁ to M and r from M to F₂. Since MF₁ + MF₂ = 10, differentiating along the ellipse with velocity v gives (i − r) · v = 0.")}</p>
      <p>{parallel ? tr("Nếu i = r thì M nằm trên trục Ox, ở bên phải F. Nhưng parabol chỉ cắt Ox tại O.",
        "If i = r, M must be on the x-axis to the right of F. The parabola meets that axis only at O.")
        : virtual ? tr("Nếu i = r thì M nằm ngoài đoạn AB trên đường thẳng AB, nên |MA − MB| = 2c > 6, vô lý.",
          "If i = r, M lies on the focal line outside segment AB, giving |MA − MB| = 2c > 6, a contradiction.")
        : tr("Nếu i = r thì M nằm giữa hai tiêu điểm, nên MF₁ + MF₂ = 2c < 10, vô lý.",
          "If i = r, M lies between the foci, giving MF₁ + MF₂ = 2c < 10, a contradiction.")}</p>
      <p>{tr("Vậy i và r có cùng thành phần tiếp tuyến. Hai vectơ đơn vị khác nhau nên thành phần pháp tuyến đối nhau. Đây chính là phép phản xạ qua tiếp tuyến.",
        "Thus i and r have the same tangential component. As distinct unit vectors they have opposite normal components. This is reflection across the tangent.")}</p>
    </details>
  </>;
}
