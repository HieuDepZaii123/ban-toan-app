import { act, fireEvent, render, screen } from "@testing-library/react";
import { expect, test, vi } from "vitest";
import { ModelLab } from "./ModelLab.tsx";

test.each([
  ["matrix",100,"Precision — · Recall 0% · F1 0%"],
  ["matrix",50,"Precision 80% · Recall 80% · F1 80%"],
  ["svm",5,"min(2, 2) = 2"],
  ["ridge",10,"w ≈ 1 · SSE ≈ 10 · λw² ≈ 10"],
  ["cnn",2,"(1, 2) → 3 − 0 = 3"],
] as const)("%s at %s", (lab,value,metric)=>{
  render(<ModelLab lab={lab} lang="en"/>);
  fireEvent.change(screen.getByRole("slider"),{target:{value}});
  expect(screen.getByRole("status").textContent).toBe(metric);
});

test.each(["boost","tune","attention","rag"] as const)("%s keeps pinned parameters",lab=>{
  render(<ModelLab lab={lab} lang="en"/>);
  const metric=screen.getByRole("status").textContent!;
  fireEvent.click(screen.getByText("Pin to compare"));
  fireEvent.change(screen.getByRole("combobox"),{target:{value:"0"}});
  expect(screen.getByRole("status").textContent).not.toBe(metric);
  expect(screen.getByText(metric)).toBeInTheDocument();
  expect(screen.getAllByRole("img")).toHaveLength(2);
  fireEvent.click(screen.getByText("Reset"));
  expect(screen.getAllByRole("img")).toHaveLength(1);
  expect(screen.getByRole("status").textContent).toBe(metric);
});

test("CNN plays, pauses and steps in both directions",()=>{
  vi.useFakeTimers();
  try {
    render(<ModelLab lab="cnn" lang="en"/>);
    const slider=screen.getByRole("slider") as HTMLInputElement;
    fireEvent.click(screen.getByText("Play"));
    act(()=>{vi.advanceTimersByTime(900);});
    expect(slider.value).toBe("2");
    fireEvent.click(screen.getByText("Pause"));
    act(()=>{vi.advanceTimersByTime(2000);});
    expect(slider.value).toBe("2");
    fireEvent.click(screen.getByText("−"));
    expect(slider.value).toBe("1");
    fireEvent.click(screen.getByText("+"));
    expect(slider.value).toBe("2");
  } finally { vi.useRealTimers(); }
});

test("enlarging keeps both trials and updates only the current value",()=>{
  render(<ModelLab lab="cnn" lang="en"/>);
  fireEvent.click(screen.getByText("Pin to compare"));
  // jsdom does not implement the native dialog lifecycle.
  const modal=document.querySelector("dialog")!;
  modal.showModal=()=>{modal.open=true;};
  modal.close=()=>{modal.open=false;modal.dispatchEvent(new Event("close"));};
  fireEvent.click(screen.getByText("Enlarge"));
  const dialog=screen.getByRole("dialog");
  expect(dialog.querySelectorAll("svg")).toHaveLength(2);
  fireEvent.change(screen.getByRole("slider"),{target:{value:2}});
  expect(dialog.querySelector(".ml-pinned span")?.textContent).toContain("(1, 1)");
  expect(dialog.querySelector("output")?.textContent).toContain("(1, 2)");
  fireEvent.click(screen.getByText("Close"));
  expect(screen.getByRole("slider")).toHaveValue("2");
});
