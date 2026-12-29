/**
 * Lược đồ Postgres theo phiên bản. Mỗi phiên bản là danh sách câu lệnh đơn (PGlite và pg đều chạy được),
 * áp dụng đúng một lần, trong một transaction, dưới advisory lock để các instance khởi động cùng lúc không đua nhau.
 * Chỉ thêm phiên bản mới ở cuối; không sửa phiên bản đã phát hành.
 */
import type { SqlClient } from "./sql.ts";

export const MIGRATIONS: readonly (readonly string[])[] = [
  [
    `CREATE TABLE IF NOT EXISTS orders (
      order_id TEXT PRIMARY KEY,
      request_id TEXT NOT NULL,
      email TEXT NOT NULL,
      plan TEXT NOT NULL,
      method TEXT NOT NULL,
      amount BIGINT NOT NULL,
      transfer_code TEXT NOT NULL UNIQUE,
      status TEXT NOT NULL,
      created_at BIGINT NOT NULL,
      expires_at BIGINT NOT NULL,
      paid_at BIGINT,
      momo_trans_id TEXT,
      license_key TEXT,
      license_hash TEXT,
      pay_url TEXT,
      deeplink TEXT,
      qr_code_url TEXT,
      crypto_chain TEXT,
      crypto_asset TEXT,
      crypto_units TEXT,
      crypto_rate DOUBLE PRECISION,
      crypto_suffix INTEGER,
      crypto_source TEXT,
      crypto_tx TEXT,
      ref_code TEXT,
      ref_bps INTEGER
    )`,
    "CREATE INDEX IF NOT EXISTS orders_license ON orders (license_hash)",
    "CREATE INDEX IF NOT EXISTS orders_ref ON orders (ref_code)",
    "CREATE INDEX IF NOT EXISTS orders_pending_crypto ON orders (created_at) WHERE method = 'crypto' AND status = 'pending'",
    // Tiền mã hóa được khớp theo đúng số token, nên hai đơn không bao giờ được trùng số.
    "CREATE UNIQUE INDEX IF NOT EXISTS orders_crypto_amount ON orders (crypto_chain, crypto_asset, crypto_units) WHERE crypto_units IS NOT NULL",
    `CREATE TABLE IF NOT EXISTS payment_events (
      event_kind TEXT NOT NULL,
      event_id TEXT NOT NULL,
      order_id TEXT NOT NULL,
      PRIMARY KEY (event_kind, event_id)
    )`,
    `CREATE TABLE IF NOT EXISTS affiliates (
      code TEXT PRIMARY KEY,
      owner_hash TEXT NOT NULL UNIQUE,
      email TEXT,
      created_at BIGINT NOT NULL
    )`,
    `CREATE TABLE IF NOT EXISTS affiliate_visits (
      code TEXT NOT NULL,
      visitor_hash TEXT NOT NULL,
      created_at BIGINT NOT NULL,
      PRIMARY KEY (code, visitor_hash)
    )`,
    `CREATE TABLE IF NOT EXISTS affiliate_commissions (
      order_id TEXT PRIMARY KEY,
      code TEXT NOT NULL,
      amount BIGINT NOT NULL,
      commission BIGINT NOT NULL,
      status TEXT NOT NULL,
      created_at BIGINT NOT NULL,
      approved_at BIGINT
    )`,
    "CREATE INDEX IF NOT EXISTS affiliate_commissions_code ON affiliate_commissions (code, status)",
    `CREATE TABLE IF NOT EXISTS chat_hits (
      key TEXT NOT NULL,
      at BIGINT NOT NULL
    )`,
    "CREATE INDEX IF NOT EXISTS chat_hits_key_at ON chat_hits (key, at)",
  ],
  [
    // Người đã tự đánh dấu đồng ý nhận email (server/news/newsletter.ts). Email đã viết thường.
    `CREATE TABLE IF NOT EXISTS newsletter_subscribers (
      email TEXT PRIMARY KEY,
      role TEXT NOT NULL,
      source TEXT NOT NULL,
      consent_version TEXT NOT NULL,
      consented_at BIGINT NOT NULL,
      unsubscribe_token TEXT NOT NULL UNIQUE,
      unsubscribed_at BIGINT,
      created_at BIGINT NOT NULL
    )`,
  ],
  [
    // Blog và thảo luận (server/blog.ts). Bật RLS và không tạo policy: khóa anon của Supabase (Data API)
    // không đọc hay ghi được, chỉ máy chủ nối trực tiếp bằng chủ bảng mới dùng được.
    `CREATE TABLE IF NOT EXISTS bt_blog (
      id TEXT PRIMARY KEY,
      thread TEXT NOT NULL,
      post_id TEXT REFERENCES bt_blog(id) ON DELETE CASCADE,
      target TEXT NOT NULL,
      title TEXT NOT NULL,
      body TEXT NOT NULL,
      owner_key TEXT NOT NULL,
      stamp BIGINT NOT NULL,
      flagged BOOLEAN DEFAULT FALSE
    )`,
    "CREATE INDEX IF NOT EXISTS bt_blog_thread ON bt_blog (thread, stamp DESC)",
    "CREATE INDEX IF NOT EXISTS bt_blog_owner ON bt_blog (owner_key, stamp DESC)",
    "ALTER TABLE bt_blog ENABLE ROW LEVEL SECURITY",
  ],
  [
    // Bật RLS trên mọi bảng của app, không tạo policy. Trên Supabase, bảng ở schema public không bật RLS
    // thì ai có khóa anon (publishable) cũng đọc, sửa, xóa được qua Data API: newsletter_subscribers
    // từng như vậy (email và mã hủy). Máy chủ nối trực tiếp bằng chủ bảng nên vẫn đọc ghi như cũ.
    "ALTER TABLE orders ENABLE ROW LEVEL SECURITY",
    "ALTER TABLE payment_events ENABLE ROW LEVEL SECURITY",
    "ALTER TABLE affiliates ENABLE ROW LEVEL SECURITY",
    "ALTER TABLE affiliate_visits ENABLE ROW LEVEL SECURITY",
    "ALTER TABLE affiliate_commissions ENABLE ROW LEVEL SECURITY",
    "ALTER TABLE chat_hits ENABLE ROW LEVEL SECURITY",
    "ALTER TABLE newsletter_subscribers ENABLE ROW LEVEL SECURITY",
    "ALTER TABLE schema_migrations ENABLE ROW LEVEL SECURITY",
  ],
  [
    // Xác nhận email trước khi gửi tin (server/news/newsletter.ts): mã trong thư xác nhận, lúc gửi thư đó,
    // lúc người nhận bấm Xác nhận và lúc đã gửi thư chào. Người đăng ký trước bản này chưa xác nhận.
    "ALTER TABLE newsletter_subscribers ADD COLUMN IF NOT EXISTS confirm_token TEXT",
    "ALTER TABLE newsletter_subscribers ADD COLUMN IF NOT EXISTS confirm_sent_at BIGINT",
    "ALTER TABLE newsletter_subscribers ADD COLUMN IF NOT EXISTS confirmed_at BIGINT",
    "ALTER TABLE newsletter_subscribers ADD COLUMN IF NOT EXISTS welcome_sent_at BIGINT",
    "CREATE UNIQUE INDEX IF NOT EXISTS newsletter_confirm_token ON newsletter_subscribers (confirm_token)",
  ],
  [
    // Gói của đơn (src/premium/tiers.ts). Đơn có trước bản này là gói Premium cũ, nay gọi là Plus,
    // nên mặc định 'plus': người đã mua giữ đúng quyền đã trả tiền.
    "ALTER TABLE orders ADD COLUMN IF NOT EXISTS tier TEXT NOT NULL DEFAULT 'plus'",
  ],
  [
    // Đo mức sử dụng và nhu cầu trả phí, ẩn danh (server/usage/usage.ts). Không có tên, email, địa chỉ mạng
    // hay chữ người dùng gõ. RLS bật, không policy: khóa anon của Supabase không đọc, không ghi được;
    // chỉ máy chủ ghi qua /api/usage. Hai view dùng security_invoker nên cũng theo RLS của bảng.
    `CREATE TABLE IF NOT EXISTS usage_events (
      id BIGSERIAL PRIMARY KEY,
      at BIGINT NOT NULL,
      day TEXT NOT NULL,
      event TEXT NOT NULL,
      path TEXT,
      feature TEXT,
      tier TEXT,
      plan TEXT,
      method TEXT,
      amount INTEGER,
      session TEXT,
      lang TEXT
    )`,
    "CREATE INDEX IF NOT EXISTS usage_events_event_at ON usage_events (event, at)",
    "CREATE INDEX IF NOT EXISTS usage_events_at ON usage_events (at)",
    "ALTER TABLE usage_events ENABLE ROW LEVEL SECURITY",
    `CREATE OR REPLACE VIEW usage_daily WITH (security_invoker = true) AS
      SELECT day, event, COALESCE(path, feature, tier) AS what, COUNT(*) AS n, COUNT(DISTINCT session) AS sessions
      FROM usage_events GROUP BY day, event, COALESCE(path, feature, tier)`,
    `CREATE OR REPLACE VIEW usage_pay_interest WITH (security_invoker = true) AS
      SELECT tier, event, plan, amount, COUNT(*) AS n, COUNT(DISTINCT session) AS sessions
      FROM usage_events WHERE event IN ('plan_view', 'plan_pick', 'plan_interest', 'checkout', 'wtp')
      GROUP BY tier, event, plan, amount`,
  ],
  [
    // Tài khoản và quyền theo gói (server/account/account.ts). Đăng nhập do Supabase Auth lo; ở đây chỉ giữ
    // ít nhất có thể: vai trò tự chọn, không tên, không ngày sinh. user_id là id của auth.users.
    `CREATE TABLE IF NOT EXISTS account_profiles (
      user_id UUID PRIMARY KEY,
      role TEXT NOT NULL DEFAULT 'student' CHECK (role IN ('student', 'parent', 'teacher')),
      created_at BIGINT NOT NULL,
      updated_at BIGINT NOT NULL
    )`,
    // Quyền dùng một gói trong một khoảng thời gian. Chỉ máy chủ ghi. Mã gói cũ (đơn email + mã) được gắn
    // vào tài khoản bằng order_id; đơn chưa gắn vẫn chạy bằng mã như trước.
    `CREATE TABLE IF NOT EXISTS entitlements (
      id BIGSERIAL PRIMARY KEY,
      user_id UUID NOT NULL,
      tier TEXT NOT NULL CHECK (tier IN ('plus', 'pro', 'premium', 'teacher')),
      source TEXT NOT NULL CHECK (source IN ('order', 'admin')),
      order_id TEXT UNIQUE,
      starts_at BIGINT NOT NULL,
      ends_at BIGINT NOT NULL,
      revoked_at BIGINT,
      created_at BIGINT NOT NULL
    )`,
    "CREATE INDEX IF NOT EXISTS entitlements_user ON entitlements (user_id, ends_at)",
    // Lớp của giáo viên và học sinh trong lớp. Chỉ id tài khoản, không tên học sinh.
    `CREATE TABLE IF NOT EXISTS teacher_classes (
      id TEXT PRIMARY KEY,
      teacher_id UUID NOT NULL,
      name TEXT NOT NULL CHECK (char_length(name) BETWEEN 1 AND 80),
      created_at BIGINT NOT NULL
    )`,
    "CREATE INDEX IF NOT EXISTS teacher_classes_teacher ON teacher_classes (teacher_id)",
    `CREATE TABLE IF NOT EXISTS class_members (
      class_id TEXT NOT NULL REFERENCES teacher_classes(id) ON DELETE CASCADE,
      user_id UUID NOT NULL,
      joined_at BIGINT NOT NULL,
      PRIMARY KEY (class_id, user_id)
    )`,
    "CREATE INDEX IF NOT EXISTS class_members_user ON class_members (user_id)",
    "ALTER TABLE account_profiles ENABLE ROW LEVEL SECURITY",
    "ALTER TABLE entitlements ENABLE ROW LEVEL SECURITY",
    "ALTER TABLE teacher_classes ENABLE ROW LEVEL SECURITY",
    "ALTER TABLE class_members ENABLE ROW LEVEL SECURITY",
    // Trên Supabase (có schema auth): nối khóa ngoại tới auth.users (xóa tài khoản là xóa hết dòng của họ)
    // và cho mỗi người chỉ đọc dòng của mình. Không có policy ghi: mọi thay đổi đi qua máy chủ.
    // Ở PGlite (test) không có auth nên bỏ qua khối này.
    `DO $$
    BEGIN
      IF EXISTS (SELECT 1 FROM pg_namespace WHERE nspname = 'auth')
         AND EXISTS (SELECT 1 FROM pg_proc p JOIN pg_namespace n ON n.oid = p.pronamespace WHERE n.nspname = 'auth' AND p.proname = 'uid') THEN
        EXECUTE 'ALTER TABLE account_profiles ADD CONSTRAINT account_profiles_user FOREIGN KEY (user_id) REFERENCES auth.users(id) ON DELETE CASCADE';
        EXECUTE 'ALTER TABLE entitlements ADD CONSTRAINT entitlements_user_fk FOREIGN KEY (user_id) REFERENCES auth.users(id) ON DELETE CASCADE';
        EXECUTE 'ALTER TABLE teacher_classes ADD CONSTRAINT teacher_classes_teacher_fk FOREIGN KEY (teacher_id) REFERENCES auth.users(id) ON DELETE CASCADE';
        EXECUTE 'ALTER TABLE class_members ADD CONSTRAINT class_members_user_fk FOREIGN KEY (user_id) REFERENCES auth.users(id) ON DELETE CASCADE';
        EXECUTE 'CREATE POLICY own_profile_read ON account_profiles FOR SELECT TO authenticated USING (user_id = auth.uid())';
        EXECUTE 'CREATE POLICY own_entitlements_read ON entitlements FOR SELECT TO authenticated USING (user_id = auth.uid())';
        EXECUTE 'CREATE POLICY own_classes_read ON teacher_classes FOR SELECT TO authenticated USING (teacher_id = auth.uid())';
        EXECUTE 'CREATE POLICY class_members_read ON class_members FOR SELECT TO authenticated USING (user_id = auth.uid() OR class_id IN (SELECT id FROM teacher_classes WHERE teacher_id = auth.uid()))';
      END IF;
    EXCEPTION WHEN OTHERS THEN
      -- Không để khối này làm hỏng cả lần cập nhật lược đồ (đơn hàng dùng chung transaction).
      -- Hỏng thì bảng vẫn có RLS mà không policy: chỉ máy chủ đọc ghi, như các bảng khác.
      RAISE WARNING 'account policies skipped: %', SQLERRM;
    END
    $$`,
  ],
];

/** Khóa advisory riêng của app (số tùy chọn, cố định). */
const LOCK = 7_310_284_551;

/** Áp các phiên bản còn thiếu; trả về các số phiên bản vừa áp. */
export async function migrate(client: SqlClient, now: () => number = Date.now): Promise<number[]> {
  return client.transaction(async (tx) => {
    await tx.query("SELECT pg_advisory_xact_lock($1)", [LOCK]);
    await tx.query("CREATE TABLE IF NOT EXISTS schema_migrations (version INTEGER PRIMARY KEY, applied_at BIGINT NOT NULL)");
    const done = new Set((await tx.query<{ version: number }>("SELECT version FROM schema_migrations")).rows.map((row) => Number(row.version)));
    const applied: number[] = [];
    for (const [index, statements] of MIGRATIONS.entries()) {
      const version = index + 1;
      if (done.has(version)) continue;
      for (const statement of statements) await tx.query(statement);
      await tx.query("INSERT INTO schema_migrations (version, applied_at) VALUES ($1, $2)", [version, now()]);
      applied.push(version);
    }
    return applied;
  });
}

const ready = new WeakMap<SqlClient, Promise<unknown>>();

/** Gọi migrate một lần cho mỗi client trong tiến trình; lần lỗi thì lần sau thử lại. */
export function ensureSchema(client: SqlClient): Promise<unknown> {
  let pending = ready.get(client);
  if (!pending) {
    pending = migrate(client).catch((error: unknown) => {
      ready.delete(client);
      throw error;
    });
    ready.set(client, pending);
  }
  return pending;
}
