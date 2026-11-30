import { useMemo, useState } from "react";

export function ThongKeLab() {
  const [values, setValues] = useState("2, 4, 4, 6, 8");
  const result = useMemo(() => {
    const xs = values.split(/[,\s]+/).map((part) => Number(part)).filter(Number.isFinite);
    if (xs.length === 0) return null;
    const mean = xs.reduce((sum, value) => sum + value, 0) / xs.length;
    const variance = xs.reduce((sum, value) => sum + (value - mean) ** 2, 0) / xs.length;
    return { mean, variance, deviation: Math.sqrt(variance) };
  }, [values]);

  return (
    <section className="lab-card" aria-label="Thống kê mô tả">
      <h2>Thống kê mô tả</h2>
      <label>
        Dữ liệu, cách nhau bằng dấu phẩy
        <input value={values} onChange={(event) => setValues(event.target.value)} />
      </label>
      {result ? (
        <p>
          Trung bình <strong>{result.mean.toFixed(2)}</strong> ·
          phương sai <strong>{result.variance.toFixed(2)}</strong> ·
          độ lệch chuẩn <strong>{result.deviation.toFixed(2)}</strong>
        </p>
      ) : (
        <p>Nhập ít nhất một số để tính thống kê.</p>
      )}
    </section>
  );
}
