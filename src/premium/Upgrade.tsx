import { useEffect, useState } from "react";
import { topics } from "../content/catalog.ts";
import { chainChoices, type CryptoChainId } from "./cryptoChoices.ts";
import { ChainPicker, CryptoPay, type CryptoCheck, type CryptoView } from "./CryptoPay.tsx";
import { checkoutRef } from "../lib/referral.ts";
import { A } from "../lib/route.tsx";
import { useRoute } from "../lib/useRoute.ts";
import { t } from "../lib/text.ts";
import { useLang } from "../ui/useLang.ts";
import { activateLicense, LICENSE_KEY, usePremium } from "./license.ts";
import { expiredOrderNote } from "./orderNote.ts";
import { yearSavings } from "./savings.ts";
import { REFUND_DAYS } from "./terms.ts";
import { tierName, type TierId } from "./tiers.ts";
import { track } from "../lib/usage.ts";
import { TrialOffer } from "./TrialOffer.tsx";

type PlanId = "month" | "year";
type PayMethod = "wallet" | "qr" | "bank" | "crypto";

type Plans = {
  sample: boolean;
  lockContent: boolean;
  plans: { id: PlanId; amount: number; days: number }[];
  /** Mọi gói và giá. Máy chủ cũ không gửi: chỉ có Plus. */
  tiers?: { id: TierId; name: string; sellable: boolean; plans: { id: PlanId; amount: number; days: number }[] }[];
  bank?: { sample: boolean };
  crypto?: { chains: { id: string; sample: boolean }[] };
  /** Methods and networks that can take real money; older servers send nothing, meaning all open. */
  open?: { wallet: boolean; qr: boolean; bank: boolean; crypto: Record<string, boolean> };
};

type BankView = {
  sample: boolean;
  bin: string;
  bankName: string;
  accountNo: string;
  accountName: string;
  amount: number;
  content: string;
  vietqr: string;
  qrDataUrl: string;
};

type OrderView = {
  orderId: string;
  plan: PlanId;
  method: PayMethod;
  amount: number;
  status: "pending" | "paid" | "expired" | "refunded";
  transferCode: string;
  expiresAt: number;
  licenseKey: string | null;
  premiumUntil: number | null;
  payUrl?: string;
  deeplink?: string;
  qrCodeUrl?: string;
  momoQrDataUrl?: string;
  momoError?: string;
  bank?: BankView;
  crypto?: CryptoView;
  cryptoCheck?: CryptoCheck;
  error?: string;
};


function vnd(amount: number): string {
  return `${amount.toLocaleString("vi-VN")} đ`;
}

function left(expiresAt: number): string {
  const ms = expiresAt - Date.now();
  if (ms <= 0) return "0:00";
  const total = Math.ceil(ms / 1000);
  const minutes = Math.floor(total / 60);
  const seconds = total % 60;
  return `${minutes}:${String(seconds).padStart(2, "0")}`;
}

export function Upgrade() {
  const lang = useLang();
  const { search, go } = useRoute();
  const orderId = new URLSearchParams(search).get("orderId") ?? "";
  const [buyer, setBuyer] = useState<"" | "adult" | "teen" | "child">("");
  const [plans, setPlans] = useState<Plans | null>(null);
  const [loadError, setLoadError] = useState(false);
  const [email, setEmail] = useState("");
  const [agreed, setAgreed] = useState(false);
  const [plan, setPlan] = useState<PlanId>("month");
  const [tier, setTier] = useState<TierId>(() => {
    const asked = new URLSearchParams(search).get("goi");
    return asked === "pro" || asked === "premium" || asked === "teacher" ? asked : "plus";
  });
  const [method, setMethod] = useState<PayMethod>("wallet");
  const [chain, setChain] = useState<CryptoChainId>("tron-usdt");
  const [busy, setBusy] = useState(false);
  const [formError, setFormError] = useState("");
  useEffect(() => {
    document.title = lang === "en" ? "Upgrade · Bàn Toán" : "Nâng cấp · Bàn Toán";
  }, [lang]);
  const current = usePremium();
  useEffect(() => {
    if (!orderId) track({ event: "plan_view", tier: current.kind === "active" ? current.tier : "free" });
    // Một lần mỗi lần mở trang, không đếm lại khi trạng thái mã đổi.
  }, [orderId]);

  useEffect(() => {
    let live = true;
    void fetch("/api/premium/plans").then(async (res) => {
      if (!live) return;
      if (!res.ok) {
        setLoadError(true);
        return;
      }
      const loaded = await res.json() as Plans;
      setPlans(loaded);
      if (loaded.open) {
        const first = (["wallet", "qr", "bank", "crypto"] as const).find((id) => id === "crypto"
          ? Object.values(loaded.open?.crypto ?? {}).some(Boolean)
          : loaded.open?.[id]);
        if (first) setMethod(first);
        const chainOpen = Object.entries(loaded.open.crypto).find(([, ok]) => ok)?.[0];
        if (chainOpen) setChain(chainOpen as CryptoChainId);
      }
    }).catch(() => {
      if (live) setLoadError(true);
    });
    return () => {
      live = false;
    };
  }, []);

  async function submit(): Promise<void> {
    if (!mayBuy) return;
    track({ event: "checkout", tier, plan, method });
    setFormError("");
    setBusy(true);
    try {
      const res = await fetch("/api/premium/create", {
        method: "POST", cache: "no-store", credentials: "same-origin", redirect: "error",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ buyer, email, plan, tier, method, chain: method === "crypto" ? chain : undefined, ...checkoutRef() }),
      });
      const body = await res.json() as OrderView & { message?: string };
      if (!res.ok || !body.orderId) {
        setFormError(body.message || t(lang, "Chưa tạo được đơn.", "The order was not created."));
        return;
      }
      // Check the browser can send its receipt before showing any payment links.
      // A blocked cookie must be visible before the buyer sends money.
      go(`/nang-cap?orderId=${encodeURIComponent(body.orderId)}`);
    } catch {
      setFormError(t(lang, "Không nối được máy chủ thanh toán.", "The payment server did not answer."));
    } finally {
      setBusy(false);
    }
  }

  const open = plans?.open;
  const methodOpen = (id: PayMethod): boolean => !open || (id === "crypto" ? Object.values(open.crypto).some(Boolean) : open[id]);
  const chainOpen = (id: string): boolean => !open || open.crypto[id] === true;
  const nothingOpen = !!open && !(["wallet", "qr", "bank", "crypto"] as const).some(methodOpen);
  const canPay = methodOpen(method) && (method !== "crypto" || chainOpen(chain));
  const mayBuy = buyer === "adult" || (buyer === "teen" && method !== "crypto");
  // Đổi khỏi tiền mã hóa khi người mua dưới 18 tuổi.
  const otherMethod = (["wallet", "qr", "bank"] as const).find(methodOpen) ?? "wallet";
  // Giá theo gói đang chọn; máy chủ cũ không gửi danh sách gói thì dùng giá Plus.
  const tierPlans = plans?.tiers?.find((item) => item.id === tier && item.sellable)?.plans ?? plans?.plans;
  const month = tierPlans?.find((item) => item.id === "month");
  const year = tierPlans?.find((item) => item.id === "year");
  return (
    <div className="desk">
      <a className="skip" href="#content">{t(lang, "Vào nội dung", "Skip to content")}</a>
      <header className="bar">
        <A className="brand" href="/">Bàn Toán</A>
        <A className="back" href="/">{t(lang, "Về bàn", "Back to the desk")}</A>
      </header>
      <main id="content" className="pay">
        <p className="kicker">{tierName(tier)}</p>
        <h1>{t(lang, "Nâng cấp Bàn Toán", "Upgrade Bàn Toán")}</h1>
        <p className="lead">
          {t(
            lang,
            "Học cách tư duy, phân tích và giải quyết vấn đề bằng toán học. Các gói trả phí thêm đề thi thử và lịch ôn câu sai để bạn đi xa hơn trên đúng tinh thần ấy.",
            "Learn to think, analyse and solve problems with maths. The paid plans add mock exams and scheduled review of missed questions to take you further in the same spirit.",
          )}
        </p>
        {!orderId ? <TrialOffer picked={tier} onPick={(id) => { setTier(id); track({ event: "plan_pick", tier: id, plan }); }} /> : null}
        <TierLadder tiers={plans?.tiers} picked={tier} onPick={(id) => { setTier(id); track({ event: "plan_pick", tier: id, plan }); }} />
        <PriceQuestion />
        <ExamHighlight />
        <ComparePlans />
        <PremiumBenefits />
        <p className="pay-note">
          {month && year
            ? t(
              lang,
              `${vnd(month.amount)} cho ${month.days} ngày, ${vnd(year.amount)} cho ${year.days} ngày. `,
              `${vnd(month.amount)} for ${month.days} days, ${vnd(year.amount)} for ${year.days} days. `,
            )
            : null}
          {t(
            lang,
            "Không tự gia hạn. Trả bằng MoMo, VietQR, chuyển khoản hoặc USDT/USDC. Mọi bài học, luyện tập và trợ lý 8 câu mỗi ngày vẫn miễn phí.",
            "Never renews automatically. Pay with MoMo, VietQR, bank transfer or USDT/USDC. All lessons, practice and 8 tutor questions a day stay free.",
          )}
          {" "}
          <A href="/chinh-sach">{t(lang, `Hoàn tiền trong ${REFUND_DAYS} ngày`, `Refund within ${REFUND_DAYS} days`)}</A>
          {" · "}
          <A href="/gioi-thieu-ban-be">{t(lang, "Giới thiệu bạn bè", "Refer a friend")}</A>
        </p>
        <LicenseBox />
        {!orderId && <p className="pay-note">{t(lang, "Mở lại đơn bằng trình duyệt này trong 48 giờ và giữ cookie cho tới khi đã chép mã. Mã gói dùng được suốt thời hạn gói.", "Keep cookies enabled and reopen your order in this browser within 48 hours to copy the key. The key lasts for the full plan term.")}</p>}
        {loadError ? <p className="empty">{t(lang, "Không tải được bảng giá.", "The price list did not load.")}</p> : null}
        {!orderId ? (
          <form
            className="pay"
            onSubmit={(event) => {
              event.preventDefault();
              void submit();
            }}
          >
            <div className="pay-grid two" role="radiogroup" aria-label={t(lang, "Gói", "Plan")}>
              <PlanCard id="month" title={t(lang, "Một tháng", "One month")} days={month?.days ?? 30} amount={month?.amount} sample={plans?.sample === true} on={plan === "month"} onPick={() => { setPlan("month"); track({ event: "plan_pick", tier, plan: "month" }); }} />
              <PlanCard id="year" title={t(lang, "Một năm", "One year")} days={year?.days ?? 365} amount={year?.amount} sample={plans?.sample === true} savings={month && year ? yearSavings(month.amount, year.amount) : null} on={plan === "year"} onPick={() => { setPlan("year"); track({ event: "plan_pick", tier, plan: "year" }); }} />
            </div>
            <label className="pay-row">
              <span>{t(lang, "Email", "Email")}</span>
              <input
                type="email"
                required
                autoComplete="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                aria-label={t(lang, "Email nhận quyền Plus", "Email for the Plus license")}
              />
            </label>
            <fieldset className="pay-buyer">
              <legend>{t(lang, "Ai đang mua?", "Who is buying?")}</legend>
              <label>
                <input type="radio" name="buyer" required checked={buyer === "adult"} onChange={() => setBuyer("adult")} />
                <span>{t(lang, "Tôi từ 18 tuổi trở lên (mua cho mình hoặc cho con)", "I am 18 or older (buying for myself or for my child)")}</span>
              </label>
              <label>
                <input type="radio" name="buyer" checked={buyer === "teen"} onChange={() => { setBuyer("teen"); if (method === "crypto") setMethod(otherMethod); }} />
                <span>{t(lang, "Tôi từ 16 đến dưới 18 tuổi, cha mẹ hoặc người giám hộ đã đồng ý", "I am 16 or 17 and a parent or guardian has agreed")}</span>
              </label>
              <label>
                <input type="radio" name="buyer" checked={buyer === "child"} onChange={() => { setBuyer("child"); if (method === "crypto") setMethod(otherMethod); }} />
                <span>{t(lang, "Tôi dưới 16 tuổi", "I am under 16")}</span>
              </label>
              {buyer === "child" ? (
                <p className="pay-warn" role="status">
                  {t(lang, "Bạn chưa tự mua được. Hãy đưa máy cho cha mẹ hoặc người giám hộ để họ mua giúp, hoặc gửi họ địa chỉ trang này. Mọi bài học và bài luyện vẫn miễn phí.", "You cannot buy this yourself yet. Hand the device to a parent or guardian so they can buy it, or send them this page. All lessons and practice stay free.")}
                </p>
              ) : null}
            </fieldset>
            <label className="pay-consent">
              <input type="checkbox" required checked={agreed} onChange={(event) => setAgreed(event.target.checked)} />
              <span>
                {t(lang, "Tôi đã đọc ", "I have read the ")}
                <A href="/chinh-sach">{t(lang, "chính sách và điều kiện hoàn tiền", "policy and refund terms")}</A>
              </span>
            </label>
            <div className="pay-grid methods" role="radiogroup" aria-label={t(lang, "Cách thanh toán", "Payment method")}>
              <MethodCard
                id="wallet"
                on={method === "wallet"}
                closed={!methodOpen("wallet")}
                title={t(lang, "Ví MoMo", "MoMo wallet")}
                body={t(lang, "Mở app MoMo hoặc trang thanh toán. Xác nhận tự động khi MoMo báo IPN.", "Open the MoMo app or the payment page. Access turns on when MoMo sends the IPN.")}
                onPick={() => setMethod("wallet")}
              />
              <MethodCard
                id="qr"
                on={method === "qr"}
                closed={!methodOpen("qr")}
                title={t(lang, "Quét QR", "Scan a QR")}
                body={plans?.bank?.sample
                  ? t(lang, "Mã QR MoMo ngay trên trang, kèm VietQR chuyển khoản vào tài khoản mẫu.", "A MoMo QR on this page, plus a VietQR for the sample bank account.")
                  : t(lang, "Mã QR MoMo ngay trên trang, kèm VietQR chuyển khoản.", "A MoMo QR on this page, plus a VietQR transfer.")}
                onPick={() => setMethod("qr")}
              />
              <MethodCard
                id="bank"
                on={method === "bank"}
                closed={!methodOpen("bank")}
                title={t(lang, "Chuyển khoản ngân hàng", "Bank transfer")}
                body={t(lang, "Số tài khoản, số tiền và nội dung chuyển khoản riêng của đơn. Đơn chờ 15 phút.", "Account number, amount, and a transfer note unique to this order. The order waits 15 minutes.")}
                onPick={() => setMethod("bank")}
              />
              <MethodCard
                id="crypto"
                on={method === "crypto"}
                closed={!methodOpen("crypto") || buyer === "teen" || buyer === "child"}
                title={t(lang, "Tiền mã hóa (ngoài Việt Nam)", "Crypto (outside Vietnam)")}
                body={t(lang, "Dành cho người mua ở nước ngoài: USDT hoặc USDC chuyển thẳng vào ví của Bàn Toán. Ở Việt Nam hãy dùng MoMo hoặc chuyển khoản. Đơn chờ 15 phút.", "For buyers outside Vietnam: USDT or USDC sent straight to the Bàn Toán wallet. In Vietnam, use MoMo or a bank transfer. The order waits 15 minutes.")}
                onPick={() => setMethod("crypto")}
              />
            </div>
            {method === "crypto" ? (
              <>
                <ChainPicker
                  name="crypto-chain"
                  value={chain}
                  choices={chainChoices(lang, (plans?.crypto?.chains.map((item) => item.id) ?? ["tron-usdt", "bsc-usdt", "bsc-usdc", "sol-usdc"]).filter(chainOpen))}
                  onPick={(id) => setChain(id as CryptoChainId)}
                />
                {!chainOpen(chain) ? (
                  <p className="pay-warn">{t(lang, "Mạng này chưa nhận thanh toán. Chọn mạng khác.", "This network is not taking payments yet. Pick another one.")}</p>
                ) : plans?.crypto?.chains.find((item) => item.id === chain)?.sample ? (
                  <p className="pay-warn">{t(lang, "Ví nhận của mạng này đang là địa chỉ MẪU.", "The receiving wallet for this network is still a SAMPLE address.")}</p>
                ) : null}
              </>
            ) : null}
            {nothingOpen ? (
              <p className="pay-warn" role="status">{t(lang, "Thanh toán đang được thiết lập và chưa nhận đơn. Bạn vẫn dùng miễn phí mọi bài học, luyện tập và trợ lý 8 câu mỗi ngày.", "Payments are being set up and are not taking orders yet. All lessons, practice and 8 tutor questions a day stay free.")}</p>
            ) : null}
            {formError ? <p className="pay-warn" role="alert">{formError}</p> : null}
            <button className="pay-btn" type="submit" disabled={busy || !plans || !agreed || !canPay || !mayBuy}>
              {busy ? t(lang, "Đang tạo đơn…", "Creating the order…") : t(lang, "Tạo đơn thanh toán", "Create the payment")}
            </button>
          </form>
        ) : (
          <CheckoutStatus key={orderId} orderId={orderId} />
        )}
      </main>
    </div>
  );
}

function PlanCard({ id, title, days, amount, sample, savings, on, onPick }: {
  id: PlanId;
  title: string;
  days: number;
  amount: number | undefined;
  sample: boolean;
  savings?: { saved: number; percent: number } | null;
  on: boolean;
  onPick: () => void;
}) {
  const lang = useLang();
  return (
    <label className={`pay-card${on ? " is-on" : ""}`}>
      <span className="pay-row">
        <input type="radio" name="plan" value={id} checked={on} onChange={onPick} />
        <b>{title}</b>
      </span>
      <span className="pay-price">{amount === undefined ? "…" : vnd(amount)}</span>
      <small>{sample ? t(lang, `${days} ngày · giá mẫu`, `${days} days · sample price`) : t(lang, `${days} ngày`, `${days} days`)}</small>
      {savings ? <small>{t(lang, `Tiết kiệm ${vnd(savings.saved)} so với 12 tháng lẻ (${savings.percent}%).`, `Save ${vnd(savings.saved)} against 12 separate months (${savings.percent}%).`)}</small> : null}
    </label>
  );
}

function MethodCard({ id, title, body, on, closed = false, onPick }: { id: PayMethod; title: string; body: string; on: boolean; closed?: boolean; onPick: () => void }) {
  const lang = useLang();
  return (
    <label className={`pay-card${on && !closed ? " is-on" : ""}${closed ? " is-closed" : ""}`}>
      <span className="pay-row">
        <input type="radio" name="method" value={id} checked={on && !closed} disabled={closed} onChange={onPick} />
        <b>{title}</b>
      </span>
      <small>{closed ? t(lang, "Chưa mở: đang thiết lập tài khoản nhận tiền.", "Not open yet: the receiving account is being set up.") : body}</small>
    </label>
  );
}

function CheckoutStatus({ orderId }: { orderId: string }) {
  const lang = useLang();
  const [order, setOrder] = useState<OrderView | null>(null);
  const [orderError, setOrderError] = useState<"access" | "network" | null>(null);
  const [copied, setCopied] = useState("");
  const [tick, setTick] = useState(0);

  useEffect(() => {
    let live = true;
    let timer: number | undefined;
    const pull = async () => {
      try {
        const res = await fetch(`/api/premium/status?orderId=${encodeURIComponent(orderId)}`, {
          cache: "no-store", credentials: "same-origin", redirect: "error",
        });
        if (!live) return;
        if ([400, 401, 403, 404].includes(res.status)) {
          setOrder(null);
          setOrderError("access");
          return;
        }
        if (!res.ok) throw new Error("status");
        const next = await res.json() as OrderView;
        if (!live) return;
        if (next.orderId !== orderId) {
          setOrder(null);
          setOrderError("access");
          return;
        }
        setOrder(next);
        setOrderError(null);
        if (next.status === "paid" && next.licenseKey) {
          try {
            localStorage.setItem(LICENSE_KEY, next.licenseKey);
            window.dispatchEvent(new Event("ban-toan-premium"));
          } catch {
            // Keep the returned key visible so the buyer can copy it.
          }
        }
        if (next.status !== "pending") return;
      } catch {
        if (!live) return;
        setOrderError("network");
      }
      timer = window.setTimeout(() => void pull(), 3000);
    };
    void pull();
    return () => {
      live = false;
      window.clearTimeout(timer);
    };
  }, [orderId]);

  useEffect(() => {
    if (!order || order.status !== "pending") return;
    const timer = window.setInterval(() => setTick((value) => value + 1), 1000);
    return () => window.clearInterval(timer);
  }, [order]);

  async function copy(label: string, value: string): Promise<void> {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(label);
    } catch {
      setCopied("");
    }
  }

  const waiting = order?.status === "pending";

  return (
    orderError === "access" ? (
      <section className="pay-card">
        <p role="alert">{t(lang,
          "Không mở được đơn. Hãy bật cookie và dùng đúng trình duyệt đã tạo đơn trong vòng 48 giờ. Nếu đã trả tiền, đừng thanh toán lại. Hãy dùng mã đã lưu hoặc liên hệ hỗ trợ.",
          "This order could not be opened. Allow cookies and use the original browser within 48 hours. If you already paid, do not pay again. Use your saved key or contact support.",
        )}</p>
        <A href="/chinh-sach">{t(lang, "Liên hệ hỗ trợ", "Contact support")}</A>
        <A href="/nang-cap">{t(lang, "Về trang Plus", "Back to Plus")}</A>
      </section>
    ) : orderError === "network" ? (
      <p role="status">{t(lang, "Đang kết nối lại để kiểm tra đơn. Đừng thanh toán lần nữa.", "Reconnecting to check the order. Please do not pay again.")}</p>
    ) : order?.orderId === orderId ? (
      <OrderPanel order={order} waiting={waiting} copied={copied} remain={left(order.expiresAt)} beat={tick} onCopy={copy} onReplace={setOrder} />
    ) : (
      <p className="loading">{t(lang, "Đang mở đơn…", "Opening the order…")}</p>
    )
  );
}

function OrderPanel({
  order,
  waiting,
  remain,
  beat,
  copied,
  onCopy,
  onReplace,
}: {
  order: OrderView;
  waiting: boolean;
  remain: string;
  beat: number;
  copied: string;
  onCopy: (label: string, value: string) => Promise<void>;
  onReplace: (order: OrderView) => void;
}) {
  const lang = useLang();
  if (order.status === "refunded") {
    return <p role="status">{t(lang, "Đơn đã hoàn tiền. Mã của đơn này đã ngừng hoạt động.", "Refunded. This key is no longer active.")}</p>;
  }
  return (
    <section className="pay" aria-live="polite">
      <p className="status" role="status" data-beat={beat}>
        {order.status === "paid"
          ? t(lang, "Đã thanh toán. Quyền Plus đã bật.", "Paid. Plus is on.")
          : order.status === "expired"
            ? t(lang, "Đơn đã hết hạn sau 15 phút.", "The order expired after 15 minutes.")
            : t(lang, `Đang chờ thanh toán · còn ${remain}`, `Waiting for payment · ${remain} left`)}
      </p>
      <p className="pay-note">{t(lang, `Số tiền ${vnd(order.amount)} do server tính. Mã đơn ${order.orderId}.`, `Amount ${vnd(order.amount)} was set by the server. Order ${order.orderId}.`)}</p>
      {order.status === "paid" && order.licenseKey ? (
        <p className="pay-card">
          <b>{t(lang, "Mã kích hoạt", "License key")}</b>
          <code>{order.licenseKey}</code>
          <small>{t(lang, "Chép mã này lại. Trên máy khác, nhập mã ở ô «Đã có mã gói?» trên trang này.", "Copy this key. On another device, enter it in the “Already have a key?” box on this page.")}</small>
          <small>{t(lang, "Để không phải giữ mã:", "To avoid keeping the key:")} <A href="/tai-khoan">{t(lang, "đăng nhập và gắn mã vào tài khoản", "sign in and link it to an account")}</A>.</small>
        </p>
      ) : null}
      {order.status === "pending" && (
        <>
          {order.method === "wallet" ? <WalletBlock order={order} /> : null}
          {order.method === "crypto" && order.crypto ? (
            <CryptoPay
              orderId={order.orderId}
              status={order.status}
              crypto={order.crypto}
              check={order.cryptoCheck}
              remain={remain}
              copied={copied}
              onCopy={onCopy}
              onUpdated={(next) => { if (next.orderId === order.orderId) onReplace(next as OrderView); }}
            />
          ) : null}
          {order.method === "qr" || order.method === "bank" ? <QrBlock order={order} /> : null}
          {order.bank && (order.method === "bank" || order.method === "qr") ? (
            <BankBlock order={order} bank={order.bank} copied={copied} onCopy={onCopy} />
          ) : null}
        </>
      )}
      {waiting ? <p className="pay-note">{t(lang, "Trang tự cập nhật khi đơn được xác nhận.", "This page updates itself when the order is confirmed.")}</p> : null}
      {order.status === "expired" ? (
        <p className="pay-note">{expiredOrderNote(order.method).text}</p>
      ) : (
        <A href="/nang-cap">{t(lang, "Tạo đơn khác", "Create another order")}</A>
      )}
    </section>
  );
}

function WalletBlock({ order }: { order: OrderView }) {
  const lang = useLang();
  return (
    <section className="pay-card" aria-label={t(lang, "Ví MoMo", "MoMo wallet")}>
      <b>{t(lang, "Ví MoMo", "MoMo wallet")}</b>
      {order.momoError ? <p className="pay-warn">{order.momoError}</p> : null}
      {order.payUrl ? <a className="pay-btn" href={order.payUrl} rel="noreferrer">{t(lang, "Mở trang MoMo", "Open MoMo")}</a> : null}
      {order.deeplink ? <a href={order.deeplink}>{t(lang, "Mở app MoMo", "Open the MoMo app")}</a> : null}
      {!order.payUrl && !order.momoError ? <p className="pay-note">{t(lang, "Đang chờ liên kết ví.", "Waiting for the wallet link.")}</p> : null}
    </section>
  );
}

function QrBlock({ order }: { order: OrderView }) {
  const lang = useLang();
  return (
    <section className="pay-card" aria-label={t(lang, "Quét QR", "Scan a QR")}>
      <b>{t(lang, "Quét QR", "Scan a QR")}</b>
      {order.momoError ? <p className="pay-warn">{t(lang, `MoMo chưa trả mã: ${order.momoError}`, `MoMo did not return a code: ${order.momoError}`)}</p> : null}
      {order.momoQrDataUrl ? (
        <p>
          <img className="pay-qr" src={order.momoQrDataUrl} alt={t(lang, "Mã QR MoMo", "MoMo QR code")} />
          <small>{t(lang, "Quét bằng app MoMo. MoMo xác nhận qua IPN.", "Scan with the MoMo app. MoMo confirms through the IPN.")}</small>
        </p>
      ) : null}
      {order.bank?.qrDataUrl ? (
        <p>
          <img className="pay-qr" src={order.bank.qrDataUrl} alt={t(lang, "Mã VietQR chuyển khoản", "VietQR transfer code")} />
          <small>{order.bank.sample
            ? t(lang, "VietQR mẫu, quét bằng app ngân hàng. Tiền vào tài khoản cấu hình trên server.", "Sample VietQR, scanned with a banking app. Money goes to the account configured on the server.")
            : t(lang, "Quét bằng app ngân hàng. Tiền vào tài khoản đã cấu hình.", "Scan with a banking app. Money goes to the configured account.")}</small>
        </p>
      ) : null}
    </section>
  );
}

function BankBlock({
  order,
  bank,
  copied,
  onCopy,
}: {
  order: OrderView;
  bank: BankView;
  copied: string;
  onCopy: (label: string, value: string) => Promise<void>;
}) {
  const lang = useLang();
  const rows = [
    [t(lang, "Ngân hàng", "Bank"), bank.bankName],
    [t(lang, "Số tài khoản", "Account"), bank.accountNo],
    [t(lang, "Tên", "Name"), bank.accountName],
    [t(lang, "Số tiền", "Amount"), String(order.amount)],
    [t(lang, "Nội dung", "Note"), bank.content],
  ] as const;
  return (
    <section className="pay-card" aria-label={t(lang, "Chuyển khoản", "Bank transfer")}>
      <b>{t(lang, "Chuyển khoản ngân hàng", "Bank transfer")}</b>
      {bank.sample ? <p className="pay-warn">{t(lang, "Số tài khoản đang là giá trị MẪU, chưa phải tài khoản nhận tiền thật.", "The account number is a SAMPLE. It is not a live account.")}</p> : null}
      {order.method === "bank" && order.payUrl ? <a className="pay-btn" href={order.payUrl} rel="noreferrer">{t(lang, "Hoặc mở ATM MoMo", "Or open MoMo ATM")}</a> : null}
      {rows.map(([label, value]) => (
        <div className="pay-kv" key={label}>
          <span>{label}</span>
          <code>{value}</code>
          <button type="button" className="text-btn" onClick={() => void onCopy(label, value)}>
            {copied === label ? t(lang, "Đã chép", "Copied") : t(lang, "Chép", "Copy")}
          </button>
        </div>
      ))}
      <small>{t(lang, "Nội dung chuyển khoản phải đúng từng ký tự. Webhook đối soát hoặc admin mới kích hoạt đơn.", "The transfer note must match exactly. A reconciliation webhook or an admin activates the order.")}</small>
    </section>
  );
}

/** Phần ôn thi tốt nghiệp THPT, gom lên đầu trang Plus. Chỉ nêu những gì Plus đã có. */
function ExamHighlight() {
  const lang = useLang();
  const items = [
    [t(lang, "Thi thử theo cấu trúc đề tốt nghiệp", "Mock exams in the graduation-exam format"), t(lang, "Ba phần như đề từ năm 2025: 12 câu trắc nghiệm, 4 câu đúng sai, 6 câu trả lời ngắn, 90 phút. Làm bao nhiêu đề cũng được.", "The three parts used since 2025: 12 multiple choice, 4 true/false, 6 short answer, 90 minutes. As many papers as you like."), "/thi-thu"],
    [t(lang, "Đề tập trung chủ đề yếu", "Weak-topic focus papers"), t(lang, "Đề đủ ba phần, 90 phút, nhưng nhiều câu hơn ở ba chủ đề bạn mất điểm nhiều nhất qua các đề đã làm.", "A full three-part, 90-minute paper with more questions from the three topics that cost you the most points so far."), "/thi-thu"],
    [t(lang, "Ôn lỗi sai theo lịch", "Scheduled mistake review"), t(lang, "Câu sai tự quay lại sau 1, 3, 7 và 14 ngày, kèm chủ đề mất điểm nhiều nhất.", "Missed questions come back after 1, 3, 7 and 14 days, with the topics that cost the most points."), "/on-loi-sai"],
    [t(lang, "Biểu đồ tiến bộ", "Progress chart"), t(lang, "Điểm tổng qua 10 đề gần nhất cho biết bạn đang lên hay xuống.", "Total scores across your 10 latest papers show whether you are rising."), "/thi-thu"],
    [t(lang, "In đề làm bằng bút", "Papers to sit with pen and paper"), t(lang, "In đề mới hoặc lưu PDF, đáp án và lời giải ở trang riêng để tự chấm.", "Print a new paper or save a PDF, with the answer key and solutions on separate pages to mark yourself."), "/thi-thu"],
    [t(lang, "Lời giải đầy đủ và chấm bài", "Full solutions and marking"), t(lang, "Sau khi tự thử, xem trọn từng bước. Chấm 40 lượt mỗi ngày, chỉ ra bước sai đầu tiên.", "After trying, see every step. 40 markings a day that point to the first wrong step."), "/cham-bai"],
  ] as const;
  return (
    <section className="pay-exam" aria-labelledby="exam-title">
      <p className="pay-exam-tag">{t(lang, "Nổi bật trong Plus", "Highlighted in Plus")}</p>
      <h2 id="exam-title">{t(lang, "Ôn thi tốt nghiệp THPT", "Revise for the graduation exam")}</h2>
      <ul>
        {items.map(([title, body, href]) => (
          <li key={title}>
            <A href={href}><strong>{title}</strong></A>
            <span>{body}</span>
          </li>
        ))}
      </ul>
      <p className="pay-note">{t(lang, "Đề do Bàn Toán soạn theo cấu trúc đề thi của Bộ GD&ĐT, không phải đề chính thức của Bộ.", "Papers are written by Bàn Toán in the Ministry of Education's exam format. They are not official Ministry papers.")}</p>
    </section>
  );
}

function ComparePlans() {
  const lang = useLang();
  const rows = [
    [t(lang, "Bài học, luyện tập, máy tính", "Lessons, practice, calculator"), t(lang, "Mở", "Open"), t(lang, "Mở", "Open")],
    [t(lang, "Trợ lý", "Tutor"), t(lang, "Gợi ý, 8 câu mỗi ngày", "Hints, 8 questions a day"), t(lang, "Lời giải đầy đủ, kiểm tra bài làm, ảnh đề, 40 câu mỗi ngày", "Full solutions, checking work, photos, 40 questions a day")],
    [t(lang, "Thi thử THPT", "THPT mock exam"), t(lang, "Đề đầu, đủ 90 phút. Bảng điểm từng phần, chủ đề mất điểm và lời giải xem được ngay", "The first paper, full 90 minutes. The score table, topics and solutions stay visible"), t(lang, "Làm thêm đề, không giới hạn. Bảng điểm mỗi đề vẫn xem như đề miễn phí", "Further papers, without a cap. Each paper's score table stays visible, as on the free paper")],
    [t(lang, "Đề tập trung chủ đề yếu", "Weak-topic focus papers"), t(lang, "Xem ba chủ đề mất điểm nhiều nhất", "See your three weakest topics"), t(lang, "Làm đề đủ cấu trúc, nhiều câu hơn ở các chủ đề đó", "Full-format papers with more questions from those topics")],
    [t(lang, "Ôn lỗi sai", "Mistake review"), t(lang, "Câu sai được ghi lại. Lịch ôn thì khóa", "Missed questions are recorded. The review schedule is locked"), t(lang, "Ôn theo lịch 1, 3, 7 và 14 ngày", "Review on days 1, 3, 7 and 14")],
    [t(lang, "Tiến bộ thi thử", "Mock-exam progress"), t(lang, "Bảng điểm các đề đã làm", "Score table for papers sat"), t(lang, "Biểu đồ điểm tổng qua 10 đề gần nhất", "Total-score trend across the 10 latest papers")],
    [t(lang, "Tài liệu ôn tập", "Study notes"), t(lang, "Phần «Ý chính»", "The “Main idea” section"), t(lang, "Đủ bộ, tải PDF và Word", "The full set, PDF and Word downloads")],
    [t(lang, "In đề thi thử", "Printed mock papers"), "—", t(lang, "Đề mới để in hoặc lưu PDF, đáp án và lời giải ở trang riêng", "New papers to print or save as PDF, answer key and solutions on separate pages")],
  ] as const;
  return (
    <section className="pay-compare" aria-labelledby="compare-title">
      <h2 id="compare-title">{t(lang, "Miễn phí và Plus", "Free and Plus")}</h2>
      <table>
        <thead>
          <tr>
            <th>{t(lang, "Việc", "What")}</th>
            <th>{t(lang, "Miễn phí", "Free")}</th>
            <th>Plus</th>
          </tr>
        </thead>
        <tbody>
          {rows.map(([what, free, paid]) => (
            <tr key={what}>
              <th scope="row">{what}</th>
              <td data-label={t(lang, "Miễn phí", "Free")}>{free}</td>
              <td data-label="Plus">{paid}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}

function PremiumBenefits() {
  const packCount = topics.filter((topic) => topic.status === "ready").length;
  const lang = useLang();
  return (
    <section className="pay-benefits" aria-labelledby="benefits-title">
      <h2 id="benefits-title">{t(lang, "Plus gồm", "Plus includes")}</h2>
      <ul>
        <li>
          <b>{t(lang, "Đề thi thử THPT theo cấu trúc mới", "THPT mock exams in the current format")}</b>
          {t(lang,
            ": ba phần như đề thật (12 câu trắc nghiệm, 4 câu Đúng/Sai, 6 câu trả lời ngắn), 90 phút, chấm theo thang điểm của Bộ, xem lại từng câu kèm lời giải. Mỗi đề rút mới từ ngân hàng, làm bao nhiêu đề cũng được.",
            ": the three parts of the real paper (12 multiple choice, 4 true/false, 6 short answer), 90 minutes, scored on the Ministry's scale, with every question reviewable with its solution. Each paper is drawn fresh from the bank, as many as you like.")}
        </li>
        <li>
          <b>{t(lang, "Đề tập trung chủ đề yếu", "Weak-topic focus papers")}</b>
          {t(lang,
            ": sau mỗi đề, Bàn Toán cộng điểm bạn mất theo chủ đề. Đề tập trung giữ đúng cấu trúc đề thật nhưng rút nhiều câu hơn từ ba chủ đề yếu nhất, để bạn luyện đúng chỗ đang mất điểm.",
            ": after each paper, Bàn Toán adds up the points you lost per topic. A focus paper keeps the real structure but draws more questions from your three weakest topics, so you practise where you lose points.")}
          {" "}<A href="/thi-thu">{t(lang, "Làm đề", "Take a paper")}</A>
        </li>
        <li>
          <b>{t(lang, "Bảng điểm của đề đã làm", "Scores for papers you sat")}</b>
          {t(lang, ": đề miễn phí cũng xem điểm từng phần và chủ đề mất điểm. Plus là làm thêm đề, rồi ôn câu sai theo lịch.", ": the free paper also shows the score of each part and the topics that cost points. Plus is further papers, then reviewing missed questions on a schedule.")}
        </li>
        <li>
          <b>{t(lang, "Biểu đồ tiến bộ thi thử", "Mock-exam progress chart")}</b>
          {t(lang, ": theo dõi điểm tổng qua 10 đề gần nhất để biết kết quả đang tăng hay giảm.", ": track total scores across your 10 latest papers to see whether your results are improving.")}
        </li>
        <li>
          <b>{t(lang, `Tài liệu ôn tập ${packCount} chuyên đề`, `Study notes for ${packCount} topics`)}</b>
          {t(lang, ": bài giảng viết, lỗi hay gặp, ví dụ giải từng bước và đề tự luyện có đáp án, đọc trên trang hoặc tải PDF, Word để in.", ": written lecture notes, common mistakes, examples solved step by step and a self-test with answers, to read here or download as PDF or Word.")}
          {" "}<A href="/tai-lieu">{t(lang, "Xem tài liệu", "See the notes")}</A>
        </li>
        <li>
          <b>{t(lang, "In đề thi thử ra giấy", "Print mock papers")}</b>
          {t(lang,
            ": tạo đề mới cùng cấu trúc, trình bày để làm bằng bút như ngày thi, có mã đề, đáp án và lời giải in ở trang riêng. In thẳng hoặc lưu PDF.",
            ": make a new paper in the same format, laid out for pen and paper like exam day, with a paper code and the answer key and solutions on separate pages. Print it or save a PDF.")}
          {" "}<A href="/thi-thu">{t(lang, "Tạo đề", "Make one")}</A>
        </li>
        <li>
          <b>{t(lang, "Kế hoạch ôn lỗi sai", "Mistake review plan")}</b>
          {t(lang, ": câu sai trong đề thi thử tự quay lại sau 1, 3, 7 và 14 ngày, kèm danh sách chủ đề mất điểm nhiều nhất.", ": questions you miss in mock exams come back after 1, 3, 7 and 14 days, with the topics that cost you the most points.")}
          {" "}<A href="/on-loi-sai">{t(lang, "Mở kế hoạch", "Open the plan")}</A>
        </li>
        <li>
          <b>{t(lang, "Bài mẫu rồi tự làm", "Worked example, then on your own")}</b>
          {t(lang,
            ": mỗi dạng toán THPT học qua ba chặng: xem bài mẫu và tự giải thích vì sao có từng bước, làm cùng một câu với bước đầu cho sẵn, rồi tự làm. Bản miễn phí mở ba dạng.",
            ": every THPT problem type in three stages: study a worked example and explain each step, do one together with the first step given, then solve alone. The free version opens three types.")}
          {" "}<A href="/bai-mau">{t(lang, "Học bài mẫu", "Try it")}</A>
        </li>
        <li>
          <b>{t(lang, "Bạn sai vì đâu", "Why you missed it")}</b>
          {t(lang,
            ": khi ôn lỗi sai, bạn tự chọn nguyên nhân (chưa biết cách làm, quên công thức, tính nhầm, đọc vội) và nhận cách sửa đúng nguyên nhân đó. Trang ôn cộng lại xem bạn hay sai vì đâu nhất. Trước khi chọn, bạn nói mình chắc hay đang đoán: chắc mà sai được chỉ ra là chỗ hiểu sai, đoán mà đúng thì câu gặp lại ngày mai.",
            ": in mistake review you name the cause (method, formula, slip, misreading) and get the fix for that cause. The review page adds up which cause comes most often. Before choosing you say whether you are sure or guessing: sure-but-wrong is flagged as a misconception, and a right guess comes back tomorrow.")}
        </li>
        <li>
          <b>{t(lang, "Lời giải đầy đủ", "Full worked solutions")}</b>
          {t(lang, ": sau khi tự thử, xin trợ lý giải trọn từng bước, có đáp số và bước thử lại. Bản miễn phí chỉ gợi ý.", ": after trying, ask the tutor for every step with the final answer and a check. The free tutor gives hints only.")}
        </li>
        <li>
          <b>{t(lang, "Kiểm tra bài làm, 40 lượt chấm mỗi ngày", "Check my work, 40 markings a day")}</b>
          {t(lang,
            ": ghi các bước tự làm, Bàn Toán chỉ ra bước sai đầu tiên, vì sao sai và cách sửa. Bản miễn phí có 3 lượt chấm mỗi tuần để thử trước.",
            ": write your own steps and Bàn Toán points to the first wrong one, why it is wrong and how to fix it. The free version has 3 markings a week to try first.")}
          {" "}<A href="/cham-bai">{t(lang, "Thử chấm", "Try it")}</A>
        </li>
        <li>
          <b>{t(lang, "Chụp ảnh đề bài", "Photo of a problem")}</b>
          {t(lang, ": chụp đề trong sách hay đề thi, trợ lý đọc ảnh rồi giúp bạn giải.", ": photograph a problem from a book or paper and the tutor reads it and helps.")}
        </li>
        <li>
          <b>{t(lang, "Chế độ phụ huynh và báo cáo tuần", "Parent mode and a weekly report")}</b>
          {t(lang,
            ": khóa lời giải đến khi con tự làm, và báo cáo điểm thi thử con gửi cho bố mẹ bằng link. Miễn phí cho mọi người.",
            ": solutions stay locked until your child has tried, and a mock-score report your child sends by link. Free for everyone.")}
          {" "}<A href="/phu-huynh">{t(lang, "Dành cho phụ huynh", "For parents")}</A>
        </li>
        <li>
          <b>{t(lang, "Trợ lý toán 40 câu mỗi ngày", "40 tutor questions a day")}</b>
          {t(lang, " thay vì 8, tính riêng cho mã của bạn.", " instead of 8, counted for your key alone.")}
        </li>
        <li>
          <b>{t(lang, "Dùng trên mọi máy", "Use it on any device")}</b>
          {t(lang, ": nhập mã gói ở trang này trên máy khác.", ": enter the plan key on this page on another device.")}
        </li>
      </ul>
    </section>
  );
}

/** Bốn gói, giá do máy chủ gửi. Gói chưa mở bán ghi «Sắp mở bán» và có nút «Tôi quan tâm» thay cho nút chọn. */
const TIER_LINES: Record<TierId, [string, string]> = {
  plus: ["Đề thi thử không giới hạn, lịch ôn câu sai, lời giải đầy đủ và mọi quyền lợi liệt kê bên dưới.", "Unlimited mock exams, a review schedule for missed questions, full solutions and every benefit listed below."],
  pro: ["Plus, thêm trọn lộ trình riêng từng ngày tới ngày thi (tự lập lại sau mỗi bài), phân tích nhịp làm đề thi thử (phần nào vượt giờ, câu nào ngốn thời gian mà vẫn sai), 60 câu hỏi trợ lý và 60 lượt chấm bài mỗi ngày.", "Plus, with your whole day-by-day path to exam day (re-planned after every set), mock-exam pacing analysis (which part ran over, which questions ate time and still lost points), 60 tutor questions and 60 markings a day."],
  premium: ["Pro, thêm ôn trộn hằng ngày: 8 câu trộn chủ đề, câu đã thuộc quay lại sau 30 và 60 ngày để không quên trước ngày thi. 100 câu hỏi trợ lý và 100 lượt chấm bài mỗi ngày.", "Pro, with a daily mixed review: 8 questions across topics, and learned questions coming back after 30 and 60 days so nothing fades before exam day. 100 tutor questions and 100 markings a day."],
  teacher: ["Plus, thêm in 4 mã đề cho cả lớp trong một lần và sổ điểm gộp mọi bài giao trong một tệp Excel.", "Plus, with 4 paper versions for a class in one print and a gradebook of every assignment in one Excel file."],
};

function TierLadder({ tiers, picked, onPick }: { tiers: Plans["tiers"]; picked: TierId; onPick: (id: TierId) => void }) {
  const lang = useLang();
  const [noted, setNoted] = useState<TierId[]>([]);
  if (!tiers || tiers.length < 2) return null;
  return (
    <section className="pay-tiers" aria-labelledby="tiers-title">
      <h2 id="tiers-title">{t(lang, "Các gói", "Plans")}</h2>
      <ul>
        {tiers.map((tier) => {
          const month = tier.plans.find((item) => item.id === "month");
          return (
            <li key={tier.id} data-tier={tier.id} data-on={tier.sellable && picked === tier.id ? "true" : undefined}>
              <b>{tier.name}</b>
              {month ? <span className="pay-price">{t(lang, `${vnd(month.amount)} / ${month.days} ngày`, `${vnd(month.amount)} / ${month.days} days`)}</span> : null}
              <span>{t(lang, ...TIER_LINES[tier.id])}</span>
              {tier.sellable
                ? <button type="button" className="text-btn" aria-pressed={picked === tier.id} onClick={() => onPick(tier.id)}>{picked === tier.id ? t(lang, "Đang chọn", "Selected") : t(lang, `Chọn ${tier.name}`, `Choose ${tier.name}`)}</button>
                : <small>{t(lang, "Sắp mở bán", "Coming soon")}</small>}
              {tier.sellable ? null : noted.includes(tier.id)
                ? <span role="status">{t(lang, "Đã ghi nhận, cảm ơn bạn.", "Noted, thank you.")}</span>
                : <button type="button" className="text-btn" onClick={() => { track({ event: "plan_interest", tier: tier.id }); setNoted((list) => [...list, tier.id]); }}>{t(lang, "Tôi quan tâm gói này", "I'm interested in this plan")}</button>}
            </li>
          );
        })}
      </ul>
    </section>
  );
}

/** Câu hỏi tùy chọn, ẩn danh: không hỏi tên, không hỏi email, chỉ một mức giá. */
const PRICE_CHOICES: [number, string, string][] = [
  [0, "Không trả", "Nothing"],
  [20000, "Dưới 20.000 đ", "Under 20,000 đ"],
  [50000, "20.000 – 50.000 đ", "20,000 – 50,000 đ"],
  [80000, "50.000 – 80.000 đ", "50,000 – 80,000 đ"],
  [120000, "80.000 – 120.000 đ", "80,000 – 120,000 đ"],
  [200000, "Trên 120.000 đ", "Over 120,000 đ"],
];

function PriceQuestion() {
  const lang = useLang();
  const [done, setDone] = useState(false);
  if (done) return <p className="pay-note" role="status">{t(lang, "Cảm ơn bạn đã trả lời.", "Thanks for answering.")}</p>;
  return (
    <fieldset className="pay-wtp">
      <legend>{t(lang, "Bạn sẵn sàng trả tối đa bao nhiêu mỗi tháng cho Bàn Toán? (không bắt buộc, ẩn danh)", "What is the most you would pay per month for Bàn Toán? (optional, anonymous)")}</legend>
      {PRICE_CHOICES.map(([amount, vi, en]) => (
        <button key={amount} type="button" className="text-btn" onClick={() => { track({ event: "wtp", amount }); setDone(true); }}>{t(lang, vi, en)}</button>
      ))}
    </fieldset>
  );
}

function LicenseBox() {
  const lang = useLang();
  const premium = usePremium();
  const [draft, setDraft] = useState("");
  const [note, setNote] = useState("");
  const [busy, setBusy] = useState(false);
  // Đang dùng thử thì thẻ dùng thử ở đầu trang đã nói hạn; ở đây chỉ chừa ô nhập mã đã mua.
  if (premium.kind === "active" && !premium.trial) {
    return (
      <p className="pay-card" role="status">
        <b>{t(lang, `${tierName(premium.tier)} đang bật trên máy này`, `${tierName(premium.tier)} is on for this device`)}</b>
        <span>{t(lang, `đến ${new Date(premium.until).toLocaleDateString("vi-VN")}.`, `until ${new Date(premium.until).toLocaleDateString("en-GB")}.`)}</span>
        {" "}
        <A href="/thi-thu">{t(lang, "Làm đề thi thử THPT", "Take a THPT mock exam")}</A>
      </p>
    );
  }
  return (
    <form
      className="pay-row license-box"
      onSubmit={(event) => {
        event.preventDefault();
        setBusy(true);
        setNote("");
        void activateLicense(draft).then((result) => {
          setBusy(false);
          if (result === "offline") setNote(t(lang, "Chưa kiểm được mã vì mất mạng. Thử lại khi có mạng.", "Could not check the key while offline. Try again online."));
          else if (result === null) setNote(t(lang, "Mã không đúng, đã hết hạn hoặc đã hoàn tiền.", "The key is wrong, expired or refunded."));
          else setDraft("");
        });
      }}
    >
      <label>
        <span>{t(lang, "Đã có mã gói?", "Already have a key?")}</span>
        <input value={draft} onChange={(event) => setDraft(event.target.value)} placeholder="bt_…" autoComplete="off" spellCheck={false} />
      </label>
      <button type="submit" className="text-btn" disabled={busy || draft.trim() === ""}>{t(lang, "Kích hoạt", "Activate")}</button>
      <A href="/tai-khoan">{t(lang, "Đã gắn gói vào tài khoản? Đăng nhập", "Plan linked to an account? Sign in")}</A>
      {note ? <p className="chat-note" role="status">{note}</p> : null}
    </form>
  );
}
