/** Đo hiệu quả học: chỉ nhận trường đã định và kỹ năng có trên bản đồ, RLS bật, các view đọc đúng, xóa theo mã. */
import assert from "node:assert/strict";
import { cleanLearnEvent, learnApi } from "../server/learn/learn.ts";
import { closeTestClients, testClient } from "./testDb.ts";

const db = testClient();
const DAY = 86_400_000;
let now = 1_800_000_000_000;
const api = learnApi(db, { now: () => now });
const send = (body: unknown, method = "POST", headers: Record<string, string> = {}) =>
  api(new Request("https://ban-toan.test/api/learn", { method, headers: { "content-type": "application/json", ...headers }, body: JSON.stringify(body) }));
const A = "aaaaaaaaaaaaaaaaaaaa";
const B = "bbbbbbbbbbbbbbbbbbbb";
const ev = (ok: boolean, n: number, extra: Record<string, unknown> = {}) => ({ skill: "cong-10", item: "cong-10#0", ok, mode: "a", mastery: 50, gap: null, n, ...extra });

// Lọc từng sự kiện.
assert.ok(cleanLearnEvent(ev(true, 1)), "a known skill and item is kept");
assert.equal(cleanLearnEvent(ev(true, 1, { skill: "khong-co" })), null, "an unknown skill is refused");
assert.equal(cleanLearnEvent(ev(true, 1, { item: "tru-10#0" })), null, "the item must belong to the skill");
assert.equal(cleanLearnEvent(ev(true, 1, { item: "cong-10#99" })), null, "the item must be an auto-marked drill");
assert.equal(cleanLearnEvent(ev(true, 1, { answer: "7" })), null, "an unknown field (a typed answer) rejects the event");
assert.equal(cleanLearnEvent(ev(true, 1, { mastery: 47 })), null, "mastery comes in steps of 5");
assert.equal(cleanLearnEvent(ev(true, 0)), null);

// Ghi.
assert.equal((await send({ learner: "ngan", events: [ev(true, 1)] })).status, 400, "the learner id must look random");
assert.equal((await send({ learner: A, events: [ev(true, 1)] }, "POST", { "sec-fetch-site": "cross-site" })).status, 403);
// Người A: 3 câu đầu đúng 1/3, câu 6–8 đúng cả, đạt 95 ở câu 8 sau 2 ngày; làm lại sau 7 ngày đúng.
const early = [ev(false, 1), ev(true, 2), ev(false, 3), ev(true, 4), ev(true, 5), ev(true, 6), ev(true, 7)];
assert.equal((await send({ learner: A, events: early })).status, 200);
now += 2 * DAY;
assert.equal((await send({ learner: A, events: [ev(true, 8, { mastery: 95 })] })).status, 200);
now += 7 * DAY;
assert.equal((await send({ learner: A, events: [ev(true, 9, { mode: "r", gap: 7, mastery: 95 })] })).status, 200);
assert.equal((await send({ learner: B, events: [ev(false, 1, { mode: "r", gap: 7, mastery: 20 })] })).status, 200);

const columns = (await db.query<{ column_name: string }>("SELECT column_name FROM information_schema.columns WHERE table_name = 'learning_events'")).rows.map((row) => row.column_name).sort();
assert.deepEqual(columns, ["at", "attempt", "correct", "day", "gap_days", "id", "item", "learner", "mastery", "mode", "skill"], "no column for names, emails, IP, grade or text");
const rls = await db.query<{ relrowsecurity: boolean }>("SELECT relrowsecurity FROM pg_class WHERE relname = 'learning_events'");
assert.equal(rls.rows[0]?.relrowsecurity, true, "RLS is on");

const one = async (sql: string) => (await db.query<Record<string, unknown>>(sql)).rows;
const gain = await one("SELECT * FROM learning_gain WHERE skill = 'cong-10'");
assert.equal(Number(gain[0]?.pct_early), 33.3);
assert.equal(Number(gain[0]?.pct_later), 100);
assert.equal(Number(gain[0]?.gain_points), 66.7, "pre/post gain on the same skill");
const retention = await one("SELECT * FROM learning_retention WHERE gap = '7-13 ngày'");
assert.equal(Number(retention[0]?.answers), 2);
assert.equal(Number(retention[0]?.pct_correct), 50, "retention after a week");
const mastery = await one("SELECT * FROM learning_time_to_mastery WHERE skill = 'cong-10'");
assert.equal(Number(mastery[0]?.median_attempts), 8);
assert.equal(Number(mastery[0]?.median_days), 2, "time to mastery");
const skills = await one("SELECT * FROM learning_skills WHERE skill = 'cong-10'");
assert.equal(Number(skills[0]?.learners), 2);
assert.equal(Number(skills[0]?.learners_mastered), 1);
assert.equal((await one("SELECT * FROM learning_by_mode")).length, 2);
assert.equal((await one("SELECT * FROM learning_daily")).length, 3);

// Xóa theo mã người học.
const gone = await send({ learner: A }, "DELETE");
assert.equal(gone.status, 200);
assert.equal(((await gone.json()) as { deleted: number }).deleted, 9);
assert.equal(Number((await one("SELECT COUNT(*) AS n FROM learning_events"))[0]?.n), 1, "only B's row is left");

// Giữ tối đa 365 ngày.
now += 366 * DAY;
await send({ learner: B, events: [ev(true, 2)] });
assert.equal(Number((await one("SELECT COUNT(*) AS n FROM learning_events"))[0]?.n), 1, "old rows are deleted");

await closeTestClients();
console.log("learn ok");
