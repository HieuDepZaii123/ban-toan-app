import {execFile} from "node:child_process";
import {existsSync} from "node:fs";
import type {IncomingMessage, ServerResponse} from "node:http";
import {join, resolve} from "node:path";
import {timingSafeEqual} from "node:crypto";
import type {Plugin} from "vite";
import {boardSource} from "../src/workshop/boardCertificate.ts";
import {BoardError, prepareBoard, type BoardRequest, type BoardResult} from "../src/workshop/boardRequest.ts";
import {proofKey} from "./boardProofKey.ts";
import {checkedProofs} from "./boardProofs.generated.ts";
import {leanRuntimeEnv} from "./leanRuntime.ts";
export {boardSource};
export type {BoardRequest, BoardResult};

export class LeanUnavailable extends Error {}
const maxBytes = 64 * 1024;
const localHosts = /^(localhost|127\.0\.0\.1|\[::1\])(:\d+)?$/i;
const localAddresses = new Set(["127.0.0.1","::1","::ffff:127.0.0.1"]);

function executable() {
  const file = process.platform === "win32" ? "lean.exe" : "lean";
  const local = resolve("../lean-4.24.0-windows/bin",file);
  if (process.env.LEAN_BIN_DIR) return join(process.env.LEAN_BIN_DIR,file);
  return existsSync(local) ? local : file;
}

// Do not expose a source-code endpoint. Only run code from boardSource.
// Core Lean suffices, so there is no per-request Lake build or package download.
export async function verifyBoard(data: BoardRequest): Promise<BoardResult> {
  const {scope,source} = boardSource(data);
  return new Promise((accept,reject) => {
    const proc = execFile(executable(),["-j1","-M640","-DwarningAsError=true","--stdin"],
      {timeout: 18000,windowsHide:true,maxBuffer:2*1024*1024,encoding:"utf8"},
      (error,out,err) => {
        const transcript = out + "\n" + err;
        if (error) {
          if (error.code !== 1 || error.killed || error.signal ||
              /heartbeats|stack overflow|out of memory|unknown module|failed to load|maximum number of ring steps/i.test(transcript))
            reject(new LeanUnavailable("Lean unavailable or resource limit reached"));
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
  prepare?: () => Promise<boolean>;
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
    // No theorem, coordinates or proof result. A verification arriving
    // during extraction shares leanRuntimeEnv's promise instead of a 429.
    if (req.headers["x-lean-prepare"] === "1") {
      if (req.headers["transfer-encoding"] || Number(req.headers["content-length"] ?? 0) !== 0) {
        send(400); return;
      }
      try {
        send(!options.prepare || await options.prepare() ? 204 : 503);
      } catch { send(503); }
      return;
    }
    if (busy) {send(429); return}
    busy = true;
    try {
      const data = await readBoard(req);
      const result = await verify(data);
      send(200,result);
    } catch(error) {
      if (error instanceof LeanUnavailable) send(503,{error:"unavailable"});
      else if (error instanceof PayloadTooLarge) send(413);
      else if (error instanceof BoardError) send(400,{error:error.issue});
      else if (error instanceof SyntaxError) send(400);
      else send(503,{error:"unavailable"});
    } finally {busy = false}
  };
}

// Accept a goal without a live Lean worker only when its exact generated
// certificate was already verified by scripts/check-board-catalog.ts.
function catalogMatch(data: BoardRequest, scope: BoardResult["scope"], source: string): BoardResult | null {
  if (scope !== "construction") return null;
  const {kind, links} = prepareBoard(data);
  if (links.length !== 1) return null;
  return checkedProofs.has(proofKey(links[0]!.shape, kind, source))
    ? {scope, verified: true, via: "catalog"} : null;
}

// Fixed server-side address only. The browser cannot choose the upstream,
// provide code, control authentication, or force network redirects.
export function hostedVerifier(url?: string, token?: string) {
  return async (data: BoardRequest): Promise<BoardResult> => {
    const {scope, source} = boardSource(data);
    const fromCatalog = () => catalogMatch(data, scope, source);
    if (!url) {
      if (process.env.VERCEL && !process.env.LEAN_BIN_DIR) {
        if (!(await leanRuntimeEnv())) {
          const known = fromCatalog();
          if (known) return known;
          throw new LeanUnavailable();
        }
      }
      try {
        return await verifyBoard(data);
      } catch (error) {
        const known = fromCatalog();
        if (known) return known;
        throw error;
      }
    }
    try {
      const target = new URL(url);
      if (!token || target.username || target.password ||
          (target.protocol !== "https:" && !(target.protocol === "http:" && localHosts.test(target.host))))
        throw new LeanUnavailable();
      const response = await fetch(target,{
        method:"POST",redirect:"error",signal:AbortSignal.timeout(21000),
        headers:{"Content-Type":"application/json",Authorization:"Bearer " + token},
        body:JSON.stringify(data),
      });
      if (!response.ok || !response.headers.get("content-type")?.startsWith("application/json")) throw new LeanUnavailable();
      const result = await response.json() as Partial<BoardResult>;
      if (result?.scope !== scope || typeof result.verified !== "boolean" || result.via !== undefined)
        throw new LeanUnavailable();
      return {scope,verified:result.verified};
    } catch {
      const known = fromCatalog();
      if (known) return known;
      throw new LeanUnavailable();
    }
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
