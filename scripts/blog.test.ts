import assert from "node:assert/strict";
import { testClient } from "./testDb.ts";
import { blogApi } from "../server/blog.ts";
import { extra } from "../src/blog/readings.ts";

const db = testClient();
const api = blogApi(db);
const base = "https://blog.test";
async function call(cookie = "", thread = "", payload?: object, origin = base) {
  const r = await api(
    new Request(base + "/api/blog?id=" + thread, {
      method: payload ? "POST" : "GET",
      headers: { cookie, origin, "content-type": "application/json" },
      body: JSON.stringify(payload),
    }),
  );
  return { status: r.status, data: await r.json(), cookie: r.headers.get("set-cookie")?.split(";")[0] };
}
try {
  const a = (await call()).cookie!,
    b = (await call()).cookie!;
  assert.ok(a && b && a !== b);
  for (const thread of ["hop-va-giao", "boi-chung-nho-nhat", "to-hop-chinh-hop", "ky-vong", "tuong-quan", "tich-phan-la-gi"]) {
    assert.equal((await call(a, thread)).status, 200);
  }
  for (const thread of ["diem-phan-tram", "vecto-do-dich-chuyen", "logarit-la-gi", "doc-lap-xung-khac", "do-lech-chuan", "phan-vi-du"]) {
    assert.equal((await call(a, thread)).status, 200);
  }
  for (const thread of ["bien-va-an", "ham-so-la-gi", "tri-tuyet-doi", "can-va-du", "gioi-han-la-gi", "dao-ham-la-gi"]) {
    assert.equal((await call(a, thread)).status, 200);
  }
  for (const thread of ["pizza", "toc-do", "sinh-nhat", "so-chin", "day-quanh-dat"]) {
    assert.equal((await call(a, thread)).status, 200);
  }
  for (const thread of ["xet-nghiem-bayes", "gap-giay-mat-trang", "backtest-trend-dao-chieu"]) {
    assert.equal((await call(a, thread)).status, 200);
  }
  for (const { id: thread } of extra) {
    assert.equal((await call(a, thread)).status, 200, thread);
  }
  const post = { action: "publish", title: "Test", body: "Example" };
  assert.equal((await call(a, "", post, "https://other.test")).status, 403);
  assert.equal((await call(a, "", { ...post, title: " " })).status, 400);
  const id = (await call(a, "", post)).data.id;
  assert.ok(id);
  const page = await call(b, id);
  assert.equal(page.data.post.mine, false);
  assert.equal(page.data.post.owner_key, undefined);
  assert.equal((await call(a, id)).data.post.mine, true);
  const first = (await call(b, id, { action: "publish", body: "Question" })).data.id;
  assert.ok(first);
  const reply = { action: "publish", body: "Answer", target: first };
  assert.equal((await call(a, "so-le", reply)).status, 400);
  assert.equal((await call(a, id, reply)).status, 201);
  assert.equal((await call(b, id)).data.items.length, 2);
  assert.equal((await call(a, id, { action: "report", id: first })).status, 200);
  assert.equal((await db.query("SELECT flagged FROM bt_blog WHERE id=$1", [first])).rows[0]?.flagged, true);
  const remove = { action: "remove", id };
  assert.equal((await call(b, "", remove)).status, 403);
  assert.equal((await call(a, "", remove)).status, 200);
  assert.equal((await call(b, id)).status, 404);
  assert.equal((await db.query("SELECT id FROM bt_blog")).rows.length, 0);
  for (let i = 0; i < 12; i++)
    assert.equal((await call(a, "so-le", { action: "publish", body: "Comment " + i })).status, 201);
  assert.equal((await call(a, "so-le", post)).status, 429);
  for (let i = 0; i < 2; i++) {
    const visitor = (await call()).cookie!;
    for (let n = 0; n < 10; n++) assert.equal((await call(visitor, "so-le", post)).status, 201);
  }
  assert.equal((await db.query("SELECT relrowsecurity AS on FROM pg_class WHERE relname='bt_blog'")).rows[0]?.on, true);
  const firstPage = (await call(b, "so-le&before=")).data;
  assert.equal(firstPage.items.length, 30);
  assert.equal(firstPage.more, true);
  const end = firstPage.items.at(-1);
  const second = (await call(b, "so-le&before=" + end.stamp + ":" + end.id)).data;
  assert.equal(second.more, false);
  assert.equal(new Set([...firstPage.items, ...second.items].map((x) => x.id)).size, 32);
  // Đổi cookie không vượt được giới hạn theo địa chỉ mạng.
  let limited = 0;
  for (let i = 0; i < 6 && !limited; i++) {
    const visitor = (await call()).cookie!;
    for (let n = 0; n < 11; n++)
      if ((await call(visitor, "leo-nui", post)).status === 429) limited++;
  }
  assert.ok(limited > 0);
  console.log("Blog checks passed");
} finally {
  await db.close();
}
