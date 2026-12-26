import type { NoteBook } from "./types.ts";
import { note } from "./types.ts";

const R = String.raw;

/** Lời giải thích cho các bài mới của lớp 8 (lopNew08.ts). */
export const new08Notes: NoteBook = {
  "8/don-thuc-nhieu-bien": note(
    R`Đơn thức là một tích, nên có thể đổi chỗ và nhóm các thừa số: nhân hệ số với hệ số, và nhân các lũy thừa cùng cơ số bằng cách cộng số mũ. Cộng trừ chỉ làm được với các đơn thức đồng dạng, vì khi đó đặt được phần biến chung ra ngoài: $3x^2y+5x^2y=(3+5)x^2y$.`,
    R`Gộp hai đơn thức không đồng dạng, chẳng hạn viết $x^2y+xy^2=2x^2y^2$. Chỉ gộp được khi phần biến giống hệt nhau. Khi nhân, hay nhầm cộng hệ số hoặc nhân số mũ.`,
  ),
  "8/da-thuc-nhieu-bien": note(
    R`Đa thức là tổng các đơn thức, nên các quy tắc quen thuộc của số vẫn dùng được: giao hoán, kết hợp và bỏ ngoặc. Trừ một đa thức là cộng với đa thức đối của nó, tức là đổi dấu mọi hạng tử trong ngoặc.`,
    R`Chỉ đổi dấu hạng tử đầu tiên khi bỏ ngoặc có dấu trừ đứng trước. Chẳng hạn $-(x-3)=-x+3$, không phải $-x-3$.`,
  ),
  "8/nhan-da-thuc": note(
    R`Nhân đa thức dựa vào tính chất phân phối $a(b+c)=ab+ac$. Nhân hai đa thức là dùng tính chất này hai lần, nên phải có mọi tích của một hạng tử với một hạng tử. Chia cho đơn thức là phép ngược của nhân, nên chia được từng hạng tử.`,
    R`Bỏ sót các tích chéo khi nhân hai đa thức, hoặc sai dấu khi nhân với một hạng tử âm. Cần đếm đủ số tích: hai đa thức có $m$ và $n$ hạng tử thì có $m\cdot n$ tích.`,
  ),
  "8/pt-cong-tru": note(
    R`Phân thức cũng là phân số mà tử và mẫu là đa thức, nên chỉ cộng trừ được khi cùng mẫu. Quy đồng là nhân cả tử và mẫu với cùng một đa thức khác $0$, nên không làm đổi giá trị của phân thức.`,
    R`Cộng cả tử lẫn mẫu, chẳng hạn $\frac{1}{x}+\frac{1}{y}=\frac{2}{x+y}$, hoặc quên đổi dấu mọi hạng tử của tử khi trừ.`,
  ),
  "8/pt-nhan-chia": note(
    R`Phân thức nhân và chia theo đúng quy tắc của phân số vì chúng là phân số có tử và mẫu là đa thức. Chia cho một phân thức bằng nhân với nghịch đảo của nó, vì $\frac{A}{B}\cdot\frac{B}{A}=1$.`,
    R`Quên điều kiện: ngoài các mẫu, phân thức đứng sau dấu chia cũng phải khác $0$. Hay gạch nhầm các hạng tử trong một tổng, như gạch $x$ trong $\frac{x+2}{x}$, thay vì chỉ gạch nhân tử chung.`,
  ),
  "8/hinh-thang-can": note(
    R`Hai góc kề một đáy bằng nhau làm hình thang đối xứng qua đường trung trực của hai đáy. Phép đối xứng này đưa cạnh bên này sang cạnh bên kia và đường chéo này sang đường chéo kia, nên chúng bằng nhau.`,
    R`Nghĩ rằng hình thang có hai cạnh bên bằng nhau thì là hình thang cân. Hình bình hành cũng có hai cạnh bên bằng nhau nhưng các góc kề đáy không bằng nhau.`,
  ),
  "8/hinh-thoi-dau-hieu": note(
    R`Trong hình bình hành, hai đường chéo cắt nhau tại trung điểm. Nếu chúng vuông góc thì mỗi đường chéo là đường trung trực của đường chéo kia, nên $AB=AD$. Hình bình hành có hai cạnh kề bằng nhau thì cả bốn cạnh bằng nhau, tức là hình thoi.`,
    R`Kết luận một tứ giác là hình thoi chỉ vì hai đường chéo vuông góc. Phải có thêm điều kiện đó là hình bình hành, tức là hai đường chéo cắt nhau tại trung điểm mỗi đường.`,
  ),
  "8/hinh-vuong-dau-hieu": note(
    R`Hình vuông thỏa cả điều kiện của hình chữ nhật (bốn góc vuông) và của hình thoi (bốn cạnh bằng nhau). Vì vậy một hình chữ nhật chỉ cần thêm hai cạnh kề bằng nhau, và một hình thoi chỉ cần thêm một góc vuông, là thành hình vuông.`,
    R`Nhầm hai đường chéo vuông góc là dấu hiệu của hình vuông. Tính chất này mọi hình thoi đều có nên chưa đủ; cần thêm một góc vuông hoặc hai đường chéo bằng nhau.`,
  ),
  "8/dd-gg": note(
    R`Hai góc bằng nhau thì góc thứ ba cũng bằng nhau vì tổng ba góc của tam giác là $180^\circ$. Khi cả ba góc bằng nhau thì hai tam giác có cùng hình dạng, chỉ khác kích thước, nên các cạnh tương ứng tỉ lệ.`,
    R`Viết sai thứ tự các đỉnh nên lập sai tỉ số. Các đỉnh tương ứng là những đỉnh có góc bằng nhau, và các cạnh tương ứng là những cạnh đối diện với các góc bằng nhau.`,
  ),
  "8/dd-cgc": note(
    R`Hai cạnh kề một góc cùng với góc đó xác định hoàn toàn hình dạng của tam giác. Nếu hai cạnh tỉ lệ và góc xen giữa bằng nhau thì cạnh thứ ba cũng tỉ lệ với cùng tỉ số, nên hai tam giác đồng dạng.`,
    R`Dùng góc không xen giữa hai cạnh đã cho. Với hai cạnh tỉ lệ và một góc không xen giữa bằng nhau thì chưa kết luận được hai tam giác đồng dạng.`,
  ),
  "8/dd-ccc": note(
    R`Ba cạnh tỉ lệ nghĩa là tam giác này là bản phóng to hoặc thu nhỏ của tam giác kia theo một tỉ số cố định. Khi đó hình dạng giữ nguyên nên các góc tương ứng bằng nhau, và hai tam giác đồng dạng.`,
    R`Chỉ kiểm tra hai cặp cạnh rồi kết luận, hoặc ghép các cạnh không tương ứng. Nên sắp các cạnh của mỗi tam giác theo thứ tự từ nhỏ đến lớn rồi mới lập tỉ số, và phải đủ cả ba cặp.`,
  ),
  "8/dd-ung-dung": note(
    R`Tia nắng mặt trời coi như song song nên cùng một lúc, các vật thẳng đứng và bóng của chúng tạo thành các tam giác vuông có góc nhọn bằng nhau. Các tam giác đó đồng dạng nên chiều cao tỉ lệ với độ dài bóng.`,
    R`Lập tỉ lệ sai cặp cạnh tương ứng, chẳng hạn nhân chiều cao với bóng thay vì lập tỉ số. Chiều cao phải so với chiều cao và bóng phải so với bóng.`,
  ),
  "8/thu-thap-phan-loai": note(
    R`Kết luận về cả một nhóm lớn chỉ đáng tin khi mẫu đủ lớn và mỗi bộ phận của nhóm đều có cơ hội được chọn. Phân loại dữ liệu giúp ta chọn đúng phép tính và cách biểu diễn.`,
    R`Chỉ khảo sát một nhóm quen biết hoặc cùng sở thích rồi kết luận cho cả tập thể. Cũng hay nhầm số hiệu, số báo danh với dữ liệu số thật: cộng chúng lại không có ý nghĩa.`,
  ),
  "8/bieu-do-cot-kep": note(
    R`Hai cột cạnh nhau cùng đo theo một trục nên so sánh trực tiếp bằng chiều cao. Mỗi giá trị đọc từ đỉnh cột trên trục tung, nên tổng, hiệu và tỉ lệ đều được tính từ chính các số này.`,
    R`Chỉ so sánh một cột rồi kết luận cho cả nhóm, hoặc đọc sai giá trị vì không nhìn đơn vị và chia vạch trên trục.`,
  ),
  "8/bieu-do-doan-thang": note(
    R`Mỗi điểm cho giá trị tại một mốc thời gian, đoạn nối hai điểm liên tiếp cho thấy xu hướng giữa hai mốc. Hiệu hai giá trị liên tiếp là mức tăng hoặc giảm, và đoạn càng dốc thì thay đổi càng nhanh.`,
    R`Tính phần trăm tăng giảm so với giá trị sau thay vì giá trị trước. Chẳng hạn từ $50$ lên $60$ là tăng $\frac{10}{50}=20\%$, không phải $\frac{10}{60}$.`,
  ),
  "8/bieu-do-hinh-quat": note(
    R`Cả hình tròn ứng với toàn bộ dữ liệu, nên các phần trăm cộng lại bằng $100\%$ và các góc ở tâm cộng lại bằng $360^\circ$. Góc của mỗi hình quạt tỉ lệ thuận với phần trăm của nó.`,
    R`Đọc hình quạt như số lượng thay vì tỉ lệ, rồi so sánh hai biểu đồ có tổng khác nhau. Cũng hay quên $1\%$ ứng với $3{,}6^\circ$ chứ không phải $1^\circ$.`,
  ),
  "8/chon-bieu-do": note(
    R`Độ cao cột giúp so sánh, hướng đoạn thẳng cho thấy xu hướng, góc hình quạt cho thấy tỉ lệ trong tổng. Chọn đúng biểu đồ thì điều muốn nói hiện ra rõ và ít gây hiểu nhầm.`,
    R`Chọn biểu đồ theo vẻ đẹp thay vì mục đích, chẳng hạn dùng hình quạt cho số liệu theo thời gian, hoặc nối đoạn thẳng giữa các nhóm rời rạc, vì đoạn nối khi đó không có ý nghĩa.`,
  ),
};
