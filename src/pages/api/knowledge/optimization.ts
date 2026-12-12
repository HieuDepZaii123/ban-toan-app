import { loadKnowledgeEn } from "../../../content/i18n/load";

export default async function handler() {
  const dict = await loadKnowledgeEn("optimization");
  return new Response(
    JSON.stringify({ topic: "optimization", dict }),
    { headers: { "Content-Type": "application/json" } }
  );
}