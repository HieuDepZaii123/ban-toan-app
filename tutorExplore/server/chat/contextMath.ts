import {parseTask,solveGoal} from "./goalGraph.ts";
export function contextMath(raw:string,en:boolean){
 const t=raw.normalize("NFC").toLowerCase().replaceAll("−","-").trim().replace(/[.?]$/,"").replace(/\s+/g," ");
 const say=(vi:string,eng:string)=>en?eng:vi;
 const pack=(hint:string,body:string,value:string)=>({task:"context",prediction:"",hint,full:body+"\n"+say("Kết quả","Result")+" = "+value,value});
 const no=(hint:string,why:string)=>({task:"domain",prediction:"",hint,full:why+"\n"+say("Các giả thiết mâu thuẫn.","Inconsistent assumptions."),value:"impossible"});
 const isInt=/^(hai số nguyên|two (?:positive )?integers) /.test(t);
 const pos=/^(hai số nguyên dương|two positive integers) /.test(t);
 const normalized=t.replace(/^hai số nguyên(?: dương)? /,"hai số ").replace(/^two (?:positive )?integers /,"two numbers ");
 const f=parseTask(normalized);
 if(f){
  const s=f.source==="equation"?-f.a:f.a,d=f.source==="pair"?f.b**2:s*s-4*f.b;
  const hint=say("Kiểm tra (x−y)² và miền của hai số.","Check (x−y)² and the domain.");
  if(d<0)return no(hint,"(x−y)² = ("+s+")²−4·("+f.b+") = "+d+" < 0 "+say("trên ℝ là vô lý.","is impossible over ℝ."));
  if(isInt&&!(f.source==="pair"&&f.b<0)){
   const gap=Math.sqrt(d),a=(s+gap)/2,b=(s-gap)/2;
   if(!Number.isInteger(gap))return no(hint,"(x−y)² = "+d+" "+say("không phải số chính phương.","is not a perfect square."));
   if(!Number.isInteger(a))return no(hint,"2·max(x,y) = "+s+" + "+gap+" = "+(s+gap)+" "+say("là số lẻ.","is odd."));
   if(pos&&b<=0)return no(hint,"min(x,y) = ("+s+"−"+gap+")/2 = "+b+" ≤ 0.");
   return solveGoal(normalized,en);
  }
 }
 const tri=t.match(/^(?:một )?tam giác có ba cạnh (\d{1,3}), ?(\d{1,3}), ?(\d{1,3})\. tính diện tích$/);
 if(tri){
  const [a=0,b=0,c=0]=tri.slice(1).map(Number).sort((x,y)=>x-y);
  const hint="Kiểm tra bất đẳng thức tam giác trước khi dùng Heron.";
  if(a+b<=c)return no(hint,a+" + "+b+" ≤ "+c+". Tam giác không suy biến cần tổng hai cạnh nhỏ lớn hơn cạnh còn lại.");
  const p=(a+b+c)/2,z=p*(p-a)*(p-b)*(p-c),r=Math.sqrt(z);
  return pack(hint,"p = "+p+". S² = p(p−a)(p−b)(p−c) = "+z,Number.isInteger(r)?String(r):"√("+z+")");
 }
 const rect=t.match(/^(?:(?:một )?(?:mảnh vườn )?hình chữ nhật có chu vi|a rectangle has perimeter) (\d{1,3})( m)?(?: và|,| and) (?:diện tích|area) (\d{1,4})( m²)?\. (?:tính|find the) (chiều dài|chiều rộng|độ dài đường chéo|phương sai của hai kích thước|variance of its two side lengths|sum of the squares of its side lengths \(length and width\)|length|width|diagonal)$/);
 if(rect){
  if(!!rect[2]!==!!rect[4])return null;
  const s=Number(rect[1])/2,p=Number(rect[3]),d=s*s-4*p,g=rect[5]!;
  const hint=say("Đổi chu vi thành tổng hai cạnh rồi dùng diện tích làm tích.","Use half the perimeter as the sum and the area as the product.");
  const info="x+y = "+s+", xy = "+p+", (x−y)² = "+d+".\n";
  if(d<0||!s||!p)return no(hint,info+"x,y > 0 ⇒ x+y > 0, xy > 0, (x−y)² ≥ 0.");
  const variance=/variance|phương sai/.test(g),diag=/diagonal|chéo/.test(g),powers=/squares/.test(g);
  const u=rect[2]?(variance||powers?" m²":" m"):"";
  if(variance||powers||diag){
   const v=variance?d/4:s*s-2*p;
   if((variance?4*v:2*v-s*s)!==d)return null;
   const eq=variance?"Var = (x−y)²/4":(diag?"L² = ":"")+"x²+y² = (x+y)²−2xy";
   return pack(hint,info+eq+" = "+v,(diag?Number.isInteger(Math.sqrt(v))?String(Math.sqrt(v)):"√("+v+")":String(v))+u);
  }
  const sign=/rộng|width/.test(g)?-1:1;
  const eq="("+s+(sign===1?"+":"−")+"√"+d+")/2";
  return pack(hint,info+"X²−"+s+"X+"+p+"=0 ⇒ X = "+eq,(Number.isInteger(Math.sqrt(d))?String((s+sign*Math.sqrt(d))/2):eq)+u);
 }
 const ratio=t.match(/^(?:một )?lớp(?: học)? có (\d{1,4}) học sinh, (nam|nữ) chiếm (\d{1,3})%\. (?:hỏi )?có (?:mấy|bao nhiêu) (?:bạn|học sinh) (nam|nữ)$/);
 if(ratio){
  const n=Number(ratio[1]),p=Number(ratio[3]),count=n*p/100;
  const hint="Tính số bạn theo tỉ lệ rồi xác định nhóm cần hỏi.";
  if(!n||p>100||!Number.isInteger(count))return null;
  const other=ratio[2]!==ratio[4];
  return pack(hint,"Giả sử lớp chia thành hai nhóm nam và nữ, tỉ lệ cho chính xác. Số bạn "+ratio[2]+" = "+n+" × "+p+"/100 = "+count+"."+(other?" Số bạn "+ratio[4]+" = "+n+" − "+count+".":""),String(other?n-count:count));
 }
 const story=t.replace(/ có (?:tất cả |tổng cộng )?/," có ").replace(/ trong hai túi,/," trong hai túi.").replace(/, /,". ").replace(/\. hỏi /,". ");
 const vn=story.match(/^(\p{L}+) và (\p{L}+) có (\d{1,5}) (viên bi|con tem|cuốn sách)\. (\p{L}+) (?:nhiều )?hơn (\p{L}+) (\d{1,5}) (viên(?: bi)?|con(?: tem)?|cuốn(?: sách)?)\. (\p{L}+) có bao nhiêu (viên bi|con tem|cuốn sách|bi|tem|sách)$/u);
 const english=story.match(/^([a-z]+) and ([a-z]+) have (\d{1,5}) (marbles|books|stamps) together\. ([a-z]+) has (\d{1,5}) more than ([a-z]+)\. how many \4 does ([a-z]+) have$/);
 const bags=story.match(/^tôi có (\d{1,5}) viên bi trong hai túi\. túi (trái|phải) nhiều hơn túi (trái|phải) (\d{1,5}) viên\. túi nào nhiều hơn và có mấy viên$/);
 const sib=story.match(/^hai chị em có (\d{1,5}) cuốn sách\. (chị|em) nhiều hơn (chị|em) (\d{1,5}) cuốn\. (chị|em) có bao nhiêu cuốn sách$/);
 if(vn&&(![vn[4],vn[4]!.split(" ")[0]].includes(vn[8])||![vn[4],vn[4]!.split(" ")[1]].includes(vn[10])))return null;
 const tuple=vn?[vn[1],vn[2],vn[3],vn[5],vn[6],vn[7],vn[9]]:english?[english[1],english[2],english[3],english[5],english[7],english[6],english[8]]:bags?["trái","phải",bags[1],bags[2],bags[3],bags[4],bags[2]]:sib?["chị","em",sib[1],sib[2],sib[3],sib[4],sib[5]]:null;
 if(tuple){
  const [a,b,total,big,small,diff,who]=tuple;
  if(a===b||small===big||![big,small,who].every(x=>x===a||x===b))return null;
  const s=Number(total),d=Number(diff),x=(s+d)/2,y=(s-d)/2;
  const hint=say("Gọi hai số lượng là x và y, với x lớn hơn.","Let x and y be the counts, x larger.");
  const body="x+y="+s+", x−y="+d+" ⇒ x="+x+", y="+y+".";
  if(!d||y<0||!Number.isInteger(x))return no(hint,body+say(" Cần x>y≥0 và nguyên."," Require integers x>y≥0."));
  if(x+y!==s||x-y!==d)return null;
  return pack(hint,body+"\n"+(bags?"Túi ":"")+big+" → x, "+small+" → y. "+who+" → "+(who===big?"x":"y"),String(who===big?x:y));
 }
 return null;
}

