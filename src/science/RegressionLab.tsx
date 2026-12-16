import { useState } from "react";
import { useLang } from "../ui/useLang.ts";
import { fitReturns } from "./fitReturns.ts";

export function RegressionLab() {
  const vi = useLang() === "vi";
  const t = (a: string, b: string) => (vi ? a : b);
  const [multi, setMulti] = useState(false);
  const [last, setLast] = useState(4.5);
  const { rows, a, b, c, r2 } = fitReturns(last, multi);
  const fmt = (v: number) =>
    v.toLocaleString(vi ? "vi-VN" : "en-US", { maximumFractionDigits: 3 });
  const term = (v: number) => (v < 0 ? " − " : " + ") + fmt(Math.abs(v));
  const x = (v: number) => 48 + (v + 2) * 58;
  const y = (v: number) => 147 - v * 16;
  const title = t("Hồi quy lợi suất danh mục", "Portfolio return regression");
  const sixth = rows[5]!;
  return (
    <section className="finance-lab" aria-label={title}>
      <h2>{title}</h2>
      <p>
        {t(
          "Danh mục tăng nhờ thị trường hay còn yếu tố nào khác? So sánh hai mô hình trên 6 tháng giả lập. X và Y lần lượt là lợi suất thị trường và danh mục sau khi trừ lãi suất phi rủi ro cùng tháng. Đơn vị là % mỗi tháng.",
          "What explains portfolio returns beyond the market? Compare two models on six simulated months. X and Y are market and portfolio returns less the same monthly risk-free rate. Units are % per month.",
        )}
      </p>
      <div className="read-switch">
        {[false, true].map((m) => (
          <button
            type="button"
            key={String(m)}
            aria-pressed={multi === m}
            onClick={() => setMulti(m)}
          >
            {m
              ? t("Hồi quy bội", "Multiple regression")
              : t("Hồi quy đơn", "Simple regression")}
          </button>
        ))}
      </div>
      <strong>{multi ? "Y = α + βX + γZ + ε" : "Y = α + βX + ε"}</strong>
      <p>
        {multi
          ? t(
              "Thêm Z, chênh lệch lợi suất giữa ngành và thị trường. Mô hình tách mức nhạy với ngành khỏi mức nhạy với thị trường.",
              "Add Z, the sector return minus the market return. This separates sector sensitivity from market sensitivity.",
            )
          : t(
              "Dùng riêng X để ước tính Y. Đường thẳng được chọn sao cho tổng bình phương các sai lệch theo chiều dọc nhỏ nhất.",
              "Use X alone to estimate Y. The line minimizes the sum of squared vertical residuals.",
            )}
      </p>
      <label className="finance-control">
        {t("Y tháng 6", "Month 6 Y")}
        <b>{fmt(last)}%</b>
        <input
          aria-label={t("Y tháng 6", "Month 6 Y")}
          type="range"
          min="-4"
          max="7"
          step="0.1"
          value={last}
          onChange={(e) => setLast(+e.target.value)}
        />
      </label>
      <div aria-live="polite">
        <strong>
          Ŷ ≈ {fmt(a)}
          {term(b)}X{multi ? term(c) + "Z" : ""} · R² ≈ {fmt(100 * r2)}%
        </strong>
      </div>
      <svg
        role="img"
        aria-label={t(
          "Sáu tháng và đường hồi quy",
          "Six months and fitted line",
        )}
        viewBox="0 0 370 250"
        style={{ width: "100%", maxWidth: 580, margin: "auto" }}
        fontSize="12"
        fill="currentColor"
      >
        {[-4, -2, 0, 2, 4, 6].map((v) => (
          <g key={v}>
            <path
              d={"M36 " + y(v) + " H350"}
              stroke="currentColor"
              opacity={v === 0 ? 0.6 : 0.15}
            />
            <text x="28" y={y(v) + 4} textAnchor="end">
              {v}
            </text>
          </g>
        ))}
        <path d={"M" + x(0) + " 18 V220"} stroke="currentColor" opacity=".6" />
        <text x="8" y="14">
          {multi ? "Y − γZ" : "Y"} (%)
        </text>
        <text x="329" y="241">
          X (%)
        </text>
        <line
          x1={x(-2)}
          y1={y(a - 2 * b)}
          x2={x(3)}
          y2={y(a + 3 * b)}
          stroke="var(--accent)"
          strokeWidth="2.5"
        />
        {rows.map((p, i) => (
          <g key={i}>
            <text x={x(p.x)} y="237" textAnchor="middle">
              {p.x}
            </text>
            <line
              x1={x(p.x)}
              x2={x(p.x)}
              y1={y(p.y - c * p.z)}
              y2={y(a + b * p.x)}
              stroke="currentColor"
              strokeDasharray="3 2"
            />
            <circle
              cx={x(p.x)}
              cy={y(p.y - c * p.z)}
              r={i === 5 ? 6 : 4}
              fill={i === 5 ? "#d97706" : "currentColor"}
            >
              <title>
                {i + 1} · X={p.x}, Y={fmt(p.y)}, Z={p.z}
              </title>
            </circle>
          </g>
        ))}
      </svg>
      <p>
        {multi
          ? t(
              "Trục đứng đã trừ phần γZ để biểu diễn đường hồi quy trên mặt phẳng. ",
              "The vertical axis removes γZ to show the fitted line in two dimensions. ",
            )
          : null}
        {t(
          "Chấm cam là tháng 6. Nét đứt biểu diễn phần dư ε, tức giá trị quan sát trừ giá trị ước tính.",
          "The orange point is month 6. Dashed lines show residuals ε, observed minus fitted values.",
        )}
      </p>
      <p>
        <b>{t("Tháng 6", "Month 6")}</b> · X = 3%{multi ? " · Z = 1%" : ""} · Ŷ
        ≈ {fmt(sixth.fit)}% · ε ≈ {fmt(last - sixth.fit)}{" "}
        {t("điểm phần trăm", "percentage points")}
      </p>
      <p>
        <b>α ≈ {fmt(a)}%</b> ·{" "}
        {t(
          "Lợi suất vượt lãi suất phi rủi ro mà mô hình ước tính khi mọi biến giải thích bằng 0. Alpha dương chưa chứng minh kỹ năng đầu tư.",
          "Estimated excess return when all predictors are zero. Positive alpha alone does not prove skill.",
        )}
      </p>
      <p>
        <b>β ≈ {fmt(b)}</b> ·{" "}
        {t(
          "Khi X tăng 1 điểm phần trăm, Ŷ thay đổi ",
          "A one percentage point increase in X changes fitted Y by ",
        )}
        {fmt(b)} {t("điểm phần trăm", "percentage points")}
        {multi ? t(", giữ Z cố định", ", holding Z fixed") : ""}.
      </p>
      {multi && (
        <p>
          <b>γ ≈ {fmt(c)}</b> ·{" "}
          {t(
            "Khi Z tăng 1 điểm phần trăm và X giữ nguyên, Ŷ thay đổi ",
            "For a one percentage point increase in Z with X fixed, fitted Y changes by ",
          )}
          {fmt(c)} {t("điểm phần trăm.", "percentage points.")}
        </p>
      )}
      <p>
        <b>R²</b> ·{" "}
        {t("Mô hình giải thích khoảng ", "The model explains about ")}
        {fmt(100 * r2)}%{" "}
        {t(
          "biến thiên của Y trong mẫu. Thêm biến vào hồi quy bình phương tối thiểu trên cùng mẫu không làm giảm R². R² cao hơn chưa chứng minh dự báo tốt hơn hoặc quan hệ nhân quả.",
          "of the sample variation in Y. Adding predictors to least squares on the same data cannot lower R². Higher R² does not establish better forecasts or causality.",
        )}
      </p>
      <details>
        <summary>{t("Dữ liệu và cách tính", "Data and calculation")}</summary>
        <table style={{ width: "100%" }}>
          <thead>
            <tr>
              {[t("Tháng", "Month"), "X", "Z", "Y", "Ŷ", "ε"].map((h) => (
                <th key={h}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((p, i) => (
              <tr key={i}>
                {[i + 1, p.x, p.z, p.y, p.fit, p.y - p.fit].map((v, j) => (
                  <td style={{ textAlign: "center", padding: 2 }} key={j}>
                    {fmt(v)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
        <p>
          {t(
            "Các hệ số được chọn để tổng ε² nhỏ nhất. Cần các biến giải thích không phụ thuộc tuyến tính với nhau và hệ số chặn. R² xác định khi Y có biến động.",
            "Coefficients minimize the sum of squared residuals. Predictors and the intercept must be linearly independent for unique coefficients. R² requires variation in Y.",
          )}
        </p>
        <p>R² = 1 − Σε² / Σ(Y − Ȳ)²</p>
      </details>
      <div className="read-switch">
        <button
          type="button"
          onClick={() => {
            setMulti(false);
            setLast(4.5);
          }}
        >
          {t("Đặt lại hồi quy", "Reset regression")}
        </button>
      </div>
    </section>
  );
}
