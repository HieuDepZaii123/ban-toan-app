// Never mix the URL from one project with the key from another.
export function publicSupabase(env: {
  url?: string;
  key?: string;
  integrationUrl?: string;
  integrationKey?: string;
}) {
  const explicit = env.url?.trim() || env.key?.trim();
  const url = (explicit ? env.url : env.integrationUrl)?.trim();
  const key = (explicit ? env.key : env.integrationKey)?.trim();
  if (!url || !key || key.startsWith("sb_secret_")) return null;
  return { url, key };
}
