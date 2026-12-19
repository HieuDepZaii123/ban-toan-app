import { dot, fmt, green, ink, label, line, mint, plot, rust, sand, type Diagram } from "./plotTools.tsx";

export const algebraFigures: Record<string, Diagram> = {
  square: {
    label: ["Cạnh b", "Side b"], min: 2, max: 7, step: 1, start: 3,
    description: ["Giữ a = 5. Hai hình chữ nhật màu cam cùng có diện tích ab.", "With a = 5, each orange rectangle has area ab."],
    draw(b) {
      const a = 5, k = 112/(a+b), cut = a*k;
      return { art: <g transform="translate(104 23)">
        <rect width="112" height="112" fill={sand} stroke={ink}/>
        <rect width={cut} height={cut} fill={mint} stroke={ink}/>
        <rect x={cut} y={cut} width={112-cut} height={112-cut} fill="#fff" stroke={ink}/>
        {label([cut/2,-7],"a")}{label([56+cut/2,-7],"b")}
        {label([-12,cut/2+4],"a")}{label([-12,60+cut/2],"b")}
        {label([cut/2,cut/2+4],"a²",green)}{label([56+cut/2,60+cut/2],"b²")}
        {label([56+cut/2,cut/2+4],"ab",rust)}{label([cut/2,60+cut/2],"ab",rust)}
      </g>, result: "(5 + "+b+")² = 25 + "+(10*b)+" + "+b*b+" = "+(5+b)**2 };
    },
  },
  parabola: {
    label: ["Tung độ đỉnh k", "Vertex height k"], min: -4, max: 2, step: 1, start: -1,
    description: ["Dịch parabol theo phương đứng. Đếm các giao điểm với Ox khi k qua 0.", "Move the parabola up and count its intercepts as k crosses zero."],
    draw(k,lang) {
      const {pt,axes,curve} = plot(-1,5,-4.8,12);
      const roots = k<0?[2-Math.sqrt(-k),2+Math.sqrt(-k)]:k===0?[2]:[];
      return { art: <>{axes}{line(pt(2,-4.6),pt(2,12),ink,true,1)}
        {curve(x=>(x-2)**2+k)}
        {dot(pt(2,k),green)}{label([pt(2,k)[0]+10,pt(2,k)[1]+4],"I",green,"start")}
        {roots.map(x=><g key={x}>{dot(pt(x,0))}{label([pt(x,0)[0],pt(x,0)[1]-9],fmt(x,lang),rust)}</g>)}
        {label([154,13],"x = 2")}
      </>, result: "y = (x − 2)² "+(k<0?"− "+(-k):"+ "+k)+"   ·   "+roots.length+(lang==="vi"?" giao điểm":roots.length===1?" intercept":" intercepts") };
    },
  },
  amgm: {
    label: ["Cạnh a", "Side a"], min: 1, max: 13, step: 1, start: 7,
    description: ["Chu vi luôn là 28 cm. Diện tích lớn nhất khi hai cạnh bằng nhau.", "Perimeter stays at 28 cm. The square has the largest area."],
    draw(a) {
      const b=14-a, w=8*a, h=8*b;
      return { art: <><rect x={160-w/2} y={77-h/2} width={w} height={h} fill={mint} stroke={green} strokeWidth="2"/>
        {label([160,70-h/2],"a = "+a)}
        {label([170+w/2,81],"b = "+b,ink,"start")}
        {label([160,95+h/2],"S = "+a*b,rust)}
      </>, result: a+" × "+b+" = "+a*b+" cm²   ·   49 − "+a*b+" = "+(49-a*b)+" cm²" };
    },
  },
  exponential: {
    label: ["Số mũ x", "Exponent x"], min: -3, max: 3, step: 0.25, start: 2,
    description: ["Hàm 2ˣ tăng còn (1/2)ˣ giảm. Hai đồ thị gặp nhau tại (0, 1).", "The increasing and decreasing curves meet at (0, 1)."],
    draw(x,lang) {
      const {axes,curve,pt} = plot(-3,3,0,9);
      const up=2**x, down=2**(-x);
      return { art: <>{axes}{curve(t=>2**t)}{curve(t=>2**(-t),-3,3,rust,true)}
        {line(pt(x,0),pt(x,Math.max(up,down)),ink,true,1)}
        {dot(pt(x,up),green)}{dot(pt(x,down))}{label([252,32],"2ˣ",green)}
        {label([59,32],"(1/2)ˣ",rust)}{label([144,115],"1")}
      </>, result: "2ˣ ≈ "+fmt(up,lang,3)+"   ·   (1/2)ˣ ≈ "+fmt(down,lang,3) };
    },
  },
  stairs: {
    label: ["Số hàng n", "Rows n"], min: 2, max: 10, step: 1, start: 10,
    description: ["Mỗi hàng thêm 2 ghế. Hai hàng đối xứng trong dãy có cùng tổng.", "Add 2 seats per row. Paired rows have the same total."],
    draw(n) {
      const end=12+(n-1)*2;
      return { art: <>{Array.from({length:n},(_,i)=>{
        const y=77-(n-1)*6.8+i*13.6, k=12+2*i;
        return <g key={i}>{label([32,y+4],i+1)}{Array.from({length:k},(_,j)=>
          <circle key={j} cx={53+7.5*j} cy={y} r="2.75" fill={i===0 || i===n-1 ? rust:green}/>)}
          {label([293,y+4],k)}</g>;
      })}</>, result: "S = "+n+" × (12 + "+end+") / 2 = "+n*(12+end)/2 };
    },
  },
};
