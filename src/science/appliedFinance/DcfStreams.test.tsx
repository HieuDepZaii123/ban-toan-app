import { expect, test } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { DcfStreams } from "./DcfStreams.tsx";
import { valueStream } from "./dcf.ts";

test.each([[0,0],[.08,0],[.08,.03],[.08,.08],[.08,.08000000001],[-.02,0]])("direct DCF r=%s g=%s", (r,g) => {
  for (const due of [false,true]) {
    const pv = valueStream(10,r,5,g,due);
    let total = 0;
    for (let i=0;i<5;i++) total += 10*(1+g)**i/(1+r)**(due ? i : i+1);
    expect(pv.finite).toBeCloseTo(total,10);
    if (r <= g) expect(pv.perpetual).toBeNull();
    else expect(pv.perpetual).toBeCloseTo(pv.finite + pv.perpetual!*((1+g)/(1+r))**5,9);
  }
});

test("switch timing, divergence and invalid periods", () => {
  render(<DcfStreams lang="en" />);
  expect(screen.getByText(/PV∞ ≈ 125/)).toBeInTheDocument();
  fireEvent.click(screen.getByRole("checkbox"));
  expect(screen.getByText(/PV∞ ≈ 135/)).toBeInTheDocument();
  fireEvent.change(screen.getByLabelText(/Growth g/), {target:{value:"8"}});
  expect(screen.getByText(/Diverges/)).toBeInTheDocument();
  expect(screen.getByText(/PV\(5\) ≈ 50/)).toBeInTheDocument();
  fireEvent.change(screen.getByLabelText(/Payments n/), {target:{value:"2.5"}});
  expect(screen.getByRole("alert")).toBeInTheDocument();
  expect(screen.queryByText(/Diverges/)).toBeNull();
});

test.each(["vi","en","fr","ja"] as const)("two trees and delayed cash flows (%s)", lang => {
  render(<DcfStreams lang={lang} />);
  const slider = screen.getByRole("slider");
  const article = slider.closest("article")!;
  fireEvent.click(article.querySelector("summary")!);
  for (const n of [5, 1, 100]) {
    fireEvent.change(slider, { target: { value: String(n) } });
    const format = (v: number) => v.toLocaleString(lang,{ maximumFractionDigits: 2 });
    const delayed = 100 / 1.1 ** n;
    expect(article).toHaveTextContent((n+1)+" → ∞");
    expect(article).toHaveTextContent("100 − "+format(delayed)+" ≈ "+format(100-delayed));

    expect(article.querySelector("[aria-live]")).toHaveTextContent(format(100-delayed));
  }
});
