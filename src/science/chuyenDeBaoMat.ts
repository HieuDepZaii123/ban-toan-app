/**
 * Chuyên đề an ninh mạng: phần toán đứng sau bảo mật. Số học đồng dư và thuật toán Euclid mở rộng,
 * định lý Fermat nhỏ và Euler, RSA và Diffie–Hellman với số nhỏ, hàm băm và nghịch lý ngày sinh,
 * độ mạnh mật khẩu, mật mã cổ điển và phân tích tần suất. Mục đích là hiểu để tự bảo vệ: các số đều
 * nhỏ để tính tay, không phải công cụ tấn công.
 */
import type { ChuyenDe } from "./chuyenDe.ts";

const R = String.raw;

export const baoMat: ChuyenDe[] = [
  {
    id: "dong-du-euclid",
    area: "thuat-toan",
    title: ["An ninh mạng: số học đồng dư và thuật toán Euclid mở rộng", "Cybersecurity: modular arithmetic and the extended Euclidean algorithm"],
    giaiThich: {
      vi: [
        R`Mật mã hiện đại tính trên "đồng hồ" có $n$ vạch: chỉ giữ số dư khi chia cho $n$. Ta viết $a\equiv b\pmod n$ khi $n$ chia hết $a-b$. Phép cộng, trừ, nhân giữ được đồng dư, nên có thể lấy số dư ở mỗi bước để số không bao giờ quá lớn: $(a\cdot b)\bmod n=\big((a\bmod n)(b\bmod n)\big)\bmod n$.`,
        R`Thuật toán Euclid tìm ước chung lớn nhất bằng cách thay cặp $(a,b)$ bằng $(b,\,a\bmod b)$ cho đến khi số dư bằng $0$. Ví dụ $\gcd(240,46)$: $240=5\cdot 46+10$, $46=4\cdot 10+6$, $10=1\cdot 6+4$, $6=1\cdot 4+2$, $4=2\cdot 2$, nên $\gcd=2$. Số bước chỉ cỡ số chữ số của $a$, nên máy tính làm rất nhanh với số hàng trăm chữ số.`,
        R`Đi ngược các bước, ta viết được $\gcd(a,b)=ax+by$ (đẳng thức Bézout). Ở ví dụ, $2=240\cdot(-9)+46\cdot 47$. Khi $\gcd(a,n)=1$, đẳng thức $ax+ny=1$ cho $ax\equiv 1\pmod n$, tức $x$ là nghịch đảo của $a$ theo mô-đun $n$. Ví dụ $7\cdot 23=161=4\cdot 40+1$, nên nghịch đảo của $7$ theo mô-đun $40$ là $23$.`,
        R`Nghịch đảo chỉ tồn tại khi $\gcd(a,n)=1$. Đây là chìa khóa của RSA: khóa bí mật chính là một nghịch đảo theo mô-đun, và ai không biết cách phân tích $n$ thì không tìm được mô-đun đúng để tính nó.`,
      ],
      en: [
        R`Modern cryptography computes on a "clock" with $n$ marks: only the remainder after dividing by $n$ is kept. We write $a\equiv b\pmod n$ when $n$ divides $a-b$. Addition, subtraction and multiplication respect congruence, so remainders can be taken at every step and numbers never grow too large: $(a\cdot b)\bmod n=\big((a\bmod n)(b\bmod n)\big)\bmod n$.`,
        R`The Euclidean algorithm finds the greatest common divisor by replacing $(a,b)$ with $(b,\,a\bmod b)$ until the remainder is $0$. For $\gcd(240,46)$: $240=5\cdot 46+10$, $46=4\cdot 10+6$, $10=1\cdot 6+4$, $6=1\cdot 4+2$, $4=2\cdot 2$, so the gcd is $2$. The number of steps is about the number of digits of $a$, so computers do it quickly even for numbers with hundreds of digits.`,
        R`Running the steps backwards writes $\gcd(a,b)=ax+by$ (Bezout's identity). Here $2=240\cdot(-9)+46\cdot 47$. When $\gcd(a,n)=1$, the identity $ax+ny=1$ gives $ax\equiv 1\pmod n$, so $x$ is the inverse of $a$ modulo $n$. For example $7\cdot 23=161=4\cdot 40+1$, so the inverse of $7$ modulo $40$ is $23$.`,
        R`An inverse exists only when $\gcd(a,n)=1$. This is the key to RSA: the private key is exactly a modular inverse, and anyone who cannot factor $n$ cannot find the right modulus to compute it.`,
      ],
    },
    ungDung: [
      "Mọi kết nối HTTPS, chữ ký số và ví điện tử đều chạy phép tính đồng dư; mã kiểm tra ở số căn cước, mã vạch và số tài khoản cũng dùng phép chia lấy dư để bắt lỗi gõ nhầm.",
      "Every HTTPS connection, digital signature and e-wallet runs modular arithmetic; check digits on ID numbers, barcodes and account numbers also use remainders to catch typing mistakes.",
    ],
    kyNang: [
      "Rút gọn phép tính bằng số dư, chạy thuật toán Euclid bằng tay, truy ngược để có hệ số Bézout và tìm nghịch đảo theo mô-đun.",
      "Shrink a computation with remainders, run the Euclidean algorithm by hand, back-substitute for Bezout coefficients and find a modular inverse.",
    ],
    luyen: [
      {
        q: "Dùng thuật toán Euclid mở rộng, tìm nghịch đảo của 17 theo mô-đun 3120.",
        qEn: "Use the extended Euclidean algorithm to find the inverse of 17 modulo 3120.",
        answer: R`Nghịch đảo là $2753$: $17\cdot 2753\equiv 1\pmod{3120}$.`,
        answerEn: R`The inverse is $2753$: $17\cdot 2753\equiv 1\pmod{3120}$.`,
        steps: [
          R`Chia liên tiếp: $3120=183\cdot 17+9$, $17=1\cdot 9+8$, $9=1\cdot 8+1$, nên $\gcd(17,3120)=1$ và nghịch đảo tồn tại.`,
          R`Truy ngược: $1=9-8=9-(17-9)=2\cdot 9-17=2(3120-183\cdot 17)-17=2\cdot 3120-367\cdot 17$.`,
          R`Vậy $17\cdot(-367)\equiv 1\pmod{3120}$, và $-367+3120=2753$. Thử lại: $17\cdot 2753=46801=15\cdot 3120+1$.`,
        ],
        stepsEn: [
          R`Divide repeatedly: $3120=183\cdot 17+9$, $17=1\cdot 9+8$, $9=1\cdot 8+1$, so $\gcd(17,3120)=1$ and an inverse exists.`,
          R`Back-substitute: $1=9-8=9-(17-9)=2\cdot 9-17=2(3120-183\cdot 17)-17=2\cdot 3120-367\cdot 17$.`,
          R`So $17\cdot(-367)\equiv 1\pmod{3120}$, and $-367+3120=2753$. Check: $17\cdot 2753=46801=15\cdot 3120+1$.`,
        ],
        checks: [
          { expr: "2*3120 - 367*17", expect: "1" },
          { expr: "Mod(17*2753, 3120)", expect: "1" },
          { expr: "mod_inverse(17, 3120)", expect: "2753" },
        ],
      },
      {
        q: "Tìm ước chung lớn nhất của 252 và 198, rồi viết nó dưới dạng 252x + 198y với x, y nguyên.",
        qEn: "Find the greatest common divisor of 252 and 198, then write it as 252x + 198y with integers x, y.",
        answer: R`Ước chung lớn nhất là $18=252\cdot 4+198\cdot(-5)$.`,
        answerEn: R`The gcd is $18=252\cdot 4+198\cdot(-5)$.`,
        steps: [
          R`$252=1\cdot 198+54$, $198=3\cdot 54+36$, $54=1\cdot 36+18$, $36=2\cdot 18$, nên $\gcd=18$.`,
          R`Truy ngược: $18=54-36=54-(198-3\cdot 54)=4\cdot 54-198=4(252-198)-198=4\cdot 252-5\cdot 198$.`,
        ],
        stepsEn: [
          R`$252=1\cdot 198+54$, $198=3\cdot 54+36$, $54=1\cdot 36+18$, $36=2\cdot 18$, so the gcd is $18$.`,
          R`Back-substitute: $18=54-36=54-(198-3\cdot 54)=4\cdot 54-198=4(252-198)-198=4\cdot 252-5\cdot 198$.`,
        ],
        checks: [
          { expr: "igcd(252, 198)", expect: "18" },
          { expr: "252*4 + 198*(-5)", expect: "18" },
        ],
      },
    ],
  },
  {
    id: "fermat-euler",
    area: "thuat-toan",
    title: ["An ninh mạng: định lý Fermat nhỏ, định lý Euler và lũy thừa nhanh", "Cybersecurity: Fermat's little theorem, Euler's theorem and fast powers"],
    giaiThich: {
      vi: [
        R`Định lý Fermat nhỏ: nếu $p$ là số nguyên tố và $p$ không chia hết $a$ thì $a^{p-1}\equiv 1\pmod p$. Lý do: nhân các số $1,2,\dots,p-1$ với $a$ rồi lấy dư chỉ hoán vị chúng, nên tích không đổi: $a^{p-1}(p-1)!\equiv(p-1)!$, và chia được cho $(p-1)!$ vì nó nguyên tố cùng nhau với $p$.`,
        R`Định lý Euler mở rộng cho mọi $n$: nếu $\gcd(a,n)=1$ thì $a^{\varphi(n)}\equiv 1\pmod n$, với $\varphi(n)$ là số các số từ $1$ đến $n$ nguyên tố cùng nhau với $n$. Khi $n=pq$ với $p,q$ nguyên tố khác nhau, $\varphi(n)=(p-1)(q-1)$. Ví dụ $\varphi(55)=4\cdot 10=40$.`,
        R`Nhờ vậy số mũ có thể rút gọn theo mô-đun $p-1$ (hoặc $\varphi(n)$). Tính $3^{100}\bmod 7$: $3^6\equiv 1$, $100=6\cdot 16+4$, nên $3^{100}\equiv 3^4=81\equiv 4\pmod 7$.`,
        R`Máy tính lũy thừa theo mô-đun bằng bình phương liên tiếp: viết số mũ ở hệ nhị phân, bình phương rồi lấy dư ở mỗi bước. Số mũ có $k$ chữ số nhị phân chỉ cần khoảng $2k$ phép nhân, nên lũy thừa với số mũ $2048$ bit vẫn xong trong chớp mắt, trong khi việc đi ngược (logarit rời rạc, phân tích thừa số) thì rất chậm. Bảo mật dựa trên khoảng cách này.`,
      ],
      en: [
        R`Fermat's little theorem: if $p$ is prime and $p$ does not divide $a$, then $a^{p-1}\equiv 1\pmod p$. Reason: multiplying $1,2,\dots,p-1$ by $a$ and reducing only permutes them, so the product is unchanged: $a^{p-1}(p-1)!\equiv(p-1)!$, and we may cancel $(p-1)!$ because it is coprime to $p$.`,
        R`Euler's theorem covers every $n$: if $\gcd(a,n)=1$ then $a^{\varphi(n)}\equiv 1\pmod n$, where $\varphi(n)$ counts the numbers from $1$ to $n$ coprime to $n$. When $n=pq$ for distinct primes $p,q$, $\varphi(n)=(p-1)(q-1)$. For example $\varphi(55)=4\cdot 10=40$.`,
        R`So exponents can be reduced modulo $p-1$ (or $\varphi(n)$). To find $3^{100}\bmod 7$: $3^6\equiv 1$ and $100=6\cdot 16+4$, so $3^{100}\equiv 3^4=81\equiv 4\pmod 7$.`,
        R`Computers raise to a power modulo $n$ by repeated squaring: write the exponent in binary, square and reduce at each step. An exponent with $k$ binary digits needs only about $2k$ multiplications, so a $2048$-bit exponent takes an instant, while going backwards (discrete logarithms, factoring) is very slow. Security rests on this gap.`,
      ],
    },
    ungDung: [
      "Đây là lý do mã hóa và giải mã RSA khớp nhau, là cách thư viện mật mã kiểm nhanh một số có phải số nguyên tố hay không, và là cách điện thoại tính lũy thừa với số mũ rất lớn mà không treo máy.",
      "This is why RSA encryption and decryption undo each other, how crypto libraries quickly test whether a number is prime, and how a phone computes huge powers without freezing.",
    ],
    kyNang: [
      "Rút gọn số mũ bằng định lý Fermat và Euler, tính hàm phi Euler, và lập bảng bình phương liên tiếp.",
      "Reduce exponents with Fermat's and Euler's theorems, compute Euler's phi function and build a repeated-squaring table.",
    ],
    luyen: [
      {
        q: "Tính số dư của 2 mũ 1000 khi chia cho 13.",
        qEn: "Find the remainder of 2 to the power 1000 when divided by 13.",
        answer: R`Số dư là $3$.`,
        answerEn: R`The remainder is $3$.`,
        steps: [
          R`$13$ là số nguyên tố và không chia hết $2$, nên theo Fermat $2^{12}\equiv 1\pmod{13}$.`,
          R`$1000=12\cdot 83+4$, nên $2^{1000}=(2^{12})^{83}\cdot 2^4\equiv 16\equiv 3\pmod{13}$.`,
        ],
        stepsEn: [
          R`$13$ is prime and does not divide $2$, so by Fermat $2^{12}\equiv 1\pmod{13}$.`,
          R`$1000=12\cdot 83+4$, so $2^{1000}=(2^{12})^{83}\cdot 2^4\equiv 16\equiv 3\pmod{13}$.`,
        ],
        checks: [
          { expr: "Mod(2**12, 13)", expect: "1" },
          { expr: "12*83 + 4", expect: "1000" },
          { expr: "Mod(2**1000, 13)", expect: "3" },
        ],
      },
      {
        q: "Tính φ(77), rồi tìm số dư của 5 mũ 242 khi chia cho 77.",
        qEn: "Compute φ(77), then find the remainder of 5 to the power 242 when divided by 77.",
        answer: R`$\varphi(77)=60$ và $5^{242}\equiv 25\pmod{77}$.`,
        answerEn: R`$\varphi(77)=60$ and $5^{242}\equiv 25\pmod{77}$.`,
        steps: [
          R`$77=7\cdot 11$, nên $\varphi(77)=6\cdot 10=60$. Vì $\gcd(5,77)=1$, theo Euler $5^{60}\equiv 1\pmod{77}$.`,
          R`$242=60\cdot 4+2$, nên $5^{242}\equiv 5^2=25\pmod{77}$.`,
        ],
        stepsEn: [
          R`$77=7\cdot 11$, so $\varphi(77)=6\cdot 10=60$. Since $\gcd(5,77)=1$, Euler gives $5^{60}\equiv 1\pmod{77}$.`,
          R`$242=60\cdot 4+2$, so $5^{242}\equiv 5^2=25\pmod{77}$.`,
        ],
        checks: [
          { expr: "totient(77)", expect: "60" },
          { expr: "Mod(5**60, 77)", expect: "1" },
          { expr: "Mod(5**242, 77)", expect: "25" },
        ],
      },
    ],
  },
  {
    id: "rsa-diffie-hellman",
    area: "thuat-toan",
    title: ["An ninh mạng: RSA và trao đổi khóa Diffie–Hellman với số nhỏ", "Cybersecurity: RSA and Diffie–Hellman key exchange with small numbers"],
    lab: "rsa",
    giaiThich: {
      vi: [
        R`RSA tạo khóa như sau: chọn hai số nguyên tố $p,q$, đặt $n=pq$ và $\varphi=(p-1)(q-1)$; chọn $e$ với $\gcd(e,\varphi)=1$; tính $d\equiv e^{-1}\pmod\varphi$. Khóa công khai là $(n,e)$, khóa bí mật là $d$. Mã hóa $c=m^e\bmod n$, giải mã $m=c^d\bmod n$. Hai bước khớp nhau vì $ed=1+k\varphi$ nên $m^{ed}=m\cdot(m^{\varphi})^k\equiv m$ theo định lý Euler.`,
        R`Ví dụ nhỏ: $p=5$, $q=11$, $n=55$, $\varphi=40$, $e=7$, $d=23$ (vì $7\cdot 23=161\equiv 1\pmod{40}$). Gửi $m=2$: $c=2^7=128\equiv 18\pmod{55}$. Người nhận tính $18^{23}\bmod 55=2$. Ai cũng biết $n=55$ và $e=7$, nhưng muốn có $d$ thì phải biết $\varphi$, tức phải phân tích $55=5\cdot 11$. Với $n$ dài $2048$ bit, chưa ai làm được việc đó.`,
        R`Diffie–Hellman giúp hai người thống nhất một khóa chung qua kênh bị nghe lén. Công khai số nguyên tố $p$ và cơ sở $g$. An chọn bí mật $a$, gửi $A=g^a\bmod p$; Bình chọn bí mật $b$, gửi $B=g^b\bmod p$. Cả hai tính được cùng một khóa $K=B^a=A^b=g^{ab}\bmod p$. Với $p=23$, $g=5$, $a=6$, $b=15$: $A=8$, $B=19$, $K=19^6\bmod 23=8^{15}\bmod 23=2$.`,
        R`Kẻ nghe lén thấy $p,g,A,B$ nhưng phải giải logarit rời rạc ($g^x\equiv A$) mới có $a$. Vì vậy số phải rất lớn, và Diffie–Hellman thật luôn đi kèm chữ ký hoặc chứng chỉ: nếu không, kẻ đứng giữa có thể giả làm An với Bình và giả làm Bình với An. Ổ khóa trên trình duyệt là dấu hiệu chứng chỉ đã được kiểm.`,
      ],
      en: [
        R`RSA keys are made like this: pick primes $p,q$, set $n=pq$ and $\varphi=(p-1)(q-1)$; choose $e$ with $\gcd(e,\varphi)=1$; compute $d\equiv e^{-1}\pmod\varphi$. The public key is $(n,e)$ and the private key is $d$. Encrypt with $c=m^e\bmod n$ and decrypt with $m=c^d\bmod n$. They undo each other because $ed=1+k\varphi$, so $m^{ed}=m\cdot(m^{\varphi})^k\equiv m$ by Euler's theorem.`,
        R`A small example: $p=5$, $q=11$, $n=55$, $\varphi=40$, $e=7$, $d=23$ (since $7\cdot 23=161\equiv 1\pmod{40}$). Sending $m=2$ gives $c=2^7=128\equiv 18\pmod{55}$. The receiver computes $18^{23}\bmod 55=2$. Everyone knows $n=55$ and $e=7$, but finding $d$ needs $\varphi$, which means factoring $55=5\cdot 11$. For a $2048$-bit $n$ nobody has managed that.`,
        R`Diffie–Hellman lets two people agree on a shared key over a channel that is being overheard. A prime $p$ and a base $g$ are public. An picks a secret $a$ and sends $A=g^a\bmod p$; Binh picks a secret $b$ and sends $B=g^b\bmod p$. Both get the same key $K=B^a=A^b=g^{ab}\bmod p$. With $p=23$, $g=5$, $a=6$, $b=15$: $A=8$, $B=19$, $K=19^6\bmod 23=8^{15}\bmod 23=2$.`,
        R`An eavesdropper sees $p,g,A,B$ but must solve a discrete logarithm ($g^x\equiv A$) to get $a$. That is why the numbers must be huge, and why real Diffie–Hellman always comes with a signature or certificate: otherwise someone in the middle could pose as An to Binh and as Binh to An. The padlock in a browser shows that the certificate was checked.`,
      ],
    },
    ungDung: [
      "Mỗi lần mở trang có ổ khóa, trình duyệt và máy chủ dùng Diffie–Hellman để lập khóa phiên và dùng chữ ký (RSA hoặc đường cong elliptic) để chứng minh máy chủ là thật; ứng dụng nhắn tin mã hóa đầu cuối cũng dựa trên cùng ý tưởng.",
      "Every time you open a padlocked page, the browser and server use Diffie–Hellman to set up a session key and a signature (RSA or elliptic curves) to prove the server is genuine; end-to-end encrypted messaging apps rest on the same idea.",
    ],
    kyNang: [
      "Lập khóa RSA từ hai số nguyên tố, mã hóa và giải mã bằng lũy thừa theo mô-đun, kiểm khóa chung Diffie–Hellman, và giải thích vì sao an toàn dựa trên một bài toán khó.",
      "Build RSA keys from two primes, encrypt and decrypt with modular powers, check a Diffie–Hellman shared key, and explain why security rests on a hard problem.",
    ],
    luyen: [
      {
        q: "RSA với p = 61, q = 53, e = 17. Tìm n, φ, khóa bí mật d, rồi mã hóa tin m = 65 và giải mã lại.",
        qEn: "RSA with p = 61, q = 53, e = 17. Find n, φ, the private key d, then encrypt the message m = 65 and decrypt it again.",
        answer: R`$n=3233$, $\varphi=3120$, $d=2753$, $c=2790$, và $2790^{2753}\bmod 3233=65$.`,
        answerEn: R`$n=3233$, $\varphi=3120$, $d=2753$, $c=2790$, and $2790^{2753}\bmod 3233=65$.`,
        steps: [
          R`$n=61\cdot 53=3233$ và $\varphi=60\cdot 52=3120$.`,
          R`$d$ là nghịch đảo của $17$ theo mô-đun $3120$; ở bài trước ta đã tìm được $d=2753$.`,
          R`Mã hóa: $c=65^{17}\bmod 3233=2790$. Giải mã: $2790^{2753}\bmod 3233=65$, đúng tin ban đầu.`,
        ],
        stepsEn: [
          R`$n=61\cdot 53=3233$ and $\varphi=60\cdot 52=3120$.`,
          R`$d$ is the inverse of $17$ modulo $3120$; the earlier exercise found $d=2753$.`,
          R`Encrypt: $c=65^{17}\bmod 3233=2790$. Decrypt: $2790^{2753}\bmod 3233=65$, the original message.`,
        ],
        checks: [
          { expr: "61*53", expect: "3233" },
          { expr: "60*52", expect: "3120" },
          { expr: "Mod(17*2753, 3120)", expect: "1" },
          { expr: "Mod(65**17, 3233)", expect: "2790" },
          { expr: "Mod(2790**2753, 3233)", expect: "65" },
        ],
      },
      {
        q: "Diffie–Hellman với p = 23, g = 5. An chọn a = 4, Bình chọn b = 9. Hai người gửi cho nhau số nào, và khóa chung là bao nhiêu?",
        qEn: "Diffie–Hellman with p = 23, g = 5. An picks a = 4 and Binh picks b = 9. What numbers do they send each other, and what is the shared key?",
        answer: R`An gửi $A=4$, Bình gửi $B=11$, khóa chung $K=13$.`,
        answerEn: R`An sends $A=4$, Binh sends $B=11$, and the shared key is $K=13$.`,
        steps: [
          R`$A=5^4=625=27\cdot 23+4$, nên $A=4$. $B=5^9\bmod 23=11$.`,
          R`An tính $K=B^a=11^4\bmod 23=13$; Bình tính $K=A^b=4^9\bmod 23=13$. Hai kết quả trùng nhau.`,
        ],
        stepsEn: [
          R`$A=5^4=625=27\cdot 23+4$, so $A=4$. $B=5^9\bmod 23=11$.`,
          R`An computes $K=B^a=11^4\bmod 23=13$; Binh computes $K=A^b=4^9\bmod 23=13$. The results agree.`,
        ],
        checks: [
          { expr: "Mod(5**4, 23)", expect: "4" },
          { expr: "Mod(5**9, 23)", expect: "11" },
          { expr: "Mod(11**4, 23)", expect: "13" },
          { expr: "Mod(4**9, 23)", expect: "13" },
        ],
      },
    ],
  },
  {
    id: "ham-bam-ngay-sinh",
    area: "thuat-toan",
    title: ["An ninh mạng: hàm băm, va chạm và nghịch lý ngày sinh", "Cybersecurity: hash functions, collisions and the birthday paradox"],
    giaiThich: {
      vi: [
        R`Hàm băm biến một dữ liệu dài bất kỳ thành một "dấu vân tay" có độ dài cố định, ví dụ $256$ bit với SHA-256. Hàm băm tốt có ba tính chất: tính nhanh; nhìn dấu vân tay không suy ra được dữ liệu; và rất khó tìm hai dữ liệu khác nhau có cùng dấu vân tay (va chạm). Đổi một chữ trong tệp thì dấu vân tay đổi hoàn toàn.`,
        R`Theo nguyên lý Dirichlet (chuồng bồ câu), va chạm luôn tồn tại: có vô số dữ liệu nhưng chỉ có $2^{256}$ dấu vân tay. Câu hỏi là phải thử bao nhiêu lần mới gặp. Đó là nghịch lý ngày sinh: trong $k$ người, xác suất không ai trùng ngày sinh là $\prod_{i=0}^{k-1}\frac{365-i}{365}$. Với $k=23$, xác suất có ít nhất hai người trùng ngày sinh đã vượt $50\%$ (khoảng $50{,}7\%$).`,
        R`Tổng quát, với $N$ giá trị có thể có, xác suất có va chạm sau $k$ lần thử xấp xỉ $1-e^{-k(k-1)/(2N)}$, nên cần khoảng $k\approx 1{,}18\sqrt N$ lần để xác suất đạt $50\%$. Với dấu vân tay $b$ bit, $N=2^b$ và $\sqrt N=2^{b/2}$: hàm băm $128$ bit chỉ an toàn cỡ $2^{64}$ phép thử. Vì thế chuẩn ngày nay dùng $256$ bit.`,
        R`Máy chủ đúng cách không lưu mật khẩu mà lưu dấu vân tay của mật khẩu ghép với một chuỗi ngẫu nhiên riêng (muối), bằng hàm băm cố tình chậm như bcrypt hoặc Argon2. Khi dữ liệu bị lộ, kẻ xấu vẫn phải đoán từng mật khẩu một và mỗi lần đoán đều tốn thời gian.`,
      ],
      en: [
        R`A hash function turns data of any length into a fixed-length "fingerprint", for example $256$ bits with SHA-256. A good hash has three properties: it is fast; the fingerprint reveals nothing about the data; and it is very hard to find two different inputs with the same fingerprint (a collision). Changing one letter in a file changes the fingerprint completely.`,
        R`By the pigeonhole principle collisions always exist: there are endlessly many inputs but only $2^{256}$ fingerprints. The question is how many tries it takes to meet one. That is the birthday paradox: among $k$ people, the chance that no two share a birthday is $\prod_{i=0}^{k-1}\frac{365-i}{365}$. With $k=23$ the chance that at least two share a birthday is already above $50\%$ (about $50.7\%$).`,
        R`In general, with $N$ possible values, the chance of a collision after $k$ tries is about $1-e^{-k(k-1)/(2N)}$, so about $k\approx 1.18\sqrt N$ tries reach $50\%$. For a $b$-bit fingerprint $N=2^b$ and $\sqrt N=2^{b/2}$: a $128$-bit hash is only as strong as about $2^{64}$ tries. That is why today's standard uses $256$ bits.`,
        R`A well-run server does not store passwords; it stores the fingerprint of each password joined with its own random string (a salt), using a deliberately slow hash such as bcrypt or Argon2. If the data leaks, an attacker still has to guess passwords one at a time, and every guess costs time.`,
      ],
    },
    ungDung: [
      "Kiểm một tệp tải về có bị sửa không bằng cách so dấu vân tay SHA-256 với dấu vân tay trên trang chính thức; hiểu vì sao trang web tử tế không bao giờ gửi lại mật khẩu cũ cho bạn mà chỉ cho đặt mật khẩu mới.",
      "Check whether a downloaded file was altered by comparing its SHA-256 fingerprint with the one on the official page; see why a well-run site never sends you your old password and only lets you set a new one.",
    ],
    kyNang: [
      "Dùng nguyên lý Dirichlet, tính xác suất qua phần bù và tích, ước lượng bằng hàm mũ, và đổi giữa số bit và số phép thử.",
      "Use the pigeonhole principle, compute probability through the complement and a product, estimate with an exponential, and convert between bits and numbers of tries.",
    ],
    luyen: [
      {
        q: "Trong một lớp 30 học sinh, xác suất có ít nhất hai bạn trùng ngày sinh là bao nhiêu? (Bỏ qua năm nhuận, coi mọi ngày như nhau.)",
        qEn: "In a class of 30 students, what is the chance that at least two share a birthday? (Ignore leap years and treat every day as equally likely.)",
        answer: R`Khoảng $70{,}6\%$.`,
        answerEn: R`About $70.6\%$.`,
        steps: [
          R`Xác suất không ai trùng: $\prod_{i=0}^{29}\frac{365-i}{365}\approx 0{,}2937$.`,
          R`Xác suất có ít nhất một cặp trùng là phần bù: $1-0{,}2937\approx 0{,}706$.`,
        ],
        stepsEn: [
          R`Chance that nobody shares: $\prod_{i=0}^{29}\frac{365-i}{365}\approx 0.2937$.`,
          R`The chance of at least one shared pair is the complement: $1-0.2937\approx 0.706$.`,
        ],
        checks: [
          { expr: "Abs(1 - product((365-k)/365, (k, 0, 29)) - Rational(706, 1000)) < Rational(1, 1000)", expect: "True" },
        ],
      },
      {
        q: "Một hàm băm cho dấu vân tay 64 bit. Ước lượng số dữ liệu cần băm để xác suất gặp một va chạm đạt khoảng 50%.",
        qEn: "A hash gives 64-bit fingerprints. Estimate how many inputs must be hashed for the chance of a collision to reach about 50%.",
        answer: R`Khoảng $1{,}18\cdot 2^{32}\approx 5\cdot 10^{9}$ dữ liệu, máy tính thường làm được trong vài phút.`,
        answerEn: R`About $1.18\cdot 2^{32}\approx 5\cdot 10^{9}$ inputs, which an ordinary computer can do in minutes.`,
        steps: [
          R`$N=2^{64}$, nên $\sqrt N=2^{32}\approx 4{,}29\cdot 10^9$.`,
          R`$k\approx 1{,}18\sqrt N\approx 5{,}07\cdot 10^9$. Vì vậy $64$ bit là quá ngắn cho dấu vân tay an toàn.`,
        ],
        stepsEn: [
          R`$N=2^{64}$, so $\sqrt N=2^{32}\approx 4.29\cdot 10^9$.`,
          R`$k\approx 1.18\sqrt N\approx 5.07\cdot 10^9$. So $64$ bits is far too short for a safe fingerprint.`,
        ],
        checks: [
          { expr: "sqrt(2**64)", expect: "2**32" },
          { expr: "Abs(Rational(118, 100)*2**32 - Rational(507, 100)*10**9) < 10**7", expect: "True" },
        ],
      },
    ],
  },
  {
    id: "mat-khau-entropy",
    area: "thuat-toan",
    title: ["An ninh mạng: độ mạnh mật khẩu, entropy và thời gian dò", "Cybersecurity: password strength, entropy and guessing time"],
    giaiThich: {
      vi: [
        R`Nếu mật khẩu dài $L$ ký tự, mỗi ký tự chọn ngẫu nhiên từ $N$ ký tự, thì theo quy tắc nhân có $N^L$ mật khẩu. Độ mạnh đo bằng bit (entropy): $H=\log_2 N^L=L\log_2 N$. Mỗi bit thêm vào làm số khả năng gấp đôi.`,
        R`So sánh: $8$ chữ thường cho $26^8\approx 2{,}1\cdot 10^{11}$ khả năng, khoảng $37{,}6$ bit. $12$ ký tự từ $94$ ký tự in được cho khoảng $78{,}7$ bit. Một cụm $5$ từ chọn ngẫu nhiên từ danh sách $7776$ từ cho $5\log_2 7776\approx 64{,}6$ bit mà vẫn dễ nhớ. Độ dài tăng entropy nhanh hơn thêm loại ký tự.`,
        R`Thời gian dò hết trong trường hợp xấu nhất bằng số khả năng chia tốc độ thử; trung bình chỉ cần một nửa. Với tốc độ $10^{10}$ lần thử mỗi giây trên dấu vân tay băm nhanh, $8$ chữ thường bị dò hết trong khoảng $21$ giây, còn $78{,}7$ bit cần khoảng $1{,}5$ triệu năm.`,
        R`Công thức chỉ đúng khi mật khẩu thật sự ngẫu nhiên. Mật khẩu có nghĩa như tên và năm sinh, hay mật khẩu dùng lại ở nhiều trang, mạnh kém hơn nhiều so với con số tính ra. Cách phòng thủ tốt là dùng trình quản lý mật khẩu để có mật khẩu ngẫu nhiên riêng cho từng trang, và bật xác thực hai lớp.`,
      ],
      en: [
        R`If a password has $L$ characters, each chosen at random from $N$ characters, the multiplication rule gives $N^L$ passwords. Strength is measured in bits (entropy): $H=\log_2 N^L=L\log_2 N$. Each extra bit doubles the number of possibilities.`,
        R`Compare: $8$ lowercase letters give $26^8\approx 2.1\cdot 10^{11}$ possibilities, about $37.6$ bits. $12$ characters from the $94$ printable characters give about $78.7$ bits. A phrase of $5$ words picked at random from a list of $7776$ gives $5\log_2 7776\approx 64.6$ bits and is still easy to remember. Length raises entropy faster than extra kinds of characters.`,
        R`The worst-case time to try them all is the number of possibilities divided by the guessing rate; on average half of that is enough. At $10^{10}$ guesses a second against a fast hash, $8$ lowercase letters fall in about $21$ seconds, while $78.7$ bits would take about $1.5$ million years.`,
        R`The formula holds only for truly random passwords. Meaningful passwords such as a name and birth year, or a password reused across sites, are far weaker than the number suggests. Good defence is a password manager, giving each site its own random password, plus two-factor sign-in.`,
      ],
    },
    ungDung: [
      "Tự đánh giá mật khẩu của mình và của gia đình, chọn độ dài phù hợp khi đặt mật khẩu Wi-Fi hay tài khoản ngân hàng, và hiểu vì sao trang web khóa tài khoản sau vài lần nhập sai.",
      "Judge your own and your family's passwords, pick a sensible length for a Wi-Fi or banking password, and see why sites lock an account after a few wrong tries.",
    ],
    kyNang: [
      "Đếm bằng quy tắc nhân, đổi sang logarit cơ số 2, ước lượng bậc độ lớn và đổi giây ra năm.",
      "Count with the multiplication rule, convert to base-2 logarithms, estimate orders of magnitude and convert seconds to years.",
    ],
    luyen: [
      {
        q: "So sánh entropy của mật khẩu 10 ký tự gồm chữ thường và chữ số với mật khẩu 14 chữ thường. Mật khẩu nào mạnh hơn?",
        qEn: "Compare the entropy of a 10-character password of lowercase letters and digits with a 14-letter lowercase password. Which is stronger?",
        answer: R`$10\log_2 36\approx 51{,}7$ bit so với $14\log_2 26\approx 65{,}8$ bit: mật khẩu $14$ chữ thường mạnh hơn.`,
        answerEn: R`$10\log_2 36\approx 51.7$ bits against $14\log_2 26\approx 65.8$ bits: the $14$-letter password is stronger.`,
        steps: [
          R`Chữ thường và chữ số: $N=36$, $H=10\log_2 36\approx 10\cdot 5{,}17=51{,}7$ bit.`,
          R`Chỉ chữ thường: $N=26$, $H=14\log_2 26\approx 14\cdot 4{,}70=65{,}8$ bit. Thêm $4$ ký tự lợi hơn thêm chữ số.`,
        ],
        stepsEn: [
          R`Lowercase and digits: $N=36$, $H=10\log_2 36\approx 10\cdot 5.17=51.7$ bits.`,
          R`Lowercase only: $N=26$, $H=14\log_2 26\approx 14\cdot 4.70=65.8$ bits. Four more characters beat adding digits.`,
        ],
        checks: [
          { expr: "Abs(10*log(36, 2) - Rational(517, 10)) < Rational(1, 10)", expect: "True" },
          { expr: "Abs(14*log(26, 2) - Rational(658, 10)) < Rational(1, 10)", expect: "True" },
          { expr: "26**14 > 36**10", expect: "True" },
        ],
      },
      {
        q: "Kẻ xấu thử được 10 mũ 10 mật khẩu mỗi giây. Tính thời gian dò hết mọi mật khẩu 8 chữ thường, và mọi mật khẩu 10 chữ thường.",
        qEn: "An attacker can try 10 to the power 10 passwords a second. Find the time to try every 8-letter lowercase password, and every 10-letter one.",
        answer: R`$8$ chữ: khoảng $21$ giây. $10$ chữ: khoảng $14\,100$ giây, gần $4$ giờ.`,
        answerEn: R`$8$ letters: about $21$ seconds. $10$ letters: about $14\,100$ seconds, close to $4$ hours.`,
        steps: [
          R`$26^8=208\,827\,064\,576$, chia $10^{10}$ được khoảng $20{,}9$ giây.`,
          R`$26^{10}=26^8\cdot 676\approx 1{,}41\cdot 10^{14}$, chia $10^{10}$ được khoảng $14\,117$ giây, tức gần $3{,}9$ giờ. Mỗi chữ thêm vào nhân thời gian lên $26$ lần.`,
        ],
        stepsEn: [
          R`$26^8=208\,827\,064\,576$; divided by $10^{10}$ that is about $20.9$ seconds.`,
          R`$26^{10}=26^8\cdot 676\approx 1.41\cdot 10^{14}$; divided by $10^{10}$ that is about $14\,117$ seconds, close to $3.9$ hours. Each extra letter multiplies the time by $26$.`,
        ],
        checks: [
          { expr: "26**8", expect: "208827064576" },
          { expr: "floor(26**10 / 10**10)", expect: "14116" },
        ],
      },
    ],
  },
  {
    id: "mat-ma-co-dien",
    area: "thuat-toan",
    title: ["An ninh mạng: mật mã Caesar, Vigenère, affine và phân tích tần suất", "Cybersecurity: Caesar, Vigenere and affine ciphers and frequency analysis"],
    lab: "caesar",
    giaiThich: {
      vi: [
        R`Đánh số chữ cái $A=0,B=1,\dots,Z=25$. Mật mã Caesar dịch mỗi chữ đi $k$ vị trí: $E(x)=(x+k)\bmod 26$, giải mã $D(y)=(y-k)\bmod 26$. Chỉ có $25$ khóa khác nhau, nên thử hết bằng tay cũng xong.`,
        R`Mật mã affine dùng $E(x)=(ax+b)\bmod 26$. Muốn giải mã được, $a$ phải có nghịch đảo theo mô-đun $26$, tức $\gcd(a,26)=1$; khi đó $D(y)=a^{-1}(y-b)\bmod 26$. Ví dụ $a=5$, $b=8$: vì $5\cdot 21=105=4\cdot 26+1$, nên $D(y)=21(y-8)\bmod 26$. Có $12$ giá trị $a$ hợp lệ và $26$ giá trị $b$, tức chỉ $312$ khóa.`,
        R`Phân tích tần suất phá được mọi mật mã thay thế một chữ bằng một chữ: trong tiếng Anh chữ E chiếm khoảng $12{,}7\%$, T khoảng $9{,}1\%$. Chữ xuất hiện nhiều nhất trong bản mã nhiều khả năng là ảnh của E, và từ đó suy ra khóa.`,
        R`Vigenère dùng một từ khóa, mỗi vị trí dịch một lượng khác nhau, nên làm phẳng biểu đồ tần suất. Nhưng khi biết độ dài từ khóa $m$, ta tách bản mã thành $m$ phần, mỗi phần lại là một mật mã Caesar. Bài học cho bảo mật hiện đại: không giấu cách mã hóa, mà để mọi thứ công khai trừ khóa, và khóa phải đủ dài để không thử hết được (nguyên lý Kerckhoffs).`,
      ],
      en: [
        R`Number the letters $A=0,B=1,\dots,Z=25$. The Caesar cipher shifts every letter by $k$: $E(x)=(x+k)\bmod 26$, with decryption $D(y)=(y-k)\bmod 26$. There are only $25$ different keys, so trying them all by hand is enough.`,
        R`The affine cipher uses $E(x)=(ax+b)\bmod 26$. To decrypt, $a$ must have an inverse modulo $26$, so $\gcd(a,26)=1$; then $D(y)=a^{-1}(y-b)\bmod 26$. With $a=5$, $b=8$: since $5\cdot 21=105=4\cdot 26+1$, $D(y)=21(y-8)\bmod 26$. There are $12$ valid values of $a$ and $26$ of $b$, only $312$ keys.`,
        R`Frequency analysis breaks every cipher that swaps one letter for another: in English E makes up about $12.7\%$ of letters and T about $9.1\%$. The most common letter in the ciphertext is most likely the image of E, and the key follows.`,
        R`Vigenere uses a keyword, shifting each position by a different amount, which flattens the frequency chart. But once the keyword length $m$ is known, the ciphertext splits into $m$ parts, each of them a Caesar cipher again. The lesson for modern security: do not hide the method; keep everything public except the key, and make the key long enough that it cannot all be tried (Kerckhoffs's principle).`,
      ],
    },
    ungDung: [
      "Hiểu vì sao tự nghĩ ra cách mã hóa riêng không an toàn bằng dùng chuẩn đã được kiểm, và nhận ra những trò đổi chữ đơn giản trong tin nhắn lừa đảo hay mã giảm giá không phải là mã hóa.",
      "See why a home-made cipher is weaker than a vetted standard, and recognise that simple letter swaps in scam messages or coupon codes are not encryption.",
    ],
    kyNang: [
      "Tính với số dư theo mô-đun 26, tìm nghịch đảo để đảo ngược một hàm, đếm số khóa, và dùng thống kê tần suất để suy luận.",
      "Compute modulo 26, find an inverse to undo a function, count keys, and use frequency statistics to reason.",
    ],
    luyen: [
      {
        q: "Mật mã affine E(x) = (5x + 8) mod 26. Mã hóa chữ T (x = 19), rồi giải mã chữ nhận được để kiểm lại.",
        qEn: "Affine cipher E(x) = (5x + 8) mod 26. Encrypt the letter T (x = 19), then decrypt the result to check.",
        answer: R`T mã hóa thành $E(19)=25$, tức chữ Z; giải mã $21(25-8)\bmod 26=19$, đúng chữ T.`,
        answerEn: R`T encrypts to $E(19)=25$, the letter Z; decrypting gives $21(25-8)\bmod 26=19$, back to T.`,
        steps: [
          R`$E(19)=5\cdot 19+8=103=3\cdot 26+25$, nên được $25$, chữ Z.`,
          R`Nghịch đảo của $5$ theo mô-đun $26$ là $21$, nên $D(25)=21\cdot 17=357=13\cdot 26+19$, ra $19$, chữ T.`,
        ],
        stepsEn: [
          R`$E(19)=5\cdot 19+8=103=3\cdot 26+25$, giving $25$, the letter Z.`,
          R`The inverse of $5$ modulo $26$ is $21$, so $D(25)=21\cdot 17=357=13\cdot 26+19$, giving $19$, the letter T.`,
        ],
        checks: [
          { expr: "Mod(5*19 + 8, 26)", expect: "25" },
          { expr: "Mod(5*21, 26)", expect: "1" },
          { expr: "Mod(21*(25 - 8), 26)", expect: "19" },
        ],
      },
      {
        q: "Một bản mã Caesar tiếng Anh có chữ xuất hiện nhiều nhất là H. Đoán khóa k, rồi cho biết bản mã KHOOR ứng với từ nào.",
        qEn: "In an English Caesar ciphertext the most common letter is H. Guess the key k, then say which word the ciphertext KHOOR stands for.",
        answer: R`$k=3$, và KHOOR là HELLO.`,
        answerEn: R`$k=3$, and KHOOR is HELLO.`,
        steps: [
          R`Chữ hay gặp nhất trong tiếng Anh là E ($4$), còn H là $7$, nên $k=(7-4)\bmod 26=3$.`,
          R`Dịch lùi $3$: K, H, O, O, R thành H, E, L, L, O, ra HELLO.`,
        ],
        stepsEn: [
          R`The most common English letter is E ($4$) and H is $7$, so $k=(7-4)\bmod 26=3$.`,
          R`Shift back by $3$: K, H, O, O, R become H, E, L, L, O, giving HELLO.`,
        ],
        checks: [
          { expr: "Mod(7 - 4, 26)", expect: "3" },
          { expr: "Matrix([Mod(10-3, 26), Mod(7-3, 26), Mod(14-3, 26), Mod(17-3, 26)])", expect: "Matrix([7, 4, 11, 14])" },
        ],
      },
    ],
  },
];
