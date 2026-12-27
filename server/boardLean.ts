import {execFile} from "node:child_process";
import {existsSync} from "node:fs";
import type {IncomingMessage, ServerResponse} from "node:http";
import {join, resolve} from "node:path";
import {timingSafeEqual} from "node:crypto";
import type {Plugin} from "vite";
import {boardSources, boardSource} from "../src/workshop/boardCertificate.ts";
import {BoardError, type BoardRequest, type BoardResult} from "../src/workshop/boardRequest.ts";
import {proofKey} from "./boardProofKey.ts";
import {checkedProofs} from "./boardProofs.generated.ts";
export {boardSource};
export type {BoardRequest, BoardResult};

export class LeanUnavailable extends Error {}
class LeanLimit extends LeanUnavailable {}
export class LeanBusy extends Error {}
const maxBytes = 64 * 1024;
const localHosts = /^(localhost|127\.0\.0\.1|\[::1\])(:\d+)?$/i;
const localAddresses = new Set(["127.0.0.1","::1","::ffff:127.0.0.1"]);

function executable() {
  const file = process.platform === "win32" ? "lean.exe" : "lean";
  const local = resolve("../lean-4.24.0-windows/bin",file);
  if (process.env.LEAN_BIN_DIR) return join(process.env.LEAN_BIN_DIR,file);
  return existsSync(local) ? local : file;
}

function runLean(scope: BoardResult["scope"], source: string, timeout: number): Promise<BoardResult> {
  return new Promise((accept,reject) => {
    const proc = execFile(executable(),["-j1","-M640","-DwarningAsError=true","--stdin"],
      {timeout,windowsHide:true,maxBuffer:2*1024*1024,encoding:"utf8"},
      (error,out,err) => {
        const transcript = out + "\n" + err;
        if (error) {
          if (error.killed || /heartbeats|stack overflow|out of memory|maximum number of (?:ring steps|case-splits)|maximum recursion depth/i.test(transcript))
            reject(new LeanLimit("Lean resource limit reached"));
          else if (error.code !== 1 || error.signal || /unknown module|failed to load/i.test(transcript))
            reject(new LeanUnavailable("Lean unavailable"));
          else if (/\berror:/.test(transcript)) accept({scope,verified:false});
          else reject(new LeanUnavailable("Incomplete Lean output"));
          return;
        }
        if (!/^'boardGoal' (?:depends on axioms:|does not depend on any axioms)/m.test(transcript) ||
            /\bsorryAx\b|\berror:/.test(transcript)) {
          reject(new LeanUnavailable("Missing proof or unexpected Lean output"));
          return;
        }
        accept({scope,verified:true});
      });
    proc.stdin?.on("error",() => reject(new LeanUnavailable("Cannot send certificate")));
    proc.stdin?.end(source,"utf8");
  });
}

// Do not expose a source-code endpoint. Only run code from boardSource.
// Core Lean suffices, so there is no per-request Lake build or package download.
// If a general construction certificate exceeds the solver budget, retry with
// the exact-coordinate snapshot and report that narrower scope honestly.
export async function verifyBoard(data: BoardRequest): Promise<BoardResult> {
  return verifyCandidates(boardSources(data));
}

async function verifyCandidates([first, fallback]: ReturnType<typeof boardSources>): Promise<BoardResult> {
  if (!first) throw new LeanUnavailable("No usable certificate");
  // Reserve part of the upstream/client timeout for a small numeric retry.
  const deadline = Date.now() + 22000;
  try {
    return await runLean(first.scope, first.source, fallback ? 18000 : 21000);
  } catch (error) {
    if (!(error instanceof LeanLimit) || !fallback) throw error;
    const remaining = deadline - Date.now();
    if (remaining <= 0) throw error;
    return runLean(fallback.scope, fallback.source, remaining);
  }
}

class PayloadTooLarge extends Error {}
async function readBoard(req: IncomingMessage & {body?: unknown}) {
  if (Number(req.headers["content-length"]) > maxBytes) throw new PayloadTooLarge();
  let source: string;
  if (req.body !== undefined) {
    source = typeof req.body === "string" ? req.body :
      Buffer.isBuffer(req.body) ? req.body.toString("utf8") : JSON.stringify(req.body);
  } else {
    const chunks: Buffer[] = [];
    let size = 0;
    for await (const chunk of req) {
      const buf = Buffer.from(chunk);
      size += buf.length;
      if (size > maxBytes) throw new PayloadTooLarge();
      chunks.push(buf);
    }
    source = Buffer.concat(chunks).toString("utf8");
  }
  if (Buffer.byteLength(source)>maxBytes) throw new PayloadTooLarge();
  return JSON.parse(source) as BoardRequest;
}

function authorized(header: string | undefined, secret: string) {
  if (!header || !secret) return false;
  const actual = Buffer.from(header), expected = Buffer.from("Bearer " + secret);
  return actual.length === expected.length && timingSafeEqual(actual,expected);
}

type LeanHandlerOptions = {
  loopbackOnly?: boolean;
  serviceToken?: string;
  verify?: (data: BoardRequest) => Promise<BoardResult>;
};
export function leanHandler(options: LeanHandlerOptions = {}) {
  let busy = false;
  const verify = options.verify ?? verifyBoard;
  return async function handle(req: IncomingMessage,res: ServerResponse) {
    const send = (status: number,body?: unknown) => {
      res.writeHead(status,{"Content-Type":"application/json","Cache-Control":"no-store",
        "X-Content-Type-Options":"nosniff"}).end(body === undefined ? undefined : JSON.stringify(body));
    };
    const host = req.headers.host ?? "";
    const origin = req.headers.origin;
    const hostOk = !options.loopbackOnly || (localHosts.test(host) && localAddresses.has(req.socket.remoteAddress ?? ""));
    const originOk = options.serviceToken !== undefined
      ? authorized(req.headers.authorization, options.serviceToken)
      : !!host && (origin === "http://" + host || origin === "https://" + host);
    const type = String(req.headers["content-type"]??"").split(";")[0]!.trim().toLowerCase();
    if (req.method !== "POST" || !hostOk || !originOk || type !== "application/json") {
      send(403); return;
    }
    if (busy) {send(429); return}
    busy = true;
    try {
      const data = await readBoard(req);
      const result = await verify(data);
      send(200,result);
    } catch(error) {
      if (error instanceof LeanBusy) send(429);
      else if (error instanceof LeanUnavailable) send(503,{error:"unavailable"});
      else if (error instanceof PayloadTooLarge) send(413);
      else if (error instanceof BoardError) send(400,{error:error.issue});
      else if (error instanceof SyntaxError) send(400);
      else send(503,{error:"unavailable"});
    } finally {busy = false}
  };
}

// Run validation and regenerate the full Lean statement before any lookup.
// Never use an old proof for a coordinate check or to overrule a live verdict.
function catalogResult(kind: string, [first]: ReturnType<typeof boardSources>): BoardResult {
  if (first?.scope === "construction" && first.construction &&
      checkedProofs.has(proofKey(first.construction, kind, first.source))) {
    return {scope:"construction", verified:true, via:"catalog"};
  }
  throw new LeanUnavailable();
}

// Fixed server-side address only. The browser cannot choose the upstream,
// provide code, control authentication, or force network redirects.
export function hostedVerifier(url?: string, token?: string) {
  return async (data: BoardRequest): Promise<BoardResult> => {
    const candidates = boardSources(data);
    const fallback = () => catalogResult(data.kind, candidates);
    if (!url) {
      if (process.env.VERCEL && !process.env.LEAN_BIN_DIR) return fallback();
      try {
        return await verifyCandidates(candidates);
      } catch (error) {
        if (error instanceof LeanUnavailable) return fallback();
        throw error;
      }
    }
    if (!token || !URL.canParse(url)) throw new LeanUnavailable();
    const target = new URL(url);
    if (target.username || target.password ||
        (target.protocol !== "https:" && !(target.protocol === "http:" && localHosts.test(target.host))))
      throw new LeanUnavailable();
    let response: Response;
    try {
      response = await fetch(target,{
        method:"POST",redirect:"error",signal:AbortSignal.timeout(24000),
        headers:{"Content-Type":"application/json",Authorization:"Bearer " + token},
        body:JSON.stringify(data),
      });
    } catch {
      return fallback();
    }
    if (response.status === 429) throw new LeanBusy();
    if (response.status >= 500) return fallback();
    if (!response.ok || !response.headers.get("content-type")?.startsWith("application/json")) throw new LeanUnavailable();
    const result: Partial<BoardResult> | null = await response.json().catch(() => null);
    // The worker must report an actual attempt at one of these certificates.
    // An invalid reply is not an outage and cannot be upgraded to a success.
    if (!result || typeof result.verified !== "boolean" || result.via !== undefined)
      throw new LeanUnavailable();
    const match = candidates.find(candidate => candidate.scope === result.scope);
    if (!match) throw new LeanUnavailable();
    return {scope:match.scope, verified:result.verified};
  };
}

export function boardLean(): Plugin {
  return {
    name:"local-board-lean",apply:"serve",
    configureServer(server) {
      server.middlewares.use("/api/board-lean",leanHandler({loopbackOnly:true}));
    },
    configurePreviewServer(server) {
      server.middlewares.use("/api/board-lean",leanHandler({loopbackOnly:true}));
    },
  };
}
