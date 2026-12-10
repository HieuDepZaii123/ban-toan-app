import type { ApiResponse, QueryRequest } from "../types.ts";
import { loadKnowledgeEn } from "../../../content/i18n/load";

export default async function handler(req: QueryRequest, res: ApiResponse) {
  const { topic, query } = req.query;
  
  try {
    if (!topic) return res.status(400).json({ error: "Missing topic" });
    const dict = await loadKnowledgeEn(topic as string);
    
    if (!dict) return res.status(404).json({ error: "Topic not found" });
    // Simple text search through dictionary values
    const results = Object.entries(dict)
      .filter(([key]) => key.toLowerCase().includes((query as string)?.toLowerCase() || ''))
      .map(([key, value]) => ({ key, value }));
    
    res.status(200).json({ topic: topic, query: query, results });
  } catch (error) {
    res.status(404).json({ error: "Topic not found" });
  }
}