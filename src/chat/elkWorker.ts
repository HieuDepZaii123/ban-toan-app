import ELK, { type ElkLayoutArguments, type ElkNode } from "elkjs/lib/elk-api.js";
import workerUrl from "elkjs/lib/elk-worker.min.js?url";

// Mermaid's ELK renderer creates an engine for each layout and never disposes it.
// Keep the computation off the UI thread and own the worker for just that request.
export default class ElkWorker {
  async layout(graph: ElkNode, options?: ElkLayoutArguments) {
    const worker = new Worker(workerUrl);
    let timer: number | undefined;
    try {
      const failed = new Promise<never>((_, reject) => {
        worker.onerror = () => reject(new Error("ELK worker unavailable"));
        timer = window.setTimeout(() => reject(new Error("ELK layout timed out")), 30000);
      });
      const engine = new ELK({ workerFactory: () => worker });
      // Mermaid attaches drawing callbacks to its nodes. ELK only consumes the JSON graph.
      const data: ElkNode = JSON.parse(JSON.stringify(graph));
      return await Promise.race([engine.layout(data, options), failed]);
    } finally {
      window.clearTimeout(timer);
      worker.terminate();
    }
  }
}
