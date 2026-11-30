const fs = require("fs");
const path = require("path");
const dir = path.join(__dirname, "..", "src", "content", "grades");
for (const f of fs.readdirSync(dir).filter((n) => /^lop\d+\.ts$/.test(n)).sort()) {
  const c = fs.readFileSync(path.join(dir, f), "utf8");
  const count = (re) => (c.match(re) || []).length;
  console.log(
    f,
    "chapters=" + count(/\bchuong\(/g),
    "lessons=" + count(/\bbai\(/g),
    "examples=" + count(/\bvd\(/g),
    "drills=" + count(/\bluyen\(/g),
    "kb=" + Math.round(c.length / 1024),
  );
}
