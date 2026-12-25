import { reasonLocal } from "./reasonLocal.ts"
import { Wllama } from "@wllama/wllama";
import wasm from "@wllama/wllama/esm/wasm/wllama.wasm?url";

export async function generate(question:string, en:boolean, mode:string, file:File|null) {
  let engine = new Wllama({default:new URL(wasm,location.href).href});
  try {
    // Load base model first
    const baseBlob = file ?? await (await fetch("/bt-local.gguf")).blob();
    if (await baseBlob.slice(0,4).text() !== "GGUF") throw Error("GGUF");
    const config = { n_gpu_layers: 0, n_threads: 1, n_ctx: 1536 };
    const adapter = file ? null : await fetch("/bt-local-lora.gguf")
      .then(res => res.ok ? res.blob() : null).catch(() => null);
    if (adapter && await adapter.slice(0, 4).text() === "GGUF") {
      try {
        await engine.loadModel([baseBlob], { ...config, lora_adapters: [{ blob: adapter, scale: 1 }] });
      } catch {
        await engine.exit().catch(() => {});
        engine = new Wllama({default:new URL(wasm,location.href).href});
        await engine.loadModel([baseBlob], config);
      }
    } else {
      await engine.loadModel([baseBlob], config);
    }

    return await reasonLocal(question,en,mode,async(system,user,limit)=>{
      const answer=await engine.createChatCompletion({
        messages:[{role:"system",content:system},{role:"user",content:user}],
        temperature:0,max_tokens:limit
      });
      return answer.choices[0]?.message.content ?? "";
    });
  } finally { await engine.exit(); }
}