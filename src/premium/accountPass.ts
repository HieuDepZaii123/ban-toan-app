/**
 * Mã thiết bị của tài khoản (server/account/passes.ts). Nằm cùng chỗ với mã gói trong trình duyệt,
 * nhưng chỉ dùng được khi tài khoản còn gói và bị thu hồi khi đăng xuất ở máy đó.
 */
export const ACCOUNT_PASS_PREFIX = "bt_account_";

export function isAccountPass(key: string): boolean {
  return /^bt_account_[A-Za-z0-9_-]{43}$/.test(key);
}
