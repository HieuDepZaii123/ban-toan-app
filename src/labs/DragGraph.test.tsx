import { fireEvent, render } from "@testing-library/react";
import { expect, test, vi } from "vitest";
import { DragGraph } from "./DragGraph.tsx";
vi.mock("./Graph.tsx", () => ({ Graph: () => <canvas /> }));
test("drag movement requires active capture and stops on release or cancellation", () => {
  const onDrag = vi.fn();
  const onStart = vi.fn(() => true);
  const { container } = render(<DragGraph draw={() => {}} label="plot" onStart={onStart} onDrag={onDrag} />);
  const target = container.firstChild as HTMLElement;
  target.setPointerCapture = vi.fn();
  const pointer = { pointerId: 3 };
  const other = { pointerId: 4 };

  fireEvent.pointerMove(target, pointer);
  onStart.mockReturnValueOnce(false);
  fireEvent.pointerDown(target, pointer);
  fireEvent.pointerMove(target, pointer);
  expect(target.setPointerCapture).not.toHaveBeenCalled();
  expect(onDrag).not.toHaveBeenCalled();

  fireEvent.pointerDown(target, pointer);
  expect(target.setPointerCapture).toHaveBeenCalledWith(3);
  fireEvent.pointerDown(target, other);
  fireEvent.pointerMove(target, other);
  fireEvent.pointerUp(target, other);
  expect(onDrag).not.toHaveBeenCalled();
  fireEvent.pointerMove(target, pointer);
  expect(onDrag).toHaveBeenCalledTimes(1);

  fireEvent.pointerUp(target, pointer);
  fireEvent.pointerMove(target, pointer);
  fireEvent.pointerDown(target, pointer);
  fireEvent.pointerCancel(target, pointer);
  fireEvent.pointerMove(target, pointer);
  fireEvent.pointerDown(target, pointer);
  fireEvent.lostPointerCapture(target, pointer);
  fireEvent.pointerMove(target, pointer);
  expect(onDrag).toHaveBeenCalledTimes(1);
});
