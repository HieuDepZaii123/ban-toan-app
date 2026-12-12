import { loadKnowledgeEn } from "../../../content/i18n/load";

export default async function handler() {
  const dict = await loadKnowledgeEn("stochastic-calculus");
  return new Response(
    JSON.stringify({ topic: "stochastic-calculus", dict }),
    { headers: { "Content-Type": "application/json" } }
  );
}