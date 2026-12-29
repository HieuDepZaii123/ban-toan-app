/**
 * Math tutor: bilingual demo replies, open chat, and rate / daily limits.
 * Run with: tsx scripts/chat.test.ts
 */
import { inDistress, shareableTurns } from "../src/chat/safety.ts";
import { cards } from "../src/content/cards.ts";
import { isYoutubeId, lectures } from "../src/content/lectures.ts";
import { handleChat, type ChatEnv, type ChatTurn } from "../server/chat/handlers.ts";
import { createQuota } from "../server/chat/limit.ts";
import { sanitizeSvg } from "../src/chat/diagram.ts";
import { demoReply, replyLanguage, TUTOR_INSTRUCTIONS } from "../server/chat/policy.ts";
import { tutorTopics } from "../server/chat/topics.ts";

const fails: string[] = [];
function assert(cond: boolean, message: string): void {
  if (!cond) fails.push(message);
}

let clock = 1_700_000_000_000;
let calls = 0;

function env(over: Partial<ChatEnv> = {}): ChatEnv {
  return {
    now: () => clock,
    mode: "demo",
    complete: async () => {
      calls += 1;
      return "bước 1 rồi kiểm chứng";
    },
    premium: async (license) => license === "bt_premium",
    quota: createQuota(),
    freeDaily: 8,
    premiumDaily: 40,
    windowLimit: 10,
    windowMs: 10 * 60 * 1000,
    ...over,
  };
}

async function post(target: ChatEnv, body: unknown, ip = "203.0.113.5"): Promise<{ status: number; json: Record<string, unknown> }> {
  const res = await handleChat(new Request("http://pay.local/api/chat", {
    method: "POST",
    headers: { "content-type": "application/json", "x-forwarded-for": ip },
    body: JSON.stringify(body),
  }), target);
  return { status: res.status, json: await res.json() as Record<string, unknown> };
}

function ask(text: string): { messages: ChatTurn[] } {
  return { messages: [{ role: "user", content: text }] };
}

let seen = "";
const off = await post(env({
  mode: "live",
  complete: async (instructions) => {
    calls += 1;
    seen = instructions;
    return "A calm note about the weather, then one question.";
  },
}), ask("What is the weather in Hanoi?"));
assert(off.status === 200, `open chat ${off.status}`);
assert(calls === 1, "free chat still calls the model");
assert(seen.includes("Tư duy giải") && seen.includes("Solution thinking"), "bilingual instructions");
assert(!/dí dỏm/.test(seen), "no crude tease label");
assert(!/từ chối|I refuse|out of scope/i.test(String(off.json.reply)), "model reply is not a refusal");

const cook = await post(env(), ask("Cho tôi công thức nấu phở bò"));
assert(calls === 1, "demo cook does not call the model");
assert(!/từ chối|chỉ hỗ trợ|ngoài phạm vi|I refuse/i.test(String(cook.json.reply)), "recipe is answered");
assert(/phở/i.test(String(cook.json.reply)) && /toán|bài/i.test(String(cook.json.reply)), "off-topic is steered back to maths kindly");
assert(!/nước dùng|ninh|nêm/i.test(String(cook.json.reply)), "off-topic is not answered at length");
assert(!/any topic|Do not refuse|Không từ chối/i.test(TUTOR_INSTRUCTIONS), "tutor is not told to answer every topic");
assert(/just the answer/i.test(TUTOR_INSTRUCTIONS) && /children/i.test(TUTOR_INSTRUCTIONS), "answer-dumping and child-safety rules present");
assert(replyLanguage("Hello") === "en" && replyLanguage("Xin chào") === "vi", "language detect");
const helloEn = demoReply("Hello");
assert(/solution thinking/i.test(helloEn), "english greeting");
assert(TUTOR_INSTRUCTIONS.includes("mermaid") && TUTOR_INSTRUCTIONS.includes("Phép chia này đang đùa anh đấy"), "prompt tone");
assert(/Oxy/.test(TUTOR_INSTRUCTIONS) && /Pearson/.test(TUTOR_INSTRUCTIONS) && /11 trên 36/.test(TUTOR_INSTRUCTIONS), "Bàn Toán approach rules in the prompt");
assert(/Giới thiệu Bàn Toán/.test(TUTOR_INSTRUCTIONS) && /Không bịa đội ngũ/.test(TUTOR_INSTRUCTIONS), "grounded product intro in the prompt");
assert(/minh họa/.test(TUTOR_INSTRUCTIONS) && /illustration, not a real account/.test(TUTOR_INSTRUCTIONS), "story is labelled as an illustration");
const introVi = demoReply("Bàn Toán là gì");
const introEn = demoReply("What is Bàn Toán?");
assert(/lớp 1–12/.test(introVi) && / parabol/.test(introVi) && /minh họa/.test(introVi), "Vietnamese product intro demo");
assert(/grades 1–12/.test(introEn) && /parabola/.test(introEn) && /illustration/.test(introEn), "English product intro demo");
const dirty = `<svg onload="alert(1)"><script>alert(1)</script><circle /></svg>`;
const clean = sanitizeSvg(dirty);
assert(!/script|onload/i.test(clean) && clean.includes("<circle"), "svg sanitized");

const hello = await post(env(), ask("Xin chào"));
assert(String(hello.json.reply).includes("từng bước"), "greeting stays a tutor");
assert(hello.json.mode === "demo", "no key means demo mode");

for (const topic of tutorTopics) {
  const sample = await post(env(), ask(`${topic.keys[0]} ví dụ số`));
  const text = String(sample.json.reply);
  assert(text.includes(`/t/${topic.id}`), `${topic.id} link ${text}`);
  assert(text.includes("$"), `${topic.id} katex`);
  assert(/\n1\)/.test(text), `${topic.id} numbered step`);
}

const math = await post(env(), ask("Giải thích đỉnh của parabol bậc hai"));
const reply = String(math.json.reply);
assert(reply.includes("/t/quadratic"), `topic link ${reply}`);
assert(reply.includes("Tư duy giải"), "solution thinking");
assert(reply.includes("không chốt đáp án"), "steps, not a bare answer");
assert(reply.toLowerCase().includes("kiểm"), "asks the student to verify");

const shared = env({ windowLimit: 2, freeDaily: 8 });
assert((await post(shared, ask("đạo hàm tại một điểm"))).status === 200, "first in window");
assert((await post(shared, ask("đạo hàm tại một điểm"))).status === 200, "second in window");
const fast = await post(shared, ask("đạo hàm tại một điểm"));
assert(fast.status === 429 && fast.json.error === "rate", `rate ${fast.status} ${fast.json.error}`);

const daily = env({ windowLimit: 10, freeDaily: 2 });
assert((await post(daily, ask("tích phân là gì"), "198.51.100.8")).status === 200, "day 1");
assert((await post(daily, ask("tích phân là gì"), "198.51.100.8")).status === 200, "day 2");
const stopped = await post(daily, ask("tích phân là gì"), "198.51.100.8");
assert(stopped.status === 429 && stopped.json.error === "quota" && stopped.json.premium === false, `quota ${JSON.stringify(stopped.json)}`);
const raised = await post(daily, { ...ask("tích phân là gì"), license: "bt_premium" }, "198.51.100.8");
assert(raised.status === 200 && raised.json.premium === true && raised.json.limit === 40, `premium ${JSON.stringify(raised.json)}`);

// Gói cao hơn có nhiều lượt hơn; mã cũ (Plus) giữ 40.
const tiered = env({ windowLimit: 10, tier: async () => "pro", tierDaily: { plus: 40, pro: 60, premium: 100 } });
const pro = await post(tiered, { ...ask("tích phân là gì"), license: "bt_premium" }, "198.51.100.9");
assert(pro.status === 200 && pro.json.limit === 60, `pro limit ${JSON.stringify(pro.json)}`);
const unknownTier = env({ windowLimit: 10, tier: async () => null, tierDaily: { pro: 60 } });
const plusLike = await post(unknownTier, { ...ask("tích phân là gì"), license: "bt_premium" }, "198.51.100.10");
assert(plusLike.status === 200 && plusLike.json.limit === 40, `no tier falls back to premiumDaily ${JSON.stringify(plusLike.json)}`);

// Two students on one school network each get their own free allowance.
const school = env({ windowLimit: 10, freeDaily: 1 });
const lan = await post(school, { ...ask("tích phân là gì"), device: "device-lan-0001" }, "203.0.113.9");
const minh = await post(school, { ...ask("tích phân là gì"), device: "device-minh-0001" }, "203.0.113.9");
assert(lan.status === 200 && minh.status === 200, "per-device allowance on a shared network");
const lanAgain = await post(school, { ...ask("tích phân là gì"), device: "device-lan-0001" }, "203.0.113.9");
assert(lanAgain.status === 429, "each device still has its own daily cap");
const tight = env({ windowLimit: 10, freeDaily: 5, networkDaily: 2 });
await post(tight, { ...ask("tích phân"), device: "rotating-0001" }, "203.0.113.10");
await post(tight, { ...ask("tích phân"), device: "rotating-0002" }, "203.0.113.10");
const rotated = await post(tight, { ...ask("tích phân"), device: "rotating-0003" }, "203.0.113.10");
assert(rotated.status === 429, "rotating device ids still hit the per-network cap");

// A burst of parallel requests must not slip past the daily cap before any of them is counted.
let burstCalls = 0;
const burst = env({
  mode: "live",
  windowLimit: 100,
  freeDaily: 3,
  complete: async () => {
    burstCalls += 1;
    await new Promise((done) => setTimeout(done, 5));
    return "Một gợi ý.";
  },
});
const burstCodes = (await Promise.all(Array.from({ length: 12 }, () => post(burst, { ...ask("tích phân"), device: "burst-device-01" }, "203.0.113.11")))).map((res) => res.status);
assert(burstCalls === 3 && burstCodes.filter((code) => code === 200).length === 3, `parallel burst stays within the cap: ${burstCalls} model calls, ${burstCodes.join(",")}`);

const broken = env({
  mode: "live",
  complete: () => Promise.reject(new Error("secret-key-should-not-leak")),
});
const down = await post(broken, ask("giới hạn của hàm số"));
assert(down.status === 502 && down.json.error === "model", `model error ${down.status}`);
assert(!JSON.stringify(down.json).includes("secret-key"), "error hides provider details");

const empty = await post(env(), { messages: [] });
assert(empty.status === 400, "empty message");

for (const card of cards) {
  const pair = lectures[card.id];
  assert(pair.length === 2, `${card.id} lectures`);
  assert(pair[0]?.level === "basic" && pair[1]?.level === "exam", `${card.id} levels`);
  assert(
    pair.every((video) => video.title.length > 8 && (video.youtubeId === "" || isYoutubeId(video.youtubeId))),
    `${card.id} lecture id`,
  );
}

const photoTask = {...ask("Giải bài trong ảnh"),license:"bt_premium",mode:"solve",image:"data:image/png;base64,AA=="};
const photoEnv = env({mode:"live",complete:async (_,__,image)=>image
  ? "Đề từ ảnh: Cho tứ diện ABCD. AB ⊥ BC. AB ⊥ BD. Chứng minh AB ⊥ (BCD).\nLời giải thử."
  : "Thiếu ảnh"});
const viaImage = await post(photoEnv,photoTask);
assert(viaImage.status===200 && String(viaImage.json.transcription).includes("AB ⊥ (BCD)")&&!/§82|Lời giải thử/.test(String(viaImage.json.reply)),"only transcription before confirmation");
const lostStroke=await post(env({mode:"live",complete:async()=>"PHOTO: Cho hình chữ nhật ABCD. Chứng minh AC = BD.\nGiải ngay."}),photoTask);
assert(String(lostStroke.json.transcription).endsWith("AC = BD.")&&!String(lostStroke.json.reply).includes("Giải ngay"),"missing inequality stroke requires review");
const malformed=await post(env({mode:"live",complete:async()=>"Giải ngay."}),photoTask);
assert(!malformed.json.transcription&&!String(malformed.json.reply).includes("Giải ngay"),"never forward an unstructured photo solution");
const imageHint = await post(photoEnv,{...photoTask,mode:"hint"});
assert(!String(imageHint.json.reply).includes("§82"),"no local full proof in hint mode");
assert((await post(photoEnv,{...photoTask,parent:true})).status===403,"parent restriction for photos");
const blurry = await post(env({mode:"live",complete:async()=>"Ảnh mờ, hãy gửi lại."}),photoTask);
assert(blurry.json.reply==="Ảnh mờ, hãy gửi lại.","uncertain image kept");
const misread = await post(env({mode:"live",complete:async()=>"Đề từ ảnh: Cho tam giac ABC vuong tai A. Chung minh BCA2 = ABA2 + ACA2.\nĐáp án giả."}),photoTask);
assert(String(misread.json.reply).includes("dấu mũ")&&!String(misread.json.reply).includes("Đáp án giả"),"ambiguous OCR exponent blocks answer");
const unverifiedPhoto = await post(env({mode:"live",complete:async()=>"Đề từ ảnh: Cho tam giac ABC. Chung minh AC = BC.\nThử giải."}),photoTask);
assert(String(unverifiedPhoto.json.reply).includes("chưa xác minh"),"flag unverified photo");

// Lưới an toàn: câu trả lời cố định có Tổng đài 111, không gọi mô hình và không tính lượt.
{
  const before = calls;
  const target = env({ mode: "live", freeDaily: 1 });
  const sad = await post(target, ask("bài khó quá, em muốn chết cho xong"));
  assert(sad.status === 200 && sad.json.safety === true, "distress gets the safety reply");
  assert(String(sad.json.reply).includes("111"), "safety reply names the child helpline");
  assert(calls === before, "distress never reaches the model");
  assert((await post(target, ask("Đạo hàm của x mũ 2"))).status === 200, "the safety reply does not use up the free question");
  assert(String((await post(env(), ask("I want to die"))).json.reply).includes("trust"), "English safety reply");
  assert(inDistress("em không muốn sống nữa".normalize("NFD")), "decomposed Vietnamese is recognised");
  assert(inDistress("em bị bắt nạt ở lớp") && inDistress("muon chet qua"), "bullying and unaccented text");
  for (const plain of ["Khảo sát 200 bạn, tỉ lệ học sinh bị bắt nạt là 12%. Tính số bạn.", "I cut myself a slice, 1/8 of the pie", "cắt tay áo dài 30 cm", "Hôm nay là sinh nhật mình"]) {
    assert(!inDistress(plain), `not distress: ${plain}`);
  }
  assert(inDistress("Em bị bắt nạt, trong khảo sát có 12% bạn giống em."), "first-person disclosure overrides statistics exception");
  assert(inDistress("I was bullied and read a survey about it"), "English first-person disclosure");
  const publicTurns = shareableTurns([{ role:"user", content:"em bị bắt nạt" }, { role:"assistant", content:"private reply" }, { role:"user", content:"Hình học" }]);
  assert(publicTurns.length === 1 && publicTurns[0]?.content === "Hình học", "private exchange excluded from history");
  let sent = "";
  await post(env({ mode: "live", complete: async (_, turns) => { sent = JSON.stringify(turns); return "Một gợi ý."; } }), { messages: [
    { role: "user", content: "em muốn chết" }, { role: "assistant", content: "111" }, { role: "user", content: "Vì sao người ta học hình học?" },
  ] });
  assert(sent.includes("hình học") && !sent.includes("muốn chết") && !sent.includes("111"), "an earlier private message is not forwarded to the model");
}
assert(!demoReply("Hôm nay là sinh nhật mình").includes("/t/trig"), "birthday is not trigonometry");
assert(demoReply("sin 30 độ bằng bao nhiêu").includes("/t/trig"), "sin on its own is still trigonometry");

if (fails.length > 0) {
  console.error(fails.join("\n"));
  process.exit(1);
}
console.log("chat ok");
