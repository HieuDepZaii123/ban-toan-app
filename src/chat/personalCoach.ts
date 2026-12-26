import { identify, levels, rules, skills, task, topics, type Level, type Skill } from "./adaptiveTasks.ts";
import { exact, readNumber, same, tex } from "./exactNumber.ts";
import { attemptFeedback, relevant, ruleReminder } from "./attemptFeedback.ts";
import { classifyIdea, writtenIdea } from "./misconceptions.ts";

export const storageKey="ban-toan-coach-v1";
type Track={level:Level; recent:string; run:number; draw:number};
export type Profile={
  grade:string; goal:string; minutes:number; style:string;
  tracks:Partial<Record<Skill,Track>>;
};
export const defaults:Profile={grade:"",goal:"foundation",minutes:30,style:"guided",tracks:{}};
export function loadProfile():Profile|undefined{
  try{
    const raw=JSON.parse(localStorage.getItem(storageKey)??"null");
    if(raw?.v!==1)return;
    const tracks:Profile["tracks"]={};
    for(const k of skills){
      const row=raw.tracks?.[k];
      if(row && levels.includes(row.level) && typeof row.recent==="string" && /^[01]{0,6}$/.test(row.recent)
          && [0,1,-1].includes(row.run) && Number.isInteger(row.draw) && row.draw>=0 && row.draw<6){
        tracks[k]={level:row.level,recent:row.recent,run:row.run,draw:row.draw};
      }
    }
    return {grade:typeof raw.grade==="string" && /^(?:[1-9]|1[012])$/.test(raw.grade)?raw.grade:"",
      goal:["foundation","practice","exam"].includes(raw.goal)?raw.goal:defaults.goal,
      minutes:[15,30,45,60].includes(raw.minutes)?raw.minutes:defaults.minutes,
      style:["guided","brief","example"].includes(raw.style)?raw.style:defaults.style,tracks};
  }catch{return;}
}

export function recommend(p:Profile, current:string|undefined, wrong:Record<string,number>, en:boolean){
  const suggest=(skill:Skill,vi:string,eng:string)=>({skill,why:en?eng:vi});
  const here=skills.find(k=>k===current);
  if(here)return suggest(here,"Theo chuyên đề đang mở","Your open topic");
  const review=skills.find(k=>p.tracks[k]?.recent.endsWith("0"));
  if(review)return suggest(review,"Bài gần nhất cần thử lại","Your last attempt here needed a retry");
  const missed=skills.find(k=>Object.keys(wrong).some(key=>key.startsWith(k+":")));
  if(missed)return suggest(missed,"Còn bài trong Sổ lỗi","From your mistake log");
  const grade=Number(p.grade);
  return suggest(!grade?"fractions":grade<=3?"sums":grade<=6?"fractions":grade<=8?"linear":grade<=10?"quadratic":"derivative",
    grade?`Theo lớp ${grade} đã chọn`:"Gợi ý khởi đầu",grade?`Based on grade ${grade}`:"Suggested starting point");
}

export type Round={
  skill:Skill; level:Level; draw:number; stage:"plan"|"open"|"done";
  misses:number; helped:boolean; examples:number; completed:number; clean:number; target:number;
  review?:{level:Level;draw:number};
  // Session only. Keep task identifiers, never raw attempts or inferred labels in Profile.
  evidence?:{id:string;level:Level;draw:number};
  probe?:number;
};
export type Action="next"|"hint"|"easier"|"harder"|"probe"|"back";
export const commands={next:["Bài tiếp","Next problem"],hint:["Gợi ý thêm","Another hint"],easier:["Dễ hơn","Easier"],harder:["Khó hơn","Harder"],
  probe:["Thử bài tương tự","Try a similar problem"],back:["Quay lại bài gốc","Back to original"]} as const;
const shift=(n:number)=>levels[Math.max(0,Math.min(2,n-1))]!;
const count=(s:string)=>s.replace(/0/g,"").length;
const entryLevel=(p:Profile):Level=>p.goal==="foundation"||Number(p.grade||12)<=3?1:2;

// Score a distinct task once. Retrying, viewing help and changing difficulty
// cannot manufacture a streak of independently solved problems.
export function coach(p:Profile, round:Round|undefined, input:string, activity:string, en:boolean){
  if(!["plan","assess","practice","lesson"].includes(activity))return;
  const tr=(vi:string,eng:string)=>en?eng:vi;
  const skill=identify(input);
  const command=/^(bắt đầu|start|xem tổng kết|see summary)$/iu.test(input.trim())?"next":(Object.keys(commands) as Action[]).find(k=>commands[k].some(label=>label.toLowerCase()===input.trim().toLowerCase()));
  const title=(s:Skill)=>topics[s][en?1:0];
  const status=(r:Round)=>`${title(r.skill)} · ${tr("Mức","Level")} ${r.level} · ${r.completed+1}/${r.target}`;
  const problem=(r:Round)=>task(r.skill,r.level,r.draw,en);
  const worked=(r:Round)=>{
    const sample=task(r.skill,r.level,6+(r.draw+r.examples)%6,en);
    return tr("Ví dụ khác","Another example")+" · "+sample.question+" "+sample.reason+" → $"+tex(sample.answer)+"$.";
  };
  const target=activity==="assess"?3:Math.min(6,Math.floor(p.minutes/15)+(p.goal==="foundation"?1:2));
  const summary=(r:Round)=>{
    const result=tr(
      `Buổi này · Đúng ngay ${r.clean}/${r.target} bài không xin thêm gợi ý.`,
      `This session · ${r.clean}/${r.target} correct on the first try without extra hints.`);
    if(!r.review)return result+" "+tr("Hãy thử giải thích quy tắc.","Try explaining the rule.");
    const item=task(r.skill,r.review.level,r.review.draw,en);
    return [result,tr("Điểm cần ôn · ","Review · ")+item.hint,
      tr("Thử lại (không tính điểm) · ","Try again (unscored) · ")+item.question].join("\n");
  };
  const make=(r:Round,text:string,profile=p)=>({round:r,reply:text,profile});
  const start=(r:Round,lead:string)=>{
    const q=problem(r);
    const independent=activity==="assess" || (p.goal==="exam" && activity!=="lesson");
    const show=!independent && (activity==="lesson"||p.style==="example");
    const example=show?worked(r):"";
    const cue=independent||p.style==="brief"?"":q.hint;
    const instruction=r.skill==="probability"?tr("Nhập số, phân số hoặc phần trăm chính xác.","Enter an exact number, fraction or percentage."):
      tr("Nhập một số hoặc phân số.","Enter a number or fraction.");
    const previous=p.tracks[r.skill];
    const track={level:r.level,draw:(r.draw+1)%6,recent:previous?.recent??"",run:previous?.level===r.level?previous.run:0};
    const lesson=activity==="lesson"?rules[r.skill][en?1:0]:"";
    return make({...r,examples:Number(show)},[lead,status(r),lesson,example,q.question,cue,instruction].filter(Boolean).join("\n"),
      {...p,tracks:{...p.tracks,[r.skill]:track}});
  };
  if(skill){
    const saved=p.tracks[skill], level=saved?.level??entryLevel(p);
    const fresh:Round={skill,level,draw:saved?.draw??0,stage:"open",misses:0,helped:false,examples:0,completed:0,clean:0,target};
    const evidence=saved?.recent?tr(`Đúng lần đầu không xin thêm gợi ý ở ${count(saved.recent)}/${saved.recent.length} bài gần đây của chủ đề này.`,
      `First try without extra hints on ${count(saved.recent)}/${saved.recent.length} recent tasks in this topic.`):
      tr("Mức khởi đầu tạm chọn. Bạn có thể đổi mức.","This starting level is provisional. You can change it.");
    const goal=p.goal==="exam"?tr("Thử làm không xem gợi ý rồi tự kiểm tra.","Try unaided, then check your result."):
      p.goal==="practice"?tr("Luyện cùng kỹ năng với số liệu mới.","Repeat the skill with new values."):
      tr("Nói lại quy tắc trước khi tính.","Recall the rule before calculating.");
    if(activity!=="plan")return start(fresh,evidence+"\n"+goal);
    const warm=p.minutes/5, review=p.minutes/5;
    const cue=problem(fresh).hint;
    return make({...fresh,stage:"plan"},[
      `${title(skill)} · ${p.minutes} ${tr("phút","min")}`,evidence,
      tr(`Ôn ${warm} phút · ${cue}`,`Recall for ${warm} min · ${cue}`),
      tr(`Luyện ${p.minutes-warm-review} phút · ${target} bài từ mức ${level}. ${goal}`,
        `Practise for ${p.minutes-warm-review} min · ${target} tasks from level ${level}. ${goal}`),
      tr(`Kiểm tra ${review} phút · Làm lại câu cần hỗ trợ. Buổi sau thử hai câu mới không dùng gợi ý.`,
        `Review for ${review} min · Redo assisted items. Next time try two fresh tasks without hints.`)
    ].join("\n"));
  }
  if(!round)return;
  const r=round, key=r.skill;
  const track=p.tracks[key]??{level:r.level,recent:"",run:0,draw:r.draw};
  const retry=r.stage==="done" && r.completed===r.target?r.review:undefined;
  const current=retry??r;
  const original=task(key,current.level,current.draw,en);
  const resume=tr("Nhập lại đáp số bài gốc · ","Retry the original problem · ")+original.question;
  if(command==="probe" && r.stage==="open" && r.helped && r.probe===undefined){
    const probe=6+(r.draw+r.examples)%6;
    return make({...r,probe,examples:r.examples+1},tr("Thử với số khác (không tính điểm) · ","New values (unscored) · ")+task(key,r.level,probe,en).question);
  }
  const q=r.probe===undefined?original:task(key,r.level,r.probe,en);
  if(r.probe!==undefined && command && command!=="hint"){
    const back={...r};
    delete back.probe;
    return make(back,resume);
  }
  if(r.stage==="plan"||command==="next"||command==="easier"||command==="harder"){
    if(r.stage==="plan" && command!=="next")return make(r,tr("Chọn Bắt đầu để nhận bài đầu tiên.","Select Start to see your first problem."));
    if(r.stage==="open" && r.completed===r.target)return make({...r,stage:"done"},summary(r));
    if(r.stage==="open" && !r.misses && command==="next")return make(r,tr("Hãy thử trả lời hoặc chọn Gợi ý thêm.","Try an answer or choose Another hint.")+"\n"+q.question);
    const level=command==="easier"?shift(r.level-1):command==="harder"?shift(r.level+1):track.level;
    const reset=r.completed>=r.target;
    return start({skill:key,target:reset?target:r.target,stage:"open",misses:0,helped:false,examples:0,draw:track.draw,level,
      ...(!reset && r.evidence?{evidence:r.evidence}:{}),
      ...(!reset && r.review?{review:r.review}:{}),completed:reset?0:r.completed,clean:reset?0:r.clean},
      level===r.level?"":level>r.level?tr("Thử thêm một bước.","Try an extra step."):tr("Quay lại bước nền tảng.","Revisit a prerequisite."));
  }
  if(r.stage==="done" && !retry)return make(r,tr("Bài này đã chấm. Chọn Bài tiếp để luyện thêm.","Already marked. Choose Next problem to continue."));
  const hint=command==="hint"||/^(?:gợi ý(?: tiếp)?|hint|next hint|không biết|i don't know)$/iu.test(input);
  const findX=key==="linear" || (key==="quadratic" && (retry?.level??r.level)===3);
  const raw=input.trim().replace(findX?/^x\s*=\s*/i:key==="triangle"?/°$/:/^$/,"");
  const percent=key==="probability" && raw.endsWith("%");
  const parsed=readNumber(percent?raw.slice(0,-1):raw);
  const value=percent && parsed?exact(parsed.n,parsed.d*100n):parsed;
  const idea=!hint&&!value?(writtenIdea(input)??classifyIdea(input)):undefined;
  if(idea && relevant(idea,key,current.level)){
    return make({...r,helped:true},[tr("Cùng kiểm tra quy tắc em vừa nêu. ","Let's check that rule. ")+ruleReminder(idea,en),
      tr("Chưa tính điểm. Nhập đáp số cho bài này · ","Not scored. Enter the result for this problem · ")+q.question].join("\n"));
  }
  if(!hint&&!value)return make(r,tr("Chưa chấm. Nhập một số hoặc phân số có mẫu khác 0. Để hỏi đề riêng, chọn Trả lời câu hỏi.",
    "Not scored. Enter a number or a fraction with a nonzero denominator. For a separate problem choose Questions and answers.")+"\n"+q.question);
  const ok=!!value && same(value,q.answer);
  const feedback=tr("Đúng rồi. ","Correct. ")+q.reason+" → $"+tex(q.answer)+"$.";
  const pattern=value && attemptFeedback(key,current.level,r.probe??current.draw,value,q.answer,en);
  const cue=pattern?tr("Một khả năng · ","One possibility · ")+pattern.text:q.hint;
  if(r.probe!==undefined){
    if(!ok)return make(r,[hint?"":tr("Thử lại bài tương tự nhé.","Try the similar problem again."),cue,q.question].filter(Boolean).join("\n"));
    const back={...r};
    delete back.probe;
    return make(back,feedback+"\n"+resume);
  }
  if(retry){
    if(!ok)return make(r,[hint?"":tr("Chưa đúng. Thử lại nhé.","Not quite. Try again."),cue,resume].filter(Boolean).join("\n"));
    const done={...r};
    delete done.review;
    return make(done,feedback+"\n"+tr("Đã ôn lại. Kết quả buổi học giữ nguyên.","Review complete. Your session score is unchanged."));
  }
  const clean=ok&&!r.helped&&!r.misses;
  const first=!hint&&!r.misses;
  // Count at the same instant as the topic history, even when the learner
  // leaves a missed question for another level instead of retrying it.
  const scored:Round=first?{...r,completed:r.completed+1,clean:r.clean+Number(clean),
    ...(!clean?{review:{level:r.level,draw:r.draw}}:{})}:r;
  const run=clean?Math.max(0,track.run)+1:Math.min(0,track.run)-1;
  const adjusted=Math.abs(run)===2?shift(r.level+Math.sign(run)):r.level;
  const profile=first?{...p,tracks:{...p.tracks,[key]:{...track,level:adjusted,
    recent:(track.recent+(clean?"1":"0")).slice(-6),run:Math.abs(run)===2?0:run}}}:p;
  if(ok){
    const done={...scored,stage:"done" as const};
    const corrected=r.misses && r.evidence?.level===r.level && r.evidence.draw===r.draw;
    if(clean && r.evidence?.level===r.level)delete done.evidence;
    const next=profile.tracks[key]!.level;
    const reason=next>r.level?tr("Hai bài tự làm đúng liên tiếp. Tăng một mức.","Two consecutive unaided successes. Moving up one level."):
      next<r.level?tr("Hai bài liên tiếp cần hỗ trợ. Ôn lại mức trước.","Two tasks needed help. Review the previous level."):
      tr("Luyện tiếp cùng mức với số liệu khác.","Try new values at this level.");
    return make(done,[feedback,corrected?tr("Em đã sửa được bài này. Hãy thử lại với số khác.","You corrected this problem. Try the rule with new values."):"",
      done.completed===done.target?summary(done):"",reason].filter(Boolean).join("\n"),profile);
  }
  const repeated=!!pattern && r.evidence?.id===pattern.id && r.evidence.level===r.level && r.evidence.draw!==r.draw;
  const evidence=pattern?{id:pattern.id,level:r.level,draw:r.draw}:r.evidence;
  const lead=hint?"":repeated?tr("Hai bài khác nhau cho cùng một kiểu kết quả. Mình thử kiểm tra cách làm nhé.","Two different tasks show the same pattern. Let's check the method."):
    pattern?tr("Chưa đúng. Thử lại nhé.","Not quite. Try again."):tr("Chưa đúng. Chỉ từ đáp số này, mình chưa biết em vướng ở bước nào.","Not quite. This result alone doesn't tell me which step needs work.");
  const example=r.helped||hint?worked(r):"";
  return make({...scored,...(evidence?{evidence}:{}),helped:true,examples:r.examples+Number(!!example),misses:r.misses+Number(!hint)},
    [lead,cue,example,resume].filter(Boolean).join("\n"),profile);
}
