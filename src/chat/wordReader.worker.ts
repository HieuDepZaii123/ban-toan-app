import { toMarkdown as doc } from "@mdgate/doc";
import { toMarkdown as docx } from "@mdgate/docx";

self.onmessage = async ({data}: MessageEvent<File>) => {
  try {
    const bytes = new Uint8Array(await data.arrayBuffer());
    const convert = /\.docx$/i.test(data.name) ? docx : doc;
    const text = await convert(bytes);
    self.postMessage(text.length > 500000 ? null : text);
  } catch {
    self.postMessage(null);
  }
};
