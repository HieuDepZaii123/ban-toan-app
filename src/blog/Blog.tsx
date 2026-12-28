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
