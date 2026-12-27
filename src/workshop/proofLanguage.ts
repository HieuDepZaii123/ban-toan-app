import {fold} from "../lib/text.ts";
import type {WrittenGoal} from "./writtenProof.ts";

export const maxSteps = 80;
export const maxLetters = 12000;

// Keep step numbers out of the sentence splitter. Unknown text is kept as
// a failed step, never silently discarded by searching for a valid substring.
export function sentences(text:string) {
  const guard="\u0001";
  return text.normalize("NFC")
    .replace(/(^|[\n;.] +|[\n;])\s*(?:(?:bước|step)\s*)?\d{1,3}[.):]\s*/giu,"$1")
    .replace(/\([^();\n]*;[^();\n]*\)/g,s=>s.replace(";",guard))
    .split(/(?:\r?\n|[;.]|⇒|=>)+/)
    .map(s=>s.trim().replace(/^[-•]\s+/,"").replaceAll(guard,";"))
    .filter(Boolean)
    .flatMap(splitMidpoints);
}

const point = "([A-Z](?:[0-9]{1,8})?[′']?)";
const seg = point + point;
const triple = point.repeat(3);
const many = "[ ,]+";
// Only expand an explicit pair with a shared reason. Both claims still have
// to pass the construction and coordinate checks independently.
function splitMidpoints(sentence:string):string[] {
  const {body,rule}=parts(sentence);
  if(!["cach dung","phep dung","gia thiet","construction","given"].includes(rule))return [sentence];
  const pair=fold(body).toUpperCase().trim();
  const vi=new RegExp("^"+point+"(?: *, *| VA )"+point+" LAN LUOT LA TRUNG DIEM (?:CUA )?"+seg+"(?: *, *| VA )"+seg+"$").exec(pair);
  const en=new RegExp("^"+point+" AND "+point+" ARE (?:THE )?MIDPOINTS OF "+seg+" AND "+seg+"(?:,? RESPECTIVELY)?$").exec(pair);
  const m=vi??en;
  if(!m)return [sentence];
  return [0,1].map(i=>{
    const edge=m[3+i*2]!+m[4+i*2]!;
    return vi ? m[1+i]+" là trung điểm của "+edge+" theo cách dựng"
      : m[1+i]+" is the midpoint of "+edge+" by construction";
  });
}

function parse(s:string): WrittenGoal | undefined {
  const body = fold(s).toUpperCase().trim().replace(/\s+/g," ")
    .replace(/^(?:TA CO|SUY RA|DO DO|VI VAY|KET LUAN|VAY|HENCE|THUS|SO|THEREFORE|WE HAVE)[,:]? +/,"")
    .replace(/\\PERP\b/g,"⊥").replace(/\\PARALLEL\b/g,"∥");
  const match = (source:string)=>body.match(new RegExp("^"+source+"$"))?.slice(1);
  const mid = match(point+" (?:LA TRUNG DIEM (?:CUA )?(?:DOAN (?:THANG )?)?|IS (?:THE )?MIDPOINT OF )"+seg);
  if(mid) return {kind:"midpoint",names:[mid[1]!,mid[2]!,mid[0]!]};
  const half = match(seg+" *= *"+seg+" */ *2");
  if(half) return {kind:"half",names:half};
  const twice = match(seg+" *= *2 *"+seg);
  if(twice) return {kind:"half",names:[...twice.slice(2),...twice.slice(0,2)]};
  const parts = match("(2?) *"+seg+" *(=|BANG|EQUALS|//|∥|⟂|⊥|VUONG GOC(?: VOI)?|SONG SONG(?: VOI)?|(?:IS )?PARALLEL TO|(?:IS )?PERPENDICULAR TO) *"+seg);
  if(parts){
    const op=parts[3]!;
    const equal=["=","BANG","EQUALS"].includes(op);
    if(parts[0] && !equal) return;
    const parallel=/^(?:\/\/|∥|SONG SONG|(?:IS )?PARALLEL)/.test(op);
    return {kind:parts[0]?"half":equal?"equal":parallel?"parallel":"perpendicular",
      names:[parts[1]!,parts[2]!,parts[4]!,parts[5]!]};
  }
  const right = match("(?:∠|GOC |ANGLE )"+triple+" *(?:=|BANG|IS) *90(?:°| DO| DEGREES)");
  if(right)return {kind:"perpendicular",names:[right[0]!,right[1]!,right[1]!,right[2]! ]};
  const areaTerm = "(?:S|DT|DIEN TICH|AREA) *(?:CUA |OF )?(?:TAM GIAC |TRIANGLE |Δ|△)? *[.(_]? *" + triple + " *\\)?";
  const area = match(areaTerm + " *(?:=|EQUALS|IS EQUAL TO|BANG NHAU|BANG|EQUAL TO) *" + areaTerm);
  if(area)return {kind:"equalArea",names:area};
  const pair = "(?:TAM GIAC |TRIANGLES? |Δ|△) *" + triple + " (?:VA|AND) (?:TAM GIAC |TRIANGLES? |Δ|△)? *" + triple;
  const areaPhrase = match(pair + " (?:(?:CO )?DIEN TICH BANG NHAU|CO CUNG DIEN TICH|HAVE (?:EQUAL AREAS?|THE SAME AREA)|ARE EQUAL IN AREA)");
  if(areaPhrase)return {kind:"equalArea",names:areaPhrase};
  const sameShape = match(pair + " (?:DONG DANG(?: VOI NHAU)?|ARE SIMILAR)");
  if(sameShape)return {kind:"similar",names:sameShape};
  const sameTriangle = match(pair + " (?:BANG NHAU|ARE CONGRUENT)");
  if(sameTriangle)return {kind:"congruent",names:sameTriangle};
  const similar = match("(?:TAM GIAC |TRIANGLE |Δ|△)? *" + triple + " *(?:∼|∽|~|DONG DANG(?: VOI)?|(?:LA |IS )?SIMILAR(?: TO)?) *(?:TAM GIAC |TRIANGLE |Δ|△)? *" + triple);
  if(similar)return {kind:"similar",names:similar};
  const congruent = match("(?:TAM GIAC |TRIANGLE |Δ|△)? *" + triple + " *(?:≅|=|BANG(?: NHAU)?(?: VOI)?|(?:LA |IS )?CONGRUENT(?: TO| WITH)?) *(?:TAM GIAC |TRIANGLE |Δ|△)? *" + triple);
  if(congruent)return {kind:"congruent",names:congruent};
  const bisector = match(seg+" (?:LA (?:DUONG )?TRUNG TRUC (?:CUA )?|IS (?:THE )?PERPENDICULAR BISECTOR OF )"+seg+" (?:(?:TAI|AT) )"+point);
  if(bisector){
    const [p,q,a,b,m]=bisector as [string,string,string,string,string];
    if((p===m||q===m)&&new Set([p,q,a,b]).size===4)
      return {kind:"perpBisector",names:[p===m?q:p,a,b,m]};
  }
  const circleName = "(?:DUONG TRON |THE CIRCLE |CIRCLE )?\\( *"+point+" *[,;] *"+point+" *\\)";
  const both = match(seg+" (?:VA|AND) "+seg+" (?:LA (?:HAI )?TIEP TUYEN (?:CUA |VOI )?|ARE (?:TWO )?TANGENTS TO )"+circleName);
  if(both){
    const [p,q,u,v,o,r]=both as [string,string,string,string,string,string];
    const shared=[p,q].find(x=>x===u||x===v);
    if(shared && p!==q && u!==v && new Set([p,q,u,v]).size===3)
      return {kind:"twoTangents",names:[o,r,shared,p===shared?q:p,u===shared?v:u]};
  }
  const circle = match(point+"(?: (?:THUOC|NAM TREN|LIES ON|IS ON) | *∈ *)"+circleName);
  if(circle)return {kind:"circle",names:[circle[1]!,circle[2]!,circle[0]!]};
  const circleCenter = match(point+" (?:THUOC|NAM TREN|LIES ON|IS ON) (?:DUONG TRON |THE CIRCLE |CIRCLE )?(?:TAM |CENTERED AT |WITH CENTER )"+point+" (?:, )?(?:BAN KINH |WITH RADIUS |AND RADIUS )"+seg);
  if(circleCenter){
    const [t,o,r1,r2]=circleCenter as [string,string,string,string];
    const r=r1===o?r2:r2===o?r1:undefined;
    if(r)return {kind:"circle",names:[o,r,t]};
  }
  const circleRadius = match(point+" (?:THUOC|NAM TREN|LIES ON|IS ON) (?:DUONG TRON |THE CIRCLE |CIRCLE )?(?:TAM |CENTERED AT |WITH CENTER )"+point+" (?:BAN KINH |WITH RADIUS |AND RADIUS )"+point);
  if(circleRadius)return {kind:"circle",names:[circleRadius[1]!,circleRadius[2]!,circleRadius[0]!]};
  const tangentNotation = match(seg+" (?:LA |IS )?(?:A |THE )?(?:TIEP TUYEN|TANGENT) (?:CUA |TO |VOI )?"+circleName+" (?:TAI |AT )"+point);
  if(tangentNotation){
    const [s1,s2,o,r,contact]=tangentNotation as [string,string,string,string,string];
    if(contact===s1||contact===s2)return {kind:"tangent",names:[o,r,contact,contact===s1?s2:s1]};
  }
  const tangentCenter = match(seg+" (?:LA |IS )?(?:A |THE )?(?:TIEP TUYEN|TANGENT) (?:CUA |TO )?(?:DUONG TRON |THE CIRCLE |CIRCLE )?(?:TAM |CENTERED AT |WITH CENTER )"+point+" (?:, )?(?:BAN KINH |WITH RADIUS |AND RADIUS )"+seg+" (?:TAI |AT )"+point);
  if(tangentCenter){
    const [s1,s2,o,r1,r2,contact]=tangentCenter as [string,string,string,string,string,string];
    const r=r1===o?r2:r2===o?r1:undefined;
    if(r && (contact===s1||contact===s2))
      return {kind:"tangent",names:[o,r,contact,contact===s1?s2:s1]};
  }
  const medianFrom=(m:string[]|undefined):WrittenGoal|undefined=>{
    if(!m)return;
    const [s1,s2,...tri]=m as [string,string,string,string,string];
    const hits=tri.filter(n=>n===s1||n===s2);
    if(hits.length!==1)return;
    const apex=hits[0]!, mid=s1===apex?s2:s1;
    const rest=tri.filter(n=>n!==apex);
    if(rest.includes(mid))return;
    return {kind:"median",names:[apex,...rest,mid]};
  };
  const medianVi=medianFrom(match(seg+" (?:LA )?(?:DUONG )?TRUNG TUYEN(?: CUA| TRONG)?(?: TAM GIAC| Δ|△)? ?"+triple))
    ??medianFrom(match("(?:DUONG )?TRUNG TUYEN "+seg+"(?: CUA| TRONG)? ?(?:TAM GIAC |Δ|△)?"+triple));
  if(medianVi)return medianVi;
  const medianEn=medianFrom(match(seg+" IS (?:A |THE )?MEDIAN OF (?:TRIANGLE |Δ|△)?"+triple));
  if(medianEn)return medianEn;
  const col = match("(?:BA DIEM |POINTS )?"+point+many+point+many+"(?:(?:VA|AND) )?"+point+" (?:THANG HANG|ARE COLLINEAR)");
  if(col)return {kind:"collinear",names:col};
  const cycle = match("(?:BON DIEM |POINTS )?"+point+many+point+many+point+many+"(?:(?:VA|AND) )?"+point+" (?:DONG VIEN|CUNG THUOC MOT DUONG TRON|ARE CONCYCLIC)")
    ?? match("(?:TU GIAC )?"+seg+seg+" (?:NOI TIEP|IS CYCLIC)");
  if(cycle)return {kind:"cyclic",names:cycle};
  const conc = match(seg+many+seg+many+"(?:(?:VA|AND) )?"+seg+" (?:DONG QUY|ARE CONCURRENT)");
  if(conc)return {kind:"concurrent",names:conc};
  const para = match("(?:TU GIAC )?"+seg+seg+" (?:LA HINH BINH HANH|IS A PARALLELOGRAM)");
  if(para)return {kind:"parallelogram",names:para};
  const iso = match("(?:TAM GIAC |TRIANGLE |Δ)?"+triple+" (?:CAN TAI|IS ISOSCELES AT) "+point);
  if(iso && iso.slice(0,3).includes(iso[3]!))return {kind:"isosceles",names:[iso[3]!,...iso.slice(0,3).filter(n=>n!==iso[3])]};
  const midline = match(seg+" (?:LA DUONG TRUNG BINH (?:CUA )?|IS (?:THE |A )?MIDSEGMENT OF )(?:TAM GIAC |TRIANGLE |Δ)?"+triple);
  if(midline)return {kind:"midsegment",names:[...midline.slice(2),...midline.slice(0,2)]};
  const sq = "(?:²|\\^2)";
  const pyth = match(seg+sq+" *\\+ *"+seg+sq+" *= *"+seg+sq);
  if(pyth){
    const one=pyth.slice(0,2),two=pyth.slice(2,4),vertex=one.find(n=>two.includes(n));
    const rest=[...one,...two].filter(n=>n!==vertex);
    if(vertex && rest.length===2 && rest.slice().sort().join("|")===pyth.slice(4).sort().join("|"))
      return {kind:"pythagoras",names:[vertex,...rest]};
  }
}

function parts(text:string){
  const s=text.replace(/\s+/g," ").trim().replace(/^(?:do đó|vì vậy|suy ra|vậy|thus|therefore|hence)[,:]? /iu,"");
  const prefix=/^(?:theo|do|vì|by|using)\s+(.+?)(?:,\s*| (?:nên|suy ra|we get) )(.+)$/iu.exec(s);
  const suffix=/^(.+?)(?:,?\s+(?:vì|do|theo|bởi vì|bởi|because|by|using)\s+(.+)|\s*\(([^()]+)\))$/iu.exec(s);
  const body=prefix?.[2]??suffix?.[1]??s;
  const reason=prefix?.[1]??suffix?.[2]??suffix?.[3]??"";
  const name=fold(reason.trim()).replace(/^(?:the |definition of (?:the )?|dinh l[yi] |tinh chat |dinh nghia |dau hieu )/,"");
  return {body,rule:name==="midpoint theorem"?"midsegment":name.replace(/ theorem$/,"")};
}
export function readStep(text:string){
  const {body,rule}=parts(text);
  return {claim:parse(body),rule};
}
