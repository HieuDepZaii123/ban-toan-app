import type { ApiResponse, QueryRequest } from "../types.ts";
// In-memory store for progress (would be database in production)
const progressStore: Record<string, { completed: string[]; lastAccessed: number }> = Object.create(null);

export default function handler(req: QueryRequest, res: ApiResponse) {
  const { topic, userId, action } = req.query;
  
  if (!userId) return res.status(400).json({ error: "Missing userId" });
  if (action === "record") {
    if (!progressStore[userId]) {
      progressStore[userId] = { completed: [], lastAccessed: Date.now() };
    }
    const record = progressStore[userId];
    
    // If topic is being marked as completed
    if (topic && !record.completed.includes(topic as string)) {
      record.completed.push(topic as string);
    }
    record.lastAccessed = Date.now();
    
    res.status(200).json({ status: "recorded", completed: record.completed });
  } else if (action === "get") {
    const record = progressStore[userId as string] || { completed: [], lastAccessed: 0 };
    res.status(200).json({ completed: record.completed, lastAccessed: record.lastAccessed });
  } else {
    res.status(400).json({ error: "Invalid action" });
  }
}