import { bai } from "./make.ts";
import type { TopicNangCao } from "./types.ts";

const R = String.raw;

export const comboNangCao: TopicNangCao = {
  id: "combo",
  huong: [
    {
      name: "Đếm phần bù khi điều kiện có chữ ít nhất",
      dauHieu: "Đề có cụm ít nhất một, có mặt, không phải tất cả, khi đếm trực tiếp phải chia nhiều trường hợp.",
      buoc: [
        "Đếm tất cả các cách khi bỏ điều kiện.",
        "Đếm các cách vi phạm điều kiện, thường chỉ một trường hợp.",
        "Lấy hiệu hai số.",
        "Kiểm bằng cách đếm trực tiếp theo trường hợp nếu số trường hợp ít.",
      ],
      bay: "Trừ nhầm, đếm phần bù theo một tập khác với tập ban đầu, chẳng hạn quên điều kiện chữ số đầu khác không.",
      ungDung: "Tính số mật khẩu có ít nhất một chữ số hay số đội hình có ít nhất một thành viên nữ.",
      kyNang: "Nhìn bài từ phía ngược lại khi phía thuận phải chia nhiều trường hợp.",
      bai: [
        bai(4,
          R`Có bao nhiêu số tự nhiên có bốn chữ số đôi một khác nhau và có ít nhất một chữ số lẻ?`,
          R`Đếm mọi số bốn chữ số khác nhau, trừ các số chỉ có chữ số chẵn.`,
          R`Có $4440$ số.`,
          [
            [R`Số có bốn chữ số khác nhau là $9\cdot 9\cdot 8\cdot 7=4536$.`, "Chữ số đầu có chín cách vì khác không, các vị trí sau còn chín, tám, bảy cách."],
            [R`Số chỉ dùng các chữ số chẵn $0,2,4,6,8$ là $4\cdot 4\cdot 3\cdot 2=96$.`, "Chữ số đầu chọn trong bốn chữ số chẵn khác không."],
            [R`Vậy có $4536-96=4440$ số thỏa đề.`, "Phần bù của ít nhất một chữ số lẻ là không có chữ số lẻ nào."],
          ],
          [["9*9*8*7-4*4*3*2", "4440"]]),
        bai(4,
          R`Chọn $4$ người từ $6$ nam và $4$ nữ. Có bao nhiêu cách chọn có ít nhất một nữ?`,
          R`Lấy tổng số cách chọn trừ số cách chọn toàn nam.`,
          R`Có $195$ cách.`,
          [
            [R`Tổng số cách là $\binom{10}{4}=210$, số cách toàn nam là $\binom{6}{4}=15$.`, "Chọn không thứ tự nên dùng tổ hợp."],
            [R`Vậy có $210-15=195$ cách. Đếm trực tiếp theo số nữ được $80+90+24+1=195$.`, "Hai cách đếm khác nhau cho cùng kết quả."],
          ],
          [["binomial(10,4)-binomial(6,4)", "summation(binomial(4,k)*binomial(6,4-k), (k, 1, 4))"]]),
      ],
    },
    {
      name: "Xếp vào khe trống và chia vách ngăn",
      dauHieu: "Đề có điều kiện không đứng cạnh nhau, hoặc chia đồ vật giống nhau cho nhiều người với số tối thiểu cho mỗi người.",
      buoc: [
        "Với điều kiện không cạnh nhau: xếp nhóm tự do trước, rồi chọn khe trống giữa họ cho nhóm bị ràng buộc.",
        R`Với đồ vật giống nhau: mô hình hóa thành nghiệm nguyên không âm của $x_1+\cdots+x_k=n$, có $\binom{n+k-1}{k-1}$ nghiệm.`,
        "Nếu mỗi người được ít nhất một số lượng, đổi biến để đưa về nghiệm không âm.",
        "Kiểm bằng một trường hợp nhỏ đếm tay.",
      ],
      bay: "Coi đồ vật giống nhau như khác nhau, hoặc quên khe ở hai đầu hàng.",
      ungDung: "Xếp chỗ ngồi giãn cách, chia ngân sách thành các phần nguyên cho nhiều hạng mục, phân ca trực.",
      kyNang: "Biến một ràng buộc khó thành một mô hình đếm quen thuộc.",
      bai: [
        bai(5,
          R`Xếp $5$ nam và $3$ nữ thành một hàng sao cho không có hai nữ đứng cạnh nhau. Có bao nhiêu cách?`,
          R`Xếp $5$ nam trước tạo ra $6$ khe, rồi chọn $3$ khe có thứ tự cho $3$ nữ.`,
          R`Có $14400$ cách.`,
          [
            [R`Xếp nam có $5!=120$ cách, tạo ra $6$ khe kể cả hai đầu.`, "Mỗi nữ đứng ở một khe khác nhau thì không có hai nữ cạnh nhau."],
            [R`Chọn $3$ khe và xếp nữ vào có $\binom{6}{3}\cdot 3!=120$ cách, tổng cộng $120\cdot 120=14400$.`, "Quy tắc nhân cho hai giai đoạn độc lập."],
          ],
          [["factorial(5)*binomial(6,3)*factorial(3)", "14400"]]),
        bai(4,
          R`Chia $12$ cái kẹo giống nhau cho $3$ bạn, mỗi bạn ít nhất $2$ cái. Có bao nhiêu cách?`,
          R`Đặt $y_i=x_i-2\ge 0$, đưa về $y_1+y_2+y_3=6$.`,
          R`Có $28$ cách.`,
          [
            [R`Phát trước mỗi bạn $2$ cái, còn $6$ cái chia tự do, tức $y_1+y_2+y_3=6$ với $y_i\ge 0$.`, "Đổi biến đưa điều kiện ít nhất hai về điều kiện không âm."],
            [R`Số nghiệm là $\binom{6+2}{2}=28$.`, "Xếp sáu kẹo và hai vách ngăn thành một hàng tám vị trí."],
          ],
          [["binomial(8,2)", "summation(7-x, (x, 0, 6))"]]),
      ],
    },
  ],
};
