import { fireEvent, screen, waitFor } from "@testing-library/react";
import { expect, test } from "vitest";
import { quadraticNangCao } from "../content/nangCao/quadratic.ts";
import { renderAt } from "../test/render.tsx";
import { NangCaoHoc, NangCaoView } from "./NangCaoHoc.tsx";

test("each general method shows its steps, uses, skills and a hidden solution", () => {
  renderAt("/t/quadratic", <NangCaoView pack={quadraticNangCao} />);
  expect(screen.getByRole("heading", { name: "Bài nâng cao và hướng giải tổng quát" })).toBeInTheDocument();
  expect(screen.getAllByText("Hướng giải tổng quát.")).toHaveLength(quadraticNangCao.huong.length);
  expect(screen.getAllByText("Ứng dụng thực tế.")).toHaveLength(quadraticNangCao.huong.length);
  expect(screen.getAllByText("Kỹ năng rèn được.")).toHaveLength(quadraticNangCao.huong.length);
  expect(screen.queryByText("Đáp số.")).not.toBeInTheDocument();
  fireEvent.click(screen.getAllByRole("button", { name: "Xem lời giải" })[0]!);
  expect(screen.getByText("Đáp số.")).toBeInTheDocument();
});

test("the topic page loads its advanced problems, and an unknown topic shows nothing", async () => {
  renderAt("/t/exp", <NangCaoHoc topicId="exp" />);
  await waitFor(() => expect(screen.getByRole("heading", { name: "Bài nâng cao và hướng giải tổng quát" })).toBeInTheDocument());
  const { container } = renderAt("/t/khong-co", <NangCaoHoc topicId="khong-co" />);
  expect(container).toBeEmptyDOMElement();
});
