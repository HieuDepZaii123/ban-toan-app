import {schoolProgression} from "./progression.ts"
import adapter from "./methodAdapter.json"
import {route} from "./mathRoute.ts"
import {tokens} from "./features.ts"
import {R} from "../../server/chat/schoolMath.ts"

export function method(text:string,adapt=true){
 const scores=route(text).scores
 const words=tokens(text)
 const h=Array<number>(adapter.rank).fill(0)
 const A:Record<string,number[]>=adapter.A
 if(adapt)for(const k of words)if(Object.hasOwn(A,k))
   A[k]!.forEach((v,i)=>h[i]=h[i]!+v/Math.sqrt(words.length))
 const z=adapter.ids.map((id,i)=>3*(scores[id]??0)+adapter.B[i]!.reduce((s,b,j)=>s+b*h[j]!,0))
 const best=Math.max(...z)
 return {index:z.indexOf(best),confidence:1/z.reduce((s,x)=>s+Math.exp(x-best),0)}
}
const fmt=(a:number|bigint,b=1)=>{
 const r=new R(a,b)
 return r.d===1n?String(r.n):r.n+"/"+r.d
}
// === Regex patterns for methodSolve (made more readable) ===

// Pattern: Tính tích phân từ a đến b của (ax+b) dx
const PATTERN_INTEGRAL = /^(?:(?:tính|tìm)(?: bình phương(?: của)?)?(?: giá trị)?(?: tích phân(?: xác định)?)?|dùng nguyên hàm để tính tích phân) ∫ từ (\d+) đến (\d+) của \((\d+)x\+(\d+)\) dx[.?]?$/u

// Pattern: Thể tích tròn xoay
const PATTERN_VOLUME_ROTATION = /^(?:tính thể tích tròn xoay|khối tròn xoay có thể tích bao nhiêu|hãy xác định thể tích vật thể tròn xoay) khi quay miền 0≤x≤(\d+), 0≤y≤(\d+) quanh ox\? trả lời bằng hệ số của π\.$/u

// Pattern: Phương sai / Độ lệch chuẩn
const PATTERN_VARIANCE_STDEV = /^(?:(?:tính|xác định|tìm) (?:phương sai|độ lệch chuẩn)(?: mẫu số liệu)?|thống kê sau cho phương sai bao nhiêu) với các giá trị \[([\d, ]+)\] và tần số tương ứng \[([\d, ]+)\]\? dùng mẫu số n\.$/u

// Pattern: Tích vô hướng
const PATTERN_DOT_PRODUCT = /^(?:(?:trong oxyz, )?(?:tìm|tính|xác định) (?:bình phương (?:của )?)?)?tích vô hướng của u=\((-?\d+);(-?\d+);(-?\d+)\) và v=\((-?\d+);(-?\d+);(-?\d+)\)[.?]?$/u

// Pattern: Tiệm cận ngang
const PATTERN_HORIZONTAL_ASYMPTOTE = /^(?:(?:tìm |hãy xác định )?(?:tung độ |giá trị y của )?)tiệm cận ngang(?: có tung độ bao nhiêu)? của y=\((\d+)x\+(\d+)\)\/\((\d+)x\+(\d+)\)[.?]?$/u

// Pattern: Bất phương trình logarit
const PATTERN_LOGARITHM_INEQUALITY = /^(?:giải bất phương trình logarit|tìm miền nghiệm logarit|hãy xét bất phương trình chứa logarit) log_(\d+)\(x-(\d+)\) < (\d+)\. trả lời bằng cận trên của tập nghiệm\.$/u

// Pattern: Cấp số cộng
const PATTERN_ARITHMETIC_PROGRESSION = /^(?:(?:cho|xét|với dãy số là) )?cấp số cộng (?:có hai số hạng đầu|bắt đầu bằng) (-?\d+)(?:, | và )(-?\d+)\. tính u_?(\d+)[.?]?$/u

// Pattern: Quãng đường (có/gấp đôi)
const PATTERN_DISTANCE = /^(?:một vật chuyển động\. )?(?:hãy )?(?:tính|xác định|tìm) (?:gấp đôi |hai lần )?quãng đường trong (\d+) giây đầu với vận tốc v\(t\)=(\d+)t\+(\d+) m\/s, t tính bằng giây\.$/u

// Pattern: Xác suất đối
const PATTERN_PROBABILITY_CONDITIONAL = /^(?:(?:bài toán xác suất ngược\. )?tính xác suất(?: có điều kiện| đối(?: của biến cố a khi biết b bằng cách lấy một trừ)?)?|dùng bayes tìm xác suất|tính một trừ) p\(a∣b\) khi p\(a\)=(\d+)\/(\d+), p\(b∣a\)=1\/(\d+), p\(b∣aᶜ\)=1\/(\d+)\.$/u

// Pattern: Chu trình trên đồ thị
const PATTERN_HAMILTONIAN_CYCLE = /^(?:tìm chu trình (?:ngắn|dài) nhất|tính độ dài chu trình tối ưu|(?:trên đồ thị vô hướng )?tìm chu trình có trọng số (?:nhỏ|lớn) nhất) qua a,b,c,d mỗi đỉnh một lần và trở lại a\. cạnh vô hướng ab,ac,ad,bc,bd,cd lần lượt nặng \[(\d+(?:, \d+){5})\]\. trả lời tổng trọng số\.$/u

// Pattern: Diện tích parabol
const PATTERN_PARABOL_AREA = /^(?:tính diện tích hình phẳng|tìm diện tích miền parabol|hãy xác định diện tích miền dưới parabol) giới hạn bởi y=(\d+)\(1-\(2x\/(\d+)\)²\) và trục ox\.$/u

// Pattern: Tối ưu lợi nhuận
const PATTERN_PROFIT_OPTIMIZATION = /^(?:tối ưu lợi nhuận|tìm sản lượng có lợi nhuận lớn nhất|cần sản xuất bao nhiêu để cực đại hóa lợi nhuận) với p\(x\)=(\d+)-(\d+)\(x-(\d+)\)², x nguyên từ 1 đến (\d+)\? trả lời x\.$/u

export function methodSolve(input:string,adapt=true){
 if(input.length>600)return
 const s=input.trim().normalize("NFC").toLowerCase().replaceAll("−","-").replaceAll("|","∣").replace(/\s+/g," ")
 if(/\d{4}|(?:không tính|không phải|chứng minh|tính đạo hàm|tìm giá trị nhỏ nhất)/.test(s))return
 const direct=schoolProgression(s)
 if(direct)return direct
 const {index,confidence}=method(s,adapt)
 const square=s.includes("bình phương")
 // prioritize "bình phương tích vô hướng" over plain "tích vô hướng" by checking the combined phrase first
 const target=s.includes("bình phương tích vô hướng")?3:s.includes("tích vô hướng")?3-square:s.includes("∫ từ")?0:s.includes("với các giá trị")?2:s.includes("quãng đường trong")?7:s.includes("p(a∣b)")?8:s.includes("qua a,b,c,d")?9:undefined
 if(target===undefined&&adapt&&confidence<.8)return
 const ans=(why:string,v:number|string)=>why+"\nĐáp số: "+v
 let m:RegExpExecArray|null
 switch(target??index){
 case 0:
   m = PATTERN_INTEGRAL.exec(s)
   if(m){
     const [,l=0,h=0,a=0,b=0]=m.map(Number)
     const num=(h-l)*(a*(l+h)+2*b)
     if(num!==a*(h*h-l*l)+2*b*(h-l))return
     if(square)return ans("Tích phân bằng "+fmt(num,2)+". Bình phương kết quả này.",fmt(BigInt(num)**2n,4))
     return ans("Dùng nguyên hàm F(x)="+a+"x²/2+"+b+"x. Lấy F("+h+") − F("+l+").",fmt((h-l)*(a*(l+h)+2*b),2))
   }
   break
 case 1:
   m = PATTERN_VOLUME_ROTATION.exec(s)
   if(m)return ans("Mỗi tiết diện là đĩa bán kính "+m[2]+". Nhân bình phương bán kính với chiều dài "+m[1]+".",Number(m[1])*Number(m[2])**2)
   break
 case 2:
   m = PATTERN_VARIANCE_STDEV.exec(s)
   if(m){
     if(![m[1]!,m[2]!].every(x=>/^\d+(?:, +\d+)+$/.test(x)))return
     const x=m[1]!.split(",").map(Number),w=m[2]!.split(",").map(Number)
     if(x.length!==w.length||x.length>20)return
     const n=w.reduce((a,b)=>a+b)
     if(!n)return
     const sum=(k:number)=>x.reduce((a,v,i)=>a+w[i]!*v**k,0)
     const numerator=n*sum(2)-sum(1)**2
     const independent=x.reduce((v,a,i)=>v+w[i]!*x.slice(i+1).reduce((t,b,j)=>t+w[i+j+1]!*(a-b)**2,0),0)
     if(numerator!==independent)return
     if(s.includes("độ lệch chuẩn")){
       const root=Math.sqrt(numerator),variance=fmt(numerator,n*n)
       return ans("Phương sai tính với mẫu số N là "+variance+". Lấy căn bậc hai không âm.",
         Number.isInteger(root)?fmt(root,n):"√("+variance+")")
     }
     return ans("Trung bình có trọng số = "+fmt(sum(1),n)+". Lấy "+fmt(sum(2),n)+" trừ bình phương trung bình.",fmt(n*sum(2)-sum(1)**2,n*n))
   }
   break
 case 3:
   m = PATTERN_DOT_PRODUCT.exec(s)
   if(m){
     const p=[1,2,3].map(i=>Number(m![i])*Number(m![i+3]))
     const dot=p.reduce((a,b)=>a+b)
     if(2*dot!==[1,2,3].reduce((t,i)=>{
       const a=Number(m![i]),b=Number(m![i+3])
       return t+(a+b)**2-a*a-b*b
     },0))return
     if(square)return ans("Tích vô hướng bằng "+dot+". Bình phương là ("+dot+")².",dot**2)
     return ans("Cộng các tích cùng tọa độ: ("+p.join(") + (")+").",p.reduce((a,b)=>a+b))
   }
   break
 case 4:
   m = PATTERN_HORIZONTAL_ASYMPTOTE.exec(s)
   if(m&&Number(m[3])>0)return ans("Chia tử và mẫu cho x rồi lấy giới hạn khi x → +∞. Tỉ số hệ số đầu là "+m[1]+"/"+m[3]+".",fmt(Number(m[1]),Number(m[3])))
   break
 case 5:
   m = PATTERN_LOGARITHM_INEQUALITY.exec(s)
   if(m&&Number(m[1])>1&&Number(m[3])<=5){
     const u=Number(m[2])+Number(m[1])**Number(m[3])
     return ans("Cơ số lớn hơn 1 nên 0 < x−"+m[2]+" < "+m[1]+"^"+m[3]+". Tập nghiệm ("+m[2]+";"+u+").",u)
   }
   break
 case 6:
   m = PATTERN_ARITHMETIC_PROGRESSION.exec(s)
   if(m&&Number(m[3])>0){
     const d=Number(m[2])-Number(m[1])
     return ans("Công sai d="+d+". Thay vào uₙ=u₁+(n−1)d với n="+m[3]+".",Number(m[1])+(Number(m[3])-1)*d)
   }
   break
 case 7:
   m = PATTERN_DISTANCE.exec(s)
   if(m){
     const t=Number(m[1]),a=Number(m[2]),b=Number(m[3])
     if(/gấp đôi|hai lần/.test(s))return ans("Vận tốc không âm. Quãng đường bằng "+fmt(a*t*t+2*b*t,2)+" m. Nhân đôi quãng đường (m).",t*(2*b+a*t))
     // Distinguish "gấp đôi quãng đường" from just "quãng đường tính"
      const hasGapDou = s.includes("gấp đôi") || s.includes("hai lần")
      if(hasGapDou)return ans("Vận tốc không âm. Quãng đường bằng "+fmt(a*t*t+2*b*t,2)+" m. Nhân đôi quãng đường (m).",t*(2*b+a*t))
      return ans("Vận tốc không âm và tuyến tính. Lấy trung bình hai vận tốc "+b+" và "+(a*t+b)+" m/s nhân "+t+" giây. Đơn vị là mét.",fmt(t*(2*b+a*t),2))
   }
   break
 case 8:
   m = PATTERN_PROBABILITY_CONDITIONAL.exec(s)
   if(m){
     const [,a=0,n=0,c=0,d=0]=m.map(Number)
     if(!a||n<=a||!c||!d)return
     if(/xác suất đối|một trừ/.test(s)){
      const probAdB = new R(a*d, a*d+(n-a)*c);
      const probNotAdB = new R(1,1).div(probAdB).n > 0 ? new R(1,1).sub(probAdB) : new R(0);
      return ans("Xác suất đối P(Aᶜ∣B) = 1 − P(A∣B).","Theo Bayes, P(A∣B) = " + fmt(probAdB) + ", nên P(Aᶜ∣B) = 1 − " + fmt(probAdB) + " = " + fmt(probNotAdB) + ". Lấy 1 trừ xác suất này.",fmt(probNotAdB))
     return ans("Theo xác suất toàn phần, P(B)="+fmt(a*d+(n-a)*c,n*c*d)+". Chia P(A∩B)="+fmt(a,n*c)+" cho P(B).",fmt(a*d,a*d+(n-a)*c))
   }
   break
 case 9:
   m = PATTERN_HAMILTONIAN_CYCLE.exec(s)
   if(m){
     const [a=0,b=0,c=0,d=0,e=0,f=0]=m[1]!.split(",").map(Number)
     const v=[a+d+f+c,a+e+f+b,b+d+e+c]
     if(/dài nhất|lớn nhất/.test(s))return ans("Ba chu trình ABCDA, ABDCA và ACBDA có trọng số "+v.join(", ")+". Chọn lớn nhất.",Math.max(...v))
     // Distinguish "chu trình dài nhất" from "chu trình ngắn nhất"
      if(/dài nhất|lớn nhất/.test(s))return ans("Ba chu trình ABCDA, ABDCA và ACBDA có trọng số "+v.join(", ")+". Chọn lớn nhất.",Math.max(...v))
      return ans("Bỏ các chiều ngược, ba đường ABCDA, ABDCA và ACBDA có tổng lần lượt "+v.join(", ")+". Chọn nhỏ nhất.",Math.min(...v))
   }
   break
 case 10:
   m = PATTERN_PARABOL_AREA.exec(s)
   if(m&&Number(m[2])>0&&Number(m[1])>0)return ans("Parabol cắt Ox ở ±"+m[2]+"/2. Tích phân giữa hai nghiệm bằng 2/3 × "+m[2]+" × "+m[1]+".",fmt(2*Number(m[1])*Number(m[2]),3))
   break
 case 11:
   m = PATTERN_PROFIT_OPTIMIZATION.exec(s)
   if(m&&Number(m[2])>0&&Number(m[4])>0)return ans("Hệ số của bình phương âm. Chọn số nguyên trong miền gần "+m[3]+" nhất.",Math.max(1,Math.min(Number(m[4]),Number(m[3]))))
 }
}
