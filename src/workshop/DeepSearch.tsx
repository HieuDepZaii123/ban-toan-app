import {useRef,useState,useLayoutEffect} from "react";
import type {Named,FigureLink} from "./linkedFigures.ts";
import type {Relation} from "./symbolic.ts";
import type {Auxiliary} from "./auxiliary.ts";
import type {FirstMove} from "./bridgeSearch.ts";
import {useLang} from "../ui/useLang.ts";

export function DeepSearch({kind,path,links,depth,accept}:{
  kind:Relation;path:Named[];links:FigureLink[];depth:number;accept:(proof:Auxiliary)=>void
}){
  const vi=useLang()==="vi";
  const t=(v:string,e:string)=>vi?v:e;
  const worker=useRef<Worker|null>(null);
  const [phase,set]=useState("idle");
  const [move,pick]=useState<FirstMove>("auto");
  const [progress,show]=useState({depth,tested:0});
  function stop(){
    worker.current?.terminate();
    worker.current=null;
  }
  useLayoutEffect(()=>{
    set(current=>current==="running"||current==="paused"?"idle":current);
    return stop;
  },[]);
  function start(){
    stop();
    set("running");
    const startDepth=move==="auto"?depth:1;
    show({depth:startDepth,tested:0});
    try{
      const w=new Worker(new URL("./deep.worker.ts",import.meta.url),{type:"module"});
      worker.current=w;
      w.onmessage=({data})=>{
        if(worker.current!==w)return;
        if(data.tested)show({depth:data.depth,tested:data.tested});
        if(data.proof)accept(data.proof);
        set(data.phase);
        if(data.phase==="found"||data.phase==="empty")stop();
      };
      w.onerror=()=>{if(worker.current===w){stop();set("error")}};
      w.postMessage({kind,path,links,depth:startDepth,move});
    }catch{stop();set("error")}
  }
  const busy=phase==="running";
  const active=busy||phase==="paused";
  return <div>
    <label>{t("Bước dựng đầu tiên","First construction")}{" "}
      <select disabled={active} value={move} onChange={e=>{pick(e.target.value as FirstMove);set("idle")}}>
        <option value="auto">{t("Tự động","Automatic")}</option>
        <option value="mirror">{t("Đối xứng trục","Line reflection")}</option>
        <option value="parallelLine">{t("Tịnh tiến","Translation")}</option>
      </select>
    </label>{" "}
    {active?<div className="read-switch">
      <button type="button" onClick={()=>{
        if(!worker.current){start();return;}
        worker.current.postMessage(busy?"pause":"resume");
        set(busy?"paused":"running");
      }}>{busy?t("Tạm dừng","Pause"):t("Tiếp tục tìm","Resume search")}</button>
      <button type="button" onClick={()=>{stop();set("idle")}}>{t("Dừng tìm","Stop search")}</button>
    </div>:phase!=="found" && <button type="button" onClick={start}>{t("Tìm sâu đường phụ","Deep auxiliary search")}</button>}
    {active && <p>{t("Số điểm phụ","Auxiliary points")} · {progress.depth} · {progress.tested} {t("phương án đã xét","candidates examined")}</p>}
    <small aria-live="polite">{phase==="error"?t("Không thể chạy tìm kiếm nền.","Background search unavailable."):
      phase==="empty"?t("Chưa tìm thấy lời giải.","No proof found."):
      phase==="found"?t("Đã tìm thấy chứng minh bên dưới.","Proof found below."):
      phase==="paused"?t("Đã tạm dừng. Có thể tiếp tục từ đây.","Paused. Resume from here."):
      t("Tự tạm dừng sau mỗi lượt 10 giây.","Pauses after each 10-second round.")}</small>
  </div>;
}
