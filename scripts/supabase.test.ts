import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { publicSupabase } from "../src/lib/publicSupabase.ts";

const integration = { integrationUrl: "https://linked.example", integrationKey: "sb_publishable_test" };
assert.deepEqual(publicSupabase(integration), { url: integration.integrationUrl, key: integration.integrationKey });
assert.deepEqual(publicSupabase({ ...integration, url: "http://localhost:54321", key: "anon" }),
  { url: "http://localhost:54321", key: "anon" });
assert.equal(publicSupabase({}), null);
assert.equal(publicSupabase({ ...integration, key: "anon" }), null);
assert.equal(publicSupabase({ ...integration, url: "https://different.example" }), null);
assert.equal(publicSupabase({ ...integration, integrationKey: "sb_secret_test" }), null);
for (const file of ["src/lib/supabase.ts", "vite.config.ts", ".env.example"]) {
  assert.doesNotMatch(readFileSync(file, "utf8"), /service_role|eyJ[a-z0-9_-]+\.|npohzccvejgonxvoaibc/i);
}
console.log("supabase client ok");
