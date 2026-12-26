import {taskData,type Level,type Skill} from "./adaptiveTasks.ts";
import {same,exact,type Exact} from "./exactNumber.ts";
import {explain, type Cue} from "./misconceptions.ts";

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
        "Em đã có tổng hai số đầu. Dấu trừ ở cuối còn yêu cầu bớt đi bao nhiêu?",
        "You have the first sum. How much does the last minus sign tell you to remove?");
      break;
    case "fractions":
      if(level===1 && is(a,c))return cue("eaten",
        "Phân số này chỉ phần đã ăn. Cả thanh gồm phần đã ăn và phần còn lại. Em đếm được mấy phần chưa ăn?",
        "That fraction describes the part eaten. Both parts make the whole bar. How many pieces are left?");
      if(level===2 && is(2,3*a))return cue("denominators",
        "Kết quả khớp với cách cộng cả tử và mẫu. "+explain("denominators",false),
        "That matches adding both tops and bottoms. "+explain("denominators",true));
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
        "Đây là giá trị của cả tích, còn đề hỏi một thừa số. Em chia hai vế cho hệ số nào để còn lại x?",
        "That is the entire product. You need one factor. Which coefficient should you divide both sides by to isolate x?");
      if(level===3 && is(-1,b))return cue("collect",
        "Kết quả khớp với việc bỏ qua x ở vế phải. Trừ x ở cả hai vế thì hệ số bên trái thay đổi thế nào?",
        "This fits omitting the x on the right. How does subtracting x on both sides change the left coefficient?");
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
        "Đó là tổng hai góc đáy. Tam giác cân có hai góc đáy bằng nhau. Em chia tổng ấy thành mấy phần bằng nhau?",
        "That is the total for both base angles. They are equal in an isosceles triangle. How many equal shares do you need?");
      if(level===3 && is(3*(180-v),5))return cue("larger",
        "Kết quả ứng với ba phần, tức góc lớn hơn. Trong tỉ lệ 2 và 3, góc nhỏ hơn chiếm mấy phần?",
        "That is three shares, the larger angle. In a ratio of 2 to 3, how many shares belong to the smaller angle?");
      break;
    case "probability":
      if(level===1 && is(a,b))return cue("odds",
        "Kết quả bằng tỉ số bi đỏ trên bi xanh. Mỗi viên đều có thể được chọn. Mẫu số cần đếm những viên nào?",
        "That is the ratio of red to blue. Every ball can be drawn. Which balls should the denominator count?");
      if(level===2 && is(a,c))return cue("replacement",
        "Đây là xác suất trước lần rút đầu. "+explain("replacement",false),
        "That is the initial probability. "+explain("replacement",true));
      if(level===2 && is(a-1,c))return cue("total",
        "Kết quả khớp với việc chỉ bớt ở tử. Viên đỏ vừa lấy cũng nằm trong tổng ban đầu. Trong túi còn mấy viên?",
        "This fits reducing only the numerator. The red ball was part of the original total too. How many balls remain?");
      if(level===3 && is(a*b,c*(c-1)))return cue("order",
        "Kết quả đúng cho một thứ tự màu. Hai lần rút khác màu cũng có thể bắt đầu bằng màu kia. Em còn cần tính trường hợp nào?",
        "That covers one colour order. A different-colour pair can also start with the other colour. Which case is missing?");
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
        "Đây là phần đóng góp của số hạng bậc hai. Khi x tăng một đơn vị, số hạng −x thay đổi bao nhiêu?",
        "This covers the quadratic term. When x increases by one, how much does the term −x change?");
      if(level===3 && is(3*a*a))return cue("inner",
        "Kết quả khớp với đạo hàm của riêng x³. Hằng số nằm bên trong ngoặc được lập phương. Em cần bình phương cả biểu thức nào?",
        "That matches differentiating x³ alone. The constant is inside the cube. Which entire expression needs squaring?");
  }
}
