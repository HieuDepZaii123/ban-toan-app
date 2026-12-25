import { test,expect } from "vitest";
import { render,fireEvent,screen } from "@testing-library/react";
import { autoGeo,geoExamples } from "./autoGeo.ts";
import { K12Library } from "./K12Library.tsx";
import { tutorMath } from "../../server/chat/tutorMath.ts";

test.each([
  "Cho tam giác ABC. CM AB² + AC² = BC²",
  "Cho tam giác ABC. CM AB² = XY²",
  "Cho tam giác ABC. CM AB² ++ AC² = AC² + AB²",
  "Cho tam giác ABC. CM AB² + = AB²",
  "Cho tứ giác lồi ABCD nội tiếp. CM AB.CD = AC.BD + AD.BC",
  "Cho tứ giác lồi ABCD. CM AC.BD = AB.CD + AD.BC",
])("rejects invalid identity %s",s=>expect(autoGeo(s).proved).toBe(false));
test.each([
  "Cho tam giác ABC vuông tại A. CM BC^2 = CA^2 + BA^2",
  "Cho tứ giác lồi KIMN nội tiếp. CM NK×IM + NM×IK = NI×MK",
  "Cho hình chữ nhật ABCD. CM AB² - AC² = -BC²",
])("reorders identity %s",s=>expect(autoGeo(s).proved).toBe(true));
test.each(geoExamples)("proves %s",s=>{
  const p=autoGeo(s);
  expect(p.proved).toBe(true);
  expect(p.refs.length).toBeGreaterThan(0);
});
test.each([
  "Cho tam giác ABC. M là trung điểm AB. CM AM = BC",
  "Cho tam giác ABC. CM AB ⊥ BC",
  "Cho tam giác ABC. CM AB ∥ BA",
  "M là trung điểm AB. N là trung điểm AC. CM MN ∥ BC",
  "Cho tam giác ABC. CM XZ = XZ",
  "Cho tam giác ABC. A là trung điểm BC. CM AB = AC",
  "Cho tam giác ABC. M là trung điểm AB. N là trung điểm BA. CM AM = AN",
  "Cho tam giác ABC. AB ⊥ BA. CM AB = AB",
  "Cho tam giác ABC. AB khác AC. CM AB = AC",
  "Cho tam giác ABC. CM AB = AC và BC = CA",
  "Cho tam giác AAA. CM AB = AC",
])("does not assert %s",s=>expect(autoGeo(s).proved).toBe(false));
test("combines two metric assumptions and a midpoint",()=>{
  const p=autoGeo("AB = AC\nAC = AD\nM la trung diem BD\nCM AM vuong goc BD");
  expect(p.proved).toBe(true);
  expect(p.steps.at(-2)).toMatch(/E1.*E2/);
});
test("nested constructions and relabeling",()=>{
  expect(autoGeo("Tam giac XYZ. I la trung diem XY. J la trung diem XZ. U la trung diem XI. V la trung diem XJ. CM VU // YZ").proved).toBe(true);
});
test("chat keeps hint separate from solution",()=>{
  const turns=[{role:"user" as const,content:geoExamples[1]!}];
  expect(tutorMath(turns,"vi","solve",null).fallback).toContain("Suy ra AM vuông góc BC");
  expect(tutorMath(turns,"vi","hint",null).fallback).not.toContain("Suy ra");
});
test("editing clears a previously proven conclusion",()=>{
  render(<K12Library/>);
  fireEvent.click(screen.getByText(/K–12/));
  fireEvent.click(screen.getByText("Tìm chứng minh"));
  expect(screen.getByText("Đã suy ra kết luận")).toBeVisible();
  fireEvent.change(screen.getByLabelText("Đề hình học"),{target:{value:"Cho ABC"}});
  expect(screen.queryByText("Đã suy ra kết luận")).toBeNull();
});
test.each([
  "Cho hình thoi ABCD. Chứng minh AC vuông góc BD",
  "Cho hình vuông PQRS. Chứng minh PR = QS và PR ⊥ QS",
  "Cho tam giác ABC. M là trung điểm AB. Chứng minh CM = MC",
  "O là tâm ngoại tiếp XYZ. Chứng minh O là tâm ngoại tiếp tam giác ZXY",
  "H là trực tâm ABC. Chứng minh CH ⊥ AB",
  "Đường tròn (O) qua A, B. PA ⊥ OA. Chứng minh PA là tiếp tuyến tại A của (O)",
  "Đường tròn (O) qua A và B. PA là tiếp tuyến tại A của (O). PB là tiếp tuyến tại B của (O). Chứng minh PO là phân giác góc APB",
  "Cho hình bình hành ABCD. AC = BD. Chứng minh D, A, C, B đồng viên",
])("new goals %s",s=>expect(autoGeo(s).proved).toBe(true));
test.each([
  "Cho hình bình hành ABCD. Chứng minh A,B,C,D đồng viên",
  "Cho hình thoi ABCD. Chứng minh AC = BD",
  "Cho tam giác ABC. M là trung điểm BC. Chứng minh AM là phân giác góc BAC",
  "Cho tam giác ABC. AH ⊥ BC. BH = CH. Chứng minh H là trực tâm ABC",
  "Cho đường tròn (O) qua A, B. PB ⊥ OB. Chứng minh PA là tiếp tuyến tại A của (O)",
  "AB ⊥ BD. AC = CD. Chứng minh A,B,C,D đồng viên",
  "Cho hình vuông ABCD. Chứng minh A,B,C,C đồng viên",
  "Cho hình chữ nhật ABCD. Chứng minh AC = BD và AB = BC",
])("rejects unsupported conclusions %s",s=>expect(autoGeo(s).proved).toBe(false));
test("finds auxiliary center and gives a hint without the result",()=>{
  const content="Cho hình chữ nhật WXYZ. Chứng minh W, X, Y, Z đồng viên.";
  const proof=autoGeo(content);
  expect(proof.steps.join(" ")).toContain("Dựng thêm");
  expect(proof.refs).toEqual(expect.arrayContaining([33,43]));
  const hint=tutorMath([{role:"user",content}],"vi","hint",null).fallback;
  expect(hint).toContain("Trung điểm");
  expect(hint).not.toContain("Suy ra");
});
test.each([
  "Cho tứ diện ABCD. Chứng minh AB ∥ (ABC)",
  "Cho tứ diện ABCD. Chứng minh AB ∥ (BCD)",
  "Cho tứ diện ABCD. Chứng minh (CAB) ∥ (ABC)",
  "Cho tứ diện ABCD. Chứng minh (ABC) ∥ (BCD)",
  "Cho hình chóp S.ABC. SA ⊥ AB. Chứng minh SA ⊥ (ABC)",
  "Cho tứ diện ABCD. AB ⊥ (ABC). Chứng minh AB ⊥ AC",
  "Cho tứ diện ABCD. M là trung điểm BC. Chứng minh AD ⊥ (BMC)",
  "Cho tứ diện ABCD. Tìm giao tuyến của (ABC) và (BAC)",
  "Cho tam giác ABC. D chia BC theo tỉ số 2:3. E là trung điểm AC. F là trung điểm AB. Chứng minh AD, BE, CF đồng quy",
  "Cho tam giác ABC. D chia BC theo tỉ số 0:1. E là trung điểm AC. F là trung điểm AB. Chứng minh AD, BE, CF đồng quy",
  "Cho tam giác ABC. D là chân đường cao từ A. Chứng minh A, B, C, D đồng viên",
])("spatial or synthetic guard %s",s=>expect(autoGeo(s).proved).toBe(false));
test("intersection constructs a second point",()=>{
  const p=autoGeo("Cho tứ diện ABCD. M là trung điểm DA. G là trọng tâm DBC. Tìm giao tuyến của (ABC) và (DMG)");
  expect(p.steps.join(" ")).toContain("Dựng I1");
  expect(p.steps.at(-1)).toContain("AI1");
});
test("Ceva handles reversed sides",()=>{
  const p=autoGeo("Cho tam giác XYZ. D chia ZY theo tỉ số 3:2. E chia ZX theo tỉ số 3:2. F là trung điểm XY. Chứng minh DY, YE, ZF đồng quy");
  expect(p.proved).toBe(false);
  expect(autoGeo("Cho tam giác XYZ. D chia ZY theo tỉ số 3:2. E chia ZX theo tỉ số 3:2. F là trung điểm XY. Chứng minh DX, YE, ZF đồng quy").proved).toBe(true);
});
