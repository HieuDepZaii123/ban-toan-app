import { exact } from "./exactNumber.ts";

export const topics = {
  sums: ["Cộng và trừ","Addition and subtraction"],
  fractions: ["Phân số","Fractions"],
  linear: ["Phương trình bậc nhất","Linear equations"],
  triangle: ["Tam giác","Triangles"],
  probability: ["Xác suất","Probability"],
  quadratic: ["Phương trình bậc hai","Quadratic equations"],
  derivative: ["Đạo hàm","Derivatives"],
} as const;
export type Skill = keyof typeof topics;
export const skills = Object.keys(topics) as Skill[];
export const rules:Record<Skill,[string,string]>={
  sums:["Cộng là gộp số lượng. Trừ là bớt đi. Có thể dùng phép tính ngược để kiểm tra.","Addition combines amounts. Subtraction takes some away. Check with the inverse operation."],
  fractions:["Mẫu số cho biết một đơn vị được chia thành bao nhiêu phần bằng nhau. Chỉ cộng hoặc trừ trực tiếp số phần khi chúng cùng cỡ.","The denominator counts equal parts in a whole. Only combine the counts directly when the pieces have the same size."],
  linear:["Hãy coi dấu bằng như một chiếc cân. Cộng cùng một số hoặc chia cho cùng một số khác 0 ở hai vế sẽ giữ nguyên nghiệm.","Think of an equation as a balance. Add the same amount or divide by the same nonzero number on both sides to preserve the solution."],
  triangle:["Trong mặt phẳng Euclid, ba góc trong một tam giác ghép lại thành một góc bẹt, tức 180°.","In the Euclidean plane the three interior angles of a triangle form a straight angle, or 180°."],
  probability:["Khi các kết quả đồng khả năng, lấy số kết quả thuận lợi chia cho tổng số kết quả. Sau mỗi lần rút không hoàn lại, đếm lại số bi trong túi.","For equally likely outcomes divide the favourable count by the total. Recount the balls after each draw without replacement."],
  quadratic:["Với $ax^2+bx+c=0$ và $a\\ne0$, giữ nguyên dấu của từng hệ số. Nếu $\\Delta=b^2-4ac>0$ thì có hai nghiệm thực phân biệt.","For $ax^2+bx+c=0$ with $a\\ne0$, keep each coefficient's sign. If $\\Delta=b^2-4ac>0$ there are two distinct real roots."],
  derivative:["Đạo hàm tại một điểm cho biết độ dốc của tiếp tuyến. Với số nguyên dương $n$, ta có $(x^n)'=nx^{n-1}$.","The derivative gives the tangent slope. For positive integers $n$, $(x^n)'=nx^{n-1}$."],
};

export function identify(input:string){
  const name=input.normalize("NFC").trim().toLowerCase()
    .replace(/^(?:(?:ôn tập|ôn|luyện tập|luyện|học|practice|review|teach me|study)\s+)+/u,"")
    .replace(/[?.!]$/,"").trim();
  const aliases:Record<string,Skill> = { "số học":"sums","phép cộng":"sums","arithmetic":"sums","hình tam giác":"triangle",
    "pt bậc nhất":"linear","bậc hai":"quadratic","quadratics":"quadratic" };
  return skills.find(k=>topics[k].some(label=>[label.toLowerCase(),label.toLowerCase().replace(/s$/,"")].includes(name)))
    ?? (Object.hasOwn(aliases,name)?aliases[name]:undefined);
}

export type Level = 1|2|3;
export const levels = [1,2,3] as const;
export function taskData(draw:number){
  // Draws 0–5 are practice tasks. Draws 6–11 are reserved for worked examples.
  const i=draw%12, a=i+2, b=3+(3*i)%7, c=a+b;
  return {a,b,c,u:20+5*i,v:45+2*i};
}
export function task(skill:Skill, level:Level, draw:number, en:boolean){
  const tr=(vi:string,eng:string)=>en?eng:vi;
  const {a,b,c,u,v}=taskData(draw);
  const make=(question:string,n:number,d:number,hint:string,reason:string)=>({
    question, answer:exact(BigInt(n),BigInt(d)), hint, reason
  });
  switch(skill){
    case "sums": {
      if(level===1)return make(tr(`Có ${a} viên bi, thêm ${b} viên. Có tất cả mấy viên?`,`You have ${a} marbles and get ${b} more. How many now?`),c,1,
        tr(`Đếm tiếp ${b} số từ sau ${a}.`,`Count on ${b} places after ${a}.`),`$${a}+${b}=${c}$`);
      if(level===2)return make(`$${c+10}-${b}=?$`,a+10,1,tr("Đếm lùi hoặc thử cộng ngược lại.","Count back or check by adding."),`$${a+10}+${b}=${c+10}$`);
      return make(`$${3*a}+${b}-${c}=?$`,2*a,1,tr("Cộng hai số đầu rồi mới trừ.","Add the first two numbers before subtracting."),`$${3*a+b}-${c}=${2*a}$`);
    }
    case "fractions": {
      if(level===1)return make(tr(`Thanh bánh có ${c} phần bằng nhau. Ăn ${a} phần. Còn lại bao nhiêu phần của cả thanh?`,`A bar has ${c} equal pieces. You eat ${a}. What fraction of the bar remains?`),b,c,
        tr("Giữ mẫu là số phần ban đầu, tính số phần còn lại.","Keep the original total below the bar. Count what remains."),`$(${c}-${a})/${c}=${b}/${c}$`);
      if(level===2)return make(`$1/${a}+1/${2*a}=?$`,3,2*a,tr("Đổi phân số đầu sang mẫu số của phân số sau.","Rewrite the first fraction with the second denominator."),`$2/${2*a}+1/${2*a}=3/${2*a}$`);
      return make(`$${a}/${c}-1/${c+1}=?$`,a*(c+1)-c,c*(c+1),tr("Quy đồng bằng tích hai mẫu rồi trừ tử số.","Use the product of denominators, then subtract numerators."),`$(${a}\\cdot ${c+1}-${c})/(${c}\\cdot ${c+1})$`);
    }
    case "linear": {
      const find=tr("Tìm $x$ thực. ","Find real $x$. ");
      if(level===1)return make(find+`$x+${b}=${c}$`,a,1,tr("Trừ cùng một số ở hai vế.","Subtract the same number on both sides."),`$x=${c}-${b}=${a}$`);
      if(level===2)return make(find+`$${b}x+${a}=${b*a+a}$`,a,1,tr("Bỏ số hạng tự do rồi chia cho hệ số của x.","Remove the constant, then divide by the coefficient of x."),`$${b}x=${a*b}$`);
      return make(find+`$${b}(x+${a})=x+${a*b-1}$`,-1,b-1,tr("Khai triển rồi gom các hạng tử chứa x về một vế.","Expand, then collect x on one side."),`$${b-1}x=-1$`);
    }
    case "triangle": {
      if(level===1)return make(tr(`Tam giác có hai góc ${u}° và ${v}°. Góc còn lại bao nhiêu độ?`,`Two angles of a triangle are ${u}° and ${v}°. Find the third in degrees.`),180-u-v,1,
        tr("Tổng ba góc là 180°.","Angles add up to 180°."),`$180-${u}-${v}=${180-u-v}$`);
      if(level===2)return make(tr(`Tam giác cân có góc ở đỉnh ${u}°. Mỗi góc đáy bao nhiêu độ?`,`An isosceles triangle has vertex angle ${u}°. Find one base angle in degrees.`),180-u,2,
        tr("Hai góc đáy bằng nhau.","The two base angles are equal."),`$(180-${u})/2$`);
      return make(tr(`Một góc bằng ${v}°. Hai góc còn lại có tỉ lệ 2 và 3. Tìm số đo góc nhỏ hơn trong hai góc này theo độ.`,`One angle is ${v}°. The other two are in the ratio 2 to 3. Find the smaller of those two in degrees.`),2*(180-v),5,
        tr("Chia tổng hai góc còn lại thành 5 phần bằng nhau.","Split the remaining angle sum into five equal shares."),`$2(180-${v})/5$`);
    }
    case "probability": {
      const bag=tr(`Túi có ${a} bi đỏ và ${b} bi xanh. Rút ngẫu nhiên đều, không hoàn lại. `,`A bag contains ${a} red and ${b} blue balls. Draw uniformly without replacement. `);
      if(level===1)return make(bag+tr("Xác suất lần đầu được bi đỏ?","Probability of red on the first draw?"),a,c,
        tr("So số bi đỏ với tổng số bi.","Compare the red count with the total."),`$${a}/(${a}+${b})$`);
      if(level===2)return make(bag+tr("Biết lần đầu được bi đỏ. Xác suất lần hai được bi đỏ?","Given a red first draw, what is the probability of red next?"),a-1,c-1,
        tr("Bớt một ở cả số bi đỏ và tổng số bi.","Reduce both the red count and total by one."),`$(${a}-1)/(${c}-1)$`);
      return make(bag+tr("Xác suất hai lần đầu được hai màu khác nhau?","Probability that the first two draws differ in colour?"),2*a*b,c*(c-1),
        tr("Cộng hai thứ tự đỏ rồi xanh và xanh rồi đỏ.","Add red then blue and blue then red."),`$2\\cdot(${a}/${c})\\cdot(${b}/${c-1})$`);
    }
    case "quadratic": {
      const eq=`$x^2-${a+c}x+${a*c}=0$`;
      if(level===1)return make(tr("Tìm hệ số của $x$ trong ","Find the coefficient of $x$ in ")+eq,-a-c,1,
        tr("Giữ cả dấu trước số hạng.","Include the sign of the term."),`$b=-${a+c}$`);
      if(level===2)return make(tr("Tính biệt thức của ","Find the discriminant of ")+eq,b*b,1,
        tr("Bình phương cả hệ số âm rồi trừ $4ac$.","Square the signed coefficient and subtract $4ac$."),`$\\Delta=(-${a+c})^2-4\\cdot ${a*c}=${b*b}$`);
      return make(tr("Tìm nghiệm thực nhỏ hơn của ","Find the smaller real root of ")+eq,a,1,
        tr("Tìm hai số có tổng và tích phù hợp.","Look for a pair with the required sum and product."),`$(x-${a})(x-${c})=0$`);
    }
    case "derivative": {
      const f=level===1?"x^2":level===2?`${b}x^2-x`:`(x+${b})^3`;
      return make(tr("Tính ","Find ")+`$f'(${a})$`+tr(" với "," for ")+`$f(x)=${f}$`,
        level===1?2*a:level===2?2*b*a-1:3*c*c,1,
        level===3?tr("Dùng quy tắc dây chuyền rồi thay số.","Use the chain rule before substituting."):tr("Hạ số mũ xuống làm hệ số và giảm số mũ đi 1.","Multiply by the power and reduce it by one."),
        `$f'(x)=${level===1?"2x":level===2?`${2*b}x-1`:`3(x+${b})^2`}$`);
    }
  }
}
