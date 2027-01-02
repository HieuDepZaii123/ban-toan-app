import { useEffect, useState } from "react";
import type { Session, SupabaseClient } from "@supabase/supabase-js";
import { accountCall, authClient, type AccountView } from "../account/auth.ts";
import { A } from "../lib/route.tsx";
import { t } from "../lib/text.ts";
import { leaveDevicePlan, syncDevicePlan, type DevicePlan } from "../account/devicePlan.ts";
import { dropAccountPass, savedLicense } from "../premium/license.ts";
import { tierName, tierOf } from "../premium/tiers.ts";
import { PageFrame } from "../ui/PageFrame.tsx";
import { useLang } from "../ui/useLang.ts";

const ROLE_LABELS: Record<"student" | "parent" | "teacher", [string, string]> = {
  student: ["Học sinh", "Student"],
  parent: ["Phụ huynh", "Parent"],
  teacher: ["Giáo viên", "Teacher"],
};

/**
 * Trang Tài khoản (/tai-khoan): đăng nhập bằng email một lần, chọn vai trò, xem gói đang có, gắn mã gói
 * trên máy này vào tài khoản. Không hỏi tên hay ngày sinh. Mã gói vẫn dùng được khi không đăng nhập.
 */
export function AccountPage() {
  const lang = useLang();
  const [auth, setAuth] = useState<SupabaseClient | null | undefined>(undefined);
  const [session, setSession] = useState<Session | null>(null);
  const [view, setView] = useState<AccountView | null>(null);
  const [note, setNote] = useState("");
  const [device, setDevice] = useState<DevicePlan | null>(null);

  useEffect(() => {
    document.title = t(lang, "Tài khoản · Bàn Toán", "Account · Bàn Toán");
  }, [lang]);

  useEffect(() => {
    let live = true;
    let unsubscribe = () => {};
    void authClient().then(async (client) => {
      if (!live) return;
      setAuth(client);
      if (!client) return;
      const { data } = await client.auth.getSession();
      if (live) setSession(data.session);
      const sub = client.auth.onAuthStateChange((_event, next) => setSession(next));
      unsubscribe = () => sub.data.subscription.unsubscribe();
    });
    return () => {
      live = false;
      unsubscribe();
    };
  }, []);

  useEffect(() => {
    if (!session) {
      setView(null);
      return;
    }
    let live = true;
    void accountCall(session, "").then((res) => {
      if (live && res.ok) setView(res.data as unknown as AccountView);
    }).catch(() => undefined);
    return () => {
      live = false;
    };
  }, [session]);

  // Vừa đăng nhập, hoặc gói của tài khoản vừa đổi: cho máy này dùng gói đó.
  const userId = session?.user.id;
  const planMark = view ? view.entitlements.map((item) => `${item.tier}:${item.orderId ?? ""}:${item.endsAt}`).join("|") : null;
  useEffect(() => {
    if (!session || !view || planMark === null) {
      setDevice(null);
      return;
    }
    let live = true;
    void syncDevicePlan(session, view.tier).catch(() => "failed" as const).then((next) => {
      if (live) setDevice(next);
    });
    return () => {
      live = false;
    };
    // Token tự làm mới mỗi giờ đổi session nhưng không đổi người dùng hay gói, nên không chạy lại.
  }, [userId, planMark]);

  async function run(action: string, body: unknown, done?: string): Promise<boolean> {
    if (!session) return false;
    setNote("");
    const res = await accountCall(session, action, body).catch(() => null);
    if (!res) {
      setNote(t(lang, "Không nối được máy chủ.", "The server did not answer."));
      return false;
    }
    if (!res.ok) {
      const message = typeof res.data.message === "string" ? res.data.message : t(lang, "Chưa làm được. Thử lại sau.", "That did not work. Try again later.");
      setNote(message);
      return false;
    }
    if (res.data.signedIn) setView(res.data as unknown as AccountView);
    if (done) setNote(done);
    return true;
  }

  return (
    <PageFrame kicker={t(lang, "Tài khoản", "Account")} title={t(lang, "Tài khoản Bàn Toán", "Your Bàn Toán account")}>
      <p>{t(lang,
        "Tài khoản không bắt buộc. Bài học, luyện tập và mã gói vẫn dùng được khi không đăng nhập. Đăng nhập giúp giữ gói đã mua khi đổi máy.",
        "An account is optional. Lessons, practice and plan keys work without signing in. Signing in keeps the plans you bought when you change devices.")}</p>
      {auth === undefined ? <p role="status">{t(lang, "Đang tải…", "Loading…")}</p> : null}
      {auth === null ? <p role="status">{t(lang, "Đăng nhập chưa bật trên bản này.", "Sign-in is not switched on in this version.")}</p> : null}
      {auth && !session ? <SignIn auth={auth} /> : null}
      {auth && session ? (
        <section className="account-box" aria-labelledby="acc-me">
          <h2 id="acc-me">{view?.email ?? session.user.email ?? ""}</h2>
          <p>
            {t(lang, "Gói đang có: ", "Current plan: ")}
            <b>{view?.tier ? tierName(view.tier) : t(lang, "Miễn phí", "Free")}</b>
            {view?.entitlements[0] ? t(lang, `, đến ${new Date(view.entitlements[0].endsAt).toLocaleDateString("vi-VN")}.`, `, until ${new Date(view.entitlements[0].endsAt).toLocaleDateString("en-GB")}.`) : "."}
            {" "}<A href="/nang-cap">{t(lang, "Xem các gói", "See the plans")}</A>
          </p>
          <fieldset className="account-role">
            <legend>{t(lang, "Bạn là", "You are")}</legend>
            {(["student", "parent", "teacher"] as const).map((role) => (
              <label key={role}>
                <input type="radio" name="acc-role" checked={view?.profile?.role === role} onChange={() => void run("role", { role })} />
                {" "}{t(lang, ...ROLE_LABELS[role])}
              </label>
            ))}
          </fieldset>
          {device === "account" ? <p role="status">{t(lang, "Máy này đang dùng gói của tài khoản. Đăng xuất thì máy này thôi dùng gói.", "This device is using the account's plan. Signing out ends it on this device.")}</p> : null}
          {device === "failed" ? <p role="status">{t(lang, "Chưa bật được gói trên máy này. Tải lại trang khi có mạng.", "The plan could not be switched on for this device. Reload the page when you are online.")}</p> : null}
          {device === "unlinked" ? (
            <p>
              {t(lang, "Máy này có mã gói chưa gắn. Gắn mã thì đăng nhập ở máy khác là dùng được gói, không cần nhập mã.", "This device has a plan key that is not linked. Link it and the plan works on any device you sign in on, with no key to type.")}
              {" "}
              <button type="button" className="text-btn" onClick={() => void run("link-key", { key: savedLicense() }, t(lang, "Đã gắn mã gói vào tài khoản.", "The plan key is now linked to your account."))}>
                {t(lang, "Gắn mã gói trên máy này vào tài khoản", "Link this device's plan key to your account")}
              </button>
            </p>
          ) : null}
          {view?.entitlements.length ? (
            <ul>
              {view.entitlements.map((item) => {
                const tier = tierOf(item.tier);
                return <li key={`${item.tier}-${item.endsAt}`}>{tier ? tierName(tier) : item.tier}: {t(lang, `đến ${new Date(item.endsAt).toLocaleDateString("vi-VN")}`, `until ${new Date(item.endsAt).toLocaleDateString("en-GB")}`)}</li>;
              })}
            </ul>
          ) : null}
          <p className="account-actions">
            <button type="button" className="text-btn" onClick={() => void leaveDevicePlan(session).then(() => auth.auth.signOut())}>{t(lang, "Đăng xuất", "Sign out")}</button>
            {" "}
            <button
              type="button"
              className="text-btn"
              onClick={() => {
                if (window.confirm(t(lang, "Xóa vai trò, lớp và liên kết gói của tài khoản này khỏi máy chủ? Mọi máy đang dùng gói qua tài khoản sẽ mất gói. Sau đó chỉ còn dùng được bằng mã gói (bt_…), nên hãy chắc là bạn đã chép mã.", "Remove this account's role, classes and plan links from the server? Every device using the plan through this account loses it. After that only the plan key (bt_…) works, so make sure you have copied it."))) {
                  void run("forget", {}, t(lang, "Đã xóa dữ liệu tài khoản trên máy chủ.", "Account data removed from the server.")).then((ok) => {
                    if (!ok) return;
                    dropAccountPass();
                    // Đọc lại từ máy chủ: gói do quản trị cấp vẫn còn sau khi xóa.
                    void accountCall(session, "").then((res) => { if (res.ok) setView(res.data as unknown as AccountView); }).catch(() => undefined);
                  });
                }
              }}
            >
              {t(lang, "Xóa dữ liệu tài khoản", "Delete account data")}
            </button>
          </p>
          {note ? <p className="chat-note" role="status">{note}</p> : null}
        </section>
      ) : null}
      <p className="pay-note">{t(lang,
        "Tài khoản chỉ lưu email, vai trò bạn chọn và gói đã gắn. Nơi lưu và cách bảo vệ dữ liệu có ở trang Chính sách, mục 3.",
        "The account stores only your email, the role you pick and linked plans. Where it is kept and how it is protected is in the Policy page, section 3.")}
        {" "}<A href="/chinh-sach#p-account">{t(lang, "Chính sách", "Policy")}</A></p>
    </PageFrame>
  );
}

function SignIn({ auth }: { auth: SupabaseClient }) {
  const lang = useLang();
  const [email, setEmail] = useState("");
  const [allowed, setAllowed] = useState(false);
  const [sent, setSent] = useState(false);
  const [code, setCode] = useState("");
  const [busy, setBusy] = useState(false);
  const [note, setNote] = useState("");

  async function send(): Promise<void> {
    setBusy(true);
    setNote("");
    const { error } = await auth.auth.signInWithOtp({
      email: email.trim().toLowerCase(),
      options: { shouldCreateUser: true, emailRedirectTo: `${window.location.origin}/tai-khoan` },
    });
    setBusy(false);
    if (error) setNote(t(lang, "Chưa gửi được thư. Kiểm tra email rồi thử lại sau ít phút.", "The email was not sent. Check the address and try again in a few minutes."));
    else setSent(true);
  }

  async function verify(): Promise<void> {
    setBusy(true);
    setNote("");
    const { error } = await auth.auth.verifyOtp({ email: email.trim().toLowerCase(), token: code.trim(), type: "email" });
    setBusy(false);
    if (error) setNote(t(lang, "Mã không đúng hoặc đã hết hạn.", "The code is wrong or has expired."));
  }

  if (sent) {
    return (
      <form className="account-box" onSubmit={(event) => { event.preventDefault(); void verify(); }}>
        <p role="status">{t(lang, `Bàn Toán đã gửi thư tới ${email}. Bấm link trong thư, hoặc nhập mã trong thư vào đây.`, `Bàn Toán sent an email to ${email}. Press the link in it, or type the code from it here.`)}</p>
        <label>
          <span>{t(lang, "Mã trong thư", "Code from the email")}</span>
          <input value={code} onChange={(event) => setCode(event.target.value)} inputMode="numeric" autoComplete="one-time-code" maxLength={10} />
        </label>
        <button type="submit" className="pay-btn" disabled={busy || code.trim().length < 6}>{t(lang, "Đăng nhập", "Sign in")}</button>
        {" "}<button type="button" className="text-btn" onClick={() => setSent(false)}>{t(lang, "Đổi email", "Use another email")}</button>
        {note ? <p className="chat-note" role="status">{note}</p> : null}
      </form>
    );
  }

  return (
    <form className="account-box" onSubmit={(event) => { event.preventDefault(); void send(); }}>
      <label>
        <span>{t(lang, "Email", "Email")}</span>
        <input type="email" value={email} onChange={(event) => setEmail(event.target.value)} autoComplete="email" maxLength={120} required />
      </label>
      <label className="account-consent">
        <input type="checkbox" checked={allowed} onChange={(event) => setAllowed(event.target.checked)} />
        {" "}{t(lang,
          "Tôi từ 16 tuổi trở lên, hoặc cha mẹ, người giám hộ đã đồng ý cho tôi tạo tài khoản.",
          "I am 16 or older, or a parent or guardian has agreed to me creating an account.")}
      </label>
      <button type="submit" className="pay-btn" disabled={busy || !allowed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())}>
        {t(lang, "Gửi thư đăng nhập", "Email me a sign-in link")}
      </button>
      {note ? <p className="chat-note" role="status">{note}</p> : null}
    </form>
  );
}
