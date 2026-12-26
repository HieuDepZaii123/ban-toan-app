import {taskData,type Level,type Skill} from "./adaptiveTasks.ts";
import {same,exact,type Exact} from "./exactNumber.ts";
import type {Cue} from "./misconceptions.ts";

// Practice has a single graded input. Keep questions about the analogy in free chat.
export function ruleReminder(idea:Cue,en:boolean){
  const tr=(vi:string,eng:string)=>en?eng:vi;
  switch(idea){
    case "denominators":return tr("Mẫu số cho biết kích thước mỗi phần. Hai nửa ghép thành một chiếc bánh, trong khi cộng cả tử và mẫu sẽ cho hai phần tư. Hãy đổi về các phần cùng cỡ rồi cộng tử.",
      "The denominator sets the size of each piece. Two halves make a whole cake, yet adding tops and bottoms gives two quarters. Match the piece sizes, then add the numerators.");
    case "replacement":return tr("Viên vừa rút không trở lại túi. Bớt một ở tổng số bi và ở số bi của màu vừa rút.",
      "The ball stays out of the bag. Reduce both the total and the count of the colour drawn by one.");
    case "balance":return tr("Chuyển một số hạng là cộng số đối của nó vào cả hai vế để giữ nguyên nghiệm.",
      "Moving a term means adding its opposite to both sides to preserve the solutions.");
    case "triangle":return tr("Ba góc trong tam giác phẳng ghép thành góc bẹt 180°. Một vòng tròn mới là 360°.",
      "A plane triangle's interior angles make a straight angle of 180°. A full turn measures 360°.");
    case "derivative":return tr("Đồ thị hàm hằng nằm ngang nên độ dốc bằng 0. Chú ý phân biệt số hạng cộng thêm và hệ số nhân.",
      "A constant function has a horizontal graph with zero slope. Distinguish an added constant from a constant factor.");
    case "square":return tr("Khi bình phương một tổng, nhân hai ngoặc giống nhau để giữ cả hai tích chéo.",
      "When squaring a sum, multiply two identical brackets so you include both cross terms.");
  }
}

export function relevant(idea:Cue,skill:Skill,level:Level){
  switch(idea){
    case "denominators":return skill==="fractions" && level===2;
    case "replacement":return skill==="probability" && level>1;
    case "balance":return skill==="linear";
    case "triangle":return skill==="triangle";
    case "square":return skill==="derivative" && level===3;
    case "derivative":return skill==="derivative";
    default:return false;
  }
}

// Predict the observable result of a particular operation, not a student's intent.
// A matching number is a reason to ask a question, never evidence of a fixed trait.
export function attemptFeedback(skill:Skill,level:Level,draw:number,value:Exact,answer:Exact,en:boolean){
  if(same(value,answer))return;
  const {a,b,c,u,v}=taskData(draw);
  const is=(n:number,d=1)=>same(value,exact(BigInt(n),BigInt(d)));
  const cue=(id:string,vi:string,eng:string)=>({id,text:en?eng:vi});
  switch(skill){
    case "sums":
      if(level===1 && is(Math.abs(a-b)))return cue("difference",
        "Kết quả bằng hiệu giữa hai số. Khi nhận thêm bi, số bi phải tăng. Em thử đếm tiếp từ số bi đã có nhé.",
        "That is the difference between the counts. Getting more marbles increases the count. Try counting on from the starting amount.");
      if(level===2 && is(c+10+b))return cue("addInstead",
        "Kết quả khớp với phép cộng. Bớt đi một số dương phải làm số ban đầu nhỏ hơn. Em thử đếm lùi nhé.",
        "That matches addition. Taking away a positive amount should leave less. Try counting back.");
      if(level===3 && is(3*a+b))return cue("unfinished",
        "Em đã có tổng hai số đầu. Hãy bớt đi số cuối để hoàn thành phép tính.",
        "You have the first sum. Subtract the last number to finish.");
      break;
    case "fractions":
      if(level===1 && is(a,c))return cue("eaten",
        "Phân số này chỉ phần đã ăn. Em đếm số phần chưa ăn rồi chia cho tổng số phần ban đầu nhé.",
        "That fraction describes the part eaten. Divide the number of pieces left by the original total.");
      if(level===2 && is(2,3*a))return cue("denominators",
        "Kết quả khớp với cách cộng cả tử và mẫu. "+ruleReminder("denominators",false),
        "That matches adding both tops and bottoms. "+ruleReminder("denominators",true));
      if(level===2 && is(2,2*a))return cue("scale",
        "Kết quả khớp với việc đổi mẫu mà giữ tử đầu. Chia đôi mỗi phần thì cần gấp đôi số phần để giữ nguyên lượng. Em đổi lại phân số đầu nhé.",
        "This fits changing the first denominator alone. Halving the piece size doubles the number needed for the same amount. Rewrite the first fraction.");
      if(level===3 && is(1-a))return cue("subtractBoth",
        "Kết quả khớp với cách trừ cả tử lẫn mẫu. Mẫu quy định cỡ phần. Em thử đổi hai phân số về cùng cỡ trước khi bớt số phần nhé.",
        "This fits subtracting both numerators and denominators. Denominators set the piece size. Match the sizes before taking pieces away.");
      break;
    case "linear":
      if(level===1 && is(c+b))return cue("balance",
        "Kết quả khớp với việc cộng thêm lần nữa. Muốn bỏ số hạng cộng, cần làm phép ngược lại ở cả hai vế. Em thử thay kết quả vào đề nhé.",
        "This fits adding again. Undo addition with its inverse on both sides. Try substituting your value.");
      if(level===2 && is(a*b))return cue("coefficient",
        "Đây là giá trị của cả tích, còn đề hỏi một thừa số. Chia hai vế cho hệ số của x để tách x.",
        "That is the entire product. Divide both sides by the coefficient of x to isolate x.");
      if(level===3 && is(-1,b))return cue("collect",
        "Kết quả khớp với việc bỏ qua x ở vế phải. Trừ x ở cả hai vế làm hệ số bên trái giảm một.",
        "This fits omitting the x on the right. Subtracting x on both sides reduces the left coefficient by one.");
      if(same(value,exact(-answer.n,answer.d)))return cue("sign",
        "Kiểm tra dấu khi chuyển vế. Cộng số đối ở cả hai vế giúp giữ nguyên đẳng thức. Em thử thay số vừa nhập vào đề nhé.",
        "Check the sign. Adding the opposite on both sides preserves equality. Substitute your value to check.");
      break;
    case "triangle":
      if(level===1 && is(360-u-v))return cue("turn",
        "Ba góc của em cộng lại thành 360°. Trong mặt phẳng, ba góc trong tam giác ghép thành góc bẹt. Em thử tính lại với tổng đó nhé.",
        "Your three angles add to 360°. In the plane they make a straight angle. Try that total.");
      if(level===1 && is(u+v))return cue("exterior",
        "Đó là tổng hai góc đã biết. Tổng ấy cộng với góc cần tìm phải bằng một góc bẹt. Em còn thiếu bao nhiêu độ?",
        "That is the sum of the given angles. Together with the missing angle it makes a straight angle. How many degrees remain?");
      if(level===2 && is(180-u))return cue("bothBase",
        "Đó là tổng hai góc đáy. Vì hai góc đáy bằng nhau, em chia đều tổng ấy cho hai góc nhé.",
        "That is the total for both base angles. They are equal, so split the total evenly between them.");
      if(level===3 && is(3*(180-v),5))return cue("larger",
        "Kết quả ứng với ba phần, tức góc lớn hơn. Góc nhỏ chiếm hai phần trong tổng năm phần.",
        "That is three shares, the larger angle. The smaller one takes two of the five shares.");
      break;
    case "probability":
      if(level===1 && is(a,b))return cue("odds",
        "Kết quả bằng tỉ số bi đỏ trên bi xanh. Vì viên nào cũng có thể được chọn, mẫu số phải tính cả hai màu.",
        "That is the ratio of red to blue. Every ball can be drawn, so count both colours in the denominator.");
      if(level===2 && is(a,c))return cue("replacement",
        "Đây là xác suất trước lần rút đầu. "+ruleReminder("replacement",false),
        "That is the initial probability. "+ruleReminder("replacement",true));
      if(level===2 && is(a-1,c))return cue("total",
        "Kết quả khớp với việc chỉ bớt ở tử. Viên đỏ vừa lấy cũng nằm trong tổng ban đầu nên mẫu số cũng giảm một.",
        "This fits reducing only the numerator. The red ball was part of the original total so the denominator decreases too.");
      if(level===3 && is(a*b,c*(c-1)))return cue("order",
        "Kết quả đúng cho một thứ tự màu. Hai lần rút khác màu cũng có thể bắt đầu bằng màu kia. Em cộng thêm xác suất của thứ tự còn lại nhé.",
        "That covers one colour order. A different-colour pair can also start with the other colour. Add that probability too.");
      if(value.n<0n||value.n>value.d)return cue("range",
        "Xác suất nằm trong đoạn từ 0 đến 1. Em kiểm tra xem mình đã nhập phần trăm kèm dấu % chưa nhé.",
        "Probability is between 0 and 1. If you meant a percentage, did you include %?");
      break;
    case "quadratic":
      if(level===1 && is(a+c))return cue("signed",
        "Đây là độ lớn của hệ số. Dấu trừ cũng thuộc số nhân với x. Em viết số hạng đó dưới dạng một tích nhé.",
        "That is the magnitude of the coefficient. The minus sign belongs to the factor multiplying x. Write that term as a product.");
      if(level===2 && is((a+c)**2+4*a*c))return cue("delta",
        "Kết quả khớp với việc cộng 4ac. Trong biệt thức, ta trừ cả tích 4ac. Em kiểm tra dấu của c rồi tính lại nhé.",
        "That matches adding 4ac. The discriminant subtracts the entire product 4ac. Check the sign of c and try again.");
      if(level===3 && is(c))return cue("rootOrder",
        "Giá trị này thỏa phương trình nhưng là nghiệm lớn hơn. Em tìm nghiệm còn lại bằng tổng hai nghiệm được không?",
        "That value solves the equation but is the larger root. Can you use the sum of the roots to find the other one?");
      break;
    case "derivative":
      if(is(level===1?a*a:level===2?b*a*a-a:c**3))return cue("height",
        "Đó là giá trị hàm tại điểm đang xét. Đạo hàm đo độ dốc của tiếp tuyến. Em thử lấy đạo hàm trước khi thay số nhé.",
        "That is the function value at the point. The derivative measures tangent slope. Differentiate before substituting.");
      if(level===1 && is(a))return cue("power",
        "Kết quả khớp với việc chỉ giảm số mũ. Khi đạo hàm một lũy thừa, số mũ cũ còn trở thành hệ số. Em thử viết lại đạo hàm nhé.",
        "That fits reducing the power alone. The old exponent also becomes a factor. Write the derivative again.");
      if(level===2 && is(2*b*a))return cue("minusX",
        "Đây là phần đóng góp của số hạng bậc hai. Khi x tăng một đơn vị, số hạng −x giảm một. Em tính thêm độ dốc này nhé.",
        "This covers the quadratic term. When x increases by one, the term −x falls by one. Include its slope too.");
      if(level===3 && is(3*a*a))return cue("inner",
        "Kết quả khớp với đạo hàm của riêng x³. Hằng số nằm bên trong ngoặc được lập phương nên em giữ cả ngoặc khi giảm số mũ.",
        "That matches differentiating x³ alone. The constant is inside the cube, so keep the whole bracket when reducing the exponent.");
  }
}
