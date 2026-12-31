import {parseDoc,type Inline} from "./model.ts";

const escapes:Record<string,string>={"\\":"\\textbackslash{}","~":"\\textasciitilde{}","^":"\\textasciicircum{}"};
function inline(parts:Inline[]){
  return parts.map(p=>{
    if(p.kind==="math")return p.display?"\\["+p.tex+"\\]":"\\("+p.tex+"\\)";
    const plain=p.text.replace(/[\\{}$%&#_^~]/g,c=>escapes[c]??"\\"+c);
    if(p.kind==="bold")return "\\textbf{"+plain+"}";
    if(p.kind==="italic")return "\\textit{"+plain+"}";
    return plain;
  }).join("");
}

export function toLatex(source:string){
  const body=parseDoc(source).map(b=>{
    if(b.kind==="h")return "\\"+"sub".repeat(b.level-1)+"section*{"+inline(b.inlines)+"}";
    if(b.kind==="p")return b.lines.map(inline).join("\n\n");
    if(b.kind==="figure")return "[[Hình: "+b.description+"]]";
    const name=b.kind==="ul"?"itemize":"enumerate";
    return "\\begin{"+name+"}\n"+b.items.map(i=>"  \\item "+inline(i)).join("\n")+"\n\\end{"+name+"}";
  }).join("\n\n");
  return ["% !TeX program = xelatex","\\documentclass[12pt,a4paper]{article}",
    "\\usepackage{fontspec}","\\setmainfont{TeX Gyre Termes}","\\usepackage{amsmath,amssymb}",
    "\\usepackage[margin=2cm]{geometry}","\\setlength{\\parindent}{0pt}","\\setlength{\\parskip}{6pt}",
    "\\begin{document}",body,"\\end{document}",""].join("\n");
}

// Translate a small set of document commands to the existing preview model.
// Never execute the preamble, read included files or evaluate user macros.
export function latexPreview(source:string){
  const clean=source.replace(/\\\\|\\%|%.*$/gm,m=>m.startsWith("%")?"":m).replace(/\r\n?/g,"\n");
  const begin="\\begin{document}";
  const start=clean.indexOf(begin);
  const title=/\\title\{([^{}\n]*)\}/.exec(clean)?.[1]??"";
  const body=clean.slice(start<0?0:start+begin.length).split("\\end{document}")[0]??"";
  const slots:string[]=[];
  const math=(tex:string,display:boolean)=>{
    const mark=display?"$$":"$";
    return "\uE000"+(slots.push(mark+tex+mark)-1)+"\uE001";
  };
  let ordered=false;
  let n=0;
  return body.replace(/\\maketitle/g,()=>"# "+title+"\n").replace(/[\uE000\uE001]/g,"")
    .replace(/\\begin\{(align\*?|equation\*?|gather\*?)\}([\s\S]*?)\\end\{\1\}/g,(_,env:string,tex:string)=>{
      const name=env.startsWith("align")?"aligned":"gathered";
      return math(env.startsWith("equation")?tex:"\\begin{"+name+"}"+tex+"\\end{"+name+"}",true);
    })
    .replace(/\\\[([\s\S]*?)\\\]|\\\((.*?)\\\)|\$\$([\s\S]*?)\$\$|(?<!\\)\$([^$\n]+?)\$/g,
      (_,a,b,c,d)=>math(a??b??c??d,a!==undefined||c!==undefined))
    .replace(/\\(subsubsection|subsection|section|chapter)\*?\{([^{}]*)\}/g,(_,cmd:string,s:string)=>"\n"+(cmd==="subsection"?"##":cmd==="subsubsection"?"###":"#")+" "+s+"\n")
    .replace(/\\(?:begin|end)\{(enumerate|itemize)\}|(?:^[ \t]*)?\\item\b[ \t]*/gm,(_,env:string)=>{
      if(env){ordered=env==="enumerate";n=0;return "\n\n";}
      return "\n"+(ordered?String(++n)+". ":"- ");
    })
    .replace(/\\(textbf|emph|textit)\{([^{}]*)\}/g,(_,cmd:string,s:string)=>cmd==="textbf"?"**"+s+"**":"*"+s+"*")
    .replace(/\\\\|\\(?:newline|par)\b/g,"\n")
    .replace(/\\textbackslash\{\}/g,"\\").replace(/\\textasciitilde\{\}/g,"~").replace(/\\textasciicircum\{\}/g,"^")
    .replace(/\\([{}%&#_])/g,"$1").replace(/\\\$/g,"＄")
    .replace(/\n[ \t]*\n(?=(?:- |\d+\. ))/g,"\n")
    .replace(/\uE000(\d+)\uE001/g,(_,i)=>slots[Number(i)]??"").trim();
}
