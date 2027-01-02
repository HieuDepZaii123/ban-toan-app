import {tokens} from "./features.ts";
import {labels,weights} from "./misconceptionWeights.ts";
import {exact, readNumber, same} from "./exactNumber.ts";

type Idea = Exclude<typeof labels[number],"none">;
// Classifier output only selects a teaching prompt. Never use it for scoring.
// Require positive topic evidence and abstain on corrections, negation and mixed claims.
const anchors:Record<Idea,RegExp> = {
  denominators:/(?:cộng|tổng).*mẫu|(?:add|sum).*(?:denominators|bottoms)/u,
  replacement:/(?:không hoàn lại|without replacement).*(?:vẫn|giữ|same|unchanged)|(?:giữ|vẫn|keep|same).*(?:không hoàn lại|without replacement)/u,
  balance:/chuyển.*vế.*(?:giữ|nguyên)|(?:keep|same).*sign|move.*unchanged/u,
  triangle:/(?:tam giác|triangle).*(?:360|vòng tròn|full turn)|360.*(?:tam giác|triangle)/u,
  derivative:/(?:hằng số|số hạng tự do).*(?:chính nó|là một|giữ nguyên)|giữ nguyên hằng số|constant.*(?:itself|one|unchanged)|keep the constant/u,
  square:/bình phương.*(?:từng|phân phối|bình phương)|squar.*(?:each|distribut|squares)|add the squares/u,
  causation:/tương quan.*(?:chứng minh|suy ra|gây ra|thì có)|correlation.*(?:prove|implies|means)/u,
};
export function classifyIdea(raw:string){
  const s=raw.normalize("NFC").toLowerCase().trim();
  if(s.length>200 || /[=<>;:\n\d]/u.test(s.replaceAll("360","")) ||
    /không(?! hoàn lại)|chẳng|chưa|sai|đừng|nhưng|tránh|thay vì|bỏ|đổi dấu|cùng mẫu|mẫu chung|mẫu số chung|quy đồng|ngoại|mặt cầu|\b(?:no|not|never|false|wrong|incorrect|but|avoid|instead|common|same denominators?|spherical|exterior|zero)\b|n['’]t/u.test(s))return;
  const words=tokens(s.replaceAll("360","fullturn"));
  const scores=labels.map((_,k)=>words.reduce((sum,w)=>sum+(Object.hasOwn(weights,w)?weights[w]![k]!:0),0)/1000);
  const peak=Math.max(...scores);
  const idea=labels[scores.indexOf(peak)];
  if(!idea || idea==="none" || !anchors[idea].test(s))return;
  if(1/scores.reduce((total,v)=>total+Math.exp(v-peak),0)<0.9)return;
  return idea;
}

const cues = {
  denominators:[
    "Mẫu số cho biết kích thước mỗi phần. Cộng cả hai mẫu sẽ đổi kích thước đó. Nếu ghép hai nửa của cùng một chiếc bánh, em có mấy chiếc bánh?",
    "The denominator sets the size of each piece. Adding denominators changes that size. How many cakes do two halves of the same cake make?"
  ],
  replacement:[
    "Rút không hoàn lại làm túi ít đi một viên. Nếu viên vừa rút màu đỏ, số bi đỏ và tổng số bi thay đổi thế nào?",
    "Drawing without replacement leaves one fewer ball. After drawing a red ball, how do the red count and the total change?"
  ],
  balance:[
    "Chuyển một số hạng là cộng số đối của nó vào cả hai vế. Với $x+4=9$, em cần làm gì ở cả hai vế để bỏ $+4$?",
    "Moving an additive term means adding its opposite to both sides. In $x+4=9$, what would you do to both sides to remove $+4$?"
  ],
  triangle:[
    "Trong mặt phẳng, ba góc trong tam giác ghép thành góc bẹt, tức 180°. Một vòng tròn là 360°. Ba góc của nửa hình chữ nhật cắt theo đường chéo cộng lại bằng bao nhiêu?",
    "In the plane the interior angles of a triangle make a straight angle, 180°. A full turn is 360°. What angle sum do you get in half a rectangle cut along a diagonal?"
  ],
  derivative:[
    "Đạo hàm đo tốc độ thay đổi. Đồ thị của hàm hằng là đường ngang. Khi $x$ tăng một đơn vị, giá trị của hàm hằng thay đổi bao nhiêu?",
    "A derivative measures rate of change. A constant function has a horizontal graph. When $x$ increases by one, how much does the function change?"
  ],
  square:[
    "Bình phương một tổng là nhân hai ngoặc giống nhau. Khi nhân $(a+b)(a+b)$, ngoài hai bình phương còn những tích nào?",
    "Squaring a sum multiplies two identical brackets. In $(a+b)(a+b)$, which products appear besides the two squares?"
  ],
  causation:[
    "Tương quan cho biết hai đại lượng biến thiên cùng nhau. Một yếu tố thứ ba có thể tác động đến cả hai. Điều gì có thể khiến cả doanh số kem và số người đi bơi cùng tăng?",
    "Correlation describes how two quantities vary together. A third factor can influence both. What could increase both ice cream sales and swimming attendance?"
  ],
  root:[
    "Căn bậc hai chính luôn không âm, nên với số thực $x$ ta có $\\sqrt{x^2}=|x|$. Nếu $x=-3$ thì hai vế em viết có cùng dấu không?",
    "The principal square root is nonnegative, so $\\sqrt{x^2}=|x|$ for real $x$. For $x=-3$, do the two sides you wrote have the same sign?"
  ],
  log:[
    "Với cơ số dương khác 1 và hai số dương, tổng hai logarit cùng cơ số ứng với logarit của tích. Thử cho cả hai số bằng 1, hai vế có bằng nhau không?",
    "For a positive base other than 1 and positive inputs, a sum of logarithms in that base corresponds to the log of a product. If both inputs are 1, do the sides agree?"
  ]
} as const;
export type Cue=keyof typeof cues;
export const explain=(idea:Cue,en:boolean)=>cues[idea][en?1:0];

// Complete claims only. An equality with variables may be an equation to solve,
// so discuss the rule conditionally rather than rejecting the student's work.
function compact(raw:string){
  if(raw.length>300)return "";
  const s=raw.trim().replace(/^(?:em tính|em nghĩ|mình tính|i got|i think)\s+/iu,"")
    .replace(/[.?!]$/,"").replace(/^\$(.+)\$$/,"$1").replaceAll("²","^2")
    .replace(/\\(?:d?frac)\{(\d+)\}\{(\d+)\}/g,"$1/$2");
  return /\d\s+\d/.test(s)?"":s.replace(/\s/g,"");
}
function sumClaim(line:string){
  const pair=/^(\d+)\/(\d+)\+(\d+)\/(\d+)=(.+)$/.exec(line);
  if(!pair)return;
  const a=BigInt(pair[1]!),b=BigInt(pair[2]!),c=BigInt(pair[3]!),d=BigInt(pair[4]!);
  const result=readNumber(pair[5]!);
  if(b && d && result)return {result,total:exact(a*d+b*c,b*d),combined:exact(a+c,b+d)};
}
export function writtenIdea(raw:string):Cue|undefined{
  const line=compact(raw);
  if(/^(?:sqrt\(x\^2\)|√\(x\^2\)|√x\^2|\\sqrt\{x\^2\})=x$/.test(line))return "root";
  if(/^\(([axy])\+([byz])\)\^2=\1\^2\+\2\^2$/.test(line))return "square";
  if(/^(log|ln)\(([ax])\+([by])\)=\1\(\2\)\+\1\(\3\)$/.test(line))return "log";
  const sum=sumClaim(line);
  if(sum && !same(sum.result,sum.total) && same(sum.result,sum.combined))return "denominators";
}

export function checkCue(prior:string,original:string,raw:string,en:boolean){
  const tr=(vi:string,eng:string)=>en?eng:vi;
  const id=(Object.keys(cues) as Cue[]).find(k=>prior.endsWith(explain(k,en)));
  if(!id || raw.length>100)return;
  const s=raw.toLowerCase().trim().replace(/[.!]$/,"");
  const n=readNumber(s.replace(/\s*(?:°|độ|degrees|chiếc bánh|cakes?)$/,""));
  const retry=tr("Em thử lại câu hỏi nhỏ này nhé. ","Try this check again. ")+explain(id,en);
  if(id==="denominators" && n){
    const sum=sumClaim(compact(original));
    if(sum && same(n,sum.total) && !same(n,exact(1n)))return tr("Đúng với tổng ban đầu. Em đã đưa hai phân số về cùng mẫu như thế nào?","That matches the original sum. How did you find a common denominator?");
    return same(n,exact(1n))?tr("Đúng rồi. Hai nửa ghép thành một chiếc bánh. Em thử cộng lại bằng các phần cùng cỡ nhé.","Correct. Two halves make one whole cake. Try adding again with equal-sized pieces."):retry;
  }
  if(id==="triangle" && n)return same(n,exact(180n))?tr("Đúng. Hai tam giác bằng nhau chia đều tổng 360° của hình chữ nhật.","Correct. Two congruent triangles share the rectangle's 360° equally."):retry;
  if(id==="derivative" && n)return n.n===0n?tr("Đúng. Hàm hằng không thay đổi nên độ dốc bằng 0.","Correct. A constant does not change, so its slope is zero."):retry;
  if((id==="root" || id==="log") && /^(có|không|yes|no)$/.test(s)){
    if(/^(có|yes)$/.test(s))return retry;
    return id==="root"?tr("Đúng. Căn chính bằng 3, còn vế phải bằng −3.","Correct. The principal root is 3, while the right side is −3."):
      tr("Đúng. Logarit của 1 bằng 0, còn logarit của 2 khác 0.","Correct. The logarithm of 1 is zero, while the logarithm of 2 is nonzero.");
  }
  if(id==="square" && /^(?:2ab|ab\+ba|ab\+ab|ba\+ab)$/.test(s.replace(/\s/g,"")))return tr("Đúng. Hai tích chéo bằng nhau nên tổng của chúng là $2ab$.","Correct. The two equal cross terms add up to $2ab$.");
  if(id==="balance" && /^(?:trừ|subtract) 4(?: ở cả hai vế| hai vế| from both sides)?$/.test(s))return tr("Đúng. Trừ 4 ở cả hai vế giữ nguyên tập nghiệm.","Correct. Subtracting 4 on both sides preserves the solution set.");
  if(id==="replacement" && /^(?:cả hai (?:đều )?(?:giảm|bớt) (?:1|một)|both decrease by (?:1|one))$/.test(s))return tr("Đúng. Cả tử và mẫu đều giảm một vì viên đã lấy là bi đỏ.","Correct. Both counts decrease by one because the ball was red.");
  if(id==="causation" && /^(?:trời nóng|nhiệt độ|mùa hè|nắng nóng|summer|hot weather|heat|temperature)$/.test(s))return tr("Hợp lý. Thời tiết nóng có thể ảnh hưởng đến cả hai. Muốn kết luận nhân quả cần thêm bằng chứng.","Plausible. Hot weather can influence both. A causal conclusion needs more evidence.");
}

export function ideaReply(text:string,en:boolean){
  const idea=writtenIdea(text)??classifyIdea(text);
  if(!idea)return;
  return (en?"If you are using this as a general rule, check one detail. ":"Nếu em dùng cách này như một quy tắc chung, hãy kiểm tra một điểm. ")+explain(idea,en);
}
