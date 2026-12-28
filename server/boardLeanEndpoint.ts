import { hostedVerifier, leanHandler } from "./boardLean.ts";
import { leanRuntimeEnv } from "./leanRuntime.ts";

// Only the bundled Vercel runtime requires local preparation.
export default leanHandler({
  prepare: process.env.VERCEL && !process.env.BOARD_LEAN_URL ? leanRuntimeEnv : undefined,
  verify: hostedVerifier(process.env.BOARD_LEAN_URL, process.env.BOARD_LEAN_TOKEN),
});
