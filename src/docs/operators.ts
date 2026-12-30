export const operatorGroups=[
  ["Số học","Arithmetic",[
    ["+","+","Cộng","Add"],["−","-","Trừ","Subtract"],["×","\\times","Nhân","Multiply"],["÷","\\div","Chia","Divide"],["±","\\pm","Cộng trừ","Plus or minus"],["·","\\cdot","Nhân chấm","Dot product"]]],
  ["So sánh","Comparison",[
    ["=","=","Bằng","Equal"],["≠","\\ne","Khác","Not equal"],["≈","\\approx","Xấp xỉ","Approximately equal"],["<","<","Nhỏ hơn","Less than"],[">",">","Lớn hơn","Greater than"],["≤","\\leq","Nhỏ hơn hoặc bằng","Less than or equal"],["≥","\\geq","Lớn hơn hoặc bằng","Greater than or equal"]]],
  ["Tập hợp","Sets",[
    ["∈","\\in","Thuộc","Element of"],["∉","\\notin","Không thuộc","Not an element of"],["⊆","\\subseteq","Tập con","Subset"],["∪","\\cup","Hợp","Union"],["∩","\\cap","Giao","Intersection"],["∖","\\setminus","Hiệu hai tập","Set difference"]]],
  ["Logic và hình học","Logic and geometry",[
    ["⇒","\\Rightarrow","Suy ra","Implies"],["⇔","\\Leftrightarrow","Tương đương","Equivalent"],["∧","\\land","Và","And"],["∨","\\lor","Hoặc","Or"],["∥","\\parallel","Song song","Parallel"],["⊥","\\perp","Vuông góc","Perpendicular"]]]
] as const;
