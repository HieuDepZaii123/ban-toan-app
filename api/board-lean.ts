import {hostedVerifier, leanHandler} from "../server/boardLean.ts";

// In a serverless build keep the Lean installation on a protected worker.
// Neither the worker URL nor its bearer token is sent to the client.
export default leanHandler({
  verify: hostedVerifier(process.env.BOARD_LEAN_URL, process.env.BOARD_LEAN_TOKEN),
});
