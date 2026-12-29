/**
 * The deeper part of the on-device tutor: when the verified solvers (localTutor.ts) cannot answer, read the
 * learner's wrong attempt for its cause, or answer a doubt from the app's explanation cards. Everything runs in
 * the browser from Bàn Toán's own content; nothing is sent out. Loaded on demand, so the first page stays small.
 */
import { asksWhyWrong } from "../lib/errorCauses.ts";

type Turn = { role: "user" | "assistant"; content: string };

/** The on-device tutor's reply needs a deeper look: it could not verify the problem. */
export function unverified(reply: string): boolean {
  return /chưa kiểm chứng được|cannot verify this yet/i.test(reply);
}

export async function deeperReply(turns: Turn[], options: { en: boolean; mode: string; grade?: number }): Promise<string | null> {
  const users = turns.filter((t) => t.role === "user");
  const last = users.at(-1)?.content ?? "";
  if (!last.trim()) return null;
  const previous = users.at(-2)?.content;
  if (options.mode === "check" || asksWhyWrong(last)) {
    const { offlineMistakeAnswer } = await import("../../server/chat/mistakes.ts");
    const answer = await offlineMistakeAnswer(last, previous, { en: options.en, grade: options.grade });
    if (answer) return answer;
  }
  // The explanation cards are written in Vietnamese, so an English doubt gets nothing more here.
  if (options.en) return null;
  const { offlineDoubtAnswer } = await import("../../server/chat/doubts.ts");
  return offlineDoubtAnswer(last, { en: options.en, grade: options.grade });
}
