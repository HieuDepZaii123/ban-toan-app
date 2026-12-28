import {createServer} from "node:http";
import {leanHandler} from "../server/boardLean.ts";

const port = Number(process.env.BOARD_LEAN_PORT ?? "8787");
if (!Number.isInteger(port) || port <= 0 || port > 65535) throw new Error("Invalid BOARD_LEAN_PORT");
const host = process.env.BOARD_LEAN_HOST || "127.0.0.1";
const token = process.env.BOARD_LEAN_TOKEN;
const local = ["127.0.0.1","::1","localhost"].includes(host);
if (!local && !token) throw new Error("A non-local worker requires BOARD_LEAN_TOKEN and a TLS reverse proxy");
const handle = leanHandler(token ? {serviceToken:token} : {loopbackOnly:true});
const server = createServer({requestTimeout:10000,headersTimeout:8000},(req,res) => {
  if (req.url !== "/api/board-lean") {res.writeHead(404).end(); return}
  void handle(req,res);
});
server.listen(port,host,() => console.log("Board Lean worker listening on %s port %d",host,port));
