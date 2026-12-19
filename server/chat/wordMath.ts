// Bounded exact arithmetic for Vietnamese word problems. No dynamic code evaluation.
type Reply = { hint:string; cue:string; full:string };
function ratio(n:number,d=1):string {
  if (!Number.isSafeInteger(n) || !Number.isSafeInteger(d) || !d) throw new RangeError();
  if (d<0) return ratio(-n,-d) as string;
  let a=Math.abs(n), b=d;
  while (b) [a,b]=[b,a%b];
  n/=a; d/=a;
  if (d===1) return String(n);
  if (1000000%d===0 && Math.abs(n)<1e9) return String(n/d).replace(".",",");
  return n+"/"+d;
}
function answer(hint:string, work:string, n:number, unit="", d=1):Reply {
  const result=ratio(n,d)+(unit && unit!=="%"?" ":"")+unit;
  return {hint, cue:hint+" Hãy lập phép tính và kiểm tra đơn vị trước khi thay số.", full:hint+"\n"+work+"\nĐáp số: "+result};
}
function choose(n:number,k:number){
  if (n>100 || n<0 || !Number.isInteger(n)) throw new RangeError();
  if(k<0 || k>n) return 0;
  let x=1;
  for(let i=1;i<=Math.min(k,n-k);i++){
    const t=x*(n-i+1);
    if(!Number.isSafeInteger(t)) throw new RangeError();
    x=t/i;
  }
  return x;
}
const units:Record<string,[string,number,string]>={
  mm:["length",1,"mm"],cm:["length",10,"cm"],m:["length",1000,"m"],km:["length",1000000,"km"],
  g:["mass",1,"g"],kg:["mass",1000,"kg"],giây:["time",1,"giây"],phút:["time",60,"phút"],giờ:["time",3600,"giờ"],
  ml:["volume",1,"ml"],l:["volume",1000,"L"],lít:["volume",1000,"L"],"cm³":["volume",1,"cm³"],"dm³":["volume",1000,"dm³"],"m³":["volume",1000000,"m³"],
  "cm²":["area",1,"cm²"],"m²":["area",10000,"m²"],"km²":["area",1e10,"km²"],ha:["area",1e8,"ha"],
  "km/h":["speed",5,"km/h"],"m/s":["speed",18,"m/s"],
};

function expression(s:string) {
  if(!s.startsWith("tính ") || !/^[0-9 +*/÷×^()−-]+$/.test(s.slice(5))) return;
  // Treat compact fractions as operands when used with the school division sign.
  const body=s.slice(5).replaceAll("−","-");
  const tokens:string[]=(body.includes("÷") ? body.replace(/\d+\/\d+/g,"($&)") : body).match(/\d+|[^\s]/g)??[];
  if(tokens.length>60 || tokens.length<5 && !tokens.includes("^"))return;
  const steps:string[]=[];
  let i=0;
  type Q=[number,number];
  function parse(min:number):Q {
    const t=tokens[i++];
    let q:Q;
    if(t==="("){q=parse(0);if(tokens[i++]!==")")throw new RangeError()}
    else if(t==="-"){const [n,d]=parse(3);q=[-n,d]}
    else if(t && /^\d{1,8}$/.test(t)) q=[Number(t),1];
    else throw new RangeError();
    while(i<tokens.length){
      const op=tokens[i]!;
      const prec=op==="^"?3:"*/×÷".includes(op)?2:"+−-".includes(op)?1:-1;
      if(prec<min)break;
      i++;
      const [a,b]=q,[c,d]=parse(prec+(prec===3?0:1));
      if(prec===3 && (d!==1 || c<0 || c>10 || (!a&&!c)))throw new RangeError();
      if(prec===1 && (!Number.isSafeInteger(a*d)||!Number.isSafeInteger(b*c)))throw new RangeError();
      q=prec===3?[a**c,b**c]:prec===1?[a*d+(op==="+"?1:-1)*b*c,b*d]:op==="/"||op==="÷"?[a*d,b*c]:[a*c,b*d];
      steps.push("("+ratio(a,b)+") "+op+" ("+ratio(c,d)+") = "+ratio(...q));
    }
    return q;
  }
  const [n,d]=parse(0);
  if(i!==tokens.length || !steps.length)return;
  return answer("Tính trong ngoặc trước, rồi lũy thừa, nhân chia, cuối cùng cộng trừ.",steps.join("\n"),n,"",d);
}

export function wordMath(text:string):Reply|undefined {
  const s=text.normalize("NFC").trim().toLowerCase().replace(/\s+/g," ").replace(/[.?!]$/,"").replace(/^(?:hãy |giúp mình |giải bài sau: )/,"");
  if(s.length>450 || /[#]|[0-9]{10}/.test(s)) return;
  try {
    const converted=/^đổi (\d+)(?:[,.](\d{1,6}))? ([a-z²³/íúờâ]+) (?:sang|thành|ra) ([a-z²³/íúờâ]+)$/u.exec(s);
    if(converted){
      const [,whole,part="",from,to]=converted;
      const x=units[from!],y=units[to!];
      if(!x||!y||x[0]!==y[0])return;
      return answer("Dùng cùng một đơn vị chuẩn cho hai vế.", "1 "+x[2]+" = "+ratio(x[1],y[1])+" "+y[2]+". Nhân lượng ban đầu với hệ số này.",Number(whole!+part)*x[1],y[2],10**part.length*y[1]);
    }
    const stats=/^(?:tính|tìm) (trung bình cộng|trung vị|khoảng biến thiên|phương sai tổng thể) của (-?\d+(?:\s*;\s*-?\d+)+)$/.exec(s);
    if(stats){
      const xs=stats[2]!.split(";").map(Number).sort((a,b)=>a-b);
      if(xs.some(x=>Math.abs(x)>100000))return;
      const n=xs.length,total=xs.reduce((a,b)=>a+b,0),work="Dãy tăng dần: "+xs.join("; ")+". ";
      switch(stats[1]){
        case "trung vị": return answer("Sắp tăng dần, lấy số giữa hoặc trung bình hai số giữa.",work,xs[Math.floor(n/2)]!+xs[Math.floor((n-1)/2)]!,"",2);
        case "khoảng biến thiên":return answer("Lấy giá trị lớn nhất trừ giá trị nhỏ nhất.",work,xs[n-1]!-xs[0]!);
        case "trung bình cộng":return answer("Chia tổng cho số quan sát.",total+" / "+n,total,"",n);
        default:{
          const squares=xs.reduce((v,x)=>v+x*x,0);
          return answer("Lấy trung bình bình phương trừ bình phương trung bình. Mẫu số là số phần tử tổng thể.",squares+"/"+n+" − ("+total+"/"+n+")²",squares*n-total**2,"",n*n);
        }
      }
    }
    const calc=expression(s) ?? discrete(s);
    if(calc)return calc;
    const drop=/^giá trị chứng chỉ quỹ lần lượt (\d+(?:;\s*\d+)+)\. tính mức sụt giảm tối đa theo phần trăm$/.exec(s);
    if(drop){
      let peak=0,top=1,bottom=1;
      for(const price of drop[1]!.split(";").map(Number)){
        if(price<=0 || price>1e7)return;
        if(!peak)top=bottom=price;
        peak=Math.max(peak,price);
        if(price*top<bottom*peak){top=peak;bottom=price}
      }
      return answer("Với từng mốc, chỉ so giá với đỉnh đã xuất hiện. Chọn mức giảm tương đối lớn nhất.",
        "100 × ("+top+" − "+bottom+") / "+top,100*(top-bottom),"%",top);
    }
    const nums=(s.match(/\d+/g)??[]).map(Number);
    if(nums.some(x=>x<=0 || x>100000000))return;
    const [a=0,b=0,c=0,d=0]=nums;
    const shape=s.replace(/\d+/g,"#").replace(/^tính /,"").replace(/, /g," ");
    const face=/^gieo một xúc xắc cân đối\. xác suất ra số (chẵn|lẻ|nguyên tố|lớn hơn #|nhỏ hơn #) là bao nhiêu$/.exec(shape);
    if(face){
      const group=[1,2,3,4,5,6].filter(x=>face[1]==="chẵn"?x%2===0:face[1]==="lẻ"?x%2===1:face[1]==="nguyên tố"?[2,3,5].includes(x):face[1]==="lớn hơn #"?x>a:x<a);
      return answer("Sáu mặt đồng khả năng. Đếm số mặt thỏa mãn.","Các mặt phù hợp: {"+group.join(", ")+"}.",group.length,"",6);
    }
    const figure=/^(diện tích|chu vi|thể tích) (hình chữ nhật dài # cm rộng # cm|hình vuông cạnh # cm|hình lập phương cạnh # cm|tam giác đáy # cm chiều cao tương ứng # cm)$/.exec(shape);
    if(figure){
      const what=figure[1],item=figure[2]!;
      if(item.startsWith("hình lập")&&what==="thể tích")return answer("Nhân ba kích thước bằng nhau.",a+"³",a**3,"cm³");
      if(item.startsWith("tam giác")&&what==="diện tích")return answer("Lấy nửa tích đáy và chiều cao tương ứng.",a+" × "+b+" / 2",a*b,"cm²",2);
      if(item.startsWith("hình chữ")||item.startsWith("hình vuông")){
        const w=b||a;
        if(what==="chu vi")return answer("Cộng độ dài bốn cạnh.","2 × ("+a+" + "+w+")",2*(a+w),"cm");
        if(what==="diện tích")return answer("Nhân hai kích thước cùng đơn vị.",a+" × "+w,a*w,"cm²");
      }
    }
    const urn=/^hộp có # bi đỏ và # bi xanh\. rút ngẫu nhiên # bi( không hoàn lại)?\. tính xác suất (được bi đỏ|cả hai đỏ|khác màu|có ít nhất một bi đỏ|đúng # bi đỏ)$/.exec(shape);
    if(urn && c<=a+b && (c===1 || urn[1])){
      const total=choose(a+b,c);
      const event=urn[2];
      if(event==="được bi đỏ"&&c!==1 || (event==="cả hai đỏ"||event==="khác màu")&&c!==2)return;
      const k=event==="khác màu"?1:event==="đúng # bi đỏ"?d:c;
      const ways=event==="có ít nhất một bi đỏ"?total-choose(b,c):choose(a,k)*choose(b,c-k);
      const desc=event==="có ít nhất một bi đỏ"?"Trừ trường hợp toàn xanh: "+total+" − C("+b+","+c+")":
        "Chọn đỏ rồi xanh: C("+a+","+k+") × C("+b+","+(c-k)+")";
      if(event!=="có ít nhất một bi đỏ" && (k>c || k>a || c-k>b))return;
      return answer("Mỗi nhóm cùng cỡ có xác suất như nhau. Đếm nhóm thuận lợi và tổng số nhóm.",desc+" = "+ways+". Tổng C("+(a+b)+","+c+") = "+total+".",ways,"",total);
    }
    const dice=/^gieo hai xúc xắc cân đối độc lập\. biết (ít nhất một mặt #|tổng chẵn|tổng lẻ|hai mặt giống nhau) tính xác suất (tổng bằng #|hai mặt giống nhau|tổng chẵn|tổng lẻ)$/.exec(shape);
    if(dice){
      const test=(kind:string,x:number,y:number,z:number)=>kind==="tổng chẵn"?(x+y)%2===0:kind==="tổng lẻ"?(x+y)%2===1:kind==="hai mặt giống nhau"?x===y:kind==="tổng bằng #"?x+y===z:x===z||y===z;
      let den=0,num=0;
      for(let x=1;x<=6;x++)for(let y=1;y<=6;y++)if(test(dice[1]!,x,y,a)){
        den++; if(test(dice[2]!,x,y,b||a))num++;
      }
      if(den)return answer("Liệt kê 36 cặp có thứ tự đồng khả năng, chỉ giữ cặp thỏa điều kiện đã biết.", "Còn "+den+" cặp, trong đó "+num+" cặp thỏa cả hai yêu cầu.",num,"",den);
    }
    if(shape==="chọn # học sinh từ # học sinh không phân vai. có bao nhiêu cách" && a<=b)
      return answer("Không phân biệt thứ tự nên dùng tổ hợp.","C("+b+","+a+") = "+b+"! / ("+a+"! × "+(b-a)+"!)",choose(b,a),"cách");
    if(shape==="từ # nữ và # nam chọn nhóm # người có ít nhất # nữ. có bao nhiêu cách"&&a+b<=100&&c<=a+b&&d<=c){
      let count=0;
      const terms=[];
      for(let i=Math.max(d,c-b);i<=Math.min(a,c);i++){
        const term=choose(a,i)*choose(b,c-i);
        terms.push("C("+a+","+i+") × C("+b+","+(c-i)+") = "+term);
        count+=term;
      }
      return answer("Chia theo số nữ, nhân số cách chọn hai nhóm rồi cộng các trường hợp rời nhau.",terms.join("\n"),count,"cách");
    }
    const triangle=shape==="tam giác vuông có hai cạnh góc vuông # cm và # cm. tính cạnh huyền";
    const ladder=shape==="thang dài # m tựa vào tường vuông góc mặt đất. chân thang cách tường # m. tính độ cao đầu thang";
    const chord=shape==="một đường tròn bán kính # cm có dây dài # cm. tính khoảng cách từ tâm đến dây";
    if(triangle||ladder||chord){
      const leg=chord?b/2:b;
      const square=a*a+(triangle?1:-1)*leg*leg;
      const root=Math.sqrt(square);
      if(Math.max(a,b)<=1000000&&Number.isSafeInteger(square)&&Number.isInteger(root)&&root*root===square&&(root>0||chord))
        return answer((chord?"Đường vuông góc từ tâm chia đôi dây. ":"")+"Dùng định lý Pythagore, lấy căn không âm.","√("+a+"² "+(triangle?"+":"−")+" "+leg+"²)",root,ladder?"m":"cm");
    }
    if(!nums.length)return;
    if(shape==="có # người. chọn một trưởng nhóm và một thư ký khác nhau. có bao nhiêu cách"&&a>=2)
      return answer("Hai vai trò khác nhau nên thứ tự quan trọng.",a+" cách chọn trưởng nhóm, còn "+(a-1)+" cách chọn thư ký.",a*(a-1),"cách");
    if(shape==="khối lập phương cạnh # cm sơn cả sáu mặt cắt thành các khối lập phương cạnh # cm theo lưới. bao nhiêu khối nhỏ có đúng hai mặt sơn"&&a%b===0&&a>=b)
      return answer("Chỉ các khối trên cạnh, trừ hai góc, có đúng hai mặt sơn.", "Có 12 cạnh, mỗi cạnh có "+Math.max(0,a/b-2)+" khối phù hợp.",12*Math.max(0,a/b-2),"khối");
    if(shape==="tam giác có ba cạnh # # # cm. tính bán kính đường tròn nội tiếp" && Math.max(a,b,c)<=1000){
      const p=(a+b+c)/2;
      if(p<=Math.max(a,b,c))return;
      const square=p*(p-a)*(p-b)*(p-c),area=Math.sqrt(square);
      if(Number.isInteger(area*4)&&area*area===square)return answer("Ba cạnh thỏa bất đẳng thức tam giác. Dùng Heron rồi chia diện tích cho nửa chu vi.",
        "p = "+p+" cm. S = √("+square+") = "+area+" cm². r = S/p.",area*4,"cm",p*4);
    }
    if(shape==="nhóm # người có trung bình # nhóm # người có trung bình #. sau khi bỏ một người có giá trị # trung bình chung còn bao nhiêu"&&Math.max(...nums)<=1e6)
      return answer("Khôi phục tổng hai nhóm, trừ giá trị bị loại rồi chia số người còn lại.",
        "("+a+"×"+b+" + "+c+"×"+d+" − "+nums[4]+") / "+(a+c-1),a*b+c*d-nums[4]!,"",a+c-1);
    if(shape==="vốn # usd ngân sách lỗ #% stop # tick giá trị # usd/tick phí khứ hồi # usd mỗi hợp đồng. nếu trượt thêm # tick mỗi hợp đồng ngân sách đủ tối đa bao nhiêu hợp đồng"&&b<=100&&Math.max(...nums.slice(1))<=10000){
      const cost=(c+nums[5]!)*d+nums[4]!,k=Math.floor(a*b/(100*cost));
      return answer("Tính cả trượt giá lẫn phí rồi làm tròn số hợp đồng xuống. Chỉ xét ngân sách trong kịch bản đã nêu.",
        "Mỗi hợp đồng mất "+cost+" USD. "+k*cost+" ≤ "+ratio(a*b,100)+" < "+(k+1)*cost+" USD.",k,"hợp đồng");
    }
    if(shape==="giá tăng #% rồi giảm #%. cần giảm thêm bao nhiêu phần trăm giá hiện tại để trở về giá gốc"&&a<=10000&&b<100){
      const u=(100+a)*(100-b);
      if(u>=10000)return answer("Lấy phần chênh chia cho giá hiện tại, không chia cho giá gốc.",
        "Nếu ban đầu có 10000 thì hiện có "+u+". Cần giảm "+(u-10000)+".",100*(u-10000),"%",u);
    }
    switch(shape){
      case "hình chóp đáy vuông cạnh # cm chiều cao # cm. tính thể tích":
        return answer("Lấy một phần ba tích diện tích đáy và chiều cao vuông góc.",a+"² × "+b+" / 3",a*a*b,"cm³",3);
      case "giá gốc # đồng giảm liên tiếp #% và #%. tính giá cuối":
        if(b<=100&&c<=100)return answer("Mỗi lần giảm áp dụng lên giá còn lại.",a+" × "+(100-b)+"/100 × "+(100-c)+"/100",a*(100-b)*(100-c),"đồng",10000);
        break;
      case "sau khi giảm #% giá còn # đồng. tính giá gốc":
        if(a<100)return answer("Chia giá sau giảm cho tỉ lệ còn lại.",b+" × 100 / "+(100-a),b*100,"đồng",100-a);
        break;
      case "gửi # đồng lãi kép #% mỗi năm trong # năm không thêm rút. tính số dư":
      case "gửi # đồng lãi kép #% mỗi năm trong # năm. cuối mỗi năm sau ghi lãi nộp thêm # đồng. tính số dư sau lần nộp cuối":{
        if(c>30 || b>100)return;
        let balance=a;
        const rows=[];
        for(let year=1;year<=c;year++){
          const product=balance*(100+b);
          if(!Number.isSafeInteger(product)||product%100)return;
          balance=product/100+d;
          rows.push("Năm "+year+" → "+balance+" đồng");
        }
        return answer("Mỗi năm nhân số dư đầu kỳ với "+(100+b)+"/100"+(d?" rồi cộng "+d+" đồng cuối kỳ.":"."),rows.join("\n"),balance,"đồng");
      }
      case "điểm # hệ số # điểm # hệ số #. tính trung bình có trọng số":
        return answer("Chia tổng điểm đã nhân hệ số cho tổng hệ số.","("+a+"×"+b+" + "+c+"×"+d+") / "+(b+d),a*b+c*d,"",b+d);
      case "pha # g dung dịch muối #% với # g dung dịch muối #%. tính nồng độ phần trăm khối lượng":
        if(b<=100&&d<=100)return answer("Bảo toàn khối lượng muối và dung dịch khi không hao hụt.","("+a+"×"+b+" + "+c+"×"+d+") / "+(a+c),a*b+c*d,"%",a+c);
        break;
      case "xe đi # km với tốc độ # km/h rồi # km với tốc độ # km/h. tính tốc độ trung bình không nghỉ":
        if(Math.max(...nums)<100000)return answer("Chia tổng quãng đường cho tổng thời gian.","("+a+"+"+c+") / ("+a+"/"+b+" + "+c+"/"+d+")",(a+c)*b*d,"km/h",a*d+c*b);
        break;
      case "một xe đi và về cùng quãng đường với tốc độ # và # km/h không nghỉ. tính tốc độ trung bình":
        return answer("Gọi quãng đường mỗi chiều là s > 0. Chia 2s cho tổng thời gian rồi rút gọn s.","2 / (1/"+a+" + 1/"+b+")",2*a*b,"km/h",a+b);
      case "hai xe cách nhau # km cùng lúc đi ngược chiều về phía nhau với tốc độ # và # km/h. sau bao lâu gặp nhau":
        return answer("Khoảng cách giảm mỗi giờ bằng tổng hai vận tốc.",a+" / ("+b+"+"+c+")",a,"giờ",b+c);
      case "hai vòi riêng rẽ đầy bể sau # giờ và # giờ. cùng mở từ bể rỗng lưu lượng không đổi. bao lâu đầy bể":
      case "hai vòi cấp riêng đầy bể sau # và # giờ. vòi xả riêng cạn bể đầy sau # giờ. mở cả ba từ bể rỗng lưu lượng không đổi. bao lâu đầy bể":{
        if(Math.max(...nums)>100000)return;
        const rate=(a+b)*(c||1)-(c?a*b:0);
        if(rate>0)return answer("Cộng phần bể cấp mỗi giờ, trừ phần xả rồi lấy nghịch đảo.","1 / (1/"+a+" + 1/"+b+(c?" − 1/"+c:"")+")",a*b*(c||1),"giờ",rate);
        break;
      }
      case "gà và thỏ có tổng cộng # con và # chân. có bao nhiêu thỏ":
        if(b>=2*a&&b<=4*a&&b%2===0)return answer("Nếu tất cả là gà, mỗi thỏ thay một gà làm tăng hai chân.","("+b+" − 2×"+a+") / 2",(b-2*a)/2,"con");
        break;
      case "tổng hai số là # hiệu số lớn trừ số bé là #. tìm số bé":
        return answer("Lấy tổng trừ hiệu để có hai lần số bé.","("+a+" − "+b+") / 2",a-b,"",2);
      case "cần chở # người bằng xe # chỗ dành cho khách. cần ít nhất bao nhiêu xe":{
        const k=Math.ceil(a/b);
        return answer("Chia số khách cho sức chứa rồi làm tròn lên.",(k-1)*b+" < "+a+" ≤ "+k*b,k,"xe");
      }
    }
    return optimize(shape,nums);
  }catch(e){
    if(e instanceof RangeError)return;
    throw e;
  }
}

// Discrete feasibility and optimization. Never scan an unbounded domain.
function discrete(s:string):Reply|undefined {
  const line=/^xếp (\d+) người phân biệt thành hàng, hai người (\p{L}+) và (\p{L}+) (không )?đứng cạnh nhau\. có bao nhiêu cách$/u.exec(s);
  if(line && line[2]!==line[3]){
    const n=Number(line[1]);
    if(n<2||n>18)return;
    let block=2;
    for(let i=2;i<n;i++)block*=i;
    return answer("Gộp hai người thành một khối, có hai thứ tự bên trong.", "Số cách cạnh nhau là 2 × "+(n-1)+"! = "+block+"."+(line[4]?" Lấy "+n+"! trừ số này.":""),line[4]?block/2*n-block:block,"cách");
  }
  if(/^tìm số nguyên dương nhỏ nhất chia \d+ dư \d+(?:(?:, | và )chia \d+ dư \d+){1,6}$/.test(s)){
    const pairs=Array.from(s.matchAll(/chia (\d+) dư (\d+)/g),m=>[Number(m[1]),Number(m[2])] as const);
    if(pairs.some(([d,r])=>!d || r>=d))return;
    const [m,r]=pairs[0]!;
    for(let k=0;k<20000;k++){
      const x=(r||m)+k*m;
      if(pairs.every(([d,v])=>x%d===v))
        return answer("Duyệt tăng dần các số dương thỏa điều kiện đầu, dừng ở số đầu tiên thỏa mọi điều kiện.",
          "Dãy bắt đầu từ "+(r||m)+", bước "+m+". Ở lần thử thứ "+(k+1)+": "+pairs.map(([d,v])=>x+" chia "+d+" dư "+v).join(", ")+".",x);
    }
  }
  const poly=/^tìm (giá trị nhỏ nhất của|số nghiệm nguyên của bất phương trình) (\d*)x(?:²|\^2)\s*([+−-])\s*(\d*)x\s*([+−-])\s*(\d+)\s*(trên tập số thực|[<≤] ?0)$/.exec(s);
  if(!poly)return;
  const a=Number(poly[2]||1), b=(poly[3]==="+"?1:-1)*Number(poly[4]||1), c=(poly[5]==="+"?1:-1)*Number(poly[6]);
  if(!a||Math.max(a,Math.abs(b),Math.abs(c))>10000)return;
  const delta=b*b-4*a*c;
  if(poly[1]==="giá trị nhỏ nhất của"&&poly[7]==="trên tập số thực")
    return answer("Hoàn thành bình phương. Hệ số bậc hai dương nên giá trị nhỏ nhất đạt tại đỉnh.",
      "4 × "+a+" × f(x) = ("+2*a+"x + ("+b+"))² − ("+delta+"). Bình phương bằng 0 khi x = "+ratio(-b,2*a)+".",-delta,"",4*a);
  if(poly[1]?.startsWith("số nghiệm")&&poly[7]!=="trên tập số thực"){
    const inclusive=poly[7]!.startsWith("≤");
    const bound=1+Math.ceil(Math.max(Math.abs(b),Math.abs(c))/a);
    let count=0,first=0,last=0;
    for(let x=-bound;x<=bound;x++){
      const y=a*x*x+b*x+c;
      if(y<0 || (inclusive&&y===0)){if(!count)first=x;last=x;count++}
    }
    return answer("Ngoài khoảng kiểm tra, hạng bậc hai lớn hơn tổng độ lớn hai hạng còn lại nên biểu thức dương.",
      "Thay từng số nguyên từ "+(-bound)+" đến "+bound+" vào vế trái."+(count?" Các nghiệm từ "+first+" đến "+last+".":" Không có nghiệm nguyên."),count);
  }
}

function optimize(shape:string,values:number[]){
  if(values.some(v=>v>10000))return;
  const [a=0,b=0,c=0,d=0,e=0]=values;
  if(/^vườn chữ nhật có chu vi # m hai cạnh nguyên dương tính bằng mét\. tính diện tích lớn nhất$/.test(shape)&&a>=4&&a%2===0){
    const x=Math.floor(a/4),y=a/2-x;
    return answer("Tổng hai cạnh kề cố định. Tích lớn nhất khi hiệu tuyệt đối nhỏ nhất vì 4xy = (x+y)² − (x−y)².",x+" × "+y,x*y,"m²");
  }
  if(shape==="có # m rào cho ba cạnh vườn chữ nhật sát tường. tính diện tích lớn nhất"){
    return answer("Gọi x là chiều rộng vuông góc tường, 0 < x < "+ratio(a,2)+". Hoàn thành bình phương.",
      "S = x("+a+"−2x) = "+ratio(a*a,8)+" − 2(x−"+ratio(a,4)+")². Dấu bằng khi x = "+ratio(a,4)+" m.",a*a,"m²",8);
  }
  if(shape==="hộp chữ nhật có cạnh nguyên dương theo cm tổng ba kích thước là # cm. tính thể tích lớn nhất" && a>=3){
    const x=Math.floor(a/3),y=Math.floor((a+1)/3),z=a-x-y;
    return answer("Nếu hai cạnh lệch ít nhất 2, chuyển 1 từ cạnh lớn sang cạnh nhỏ làm tăng tích. Ở cực đại các cạnh lệch tối đa 1.",x+" × "+y+" × "+z,x*y*z,"cm³");
  }
  if(shape==="cắt bốn góc tấm bìa # × # cm thành các hình vuông cạnh nguyên dương theo cm rồi gấp hộp không nắp. thể tích lớn nhất là bao nhiêu" && Math.min(a,b)>2){
    let best=0,side=0;
    const max=Math.floor((Math.min(a,b)-1)/2);
    for(let x=1;x<=max;x++){
      const v=x*(a-2*x)*(b-2*x);
      if(v>best){best=v;side=x}
    }
    return answer("Chỉ xét cạnh cắt nguyên x từ 1 đến "+max+" để hai cạnh đáy còn dương.",
      "So sánh x("+a+"−2x)("+b+"−2x) trên toàn bộ khoảng nguyên. Lớn nhất khi x = "+side+" cm.",best,"cm³");
  }
  const packs=/^gói # (\p{L}+) giá # nghìn đồng gói # \1 giá # nghìn đồng\. (mua ít nhất # \1 với chi phí nhỏ nhất bao nhiêu nghìn đồng|có # nghìn đồng mua nhiều nhất bao nhiêu \1)$/u.exec(shape);
  if(packs){
    const minimize=packs[2]!.startsWith("mua");
    const cap=minimize?Math.ceil(e/c):Math.floor(e/d);
    let best=minimize?Infinity:-1,x=0,y=0;
    for(let j=0;j<=cap;j++){
      const i=minimize?Math.max(0,Math.ceil((e-c*j)/a)):Math.floor((e-d*j)/b);
      const score=minimize?b*i+d*j:a*i+c*j;
      if(minimize?score<best:score>best){best=score;x=i;y=j}
    }
    return answer("Xét số gói loại hai từ 0 đến "+cap+". Mỗi lần chọn số gói loại một "+(minimize?"ít nhất đủ nhu cầu.":"nhiều nhất còn mua được."),
      "Phương án tối ưu dùng "+x+" gói loại một và "+y+" gói loại hai, tổng "+(x*a+y*c)+" "+packs[1]+", chi phí "+(x*b+y*d)+" nghìn đồng.",best,minimize?"nghìn đồng":packs[1]);
  }
}
