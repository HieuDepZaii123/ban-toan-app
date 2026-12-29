import { createHash, randomBytes } from "node:crypto";
import { mkdirSync } from "node:fs";
import { dirname } from "node:path";
import { createRequire } from "node:module";
import type { DatabaseSync as SqliteDatabase } from "node:sqlite";
import { sharedClient } from "../db/sql.ts";
import { newAffiliateCode } from "./affiliate.ts";
import { pgStore } from "./pgStore.ts";
import type { PayMethod, PlanId } from "./env.ts";
import { storedTier, type TierId } from "../../src/premium/tiers.ts";

type OrderStatus = "pending" | "paid" | "expired" | "refunded";

export type OrderRow = {
  orderId: string;
  requestId: string;
  email: string;
  plan: PlanId;
  /** Gói đã mua. Đơn cũ (trước khi có cột) là Plus. */
  tier: TierId;
  method: PayMethod;
  amount: number;
  transferCode: string;
  status: OrderStatus;
  createdAt: number;
  expiresAt: number;
  paidAt: number | null;
  momoTransId: string | null;
  licenseKey: string | null;
  licenseHash: string | null;
  payUrl: string;
  deeplink: string;
  qrCodeUrl: string;
  cryptoChain: string | null;
  cryptoAsset: string | null;
  cryptoUnits: string | null;
  cryptoRate: number | null;
  cryptoSuffix: number | null;
  cryptoSource: "live" | "config" | null;
  cryptoTx: string | null;
  refCode: string | null;
  refBps: number | null;
};

type CryptoQuoteRow = {
  chain: string;
  asset: string;
  units: string;
  rate: number;
  suffix: number;
  source: "live" | "config";
};

export type MarkPaid =
  | { ok: true; applied: boolean; licenseKey: string | null; expiresAt: number }
  | { ok: false; error: "not_found" | "expired" | "amount" | "duplicate" };

export type SqlOrder = {
  order_id: string;
  request_id: string;
  email: string;
  plan: string;
  tier?: string | null;
  method: string;
  amount: number;
  transfer_code: string;
  status: string;
  created_at: number;
  expires_at: number;
  paid_at: number | null;
  momo_trans_id: string | null;
  license_key: string | null;
  license_hash: string | null;
  pay_url: string | null;
  deeplink: string | null;
  qr_code_url: string | null;
  crypto_chain: string | null;
  crypto_asset: string | null;
  crypto_units: string | null;
  crypto_rate: number | null;
  crypto_suffix: number | null;
  crypto_source: string | null;
  crypto_tx: string | null;
  ref_code: string | null;
  ref_bps: number | null;
};

/** Kho đơn hàng đồng bộ (SQLite qua node:sqlite). */
type SyncStore = {
  insertOrder(row: OrderRow): void;
  getOrder(orderId: string, now: number): OrderRow | null;
  getByTransfer(code: string, now: number): OrderRow | null;
  getByLicense(hash: string): OrderRow | null;
  setMomo(orderId: string, payUrl: string, deeplink: string, qrCodeUrl: string): void;
  cryptoTaken(chain: string, asset: string, units: string, exceptId: string): boolean;
  setCryptoQuote(orderId: string, quote: CryptoQuoteRow): boolean;
  setCryptoTx(orderId: string, tx: string): void;
  listPendingCrypto(now: number): OrderRow[];
  eventOrder(kind: string, id: string): string | null;
  /**
   * allowLate: the provider has confirmed the money arrived (bank webhook, MoMo IPN, admin check),
   * so a late payment still issues the license instead of being dropped as "expired".
   */
  markPaid(orderId: string, now: number, amount: number, transId: string | null, eventKind: string, eventId: string, allowLate?: boolean): MarkPaid;
  ensureAffiliate(ownerHash: string, email: string | null, now: number): { code: string };
  affiliateOfCode(code: string): { code: string; ownerHash: string; email: string | null } | null;
  recordVisit(code: string, visitorHash: string, now: number): boolean;
  affiliateStats(code: string, now: number): AffiliateStats;
  listAffiliates(now: number): AffiliateAdminRow[];
  approveAffiliate(code: string, now: number): { count: number; amount: number };
  /** Refund a paid order: its licence stops working and an unpaid referral commission is voided. */
  refundOrder(orderId: string): boolean;
};

/**
 * Kho đơn hàng mà handler dùng. Mọi phương thức trả Promise để SQLite (local) và Postgres (production)
 * thay được cho nhau. `insertOrder` ném `CryptoAmountTaken` khi số token đã có đơn khác giữ.
 */
export type PayStore = { [K in keyof SyncStore]: (...args: Parameters<SyncStore[K]>) => Promise<ReturnType<SyncStore[K]>> } & {
  readonly kind: "sqlite" | "postgres";
};

/** Hai đơn tiền mã hóa không được trùng số token; báo để handler báo giá lại. */
export class CryptoAmountTaken extends Error {
  constructor() {
    super("crypto amount already taken");
    this.name = "CryptoAmountTaken";
  }
}

export type AffiliateStats = {
  visits: number;
  ordersPending: number;
  ordersPaid: number;
  commissionAccrued: number;
  commissionApproved: number;
};

type AffiliateAdminRow = AffiliateStats & { code: string; email: string | null; createdAt: number };

export function hashKey(key: string): string {
  return createHash("sha256").update(key).digest("hex");
}

// New web orders already have a verifier. Preserve pre-existing pending
// orders without assigning them a receipt or granting access by order ID.
export function settlementKey(order: OrderRow): { licenseKey: string | null; hash: string } {
  if (order.licenseHash) return { licenseKey: null, hash: order.licenseHash };
  const licenseKey = newLicenseKey();
  return { licenseKey, hash: hashKey(licenseKey) };
}

export function newLicenseKey(): string {
  return `bt_${randomBytes(24).toString("base64url")}`;
}

function storedMethod(value: string): PayMethod {
  if (value === "qr" || value === "bank" || value === "crypto") return value;
  return "wallet";
}

function rateSource(value: string | null): "live" | "config" | null {
  if (value === "live" || value === "config") return value;
  return null;
}

export function fromSql(row: SqlOrder, now: number): OrderRow {
  const expired = row.status === "pending" && now > row.expires_at;
  return {
    orderId: row.order_id,
    requestId: row.request_id,
    email: row.email,
    plan: row.plan === "year" ? "year" : "month",
    tier: storedTier(row.tier),
    method: storedMethod(row.method),
    amount: row.amount,
    transferCode: row.transfer_code,
    status: row.status === "paid" ? "paid" : row.status === "refunded" ? "refunded" : expired || row.status === "expired" ? "expired" : "pending",
    createdAt: row.created_at,
    expiresAt: row.expires_at,
    paidAt: row.paid_at,
    momoTransId: row.momo_trans_id,
    licenseKey: row.license_key,
    licenseHash: row.license_hash,
    payUrl: row.pay_url ?? "",
    deeplink: row.deeplink ?? "",
    qrCodeUrl: row.qr_code_url ?? "",
    cryptoChain: row.crypto_chain,
    cryptoAsset: row.crypto_asset,
    cryptoUnits: row.crypto_units,
    cryptoRate: row.crypto_rate,
    cryptoSuffix: row.crypto_suffix,
    cryptoSource: rateSource(row.crypto_source),
    cryptoTx: row.crypto_tx,
    refCode: row.ref_code,
    refBps: Number.isInteger(row.ref_bps) ? row.ref_bps : null,
  };
}

/** Nạp node:sqlite khi thật sự cần, nên bản chạy Postgres không phụ thuộc (và không cảnh báo) SQLite. */
function loadSqlite(): typeof SqliteDatabase {
  const sqlite = createRequire(import.meta.url)("node:sqlite") as { DatabaseSync: typeof SqliteDatabase };
  return sqlite.DatabaseSync;
}

export function openStore(dbPath: string): PayStore {
  const sync = openSqlite(dbPath);
  const wrapped = { kind: "sqlite" } as Record<string, unknown>;
  for (const [name, method] of Object.entries(sync)) {
    wrapped[name] = async (...args: unknown[]) => (method as (...input: unknown[]) => unknown)(...args);
  }
  return wrapped as PayStore;
}

function openSqlite(dbPath: string): SyncStore {
  mkdirSync(dirname(dbPath), { recursive: true });
  const db = new (loadSqlite())(dbPath);
  db.exec(`
    CREATE TABLE IF NOT EXISTS orders (
      order_id TEXT PRIMARY KEY,
      request_id TEXT NOT NULL,
      email TEXT NOT NULL,
      plan TEXT NOT NULL,
      method TEXT NOT NULL,
      amount INTEGER NOT NULL,
      transfer_code TEXT NOT NULL UNIQUE,
      status TEXT NOT NULL,
      created_at INTEGER NOT NULL,
      expires_at INTEGER NOT NULL,
      paid_at INTEGER,
      momo_trans_id TEXT,
      license_key TEXT,
      license_hash TEXT
    );
    CREATE TABLE IF NOT EXISTS payment_events (
      event_kind TEXT NOT NULL,
      event_id TEXT NOT NULL,
      order_id TEXT NOT NULL,
      PRIMARY KEY (event_kind, event_id)
    );
    CREATE INDEX IF NOT EXISTS orders_license ON orders (license_hash);
    CREATE TABLE IF NOT EXISTS affiliates (
      code TEXT PRIMARY KEY,
      owner_hash TEXT NOT NULL UNIQUE,
      email TEXT,
      created_at INTEGER NOT NULL
    );
    CREATE TABLE IF NOT EXISTS affiliate_visits (
      code TEXT NOT NULL,
      visitor_hash TEXT NOT NULL,
      created_at INTEGER NOT NULL,
      PRIMARY KEY (code, visitor_hash)
    );
    CREATE TABLE IF NOT EXISTS affiliate_commissions (
      order_id TEXT PRIMARY KEY,
      code TEXT NOT NULL,
      amount INTEGER NOT NULL,
      commission INTEGER NOT NULL,
      status TEXT NOT NULL,
      created_at INTEGER NOT NULL,
      approved_at INTEGER
    );
  `);
  const columns = new Set((db.prepare("PRAGMA table_info(orders)").all() as { name: string }[]).map((column) => column.name));
  const added: [string, string][] = [
    ["pay_url", "TEXT"],
    ["deeplink", "TEXT"],
    ["qr_code_url", "TEXT"],
    ["crypto_chain", "TEXT"],
    ["crypto_asset", "TEXT"],
    ["crypto_units", "TEXT"],
    ["crypto_rate", "INTEGER"],
    ["crypto_suffix", "INTEGER"],
    ["crypto_source", "TEXT"],
    ["crypto_tx", "TEXT"],
    ["ref_code", "TEXT"],
    ["ref_bps", "INTEGER"],
    ["tier", "TEXT NOT NULL DEFAULT 'plus'"],
  ];
  for (const [name, type] of added) {
    if (!columns.has(name)) db.exec(`ALTER TABLE orders ADD COLUMN ${name} ${type}`);
  }

  const insert = db.prepare(`
    INSERT INTO orders (
      order_id, request_id, email, plan, method, amount, transfer_code, status, created_at, expires_at,
      crypto_chain, crypto_asset, crypto_units, crypto_rate, crypto_suffix, crypto_source, ref_code, ref_bps, license_hash, tier
    ) VALUES (?, ?, ?, ?, ?, ?, ?, 'pending', ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);
  const byId = db.prepare("SELECT * FROM orders WHERE order_id = ?");
  const byTransfer = db.prepare("SELECT * FROM orders WHERE transfer_code = ?");
  const byLicense = db.prepare("SELECT * FROM orders WHERE license_hash = ? AND status = 'paid'");
  const refund = db.prepare("UPDATE orders SET status = 'refunded' WHERE order_id = ? AND status = 'paid'");
  const voidCommission = db.prepare("UPDATE affiliate_commissions SET status = 'void' WHERE order_id = ? AND status = 'accrued'");
  const expire = db.prepare("UPDATE orders SET status = 'expired' WHERE order_id = ? AND status = 'pending'");
  const reopen = db.prepare("UPDATE orders SET status = 'pending' WHERE order_id = ? AND status = 'expired'");
  const insertEvent = db.prepare("INSERT INTO payment_events (event_kind, event_id, order_id) VALUES (?, ?, ?)");
  const setMomo = db.prepare("UPDATE orders SET pay_url = ?, deeplink = ?, qr_code_url = ? WHERE order_id = ?");
  const taken = db.prepare(`
    SELECT order_id FROM orders
    WHERE crypto_chain = ? AND crypto_asset = ? AND crypto_units = ? AND order_id != ?
    LIMIT 1
  `);
  const setQuote = db.prepare(`
    UPDATE orders
    SET crypto_chain = ?, crypto_asset = ?, crypto_units = ?, crypto_rate = ?, crypto_suffix = ?, crypto_source = ?
    WHERE order_id = ? AND status = 'pending' AND IFNULL(crypto_tx, '') = ''
  `);
  const setTx = db.prepare("UPDATE orders SET crypto_tx = ? WHERE order_id = ? AND status = 'pending'");
  const pendingCrypto = db.prepare(`
    SELECT * FROM orders
    WHERE method = 'crypto' AND status = 'pending' AND IFNULL(crypto_tx, '') != ''
    ORDER BY created_at ASC
    LIMIT 20
  `);
  const eventOf = db.prepare("SELECT order_id FROM payment_events WHERE event_kind = ? AND event_id = ?");
  const pay = db.prepare(`
    UPDATE orders
    SET status = 'paid', paid_at = ?, momo_trans_id = ?, license_key = ?, license_hash = ?
    WHERE order_id = ? AND status = 'pending'
  `);
  const insertCommission = db.prepare(`
    INSERT INTO affiliate_commissions (order_id, code, amount, commission, status, created_at)
    VALUES (?, ?, ?, ?, 'accrued', ?)
  `);
  const affByOwner = db.prepare("SELECT code, owner_hash, email FROM affiliates WHERE owner_hash = ?");
  const affByCode = db.prepare("SELECT code, owner_hash, email FROM affiliates WHERE code = ?");
  const insertAff = db.prepare("INSERT INTO affiliates (code, owner_hash, email, created_at) VALUES (?, ?, ?, ?)");
  const setAffEmail = db.prepare("UPDATE affiliates SET email = ? WHERE owner_hash = ? AND (email IS NULL OR email = '')");
  const insertVisit = db.prepare("INSERT INTO affiliate_visits (code, visitor_hash, created_at) VALUES (?, ?, ?)");
  const countVisits = db.prepare("SELECT COUNT(*) AS n FROM affiliate_visits WHERE code = ?");
  const countPending = db.prepare("SELECT COUNT(*) AS n FROM orders WHERE ref_code = ? AND status = 'pending' AND expires_at >= ?");
  const countPaid = db.prepare("SELECT COUNT(*) AS n FROM orders WHERE ref_code = ? AND status = 'paid'");
  const sumCommission = db.prepare("SELECT COALESCE(SUM(commission), 0) AS n FROM affiliate_commissions WHERE code = ? AND status = ?");
  const listAff = db.prepare("SELECT code, email, created_at FROM affiliates ORDER BY created_at ASC");
  const approve = db.prepare("UPDATE affiliate_commissions SET status = 'approved', approved_at = ? WHERE code = ? AND status = 'accrued'");

  function read(stmt: { get: (...args: string[]) => unknown }, key: string, now: number): OrderRow | null {
    const row = stmt.get(key) as SqlOrder | undefined;
    if (!row) return null;
    const order = fromSql(row, now);
    if (order.status === "expired" && row.status === "pending") expire.run(order.orderId);
    return order;
  }

  return {
    insertOrder(row) {
      insert.run(
        row.orderId,
        row.requestId,
        row.email,
        row.plan,
        row.method,
        row.amount,
        row.transferCode,
        row.createdAt,
        row.expiresAt,
        row.cryptoChain,
        row.cryptoAsset,
        row.cryptoUnits,
        row.cryptoRate,
        row.cryptoSuffix,
        row.cryptoSource,
        row.refCode,
        row.refBps,
        row.licenseHash,
        row.tier,
      );
    },
    getOrder(orderId, now) {
      return read(byId, orderId, now);
    },
    getByTransfer(code, now) {
      return read(byTransfer, code, now);
    },
    getByLicense(hash) {
      const row = byLicense.get(hash) as SqlOrder | undefined;
      return row ? fromSql(row, row.paid_at ?? 0) : null;
    },
    setMomo(orderId, payUrl, deeplink, qrCodeUrl) {
      setMomo.run(payUrl, deeplink, qrCodeUrl, orderId);
    },
    cryptoTaken(chain, asset, units, exceptId) {
      return taken.get(chain, asset, units, exceptId) !== undefined;
    },
    setCryptoQuote(orderId, quote) {
      db.exec("BEGIN IMMEDIATE");
      try {
        const current = byId.get(orderId) as SqlOrder | undefined;
        if (!current || current.status !== "pending" || (current.crypto_tx ?? "") !== "") {
          db.exec("ROLLBACK");
          return false;
        }
        if (taken.get(quote.chain, quote.asset, quote.units, orderId) !== undefined) {
          db.exec("ROLLBACK");
          return false;
        }
        const result = setQuote.run(quote.chain, quote.asset, quote.units, quote.rate, quote.suffix, quote.source, orderId) as { changes: number };
        if (!result.changes) {
          db.exec("ROLLBACK");
          return false;
        }
        db.exec("COMMIT");
        return true;
      } catch (error) {
        try {
          db.exec("ROLLBACK");
        } catch {
          /* already closed */
        }
        throw error;
      }
    },
    setCryptoTx(orderId, tx) {
      setTx.run(tx, orderId);
    },
    listPendingCrypto(now) {
      return (pendingCrypto.all() as SqlOrder[]).map((row) => {
        const order = fromSql(row, now);
        if (order.status === "expired" && row.status === "pending") expire.run(order.orderId);
        return order;
      }).filter((order) => order.status === "pending" && order.cryptoTx);
    },
    eventOrder(kind, id) {
      const row = eventOf.get(kind, id) as { order_id: string } | undefined;
      return row?.order_id ?? null;
    },
    refundOrder(orderId) {
      db.exec("BEGIN IMMEDIATE");
      try {
        const changed = refund.run(orderId) as { changes: number };
        if (changed.changes) voidCommission.run(orderId);
        db.exec("COMMIT");
        return changed.changes > 0;
      } catch (error) {
        db.exec("ROLLBACK");
        throw error;
      }
    },
    markPaid(orderId, now, amount, transId, eventKind, eventId, allowLate = false) {
      db.exec("BEGIN IMMEDIATE");
      try {
        const current = byId.get(orderId) as SqlOrder | undefined;
        if (!current) {
          db.exec("ROLLBACK");
          return { ok: false, error: "not_found" };
        }
        const order = fromSql(current, now);
        if (order.amount !== amount) {
          db.exec("ROLLBACK");
          return { ok: false, error: "amount" };
        }
        if (order.status === "paid" && (order.licenseHash || order.licenseKey)) {
          db.exec("ROLLBACK");
          const term = order.plan === "year" ? 365 : 30;
          return { ok: true, applied: false, licenseKey: order.licenseKey, expiresAt: (order.paidAt ?? now) + term * 86_400_000 };
        }
        if (allowLate && current.status === "expired") reopen.run(orderId);
        else if (!allowLate && (order.status === "expired" || now > order.expiresAt)) {
          expire.run(orderId);
          db.exec("COMMIT");
          return { ok: false, error: "expired" };
        }
        try {
          insertEvent.run(eventKind, eventId, orderId);
        } catch {
          db.exec("ROLLBACK");
          return { ok: false, error: "duplicate" };
        }
        const { licenseKey, hash } = settlementKey(order);
        const result = pay.run(now, transId, licenseKey, hash, orderId) as { changes: number };
        if (!result.changes) {
          db.exec("ROLLBACK");
          return { ok: false, error: "duplicate" };
        }
        if (order.refCode && order.refBps && order.refBps > 0) {
          const commission = Math.floor(order.amount * order.refBps / 10_000);
          insertCommission.run(order.orderId, order.refCode, order.amount, commission, now);
        }
        db.exec("COMMIT");
        const term = order.plan === "year" ? 365 : 30;
        return { ok: true, applied: true, licenseKey, expiresAt: now + term * 86_400_000 };
      } catch (error) {
        try {
          db.exec("ROLLBACK");
        } catch {
          /* already closed */
        }
        throw error;
      }
    },
    ensureAffiliate(ownerHash, email, now) {
      const existing = affByOwner.get(ownerHash) as { code: string } | undefined;
      if (existing) {
        if (email) setAffEmail.run(email, ownerHash);
        return { code: existing.code };
      }
      for (let attempt = 0; attempt < 5; attempt += 1) {
        const code = newAffiliateCode();
        try {
          insertAff.run(code, ownerHash, email, now);
          return { code };
        } catch {
          const again = affByOwner.get(ownerHash) as { code: string } | undefined;
          if (again) return { code: again.code };
        }
      }
      throw new Error("affiliate code");
    },
    affiliateOfCode(code) {
      const row = affByCode.get(code) as { code: string; owner_hash: string; email: string | null } | undefined;
      if (!row) return null;
      return { code: row.code, ownerHash: row.owner_hash, email: row.email };
    },
    recordVisit(code, visitorHash, now) {
      try {
        const result = insertVisit.run(code, visitorHash, now) as { changes: number };
        return result.changes > 0;
      } catch {
        return false;
      }
    },
    affiliateStats(code, now) {
      return readStats(code, now);
    },
    listAffiliates(now) {
      return (listAff.all() as { code: string; email: string | null; created_at: number }[]).map((row) => ({
        code: row.code,
        email: row.email,
        createdAt: row.created_at,
        ...readStats(row.code, now),
      }));
    },
    approveAffiliate(code, now) {
      const accrued = Number((sumCommission.get(code, "accrued") as { n: number }).n);
      const result = approve.run(now, code) as { changes: number };
      return { count: result.changes, amount: result.changes ? accrued : 0 };
    },
  };

  function readStats(code: string, now: number): AffiliateStats {
    return {
      visits: Number((countVisits.get(code) as { n: number }).n),
      ordersPending: Number((countPending.get(code, now) as { n: number }).n),
      ordersPaid: Number((countPaid.get(code) as { n: number }).n),
      commissionAccrued: Number((sumCommission.get(code, "accrued") as { n: number }).n),
      commissionApproved: Number((sumCommission.get(code, "approved") as { n: number }).n),
    };
  }
}

type StoreConfig = { databaseUrl: string; dbPath: string };

const stores = new Map<string, PayStore>();

/** Postgres khi có `databaseUrl`, ngược lại SQLite ở `dbPath`. Mỗi đích một kho trong tiến trình. */
export function storeFor(config: StoreConfig): PayStore {
  const key = config.databaseUrl ? `pg:${config.databaseUrl}` : `sqlite:${config.dbPath}`;
  const existing = stores.get(key);
  if (existing) return existing;
  const opened = config.databaseUrl ? pgStore(sharedClient(config.databaseUrl)) : openStore(config.dbPath);
  stores.set(key, opened);
  return opened;
}

export function licenseHash(key: string): string {
  return hashKey(key);
}
