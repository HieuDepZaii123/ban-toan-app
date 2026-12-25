import { gradeBooks } from "../src/content/grades/index.ts";
const want = new Set(process.argv.slice(2));
for (const b of Object.values(gradeBooks as any) as any[]) for (const c of b.chapters) for (const l of c.lessons) if (want.has(l.id)) { console.log("##", b.grade, l.id); const d=l.drills[1]; console.log(JSON.stringify({p:d.prompt,a:d.answer,w:d.why,c:d.checks,k:d.ask})); }
