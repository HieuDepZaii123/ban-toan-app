export function coachPlan(question:string) {
  const q=question.trim().replace(/−/g,"-").replace(/\s+/g," ").replace(/[?.]$/,"").toLowerCase();
  const plan=(answer:string,reason:string,...hints:string[])=>({answer,reason,hints});
  let m=q.match(/^cho (-?\d{1,3})x *\+ *y *(?:<=|≤) *(-?\d{1,3}), hỏi điểm \((-?\d{1,3}); *(-?\d{1,3})\) có thỏa mãn bất phương trình không$/);
  if(m){
    const [a,b,x,y]=m.slice(1).map(Number) as [number,number,number,number];
    const v=a*x+y;
    return plan(v<=b?"Có":"Không", "Thay tọa độ vào vế trái được "+a+"·("+x+") + ("+y+") = "+v+". Ta có "+v+(v<=b?" ≤ ":" > ")+b+".",
      "Trong cặp tọa độ, số nào thay cho x và số nào thay cho y?",
      "Thay hai tọa độ vào vế trái. Giá trị đó có vượt vế phải không?");
  }
  m=q.match(/^cho a *< *b, so sánh (-?[1-9]\d?)a *(\+|-) *(\d{1,3}) và \1b *\2 *\3$/);
  if(m){
    const [,k,s,n]=m, positive=Number(k)>0;
    return plan(k+"a "+s+" "+n+(positive?" < ":" > ")+k+"b "+s+" "+n,
      "Nhân hai vế với "+k+(positive?" dương nên giữ chiều.":" âm nên đổi chiều.")+" Cộng hoặc trừ cùng một số ở hai vế vẫn giữ chiều.",
      "Hệ số chung mang dấu gì? Khi nhân hai vế, em cần xét điều gì?",
      "Thử bỏ phần cộng hoặc trừ giống nhau ở hai vế. Em còn phải so sánh hai tích nào?");
  }
  m=q.match(/^tìm trung bình cộng của (-?\d{1,4}), (-?\d{1,4}) và (-?\d{1,4})$/);
  if(m){
    const nums=m.slice(1).map(Number),sum=nums.reduce((a,b)=>a+b);
    return plan(sum%3?sum+"/3":String(sum/3),"Tổng là "+nums.map(n=>"("+n+")").join(" + ")+" = "+sum+". Chia tổng cho 3 vì có ba số.",
      "Em hãy cộng các số, nhớ giữ dấu của từng số nhé. Tổng bằng bao nhiêu?",
      "Nếu chia đều tổng, em cần chia cho bao nhiêu phần?");
  }
  m=q.match(/^tìm đỉnh của parabol y *= *x[²] *([+-]) *(\d{1,3})x *([+-]) *(\d{1,3})$/);
  if(m){
    const b=Number(m[1]!+m[2]),c=Number(m[3]!+m[4]),x=-b/2;
    return plan("("+x+"; "+(x*x+b*x+c)+")","Hoành độ đỉnh là -b/(2a) = -("+b+")/2 = "+x+". Thay vào hàm số được y = ("+x+")² + ("+b+")·("+x+") + ("+c+") = "+(c-x*x)+".",
      "Hãy đọc hệ số của x cùng với dấu của nó. Em dùng hệ số ấy để tìm trục đối xứng thế nào?",
      "Tìm hoành độ đỉnh bằng công thức −b/(2a). Sau đó em thay vào đâu để tìm tung độ?");
  }
  m=q.match(/^áo giá ([1-9]\d{0,4}) nghìn đồng giảm (\d{1,2})%, còn bao nhiêu nghìn đồng$/);
  if(m){
    const p=Number(m[1]),r=Number(m[2]);
    return plan(p*(100-r)/100+" nghìn đồng","Giá còn lại bằng "+(100-r)+"% giá gốc. Tính "+p+" × "+(100-r)+" ÷ 100 theo đơn vị nghìn đồng.",
      "Sau khi trừ phần trăm giảm giá, em phải trả bao nhiêu phần trăm giá gốc?",
      "Hãy tính số tiền được giảm trước. Em cần làm gì với giá gốc và khoản giảm ấy?");
  }
}
