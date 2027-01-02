import { afterEach, describe, expect, it } from "vitest";
import { fabCoversControl, samplePoints } from "./fabGuard.ts";

function setup(hit: (x: number, y: number) => Element[]) {
  document.body.innerHTML = `
    <main><p id="text">Câu 1</p><button id="next">Câu sau ›</button></main>
    <button class="chat-fab" id="fab">Hỏi toán</button>`;
  const fab = document.getElementById("fab")!;
  fab.getBoundingClientRect = () => ({ left: 400, top: 700, width: 90, height: 44, right: 490, bottom: 744, x: 400, y: 700, toJSON() {} }) as DOMRect;
  Object.defineProperty(document, "elementsFromPoint", { configurable: true, value: hit });
}

afterEach(() => {
  delete (document as { elementsFromPoint?: unknown }).elementsFromPoint;
  document.body.innerHTML = "";
});

describe("fabGuard", () => {
  it("samples nine points inside the button", () => {
    const points = samplePoints({ left: 0, top: 0, width: 100, height: 40 });
    expect(points).toHaveLength(9);
    for (const [x, y] of points) {
      expect(x).toBeGreaterThan(0);
      expect(x).toBeLessThan(100);
      expect(y).toBeGreaterThan(0);
      expect(y).toBeLessThan(40);
    }
  });

  it("reports a cover when the Hỏi toán button sits on the next-question button", () => {
    setup(() => [document.getElementById("fab")!, document.getElementById("next")!, document.querySelector("main")!]);
    expect(fabCoversControl()).toBe(true);
  });

  it("lets the button stay over plain text", () => {
    setup(() => [document.getElementById("fab")!, document.getElementById("text")!, document.querySelector("main")!]);
    expect(fabCoversControl()).toBe(false);
  });

  it("ignores controls outside the page content, such as the bottom bar", () => {
    setup(() => {
      const nav = document.createElement("a");
      nav.href = "/hom-nay";
      document.body.append(nav);
      return [document.getElementById("fab")!, nav];
    });
    expect(fabCoversControl()).toBe(false);
  });
});
