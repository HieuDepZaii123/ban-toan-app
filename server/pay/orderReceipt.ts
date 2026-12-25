import { createHmac, randomBytes, timingSafeEqual } from "node:crypto";
import type { PayEnv } from "./env.ts";
import { licenseHash, type OrderRow, type PayStore } from "./store.ts";

const ACCESS_SECONDS = 48 * 60 * 60;

// The public order number travels through the payment provider. The independent
// random receipt never goes in a URL, a response body, a log or the database.
function cookieName(orderId: string, secure: boolean): string {
  return (secure ? "__Host-" : "") + "bt-order-" + orderId;
}

function secureCookie(request: Request, env: PayEnv): boolean {
  return env.live || env.publicBaseUrl.startsWith("https:") || new URL(request.url).protocol === "https:";
}

// Reserve a verifier before payment. Only the paid row authorizes Premium.
// Reconstruct the key for the owner instead of retaining a plaintext key.
function keyFor(orderId: string, receipt: Buffer): string {
  const mac = createHmac("sha256", receipt).update("ban-toan/premium/v1/" + orderId).digest();
  return "bt_" + mac.subarray(0, 24).toString("base64url");
}

export function reserveReceipt(request: Request, env: PayEnv, orderId: string) {
  const receipt = randomBytes(32);
  const secure = secureCookie(request, env);
  const name = cookieName(orderId, secure);
  return {
    hash: licenseHash(keyFor(orderId, receipt)),
    cookie: `${name}=${receipt.toString("hex")}; Path=${secure ? "/" : "/api/premium"}; Max-Age=${ACCESS_SECONDS}; HttpOnly; SameSite=Lax${secure ? "; Secure" : ""}`,
  };
}

export function sameSiteRequest(request: Request): boolean {
  const site = request.headers.get("sec-fetch-site");
  if (site && site !== "same-origin" && site !== "none") return false;
  // Older browsers and some proxies omit Fetch Metadata. If an Origin is
  // provided, it must describe the app serving this request.
  const origin = request.headers.get("origin");
  return origin === null || origin === new URL(request.url).origin;
}

export async function ownedOrder(request: Request, env: PayEnv, store: PayStore, orderId: string): Promise<OrderRow | null> {
  if (!/^BT[0-9a-f]{32}$/.test(orderId) || !sameSiteRequest(request)) return null;
  const prefix = cookieName(orderId, secureCookie(request, env)) + "=";
  const matches = (request.headers.get("cookie") ?? "").split(";").map(part => part.trim()).filter(part => part.startsWith(prefix));
  const value = matches[0]?.slice(prefix.length);
  if (matches.length !== 1 || !value || !/^[0-9a-f]{64}$/.test(value)) return null;
  const now = env.now();
  const order = await store.getOrder(orderId, now);
  if (!order || !order.licenseHash || !/^[0-9a-f]{64}$/.test(order.licenseHash)) return null;
  const age = now - order.createdAt;
  if (!Number.isFinite(age) || age < 0 || age >= ACCESS_SECONDS * 1000) return null;
  const key = keyFor(orderId, Buffer.from(value, "hex"));
  if (!timingSafeEqual(Buffer.from(licenseHash(key), "hex"), Buffer.from(order.licenseHash, "hex"))) return null;
  return { ...order, licenseKey: order.status === "paid" ? key : null };
}
