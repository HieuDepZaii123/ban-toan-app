import { hasKnowledge } from "../knowledge/index.ts";
import type { Applications } from "./types.ts";

export async function loadApplications(topic: string): Promise<Applications> {
  if (!hasKnowledge(topic)) return {};
  const module = await import(`./topics/${topic}.ts`);
  return module.default;
}
