import { useEffect, useState } from "react";
import type { Drill } from "../content/dang/types.ts";
import { hasNangCao, loadNangCao } from "../content/nangCao/load.ts";
import type { HuongGiai, TopicNangCao } from "../content/nangCao/types.ts";
import { MathText } from "../ui/MathText.tsx";

/** Bài nâng cao của một chủ đề: mỗi hướng giải tổng quát đi kèm các bài giải đúng theo các bước của nó. */
export function NangCaoHoc({ topicId }: { topicId: string }) {
  const [loaded, setLoaded] = useState<{ id: string; data: TopicNangCao | null } | null>(null);

  useEffect(() => {
    if (!hasNangCao(topicId)) return;
    let live = true;
    loadNangCao(topicId).then(
      (data) => { if (live) setLoaded({ id: topicId, data }); },
      () => { if (live) setLoaded({ id: topicId, data: null }); },
    );
    return () => { live = false; };
  }, [topicId]);

  if (!hasNangCao(topicId)) return null;
  const pack = loaded?.id === topicId ? loaded.data : null;
  if (!pack) return loaded?.id === topicId ? null : <p className="lecture-note">Đang mở phần bài nâng cao…</p>;
  return <NangCaoView pack={pack} />;
}

export function NangCaoView({ pack }: { pack: TopicNangCao }) {
  return (
    <section className="dang-hoc nang-cao" aria-label="Bài nâng cao">
      <h2>Bài nâng cao và hướng giải tổng quát</h2>
      <p className="lecture-note">Đọc hướng giải trước, tự làm bài theo từng bước, rồi mới mở lời giải để so.</p>
      {pack.huong.map((huong) => <HuongBlock key={huong.name} huong={huong} />)}
    </section>
  );
}

function HuongBlock({ huong }: { huong: HuongGiai }) {
  return (
    <article className="tool-card">
      <h3><MathText text={huong.name} /></h3>
      <p><b>Dấu hiệu.</b> <MathText text={huong.dauHieu} /></p>
      <div>
        <p><b>Hướng giải tổng quát.</b></p>
        <ol className="method-steps">
          {huong.buoc.map((step) => <li key={step}><MathText text={step} /></li>)}
        </ol>
      </div>
      <p><b>Bẫy hay gặp.</b> <MathText text={huong.bay} /></p>
      <p><b>Ứng dụng thực tế.</b> <MathText text={huong.ungDung} /></p>
      <p><b>Kỹ năng rèn được.</b> <MathText text={huong.kyNang} /></p>
      {huong.bai.map((item, index) => <BaiBlock key={item.prompt} item={item} index={index + 1} />)}
    </article>
  );
}

function BaiBlock({ item, index }: { item: Drill; index: number }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="fitem">
      <p><b>Bài {index}.</b> <MathText text={item.prompt} /></p>
      {item.sao ? <p className="lecture-note">Độ khó: {"★".repeat(item.sao)}{"☆".repeat(5 - item.sao)}</p> : null}
      <p><b>Áp dụng hướng giải.</b> <MathText text={item.think} /></p>
      <button type="button" className="text-btn" aria-expanded={open} onClick={() => setOpen((value) => !value)}>
        {open ? "Ẩn lời giải" : "Xem lời giải"}
      </button>
      {open ? (
        <>
          <ol className="method-steps">
            {item.steps.map((step) => (
              <li key={step.claim}>
                <MathText text={step.claim} />
                <span className="lecture-note"> Lý do: <MathText text={step.why} /></span>
              </li>
            ))}
          </ol>
          <p><b>Đáp số.</b> <MathText text={item.answer} /></p>
        </>
      ) : null}
    </div>
  );
}
