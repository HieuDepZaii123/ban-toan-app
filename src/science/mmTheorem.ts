/**
 * Định lý Modigliani–Miller (M&M) theo ba mức thị trường, kèm miền áp dụng.
 * Ký hiệu: V_U = giá trị doanh nghiệp không vay nợ, D = giá trị nợ, K_U = chi phí vốn cổ phần
 * của doanh nghiệp không vay, K_D = lãi suất nợ, T_c = thuế thu nhập doanh nghiệp,
 * tau = chi phí giao dịch tỉ lệ trên mỗi lần mua/bán chứng khoán.
 * Mọi giá trị là hiện giá (đơn vị tiền bất kì, nhất quán).
 */

export type MmValue = {
  unleveredValue: number;
  debt: number;
  equity: number;
  leveredValue: number;
  costOfEquity: number;
  wacc: number;
};

function validBase(Vu: number, D: number, Ku: number, Kd: number): boolean {
  return [Vu, D, Ku, Kd].every(Number.isFinite)
    && Vu > 0 && D >= 0 && Ku > 0 && Kd >= 0 && Kd <= Ku;
}

/**
 * Trường hợp 1: thị trường hoàn hảo (không thuế, không chi phí giao dịch hay phá sản,
 * doanh nghiệp và cá nhân vay cùng lãi suất K_D, nợ vĩnh viễn không rủi ro).
 * Mệnh đề I: V_L = V_U. Mệnh đề II: K_L = K_U + (D/E)(K_U - K_D), suy ra WACC = K_U.
 * Yêu cầu D < V_U để phần vốn cổ phần dương (tại cân bằng V_U = V_L = D + E > D).
 */
export function mmPerfect(Vu: number, D: number, Ku: number, Kd: number): MmValue | null {
  if (!validBase(Vu, D, Ku, Kd) || D >= Vu) return null;
  const equity = Vu - D;
  const costOfEquity = Ku + (D / equity) * (Ku - Kd);
  return {
    unleveredValue: Vu,
    debt: D,
    equity,
    leveredValue: Vu,
    costOfEquity,
    wacc: (equity / Vu) * costOfEquity + (D / Vu) * Kd,
  };
}

export type MmTaxValue = MmValue & {
  taxShield: number;
  waccClosedForm: number;
};

/**
 * Trường hợp 2: có thuế doanh nghiệp T_c, không chi phí giao dịch hay phá sản,
 * không thuế cá nhân. Lá chắn thuế vĩnh viễn có hiện giá T_c·D (chiết khấu tại K_D).
 * Mệnh đề I: V_L = V_U + T_c·D. Mệnh đề II: K_L = K_U + (1-T_c)(D/E)(K_U - K_D),
 * còn WACC = K_U·(1 - T_c·D/V_L).
 * Yêu cầu (1 - T_c)D < V_U để phần vốn cổ phần dương.
 */
export function mmWithTax(Vu: number, D: number, Ku: number, Kd: number, Tc: number): MmTaxValue | null {
  if (!validBase(Vu, D, Ku, Kd) || !Number.isFinite(Tc) || Tc < 0 || Tc >= 1) return null;
  const taxShield = Tc * D;
  const leveredValue = Vu + taxShield;
  const equity = leveredValue - D;
  if (equity <= 0) return null;
  const costOfEquity = Ku + (1 - Tc) * (D / equity) * (Ku - Kd);
  const wacc = (equity / leveredValue) * costOfEquity + (D / leveredValue) * Kd * (1 - Tc);
  return {
    unleveredValue: Vu,
    debt: D,
    equity,
    leveredValue,
    taxShield,
    costOfEquity,
    wacc,
    waccClosedForm: Ku * (1 - taxShield / leveredValue),
  };
}

/**
 * Trường hợp 3a: không thuế, có chi phí giao dịch tỉ lệ tau trên mỗi lần mua/bán chứng khoán
 * (vay/cho vay không phí). Chênh lệch chỉ bị xóa khi lợi ích vượt chi phí dựng vị thế đối kháng.
 * Với 0 <= tau < 1 và D <= V_U, miền không có arbitrage là
 *   V_U·(1-tau)/(1+tau) <= V_L <= [V_U·(1+tau) - D·tau]/(1-tau).
 * Khi tau -> 0 cả hai kẹt về V_L = V_U.
 */
export function mmNoTaxFrictionBand(Vu: number, D: number, tau: number): { lower: number; upper: number } | null {
  if (!Number.isFinite(Vu) || !Number.isFinite(D) || !Number.isFinite(tau)) return null;
  if (Vu <= 0 || D < 0 || D > Vu || tau < 0 || tau >= 1) return null;
  return {
    lower: Vu * (1 - tau) / (1 + tau),
    upper: (Vu * (1 + tau) - D * tau) / (1 - tau),
  };
}

/**
 * Trường hợp 3b: đánh đổi tĩnh có thuế và chi phí khó khăn tài chính.
 * B(D) = b·D^2/V_U là dạng chi phí lồi minh họa (không phải quy luật phổ quát).
 * V_L = V_U + T_c·D - B(D), cực đại tại D* = T_c·V_U/(2b) nếu nằm trong miền (1-T_c)D < V_U.
 */
export function mmTradeoff(Vu: number, D: number, Ku: number, Kd: number, Tc: number, b: number): (MmValue & {
  taxShield: number;
  distressCost: number;
  optimalDebt: number | null;
}) | null {
  if (!validBase(Vu, D, Ku, Kd) || !Number.isFinite(Tc) || !Number.isFinite(b)) return null;
  if (Tc < 0 || Tc >= 1 || b < 0) return null;
  const distressCost = b * D * D / Vu;
  const taxShield = Tc * D;
  const leveredValue = Vu + taxShield - distressCost;
  const equity = leveredValue - D;
  if (equity <= 0) return null;
  // B(D) là khoản trừ hiện giá vào V_L, nên dòng tiền cổ đông (X - K_D D)(1 - T_c) = K_U V_U - K_D D(1 - T_c)
  // được chia cho vốn cổ phần nhỏ hơn; suy ra K_L và WACC = K_U V_U / V_L nhất quán.
  const costOfEquity = Ku + ((1 - Tc) * D * (Ku - Kd) + Ku * distressCost) / equity;
  const wacc = (equity / leveredValue) * costOfEquity + (D / leveredValue) * Kd * (1 - Tc);
  const candidate = b > 0 ? Tc * Vu / (2 * b) : null;
  const optimalDebt = candidate !== null && candidate * (1 - Tc) < Vu ? candidate : null;
  return {
    unleveredValue: Vu,
    debt: D,
    equity,
    leveredValue,
    taxShield,
    distressCost,
    costOfEquity,
    wacc,
    optimalDebt,
  };
}

/**
 * Vành đai không hành động khi điều chỉnh nợ có chi phí giao dịch tau·|ΔD|:
 * với B(D) = b·D^2/V_U, doanh nghiệp chỉ đổi nợ khi độ lợi cận biên nằm ngoài [-tau, tau],
 * tức D trong [max(0,(T_c-tau)V_U/(2b)), (T_c+tau)V_U/(2b)].
 * Tau = 0 thu hẹp về một điểm D* duy nhất.
 */
export function mmInactionBand(Vu: number, Tc: number, b: number, tau: number): {
  lower: number;
  upper: number;
  center: number;
} | null {
  if (![Vu, Tc, b, tau].every(Number.isFinite)) return null;
  if (Vu <= 0 || Tc < 0 || Tc >= 1 || b <= 0 || tau < 0 || tau >= 1) return null;
  const scale = Vu / (2 * b);
  return {
    lower: Math.max(0, (Tc - tau) * scale),
    upper: (Tc + tau) * scale,
    center: Tc * scale,
  };
}
