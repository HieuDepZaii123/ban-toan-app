import {test,expect} from "vitest";
import {calculusAt} from "./calculusAt.ts";
import {localReply} from "./localTutor.ts";
import {plain} from "./exactNumber.ts";
const send=(s:string,mode:"solve"|"hint"|"check"="solve")=>localReply([{role:"user",content:s}],"vi",mode,"ask");
const value=(s:string)=>plain(calculusAt(s)!.answer);

test("signed, equal and rational endpoints, natural language and TeX",()=>{
  expect(value("Tính tích phân từ -1 đến 2 của x²+2x-1")).toBe("3");
  expect(value("Integrate x^2 from 1 to -1")).toBe("-2/3");
  expect(value("Find the definite integral of (x+1)^12 from -3 to -3")).toBe("0");
  expect(value("Tích phân từ -0,5 đến 1/2 của x² dx")).toBe("1/12");
  expect(value("∫_{0}^{2}3x dx")).toBe("6");
  expect(value("\\int_{-1}^{1} x^{4} \\, dx")).toBe("2/5");
  expect(value("Tính ∫_1^3 (x+1) dx")).toBe("6");
  expect(send("Integrate x² from 0 to 1")).toContain("\\frac{1}{3}");
});
test("derivatives, slopes and intercepts, including horizontal lines",()=>{
  expect(value("Tính đạo hàm của (x-2)^3 tại x = 1/2")).toBe("27/4");
  expect(value("Cho f(x) = x² + 2x, tính f′(-2)")).toBe("-2");
  expect(send("Viết phương trình tiếp tuyến của y = x²-3x tại x = 2")).toContain("$y=x-4$");
  expect(send("Find the tangent line to y=x^2 at x=0")).toContain("$y=0$");
  expect(send("Tìm tiếp tuyến của x² tại x=1/2")).toContain("$y=x-\\frac{1}{4}$");
  expect(value("Differentiate 5 at x = -3")).toBe("0");
});
test("first hint protects answers, follow-up checks exact answers, not rounded approximations",()=>{
  const task="Tính tích phân từ 0 đến 1 của x²";
  expect(send(task,"hint")).not.toContain("\\frac{1}{3}");
  expect(send(task+"\n1/3","check")).toContain("chính xác");
  const ask=(answer:string)=>localReply([{role:"user",content:task},{role:"assistant",content:"Gợi ý"},{role:"user",content:answer}],"vi","hint","guide");
  expect(ask("2/6")).toContain("chính xác");
  expect(ask("0,333333")).toContain("chưa khớp");
  expect(ask("1/0")).toContain("mẫu khác 0");
  expect(ask("gợi ý tiếp")).toContain("F(1)-F(0)");
  expect(send("Tìm tiếp tuyến của x² tại x=2\ny=4x-3","check")).toContain("hệ số tự do");
  expect(send("Tìm tiếp tuyến của x² tại x=2\ny=4x-4","check")).toContain("Đúng cả");
});
test("function values are distinct from derivatives, including negative and fractional inputs",()=>{
  expect(value("f(x)=x²−4x+3. Tính f(-2).")).toBe("15");
  expect(value("Given f(x)=(x-2)^3. Find f(1/2).")).toBe("-27/8");
  expect(value("Given f(x)=(x-2)^3. Find f′(1/2).")).toBe("27/4");
  expect(send("Cho f(x)=x²+1, tính f(-1)\n2","check")).toContain("chính xác");
});
test("exact rational lines, zero denominators and nonlinear answers",()=>{
  const task="Tìm tiếp tuyến của x² tại x=1/3\n";
  expect(send(task+"y=2/3x - 1/9","check")).toContain("Đúng cả");
  expect(send(task+"y=4/6*x - 2/18","check")).toContain("Đúng cả");
  expect(send(task+"y=2/3x - 1/0","check")).toContain("mẫu khác 0");
  expect(send(task+"y=x²","check")).toContain("đường thẳng");
  expect(send(task+"y=0,66666x-1/9","check")).toContain("góc chưa đúng");
  expect(send("Tìm tiếp tuyến của x² tại x=1/2\ny=x-0,25","check")).toContain("Đúng cả");
});
test("do not silently strip restrictions, invalid fractions, singularities or unsupported tasks",()=>{
  for(const s of ["Integrate 1/x from -1 to 1","∫_{0}^1 x² dx + 1","∫_{0}^{1 x dx","Differentiate x^13 at 2",
    "Differentiate x² at x=1/0","Find the area of x from -1 to 1","Tính tích phân từ 2 đến 5 của x+y",
    "Tính đạo hàm của 1 2x tại x = 1","Integrate x from 0 to 1 only if y>0"])
    expect(calculusAt(s),s).toBeUndefined();
});

test("keep TeX coefficients separate from bounds, even without a space",()=>{
  expect(value("\\int_0^1\\frac{1}{2}x\\,dx")).toBe("1/4");
  expect(value("\\int_0^12x dx")).toBe("1");
  expect(value("\\int_0^{12}x dx")).toBe("72");
  expect(value("∫_0^12 x dx")).toBe("72");
  expect(value("\\int_0^1(\\frac{1}{2}x+1)^2 dx")).toBe("19/12");
  expect(send("Tính \\int_0^1\\frac{1}{2}x dx")).toContain("\\frac{1}{4}");
  expect(value("\\int_{0}^{1}\\frac{1}{2}x dx")).toBe("1/4");
  expect(value("\\int_{-\\frac{1}{2}}^{\\frac{1}{2}}x^2 dx")).toBe("1/12");
  expect(value("\\int_{0}^{2}\\frac{2}{3}x^2+1 dx")).toBe("34/9");
  expect(value("\\int_1^0\\frac{1}{2}x dx")).toBe("-1/4");
  expect(calculusAt("\\int_0^1\\frac{1}{0}x dx")).toBeUndefined();
  expect(calculusAt("\\int_0^1\\frac{1}{x} dx")).toBeUndefined();
});

test("a negative or large exact result can be graded in the printed form",()=>{
  expect(send("Tính tích phân từ 1 đến 0 của x\n-\\frac{1}{2}","check")).toContain("chính xác");
  expect(send("Tính tích phân từ 1 đến 0 của x\n\\frac{1}{2}","check")).toContain("chưa khớp");
  expect(send("Tính tích phân từ 1 đến 0 của x\n-\\frac{1}{0}","check")).toContain("mẫu khác 0");
  expect(send("Cho f(x)=x^12, tính f(1000)\n1"+"0".repeat(36),"check")).toContain("chính xác");
});

test("a fraction in a line never absorbs an adjacent numeral",()=>{
  const task="Tìm tiếp tuyến của 7x tại x=1\n";
  expect(send(task+"y=2\\frac{1}{3}x","check")).not.toContain("Đúng cả");
  expect(send(task+"y=\\frac{21}{3}x","check")).toContain("Đúng cả");
  expect(send("Tìm tiếp tuyến của \\frac{1}{2}x² tại x=1/2\ny=\\frac{1}{2}x-\\frac{1}{8}","check")).toContain("Đúng cả");
  expect(value("Cho f(x)=\\frac{2}{3}x+\\frac{1}{4}, tính f(3/2)")).toBe("5/4");
  expect(value("Tính đạo hàm của (\\frac{1}{2}x+1)^3 tại x=1")).toBe("27/8");
});
