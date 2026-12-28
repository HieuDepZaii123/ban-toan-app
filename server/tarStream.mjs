// Minimal streaming tar reader/writer for the bundled Lean 4 core.
// No external binaries or npm packages are needed at build or run time.
function cstr(buf, start, len) {
  let end = start;
  while (end < start + len && buf[end] !== 0) end += 1;
  return buf.subarray(start, end).toString("utf8");
}
function octal(buf, start, len) {
  const text = cstr(buf, start, len).trim();
  return text ? Number.parseInt(text, 8) : 0;
}
function field(buf, offset, size, text) {
  buf.write(text, offset, size, "utf8");
}

export function tarHeader(name, size, mode) {
  const header = Buffer.alloc(512);
  let path = name;
  let prefix = "";
  if (Buffer.byteLength(path) > 100) {
    const slash = path.lastIndexOf("/");
    if (slash > 0 && Buffer.byteLength(path.slice(slash + 1)) <= 100 &&
        Buffer.byteLength(path.slice(0, slash)) <= 155) {
      prefix = path.slice(0, slash);
      path = path.slice(slash + 1);
    } else throw new Error("Tar path too long: " + name);
  }
  field(header, 0, 100, path);
  field(header, 100, 8, (mode & 0o7777).toString(8).padStart(7, "0"));
  field(header, 108, 8, "0000000");
  field(header, 116, 8, "0000000");
  field(header, 124, 12, size.toString(8).padStart(11, "0"));
  field(header, 136, 12, "00000000000");
  field(header, 148, 8, "        ");
  header[156] = 0x30; // regular file
  field(header, 257, 6, "ustar\0");
  field(header, 263, 2, "00");
  if (prefix) field(header, 345, 155, prefix);
  let sum = 0;
  for (const byte of header) sum += byte;
  field(header, 148, 8, sum.toString(8).padStart(6, "0") + "\0 ");
  return header;
}

export async function* readTar(source) {
  const reader = source[Symbol.asyncIterator]();
  let pending = Buffer.alloc(0);
  async function take(n) {
    while (pending.length < n) {
      const step = await reader.next();
      if (step.done) {
        if (pending.length === 0 && n === 512) return null;
        throw new Error("Truncated tar stream");
      }
      pending = pending.length ? Buffer.concat([pending, step.value]) : step.value;
    }
    const out = pending.subarray(0, n);
    pending = pending.subarray(n);
    return out;
  }
  while (true) {
    const header = await take(512);
    if (!header) throw new Error("Missing tar terminator");
    if (header.every(b => b === 0)) {
      // Finish the compression frame so the decoder checks its trailer.
      while (!(await reader.next()).done) { /* padding */ }
      return;
    }
    const name = cstr(header, 0, 100);
    const prefix = cstr(header, 345, 155);
    const full = prefix ? prefix + "/" + name : name;
    const size = octal(header, 124, 12);
    const mode = octal(header, 100, 8) || 0o644;
    const type = String.fromCharCode(header[156]);
    let left = Math.ceil(size / 512) * 512;
    let emitted = 0;
    let finished = false;
    const chunks = (async function* () {
      while (left > 0) {
        // Keep sector padding but pass whole decoder chunks to the writer.
        const want = Math.min(left, pending.length || 512);
        const block = await take(want);
        if (!block) throw new Error("Truncated tar payload");
        left -= want;
        if (emitted < size) yield block.subarray(0, Math.min(block.length, size - emitted));
        emitted += block.length;
      }
      finished = true;
    })();
    if (type === "0" || type === "\0") yield {name: full, mode, size, chunks};
    if (!finished) for await (const _ of chunks) { /* drain skipped or unconsumed data */ }
  }
}
