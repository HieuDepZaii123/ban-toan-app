// Positive scalar quantities in consistent units. Each equation can be solved for any one unknown.
type Values=Record<string,number>
type Rule={keys:string[], formula:string, infer:(v:Values,key:string)=>number}
function product(formula:string,c:number,p:Values):Rule{
 const keys=Object.keys(p)
 return {keys,formula,infer:(v,k)=>Math.pow(keys.filter(j=>j!==k).reduce((a,j)=>a*v[j]**(-p[j]),c),1/p[k])}
}
function sum(formula:string,p:Values,n=1):Rule{
 const keys=Object.keys(p)
 return {keys,formula,infer:(v,k)=>Math.pow(keys.filter(j=>j!==k).reduce((a,j)=>a-p[j]*v[j]**n,0)/p[k],1/n)}
}
const names:Record<string,string>={r:'bán kính',d:'đường kính',C:'chu vi',B:'diện tích đáy',h:'chiều cao',V:'thể tích',X:'diện tích xung quanh',S:'diện tích',l:'đường sinh',a:'chiều dài',b:'chiều rộng',D:'đường chéo',m:'khối lượng',rho:'khối lượng riêng'}
const pi=Math.PI
function rules(shape:string){
 const rows:Rule[]=[]
 const mul=(f:string,c:number,p:Values)=>rows.push(product(f,c,p))
 if(['trụ','nón','cầu','tròn'].includes(shape))mul('d = 2r',2,{d:1,r:-1})
 if(['trụ','nón','tròn'].includes(shape)){
  mul('C = 2πr',2*pi,{C:1,r:-1})
  if(shape==='tròn')mul('S = πr²',pi,{S:1,r:-2})
  else mul('B = πr²',pi,{B:1,r:-2})
 }
 if(['trụ','lăng trụ','nón','chóp'].includes(shape)){
  const f=shape==='nón'||shape==='chóp'
  mul(f?'V = Bh/3':'V = Bh',f?1/3:1,{V:1,B:-1,h:-1})
 }
 if(shape==='trụ'){
  mul('X = Ch',1,{X:1,C:-1,h:-1})
  rows.push(sum('S = X + 2B',{S:1,X:-1,B:-2}))
 }
 if(shape==='nón'){
  rows.push(sum('l² = h² + r²',{l:1,h:-1,r:-1},2),sum('S = X + B',{S:1,X:-1,B:-1}))
  mul('X = πrl',pi,{X:1,r:-1,l:-1})
 }
 if(shape==='cầu'){
  mul('S = 4πr²',4*pi,{S:1,r:-2})
  mul('V = 4πr³/3',4*pi/3,{V:1,r:-3})
 }
 if(shape==='chữ nhật'){
  rows.push(sum('C = 2(a + b)',{C:1,a:-2,b:-2}),sum('D² = a² + b²',{D:1,a:-1,b:-1},2))
  mul('S = ab',1,{S:1,a:-1,b:-1})
 }
 if(shape==='vuông'){
  mul('S = a²',1,{S:1,a:-2})
  mul('C = 4a',4,{C:1,a:-1})
  mul('D = a√2',Math.SQRT2,{D:1,a:-1})
 }
 if(['cầu','nón','trụ','lăng trụ','chóp'].includes(shape))mul('m = ρV',1,{m:1,rho:-1,V:-1})
 return rows
}
const close=(x:number,y:number)=>Math.abs(x-y)<=1e-9*Math.max(Math.abs(x),Math.abs(y))
function fmt(x:number){
 for(const c of [1,pi])for(let d=1;d<=120;d++){
  const n=Math.round(x*d/c)
  if(Math.abs(n)<1e8&&Math.abs(n*c/d-x)<=16*Number.EPSILON*Math.abs(x))return (c===pi?(n===1?'':n)+'π':String(n))+(d===1?'':'/'+d)
 }
 return 'xấp xỉ '+Number(x.toPrecision(14))
}
function answer(full:string,hint='Hãy kiểm tra lại dữ kiện và đại lượng cần tìm.'){return {full,hint}}
const unsure=()=>answer('Chưa xác định đủ dữ kiện hoặc yêu cầu để kết luận.')
const conflict=()=>answer('Dữ kiện mâu thuẫn với nhau hoặc với điều kiện kích thước dương.')
// Breadth first search over sets of known variables. Validate redundant constraints even after reaching goal.
function plan(rows:Rule[],given:Values,goal:string,factor:number){
 const queue=[{v:given,path:[] as string[]}],seen=new Set<string>()
 let best:string[]|undefined,result=0
 for(const {v,path} of queue){
  if(goal in v&&!best){best=path;result=v[goal]}
  for(const row of rows){
   const missing=row.keys.filter(k=>!(k in v))
   if(missing.length>1)continue
   const k=missing[0]??row.keys[0],x=row.infer(v,k)
   if(!Number.isFinite(x)||x<=0||(!missing.length&&!close(v[k],x)))return conflict()
   if(!missing.length)continue
   const sig=[...Object.keys(v),k].sort().join(',')
   if(seen.has(sig))continue
   seen.add(sig)
   queue.push({v:{...v,[k]:x},path:[...path,row.formula+' ⇒ '+k+' = '+fmt(x)]})
  }
 }
 if(!best)return unsure()
 const steps=[...best]
 if(factor!==1)steps.push('Nhân '+goal+' với '+fmt(factor)+'.')
 return answer([...steps,'Kết quả = '+fmt(result*factor)].join('\n'),'Tìm '+goal+'. '+(best.length?'Bắt đầu từ '+best[0].split(' ⇒')[0]:'Đối chiếu với dữ kiện đã cho.'))
}
export function cleanQuestion(q:string){
 return q.normalize('NFC').trim().replace(/^(?:(?:bạn |thầy |cô )?(?:hãy )?(?:giải (?:giúp|hộ) (?:mình|em|tôi)(?: bài này)?|giúp (?:mình|em|tôi) giải bài này)\s*[:,.]?\s+|(?:xin |bạn )?hãy\s+)+/iu,'').replace(/\s+(?:hãy )?giải thích từng bước[.!]?$/iu,'').replace(/tổng hai vectơ/iu,'tổng vectơ')
}
function scale(t:string):[number,string]{
 const m=t.match(/^(một nửa|nửa|một phần ba|một phần tư|gấp đôi|hai lần|ba lần|gấp ba|\d{1,4}(?:\/[1-9]\d{0,3})? lần) (?:của )?(.+)$/)
 if(!m)return [1,t]
 const [a,b=1]=m[1].split(' ')[0].split('/').map(Number)
 const factors:Values={'một nửa':.5,'nửa':.5,'một phần ba':1/3,'một phần tư':.25,'gấp đôi':2,'hai lần':2,'ba lần':3,'gấp ba':3}
 return [factors[m[1]]??a/b,m[2]]
}
function geometry(s:string){
 const m=s.match(/^(?:cho |có )?(?:một )?(?:(?:hình|khối|mặt) )?(lăng trụ|trụ|nón|chóp|cầu|tròn|chữ nhật|vuông) (?:có )?(.+?)[.,;] *(?:(?:hãy )?(?:tính|tìm|xác định) )?([^.,;]+)$/)
 if(!m)return
 const [,shape,facts,target]=m,rows=rules(shape),v:Values={}
 const labels:Record<string,string>={}
 for(const key of rows.flatMap(r=>r.keys))labels[names[key]]=key
 if(['trụ','nón'].includes(shape)){
  delete labels['diện tích']
  Object.assign(labels,{'diện tích toàn phần':'S','bán kính đáy':'r','chu vi đáy':'C','đường kính đáy':'d'})
 }
 if('chiều cao' in labels)labels['cao']='h'
 if(shape==='vuông'){delete labels['chiều dài'];labels['cạnh']='a'}
 if(shape==='chữ nhật')Object.assign(labels,{dài:'a',rộng:'b'})
 const [factor,t]=scale(target.replace(/ (?:là |bằng )?bao nhiêu$/,''))
 if(!Object.hasOwn(labels,t))return
 for(const part of facts.split(/ *(?:[,;]| và ) */)){
  const rel=part.match(/^(.+?) (?:gấp (\d{1,3}) lần|gấp (đôi|ba)|bằng (một nửa)) (.+)$/)
  if(rel){
   const a=labels[rel[1]],b=labels[rel[5]]
   if(!a||!b||a===b||!["r","d","a","b","h","l","D","C"].includes(a)||!["r","d","a","b","h","l","D","C"].includes(b))return unsure()
   const ratio=rel[2]?Number(rel[2]):rel[3]==="đôi"?2:rel[3]?3:.5
   rows.push(product(a+" = "+ratio+" × "+b,ratio,{[a]:1,[b]:-1}))
   continue
  }
  const p=part.match(/^(.+?) *(?:là |bằng |= *)?(\d{1,6}(?:\.\d{1,4})?)(π)?(?:\/([1-9]\d{0,3}))?$/)
  if(!p||!Object.hasOwn(labels,p[1]))return
  const k=labels[p[1]],x=Number(p[2])*(p[3]?pi:1)/Number(p[4]??1)
  if(x<=0||k in v&&!close(v[k],x))return conflict()
  v[k]=x
 }
 return plan(rows,v,labels[t],factor)
}

function constrained(s:string){
 const m=s.match(/^(?:giải)?(?:phươngtrình)?(.+?)[,;]?với(?:điềukiện)?x(<=|>=|≤|≥|<|>)(-?\d{1,6})$/)
 if(!m)return
 const [,eq,op,t]=m,b=Number(t)
 const sq=eq.match(/^x\^2=(-?\d{1,6})$/),log=eq.match(/^log_(\d{1,3})\(x([+-]\d{1,4})?\)=(-?\d{1,2})$/)
 let roots:number[]=[],step=''
 if(sq){
  const n=Number(sq[1])
  if(n>=0)roots=n?[Math.sqrt(n),-Math.sqrt(n)]:[0]
  step=n<0?'Bình phương số thực không âm.':'Lấy cả hai dấu của căn, kiểm tra lại bằng bình phương.'
  if(roots.some(x=>!close(x*x,n)))return unsure()
 }else if(log){
  const a=Number(log[1]),c=Number(log[2]||0),p=Number(log[3]),x=a**p-c
  if(a<=1||x+c<=0||!close(x+c,a**p)||Math.abs(x)>1e9)return unsure()
  roots=[x];step='Đặt đối số logarit bằng '+a+'^('+p+'), kiểm tra đối số dương.'
 }else return
 const keep=roots.filter(x=>op==='>'?x>b:op==='<'?x<b:op.startsWith('>')||op==='≥'?x>=b:x<=b)
 return answer(step+' Lọc '+roots.map(fmt).join(', ')+' theo x'+op+t+'.\n'+(keep.length?'x = '+keep.map(fmt).join(' hoặc x = '):'Vô nghiệm.'),step)
}
// Directed differences: F(b) - F(a) = integral(a,b), with an anchor for known values.
function integral(s:string,raw:string){
 if(!s.includes('tích phân')||s.length>900)return
 const m=s.match(/^(.+)[.,;] *(?:hãy )?(?:tìm|tính) (.+)$/)
 if(!m)return
 const [factor,t]=scale(m[2])
 const goal=t.match(/^tích phân (?:f(?:\(x\))? )?từ (-?\d+) (?:đến|tới) (-?\d+)$/)
 if(!goal)return
 const g=new Map<string,[string,number,string][]>()
 function edge(a:string,b:string,x:number,label:string){
  if(!g.has(a))g.set(a,[])
  g.get(a)!.push([b,x,label])
 }
 const primitive=/^f liên tục trên r và f là nguyên hàm của f, /.test(m[1])
 if(primitive&&!/^f liên tục trên R và F là nguyên hàm của f, /.test(raw))return
 const text=m[1].replace(/^f liên tục trên r và f là nguyên hàm của f, /,'')
 if(!primitive&&!text.startsWith('tích phân f '))return
 for(const part of text.split(/ *(?:,|;| và ) */)){
  const p=primitive?part.match(/^f\((-?\d{1,6})\) *= *(-?\d{1,6})$/):part.match(/^(?:tích phân (?:f )?)?từ (-?\d{1,6}) (?:đến|tới) (-?\d{1,6}) *(?:bằng |= *)(-?\d{1,6})$/)
  if(!p||primitive&&!raw.includes('F('+p[1]+')'))return
  const a=primitive?'*':p[1],b=primitive?p[1]:p[2],x=Number(p.at(-1))
  edge(a,b,x,primitive?'F('+b+')':'∫['+a+','+b+'] f')
  edge(b,a,-x,primitive?'−F('+b+')':'∫['+b+','+a+'] f')
 }
 const [,from,to]=goal
 const values=new Map([[from,0]]),paths=new Map([[from,[] as string[]]])
 for(const [a,y] of values)for(const [b,x,label] of g.get(a)??[]){
  if(values.has(b)){
   if(values.get(b)!==y+x)return answer('Các dữ kiện tích phân mâu thuẫn.')
  }else{
   values.set(b,y+x);paths.set(b,[...paths.get(a)!,label+' = '+x])
  }
 }
 if(!values.has(to))return unsure()
 return answer(['Dùng hiệu giá trị nguyên hàm và cộng các đoạn theo đúng hướng.',...paths.get(to)!, 'Tổng = '+values.get(to)+', hệ số = '+fmt(factor)+'.','Kết quả = '+fmt(values.get(to)!*factor)].join('\n'),'Tìm đường nối hai cận, đổi dấu khi đảo cận.')
}

// ---- Số phức: phần thực / phần ảo / liên hợp / môđun / lũy thừa i ----
function advanced(input:string){
 const s=input.replace(/\s/g,'').replaceAll('³','^3').replaceAll('⁴','^4')
 const result=(hint:string,value:string|number)=>answer(hint+'\nKết quả = '+value,hint)
 const z=s.match(/^(?:cho|tìm|tính|xácđịnh)?(?:(phầnảo|phầnthực|liênhợp|môđun|mod)(?:của)?(?:sốphức)?(?:z(?:biết|nếu|với))?)?(liênhợp(?:của)?)?z(?:=|là)(-?\d{1,6})([+-]\d{0,6})i(?:,?(?:hãycho|tìm|tính)?(phầnảo|phầnthực|liênhợp|môđun)(?:củaz)?)?(?:làgì|làmấy|làbaonhiêu)?$/)
 if(z&&!!z[1]!==!!z[5]){
  const a=Number(z[3]),b=Number(z[4].length===1?z[4]+'1':z[4])*(z[2]?-1:1)
  const hint=z[2]?'Lấy liên hợp hai vế để đổi dấu hệ số của i. ':''
  switch(z[1]||z[5]){
   case 'phầnảo':return result(hint+'Phần ảo là hệ số của i trong z.',b)
   case 'phầnthực':return result('Liên hợp giữ nguyên phần thực.',a)
   case 'liênhợp':return result(hint+'Đổi dấu phần ảo của z.',a+(b>0?'':'+')+(-b)+'i')
   default:{const n=a*a+b*b;return result('Bình phương môđun bằng tổng bình phương hai phần.',Number.isInteger(Math.sqrt(n))?Math.sqrt(n):'√'+n)}
  }
 }
 const powers=s.replace(/^(?:tính)?(?:sốphức)?/,'')
 if(/^[+-]?i(?:\^\d{1,12})?(?:[+-]i(?:\^\d{1,12})?)*$/.test(powers)){
  let a=0,b=0
  for(const m of powers.matchAll(/([+-]?)i(?:\^(\d+))?/g)){
   const k=Number(m[2]??1)%4,v=(m[1]==='-'?-1:1)*(k>=2?-1:1)
   if(k%2)b+=v;else a+=v
  }
  return result('Dùng i² = -1 và i⁴ = 1, lấy số dư của mỗi số mũ khi chia cho 4.',!b?String(a):(a?String(a):'')+(b<0?'-':a?'+':'')+(Math.abs(b)===1?'':Math.abs(b))+'i')
 }
 const v=s.replaceAll('vector','vectơ')
 const line=v.match(/^(?:(?:xét|tìm|cho)?(?:vectơchỉphương(?:của|biết)?)?(?:đườngthẳng|phươngtrình)?)?(\(x(?:[+-]\d+)?\)|x)\/(\d+|\(-?\d+\)|-\d+)=(?:\(y(?:[+-]\d+)?\)|y)\/(\d+|\(-?\d+\)|-\d+)=(?:\(z(?:[+-]\d+)?\)|z)\/(\d+|\(-?\d+\)|-\d+)(?:,vectơchỉphương)?(?:làmấy|là)?$/)
 if(line&&v.includes('vectơchỉphương')){
  const d=line.slice(2).map(t=>Number(t.replace(/[()]/g,'')))
  if(d.every(x=>x!==0&&Number.isSafeInteger(x)))return result('Đặt ba tỉ số bằng t. Các hệ số của t cho một vectơ chỉ phương.','('+d.join('; ')+')')
 }
 const pair=v.match(/^(?:(?:tính|tìm)?tổng(?:hai)?vectơ|choa|a)\((-?\d{1,6};-?\d{1,6}(?:;-?\d{1,6})?)\)(?:[,;.]?và|[,;.]?(?:và)?b)\((-?\d{1,6};-?\d{1,6}(?:;-?\d{1,6})?)\)(?:[,;.]?(?:tìm|tính)tọađộvectơab)?$/)
 if(pair){
  const add=v.includes('tổng'),a=pair[1].split(';').map(Number),b=pair[2].split(';').map(Number)
  if(a.length===b.length&&(add?v.includes(')và(')&&v.endsWith(')'):v.includes('b(')&&v.endsWith('vectơab')))return result(add?'Cộng từng tọa độ.':'Lấy tọa độ B trừ tọa độ A.','('+b.map((x,i)=>x+(add?1:-1)*a[i]).join('; ')+')')
 }
 function frac(n:bigint,d:bigint){
  if(d<0n){n=-n;d=-d}
  let a=n<0n?-n:n,b=d
  while(b)[a,b]=[b,a%b]
  return d===a?String(n/a):String(n/a)+'/'+String(d/a)
 }
 const eq=s.replace(/^(?:giải)?(?:hàmmũ|hệphươngtrìnhmũ:|phươngtrình(?:mũ)?|bấtphươngtrình|cho)?/,'')
 const exp=eq.match(/^(?:cùngcơsố(\d+):)?(\d{1,6})\^\((-?\d{0,6})x([+-]\d{1,6})?\)=\2\^\((-?\d{0,6})x([+-]\d{1,6})?\)(?:,giảivớicơsốbằngnhau|,vìcơsốbằngnhauthìsốmũbằngnhau|,khicơsố>1làđơnánh|,tìmx)?$/)
 if(exp&&Number(exp[2])>1&&(!exp[1]||exp[1]===exp[2])){
  const coef=(x:string)=>BigInt(x==='-'?'-1':x||'1')
  const a=coef(exp[3])-coef(exp[5]),b=BigInt(exp[6]||0)-BigInt(exp[4]||0)
  return result('Hàm mũ đơn ánh nên hai số mũ bằng nhau. Thu gọn được '+a+'x = '+b+'.',a?'x = '+frac(b,a):b?'Vô nghiệm':'Mọi x thực')
 }
 const log=eq.replace(/^logcơsố([\d/]+)của/,'log_($1)').replace(/^logcơsố([\d/]+)([<>]=?-?\d+)khi(\(.+\))làđốisố$/,'log_($1)$3$2').replace(/^log_(\d+)\(/,'log_($1)(')
 const m=log.match(/^log_\((\d{1,4})(?:\/(\d{1,4}))?\)\(([1-9]\d{0,3})?x([+-]\d{1,6})?\)([<>]=?|≤|≥|=)(-?\d{1,2})(,tìmtậpxácđịnhcủax)?$/)
 if(!m)return
 let p=BigInt(m[1]),q=BigInt(m[2]||1)
 if(!p||!q||p===q)return
 const c=BigInt(m[3]||1),d=BigInt(m[4]||0),op=m[5],k=BigInt(m[6]),down=p<q
 const domain=frac(-d,c),hint='Đối số dương nên x > '+domain+'. '
 if(m[7])return result('Đối số logarit phải dương.','x > '+domain)
 if(k<0n)[p,q]=[q,p]
 const t=k<0n?-k:k,r=q**t,bound=frac(p**t-d*r,c*r)
 if(op==='=')return result(hint+'Đặt đối số bằng cơ số lũy thừa '+k+'.','x = '+bound)
 const upper=/[<≤]/.test(op)!==down,sign=/[=≤≥]/.test(op)?'≤':'<'
 return result(hint+(down?'Cơ số giữa 0 và 1 nên đảo chiều.':'Cơ số lớn hơn 1 nên giữ chiều.')+' So sánh đối số với cơ số lũy thừa '+k+'.',upper?domain+' < x '+sign+' '+bound:bound+' '+sign+' x')
}
export function compose(raw:string){
 const s=raw.toLowerCase().replaceAll('−','-').replaceAll('²','^2').replace(/\s+/g,' ').replace(/[.?!]+$/,'')
 const task=constrained(s.replaceAll(' ',''))??moreTopics(s)??advanced(s)??geometry(s)??integral(s,raw)
 if(task)return task
 if(s.includes('diện tích')&&/y *= *x\^2/.test(s)&&/y *= *\d/.test(s)){
  const [factor,t]=scale(s.replace(/^(?:giúp mình )?(?:tính|tìm) /,'').replace(/ là bao nhiêu$/,'').replace(/y *= *(\d+) và y *= *x\^2$/,'y=x^2 và y=$1'))
  const a=t.match(/^diện tích (?:hình phẳng |miền )?(?:giữa|giới hạn bởi) y *= *x\^2 và y *= *(\d{1,5})(?:, *đáp số là (-?\d+)(?:\/([1-9]\d*))?)?$/)
  if(!a){
   if(/y *= *\d+ *(?:[.,?!]|$|và|là)/.test(s))return unsure()
   return
  }
  const n=Number(a[1]),h=Math.sqrt(n),area=2*(n*h-h**3/3),value=area*factor
  if(!n||!close(value,4*h**3*factor/3))return unsure()
  const check=a[2]?(close(Number(a[2])/Number(a[3]??1),value)?' Đáp số đã cho đúng.':' Đáp số đã cho sai.'):''
  return answer('Hai giao điểm có x = ±'+fmt(h)+'. Diện tích S = 2∫ từ 0 đến '+fmt(h)+' của ('+n+' − x²) dx = '+fmt(area)+'.\nLấy '+fmt(factor)+' × S.'+check+'\nKết quả = '+fmt(value),'Tìm hai giao điểm rồi tích phân hiệu hai hàm. Chú ý hệ số '+fmt(factor)+'.')
 }
}





function moreTopics(input:string){
 const s=input.replace(/\s/g,'').replace(/^hãy/,'')
 const out=(hint:string,x:string|number)=>answer(hint+'\nKết quả = '+x,hint)
 const cylinder=s.replace(/sxcq|sxq|sxungquanh|diệntíchxungquanh/g,'S')
 const c=cylinder.match(/^(?:tínhbánkính|biết|tìm)?hìnhtrụ(?:khi)?cao=?(\d{1,6})(?:,|và)S=?(\d{1,6})π(?:làbaonhiêu|,bánkínhbằngbaonhiêu|,r=)?$/)
 if(c&&/bánkính|,r=/.test(cylinder)){
  const h=Number(c[1]),a=Number(c[2])
  if(!h||!a)return unsure()
  let p=a,q=2*h
  while(q)[p,q]=[q,p%q]
  return out('Diện tích xung quanh bằng 2πrh. Chia hai vế cho 2πh với h > 0.',a%(2*h)?a/p+'/'+(2*h/p):a/(2*h))
 }
 const seq=s.match(/^(?:đâutrongsốnàylàcấpsốcộng|(?:chọn)?dãynào(?:làcấpsốcộng|có(?:hiệu|차)sốcốđịnh)|chọndãycó(?:hiệu|차)sốkhôngđổi|chọncấpsốcộng)(?:trong|:)(.+)$/)
 if(seq){
  const lists=seq[1].split(/hoặc|\/|;/)
  if(!lists.every(t=>/^-?\d{1,8}(?:,-?\d{1,8}){2,}$/.test(t)))return
  const good=lists.filter(t=>{
   const a=t.split(',').map(Number)
   return a.every((v,i)=>!i||v-a[i-1]===a[1]-a[0])
  })
  return out('Kiểm tra mọi hiệu giữa hai số hạng liên tiếp trong từng dãy. Các hiệu phải bằng nhau.',good.join(' hoặc ')||'Không có dãy nào')
 }
 const m=s.match(/^(?:fknown:|cho)?∫\[(-?\d{1,6}),(-?\d{1,6})\]f=(-?\d{1,8})(?:và|,)∫\[(-?\d{1,6}),(-?\d{1,6})\]f=(-?\d{1,8})(?:=>|[.,]?(?:tìm|tính))∫\[(-?\d{1,6}),(-?\d{1,6})\]f(?:rasao)?$/)
 if(m){
  const [,a,b,u,r,d,v,x,y]=m.map(Number)
  if(b!==r||a===b||r===d||a===d)return
  const sign=x===a&&y===d?1:x===d&&y===a?-1:0
  if(sign)return out('Cộng hai tích phân của f tại mốc '+b+(sign<0?', rồi đổi dấu vì đảo cận.':'.'),sign*(u+v))
 }
 const graph=s.replace('bậcbốn','bậc4').replace('bậc4,đỉnh','bậc4đỉnh').replace('haiđỉnh','đỉnh').replace('đáygiữa','đáy')
 const g=graph.match(/^(?:(?:bài)?đồthịbậc4(?:có)?|cóbaonhiêugiaođiểmđồthịbậc4vớiy=(-?\d{1,5}(?:[.,]\d{1,5})?)khi|hỏisốlượnggiaođiểmcủađồthịbậc4vớiy=(-?\d{1,5}(?:[.,]\d{1,5})?)khicó)đỉnh\((-?\d+),(-?\d+)\)(?:,|và)\((-?\d+),(-?\d+)\),đáy\((-?\d+),(-?\d+)\)(?:\.(?:đếmgiaođiểm|đếmmấynghiệmkhi|hỏisốnghiệm)f\(x\)=(-?\d{1,5}(?:[.,]\d{1,5})?))?$/)
 if(g&&!!g[9]!==!!(g[1]||g[2])){
  const [l,h,r,k,t,b]=g.slice(3,9).map(Number),y=Number((g[1]||g[2]||g[9]).replace(',','.'))
  if(![l,h,r,k,t,b].every(n=>Math.abs(n)<1e7)||h!==k||h<=b||l>=r||l+r!==2*t)return
  return out('Đạo hàm bậc ba đã có ba nghiệm phân biệt. Hai nhánh ngoài đi xuống về hai phía vô cực. So sánh mức '+y+' với đáy '+b+' và hai đỉnh '+h+', chỉ đếm mỗi điểm tiếp xúc một lần.',y>h?0:y===h?2:y>b?4:y===b?3:2)
 }
 const pick=s.replaceAll('³','^3').replaceAll('⁴','^4').match(/^hàmnàotrong(.+)cóđồthịđitừdướitráilêntrênphải,cựctiểu(?:tại)?\(0,(-?\d{1,6})\)$/)
 if(pick){
  const options=pick[1].split(','),valid:string[]=[]
  for(const f of options){
   if(/^-?\d*x\^4[+-]\d*x\^2[+-]\d+$/.test(f)||/^\(x[+-]\d+\)\/\([1-9]\d*x[+-]\d+\)$/.test(f))continue
   const poly=f.match(/^(-?\d{0,6})x\^3([+-]\d{0,6})x\^2([+-]\d{1,6})$/)
   if(!poly)return
   if(Number(poly[1]||1)>0&&Number(poly[2]==='+'?1:poly[2])>0&&Number(poly[3])===Number(pick[2]))valid.push(f)
  }
  if(valid.length===1)return out('Hai đầu đồ thị yêu cầu hệ số bậc ba dương trong các lựa chọn này. Kiểm tra f(0) = '+pick[2]+', f′(0) = 0 và f″(0) > 0.',valid[0].replace('^3','³').replace('^2','²'))
 }
}

