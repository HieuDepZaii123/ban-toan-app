/**
 * Danh sách nhận tin. Đọc DATABASE_URL (hoặc POSTGRES_URL) từ shell hoặc `.env`.
 *   npm run news:export -- https://ban-toan.vercel.app > nhan-tin.csv   người đã đồng ý, chưa hủy, kèm link hủy
 *   npm run news:remove -- ten@example.com                               xóa hẳn một email theo yêu cầu
 * Tệp CSV chứa email của người khác: giữ riêng, xóa khi gửi xong.
 */
import { existsSync } from "node:fs";
import { pgClient } from "../server/db/sql.ts";
import { activeSubscribers, removeSubscriber, subscribersCsv } from "../server/news/list.ts";

if (existsSync(".env")) process.loadEnvFile(".env");
const url = process.env.DATABASE_URL?.trim() || process.env.POSTGRES_URL?.trim() || "";
const [command, arg] = process.argv.slice(2);

if (!url) {
  console.error("Chưa có DATABASE_URL. Đặt trong shell hoặc .env.");
  process.exit(1);
}

const client = pgClient(url, { max: 1 });
try {
  if (command === "export") {
    const base = arg || "https://ban-toan.vercel.app";
    process.stdout.write(subscribersCsv(await activeSubscribers(client, base)));
  } else if (command === "remove" && arg) {
    console.error((await removeSubscriber(client, arg)) ? "Đã xóa email này khỏi danh sách." : "Không có email này trong danh sách.");
  } else {
    console.error("Lệnh: export [địa chỉ trang] | remove <email>");
    process.exitCode = 1;
  }
} catch (error) {
  console.error(error instanceof Error ? error.message : error);
  process.exitCode = 1;
} finally {
  await client.close();
}
