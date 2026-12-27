import { appliedExamples } from "../../src/chat/appliedExamples.ts";
import { exercises } from "../../src/workshop/solidExercises.ts";
import { markets } from "../../src/science/markets.ts";
import { tradingUnits } from "../../src/science/trading/curriculum.ts";

type Kind = keyof typeof appliedExamples;
const digits = /\d+(?:[.,]\d+)?/g;
function clean(text: string) {
  return text.normalize("NFC").toLowerCase().trim().replace(/[.!?]+$/, "")
    .replace(/^(?:giải bài sau|giải giúp mình|solve this problem)\s*:\s*/, "")
    .replace(/(\d)\s*[x*×]\s*(?=\d)/g, "$1 × ").replace(/\s+/g," ");
}

// Reuse reviewed solutions only for the exact original statement, never a numerical variant.
const reviewed = new Map<string, {en:boolean; hint:string; cue:string; full:string; value:null; unit:string}>();
for (const i of [0,1] as const) {
  const en = i === 1;
  for (const entry of exercises) {
    reviewed.set(clean(entry.question[i]), {
      en, hint:entry.hint[i], cue:entry.hint[i]+" "+(en ? "Which positive dimensions satisfy the constraints?" : "Kích thước dương nào thỏa điều kiện đề bài?"),
      full: [entry.answer[i],entry.meaning[i]].join("\n"), value:null, unit:"",
    });
  }
  for (const {drill} of [...Object.values(markets).flat(), ...Object.values(tradingUnits).flat()]) {
    const steps = en ? drill.stepsEn! : drill.steps;
    reviewed.set(clean(en ? drill.qEn! : drill.q), {
      en, hint:steps[0]!, cue:steps[0]!+" "+(en ? "Write the calculation with units before evaluating it." : "Viết phép tính kèm đơn vị trước khi tính."),
      full:[...steps,en ? drill.answerEn! : drill.answer].join("\n"), value:null, unit:"",
    });
  }
}

// Match the entire statement, including units and constraints, before calculating.
// Integers except for quoted prices, which use integer cents internally.
export function appliedProblem(text: string) {
  const input = clean(text);
  if (input.includes("#")) return;
  const known = reviewed.get(input);
  if (known) return known;
  const shape = input.replace(digits, "#");
  for (const [key, pair] of Object.entries(appliedExamples)) {
    for (const lang of ["vi","en"] as const) {
      if (clean(pair[lang][1]).replace(digits, "#") !== shape) continue;
      const en = lang === "en";
      const tr = (vi: string, english: string) => en ? english : vi;
      const raw = input.match(digits)!;
      const values = raw.map((v,i) => {
        const price = key === "call" || (key === "futures" && (i === 1 || i === 2));
        if (!price) return /^\d{1,9}$/.test(v) ? Number(v) : NaN;
        if (!(en ? /^\d{1,9}(?:\.\d{1,2})?$/ : /^\d{1,9}(?:[,.]\d{1,2})?$/).test(v)) return NaN;
        return Math.round(Number(v.replace(",","."))*100);
      });
      const issue = (message: string) => ({ en, hint: message, cue: message, full: message, value: null, unit: "" });
      if (values.some(x => !Number.isSafeInteger(x))) return issue(tr(
        "Hãy nhập số nguyên không phân tách hàng nghìn. Giá phái sinh có thể có tối đa hai chữ số thập phân.",
        "Use whole numbers without thousands separators. Derivative prices may have up to two decimal places."));
      const [a=0,b=0,c=0,d=0] = values;
      const invalid = () => issue(tr("Kiểm tra lại dữ kiện. Kích thước, số chia và quy mô hợp đồng phải dương, tỉ lệ nằm từ 0% đến 100%.",
        "Check the data. Dimensions, divisors and contract sizes must be positive and percentages between 0% and 100%."));
      const fmt = (n:number) => n.toLocaleString(lang,{useGrouping:false, maximumFractionDigits:6});
      function result(n:number, denom:number, unit:string, hint:string, cue:string, equation:string, check:string) {
        if (!Number.isSafeInteger(n) || Math.abs(n)>1e12) return issue(tr("Số quá lớn để kiểm tra chính xác tại đây.", "Numbers exceed the local verification range."));
        const value = n/denom;
        const exact = (BigInt(n)*1000000n)%BigInt(denom) === 0n;
        const display = exact ? fmt(value) : n + "/" + denom + " ≈ " + fmt(value);
        return {en, hint, cue, unit, value:exact ? value : null,
          full:[hint, equation, tr("Đáp số: ","Answer: ")+display+" "+unit, tr("Kiểm tra lại: ","Check: ")+check].join("\n")};
      }
      switch (key as Kind) {
        case "sale":
          if (b>100) return invalid();
          return result(a*(100-b),100,en?"VND":"đồng",
            tr("Tìm phần trăm giá còn phải trả.", "Find the percentage still payable."),
            tr("Lấy 100% trừ phần trăm giảm rồi nhân với giá gốc.", "Subtract the discount from 100%, then multiply by the original price."),
            a+" × (100 − "+b+") / 100",tr("Cộng lại khoản giảm để được ","Add back the discount to recover ")+a+" VND.");
        case "trip":
          return result(a*b,60,"km",tr("Giả sử vận tốc không đổi. Đổi phút sang giờ.", "Assume constant speed. Convert minutes to hours."),
            tr("Nhân vận tốc với số phút chia 60.", "Multiply speed by minutes divided by 60."),
            "s = "+a+" × ("+b+"/60)",tr("Đơn vị giờ triệt tiêu, còn km.", "Hours cancel, leaving km."));
        case "tank":
          if (!a || !b || !c || d>100) return invalid();
          return result(a*b*c*d,100000,"L",tr("Tính dung tích toàn bể trước khi xét mức nước.", "Find the full capacity before applying the fill fraction."),
            tr("Một lít bằng 1000 cm³. Nhân dung tích với tỉ lệ đầy.", "One litre is 1000 cm³. Multiply capacity by the fill fraction."),
            "V = "+a+" × "+b+" × "+c+" / 1000 × "+d+"/100",tr("Lượng nước không vượt dung tích bể.", "Water volume cannot exceed tank capacity."));
        case "boxes": {
          if (!b) return invalid();
          const k = Math.ceil(a/b);
          return result(k,1,en?"boxes":"hộp",tr("Chia số quả cho sức chứa một hộp.", "Divide the fruit count by box capacity."),
            tr("Nếu còn dư, cần thêm một hộp.", "Any remainder needs another box."),
            a+" = "+Math.floor(a/b)+" × "+b+" + "+a%b,
            k ? (k-1)*b+" < "+a+" ≤ "+k*b : tr("Không có quả cần đóng.", "Nothing to pack."));
        }
        case "tiles": {
          if (!a || !b || !c) return invalid();
          const x=a*100,y=b*100;
          if (x%c || y%c) return issue(tr("Đổi hai cạnh sang cm. Có cạnh không chia hết cho cạnh viên gạch nên không thể lát kín theo hàng thẳng mà không cắt.",
            "Convert both sides to cm. A side is not divisible by tile width, so an uncut rectangular grid cannot fit."));
          return result((x/c)*(y/c),1,en?"tiles":"viên",tr("Đổi mét sang cm, đếm số viên theo từng cạnh.", "Convert metres to cm and count tiles along each side."),
            tr("Nhân số hàng với số viên mỗi hàng.", "Multiply rows by tiles per row."),
            "("+x+"/"+c+") × ("+y+"/"+c+")",tr("Cả hai cạnh đều chia hết cho ","Both dimensions divide evenly by ")+c+" cm.");
        }
        case "futures":
          if (!a || !d) return invalid();
          return result((c-b)*a*d,100,"USD",tr("Vị thế mua tuyến tính dùng giá bán trừ giá mua.", "For a linear long position subtract entry from exit."),
            tr("Nhân biến động với hệ số và số hợp đồng.", "Multiply the change by multiplier and contract count."),
            "("+fmt(c/100)+" − "+fmt(b/100)+") × "+d+" × "+a,
            tr("Dấu của kết quả phải trùng dấu biến động giá.", "The sign must match the price move."));
        case "call":
          return result(Math.max(0,c-a)-b,100,"USD",tr("Tính giá trị nội tại của call khi đáo hạn.", "Find the call's intrinsic value at expiry."),
            tr("Lấy phần dương của chênh lệch giá rồi trừ phí một lần.", "Take the positive part of price minus strike and subtract premium once."),
            "max("+fmt(c/100)+" − "+fmt(a/100)+"; 0) − "+fmt(b/100),
            tr("Lỗ không vượt phí đã trả.", "Loss cannot exceed the premium paid."));
        case "fund":
          if (!c) return invalid();
          return result((a-b)*1000000,c,en?"VND":"đồng",tr("Tính tài sản ròng sau khi trừ nợ.", "Subtract liabilities from assets."),
            tr("Đổi triệu đồng sang đồng trước khi chia số chứng chỉ.", "Convert millions to VND before dividing by units."),
            "("+a+" − "+b+") × 1000000 / "+c,tr("Nhân giá trị chính xác với số chứng chỉ để khôi phục tài sản ròng.", "Multiply the exact result by units to recover net assets."));
      }
    }
  }
}
