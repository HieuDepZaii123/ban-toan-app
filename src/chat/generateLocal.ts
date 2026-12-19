import { reasonLocal } from "./reasonLocal.ts"
import { Wllama } from "@wllama/wllama";
import wasm from "@wllama/wllama/esm/wasm/wllama.wasm?url";

export async function generate(question:string, en:boolean, mode:string, file:File|null) {
  const engine = new Wllama({default:new URL(wasm,location.href).href});
  try {
    // Load base model first
    const baseBlob = file ?? await (await fetch("/bt-local.gguf")).blob();
    if (await baseBlob.slice(0,4).text() !== "GGUF") throw Error("GGUF");
    await engine.loadModel([baseBlob],{n_gpu_layers:0,n_threads:1,n_ctx:1536});
    
    // Try to load LoRA adapter if available
    let loraLoaded = false;
    try {
      const loraBlob = await (await fetch("/bt-local-lora.gguf")).blob();
      if (await loraBlob.slice(0,4).text() === "GGUF") {
        await engine.loadAdapter([loraBlob], {n_gpu_layers:0,n_threads:1,n_ctx:1536, rank:8, alpha:8});
        loraLoaded = true;
        console.log("LoRA adapter loaded successfully");
      }
    } catch(e) {
      console.log("LoRA not available, using base model only");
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