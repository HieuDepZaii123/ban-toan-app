import { nodeHandler } from "../http/bridge.ts";
import { chatEnv, checkEnv } from "./env.ts";
import { handleCheck } from "./check.ts";
import { handleChat, MAX_IMAGE_CHARS } from "./handlers.ts";

/**
 * Một ảnh đề bài (tối đa MAX_IMAGE_CHARS ký tự base64, trình duyệt nén ảnh 1600 px còn 200–600 KB)
 * cộng 8 lượt × 1500 ký tự. Phần 128 KB thừa đủ cho UTF-8 và JSON. Vercel nhận tới 4,5 MB.
 */
export const CHAT_MAX_BYTES = MAX_IMAGE_CHARS + 128 * 1024;

/**
 * One serverless function serves both the tutor and marking: `/api/chat?do=check` goes to marking.
 * (Vercel's Hobby plan allows 12 functions per deployment, and api/ already has 12.)
 */
export const adaptChat = nodeHandler(
  (request) => (isCheck(request) ? handleCheck(request, checkEnv()) : handleChat(request, chatEnv())),
  { name: "chat", maxBytes: CHAT_MAX_BYTES },
);

export function isCheck(request: Request): boolean {
  return new URL(request.url).searchParams.get("do") === "check";
}

