// Validate supported stems without consulting the options. Match only unique answers.
function derive(s:string):[string,string]|undefined{
 const cubic=/^Giá trị (nhỏ|lớn) nhất của (?:hàm số )?y=x(?:³|\^3)([+-]\d{1,4})x([+-]\d{1,4}) trên \[(-?\d{1,4});(-?\d{1,4})\]$/i.exec(s)
 if(cubic){
   const b=Number(cubic[2]),c=Number(cubic[3]),a=Number(cubic[4]),z=Number(cubic[5])
   const t=Math.sqrt(-b/3)
   if(a>z||b<0&&!Number.isInteger(t))return
   const points=[...new Set([a,z,...[-t,t].filter(x=>x>a&&x<z)])].sort((x,y)=>x-y)
   const values=points.map(x=>x**3+b*x+c)
   const v=cubic[1]!.toLowerCase()==="nhỏ"?Math.min(...values):Math.max(...values)
   return [String(v),"Đa thức liên tục trên đoạn. Đạo hàm 3x² + ("+b+"). So sánh hai đầu mút và các điểm đạo hàm bằng 0 trong đoạn: "+points.map((x,i)=>"f("+x+") = "+values[i]).join(", ")+"."]
 }
 const slant=/^(?:đường )?tiệm cận xiên (?:của )?(?:đồ thị )?(?:hàm số )?y=\((-?(?:[1-9]\d{0,3})?)x(?:²|\^2)([+-]\d{1,4})x([+-]\d{1,4})\)\/\(x([+-]\d{1,4})\)$/i.exec(s)
 if(slant){
   const a=slant[1]==="-"?-1:Number(slant[1]||1),b=Number(slant[2]),c=Number(slant[3]),d=Number(slant[4])
   const k=b-a*d,r=c-k*d
   if(!r||a*d+k!==b||k*d+r!==c)return
   const eq="y="+(a===1?"":a===-1?"-":a)+"x"+(k>0?"+":"")+(k||"")
   return [eq,"Chia đa thức được "+eq+" + ("+r+")/(x"+slant[4]+"). Khi x → ±∞, phân thức dư tiến về 0."]
 }
 let m=/^(?:tìm )?tập xác định (?:của )?(?:hàm số )?y=log_(\d{1,5})\(x([+-]\d{1,5})\)$/i.exec(s)
 if(m&&Number(m[1])>1){
   const a=-Number(m[2])
   return ["("+a+";+∞)","Cơ số "+m[1]+" > 1. Đối số phải dương nên x > "+a+". Tại x = "+a+", đối số bằng 0 nên loại đầu mút."]
 }
 m=/^(?:tìm )?tập xác định (?:của )?(?:hàm số )?y=(-?[1-9]\d*)\/sin ?x$/i.exec(s)
 if(m)return ["R trừ {kπ}","Mẫu sin x phải khác 0. Loại mọi x = kπ với k nguyên, kể cả các bội âm."]
 if(/^(?:tìm )?tập xác định (?:của )?(?:hàm số )?y=-?[1-9]\d*\/cos ?x$/i.test(s))
   return ["R trừ {π/2+kπ}","Mẫu cos x phải khác 0. Loại mọi x = π/2 + kπ với k nguyên vì cos x bằng 0 tại đó."]
 m=/^(?:tìm )?nguyên hàm (?:của )?(?:hàm số )?(?:f\(x\)=)?(sin|cos) ?x([+-]\d{1,5})$/i.exec(s)
 if(m){
   const term=m[1]!.toLowerCase()==="cos"?"sin x":"-cos x"
   return [term+m[2]+"x+C","Đạo hàm của "+term+" là "+m[1]+" x. Tích phân phần hằng được ("+m[2]+")x. Thêm hằng số tùy ý C."]
 }
 m=/^(?:tìm )?tập nghiệm (?:của )?bất phương trình (\d{1,5})\^\((-?)x([+-]\d{1,5})\)(≥|≤|>|<)\1$/i.exec(s)
 if(m&&Number(m[1])>1){
   const neg=!!m[2],op=m[4]!,bound=(1-Number(m[3]))*(neg?-1:1)
   const upper=neg!==/[<≤]/.test(op),inclusive=/[≥≤]/.test(op)
   const interval=upper?"(-∞;"+bound+(inclusive?"]":")"):(inclusive?"[":"(")+bound+";+∞)"
   return [interval,"Cơ số "+m[1]+" > 1 nên so sánh số mũ: "+m[2]+"x"+m[3]+" "+op+" 1. "+(neg?"Khi nhân với −1 phải đảo chiều. ":"")+"Tại x = "+bound+" hai vế bằng nhau, nên "+(inclusive?"lấy":"loại")+" điểm này."]
 }
 m=/^(?:tìm )?nguyên hàm (?:của )?(?:hàm số )?(?:f\(x\)=)?(\d{1,6})\^x$/i.exec(s)
 if(m&&Number(m[1])>1){
   const a=m[1]!
   return [a+"^x/ln "+a+"+C","Đạo hàm của "+a+"^x là "+a+"^x·ln "+a+". Chia cho ln "+a+" ≠ 0 rồi lấy đạo hàm kiểm tra sẽ thu lại hàm ban đầu."]
 }
 m=/^(?:trong )?Oxyz[:,] chiếu vuông góc ([A-Z])\((-?\d{1,5});(-?\d{1,5});(-?\d{1,5})\) lên O([xyz]) được \1[′']\. Tọa độ vectơ \1\1[′']$/u.exec(s.replace("Chiếu","chiếu"))
 if(m){
   const coords=m.slice(2,5).map(Number),axis="xyz".indexOf(m[5]!)
   const foot=coords.map((v,i)=>axis===i?v:0)
   const delta=foot.map((v,i)=>v-coords[i]!)
   if(delta[axis]!==0)return
   return ["("+delta.join(";")+")","Giữ tọa độ theo O"+m[5]+", đặt hai tọa độ còn lại bằng 0. Hình chiếu là ("+foot.join(";")+"). Lấy điểm cuối trừ điểm đầu. Thành phần theo trục chiếu bằng 0, đúng điều kiện vuông góc."]
 }
 m=/^Biết ∫ từ (-?\d{1,4}) đến (-?\d{1,4}) f\(x\)dx=(-?\d{1,4})\. Tính ∫ từ \1 đến \2 \[(-?\d{1,4})([+-]\d{1,4})f\(x\)\]dx$/i.exec(s)
 if(m){
   const a=Number(m[1]),b=Number(m[2]),v=Number(m[3]),c=Number(m[4]),d=Number(m[5])
   if(a===b&&v!==0)return
   const sum=c*(b-a)+d*v
   if(sum!==c*b-c*a+d*v)return
   return [String(sum),"Theo tính tuyến tính, tích phân phần hằng bằng "+c+" × ("+(b-a)+") = "+c*(b-a)+". Phần còn lại bằng ("+d+") × ("+v+") = "+d*v+". Cộng hai phần được "+sum+"."]
 }
 m=/^(?:\p{L}+ )*ghép nhóm (.+), tần số (\d{1,4}(?:,\d{1,4})+)\. (Khoảng tứ phân vị|Độ lệch chuẩn) làm tròn 0,01$/iu.exec(s)
 if(!m)return
 const intervals=m[1]!
 const matches=[...intervals.matchAll(/\[(-?\d{1,4}(?:[.,]\d{1,3})?);(-?\d{1,4}(?:[.,]\d{1,3})?)\)/g)]
 if(matches.map(x=>x[0]).join(",")!==intervals)return
 const bins=matches.map(r=>({a:Number(r[1]!.replace(",",".")),b:Number(r[2]!.replace(",","."))}))
 const counts=m[2]!.split(",").map(Number)
 if(bins.length!==counts.length||counts.some(x=>x<=0)||bins.some(({a,b},i)=>a>=b||(i>0&&a!==bins[i-1]!.b)))return
 const n=counts.reduce((a,b)=>a+b)
 const fmt=(x:number)=>x.toFixed(2).replace(".",",")
 if(m[3]!.toLowerCase().startsWith("khoảng")){
   function quartile(pos:number){
     let before=0
     for(const [i,{a,b}] of bins.entries()){
       const f=counts[i]!
       if(before+f>=pos)return a+(pos-before)*(b-a)/f
       before+=f
     }
     return NaN
   }
   const lo=quartile(n/4),hi=quartile(3*n/4)
   if(!(hi>=lo))return
   return [fmt(hi-lo),"N = "+n+". Nội suy trong lớp chứa vị trí p bằng cận dưới + (p − tần số tích lũy trước lớp) × độ rộng / tần số lớp. Với p = "+n/4+" và "+3*n/4+", Q₁ ≈ "+fmt(lo)+", Q₃ ≈ "+fmt(hi)+". Lấy Q₃ − Q₁ trước khi làm tròn."]
 }
 const mid=bins.map(({a,b})=>(a+b)/2)
 const mean=(fn:(x:number)=>number)=>mid.reduce((v,x,i)=>v+counts[i]!*fn(x),0)/n
 const mu=mean(x=>x),variance=mean(x=>(x-mu)**2)
 if(Math.abs(variance-(mean(x=>x*x)-mu*mu))>1e-6)return
 return [fmt(Math.sqrt(variance)),"Dùng trung điểm "+mid.join(", ")+" với tần số tương ứng. Trung bình ≈ "+fmt(mu)+". Tổng bình phương độ lệch có trọng số chia cho "+n+" cho phương sai ≈ "+fmt(variance)+". Kiểm tra bằng trung bình bình phương trừ bình phương trung bình, rồi lấy căn."]
}
export function examTools(question:string){
 if(question.length>600)return
 const [head,...choices]=question.trim().replaceAll("−","-").split(/\s+[A-D]\.\s+/)
 if(!head||choices.length!==0&&choices.length!==4)return
 const stem=head.replace(/\?\s*k nguyên\.?$/i,"").replace(/[.?]$/,"")
 const out=derive(stem)
 if(!out)return
 const [value,why]=out
 const clean=(a:string)=>a.replace(/\s/g,"").replace(/\.$/,"")
 const hits=choices.flatMap((x,i)=>clean(x)===clean(value)?[i]:[])
 const labels=question.match(/\s+[A-D]\.\s+/g)?.map(x=>x.trim()[0]).join("")
 const letter=hits.length===1&&labels==="ABCD"?" ("+"ABCD"[hits[0]!]+")":""
 return why+"\nĐáp số: "+value+letter
}
