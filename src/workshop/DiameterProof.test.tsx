import {expect,test,vi} from "vitest";
import {render,screen,fireEvent} from "@testing-library/react";
import {setLang} from "../lib/store.ts";
import {BoardProof} from "./FreeFigure.tsx";
import {derive} from "./linkedFigures.ts";

test("changing a point clears the diameter proof and reveals the degenerate segment",async()=>{
  const errors = vi.spyOn(console, "error");
  setLang("vi");
  const A={x:1,y:2},B={x:7,y:4};
  const {C,D,O}=derive("square",[A,B])!;
  const points=Object.entries({A,B,C,D,K:O}).map(([name,p])=>({...p!,name}));
  render(<BoardProof board={{points,selected:["A","B","B","C"],links:[
    {shape:"square",anchors:["A","B"],outputs:{C:"C",D:"D",O:"K"},sides:4}
  ]}}/>);
  fireEvent.click(screen.getByText("Suy luận từ phép dựng trên bảng"));
  fireEvent.change(await screen.findByLabelText("Quan hệ cần xét"),{target:{value:"perpendicular"}});
  const move=screen.getByLabelText("Bước dựng đầu tiên");
  fireEvent.change(move,{target:{value:"mirror"}});
  expect(move).toHaveValue("mirror");
  fireEvent.change(move,{target:{value:"parallelLine"}});
  expect(move).toHaveValue("parallelLine");
  fireEvent.click(screen.getByText("Tự chứng minh góc vuông"));
  fireEvent.click(screen.getByRole("button",{name:"Trung điểm AB"}));
  expect(screen.getByText(/Thử lại. Tâm/)).toBeVisible();
  fireEvent.click(screen.getByRole("button",{name:"Trung điểm AC"}));
  fireEvent.click(screen.getByRole("button",{name:"K1B = K1A"}));
  fireEvent.click(screen.getByRole("button",{name:"Góc nội tiếp chắn nửa đường tròn"}));
  expect(screen.getByText(/Đã hoàn thành ba bước/)).toBeVisible();
  const detail=screen.getByText("Xem đường phụ và chứng minh");
  fireEvent.click(detail);
  expect(screen.getByText("Vì sao dựng thêm?")).toBeVisible();
  expect(detail.parentElement?.querySelector("svg circle[fill=none]")).toBeTruthy();
  expect(screen.getByText("Cách khác bằng đường phụ nối hai điểm")).toBeVisible();
  fireEvent.change(screen.getByLabelText("Điểm 2"),{target:{value:"A"}});
  expect(screen.queryByText("Vì sao dựng thêm?")).toBeNull();
  expect(screen.queryByText(/Đã hoàn thành ba bước/)).toBeNull();
  expect(screen.getByText(/Tách hai điểm/)).toBeVisible();
  expect(errors.mock.calls.some(args => String(args[0]).includes("same key"))).toBe(false);
});
