import { useEffect, useState } from "react";
import type { Session, SupabaseClient } from "@supabase/supabase-js";
import { accountCall, authClient, type AccountView } from "../account/auth.ts";
import { A } from "../lib/route.tsx";
import { t } from "../lib/text.ts";
import { savedLicense } from "../premium/license.ts";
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

  async function run(action: string, body: unknown, done?: string): Promise<void> {
    if (!session) return;
    setNote("");
    const res = await accountCall(session, action, body).catch(() => null);
    if (!res) return setNote(t(lang, "Không nối được máy chủ.", "The server did not answer."));
    if (!res.ok) {
      const message = typeof res.data.message === "string" ? res.data.message : t(lang, "Chưa làm được. Thử lại sau.", "That did not work. Try again later.");
      return setNote(message);
    }
    if (res.data.signedIn) setView(res.data as unknown as AccountView);
    if (done) setNote(done);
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
          {savedLicense() && !view?.entitlements.some((item) => item.source === "order") ? (
            <p>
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
            <button type="button" className="text-btn" onClick={() => void auth.auth.signOut()}>{t(lang, "Đăng xuất", "Sign out")}</button>
            {" "}
            <button
              type="button"
              className="text-btn"
              onClick={() => {
                if (window.confirm(t(lang, "Xóa vai trò, lớp và liên kết gói của tài khoản này khỏi máy chủ? Mã gói vẫn dùng được.", "Remove this account's role, classes and plan links from the server? Plan keys keep working."))) {
                  void run("forget", {}, t(lang, "Đã xóa dữ liệu tài khoản trên máy chủ.", "Account data removed from the server."));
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
        "Tài khoản chỉ lưu email (ở Supabase, nơi lo đăng nhập), vai trò bạn chọn và gói đã gắn. Xem trang Chính sách mục 3.",
        "The account stores only your email (at Supabase, which handles sign-in), the role you pick and linked plans. See the Policy page, section 3.")}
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
