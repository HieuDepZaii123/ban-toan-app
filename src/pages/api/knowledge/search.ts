import type { ApiRequest, ApiResponse } from "../types.ts";
import { loadKnowledgeEn } from "../../../content/i18n/load";

export default async function handler(req: ApiRequest, res: ApiResponse) {
  const { topic, query } = req.query;
  
  try {
    const dict = await loadKnowledgeEn(topic as string);
    
    // Simple text search through dictionary values
    const results = Object.entries(dict ?? {})
      .filter(([key]) => key.toLowerCase().includes((query as string)?.toLowerCase() || ''))
      .map(([key, value]) => ({ key, value }));
    
    res.status(200).json({ topic: topic, query: query, results });
  } catch {
    res.status(404).json({ error: "Topic not found" });
  }
}