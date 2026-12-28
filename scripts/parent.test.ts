/**
 * Giờ học và giới hạn của phụ huynh: các hàm thuần, không cần trình duyệt.
 * Run with: tsx scripts/parent.test.ts
 */
import assert from "node:assert/strict";
import { limitReached, parseParent, tutorBlocked } from "../src/lib/parent.ts";
import { dayKey, lastDays, parseTime, streak } from "../src/lib/studyTime.ts";

const now = new Date(2026, 10, 11, 20, 0, 0);
assert.equal(dayKey(now), "2026-11-11");
const book = parseTime(JSON.stringify({ "2026-11-11": 900, "2026-11-10": 1800, "2026-11-09": 59, "2026-11-08": 600, "junk": 5, "2026-11-07": -3 }));
assert.deepEqual(Object.keys(book).sort(), ["2026-11-08", "2026-11-09", "2026-11-10", "2026-11-11"]);
const week = lastDays(7, book, now);
assert.equal(week.length, 7);
assert.equal(week[6]?.day, "2026-11-11");
assert.equal(week[0]?.day, "2026-11-05");
assert.equal(week[0]?.seconds, 0);
assert.equal(streak(book, now), 2, "a day under one minute breaks the streak");
assert.equal(streak({ "2026-11-10": 600 }, now), 1, "yesterday still counts before today's study");
assert.equal(streak({}, now), 0);
assert.deepEqual(parseTime("not json"), {});

assert.deepEqual(parseParent("nonsense"), { limitMin: 0, tutorOff: false, breakMin: 25 });
assert.deepEqual(parseParent(JSON.stringify({ limitMin: 45, tutorOff: true, breakMin: 20 })), { limitMin: 45, tutorOff: true, breakMin: 20 });
assert.equal(parseParent(JSON.stringify({ limitMin: -5 })).limitMin, 0);
assert.equal(parseParent(JSON.stringify({ limitMin: 30.5 })).limitMin, 0);
assert.equal(parseParent(JSON.stringify({ breakMin: 7 })).breakMin, 25, "only the offered break lengths are kept");

const strict = { limitMin: 30, tutorOff: true, breakMin: 25 };
assert.equal(limitReached(29 * 60, strict, true, now), false);
assert.equal(limitReached(30 * 60, strict, true, now), true);
assert.equal(limitReached(90 * 60, strict, false, now), false, "the limit only applies while parent mode is on");
assert.equal(limitReached(90 * 60, { ...strict, limitMin: 0 }, true, now), false);
assert.equal(tutorBlocked(strict, true), true);
assert.equal(tutorBlocked(strict, false), false);
assert.equal(tutorBlocked({ ...strict, tutorOff: false }, true), false);

console.log("parent ok");
