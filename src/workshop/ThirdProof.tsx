import {useState} from "react";

export function ThirdProof({vi}:{vi:boolean}){
  const [count,set]=useState(1);
  const t=(v:string,e:string)=>vi?v:e;
  // A cube viewed from the common apex. Three opposite faces receive all
  // rays from O. Use a separate exploded view to expose the hidden faces.
  const xyz=(i:number)=>[i&1,(i>>1)&1,(i>>2)&1];
  const faces=[[1,3,7,5],[2,6,7,3],[4,5,7,6]];
  const colors=["#15877b","#e68d36","#9573c6"];
  return <details className="proofPanel">
    <summary>{t("Vì sao chia 3? Thử ghép khối","Why divide by three? Assemble a cube")}</summary>
    <div className="proofSteps">
      <svg className="proofDiagram" viewBox="0 0 340 222" role="img" aria-label={t("Ba hình chóp có chung đỉnh O và đáy là ba mặt đối diện trong lập phương","Three pyramids from O to the three opposite faces of a cube")}>
        {[false,true].map((apart,j)=>{
          const pos=(i:number,k=-1)=>{
            const [x,y,z]=xyz(i).map((v,a)=>v+(apart && k===a ? .42 : 0));
            return [80+j*171+49*(x!-y!),114+22*(x!+y!)-58*z!].join(",");
          };
          return <g key={j}>
            {!apart&&Array.from({length:8},(_,i)=>[1,2,4].map(bit=>(i&bit)?null:
              <path key={i+":"+bit} d={"M"+pos(i)+" L"+pos(i+bit)} stroke="currentColor" opacity=".45" strokeDasharray="4 3"/>))}
            {faces.slice(0,count).map((face,k)=><g key={k} stroke="currentColor" strokeWidth="1" fill={colors[k]}>
              <polygon points={face.map(i=>pos(i,k)).join(" ")} fillOpacity=".54"/>
              {face.map((i,l)=><polygon key={i} points={[0,i,face[(l+1)%4]!].map(id=>pos(id,k)).join(" ")} fillOpacity=".15"/>)}
            </g>)}
            {!apart&&<text x="75" y="108" fontSize="15" fill="currentColor">O</text>}
            <text x={80+j*171} y="207" textAnchor="middle" fill="currentColor" fontSize="14">{apart?t("Tách ra","Exploded"):t("Ghép lại","Assembled")}</text>
          </g>;
        })}
      </svg>
      <div className="proofNav">{[1,2,3].map(i=><button type="button" key={i} onClick={()=>set(i)} aria-pressed={count===i}>{i} / 3</button>)}</div>
      <p>{t("Chọn đỉnh O của lập phương cạnh a. Lấy từng mặt không chứa O làm đáy, nối bốn góc của nó với O. Đổi vai trò ba trục tọa độ sẽ biến mỗi khối chóp thành một khối khác bằng nó.",
        "Choose a vertex O of a cube of side a. Join O to the corners of each opposite face. Permuting coordinate axes maps these three pyramids onto one another.")}</p>
      {count>=2&&<p>{t("Tia từ O đi qua một điểm trong khối sẽ ra khỏi lập phương tại một trong ba mặt ấy. Nếu tia gặp cạnh chung thì điểm thuộc ranh giới. Vì vậy ba khối phủ kín lập phương và không chồng phần trong.",
        "Every ray from O through an interior point exits at an opposite face. Ties occur only on boundaries, so the pyramids fill the cube without interior overlap.")}</p>}
      {count===3&&<>
        <div className="proofFormula">3V = a³ ⇒ V = a² × a / 3</div>
        <p>{t("Để so với khối của bạn, chọn a = √B rồi kéo giãn hoặc nén theo chiều cao từ a đến h. Mỗi lát ngang giữ nguyên diện tích, độ dày nhân h/a. Thể tích mới là Bh/3.",
          "Take a = √B. Stretch the height from a to h. Horizontal sections keep their areas and thickness scales by h/a, giving Bh/3.")}</p>
        <p>{t("Ở cùng độ cao z, mọi hình chóp và hình nón có đáy diện tích B và chiều cao h đều có lát cắt diện tích B(1 − z/h)² do đồng dạng. Theo nguyên lý Cavalieri, chúng có cùng thể tích với hình chóp vừa tạo.",
          "By similarity, every pyramid or cone with base area B and height h has section area B(1 − z/h)² at height z. Cavalieri’s principle gives the same volume as the stretched pyramid.")}</p>
      </>}
    </div>
  </details>;
}
