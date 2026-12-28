export function progression(q:string, prediction?:number){
 const s=q.trim().normalize("NFC").toLowerCase().replaceAll("−","-")
 if(s.length>300 || /\d{5}|\d[.,]\d|không|nhỏ nhất|lớn nhất|chứng minh|phần trăm|%/.test(s))return
 const read=(re:RegExp)=>Number(re.exec(s)?.[1])
 const first=read(/(?:u[₁1]|số đầu|mở đầu|ngày đầu bán|số hạng đầu) *(?:=|là)? *(-?\d+)/)
 const d=read(/(?:\bd|công sai|chênh lệch kế tiếp|mỗi ngày (?:bán )?thêm) *(?:=|là)? *(-?\d+)/)
 const n=read(/(?:thứ |tổng |cả |u_)(\d+)/)
 const last=read(/(?:thứ \d+ (?:ghi|bán|là) |u_\d+ *= *)(-?\d+)/)
 if(!(n>=1)||s.replace(/u1\s*=/g,"u₁=").match(/\d+/g)?.length!==3)return
 if([first,d,last].filter(Number.isFinite).length!==2)return
 const goal=/tổng|cả \d+ ngày/.test(s)?1:
 /tính mức tăng|tìm công sai|tính công sai|mỗi ngày tăng thêm mấy|chênh lệch kế tiếp là bao/.test(s)?2:
 /khôi phục giá trị ban đầu|mở đầu là gì|ngày đầu bán mấy|tìm số đầu/.test(s)?3:
 /(?:số (?:hạng |đứng )?thứ|riêng ngày thứ|ô thứ \d+ ghi số|tính u_)/.test(s)?0:prediction
 if(goal===undefined)return
 const frac=(p:number,b:number):string=>{
  let i=Math.abs(p),j=b
  while(j)[i,j]=[j,i%j]
  return b===i?String(p/i):p/i+"/"+b/i
 }
 let expression:string,answer:string
 if(goal===2&&n>1&&Number.isFinite(first+last)){
  expression="d = ("+last+" − ("+first+")) / "+(n-1)
  answer=frac(last-first,n-1)
 }else if(goal===3&&Number.isFinite(last+d)){
  expression="u₁ = "+last+" − "+(n-1)+" × ("+d+")"
  answer=String(last-(n-1)*d)
 }else if((goal===0||goal===1)&&Number.isFinite(first+d)){
  const end=first+(n-1)*d
  expression="u_"+n+" = "+first+" + "+(n-1)+" × ("+d+") = "+end
  if(goal===1)expression+=". S_"+n+" = "+n+" × ("+first+" + ("+end+")) / 2"
  answer=goal===0?String(end):frac(n*(first+end),2)
 }else return
 return {goal,expression,answer}
}

export function schoolProgression(s:string){
 if(/\d{4}/.test(s))return
 const period=periodAnswer(s)
 if(period)return period
 if(!/^(?:cho |một )?cấp số cộng (?:có )?(?:u[1₁]|số hạng đầu) *(?:=|là) *-?\d+, (?:d|công sai) *(?:=|là)? *-?\d+[.,] (?:tìm |tính )?(?:số hạng thứ \d+|tổng \d+ số hạng đầu|tính u_\d+)(?: bằng (?:mấy|bao nhiêu))?[.?]?$/.test(s))return
 const v=progression(s)
 if(v)return v.expression+"\nĐáp số: "+v.answer
}

// Require an explicit constant change and distinguish a single period from a cumulative total.
function periodAnswer(s:string){
 const words=["một","hai","ba","bốn","năm","sáu","bảy","tám","chín","mười"]
 const text=s.replace(/\b(một|hai|ba|bốn|năm|sáu|bảy|tám|chín|mười) (tuần|ngày)/gu,(_,word:string,unit:string)=>(words.indexOf(word)+1)+" "+unit)
 const pages=/^(?:đọc sách )?mỗi (?:hôm|ngày) nhiều hơn (?:hôm|ngày) trước (\d+) trang, (?:hôm|ngày) đầu (?:đọc )?(\d+) trang\. (ngày|hôm|sau) (?:thứ )?(\d+)( ngày| tuần)? đọc (?:được )?(?:mấy|bao nhiêu) trang[.?]?$/.exec(text)
 const money=/^(\p{L}+) gửi (\d+) nghìn tuần đầu rồi tăng đều (\d+) nghìn mỗi tuần\. (hết tuần|tuần) (?:thứ )?(\d+) \1 (đã gửi được|gửi riêng) bao nhiêu[.?]?$/u.exec(text)
 const bricks=/^xếp gạch thành (\d+) tầng, dưới cùng (\d+) viên, mỗi tầng lên bớt (\d+) viên\. (đỉnh có|cần chuẩn bị) (?:mấy|bao nhiêu) viên[.?]?$/.exec(s)
 let first:number,step:number,n:number,total:boolean,unit:string
 if(pages){
   total=pages[3]==="sau"
   if(total!==Boolean(pages[5]))return
   first=Number(pages[2]);step=Number(pages[1]);n=Number(pages[4])*(pages[5]===" tuần"?7:1);unit="trang"
 }else if(money){
   total=money[4]==="hết tuần"
   if(total!==(money[6]==="đã gửi được"))return
   first=Number(money[2]);step=Number(money[3]);n=Number(money[5]);unit="nghìn đồng"
 }else if(bricks){
   first=Number(bricks[2]);step=-Number(bricks[3]);n=Number(bricks[1]);total=bricks[4]==="cần chuẩn bị";unit="viên"
 }else return
 const last=first+(n-1)*step
 if(n<1||n>7000||first<1||last<1||!step)return
 const answer=total?n*(first+last)/2:last
 let term=first,sum=first
 for(let i=1;i<n;i++){term+=step;sum+=term}
 if(last!==term||answer!==(total?sum:term))return
 const why="Số hạng thứ "+n+" bằng "+first+" + "+(n-1)+" × ("+step+") = "+last+"."
 return why+(total?" Tổng "+n+" số hạng bằng "+n+" × ("+first+" + "+last+") / 2.":"")+"\nĐáp số: "+answer+" "+unit
}
