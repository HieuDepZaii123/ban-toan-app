import { createWorker, OEM, PSM } from "tesseract.js";
import workerPath from "../../node_modules/tesseract.js/dist/worker.min.js?url";
import corePath from "../../node_modules/tesseract.js-core/tesseract-core-lstm.wasm.js?url";
export async function readPrint(url: string) {
  const worker = await createWorker("vie+eng", OEM.LSTM_ONLY, {
    langPath:location.origin+"/bt-ocr", workerPath, corePath, workerBlobURL:false, cacheMethod:"none",
  });
  try {
    const first = (await worker.recognize(url)).data;
    const text = first.text.trim();
    if (text.includes("\n")) return {text, uncertain:first.confidence < 85};
    await worker.setParameters({tessedit_pageseg_mode:PSM.SINGLE_LINE});
    const second = (await worker.recognize(url)).data;
    const other = second.text.trim();
    const uncertain = text.replace(/\s/g,"") !== other.replace(/\s/g,"") || first.confidence < 85;
    return {text: other && (!text || second.confidence > first.confidence) ? other : text, uncertain};
  }
  finally { await worker.terminate(); }
}


