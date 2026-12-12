import { loadKnowledgeEn } from "../../../content/i18n/load";

export default async function handler() {
  const dict = await loadKnowledgeEn("linear-algebra");
  return new Response(
    JSON.stringify({ topic: "linear-algebra", dict }),
    { headers: { "Content-Type": "application/json" } }
  );
}