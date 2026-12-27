import { useEffect, useRef, useState, type PointerEvent } from "react";
import { locus, probe, position, settings, type Curve, type XY } from "./locus.ts";
import { aimAtReceiver, optics, requiredTurn } from "./conicOptics.ts";
import { MirrorDrawing, MirrorNotes, MirrorReadout, MirrorPrompt } from "./ConicMirror.tsx";
import "./locus.css";

type Draft = { c: number; progress: number; left: boolean; guide: boolean; point: XY | null; tilt: number };
const initial = (curve: Curve): Draft => ({
  c: settings[curve].initial, progress: curve === "ellipse" ? .36 : .84,
  left: false, guide: true, point: null, tilt: 0,
});
const pixel = ([x, y]: XY) => [306 + 34 * x, 238 - 34 * y] as const;
const clamp = (x: number, bound: number) => Math.min(bound, Math.max(-bound, Math.round(x * 10)));
const gold = "#ffe28a", mint = "#67ead1", peach = "#ffae83";
const ticks = Array.from({ length: 17 }, (_, i) => i - 8);

export function LocusBoard({ lang, startMirror = false }: { lang: "vi" | "en"; startMirror?: boolean }) {
  const tr = (vi: string, en: string) => lang === "vi" ? vi : en;
  const fmt = (n: number) => Number(n.toFixed(3)).toLocaleString(lang === "vi" ? "vi-VN" : "en-US");
  const names = { ellipse: tr("Elip", "Ellipse"), hyperbola: tr("Hypebol", "Hyperbola"), parabola: tr("Parabol", "Parabola") };
  const [curve, choose] = useState<Curve>("ellipse");
  const [drafts, save] = useState(() => ({
    ellipse: initial("ellipse"), hyperbola: initial("hyperbola"), parabola: initial("parabola"),
  }));
  const [experiment, setExperiment] = useState<"trace"|"mirror"|"aim">(startMirror ? "mirror" : "trace");
  const [answers, answer] = useState({ellipse:0, hyperbola:0, parabola:0});
  const mirror = experiment !== "trace", aiming = experiment === "aim";
  const { c, progress, left, guide } = aiming ? initial(curve) : drafts[curve];
  const tilt = aiming ? answers[curve] : drafts[curve].tilt;
  const point = mirror ? null : drafts[curve].point;
  const light = mirror ? optics(curve,c,progress,left,tilt) : null;
  const aim = light && aiming ? aimAtReceiver(curve,light) : null;
  const remaining = (Object.keys(names) as Curve[]).filter(k => answers[k]*2 !== requiredTurn[k]);
  const nextTarget = remaining[0];
  function adjust(angle: number) {
    if (aiming) answer(old=>({...old,[curve]:angle}));
    else change({tilt:angle});
  }
  const [running, play] = useState(false);
  const [speed, rate] = useState(1);
  const dragging = useRef<number | null>(null);
  const playing = running && progress < 1 && !point;
  function change(delta: Partial<Draft>) {
    play(false);
    save(old => ({ ...old, [curve]: { ...old[curve], ...delta } }));
  }
  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => save(old => {
      const d = old[curve];
      return { ...old, [curve]: { ...d, progress: Math.min(1, d.progress + .005 * speed) } };
    }), 40);
    return () => window.clearInterval(timer);
  }, [playing, curve, speed]);

  const ellipse = curve === "ellipse", parabola = curve === "parabola";
  const check = point && probe(curve, c, point);
  const { m, f, g, u, v, b2 } = check ?? locus(curve, c, progress, left);
  const [x, y] = pixel(m);
  const formula = parabola ? "y² = " + 4 * c + "x"
    : (ellipse ? "x²/25 + " : "x²/9 − ") + "y²/" + b2 + " = 1";
  const rule = ellipse ? "MF₁ + MF₂ = 10" : parabola ? "MF = MH" : "|MF₁ − MF₂| = 6";
  const value = ellipse ? u + v : parabola ? u - v : Math.abs(u - v);
  const roundedMatch = check && !check.onCurve && Number(value.toFixed(3)) === (ellipse ? 10 : parabola ? 0 : 6);
  const sample: XY = parabola ? [10*c, 20*c] : ellipse ? (c === 3 ? [40, 24] : [50, 0]) : [left ? -30 : 30, 0];
  const caption = parabola
    ? tr("F là tiêu điểm. H là hình chiếu vuông góc của M lên đường chuẩn d.", "F is the focus. H is the perpendicular foot from M to the directrix d.")
    : tr("Hai tiêu điểm", "Foci") + " F₁(−" + c + ", 0), F₂(" + c + ", 0).";
  const question = ellipse
    ? tr("Căng một sợi dây dài 10 ô giữa hai đinh. Đầu bút M vạch ra đường gì khi dây luôn căng?",
      "Stretch a 10-unit string between two pins. What does pencil M draw as it keeps the string taut?")
    : parabola
    ? tr("Một trạm cứu hộ ở F, bờ biển là đường thẳng d. Từ đâu đi thẳng đến trạm cũng xa như đến bờ?",
      "A rescue station is at F and the shoreline is a straight line d. Where are the two equally far away?")
    : tr("Hai trạm phát tín hiệu cùng lúc, cùng tốc độ. Máy thu M ở đâu nếu hai quãng đường chênh nhau 6 ô?",
      "Two beacons send signals at the same time and speed. Where can receiver M be if the paths differ by 6 units?");

  function move(e: PointerEvent<SVGSVGElement>) {
    const matrix = e.currentTarget.getScreenCTM();
    if (!matrix) return;
    const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(matrix.inverse());
    const at: XY = [(p.x - 306) / 34, (238 - p.y) / 34];
    if (point) change({ point: [clamp(at[0], 80), clamp(at[1], 60)] });
    else change({ progress: position(curve, c, at) });
  }
  function path(end: number, side: boolean) {
    const steps = Math.max(1, Math.ceil(end * 160));
    return Array.from({ length: steps + 1 }, (_, i) =>
      (i ? "L" : "M") + pixel(locus(curve, c, end * (i / steps), side).m).join(",")).join(" ");
  }
  function marker(p: XY, name: string, color: string) {
    const [a, b] = pixel(p);
    return <g transform={`translate(${a} ${b})`} fill={color}>
      <circle r="6" stroke="#102f38" strokeWidth="2" />
      <text x={name === "H" ? -18 : 0} y={name === "H" ? (b < 55 ? 30 : -12) : 35} textAnchor="middle">{name}</text>
    </g>;
  }
  const delta = parabola ? "MF − MH" : ellipse ? "MF₁ + MF₂" : "|MF₁ − MF₂|";
  return <section className="locBoard" aria-label={tr("Quỹ tích", "Loci")}>
    <div className="locHead">
      <h2>{tr("Theo dấu điểm M", "Trace point M")}</h2>
      <div className="locRow" role="group" aria-label={tr("Chọn đường", "Choose curve")}>
        {(Object.keys(names) as Curve[]).map(k =>
          <button key={k} type="button" aria-pressed={curve === k} onClick={() => { play(false); choose(k); }}>{names[k]}</button>)}
      </div>
    </div>
    <div className="locRow locModes" role="group" aria-label={tr("Thí nghiệm", "Experiment")}>
      <button type="button" aria-pressed={!mirror} onClick={() => {play(false); setExperiment("trace");}}>{tr("Vẽ và thử điểm","Trace and test")}</button>
      <button type="button" aria-pressed={experiment==="mirror"} onClick={() => {play(false); setExperiment("mirror");}}>{tr("Gương và tia sáng","Mirrors and rays")}</button>
      <button type="button" aria-pressed={aiming} onClick={() => {play(false); setExperiment("aim");}}>{tr("Ngắm đích","Aim at B")}</button>
    </div>
    <p className="locQuestion">{aim ? tr(`Cảm biến B cách M 4 ô. Từ vị trí gương tiếp tuyến, cần xoay tia phản xạ ${aim.turn}° để tới B. Bạn sẽ xoay gương bao nhiêu độ?`,
      `Sensor B is 4 units from M. Starting with the tangent mirror, turn the reflected ray by ${aim.turn}° to hit B. How far should you turn the mirror?`)
      : mirror ? <MirrorPrompt curve={curve} left={left} tr={tr}/> : question}</p>
    <div className="locSplit">
      <div className="locPlot">
        <div className="locNumbers"><strong>{formula}</strong><span>M {point ? "=" : "≈"} ({fmt(m[0])} ; {fmt(m[1])})</span></div>
        <svg className={aiming ? "locFixed" : undefined} viewBox="0 0 612 476" role="img" aria-label={names[curve] + " · " + formula + " · " + (mirror ? tr("Gương","Mirror")+" "+tilt+"°" : rule)}
          onPointerDown={e => {
            if (aiming || e.button !== 0 || dragging.current !== null) return;
            dragging.current = e.pointerId;
            e.currentTarget.setPointerCapture(e.pointerId);
            move(e);
          }}
          onPointerMove={e => { if (!aiming && dragging.current === e.pointerId) move(e); }}
          onLostPointerCapture={() => { dragging.current = null; }}>
          {ticks.map(i => <g key={i} stroke={i ? "#214752" : "#82a8ad"}>
            <path d={`M${306 + i*34} 0v476 M0 ${238 - i*34}h612`} />
            {i !== 0 && i % 2 === 0 && <g fill="#b7ced0" textAnchor="middle" fontSize="16">
              {Math.abs(i) !== c && <text x={306+i*34} y="260">{i}</text>}
              {Math.abs(i) < 7 && <text x="289" y={244-i*34}>{i}</text>}
            </g>}
          </g>)}
          <g fill="#e1f2f1">
            <path d="M610 238l-10 -5v10Z M306 2l-5 10h10Z"/>
            <text x="588" y="221">x</text><text x="318" y="25">y</text><text x="286" y="261">O</text>
          </g>
          {parabola && !mirror && <g fill={peach}>
            <path d={`M${pixel(g)[0]} 0v476`} stroke={peach} strokeDasharray="8 5" strokeWidth="2"/>
            <text x={pixel(g)[0]-22} y="25">d</text>
            {Math.abs(m[0]+c) > .45 && <path d={`M${pixel(g)} v12 h${m[0] < -c ? -12 : 12} v-12`} stroke={peach} fill="none" strokeWidth="2" />}
          </g>}
          {(guide || mirror) && <g stroke="#afc6cb" fill="none" strokeDasharray={mirror ? undefined : "5 7"} strokeWidth="2.5">
            {ellipse ? <ellipse cx="306" cy="238" rx="170" ry={34*Math.sqrt(b2)} /> :
              parabola ? <path d={`M${pixel([49/(4*c),-7])} Q${pixel([-49/(4*c),0])} ${pixel([49/(4*c),7])}`} /> :
              [-1,1].map(sign => <polyline key={sign} points={Array.from({length:141},(_,i)=>{
                const h = (i-70)/10;
                return pixel([sign*3*Math.sqrt(1+h*h/b2),h]).join(",");
              }).join(" ")} />)}
          </g>}
          {light ? <MirrorDrawing light={light} aim={aim} /> : <>
            {!point && <path d={path(progress,left)} stroke={gold} fill="none" strokeWidth="4" />}
            <path d={`M${pixel(f)} L${x} ${y}`} stroke={mint} strokeWidth="4"/>
            <path d={`M${pixel(g)} L${x} ${y}`} stroke={peach} strokeDasharray="11 6" strokeWidth="4"/>
          </>}
          {marker(f, parabola ? "F" : "F₁", light && (parabola || (light.virtual && !left)) ? peach : mint)}
          {!(mirror && parabola) && marker(g, parabola ? "H" : "F₂", light?.virtual && !left ? mint : peach)}
          <g transform={`translate(${x} ${y})`} fill={gold}>
            <circle r="17" fillOpacity=".18" stroke={gold}/><circle r="7"/>
            <text x={mirror ? (x > 306 ? -42 : 21) : x > 555 ? -36 : 14} y={y < 48 ? 28 : mirror ? -24 : -14}>M</text>
          </g>
        </svg>
        {light ? <MirrorReadout light={light} aim={aim} tr={tr} fmt={fmt}/> : <div className="locNumbers">
          <span>{parabola ? "MF" : "MF₁"} ≈ {fmt(u)}</span>
          <span>{parabola ? "MH" : "MF₂"} ≈ {fmt(v)}</span>
          {check && <div className="locVerdict" role="status">
            <b>{check.onCurve ? tr("M thuộc đường.","M lies on the curve.") : tr("M không thuộc đường.","M is off the curve.")}</b>
            {" "}{check.lhs} {check.onCurve ? "=" : "≠"} {check.rhs}
          </div>}
        </div>}
      </div>
      <div className="locControls">
        {light ? <>
          {aim && <strong className="locScore">{tr("Đã trúng tâm","Targets hit")} · {3-remaining.length}/3</strong>}
          <label>{tr("Gương so với tiếp tuyến", "Mirror relative to tangent")} · {tilt}°
            <input type="range" min="-15" max="15" step="1" value={tilt} aria-valuetext={tilt+"°"}
              onChange={e=>adjust(e.currentTarget.valueAsNumber)}/>
          </label>
          {aim ? <>
            <div className="locRow">
              <button type="button" disabled={tilt<=-15} onClick={()=>adjust(tilt-1)}>−1°</button>
              <button type="button" onClick={()=>adjust(0)}>{tr("Làm lại","Retry")}</button>
              <button type="button" disabled={tilt>=15} onClick={()=>adjust(tilt+1)}>+1°</button>
            </div>
            <p>{tr("Giữ cố định M. Góc dương quay ngược chiều kim đồng hồ. Hãy nhắm vào tâm dấu cộng.",
              "M stays fixed. Positive angles turn counterclockwise. Aim at the centre of the crosshair.")}</p>
            {aim.hit ? <>
              <strong>{tilt}° × 2 = {aim.turn}°</strong>
              {nextTarget ? <button type="button" className="locPlay" onClick={()=>choose(nextTarget)}>
                {tr("Thử tiếp","Try next")} · {names[nextTarget]}
              </button> : <button type="button" className="locPlay" onClick={()=>{answer({ellipse:0,hyperbola:0,parabola:0});choose("ellipse");}}>
                {tr("Chơi lại cả ba bài","Retry all three")}
              </button>}
            </> : <details key={curve} className="locProof"><summary>{tr("Gợi ý","Hint")}</summary>
              {tr("Xoay gương 1° làm tia phản xạ xoay 2° cùng chiều. Hãy chia góc cần xoay của tia cho 2, giữ nguyên dấu.",
                "Each 1° mirror turn rotates the ray 2° in the same direction. Halve the requested turn and keep its sign.")}
            </details>}
          </> : <>
          <div className="locRow">
            {[-5,0,5].map(a=><button type="button" key={a} aria-pressed={a===tilt} onClick={()=>adjust(a)}>
              {a===0 ? tr("Căn tiếp tuyến","Align mirror") : (a<0 ? "−5°" : "+5°")}
            </button>)}
          </div>
          <p className="locHint">{tr("Kéo M trên đường cong. Thanh vàng là gương, nét đứt trắng là pháp tuyến. Thử xoay gương 5° rồi căn lại.",
            "Drag M along the curve. Gold marks the mirror, white dashes the normal. Try a 5° turn, then realign.")}</p>
          </>}
        </> : <>
        <div className="locRow">
          <button type="button" aria-pressed={!point} onClick={() => change({point:null})}>{tr("Đi theo đường", "Follow curve")}</button>
          <button type="button" aria-pressed={!!point} onClick={() => change({ point: point ?? [clamp(m[0],80),clamp(m[1],60)] })}>{tr("Thử điểm", "Test point")}</button>
        </div>
        <p>{point ? tr("Chạm lên bảng hoặc chỉnh x, y theo bước 0,1.", "Tap the grid or adjust x and y in steps of 0.1.")
          : tr("Kéo M hoặc dùng thanh trượt để vẽ nét vàng.", "Drag M or use the slider to trace the gold path.")}</p>
        </>}
        {!aim && <>
        {point ? <>
          {(["x","y"] as const).map((axis,i) => <label key={axis}>{axis} = {fmt(m[i]!)}
            <input type="range" aria-label={axis} min={i ? -6 : -8} max={i ? 6 : 8} step=".1" value={m[i]}
              onChange={e => {
                const next: XY = [...point];
                next[i] = Math.round(e.currentTarget.valueAsNumber*10);
                change({point:next});
              }}/>
          </label>)}
          <div className="locRow">
            <button type="button" onClick={() => change({point:sample})}>{tr("Ví dụ đúng", "On the curve")}</button>
            <button type="button" onClick={() => change({point:[sample[0]+1,sample[1]]})}>{tr("Lệch mẫu 0,1", "Shift example by 0.1")}</button>
            {ellipse && c === 3 && <button type="button" onClick={() => change({point:[19,37]})}>{tr("Bẫy làm tròn", "Rounding trap")}</button>}
          </div>
        </> : <>
          <label>{tr("Hành trình", "Progress")} · {Math.round(progress*100)}%
            <input type="range" min="0" max="1000" value={Math.round(progress*1000)}
              onChange={e=>change({progress:e.currentTarget.valueAsNumber/1000})}/>
          </label>
          <div className="locRow">
            <button type="button" className="locPlay" onClick={() => {
              if (progress >= 1) change({progress:0});
              play(!playing);
            }}>{playing ? tr("Tạm dừng","Pause") : progress >= 1 ? tr("Chạy lại","Replay") : tr("Tự chạy","Play")}</button>
            <button type="button" onClick={() => change({progress:0})}>{tr("Về đầu","Rewind")}</button>
            {curve === "hyperbola" && <button type="button" onClick={() => change({left:!left})}>{left ? tr("Sang nhánh phải","Right branch") : tr("Sang nhánh trái","Left branch")}</button>}
          </div>
          {!mirror && <div className="locRow">{tr("Tốc độ","Speed")}
            {[.5,1,2].map(k=><button type="button" key={k} aria-pressed={k===speed} onClick={()=>rate(k)}>{k}×</button>)}
          </div>}
        </>}
        <label>{parabola ? "OF" : "OF₁"} = {c}
          <input type="range" min={settings[curve].min} max={settings[curve].max} value={c}
            onChange={e=>change({c:e.currentTarget.valueAsNumber})}/>
        </label>
        <div className="locRow">
          {!mirror && <label><input type="checkbox" checked={guide} onChange={()=>change({guide:!guide})}/> {tr("Đường mẫu","Guide")}</label>}
          <button type="button" onClick={()=>change(mirror ? {progress:initial(curve).progress,c:settings[curve].initial,left:false,tilt:0} : {...initial(curve),tilt})}>{tr("Đặt lại","Reset")}</button>
        </div>
        </>}
      </div>
    </div>
    {aim ? null : light ? <MirrorNotes curve={curve} light={light} tr={tr} fmt={fmt}/> : <>
    <div className="locConclusion">
      <div><strong>{rule}</strong><p>{caption}</p></div>
      <div><strong>{delta} ≈ {fmt(value)}</strong>
        {roundedMatch ? <p>{tr("Số đo trông vừa khớp vì đã làm tròn. Tính đến 6 chữ số thập phân, ta được",
          "Rounding hides the difference. To six decimal places the result is")} {value.toFixed(6).replace(".",lang === "vi" ? "," : ".")}.</p> :
          <p>{tr("Số đo làm tròn đến 3 chữ số thập phân.","Measurements rounded to 3 decimal places.")}
            {!point && !ellipse && " " + tr("Nét vàng giới hạn ở","The trace covers") + " |y| ≤ " + fmt(parabola ? 5.5 : 4.5) + "."}</p>}
      </div>
    </div>
    {check && <p className="locExplain">{tr("Kiểm tra chính xác với X = 10x, Y = 10y. Thay vào phương trình rồi khử mẫu, ta so sánh hai vế của",
      "For an exact check set X = 10x and Y = 10y. Substitute and clear denominators, then compare the two sides of")}{" "}
      <b>{parabola ? "Y² = " + 40*c + "X" : b2+"X²"+(ellipse ? " + 25Y²" : " − 9Y²")+" = "+check.rhs}</b>.
      {" "}{tr("Số đo đã làm tròn chỉ để tham khảo.","Rounded measurements are for reference.")}</p>}
    </>}
    <details className="locProof" key={curve}>
      <summary>{tr("Vì sao phương trình mô tả đúng quỹ tích?", "Why does the equation describe exactly this locus?")}</summary>
      {parabola ? <>
        <p>F(c, 0), d: x = −c, H(−c, y), c = {c} &gt; 0.</p>
        <p>MF = MH ⇔ √((x − c)² + y²) = |x + c| ⇔ (x − c)² + y² = (x + c)² ⇔ y² = 4cx.</p>
        <p>{tr("Hai khoảng cách đều không âm nên bình phương là phép biến đổi tương đương. Mọi điểm thỏa phương trình đều cách đều F và d.",
          "Both distances are nonnegative, so squaring is reversible. Every solution is equally far from F and d.")}</p>
      </> : <>
        <p>{tr("Đặt","Let")} u = MF₁, v = MF₂, c = {c}, a = {ellipse ? 5 : 3}. {tr("Bất đẳng thức tam giác cho","The triangle inequality gives")} |u − v| ≤ 2c ≤ u + v.</p>
        <p>u² − v² = 4cx, &nbsp; u² + v² = 2(x² + y² + c²).</p>
        <p>{tr("Khai triển tích sau bằng hai đẳng thức trên.","Expand this product using the two identities above.")}</p>
        <p>[(u + v)² − 4a²][(u − v)² − 4a²] = −16[(a² − c²)(x² − a²) + a²y²].</p>
        <p>{ellipse ? tr("Vì c < a, thừa số thứ hai âm. Tích bằng 0 khi và chỉ khi u + v = 2a.",
          "Since c < a, the second factor is negative. The product vanishes exactly when u + v = 2a.")
          : tr("Vì c > a, thừa số thứ nhất dương. Tích bằng 0 khi và chỉ khi |u − v| = 2a.",
            "Since c > a, the first factor is positive. The product vanishes exactly when |u − v| = 2a.")}</p>
        <p>{tr("Cho biểu thức trong ngoặc vuông bên phải bằng 0 rồi chia cho a²(a² − c²) ≠ 0, ta được",
          "Set the bracket on the right to zero and divide by a²(a² − c²) ≠ 0 to obtain")} {formula}.</p>
      </>}
    </details>
  </section>;
}
