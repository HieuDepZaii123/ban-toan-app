const fs = require("fs");
const path = require("path");
const dir = path.join(__dirname, "..", "src", "content", "grades");
for (const f of fs.readdirSync(dir).filter((n) => /^lop\d+\.ts$/.test(n)).sort()) {
  const c = fs.readFileSync(path.join(dir, f), "utf8");
  console.log("=== " + f);
  const re = /chuong\(\s*"([^"]+)",\s*"([^"]+)"[\s\S]*?(?=\n\s*chuong\(|\n\s*\],\s*")/g;
  // simpler: linear scan of chuong and bai
  const lines = c.split(/\r?\n/);
  for (const line of lines) {
    const ch = line.match(/chuong\(\s*"([^"]+)",\s*"([^"]+)"/);
    if (ch) console.log("  # " + ch[2] + "  [" + ch[1] + "]");
    const b = line.match(/^\s*bai\(\s*\n?\s*"([^"]+)",\s*\n?\s*"([^"]+)"/) || line.match(/bai\(\s*\n?\s*"([^"]+)",\s*\n?\s*"([^"]+)"/);
    if (b && !line.includes("import")) console.log("     - " + b[2] + "  [" + b[1] + "]");
  }
}
