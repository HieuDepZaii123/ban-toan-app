import { loadKnowledgeEn } from "../../../content/i18n/load";

export default async function handler() {
  const dict = await loadKnowledgeEn("calculus-advanced");
  return new Response(
    JSON.stringify({ topic: "calculus-advanced", dict }),
    { headers: { "Content-Type": "application/json" } }
  );
}