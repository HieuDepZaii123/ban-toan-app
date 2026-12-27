export async function download(svg: SVGSVGElement, format: string) {
  const clone = svg.cloneNode(true) as SVGSVGElement;
  // Export a self-contained SVG. Styles from the page are not available to the image decoder.
  clone.style.removeProperty("max-height");
  clone.style.color = "#162b39";
  clone.style.setProperty("--sheet","#fff");
  clone.querySelectorAll("[tabindex]").forEach(node => {
    node.removeAttribute("tabindex");
    node.removeAttribute("role");
    for (const attr of node.getAttributeNames()) if (attr.startsWith("aria-")) node.removeAttribute(attr);
  });
  const originals = svg.querySelectorAll("text");
  clone.querySelectorAll("text").forEach((node, i) => {
    node.style.font = getComputedStyle(originals[i]!).font || "bold 16px sans-serif";
  });
  // Selection targets and uncommitted previews belong only to the editor.
  clone.querySelectorAll("[data-editor]").forEach(node => node.remove());
  clone.setAttribute("width", "1600");
  clone.setAttribute("height", "1200");
  const url =
    "data:image/svg+xml;charset=utf-8," +
    encodeURIComponent(new XMLSerializer().serializeToString(clone));
  const link = document.createElement("a");
  link.href = url;
  if (format !== "SVG") {
    const img = new Image();
    img.src = url;
    await img.decode();
    const canvas = document.createElement("canvas");
    canvas.width = 1600;
    canvas.height = 1200;
    canvas.getContext("2d")!.drawImage(img, 0, 0);
    link.href = canvas.toDataURL();
    if (format === "PDF") {
      const { PDFDocument } = await import("pdf-lib");
      const doc = await PDFDocument.create();
      const image = await doc.embedPng(link.href);
      doc
        .addPage([800, 600])
        .drawImage(image, { x: 0, y: 0, width: 800, height: 600 });
      link.href = "data:application/pdf;base64," + (await doc.saveAsBase64());
    }
  }
  link.download = "ban-toan." + format.toLowerCase();
  link.click();
}
