import { useEffect, useState } from "react";
import { hasDang, loadDang } from "../content/dang/load.ts";
import type { Drill, ReasonStep, TopicDang, Worked } from "../content/dang/types.ts";
import { MathText } from "../ui/MathText.tsx";

const KIND_LABEL: Record<Drill["kind"], string> = {
  luyen: "Tự luyện",
  "thuc-te": "Thực tế",
  "tu-ra-de": "Tự ra đề",
  mo: "Mở",
  "phan-bien": "Phản biện",
  doc: "Đọc bảng hoặc đồ thị",
  "uoc-luong": "Ước lượng",
};

export function DangHoc({ topicId }: { topicId: string }) {
  // Same loading shape as KnowledgeRead: one topic's file, fetched when the Learn tab opens.
  const [loaded, setLoaded] = useState<{ id: string; data: TopicDang | null } | null>(null);

  useEffect(() => {
    if (!hasDang(topicId)) return;
    let live = true;
    loadDang(topicId).then(
      (data) => { if (live) setLoaded({ id: topicId, data }); },
      () => { if (live) setLoaded({ id: topicId, data: null }); },
    );
    return () => { live = false; };
  }, [topicId]);

  if (!hasDang(topicId)) return null;
  const pack = loaded?.id === topicId ? loaded.data : null;
  if (!pack) {
    return loaded?.id === topicId ? null : <p className="lecture-note">Đang mở phần dạng bài…</p>;
  }
  return (
    <section className="dang-hoc" aria-label="Dạng bài">
      <h2>Dạng bài</h2>
      <p className="lecture-note">Mỗi bước có một lý do. Nếu điều kiện chỉ là cần, hãy thử lại vào đề.</p>
      {pack.dang.map((dang) => (
        <article key={dang.name} className="tool-card">
          <h3><MathText text={dang.name} /></h3>
          <p><b>Nhận dạng.</b> <MathText text={dang.nhanDang} /></p>
          <p><b>Phương pháp.</b> <MathText text={dang.phuongPhap} /></p>
          <WorkedBlock item={dang.viDu} />
          <p><b>Lỗi hay gặp.</b> <MathText text={dang.loi} /></p>
          {dang.ungDung ? <p><b>Ứng dụng thực tế.</b> <MathText text={dang.ungDung} /></p> : null}
          {dang.kyNang ? <p><b>Kỹ năng rèn được.</b> <MathText text={dang.kyNang} /></p> : null}
          <DrillBlock item={dang.luyen} />
        </article>
      ))}
      <article className="tool-card">
        <h3>Câu sáng tạo và thực tế</h3>
        {pack.sangTao.map((item) => (
          <DrillBlock key={item.prompt} item={item} />
        ))}
      </article>
    </section>
  );
}

function WorkedBlock({ item }: { item: Worked }) {
  return (
    <div>
      <p><b>Ví dụ mẫu.</b> <MathText text={item.prompt} /></p>
      <Steps steps={item.steps} />
      <p><b>Kết luận.</b> <MathText text={item.ket} /></p>
    </div>
  );
}

function DrillBlock({ item }: { item: Drill }) {
  const [open, setOpen] = useState(false);
  const label = KIND_LABEL[item.kind];
  return (
    <div className="fitem">
      <p><b>{label}.</b> <MathText text={item.prompt} /></p>
      {item.sao ? <p className="lecture-note">Độ khó: {"★".repeat(item.sao)}{"☆".repeat(5 - item.sao)}</p> : null}
      <p><b>Nghĩ thế nào.</b> <MathText text={item.think} /></p>
      <button type="button" className="text-btn" aria-expanded={open} onClick={() => setOpen((value) => !value)}>
        {open ? "Ẩn lời giải" : "Xem lời giải"}
      </button>
      {open ? (
        <>
          <Steps steps={item.steps} />
          <p><b>Đáp số.</b> <MathText text={item.answer} /></p>
        </>
      ) : null}
    </div>
  );
}

function Steps({ steps }: { steps: ReasonStep[] }) {
  return (
    <ol className="steps">
      {steps.map((step) => (
        <li key={step.claim}>
          <MathText text={step.claim} />
          <span className="lecture-note"> Lý do: <MathText text={step.why} /></span>
        </li>
      ))}
    </ol>
  );
}
