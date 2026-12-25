/**
 * Toán cho năm quyết định tiền bạc ngoài đời (đơn vị tiền: nghìn đồng, lãi suất: dạng thập phân mỗi kỳ).
 * Mọi hàm đều nêu rõ miền áp dụng; khi điều kiện không còn đúng, trả về null để giao diện báo
 * «không áp dụng được» thay vì đưa ra một con số vô nghĩa.
 */

/** Lãi ròng trên một đơn vị khi bán online: (1 - f)p - C - s. */
export function onlineProfit(price: number, cost: number, platformFee: number, shipping: number): number | null {
  if (![price, cost, platformFee, shipping].every(Number.isFinite)) return null;
  if (price < 0 || cost < 0 || platformFee < 0 || platformFee >= 1 || shipping < 0) return null;
  return (1 - platformFee) * price - cost - shipping;
}

/** Giá hòa vốn và giá để đúng lãi mục tiêu, với phí sàn f < 1. */
export function onlineTargetPrices(cost: number, platformFee: number, shipping: number, targetProfit: number): {
  breakEvenPrice: number;
  targetPrice: number;
} | null {
  if (![cost, platformFee, shipping, targetProfit].every(Number.isFinite)) return null;
  if (cost < 0 || shipping < 0 || targetProfit < 0 || platformFee < 0 || platformFee >= 1) return null;
  const keep = 1 - platformFee;
  return {
    breakEvenPrice: (cost + shipping) / keep,
    targetPrice: (cost + shipping + targetProfit) / keep,
  };
}

/**
 * Tháng để thu hồi phần tiền mua đắt hơn: t* = Δ / (m_A - m_B).
 * Δ > 0 là giá mua cao hơn, m_A - m_B > 0 là tiền chạy mỗi tháng tiết kiệm được.
 */
export function paybackMonths(priceGap: number, monthlySaving: number): number | null {
  if (!Number.isFinite(priceGap) || !Number.isFinite(monthlySaving)) return null;
  if (priceGap <= 0 || monthlySaving <= 0) return null;
  return priceGap / monthlySaving;
}

/** Số tiền trong tài khoản sau t tháng gửi mỗi tháng m, lãi tháng g >= 0. */
export function savingsAfter(months: number, deposit: number, monthlyRate: number): number | null {
  if (!Number.isFinite(months) || !Number.isFinite(deposit) || !Number.isFinite(monthlyRate)) return null;
  if (months < 0 || deposit <= 0 || monthlyRate < 0) return null;
  if (monthlyRate === 0) return deposit * months;
  return deposit * (Math.pow(1 + monthlyRate, months) - 1) / monthlyRate;
}

/**
 * Số tháng nguyên nhỏ nhất để đủ mục tiêu T, làm tròn lên rồi kiểm chứng lại bằng công thức.
 * Trả về null nếu không thể đạt (m <= 0, g < 0 hoặc số học không hội tụ).
 */
export function monthsToTarget(target: number, deposit: number, monthlyRate: number): number | null {
  if (![target, deposit, monthlyRate].every(Number.isFinite)) return null;
  if (target <= 0 || deposit <= 0 || monthlyRate < 0) return null;
  let months = monthlyRate === 0
    ? Math.ceil(target / deposit)
    : Math.ceil(Math.log(1 + target * monthlyRate / deposit) / Math.log(1 + monthlyRate));
  // Điều chỉnh sai số dấu phẩy động: đảm bảo tháng tìm được là tháng nhỏ nhất đạt mục tiêu.
  months = Math.max(0, months);
  while (months > 0 && (savingsAfter(months - 1, deposit, monthlyRate) ?? 0) >= target) months--;
  while ((savingsAfter(months, deposit, monthlyRate) ?? 0) < target) {
    months++;
    if (months > 1200) return null;
  }
  return months;
}

/** Trả đều mỗi tháng A để vay P trong n tháng, lãi tháng r >= 0. */
export function installmentPayment(principal: number, monthlyRate: number, months: number): number | null {
  if (![principal, monthlyRate, months].every(Number.isFinite)) return null;
  if (principal <= 0 || monthlyRate < 0 || !Number.isInteger(months) || months < 1) return null;
  if (monthlyRate === 0) return principal / months;
  const growth = Math.pow(1 + monthlyRate, months);
  return principal * monthlyRate * growth / (growth - 1);
}

/** Giá trị danh nghĩa và giá trị theo sức mua hôm nay sau t năm, với i > -1 và 1 + r > 0. */
export function realSavings(principal: number, annualRate: number, inflation: number, years: number): {
  nominal: number;
  real: number;
  realAnnualRate: number;
  linearApprox: number;
} | null {
  if (![principal, annualRate, inflation, years].every(Number.isFinite)) return null;
  if (principal <= 0 || 1 + annualRate <= 0 || inflation <= -1 || years < 0) return null;
  const factor = (1 + annualRate) / (1 + inflation);
  return {
    nominal: principal * Math.pow(1 + annualRate, years),
    real: principal * Math.pow(factor, years),
    realAnnualRate: factor - 1,
    linearApprox: annualRate - inflation,
  };
}

/** Số tháng để gom đủ quỹ dự phòng gồm `targetMonths` tháng chi phí, khi thu nhập > chi phí. */
export function emergencyFundMonths(income: number, expense: number, targetMonths: number): number | null {
  if (![income, expense, targetMonths].every(Number.isFinite)) return null;
  if (expense <= 0 || income <= expense || targetMonths <= 0) return null;
  const target = targetMonths * expense;
  const surplus = income - expense;
  let months = Math.ceil(target / surplus);
  while (months > 0 && (months - 1) * surplus >= target) months--;
  while (months * surplus < target) months++;
  return months;
}
