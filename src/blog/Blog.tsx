import { useEffect, useRef, useState } from "react";
import { A } from "../lib/route.tsx";
import { useRoute } from "../lib/useRoute.ts";
import { fold } from "../lib/text.ts";
import { PageFrame } from "../ui/PageFrame.tsx";
import { useLang } from "../ui/useLang.ts";
import "./blog.css";

type Item = {
  id: string;
  title: string;
  body: string;
  target: string;
  mine: boolean;
  author: string;
  stamp: number;
};
type Feed = { items: Item[]; post: Item | null; more: boolean; me: string };
type Translate = (vi: string, en: string) => string;
const link = (id: string) => "/blog?bai=" + encodeURIComponent(id);

function readings(t: Translate) {
  return [
    {
      id: "xuc-xac",
      title: t(
        "Đã có một mặt 6. Cơ hội được hai mặt 6 là bao nhiêu?",
        "At least one six. What are the odds of two?",
      ),
      body: t(
        "Gieo độc lập hai xúc xắc cân đối, một đỏ và một xanh. Bạn chỉ biết ít nhất một con ra 6. Có phải xác suất cả hai ra 6 là 1/6?\n\nHãy đếm các cặp theo thứ tự đỏ, xanh. Có 6 cặp bắt đầu bằng 6 và 6 cặp kết thúc bằng 6. Cặp (6, 6) đã được đếm hai lần, nên còn 6 + 6 − 1 = 11 cặp đồng khả năng. Chỉ một cặp có hai mặt 6. Xác suất là 1/11.\n\nNếu biết chính con đỏ ra 6, chỉ còn 6 cặp. Khi ấy kết quả là 1/6. Bạn thử đổi điều kiện thành “ít nhất một mặt chẵn” và tính xác suất cả hai đều chẵn nhé.",
        "Roll a fair red die and a fair blue die independently. You only know that at least one shows six. Is the chance of two sixes 1/6?\n\nSix ordered pairs start with six and six end with six. We counted (6, 6) twice, leaving 11 equally likely pairs. Only one gives two sixes, so the answer is 1/11.\n\nKnowing the red die shows six leaves just six pairs, giving 1/6. What is the chance both are even given at least one even result?",
      ),
    },
    {
      id: "so-le",
      title: t(
        "Vì sao cộng các số lẻ lại ra một hình vuông?",
        "Why do consecutive odd numbers make a square?",
      ),
      body: t(
        "Xếp 9 viên gạch thành hình vuông 3 × 3. Để mở rộng thành 4 × 4, thêm một hàng 3 viên, một cột 3 viên và một viên ở góc. Lớp viền mới có 7 viên.\n\nVới số nguyên n ≥ 1, từ cạnh n − 1 lên cạnh n cần thêm 2(n − 1) + 1 = 2n − 1 viên. Xếp lần lượt các lớp từ một viên ở giữa, ta được 1 + 3 + … + (2n − 1) = n².\n\nBạn có thể dùng cách xếp này để tính nhanh tổng từ 11 đến 29, chỉ lấy số lẻ, bằng hiệu hai số chính phương không?",
        "Arrange nine tiles in a 3 × 3 square. To make a 4 × 4 square, add a row of three, a column of three and a corner tile. That is seven more tiles.\n\nFor every integer n ≥ 1 the next border has 2(n − 1) + 1 = 2n − 1 tiles. Starting with one tile, the layers give 1 + 3 + … + (2n − 1) = n².\n\nCan you add the odd numbers from 11 to 29 by subtracting two squares?",
      ),
    },
    {
      id: "trung-vi",
      title: t(
        "Một lần kẹt xe làm thay đổi số trung bình thế nào?",
        "How does one traffic jam affect the mean?",
      ),
      body: t(
        "Ví dụ, thời gian đến trường trong năm ngày là 12, 13, 14, 16 và 45 phút. Trung bình là 100/5 = 20 phút. Vậy mà có bốn ngày bạn đi nhanh hơn con số ấy.\n\nTrung vị là giá trị đứng giữa sau khi sắp xếp, ở đây là 14 phút. Nếu chuyến đi dài nhất tăng từ 45 lên 60 phút, trung bình tăng thêm 3 phút còn trung vị giữ nguyên.\n\nĐể mô tả một ngày điển hình, bạn có thể chọn trung vị. Để tính tổng thời gian cả tuần, dùng trung bình nhân số ngày. Nếu cần đến đúng giờ cả năm ngày, bạn còn muốn biết điều gì?",
        "Suppose five trips to school take 12, 13, 14, 16 and 45 minutes. The mean is 100/5 = 20 minutes, yet four trips were quicker.\n\nThe median is the middle value in sorted order, here 14 minutes. Changing 45 to 60 raises the mean by three minutes while the median stays put.\n\nThe median describes a typical day. The mean times five gives the total. What else would you want to know to arrive on time every day?",
      ),
    },
    {
      id: "leo-nui",
      title: t("Đi lên rồi đi xuống: có lúc nào bạn ở đúng chỗ cũ, đúng giờ cũ?", "Up one day, down the next: same place at the same time?"),
      body: t(
        "Hôm nay bạn leo núi theo một con đường, xuất phát lúc 7 giờ và đến đỉnh lúc 17 giờ. Hôm sau bạn xuống đúng con đường ấy, cũng từ 7 đến 17 giờ, nhanh chậm tùy ý. Có chắc chắn tồn tại một thời điểm mà hai ngày bạn đứng ở cùng một chỗ không?\n\nGọi L > 0 là chiều dài đường, u(t) và x(t) là khoảng cách tính từ chân núi ở ngày đi lên và ngày đi xuống. Đặt d(t) = u(t) − x(t). Ta có d(7) = 0 − L < 0 và d(17) = L − 0 > 0. Vị trí của bạn thay đổi liên tục nên d liên tục trên [7; 17]. Theo định lí giá trị trung gian, có t nằm giữa 7 và 17 để d(t) = 0.\n\nĐịnh lí cho biết thời điểm ấy tồn tại, nhưng không cho biết đó là mấy giờ. Nếu được phép dịch chuyển tức thời, kết luận còn đúng không? Vì sao?",
        "You climb a path from 7:00 to 17:00. The next day you walk down the same path, also from 7:00 to 17:00, at any pace. Must there be a time when you stand at the same spot on both days?\n\nLet L > 0 be the path length, u(t) and x(t) the distance from the foot on the way up and on the way down, and d(t) = u(t) − x(t). Then d(7) = 0 − L < 0 and d(17) = L − 0 > 0. Your position changes continuously, so d is continuous on [7, 17]. By the intermediate value theorem, d(t) = 0 for some t between 7 and 17.\n\nThe theorem says the moment exists, not when it is. Would this still hold if you could teleport? Why?",
      ),
    },
    {
      id: "luat-72",
      title: t("Quy tắc 72: nhẩm nhanh bao lâu thì tiền gấp đôi", "The rule of 72: how long until money doubles?"),
      body: t(
        "Giả sử một khoản tiền sinh lãi kép r > 0 mỗi năm, lãi suất không đổi, không rút và chưa tính thuế, phí. Sau n năm, số tiền nhân lên (1 + r)ⁿ lần. Muốn gấp đôi thì (1 + r)ⁿ = 2, tức là n = ln 2 / ln(1 + r).\n\nQuy tắc 72 ước lượng n ≈ 72 / (lãi suất tính theo %). Với 8%, quy tắc cho 9 năm, còn công thức cho khoảng 9,01 năm. Ví dụ 100 triệu đồng sau 9 năm thành khoảng 199,9 triệu. Nếu chỉ nhập lãi vào cuối mỗi năm, phải đợi hết năm thứ 10 mới đạt ít nhất 200 triệu.\n\nĐây chỉ là phép xấp xỉ. Với 2%, quy tắc cho 36 năm, giá trị đúng khoảng 35 năm. Với 20%, quy tắc cho 3,6 năm, giá trị đúng khoảng 3,8 năm. Nếu lạm phát là 4% mỗi năm, sau bao lâu sức mua của một khoản tiền để yên còn một nửa?",
        "Suppose money earns compound interest at a fixed yearly rate r > 0, with no withdrawals, taxes or fees. After n years it has grown by (1 + r)ⁿ. Doubling means (1 + r)ⁿ = 2, so n = ln 2 / ln(1 + r).\n\nThe rule of 72 estimates n ≈ 72 / (rate in percent). At 8% it gives 9 years, while the formula gives about 9.01. For instance, 100 grows to about 199.9 after 9 years. With interest credited only at year-end, the balance first reaches at least 200 at the end of year 10.\n\nIt is only an approximation. At 2% it gives 36 years against a true value near 35. At 20% it gives 3.6 years against about 3.8. With 4% inflation a year, how long until idle money loses half its buying power?",
      ),
    },
    {
      id: "hang-rao",
      title: t("40 m lưới, một bức tường: rào vườn thế nào cho rộng nhất?", "40 m of fencing and one wall: what is the largest garden?"),
      body: t(
        "Bạn có 40 m lưới để rào một mảnh vườn hình chữ nhật áp vào một bức tường đủ dài, nên chỉ cần rào ba cạnh. Gọi x (mét) là mỗi cạnh vuông góc với tường. Cạnh song song là 40 − 2x, với 0 < x < 20. Diện tích là S = x(40 − 2x).\n\nHai số dương 2x và 40 − 2x có tổng 40. Theo bất đẳng thức AM–GM, 2x(40 − 2x) ≤ 20² = 400, nên S ≤ 200. Dấu bằng xảy ra khi 2x = 40 − 2x, tức x = 10. Vườn tốt nhất rộng 10 m, dài 20 m, diện tích 200 m².\n\nĐáp án không phải hình vuông, vì bức tường đã rào giúp một cạnh. Nếu phải rào cả bốn cạnh bằng 40 m lưới, diện tích lớn nhất là bao nhiêu?",
        "You have 40 m of fencing for a rectangular garden against a long wall, so only three sides need fencing. Let x (metres) be each side perpendicular to the wall. The parallel side is 40 − 2x with 0 < x < 20, and the area is S = x(40 − 2x).\n\nThe positive numbers 2x and 40 − 2x add to 40. By AM–GM, 2x(40 − 2x) ≤ 20² = 400, so S ≤ 200. Equality holds when 2x = 40 − 2x, that is x = 10. The best garden is 10 m by 20 m, with area 200 m².\n\nIt is not a square because the wall covers one side for free. If all four sides needed fencing, what would the largest area be?",
      ),
    },
  ].map((p) => ({ ...p, stamp: 0, mine: false, target: "", author: "Bàn Toán" }));
}

export default function Blog() {
  const { search } = useRoute();
  const id = new URLSearchParams(search).get("bai") || "";
  return <Board key={id} id={id} />;
}

function Board({ id }: { id: string }) {
  const lang = useLang();
  const t: Translate = (vi, en) => (lang === "en" ? en : vi);
  const { go } = useRoute();
  const [feed, setFeed] = useState<Feed>();
  const [failure, fail] = useState(0);
  const [notice, say] = useState("");
  const [query, filter] = useState("");
  const [writing, write] = useState(false);
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [target, reply] = useState<Item>();
  const [busy, setBusy] = useState(false);
  const [pages, show] = useState<string[]>([]);
  const [version, reload] = useState(0);
  const box = useRef<HTMLTextAreaElement>(null);
  const endpoint = "/api/blog?id=" + encodeURIComponent(id) + "&before=" + (pages.at(-1) ?? "");
  const seeds = readings(t);
  const post = seeds.find((p) => p.id === id) ?? feed?.post;
  const items = feed?.items ?? [];
  const last = items.at(-1);
  function changePage(next: string[]) {
    show(next);
    setFeed(undefined);
    window.scrollTo(0, 0);
  }
  const author = (p: Item) =>
    p.stamp ? (p.mine ? t("Bạn", "You") : t("Bạn đọc", "Reader")) + " · " + p.author : p.author;
  const stamp = (p: Item) =>
    p.stamp
      ? " · " +
        new Date(Number(p.stamp)).toLocaleString(lang === "en" ? "en-GB" : "vi-VN", {
          dateStyle: "short",
          timeStyle: "short",
        })
      : "";
  useEffect(() => {
    const controller = new AbortController();
    let running = false;
    const load = async () => {
      if (running) return;
      running = true;
      try {
        const res = await fetch(endpoint, { cache: "no-store", signal: controller.signal });
        if (!res.ok) throw res.status;
        const value = await res.json();
        if (!Array.isArray(value.items)) throw 503;
        if (!controller.signal.aborted) {
          setFeed(value);
          fail(0);
        }
      } catch (e) {
        if (!controller.signal.aborted) {
          if (e === 404) setFeed(undefined);
          fail(typeof e === "number" ? e : 503);
        }
      } finally {
        running = false;
      }
    };
    void load();
    const timer = setInterval(
      () => {
        if (!document.hidden) void load();
      },
      id ? 10000 : 30000,
    );
    return () => {
      controller.abort();
      clearInterval(timer);
    };
  }, [endpoint, version, id]);

  async function send(action: string, item?: Item) {
    if (busy) return;
    if (
      action === "remove" &&
      !confirm(
        t(
          "Xóa nội dung này? Xóa bài sẽ xóa cả cuộc thảo luận.",
          "Delete this? Deleting a post removes its discussion too.",
        ),
      )
    )
      return;
    setBusy(true);
    say("");
    try {
      const res = await fetch("/api/blog?id=" + encodeURIComponent(item?.title ? "" : id), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(
          action === "publish" ? { action, title, body, target: target?.id } : { action, id: item?.id },
        ),
      });
      if (!res.ok) throw res.status;
      const value = await res.json();
      if (action === "publish") {
        setBody("");
        setTitle("");
        reply(undefined);
        if (!id) {
          go(link(value.id));
          return;
        }
        show([]);
        say(t("Đã gửi bình luận.", "Comment sent."));
      } else if (action === "report") say(t("Đã đánh dấu để quản trị viên xem xét.", "Flagged for review."));
      else if (item?.title) {
        go("/blog");
        return;
      } else if (item?.id === target?.id) reply(undefined);
      reload((n) => n + 1);
    } catch (e) {
      say(
        e === 429
          ? t("Bạn gửi quá nhanh. Thử lại sau một phút.", "Please wait a minute before posting again.")
          : t(
              "Chưa thực hiện được. Kiểm tra kết nối, cookie và bài đang trả lời.",
              "Could not complete the action. Check your connection, cookies and reply target.",
            ),
      );
    } finally {
      setBusy(false);
    }
  }
  const tools = (p: Item) =>
    p.stamp > 0 && (
      <button disabled={busy} onClick={() => void send(p.mine ? "remove" : "report", p)}>
        {p.mine ? t("Xóa", "Delete") : t("Báo cáo", "Report")}
      </button>
    );
  const form = (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        void send("publish");
      }}
    >
      {!id && (
        <label>
          {t("Tiêu đề", "Title")}
          <input
            disabled={busy}
            required
            maxLength={120}
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </label>
      )}
      {target && (
        <aside>
          {t("Trả lời", "Reply to")} {author(target)} · {target.body.slice(0, 65)}{" "}
          <button type="button" onClick={() => reply(undefined)}>
            {t("Hủy", "Cancel")}
          </button>
        </aside>
      )}
      <label>
        {id ? t("Bình luận", "Comment") : t("Nội dung bài viết", "Post text")}
        <textarea
          disabled={busy}
          ref={box}
          required
          maxLength={id ? 1200 : 6000}
          rows={id ? 3 : 9}
          value={body}
          onChange={(e) => setBody(e.target.value)}
          placeholder={t("Chia sẻ cách làm hoặc đặt câu hỏi…", "Share a method or ask a question…")}
        />
      </label>
      <small>
        {t(
          "Nội dung công khai. Đừng ghi thông tin cá nhân. Dùng trình duyệt này để xóa bài.",
          "Public discussion. Leave out personal details. Use this browser to delete your posts.",
        )}{" "}
        {feed && " · " + feed.me}
      </small>
      <div className="blogbar">
        <button
          className="bloggo"
          disabled={busy || !feed || !!failure || !body.trim() || (!id && !title.trim())}
        >
          {id ? t("Gửi bình luận", "Send comment") : t("Đăng bài", "Publish")}
        </button>
        {!id && (
          <button type="button" onClick={() => write(false)}>
            {t("Đóng", "Close")}
          </button>
        )}
      </div>
    </form>
  );
  const list = [...items, ...(pages.length ? [] : seeds)].filter((p) =>
    fold(p.title + " " + p.body).includes(fold(query.trim())),
  );
  return (
    <PageFrame kicker={t("Học · Cộng đồng", "Learn · Community")} title={post?.title ?? "Blog Bàn Toán"}>
      <div className="btblog">
        {id ? (
          <div className="blogbar">
            <A href="/blog">← Blog</A>
            <button
              onClick={async () => {
                try {
                  await navigator.clipboard.writeText(location.href);
                  say(t("Đã sao chép liên kết.", "Link copied."));
                } catch {
                  say(location.href);
                }
              }}
            >
              {t("Sao chép liên kết", "Copy link")}
            </button>
            {post && tools(post)}
          </div>
        ) : (
          <div className="blogbar">
            <input
              type="search"
              aria-label={t("Tìm bài", "Search posts")}
              placeholder={t("Tìm trong bài đã tải…", "Search loaded posts…")}
              value={query}
              onChange={(e) => filter(e.target.value)}
            />
            <button className="bloggo" onClick={() => write(!writing)}>
              {t("+ Viết bài", "+ Write a post")}
            </button>
          </div>
        )}
        {failure !== 0 && (
          <aside role="alert">
            {failure === 404
              ? t("Bài không tồn tại hoặc đã bị xóa.", "Post not found or removed.")
              : t(
                  "Chưa kết nối được với cộng đồng. Bạn vẫn đọc được bài có sẵn.",
                  "Community unavailable. Built-in posts are still available.",
                )}{" "}
            <button onClick={() => reload((n) => n + 1)}>{t("Thử lại", "Retry")}</button>
          </aside>
        )}
        {!feed && !failure && <p>{t("Đang tải…", "Loading…")}</p>}
        {!id && writing && form}
        {!id &&
          list.map((p) => (
            <article key={p.id}>
              <small>
                {author(p)}
                {stamp(p)}
              </small>
              <h2>
                <A href={link(p.id)}>{p.title}</A>
              </h2>
              <p>
                {p.body.split("\n")[0]?.slice(0, 160)}
                {(p.body.split("\n")[0]?.length ?? 0) > 160 ? "…" : ""}
              </p>
            </article>
          ))}
        {!id && !list.length && <p>{t("Không tìm thấy bài phù hợp.", "No matching posts.")}</p>}
        {id && post && (
          <>
            <article>
              <small>
                {author(post)}
                {stamp(post)}
              </small>
              <p>{post.body}</p>
            </article>
            <h2>{t("Trò chuyện", "Discussion")}</h2>
            <small>
              {t("Mới nhất ở trên · Tự cập nhật mỗi 10 giây", "Newest first · Updates every 10 seconds")}
            </small>
            {form}
          </>
        )}
        <div role="status">{notice}</div>
        {id &&
          items.map((p) => {
            const parent = items.find((x) => x.id === p.target);
            return (
              <article key={p.id}>
                <small>
                  {author(p)}
                  {stamp(p)}
                </small>
                {p.target && (
                  <blockquote>
                    {parent
                      ? author(parent) + " · " + parent.body.slice(0, 120)
                      : t("Bình luận trước không có trong danh sách.", "Earlier comment unavailable.")}
                  </blockquote>
                )}
                <p>{p.body}</p>
                <div className="blogbar">
                  <button
                    onClick={() => {
                      reply(p);
                      box.current?.focus();
                    }}
                  >
                    {t("Trả lời", "Reply")}
                  </button>
                  {tools(p)}
                </div>
              </article>
            );
          })}
        <div className="blogbar">
          {pages.length > 0 && (
            <button onClick={() => changePage(pages.slice(0, -1))}>{t("Mới hơn", "Newer")}</button>
          )}
          {feed?.more && last && (
            <button onClick={() => changePage([...pages, last.stamp + ":" + last.id])}>
              {t("Cũ hơn", "Older")}
            </button>
          )}
        </div>
      </div>
    </PageFrame>
  );
}
