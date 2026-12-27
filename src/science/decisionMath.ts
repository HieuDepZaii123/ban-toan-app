export type Level = "basic" | "exam" | "adv";
export type Field = "tai-chinh" | "kinh-te";
export type Pair = [string, string];
type Control = [Pair, number, number, number, number];
type Row = [Pair, number];
type Example = {
  title: Pair;
  premise: Pair;
  rule: Pair;
  example: Pair;
  controls: [Control] | [Control, Control];
  unit: Pair;
  compute: (a: number, b: number, fmt: (n: number) => string) => { rows: Row[]; note: Pair };
};

export function cashGap(opening: number, payday: number) {
  if (!Number.isFinite(opening) || opening < 0 || !Number.isInteger(payday) || payday < 1 || payday > 30)
    throw new RangeError("Invalid budget");
  const flows = [[3, -4], [10, -3], [22, -2], [payday, 12]] as [number, number][];
  flows.sort((a,b) => a[0] - b[0]);
  let balance = opening;
  const ledger = flows.map(([day, change]) => {
    balance += change;
    return { day, balance, change };
  });
  const low = Math.min(opening, ...ledger.map(x => x.balance));
  return { ledger, gap: Math.max(0, -low), closing: balance };
}

export function loan(principal: number, rate: number, n: number) {
  if (!Number.isFinite(principal) || principal < 0 || !Number.isFinite(rate) || rate < 0 ||
      !Number.isInteger(n) || n < 1) throw new RangeError("Invalid loan terms");
  const payment = rate === 0 ? principal / n : principal * rate / -Math.expm1(-n * Math.log1p(rate));
  return { payment, interest: rate === 0 ? 0 : payment * n - principal, first: principal / n + principal * rate,
    last: principal / n * (1 + rate), equalPrincipalInterest: principal * rate * (n + 1) / 2 };
}

export function projects(rate: number, late: number) {
  if (!Number.isFinite(rate) || rate <= -1 || !Number.isFinite(late) || late < 0) throw new RangeError("Invalid discount rate");
  return { early: 120 / (1 + rate) - 100, late: late / (1 + rate) ** 2 - 100, crossover: late / 120 - 1 };
}

// Each bakery has one shift. A makes 60 loaves or 20 cakes, B makes 36 or 18.
export function ovens(cakes: number, fromA: number) {
  if (![cakes, fromA].every(Number.isInteger) || cakes < 0 || cakes > 38 || fromA < Math.max(0, cakes - 18) || fromA > Math.min(20, cakes))
    throw new RangeError("Infeasible allocation");
  const minA = Math.max(0, cakes - 18);
  return { loaves: 96 - 3 * fromA - 2 * (cakes - fromA), best: 96 - 2 * cakes - minA, minA };
}

// Inverse curves D(q) = 100 − q and S(q) = 10 + q/2, with a nonnegative tax per unit.
export function unitTax(tax: number) {
  if (!Number.isFinite(tax) || tax < 0) throw new RangeError("Invalid tax");
  const q = Math.max(0, (90 - tax) / 1.5);
  return { q, paid: q > 0 ? 100 - q : null, received: q > 0 ? 10 + q / 2 : null,
    revenue: tax * q, loss: (60 - q) * (90 - 1.5 * q) / 2 };
}

export function production(q: number, cost: number, capacity = 45) {
  if (![q, cost, capacity].every(Number.isFinite) || !Number.isInteger(capacity) || capacity < 0 ||
      capacity > 100 || !Number.isInteger(q) || q < 0 || q > capacity || cost < 0) throw new RangeError("Invalid production");
  const profit = (x: number) => (100 - x - cost) * x - 600;
  const peak = Math.min(capacity, Math.max(0, (100 - cost) / 2));
  const best = Math.round(peak);
  return { price: 100 - q, profit: profit(q), best, maximum: profit(best),
    tie: best > 0 && profit(best - 1) === profit(best) };
}

const million: Pair = ["triệu đồng", "million VND"];
const thousand: Pair = ["nghìn đồng", "thousand VND"];
export const cases: Record<Field, Record<Level, Example>> = {
  "tai-chinh": {
    basic: {
      title: ["Cuối tháng dư, giữa tháng có thiếu?", "A surplus at month end, but a shortfall in between?"],
      premise: ["Chi 4 triệu ngày 3, 3 triệu ngày 10 và 2 triệu ngày 22. Thu 12 triệu một lần. Nếu trùng ngày, khoản chi đi trước. Số âm biểu thị nhu cầu bù tiền, chưa tính phí vay.", "Pay 4 million on day 3, 3 million on day 10 and 2 million on day 22. Receive 12 million once. On the same day, expenses come first. Negative balances show funding gaps before borrowing costs."],
      rule: ["Sau mỗi giao dịch, cộng dòng tiền có dấu vào số dư. Khoản cần bổ sung từ đầu là $\\max(0,-\\min_t B_t)$ với $B_t$ là số dư sau giao dịch thứ $t$, kể cả số dư đầu kỳ.", "Add each signed cash flow to the balance. The extra cash needed at the start is $\\max(0,-\\min_t B_t)$, where $B_t$ is the balance after transaction $t$, including the opening balance."],
      example: ["Đầu kỳ có 5 triệu, thu ngày 15. Số dư lần lượt là 1, −2, 10 và 8 triệu. Cần bù 2 triệu trước khi nhận tiền.", "Start with 5 million and get paid on day 15. Balances run through 1, −2, 10 and 8 million. The gap before payday is 2 million."],
      controls: [[["Tiền đầu kỳ (triệu)", "Opening cash (millions)"],0,12,1,5],[["Ngày nhận tiền", "Payday"],1,30,1,15]],
      unit: ["Số dư · triệu đồng", "Balance · million VND"],
      compute: (opening, day, f) => {
        const {ledger,gap,closing} = cashGap(opening,day);
        return { rows: ledger.map(x => [[`Ngày ${x.day} · ${x.change > 0 ? "thu" : "chi"}`,`Day ${x.day} · ${x.change > 0 ? "in" : "out"}`],x.balance]),
          note: [`Cần bù ${f(gap)} triệu. Cuối kỳ còn ${f(closing)} triệu nếu chưa cộng khoản bù.`,`Gap of ${f(gap)} million. Closing balance before extra funding is ${f(closing)} million.`] };
      },
    },
    exam: {
      title: ["Trả đều tổng tiền hay trả đều gốc?", "Level payments or equal principal?"],
      premise: ["Vay 120 triệu. Lãi suất tháng cố định trên dư nợ đầu tháng, trả cuối tháng, không phí. Giữ đủ chữ số cho đến khi hiển thị.", "Borrow 120 million. Interest accrues at a fixed monthly rate on the opening balance. Payments are at month end with no fees. Only displayed results are rounded."],
      rule: ["Với vốn $P$, lãi suất tháng $r$ và $n$ tháng, khoản trả đều là $A=Pr/[1-(1+r)^{-n}]$. Khi $r=0$, dùng $P/n$. Nếu trả gốc đều, dư nợ trước mỗi kỳ giảm đều từ $P$ đến $P/n$, nên tổng lãi là $Pr(n+1)/2$.", "For principal $P$, monthly rate $r$ and $n$ months, the level payment is $A=Pr/[1-(1+r)^{-n}]$. At $r=0$, use $P/n$. Equal principal makes opening balances fall evenly from $P$ to $P/n$, giving total interest $Pr(n+1)/2$."],
      example: ["Trong 12 tháng với lãi 1% mỗi tháng, trả đều khoảng 10,662 triệu mỗi kỳ. Trả gốc đều cần 11,2 triệu kỳ đầu, 10,1 triệu kỳ cuối.", "Over 12 months at 1% monthly, pay about 10.662 million each month. Equal principal requires 11.2 million first and 10.1 million last."],
      controls: [[["Lãi tháng (%)", "Monthly rate (%)"],0,2,0.1,1],[["Số tháng", "Months"],1,36,1,12]],
      unit: million,
      compute: (rate,n,f) => {
        const x=loan(120,rate/100,n);
        return { rows: [[["Tổng lãi · trả đều","Interest · level payment"],x.interest],[["Tổng lãi · gốc đều","Interest · equal principal"],x.equalPrincipalInterest]],
          note: [`Trả đều ${f(x.payment)} triệu/kỳ. Gốc đều cần ${f(x.first)} triệu kỳ đầu và ${f(x.last)} triệu kỳ cuối.`,`Level payment of ${f(x.payment)} million. Equal principal needs ${f(x.first)} million first and ${f(x.last)} million last.`] };
      },
    },
    adv: {
      title: ["Dòng tiền nào đáng giá hơn hôm nay?", "Which cash flow is worth more today?"],
      premise: ["Hai dự án loại trừ nhau, mỗi dự án chi 100 triệu hôm nay. A thu 120 triệu cuối năm 1, B thu một lần cuối năm 2. Cùng mức rủi ro, không có dòng tiền khác. Có thể không chọn dự án nào.", "Two mutually exclusive projects cost 100 million each today. A pays 120 million at year 1 end. B pays once at year 2 end. Risk is the same and there are no other flows. Doing neither is possible."],
      rule: ["Giá trị hiện tại ròng của một khoản thu $C$ sau $t$ năm là $NPV=C/(1+r)^t-100$ với suất chiết khấu năm $r>-1$. Đặt hai NPV bằng nhau rồi rút gọn để được $r_*=C_B/120-1$.", "Net present value of a receipt $C$ after $t$ years is $NPV=C/(1+r)^t-100$ at annual discount rate $r>-1$. Equating the two values gives the crossover $r_*=C_B/120-1$."],
      example: ["Nếu B thu 132 triệu, hai dự án ngang nhau tại 10% mỗi năm. Mỗi NPV xấp xỉ 9,091 triệu. Khi cả hai âm, giữ nguyên vốn cho NPV bằng 0 trong mô hình.", "If B pays 132 million, both projects tie at 10% per year with NPV about 9.091 million each. If both are negative, doing neither gives an NPV of zero in this model."],
      controls: [[["Chiết khấu năm (%)","Annual discount rate (%)"],0,30,1,10],[["Khoản thu B (triệu)","B receipt (millions)"],108,168,1,132]],
      unit: million,
      compute: (rate,late,f) => {
        const x=projects(rate/100,late);
        const alternatives: [string,number][]=[["A",x.early],["B",x.late],["∅",0]];
        const winners=alternatives.filter(([,v])=>Math.abs(v-Math.max(x.early,x.late,0))<1e-9).map(([k])=>k);
        return {rows: [[["NPV · A","NPV · A"],x.early],[["NPV · B","NPV · B"],x.late]],
          note:[`NPV cao nhất thuộc về ${winners.map(k=>k==="∅"?"phương án không đầu tư":k).join(" và ")}. Hai dự án ngang nhau ở ${f(100*x.crossover)}%/năm.`,`Highest NPV for ${winners.map(k=>k==="∅"?"neither project":k).join(" and ")}. Crossover at ${f(100*x.crossover)}% per year.`]};
      },
    },
  },
  "kinh-te": {
    basic: {
      title: ["Hai lò bánh nên chia việc thế nào?", "How should two bakeries split an order?"],
      premise: ["Trong một ca, lò A làm 60 ổ bánh mì hoặc 20 bánh ngọt. Lò B làm 36 ổ hoặc 18 bánh ngọt. Hai lò chia được thời gian theo tỉ lệ, không mất thời gian đổi mẻ. Giữ nguyên tổng số bánh ngọt và tìm cách làm nhiều bánh mì nhất.", "In a shift, A makes 60 loaves or 20 cakes. B makes 36 loaves or 18 cakes. Both can split time proportionally without setup delays. Keep the total cake order fixed and maximise loaves."],
      rule: ["Một bánh ngọt ở A tốn cơ hội làm 3 ổ, ở B chỉ 2 ổ. B có lợi thế so sánh về bánh ngọt dù A làm nhanh hơn. Mỗi bánh chuyển từ A sang B khi B còn chỗ sẽ giúp làm thêm 1 ổ. Vì vậy hãy giao B tối đa 18 bánh trước.", "One cake costs A three loaves but B only two. B has a comparative advantage in cakes even though A is faster. Moving a cake from A to B while B has room saves one loaf. Allocate up to 18 cakes to B first."],
      example: ["Đơn 24 bánh ngọt nên chia A làm 6, B làm 18. Còn làm được 96 − 3 × 6 − 2 × 18 = 42 ổ bánh mì.", "For 24 cakes, assign 6 to A and 18 to B. That leaves 96 − 3 × 6 − 2 × 18 = 42 loaves."],
      controls: [[["Bánh ngọt ở A", "Cakes at A"],0,20,1,12],[["Bánh ngọt ở B", "Cakes at B"],0,18,1,12]],
      unit: ["ổ bánh mì", "loaves"],
      compute: (a,b) => {
        const total=a+b;
        const x=ovens(total,a);
        return {rows: [[["Cách chia hiện tại","Current allocation"],x.loaves],[["Tối đa","Maximum"],x.best]],
          note:[`Với ${total} bánh ngọt, giao A làm ${x.minA}, B làm ${total-x.minA}. Số ổ tăng thêm là ${x.best-x.loaves}.`,`For ${total} cakes, assign ${x.minA} to A and ${total-x.minA} to B. Extra loaves available: ${x.best-x.loaves}.`]};
      },
    },
    exam: {
      title: ["Ai thực sự chịu thuế trên mỗi sản phẩm?", "Who bears a per-unit tax?"],
      premise: ["Thị trường cạnh tranh giả định, không có ngoại tác. Giá cầu Pᵈ = 100 − Q và giá cung Pˢ = 10 + Q/2 tính bằng nghìn đồng mỗi sản phẩm. Q là lượng giao dịch mỗi ngày, xem như liên tục. Người bán nộp thuế t trên mỗi sản phẩm.", "Assume competition and no externalities. Inverse demand Pᵈ = 100 − Q and supply Pˢ = 10 + Q/2 are in thousand VND per unit. Daily quantity Q is continuous. Sellers remit a tax t per unit."],
      rule: ["Khi có giao dịch, giá người mua trả trừ giá người bán giữ lại bằng t. Giải 90 − 1,5Q = t được Q = max(0, (90 − t)/1,5) khi t ≥ 0. Thu ngân sách bằng tQ. Phần thặng dư mất đi là diện tích tam giác giữa hai đường từ Q đến 60, không bao gồm tiền thuế thu được.", "When trade occurs, the buyer price minus the seller’s net price equals t. Solving 90 − 1.5Q = t and allowing no trade gives Q = max(0, (90 − t)/1.5) for t ≥ 0. Revenue is tQ. Deadweight loss is the triangle between the curves from Q to 60, excluding tax receipts."],
      example: ["Không thuế, Q = 60 và giá là 40. Với t = 15, Q = 50. Người mua trả 50, tăng 10. Người bán giữ 35, giảm 5. Thu ngân sách 750 nghìn đồng/ngày, thặng dư mất 15 × 10/2 = 75 nghìn đồng/ngày.", "Without tax, Q = 60 and price is 40. At t = 15, Q = 50. Buyers pay 50, up 10. Sellers keep 35, down 5. Daily revenue is 750 thousand VND and deadweight loss is 15 × 10/2 = 75 thousand VND."],
      controls: [[["Thuế (nghìn đồng/sản phẩm)","Tax (thousand VND/unit)"],0,105,1,15]],
      unit: ["nghìn đồng/ngày","thousand VND/day"],
      compute: (tax,_,f) => {
        const x=unitTax(tax);
        return {rows: [[["Thu ngân sách","Tax revenue"],x.revenue],[["Thặng dư mất đi","Deadweight loss"],x.loss]],
          note:x.paid===null || x.received===null ? ["Không có giao dịch nên không có giá mua bán thực tế. Toàn bộ thặng dư ban đầu đã mất.", "No trade, so there are no transaction prices. All initial surplus is lost."] :
          [`Q ≈ ${f(x.q)}. Mỗi sản phẩm, người mua trả ${f(x.paid)}, người bán giữ ${f(x.received)} (nghìn đồng).`,`Q ≈ ${f(x.q)}. Per unit, buyers pay ${f(x.paid)} and sellers keep ${f(x.received)} (thousand VND).`]};
      },
    },
    adv: {
      title: ["Bán nhiều nhất có lãi nhất không?", "Does selling more always raise profit?"],
      premise: ["Một xưởng đặt cùng một giá P = 100 − q để bán hết q sản phẩm mỗi ngày. Công suất 45 sản phẩm, chi phí biến đổi c mỗi sản phẩm. Định phí 600 vẫn phải trả khi nghỉ. Mọi số tiền tính bằng nghìn đồng.", "A workshop sets one price P = 100 − q to sell all q items daily. Capacity is 45 items and variable cost is c per item. Fixed cost of 600 is unavoidable even when idle. All amounts are in thousand VND."],
      rule: ["Lợi nhuận $\\pi(q)=(100-c)q-q^2-600$ có đạo hàm $100-c-2q$ và đạo hàm bậc hai bằng −2. Đỉnh là (100 − c)/2. Giới hạn đỉnh trong [0, 45] rồi so sánh hai số nguyên kề nhau vì sản phẩm không thể chia nhỏ.", "Profit $\\pi(q)=(100-c)q-q^2-600$ has derivative $100-c-2q$ and second derivative −2. Clip the vertex (100 − c)/2 to [0, 45], then compare adjacent integers because items are indivisible."],
      example: ["Khi c = 31, đỉnh là 34,5. Bán 34 hoặc 35 đều lãi 590 nghìn đồng. Bán đủ 45 chỉ lãi 480 nghìn đồng vì phải hạ giá cho toàn bộ sản phẩm.", "At c = 31 the vertex is 34.5. Selling 34 or 35 earns 590 thousand VND. Selling all 45 earns only 480 thousand because the lower price applies to every item."],
      controls: [[["Sản phẩm mỗi ngày", "Items per day"],0,45,1,45],[["Biến phí mỗi sản phẩm","Unit variable cost"],0,110,1,31]],
      unit: thousand,
      compute: (q,c,f) => {
        const x=production(q,c);
        return {rows: [[["Lợi nhuận hiện tại","Current profit"],x.profit],[["Lợi nhuận tối đa","Maximum profit"],x.maximum]],
          note:[`Sản lượng tốt nhất là ${x.tie? (x.best-1)+" hoặc ":""}${x.best}. ${x.maximum<0?"Mọi phương án đều lỗ. ":""}Chênh lệch lợi nhuận là ${f(x.maximum-x.profit)} nghìn đồng.`,`Best output is ${x.tie? (x.best-1)+" or ":""}${x.best}. ${x.maximum<0?"Every option loses money. ":""}Profit gap is ${f(x.maximum-x.profit)} thousand VND.`]};
      },
    },
  },
};
