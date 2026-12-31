import { useRef, useState } from "react";
import type { Lang } from "../../lib/math.ts";
import { freshSeed, mulberry32 } from "../../lib/prng.ts";
import { t } from "../../lib/text.ts";
import { MathText } from "../../ui/MathText.tsx";
import { ANSCOMBE, casts, montyMany, montyRound, pearson, summarize } from "../math.ts";
import { big, num, tex } from "./format.ts";
import { Range, Stat, Stats } from "./shared.tsx";

/* 13. From an unordered group to a cast with distinct roles. */
export function Casting({ lang }: { lang: Lang }) {
  const [n, setN] = useState(5);
  const [k, setK] = useState(3);
  const [ordered, setOrdered] = useState(false);
  const [rotations, setRotations] = useState(0);
  const counts = casts(n, k);
  const people = "ABCDEFGHIJKL".slice(0, n).split("");
  const rotate = rotations % k;
  const team = [...people.slice(rotate, k), ...people.slice(0, rotate)];
  return (
    <>
      <p>{t(lang,
        "Nhà hát tuyển k người từ n ứng viên, mỗi người nhận tối đa một vai. Đổi chỗ hai diễn viên có tạo ra một kết quả mới không?",
        "A theatre picks k of n candidates, with at most one role each. Does swapping two actors give a new outcome?")}</p>
      <Range label={t(lang, "Số ứng viên n", "Candidates n")} min={3} max={12} step={1} value={n} text={String(n)}
        onChange={value => { setN(value); setK(Math.min(k, value)); setRotations(0); }} />
      <Range label={t(lang, "Số người chọn k", "People chosen k")} min={1} max={Math.min(6,n)} step={1} value={k} text={String(k)}
        onChange={value => { setK(value); setRotations(0); }} />
      <div className="chips">
        <button type="button" aria-pressed={!ordered} onClick={() => setOrdered(false)}>{t(lang, "Chọn đội", "Choose a group")}</button>
        <button type="button" aria-pressed={ordered} onClick={() => setOrdered(true)}>{t(lang, "Phân vai", "Assign roles")}</button>
      </div>
      <div className="dd-cast" aria-live="polite">
        {team.map((actor, i) => <div key={actor}><strong>{actor}</strong><small>{ordered ? t(lang, "Vai ", "Role ") + (i + 1) : t(lang, "Cùng đội", "Team")}</small></div>)}
      </div>
      <div className="chips"><button type="button" disabled={k === 1} onClick={() => setRotations(r => r + 1)}>
        {t(lang, "Đổi vòng vị trí", "Rotate positions")}
      </button></div>
      <p className="dd-verdict" role="status">{k === 1
        ? t(lang, "Chọn một người thì chỉ có một cách xếp người ấy.", "One person can only be placed one way.")
        : ordered ? t(lang, "Đổi vị trí làm thay đổi người nhận từng vai. Ta tính cả hai cách.", "Moving actors changes the casting. Both assignments count.")
        : t(lang, "Dù đổi chỗ, vẫn là cùng một đội. Ta chỉ đếm một lần.", "Same people, same group. Count it once.")}</p>
      <p className="dd-formula"><MathText text={ordered
        ? "$A_{" + n + "}^{" + k + "}=" + Array.from({length:k}, (_,i) => n - i).join("\\cdot ") + "$"
        : "$C_{" + n + "}^{" + k + "}=\\dfrac{" + counts.roles + "}{" + k + "!}$"} /></p>
      <Stats>
        <Stat label={t(lang, "Số đội", "Groups")} tone={ordered ? undefined : "ok"}>{big(counts.groups, lang)}</Stat>
        <Stat label={t(lang, "Cách xếp mỗi đội", "Orders per group")}>{k}! = {big(counts.orders, lang)}</Stat>
        <Stat label={t(lang, "Cách phân vai", "Casts")} tone={ordered ? "ok" : undefined}>{big(counts.roles, lang)}</Stat>
      </Stats>
    </>
  );
}

/* ── 14. Monty Hall ────────────────────────────────────────────── */

type Round = { pick: number; car: number; opened: number; other: number };

export function MontyHall({ lang }: { lang: Lang }) {
  const rng = useRef<(() => number) | null>(null);
  const [round, setRound] = useState<Round | null>(null);
  const [final, setFinal] = useState<number | null>(null);
  const [tally, setTally] = useState({ stayWins: 0, stayGames: 0, swapWins: 0, swapGames: 0 });
  const [many, setMany] = useState<{ stay: number; swap: number } | null>(null);

  const random = (): number => (rng.current ??= mulberry32(freshSeed()))();

  const choose = (door: number) => {
    if (!round) {
      setRound({ pick: door, ...montyRound(random, door) });
      return;
    }
    if (final !== null || door === round.opened) return;
    setFinal(door);
    const stayed = door === round.pick;
    const won = door === round.car;
    setTally((old) => ({
      stayWins: old.stayWins + (stayed && won ? 1 : 0),
      stayGames: old.stayGames + (stayed ? 1 : 0),
      swapWins: old.swapWins + (!stayed && won ? 1 : 0),
      swapGames: old.swapGames + (stayed ? 0 : 1),
    }));
  };

  const again = () => {
    setRound(null);
    setFinal(null);
  };

  const status = !round
    ? t(lang, "Chọn một cửa. Sau một cửa là ô tô, hai cửa còn lại là dê.", "Pick a door. One hides a car, the other two hide goats.")
    : final === null
      ? t(lang,
          `Bạn chọn cửa ${round.pick + 1}. Chủ trò mở cửa ${round.opened + 1}: có dê. Giữ hay đổi?`,
          `You picked door ${round.pick + 1}. The host opens door ${round.opened + 1}: a goat. Stay or switch?`)
      : final === round.car
        ? t(lang, `Trúng xe ở cửa ${round.car + 1}!`, `You win the car behind door ${round.car + 1}!`)
        : t(lang, `Dê rồi. Xe ở cửa ${round.car + 1}.`, `A goat. The car was behind door ${round.car + 1}.`);

  const face = (door: number): { icon: string; label: string } => {
    const open = round !== null && (final !== null || door === round.opened);
    if (!open) return { icon: "🚪", label: round?.pick === door ? t(lang, "bạn chọn", "your pick") : "" };
    return door === round.car
      ? { icon: "🚗", label: t(lang, "xe", "car") }
      : { icon: "🐐", label: t(lang, "dê", "goat") };
  };
  const score = (wins: number, games: number) => games
    ? t(lang, `thắng ${wins}/${games}`, `won ${wins}/${games}`)
    : t(lang, "Chưa chơi", "Not played yet");
  const percent = (wins: number) => `${num(wins / 100, lang, 2)}%`; // 10,000 simulated rounds

  return (
    <>
      <p>{t(lang,
        "Xe nằm sau một trong ba cửa với xác suất như nhau. Chủ trò biết vị trí xe, luôn mở một cửa có dê bạn chưa chọn và luôn cho đổi. Thử vận may rồi mô phỏng 10 000 ván.",
        "The car is equally likely behind each door. The host knows where it is, always reveals an unchosen goat and always offers a switch. Play, then simulate 10,000 games.")}</p>
      <div className="dd-doors">
        {[0, 1, 2].map((door) => {
          const { icon, label } = face(door);
          return (
            <button
              key={door}
              type="button"
              className="dd-door"
              data-pick={round?.pick === door || undefined}
              data-final={final === door || undefined}
              disabled={round !== null && (final !== null || door === round.opened)}
              onClick={() => choose(door)}
            >
              <span aria-hidden="true">{icon}</span>
              <strong>{t(lang, `Cửa ${door + 1}`, `Door ${door + 1}`)}</strong>
              {label ? <small>{label}</small> : null}
            </button>
          );
        })}
      </div>
      <p className="dd-verdict" role="status">{status}</p>
      <div className="chips">
        {round && final === null ? (
          <>
            <button type="button" onClick={() => choose(round.pick)}>{t(lang, `Giữ cửa ${round.pick + 1}`, `Stay with ${round.pick + 1}`)}</button>
            <button type="button" onClick={() => choose(round.other)}>{t(lang, `Đổi sang cửa ${round.other + 1}`, `Switch to ${round.other + 1}`)}</button>
          </>
        ) : null}
        {final !== null ? <button type="button" onClick={again}>{t(lang, "Chơi ván mới", "Play again")}</button> : null}
        <button type="button" onClick={() => setMany(montyMany(random, 10000))}>{t(lang, "Mô phỏng 10 000 ván", "Simulate 10,000 games")}</button>
      </div>
      <Stats>
        <Stat label={t(lang, "Bạn chơi: giữ", "You: stayed")}>{score(tally.stayWins, tally.stayGames)}</Stat>
        <Stat label={t(lang, "Bạn chơi: đổi", "You: switched")}>{score(tally.swapWins, tally.swapGames)}</Stat>
        {many ? (
          <>
            <Stat label={t(lang, "Máy: luôn giữ", "Machine: always stay")}>{percent(many.stay)}</Stat>
            <Stat label={t(lang, "Máy: luôn đổi", "Machine: always switch")} tone="ok">{percent(many.swap)}</Stat>
          </>
        ) : null}
      </Stats>
      <p className="dd-note">{t(lang,
        "Lần chọn đầu có xác suất đúng 1/3. Nếu bạn chọn sai, chủ trò buộc phải mở cửa có con dê còn lại. Lúc ấy đổi cửa chắc chắn trúng xe. Vậy luôn đổi thắng đúng khi lần đầu sai, với xác suất 2/3. Tỉ lệ mô phỏng có thể chênh đôi chút. Nếu chủ trò mở ngẫu nhiên một trong hai cửa bạn chưa chọn và tình cờ gặp dê, xác suất trúng của mỗi cửa còn đóng lại là 1/2.",
        "Your first pick is right with probability 1/3. If it is wrong, the host must reveal the other goat. Then switching wins the car. Always switching therefore wins precisely when the first guess was wrong, with probability 2/3. Simulations vary. If the host instead opens a uniformly random unchosen door and happens to reveal a goat, each closed door has probability 1/2.")}</p>
    </>
  );
}

/* ── 15. Mean, median and a surprise ───────────────────────────── */

const STAFF = [8, 9, 10, 10, 11, 12, 13] as const;

export function Salaries({ lang }: { lang: Lang }) {
  const [boss, setBoss] = useState(100);
  const [quartet, setQuartet] = useState(false);
  const data = [...STAFF, boss];
  const stats = summarize(data);
  const top = Math.max(40, boss * 1.05);
  const at = (value: number) => 30 + (value / top) * 540;
  // Stack dots that would overlap, so every person stays visible even on a wide scale.
  const dots: { x: number; level: number; boss: boolean }[] = [];
  data.forEach((value, i) => {
    const x = at(value);
    let level = 0;
    while (dots.some((dot) => dot.level === level && Math.abs(dot.x - x) < 12)) level += 1;
    dots.push({ x, level, boss: i === data.length - 1 });
  });

  return (
    <>
      <p>{t(lang,
        "Bảy nhân viên lương 8, 9, 10, 10, 11, 12, 13 triệu và một sếp (số giả định). Kéo lương sếp lên và xem “trung bình” bị kéo đi đâu.",
        "Seven staff earn 8, 9, 10, 10, 11, 12, 13 (million) and there is one boss (made-up figures). Raise the boss's pay and watch the “average” drift.")}</p>
      <Range label={t(lang, "Lương sếp", "Boss's pay")} value={boss} min={10} max={300} step={5} text={t(lang, `${boss} triệu`, `${boss} million`)} onChange={setBoss} />
      <svg className="dd-svg" viewBox="0 0 600 150" role="img" aria-label={t(lang, `Trung bình ${num(stats.mean, lang, 3)}, trung vị ${num(stats.median, lang)}.`, `Mean ${num(stats.mean, lang, 3)}, median ${num(stats.median, lang)}.`)}>
        <line x1="20" x2="580" y1="128" y2="128" className="dd-axis" />
        <line className="dd-mean" x1={at(stats.mean)} x2={at(stats.mean)} y1="6" y2="128" />
        <line className="dd-median" x1={at(stats.median)} x2={at(stats.median)} y1="22" y2="128" />
        <text x={at(stats.mean) + 5} y="18">{t(lang, "trung bình", "mean")}</text>
        <text x={at(stats.median) + 5} y="40">{t(lang, "trung vị", "median")}</text>
        {dots.map((dot, i) => <circle key={i} className={dot.boss ? "dd-ball" : "dd-point"} cx={dot.x} cy={120 - dot.level * 12} r="6" />)}
        <text x="20" y="146">0</text>
        <text x="580" y="146" textAnchor="end">{Math.round(top)}</text>
      </svg>
      <Stats>
        <Stat label={t(lang, "Trung bình", "Mean")} tone="warn">{num(stats.mean, lang, 3)}</Stat>
        <Stat label={t(lang, "Trung vị", "Median")} tone="ok">{num(stats.median, lang)}</Stat>
        <Stat label={t(lang, "Mốt", "Mode")}>{stats.modes.map((m) => num(m, lang)).join(", ")}</Stat>
        <Stat label={t(lang, "Độ lệch chuẩn", "Standard deviation")}>{num(stats.sd, lang)}</Stat>
      </Stats>
      <p className="dd-note">{t(lang,
        "Một người kéo cả trung bình lẫn độ lệch chuẩn đi xa, còn trung vị và mốt gần như đứng yên. Đó là lý do tin “lương trung bình” cần kèm trung vị.",
        "One person drags the mean and the standard deviation far away while the median and mode barely move. That is why an “average salary” needs the median beside it.")}</p>
      <div className="chips">
        <button type="button" aria-pressed={quartet} aria-expanded={quartet} onClick={() => setQuartet(!quartet)}>
          {t(lang, "Bộ tứ Anscombe: số giống, hình khác", "Anscombe's quartet: same numbers, other shapes")}
        </button>
      </div>
      {quartet ? (
        <><div className="dd-quartet">
          {ANSCOMBE.map((set, i) => {
            const x = summarize(set.x);
            const y = summarize(set.y);
            return (
              <figure key={i}>
                <svg className="dd-svg" viewBox="0 0 160 110" role="img" aria-label={t(lang, `Tập ${i + 1}`, `Set ${i + 1}`)}>
                  <rect className="dd-frame" x="1" y="1" width="158" height="108" />
                  <line className="dd-limit" x1={8} y1={102 - ((3 + 0.5 * 3 - 2) / 12) * 94} x2={152} y2={102 - ((3 + 0.5 * 20 - 2) / 12) * 94} />
                  {set.x.map((value, k) => (
                    <circle key={k} className="dd-point" cx={8 + ((value - 3) / 17) * 144} cy={102 - ((set.y[k]! - 2) / 12) * 94} r="3" />
                  ))}
                </svg>
                <figcaption>
                  <MathText text={`$\\bar x=${tex(x.mean, lang)},\\ \\bar y\\approx${tex(y.mean, lang)},\\ r\\approx${tex(pearson(set.x, set.y), lang, 3)}$`} />
                </figcaption>
              </figure>
            );
          })}
        </div>
        <p className="dd-note">{t(lang, "Cùng một đường gần đúng y = 3 + 0,5x mà có cả đám mây điểm, đường cong và điểm lẻ chi phối. Hệ số Pearson chỉ đo liên hệ tuyến tính. ", "The same approximate line y = 3 + 0.5x hides a cloud, a curve and influential outliers. Pearson’s r only captures linear association. ")}
          <a href="https://stat.ethz.ch/R-manual/R-patched/RHOME/library/datasets/html/anscombe.html" target="_blank" rel="noreferrer">{t(lang, "Dữ liệu của F. J. Anscombe (1973)", "Data by F. J. Anscombe (1973)")}</a>
        </p></>
      ) : null}
    </>
  );
}
