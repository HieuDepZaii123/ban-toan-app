/**
 * Các gói trả phí của Bàn Toán. Dùng chung cho trình duyệt và máy chủ.
 *
 * Plus là gói Premium cũ, giữ nguyên quyền lợi. Pro và Premium xếp trên Plus; Teacher là gói riêng
 * cho thầy cô. Gói chưa mở bán (`sellable: false`) vẫn được nhận diện, để mã đã cấp không bao giờ
 * mất quyền, nhưng máy chủ không tạo đơn mới cho gói đó.
 *
 * Đơn cũ không ghi gói được coi là Plus: người mua Premium trước đây giữ đúng quyền đã trả tiền.
 */
export type TierId = "plus" | "pro" | "premium" | "teacher";

export const TIER_IDS: readonly TierId[] = ["plus", "pro", "premium", "teacher"];

export type TierInfo = {
  id: TierId;
  name: string;
  /** Thứ tự trên thang học sinh: Plus 1, Pro 2, Premium 3. Teacher đứng riêng. */
  rank: number;
  sellable: boolean;
};

export const TIERS: Record<TierId, TierInfo> = {
  plus: { id: "plus", name: "Plus", rank: 1, sellable: true },
  pro: { id: "pro", name: "Pro", rank: 2, sellable: false },
  premium: { id: "premium", name: "Premium", rank: 3, sellable: false },
  teacher: { id: "teacher", name: "Teacher", rank: 1, sellable: false },
};

/** Đọc gói từ dữ liệu ngoài (body, cột database). Giá trị trống hay lạ là null. */
export function tierOf(value: unknown): TierId | null {
  return typeof value === "string" && (TIER_IDS as readonly string[]).includes(value) ? (value as TierId) : null;
}

/** Gói của một đơn đã lưu. Đơn trước khi có cột gói được coi là Plus. */
export function storedTier(value: unknown): TierId {
  return tierOf(value) ?? "plus";
}

export function tierName(id: TierId): string {
  return TIERS[id].name;
}

/** Mọi gói trả phí đều có quyền lợi của Plus. */
export function includesPlus(id: TierId | null): boolean {
  return id !== null;
}

export function sellableTiers(): TierId[] {
  return TIER_IDS.filter((id) => TIERS[id].sellable);
}
