import { writeFileSync } from "node:fs";
import { resolve } from "node:path";
import daiHoc from "../../src/content/handbooks/dai-hoc.json";
import daiSo from "../../src/content/handbooks/dai-so.json";
import giaiTich from "../../src/content/handbooks/giai-tich.json";
import hinhHoc from "../../src/content/handbooks/hinh-hoc.json";
import ungDung from "../../src/content/handbooks/ung-dung.json";
import { makeIndex, type Book } from "../../src/content/handbooks/types.ts";

const books: Book[] = [daiSo, giaiTich, hinhHoc, daiHoc, ungDung];
const output = resolve("src/content/handbooks/catalog.generated.json");
writeFileSync(output, `${JSON.stringify(books.map(makeIndex), null, 2)}\n`, "utf8");
console.log(`Updated handbook index for ${books.length} books.`);
