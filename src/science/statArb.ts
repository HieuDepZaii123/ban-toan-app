/**
 * Toán nền cho phần «Statistical arbitrage» (giao dịch chênh lệch thống kê).
 * Đây là mô hình học thuật với số liệu minh họa, không phải tín hiệu hay tư vấn đầu tư.
 */

/** Trung bình cộng mẫu; trả về null nếu danh sách rỗng. */
export function mean(values: number[]): number | null {
  if (values.length === 0 || !values.every(Number.isFinite)) return null;
  return values.reduce((sum, v) => sum + v, 0) / values.length;
}

/** Độ lệch chuẩn mẫu (mẫu số n - 1); cần ít nhất hai quan sát và không phải hằng số. */
export function sampleStd(values: number[]): number | null {
  if (values.length < 2 || !values.every(Number.isFinite)) return null;
  const m = mean(values)!;
  const variance = values.reduce((sum, v) => sum + (v - m) ** 2, 0) / (values.length - 1);
  return variance > 0 ? Math.sqrt(variance) : null;
}

/** Điểm z = (giá trị - trung bình) / độ lệch chuẩn; không xác định khi std = 0. */
export function zScore(value: number, avg: number, std: number): number | null {
  if (![value, avg, std].every(Number.isFinite) || std <= 0) return null;
  return (value - avg) / std;
}

/**
 * Lãi gộp khi chênh lệch co từ entry về exit, đã trừ chi phí hai chiều c trên mỗi đơn vị.
 * Dương nếu bán chiều chênh cao / mua chiều thấp rồi chênh co lại; âm nếu chênh lệch lệch xa hơn.
 */
export function spreadPnl(entrySpread: number, exitSpread: number, quantity: number, roundTripCost: number): number | null {
  if (![entrySpread, exitSpread, quantity, roundTripCost].every(Number.isFinite)) return null;
  if (quantity <= 0 || roundTripCost < 0) return null;
  return (entrySpread - exitSpread - roundTripCost) * quantity;
}
