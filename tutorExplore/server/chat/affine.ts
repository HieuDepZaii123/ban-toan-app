// Exact affine expressions. Only consume a question if all symbols and clauses are understood.
type Q=[bigint,bigint]
function q(n:bigint,d=1n):Q{
 if(!d||n.toString().length+d.toString().length>180)throw Error()
 if(d<0n)return q(-n,-d)
 let a=n<0n?-n:n,b=d
 while(b)[a,b]=[b,a%b]
 return [n/a,d/a]
}
const zero=q(0n),one=q(1n)
const mul=(x:Q,y:Q)=>q(x[0]*y[0],x[1]*y[1])
const inv=(x:Q)=>q(x[1],x[0])
const neg=(x:Q)=>q(-x[0],x[1])
const str=(x:Q)=>x[1]===1n?String(x[0]):x.join('/')
type Row=Map<string,Q>
const scalar=(x:Q):Row=>new Map([['',x]])
const val=(x:Row,k='')=>x.get(k)??zero
function scale(x:Row,c:Q):Row{return new Map(Array.from(x,([k,v])=>[k,mul(v,c)]))}
function plus(x:Row,y:Row,c=one){
 const out=new Map(x)
 for(const [k,b] of y){
  const a=val(x,k),t=mul(c,b)
  out.set(k,q(a[0]*t[1]+t[0]*a[1],a[1]*t[1]))
 }
 return out
}
const vars=(x:Row)=>Array.from(x.keys()).filter(k=>k&&val(x,k)[0])
function parse(s:string,steps:string[]):Row{
 if(/\d\s+\d/.test(s))throw Error()
 const ts=s.match(/\d+(?:\.\d+)?|[a-z]+|[()+*/^-]/g)??[]
 if(ts.join('')!==s.replace(/\s/g,'')||ts.length>120)throw Error()
 let i=0
 function expr(min:number):Row{
  const a=ts[i++]
  let x:Row
  if(a==='('){x=expr(0);if(ts[i++]!==')')throw Error()}
  else if(a==='-'||a==='+')x=scale(expr(3),a==='-'?neg(one):one)
  else if(a&&/^\d/.test(a))x=scalar(q(BigInt(a.replace('.','')),10n**BigInt(a.split('.')[1]?.length??0)))
  else if(a&&/^[a-z]$/.test(a))x=new Map([[a,one]])
  else throw Error()
  while(i<ts.length){
   const token=ts[i]
   const implicit=(token==='('||/^[a-z]$/.test(token))&&/^\d|^\)$/.test(ts[i-1])
   const op=implicit?'*':token
   const p=op==='^'?4:op==='*'||op==='/'?2:op==='+'||op==='-'?1:-1
   if(p<min)break
   if(!implicit)i++
   const y=expr(op==='^'?p:p+1),left=val(x),right=val(y),l=vars(x).length,r=vars(y).length
   if(op==='+'||op==='-')x=plus(x,y,op==='+'?one:neg(one))
   else if(op==='*'&&!(l&&r))x=l?scale(x,right):scale(y,left)
   else if(op==='/'&&!r)x=scale(x,inv(right))
   else if(op==='^'&&!l&&!r&&right[1]===1n&&right[0]>=0n&&right[0]<=20n&&(left[0]||right[0]))x=scalar(q(left[0]**right[0],left[1]**right[0]))
   else throw Error()
   if(!l&&!r)steps.push('('+str(left)+') '+op+' ('+str(right)+') = '+str(val(x)))
  }
  return x
 }
 const result=expr(0)
 if(i!==ts.length)throw Error()
 return result
}
function symbols(s:string){
 let t=s
 for(let i=0;i<5;i++)t=t.replace(/\\(?:d|t)?frac\{([^{}]+)\}\{([^{}]+)\}/g,'(($1)/($2))')
 return t.replace(/\\(?:times|cdot)|×/g,'*').replace(/\\div|÷/g,'/').replace(/[{}]/g,c=>c==='{'?'(':')').replace(/²/g,'^2').replace(/³/g,'^3').replace(/−/g,'-')
}
function words(t:string){
 return t.replace(/^(?:tổng|hiệu) (?:của )?([a-z]) (?:và|với) ([a-z])/, (all,a,b)=>a+(all.startsWith('tổng')?'+':'-')+b)
 .replace(/^([a-z]) (nhiều hơn|ít hơn|hơn|kém) ([a-z]) (\d+)$/,(_,a,op,b,n)=>a+'='+b+(['ít hơn','kém'].includes(op)?'-':'+')+n)
 .replace(/^(?:([a-z]) )?(?:bằng )?gấp (\d+) lần ([a-z])$/,(_,a,n,b)=>(a?a+'=':'')+n+'*'+b)
 .replace(/ bằng /g,'=').replace(/ cộng /g,'+').replace(/ trừ /g,'-').replace(/ nhân (?:với )?/g,'*').replace(/ chia (?:cho )?/g,'/')
}
function display(x:Row){
 return [...vars(x).map(k=>str(val(x,k))+'·'+k),...(val(x)[0]?[str(val(x))]:[])].join(' + ').replaceAll('+ -','− ')||'0'
}
// Use a shared count unit and bind each person's name to a separate unknown.
function entities(raw:string){
 const unit='(?:viên bi|quả cam|quả táo|quyển sách|cuốn sách|bút chì|chiếc bút|cái kẹo|viên kẹo|bông hoa)'
 const found=Array.from(raw.matchAll(new RegExp(' '+unit+'(?=[ ,.;?!]|$)','giu')),x=>x[0].toLowerCase())
 if(!found.length||new Set(found).size!==1)return
 const names=[...new Set(raw.match(/\p{Lu}\p{Ll}+/gu)?.filter(x=>!['Cho','Biết','Hỏi','Tính','Tìm','Cả','Nếu','Mỗi','Có','Tổng'].includes(x)))]
 if(names.length<2||names.length>8)return
 let t=raw
 const defs=names.map((name,i)=>{
  const symbol='abcdefgh'[i]
  t=t.replace(new RegExp('(?<!\\p{L})'+name+'(?!\\p{L})','gu'),symbol)
  return symbol+' là số'+found[0]+' của '+name
 })
 t=t.toLowerCase().replaceAll(found[0],'').replace(/([a-h]) và ([a-h]) có (?:tất cả|tổng cộng|chung) /g,'$1+$2=')
 .replace(/([a-h]) có (nhiều hơn|ít hơn|gấp|hơn|kém) /g,'$1 $2 ')
 .replace(/([a-h]) có (\d+)/g,'$1=$2')
 .replace(/(?:hỏi )?([a-h]) có (?:bao nhiêu|mấy)/g,'tìm $1')
 .replace(/(?:hỏi )?([a-h]) và ([a-h]) có (?:tất cả |tổng cộng )?(?:bao nhiêu|mấy)/g,'tìm $1+$2')
 .replace(/tìm số của ([a-h])/g,'tìm $1')
 return {t,defs,unit:found[0]}
}
export function affine(raw:string){
 if(raw.length>550)return
 try{
  const people=entities(raw)
  const s=symbols((people?.t??raw).toLowerCase().replaceAll('$','').trim().replace(/[.?!]+$/,'')).replace(/\s+/g,' ')
  const hint='Đặt ẩn cho từng đại lượng, viết các quan hệ thành phương trình rồi khử ẩn.'
  const steps:string[]=people?.defs.slice()??[]
  const query=s.match(/^(.*?)(?:^|[,.;:]? +)(?:hãy )?(?:tính(?: giá trị (?:của )?(?:biểu thức )?)?|tìm|xác định) *:? *(.+)$/)
  let facts=query?query[1]:'',goal=query?query[2]:s
  goal=goal.trim()
  const solve=goal.match(/^(?:giải (?:hệ )?(?:phương trình )?|([a-z]) (?:biết|sao cho|nếu) )(.+)$/)
  if(solve&&!facts){facts=solve[2];goal=solve[1]??''}
  else if(!facts){
   const m=goal.match(/^(.+?) (?:khi|với|biết) (.+)$/)
   if(m){goal=m[1];facts=m[2]}
  }
  const parts=facts.replace(/(tổng|hiệu) (?:của )?([a-z]) và ([a-z])/g,'$1 $2 với $3').replace(/^(?:cho |biết |biết rằng )/,'').split(/ *[,.;] +| *; *| và /).filter(Boolean)
  if(parts.length>12)return
  const equations:Row[]=[]
  for(const clause of parts){
   const eq=words(clause).split('=')
   if(eq.length!==2)return
   const row=plus(parse(eq[0],steps),parse(eq[1],steps),neg(one))
   equations.push(row)
   steps.push(display(row)+' = 0')
  }
  const keys=[...new Set(equations.flatMap(vars))]
  if(!goal&&keys.length!==1)return
  const target=parse(words(goal||keys[0]),steps)
  if(!equations.length){
   if(vars(target).length||!steps.length||/[a-z]/.test(words(goal)))return
   return {hint:'Thực hiện trong ngoặc và lũy thừa trước, sau đó nhân chia rồi cộng trừ.',full:[...steps,'Kết quả = '+str(val(target))].join('\n')}
  }
  if(!vars(target).length)return
  const substitutions:Array<[string,Row]>=[]
  let result=target
  const rows=equations.slice()
  // Eliminate variables from both constraints and requested expression.
  for(const key of keys){
   const idx=rows.findIndex(row=>val(row,key)[0]!==0n)
   if(idx<0)continue
   const pivot=rows.splice(idx,1)[0]
   const normalized=scale(pivot,inv(val(pivot,key)))
   const rhs=scale(normalized,neg(one));rhs.delete(key)
   substitutions.push([key,rhs])
   steps.push('Rút '+key+' = '+display(rhs))
   for(let j=0;j<rows.length;j++)rows[j]=plus(rows[j],normalized,neg(val(rows[j],key)))
   result=plus(result,normalized,neg(val(result,key)))
  }
  if(rows.some(r=>val(r)[0]))return {hint,full:'Các phương trình mâu thuẫn. Hệ vô nghiệm.'}
  if(vars(result).length)return {hint,full:'Chưa đủ dữ kiện. Biểu thức còn phụ thuộc vào '+vars(result).join(', ')+'.'}
  if(people){
   if(substitutions.length!==people.defs.length)return {hint,full:'Chưa đủ dữ kiện để kiểm tra từng người.'}
   const known:Row=new Map()
   for(const [key,row] of substitutions.reverse()){
    let answer=val(row)
    for(const k of vars(row)){
     if(!known.has(k))return {hint,full:'Chưa đủ dữ kiện để kiểm tra số lượng của từng người.'}
     answer=val(plus(scalar(answer),scalar(mul(val(row,k),val(known,k)))))
    }
    if(answer[1]!==1n||answer[0]<0n)return {hint,full:'Dữ kiện không cho số lượng nguyên không âm.'}
    known.set(key,answer)
   }
   steps.push('Đơn vị tính là'+people.unit+'.')
  }
  return {hint,full:[...steps,'Thay vào '+(goal||keys[0])+'.','Kết quả = '+str(val(result))].join('\n')}
 }catch{return}
}

