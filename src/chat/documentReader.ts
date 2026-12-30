import { pageText } from "./pdfText.ts";
export const acceptedDocuments = ".pdf,.docx,.doc";
export const isDocument = (file?: File) => !!file && /\.(pdf|docx?)$/i.test(file.name);
export function validateDocument(file: File) {
  if (!isDocument(file) || !file.size) throw Error("invalid");
  if (file.size > 10 * 1024 * 1024) throw Error("large");
}

async function readPdf(file: File, signal: AbortSignal) {
  const [pdf, worker] = await Promise.all([
    import("pdfjs-dist"), import("pdfjs-dist/build/pdf.worker.min.mjs?url"),
  ]);
  const data = await file.arrayBuffer();
  signal.throwIfAborted();
  pdf.GlobalWorkerOptions.workerSrc = worker.default;
  const task = pdf.getDocument({data, useWorkerFetch:false, useWasm:false, disableFontFace:true});
  const close = () => { void task.destroy().catch(()=>{}); };
  signal.addEventListener("abort", close, {once:true});
  try {
    const document = await task.promise;
    if (document.numPages > 100) throw Error("large");
    const pages: string[] = [];
    let size = 0;
    for (let i=1;i<=document.numPages;i++) {
      signal.throwIfAborted();
      const page = await document.getPage(i);
      const content = await page.getTextContent();
      const text = pageText(content.items.filter(item => "str" in item));
      page.cleanup();
      size += text.length;
      if (size > 500000) throw Error("large");
      pages.push(text);
    }
    return pages;
  } finally {
    signal.removeEventListener("abort", close);
    if (!signal.aborted) close();
  }
}

function readWord(file: File, signal: AbortSignal) {
  return new Promise<string[]>((resolve,reject)=>{
    signal.throwIfAborted();
    const worker = new Worker(new URL("./wordReader.worker.ts",import.meta.url),{type:"module"});
    const stop = () => {
      worker.terminate();
      signal.removeEventListener("abort",fail);
    };
    function fail() { stop(); reject(Error("invalid")); }
    signal.addEventListener("abort",fail,{once:true});
    worker.onerror = fail;
    worker.onmessage = ({data}:MessageEvent<string|null>) => {
      stop();
      if (data === null) reject(Error("invalid"));
      else resolve([data.trim()]);
    };
    worker.postMessage(file);
  });
}

export async function readDocument(file: File, signal: AbortSignal) {
  validateDocument(file);
  const pages = await (/\.pdf$/i.test(file.name) ? readPdf(file,signal) : readWord(file,signal));
  if (!pages.some(Boolean)) throw Error("empty");
  return pages;
}
