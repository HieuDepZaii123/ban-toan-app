import weights from "./semanticWeights.json" with {type:"json"};
import {expert} from "./experts.ts";
import {frac,fPlain} from "./symbolicCore.ts";

export function normalizeProblem(raw:string){
 return raw.normalize("NFC").toLowerCase().replace(/[−–]/g,"-").replace(/[×·⋅]/g,"*")
 .replace(/\\(?:cdot|times)\b/g,"*").replace(/\\mathbb\{R\}/gi,"ℝ").replace(/\\phi\b/g,"φ")
 .replaceAll("³","^3").replaceAll("²","^2").replace(/\^\{([23])\}/g,"^$1")
 .replace(/[$]/g,"").replace(/\s+/g," ").trim().replace(/[.?]$/,"");
}
export function rankExperts(s:string){
 const scores=Array<number>(8).fill(0);
 for(const w of new Set(s.match(/\p{L}+|\^\d/gu)??[])){
 const row=(weights as Record<string,number[]>)[w];
 if(Array.isArray(row))row.forEach((n,j)=>{scores[j]!+=n});
 }
 return scores.map((score,i)=>({i,score})).filter(x=>x.score>0.08).sort((a,b)=>b.score-a.score);
}
const goals=["x³+y³","AM²","φ(n)","nonadjacent pairs","P(same color)","population variance","min f(x)","tr(A²)"];
const hints=["Expand the cube of the sum.","Use the median identity with M the midpoint of BC.","Check that p and q are distinct primes.","Subtract neighboring pairs from all unordered pairs.","Count same-color pairs among all equally likely pairs.","Subtract the squared mean from the mean of squares. Divide by 3.","Complete the square for a positive leading coefficient.","Compute the diagonal entries of the matrix product."];
const formulas=["S³ − 3SP (S = sum, P = product)","(2AB² + 2AC² − BC²)/4","pq − p − q + 1","n(n−1)/2 − (n−1)","[r(r−1)+b(b−1)]/[(r+b)(r+b−1)]","(a²+b²+c²)/3 − (a+b+c)²/9","c − b²/(4a)","a² + 2bc + d² for [a,b;c,d]"];
function extract(i:number,s:string):number[]|null{
 const t=s.replace(/\s/g,"");
 if(/\d\s+\d|[<>≈]|\d\.\d|\d+\/\d+|\d+%|\d\^|\^\d\d/.test(s))return null;
 const nums=s.replace(/\^[23]/g,"").match(/-?\d+/g)?.map(Number)??[];
 const m=(r:RegExp)=>t.match(r);
 if(i===0&&nums.length===2){
 const u=m(/(?:tổng(?:là|bằng)?|sum(?:is|of)?|([a-z])\+([a-z]))=?(-?\d+)/);
 const v=m(/(?:tích(?:là|bằng)?|product(?:is|of)?|([a-z])\*?([a-z])=)=?(-?\d+)/);
 const goal=m(/([a-z])\^3\+([a-z])\^3/);
 if(!u||!v||(!goal&&!/tổng(?:các|hai)?lậpphương|sumof(?:their|the)?cubes/.test(t)))return null;
 const pairs=[u,v,goal].filter(x=>x?.[1]).map(x=>[x![1],x![2]].sort().join(""));
 if(new Set(pairs).size>1||pairs.some(p=>p[0]===p[1]))return null;
 return [+u[3]!,+v[3]!];
 }
 if(i===1&&nums.length===3&&/tamgiácabc|triangleabc/.test(t)){
 if(!(/am\^2/.test(t)&&/m(?:là|is)?(?:the)?(?:trungđiểm(?:của)?|midpointof)bc/.test(t))&&!/bìnhphươngtrungtuyếntừa|squaredmedianfroma|squareofthemedianfroma/.test(t))return null;
 const a=m(/(?:bc|cb)=(\d+)/),b=m(/(?:ac|ca)=(\d+)/),c=m(/(?:ab|ba)=(\d+)/);
 if(a&&b&&c)return [+a[1]!,+b[1]!,+c[1]!];
 }
 if(i===2){
 const r=m(/^(?:tính|tìm|find|compute|evaluate)?(?:the)?(?:φ|phi|totient(?:of)?)\(?(\d+)(?:\*(\d+))?\)?$/);
 if(r?.[2])return [+r[1]!,+r[2]];
 const span=m(/(?:từ1(?:tới|đến)|from1to)(\d+)(?:là|are)?(?:nguyêntốcùngnhauvới|coprimeto)(\d+)$/);
 if(span&&span[1]!==span[2])return null;
 const n=Number(r?.[1]??span?.[1]);
 if(!Number.isSafeInteger(n)||n<6||n>99980001)return null;
 for(let p=2;p*p<=n;p++)if(n%p===0)return [p,n/p];
 }
 if(i===3&&/khôngkềnhau|khôngcạnhnhau|ítnhấtmộtghếởgiữa|non-?adjacent|notadjacent|nonconsecutive/.test(t)&&/hàng|row/.test(t)&&/(?:hai|(?<!\d)2)(?:ghế|người|vịtrí)|(?:two|(?<!\d)2)(?:non-?adjacent|nonconsecutive)?(?:seats|chairs|positions)/.test(t)){
 const n=m(/(\d+)(?:ghế|người|vịtrí|seats|chairs|positions)/);
 if(n&&nums.length===1)return [+n[1]!];
 if(nums.length===2&&nums.includes(2))return [nums[0]===2?nums[1]!:nums[0]!];
 }
 if(i===4&&/cùngmàu|samecolou?r/.test(t)&&/xácsuất|probability/.test(t)&&/khônghoànlại|khôngtrảlại|mộtcặp|withoutreplacement|simultaneously/.test(t)&&/mộtcặp|haiviên|2bi|two(?:balls|marbles)|drawtwo|draw2/.test(t)){
 const a=m(/(\d+)(?:viênbi|bi|viên)?(?:đỏ|red)/),b=m(/(\d+)(?:viênbi|bi|viên)?(?:xanh|blue)/);
 if(a&&b&&(nums.length===2||(nums.length===3&&nums.includes(2))))return [+a[1]!,+b[1]!];
 }
 if(i===5&&!/\d[+*/]\d/.test(t)&&/phươngsai|variance/.test(t)&&nums.length===3&&/(?:^|[^\d-])-?\d+[,;]-?\d+[,;]-?\d+/.test(t))return nums;
 if(i===6&&/nhỏnhất|minimum|leastvalue|^min/.test(t)&&/trênℝ|x∈ℝ|xlàsốthực|realx|xisreal|overthereals/.test(t)){
 if(/-\d*\*?x\^2|[<>]|x∈(?!ℝ)|xnguyên|xnguyêndương|xisaninteger|positive|nonnegative|xdương/.test(t))return null;
 const r=m(/(\d*)\*?x\^2([+-]\d+)\*?x([+-]\d+)/);
 if(r&&nums.length===(r[1]?3:2))return [Number(r[1]||1),+r[2]!,+r[3]!];
 }
 if(i===7&&/tr\(a\^2\)|traceof(?:the)?a\^2|trace\(a\^2\)|vết(?:của)?a\^2/.test(t)&&nums.length===4){
 const r=m(/a=\[(-?\d+),(-?\d+);(-?\d+),(-?\d+)\]/);
 if(r)return r.slice(1).map(Number);
 }
 return null;
}
const sign=(n:number)=>n>=0?"+"+n:String(n);
// Keep the original wording for ranking. Only translate equivalent goals for extraction.
function equivalentGoal(s:string){
 return s
 .replace(/^(?:tìm|tính) hàm euler của (\d+)$/,"φ($1)")
 .replace(/^(?:compute |what is )?euler's totient of (\d+)$/,"φ($1)")
 .replace(/^(?:count (?:the )?units (?:in the residue ring )?|how many units are there |(?:đếm|có bao nhiêu) (?:các )?(?:lớp thặng dư|phần tử) khả nghịch )modulo (\d+)$/,"φ($1)")
 .replace(/add their cubes/,"sum of their cubes")
 .replace(/cộng các lập phương/,"tổng các lập phương")
 .replace(/độ dài trung tuyến từ a bình phương/,"bình phương trung tuyến từ a")
 .replace(/m bisects bc/,"m is the midpoint of bc")
 .replace(/dãy (\d+) ghế thẳng/,"hàng $1 ghế")
 .replace(/không liền nhau/,"không kề nhau")
 .replace(/unordered pairs of nonneighboring chairs in a line/,"two nonadjacent chairs in a row")
 .replace(/bốc đôi từ|chọn ngẫu nhiên một cặp từ/,"chọn một cặp từ")
 .replace(/khả năng trùng màu/,"xác suất cùng màu")
 .replace(/chance/g,"probability")
 .replace(/matching colors|a monochromatic pair/,"same color")
 .replace(/drawing a pair from|a pair drawn together/,"draw two without replacement")
 .replace(/trung bình bình phương độ lệch so với trung bình/,"phương sai")
 .replace(/mean squared deviation (?:from|about) the mean/,"population variance")
 .replace(/\bvar\b(?=.*(?:population|tổng thể))/,"variance")
 .replace(/\bgtnn\b|cận dưới đúng/,"giá trị nhỏ nhất")
 .replace(/\b(?:minimize|infimum|sharp lower bound)\b/,"minimum")
 .replace(/tổng đường chéo chính của a\^2/,"vết của a^2")
 .replace(/diagonal sum of a squared/,"trace of a^2")
 .replace(/(?:trace|tr)\(a\s*(?:\*|times)\s*a\)/,"tr(a^2)");
}
 export function semantic(raw:string,english=false){
 if(raw.length>350)return null;
 const original=normalizeProblem(raw);
 if(/(?:minimum|least value|nhỏ nhất|gtnn|minimize)/.test(original) && /\[|\]|restricted|interval|trên đoạn|trên khoảng/.test(original))return null;
 const s=equivalentGoal(original);
 if(/\b(?:three|four|five|ba|bốn|năm)\s+(?:non-?adjacent\s+)?(?:seats|chairs|positions|balls|marbles|ghế|viên|bi|người)/.test(s))return null;
 if(/\d\s+\d|\d\.\d|not the|sample variance|standard deviation|độ lệch|sample corrected|not adjacent to|không phải|and find|và tính|also find|and compute|on the interval|trên đoạn|x thuộc|x in |x∈\[|≠|≡|!=|<=|>=|\^3\+[^ ]*\^2|\d\/\d|unbiased|hiệu chỉnh|n\s*-\s*1|có hoàn lại|with replacement|circle|vòng tròn|at most|at least|integer x|số nguyên x|x\s*[<>≤≥]|maximum|lớn nhất|prove|chứng minh|khác màu|different colou?r|không cùng|not the same|có trọng số|weighted|modulo|complex|số phức/.test(s))return null;
 for(const {i,score} of rankExperts(original)){
 const facts=extract(i,s);
 if(!facts||facts.some(x=>!Number.isSafeInteger(x)||Math.abs(x)>9999))continue;
 const [a=0,b=0,c=0,d=0]=facts;
 const canonical=["x³+y³ biết x+y="+a+",xy="+b,"bình phương trung tuyến từ A trong tam giác ABC có BC="+a+",CA="+b+",AB="+c,"φ("+a+"*"+b+")","cách chọn 2 người không kề nhau trong hàng "+a+" người","xác suất rút 2 bi cùng màu không hoàn lại từ "+a+" bi đỏ và "+b+" bi xanh","phương sai ["+facts.join(",")+"]","min "+a+"x²"+sign(b)+"x"+sign(c)+" trên ℝ","tr A² với A=["+a+","+b+";"+c+","+d+"]"][i]!;
 const r=expert(canonical);
 if(!r||r.i!==i)continue;
 const info={facts,goal:goals[i],canonical,score};
 const hint=hints[i]!;
 return {...r,...info,...(english?{hint,full:hint+"\n"+goals[i]+" = "+formulas[i]+" = "+r.value+"."+(i===6?" Equality at x = "+fPlain(frac(-b,2*a))+".":"")}:{})};
 }
 return null;
}








