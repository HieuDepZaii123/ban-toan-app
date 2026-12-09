import { loadKnowledgeEn } from "../../../content/i18n/load";

export default async function handler() {
  const dict = await loadKnowledgeEn("probability-advanced");
  return new Response(
    JSON.stringify({ topic: "probability-advanced", dict }),
    { headers: { "Content-Type": "application/json" } }
  );
}