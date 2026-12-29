/**
 * Chuyên đề Sinh học theo chương trình GDPT 2018: phân bào (lớp 10), cấu trúc và nhân đôi DNA,
 * phiên mã, dịch mã (lớp 12), lai hai cặp gene (lớp 12) và di truyền quần thể (lớp 12).
 * Ký hiệu nucleotide theo sách giáo khoa Việt Nam: A, T, G, C và U. Mỗi đáp số được kiểm bằng SymPy.
 */
import type { ChuyenDe } from "./chuyenDe.ts";

const R = String.raw;

export const sinh: ChuyenDe[] = [
  {
    id: "phan-bao",
    area: "sinh-hoc",
    title: ["Lớp 10 · Nguyên phân và giảm phân", "Grade 10 · Mitosis and meiosis"],
    giaiThich: {
      vi: [
        R`Nguyên phân chia một tế bào thành hai tế bào con có bộ nhiễm sắc thể $2n$ giống hệt tế bào mẹ. Đây là cách cơ thể lớn lên, thay tế bào già và làm lành vết thương. Một tế bào nguyên phân liên tiếp $k$ lần cho $2^k$ tế bào con.`,
        R`Trước mỗi lần chia, nhiễm sắc thể nhân đôi. Số nhiễm sắc thể đơn môi trường phải cung cấp cho $k$ lần nguyên phân của một tế bào là $2n\,(2^k-1)$: tổng số trong các tế bào con trừ đi phần có sẵn của tế bào mẹ.`,
        R`Giảm phân gồm hai lần phân bào liên tiếp nhưng nhiễm sắc thể chỉ nhân đôi một lần, nên mỗi tế bào con có bộ $n$. Ở động vật, một tinh bào bậc I cho $4$ tinh trùng, còn một noãn bào bậc I chỉ cho $1$ trứng và $3$ thể cực bị tiêu biến.`,
        R`Trao đổi chéo và phân li độc lập trong giảm phân tạo ra nhiều loại giao tử khác nhau. Cùng với thụ tinh ngẫu nhiên, đây là nguồn biến dị tổ hợp giúp anh chị em ruột không giống hệt nhau.`,
      ],
      en: [
        R`Mitosis divides one cell into two daughter cells with the same $2n$ set of chromosomes as the parent. It is how the body grows, replaces old cells and heals wounds. One cell dividing $k$ times in a row gives $2^k$ cells.`,
        R`Chromosomes are copied before each division. The number of chromosomes the cell environment must supply for $k$ rounds of mitosis of one cell is $2n\,(2^k-1)$: the total in the daughter cells minus what the parent already had.`,
        R`Meiosis has two divisions in a row but only one round of copying, so each daughter cell is $n$. In animals one primary spermatocyte gives $4$ sperm, while one primary oocyte gives only $1$ egg and $3$ polar bodies that break down.`,
        R`Crossing over and independent assortment in meiosis produce many kinds of gametes. Together with random fertilisation they create the variation that keeps siblings from being identical.`,
      ],
    },
    ungDung: [
      "Hiểu vì sao vết thương lành, vì sao tế bào ung thư nguy hiểm khi phân chia mất kiểm soát, và giải nhanh các câu đếm tế bào, nhiễm sắc thể trong đề Sinh.",
      "Understand how wounds heal and why cancer cells are dangerous when division runs out of control, and quickly count cells and chromosomes in biology questions.",
    ],
    kyNang: [
      "Mô hình hóa sự nhân đôi bằng lũy thừa của 2, tách phần có sẵn khỏi phần mới tạo và đếm theo từng giai đoạn.",
      "Model doubling with powers of 2, separate what already exists from what is newly made and count stage by stage.",
    ],
    luyen: [
      {
        q: R`Một tế bào người ($2n=46$) nguyên phân liên tiếp $4$ lần. Tính số tế bào con và số nhiễm sắc thể đơn môi trường cung cấp.`,
        qEn: R`One human cell ($2n=46$) undergoes mitosis $4$ times in a row. Find the number of daughter cells and the number of chromosomes supplied by the environment.`,
        answer: R`Có $16$ tế bào con; môi trường cung cấp $690$ nhiễm sắc thể đơn.`,
        answerEn: R`There are $16$ daughter cells; the environment supplies $690$ chromosomes.`,
        steps: [
          R`Số tế bào con: $2^4=16$.`,
          R`Tổng nhiễm sắc thể trong các tế bào con: $16\cdot46=736$.`,
          R`Trừ phần của tế bào mẹ: $736-46=690$, đúng bằng $46\,(2^4-1)$.`,
        ],
        stepsEn: [
          R`Daughter cells: $2^4=16$.`,
          R`Chromosomes in all daughter cells: $16\cdot46=736$.`,
          R`Subtract the parent's own: $736-46=690$, which equals $46\,(2^4-1)$.`,
        ],
        checks: [
          { expr: "2**4", expect: "16" },
          { expr: "46*(2**4-1)", expect: "690" },
        ],
      },
      {
        q: R`Ở một loài thú, $10$ tinh bào bậc I và $10$ noãn bào bậc I cùng giảm phân bình thường. Tạo ra bao nhiêu tinh trùng và bao nhiêu trứng? Nếu mọi trứng đều được thụ tinh thì hiệu suất thụ tinh của tinh trùng là bao nhiêu?`,
        qEn: R`In a mammal, $10$ primary spermatocytes and $10$ primary oocytes complete meiosis normally. How many sperm and how many eggs form? If every egg is fertilised, what fraction of sperm succeed?`,
        answer: R`$40$ tinh trùng và $10$ trứng; hiệu suất thụ tinh của tinh trùng là $25\%$.`,
        answerEn: R`$40$ sperm and $10$ eggs; $25\%$ of the sperm succeed.`,
        steps: [
          R`Mỗi tinh bào bậc I cho $4$ tinh trùng: $10\cdot4=40$.`,
          R`Mỗi noãn bào bậc I cho $1$ trứng: $10$ trứng.`,
          R`Mỗi trứng cần một tinh trùng: $10/40=25\%$.`,
        ],
        stepsEn: [
          R`Each primary spermatocyte gives $4$ sperm: $10\cdot4=40$.`,
          R`Each primary oocyte gives $1$ egg: $10$ eggs.`,
          R`Each egg needs one sperm: $10/40=25\%$.`,
        ],
        checks: [
          { expr: "10*4", expect: "40" },
          { expr: "Rational(10,40)", expect: "Rational(1,4)" },
        ],
      },
    ],
  },
  {
    id: "adn-phien-ma",
    area: "sinh-hoc",
    title: ["Lớp 12 · DNA, nhân đôi, phiên mã và dịch mã", "Grade 12 · DNA, replication, transcription and translation"],
    giaiThich: {
      vi: [
        R`DNA gồm hai mạch xoắn kép với các cặp bổ sung A với T (2 liên kết hydrogen) và G với C (3 liên kết hydrogen). Vì vậy $A=T$, $G=C$, tổng số nucleotide $N=2A+2G$ và số liên kết hydrogen $H=2A+3G$. Mỗi cặp dài $3{,}4$ Å, nên chiều dài gene là $L=\dfrac N2\cdot3{,}4$ Å.`,
        R`Nhân đôi theo nguyên tắc bán bảo toàn: mỗi DNA con giữ một mạch cũ. Một gene nhân đôi $k$ lần cho $2^k$ gene con, và môi trường cung cấp $N\,(2^k-1)$ nucleotide tự do.`,
        R`Phiên mã dùng mạch gốc $3'\to5'$ để tạo mRNA $5'\to3'$ theo cặp bổ sung A–U, T–A, G–C, C–G. Ví dụ mạch gốc $3'$-TAC-$5'$ cho mRNA $5'$-AUG-$3'$, là bộ ba mở đầu. Gene có $N$ nucleotide cho mRNA có $\dfrac N2$ nucleotide.`,
        R`Dịch mã đọc mRNA theo từng bộ ba. Với $\dfrac N6$ bộ ba, bộ ba kết thúc không mã hóa amino acid nên chuỗi polypeptide có $\dfrac N6-1$ amino acid. Khi amino acid mở đầu bị cắt bỏ, protein hoàn chỉnh còn $\dfrac N6-2$ amino acid.`,
      ],
      en: [
        R`DNA is a double helix whose bases pair A with T (2 hydrogen bonds) and G with C (3 hydrogen bonds). Hence $A=T$, $G=C$, the total number of nucleotides is $N=2A+2G$ and the number of hydrogen bonds is $H=2A+3G$. Each base pair spans $3.4$ Å, so a gene's length is $L=\dfrac N2\cdot3.4$ Å.`,
        R`Replication is semi-conservative: each new DNA keeps one old strand. A gene copied $k$ times gives $2^k$ genes, and the cell supplies $N\,(2^k-1)$ free nucleotides.`,
        R`Transcription reads the template strand $3'\to5'$ to build mRNA $5'\to3'$ with pairs A–U, T–A, G–C, C–G. For example, template $3'$-TAC-$5'$ gives mRNA $5'$-AUG-$3'$, the start codon. A gene of $N$ nucleotides gives an mRNA of $\dfrac N2$ nucleotides.`,
        R`Translation reads mRNA three bases at a time. With $\dfrac N6$ codons and a stop codon that codes for no amino acid, the polypeptide chain has $\dfrac N6-1$ amino acids. Once the first amino acid is removed, the finished protein has $\dfrac N6-2$.`,
      ],
    },
    ungDung: [
      "Hiểu cách xét nghiệm DNA và vắc xin mRNA dựa trên quy tắc bổ sung, vì sao một lỗi nhỏ trong gene có thể đổi cả protein, và giải các câu tính toán về gene trong đề tốt nghiệp.",
      "See how DNA tests and mRNA vaccines rely on base pairing and why a small change in a gene can alter a whole protein, and solve gene calculations on the graduation exam.",
    ],
    kyNang: [
      "Đổi giữa chiều dài, số nucleotide và số liên kết, dùng tỉ lệ cố định giữa các tầng thông tin và kiểm tra bằng một đẳng thức.",
      "Convert between length, nucleotide count and bonds, use fixed ratios between levels of information and check with an identity.",
    ],
    luyen: [
      {
        q: R`Một gene dài 5100 Å và có $600$ nucleotide loại A. Tính tổng số nucleotide, số nucleotide loại G và số liên kết hydrogen.`,
        qEn: R`A gene is 5100 Å long and has $600$ adenine nucleotides. Find the total number of nucleotides, the number of G and the number of hydrogen bonds.`,
        answer: R`$N=3000$, có $900$ nucleotide loại G và $3900$ liên kết hydrogen.`,
        answerEn: R`$N=3000$, with $900$ G and $3900$ hydrogen bonds.`,
        steps: [
          R`Tổng số nucleotide $N=\dfrac{2L}{3{,}4}=\dfrac{2\cdot5100}{3{,}4}=3000$.`,
          R`$2A+2G=3000$ nên $G=\dfrac{3000-1200}{2}=900$.`,
          R`Số liên kết hydrogen $H=2A+3G=1200+2700=3900$.`,
        ],
        stepsEn: [
          R`$N=\dfrac{2L}{3.4}=\dfrac{2\cdot5100}{3.4}=3000$.`,
          R`$2A+2G=3000$, so $G=\dfrac{3000-1200}{2}=900$.`,
          R`$H=2A+3G=1200+2700=3900$.`,
        ],
        checks: [
          { expr: "2*5100/Rational(34,10)", expect: "3000" },
          { expr: "(3000-2*600)/2", expect: "900" },
          { expr: "2*600+3*900", expect: "3900" },
        ],
      },
      {
        q: R`Gene ở bài trên ($N=3000$, $A=600$) nhân đôi $3$ lần rồi mỗi gene con phiên mã một lần. Tính số nucleotide loại A môi trường cung cấp cho nhân đôi, số phân tử mRNA và số amino acid của mỗi protein hoàn chỉnh.`,
        qEn: R`The gene above ($N=3000$, $A=600$) replicates $3$ times and each new gene is transcribed once. Find the adenine supplied for replication, the number of mRNA molecules and the amino acids in each finished protein.`,
        answer: R`Môi trường cung cấp $4200$ nucleotide loại A, có $8$ phân tử mRNA, mỗi protein hoàn chỉnh có $498$ amino acid.`,
        answerEn: R`$4200$ adenine nucleotides are supplied, there are $8$ mRNA molecules and each finished protein has $498$ amino acids.`,
        steps: [
          R`Loại A cung cấp: $600\,(2^3-1)=4200$.`,
          R`Có $2^3=8$ gene con, mỗi gene phiên mã một lần cho $8$ mRNA.`,
          R`Số bộ ba: $3000/6=500$. Bỏ bộ ba kết thúc và amino acid mở đầu: $500-2=498$.`,
        ],
        stepsEn: [
          R`Adenine supplied: $600\,(2^3-1)=4200$.`,
          R`There are $2^3=8$ genes, each transcribed once, giving $8$ mRNAs.`,
          R`Codons: $3000/6=500$. Remove the stop codon and the first amino acid: $500-2=498$.`,
        ],
        checks: [
          { expr: "600*(2**3-1)", expect: "4200" },
          { expr: "3000/6 - 2", expect: "498" },
        ],
      },
    ],
  },
  {
    id: "lai-hai-cap-gene",
    area: "sinh-hoc",
    title: ["Lớp 12 · Lai hai và ba cặp gene phân li độc lập", "Grade 12 · Crosses with two and three independent genes"],
    giaiThich: {
      vi: [
        R`Khi các gene nằm trên các cặp nhiễm sắc thể khác nhau, chúng phân li độc lập trong giảm phân. Khi đó xác suất của một tổ hợp bằng tích xác suất của từng gene. Đây là quy tắc nhân của xác suất cho các biến cố độc lập.`,
        R`Phép lai $\mathrm{AaBb}\times\mathrm{AaBb}$ tách thành hai phép lai một gene. Mỗi phép $\mathrm{Aa}\times\mathrm{Aa}$ cho tỉ lệ kiểu hình $3:1$, nên tích là $(3:1)(3:1)=9:3:3:1$. Kiểu gene có $3\cdot3=9$ loại.`,
        R`Tổng quát, với $m$ cặp gene dị hợp tự thụ, trội hoàn toàn: số kiểu gene là $3^m$, số kiểu hình là $2^m$ và xác suất cá thể đồng hợp lặn về tất cả là $\left(\tfrac14\right)^m$. Lai phân tích $\mathrm{AaBb}\times\mathrm{aabb}$ cho $4$ kiểu với tỉ lệ bằng nhau $1:1:1:1$.`,
        R`Tỉ lệ là xác suất cho từng cá thể, không phải số đếm chắc chắn. Mười sáu cây con có thể không có đúng một cây đồng hợp lặn; tỉ lệ chỉ gần đúng khi số cây lớn.`,
      ],
      en: [
        R`Genes on different chromosome pairs assort independently in meiosis. The probability of a combination is then the product of the probabilities for each gene. This is the multiplication rule for independent events.`,
        R`The cross $\mathrm{AaBb}\times\mathrm{AaBb}$ splits into two one-gene crosses. Each $\mathrm{Aa}\times\mathrm{Aa}$ gives a $3:1$ phenotype ratio, so together $(3:1)(3:1)=9:3:3:1$. There are $3\cdot3=9$ genotypes.`,
        R`In general, selfing $m$ heterozygous genes with complete dominance gives $3^m$ genotypes, $2^m$ phenotypes and probability $\left(\tfrac14\right)^m$ of being recessive for all. The test cross $\mathrm{AaBb}\times\mathrm{aabb}$ gives $4$ classes in equal proportions $1:1:1:1$.`,
        R`Ratios are probabilities for each offspring, not guaranteed counts. Sixteen offspring may not include exactly one fully recessive plant; ratios are close only for large numbers.`,
      ],
    },
    ungDung: [
      "Dự đoán màu hoa, dạng hạt khi lai giống cây trồng, hiểu cách tư vấn di truyền tính nguy cơ cho con, và giải nhanh dạng bài lai nhiều cặp gene bằng quy tắc nhân.",
      "Predict flower colour and seed shape when breeding plants, see how genetic counselling estimates risk for a child, and quickly solve multi-gene cross questions with the multiplication rule.",
    ],
    kyNang: [
      "Tách bài toán lớn thành các phần độc lập, dùng quy tắc nhân xác suất và đếm tổ hợp bằng lũy thừa.",
      "Break a large problem into independent parts, use the multiplication rule and count combinations with powers.",
    ],
    luyen: [
      {
        q: R`Ở đậu Hà Lan, A (hạt vàng) trội hoàn toàn so với a (hạt xanh), B (hạt trơn) trội hoàn toàn so với b (hạt nhăn), hai gene phân li độc lập. Lai $\mathrm{AaBb}\times\mathrm{AaBb}$. Tính xác suất một hạt vàng, trơn và xác suất một hạt xanh, nhăn.`,
        qEn: R`In peas, A (yellow) is completely dominant over a (green) and B (round) over b (wrinkled); the genes assort independently. Cross $\mathrm{AaBb}\times\mathrm{AaBb}$. Find the probability of a yellow round seed and of a green wrinkled seed.`,
        answer: R`Vàng, trơn: $\tfrac9{16}$; xanh, nhăn: $\tfrac1{16}$.`,
        answerEn: R`Yellow round: $\tfrac9{16}$; green wrinkled: $\tfrac1{16}$.`,
        steps: [
          R`Từng gene: $P(\text{A\_})=\tfrac34$, $P(\mathrm{aa})=\tfrac14$; tương tự với B.`,
          R`Vàng, trơn: $\tfrac34\cdot\tfrac34=\tfrac9{16}$.`,
          R`Xanh, nhăn: $\tfrac14\cdot\tfrac14=\tfrac1{16}$.`,
        ],
        stepsEn: [
          R`Per gene: $P(\text{A\_})=\tfrac34$, $P(\mathrm{aa})=\tfrac14$; likewise for B.`,
          R`Yellow round: $\tfrac34\cdot\tfrac34=\tfrac9{16}$.`,
          R`Green wrinkled: $\tfrac14\cdot\tfrac14=\tfrac1{16}$.`,
        ],
        checks: [
          { expr: "Rational(3,4)**2", expect: "Rational(9,16)" },
          { expr: "Rational(1,4)**2", expect: "Rational(1,16)" },
        ],
      },
      {
        q: R`Cho $\mathrm{AaBbDd}\times\mathrm{AaBbDd}$, mỗi gene trội hoàn toàn, ba gene phân li độc lập. Có bao nhiêu kiểu gene, bao nhiêu kiểu hình? Xác suất con mang kiểu gene $\mathrm{AaBbDd}$ là bao nhiêu?`,
        qEn: R`Cross $\mathrm{AaBbDd}\times\mathrm{AaBbDd}$ with complete dominance and three independent genes. How many genotypes and phenotypes are there? What is the probability of an $\mathrm{AaBbDd}$ offspring?`,
        answer: R`Có $27$ kiểu gene, $8$ kiểu hình; xác suất $\tfrac18$.`,
        answerEn: R`There are $27$ genotypes and $8$ phenotypes; the probability is $\tfrac18$.`,
        steps: [
          R`Mỗi gene cho $3$ kiểu gene và $2$ kiểu hình, nên $3^3=27$ kiểu gene và $2^3=8$ kiểu hình.`,
          R`Mỗi phép $\mathrm{Aa}\times\mathrm{Aa}$ cho $\mathrm{Aa}$ với xác suất $\tfrac12$.`,
          R`Ba gene độc lập: $\left(\tfrac12\right)^3=\tfrac18$.`,
        ],
        stepsEn: [
          R`Each gene gives $3$ genotypes and $2$ phenotypes, so $3^3=27$ genotypes and $2^3=8$ phenotypes.`,
          R`Each $\mathrm{Aa}\times\mathrm{Aa}$ gives $\mathrm{Aa}$ with probability $\tfrac12$.`,
          R`Three independent genes: $\left(\tfrac12\right)^3=\tfrac18$.`,
        ],
        checks: [
          { expr: "3**3", expect: "27" },
          { expr: "2**3", expect: "8" },
          { expr: "Rational(1,2)**3", expect: "Rational(1,8)" },
        ],
      },
    ],
  },
  {
    id: "hardy-weinberg",
    area: "sinh-hoc",
    title: ["Lớp 12 · Di truyền quần thể và định luật Hardy–Weinberg", "Grade 12 · Population genetics and the Hardy–Weinberg law"],
    lab: "hardy",
    giaiThich: {
      vi: [
        R`Xét một gene có hai allele A và a trong quần thể. Tần số allele $p$ của A và $q$ của a thỏa $p+q=1$. Từ tỉ lệ kiểu gene $x\,\mathrm{AA}:y\,\mathrm{Aa}:z\,\mathrm{aa}$ (với $x+y+z=1$), ta có $p=x+\tfrac y2$ và $q=z+\tfrac y2$.`,
        R`Quần thể ngẫu phối lớn, không đột biến, không chọn lọc, không di nhập gene sẽ đạt cân bằng chỉ sau một thế hệ với tỉ lệ $p^2\,\mathrm{AA}:2pq\,\mathrm{Aa}:q^2\,\mathrm{aa}$. Đó là khai triển $(p+q)^2=1$.`,
        R`Ngược lại, nếu biết tỉ lệ kiểu hình lặn $q^2$ trong quần thể cân bằng thì $q=\sqrt{q^2}$. Từ đó tính được tỉ lệ người mang gene dị hợp $2pq$, thường lớn hơn nhiều so với $q^2$: allele lặn hiếm vẫn ẩn trong nhiều người lành mang gene.`,
        R`Quần thể tự thụ phấn thì khác: sau $n$ thế hệ, tỉ lệ dị hợp còn $\left(\tfrac12\right)^n$ so với ban đầu, quần thể dần phân thành các dòng thuần. Kéo thanh trượt bên dưới để thấy ba tỉ lệ $p^2$, $2pq$, $q^2$ thay đổi theo $p$.`,
      ],
      en: [
        R`Take a gene with two alleles A and a in a population. The allele frequencies $p$ of A and $q$ of a satisfy $p+q=1$. From genotype proportions $x\,\mathrm{AA}:y\,\mathrm{Aa}:z\,\mathrm{aa}$ (with $x+y+z=1$), $p=x+\tfrac y2$ and $q=z+\tfrac y2$.`,
        R`A large randomly mating population with no mutation, selection or migration reaches equilibrium after one generation, with proportions $p^2\,\mathrm{AA}:2pq\,\mathrm{Aa}:q^2\,\mathrm{aa}$. That is the expansion of $(p+q)^2=1$.`,
        R`Conversely, if the recessive phenotype frequency $q^2$ is known in an equilibrium population, then $q=\sqrt{q^2}$. This gives the carrier frequency $2pq$, often much larger than $q^2$: a rare recessive allele hides in many healthy carriers.`,
        R`Self-fertilising populations differ: after $n$ generations the heterozygote share is $\left(\tfrac12\right)^n$ of its starting value, and the population splits into pure lines. Drag the slider below to see $p^2$, $2pq$ and $q^2$ change with $p$.`,
      ],
    },
    ungDung: [
      "Ước lượng số người mang gene bệnh lặn như bạch tạng hay tan máu bẩm sinh từ tỉ lệ người bệnh, hiểu vì sao nên khám sức khỏe trước hôn nhân, và giải phần di truyền quần thể trong đề tốt nghiệp.",
      "Estimate how many people carry a recessive condition such as albinism or thalassaemia from how many are affected, see why premarital health checks are recommended, and solve population genetics on the graduation exam.",
    ],
    kyNang: [
      "Dùng hằng đẳng thức $(p+q)^2$, lấy căn để đi ngược từ kết quả về tần số, và phân biệt giả thiết của mô hình với thực tế.",
      "Use the identity $(p+q)^2$, take square roots to work back from outcomes to frequencies, and tell model assumptions from reality.",
    ],
    luyen: [
      {
        q: R`Một quần thể đang cân bằng di truyền có $16\%$ cá thể mang kiểu hình lặn aa. Tính tần số mỗi allele và tỉ lệ cá thể dị hợp Aa.`,
        qEn: R`An equilibrium population has $16\%$ recessive aa individuals. Find each allele frequency and the share of heterozygous Aa individuals.`,
        answer: R`$q=0{,}4$, $p=0{,}6$; tỉ lệ dị hợp $48\%$.`,
        answerEn: R`$q=0.4$, $p=0.6$; heterozygotes are $48\%$.`,
        steps: [
          R`$q^2=0{,}16$ nên $q=0{,}4$.`,
          R`Tần số allele A là $p=1-q=0{,}6$.`,
          R`$2pq=2\cdot0{,}6\cdot0{,}4=0{,}48$, gấp ba lần tỉ lệ người mang kiểu hình lặn.`,
        ],
        stepsEn: [
          R`$q^2=0.16$, so $q=0.4$.`,
          R`$p=1-q=0.6$.`,
          R`$2pq=2\cdot0.6\cdot0.4=0.48$, three times the recessive share.`,
        ],
        checks: [
          { expr: "sqrt(Rational(16,100))", expect: "Rational(2,5)" },
          { expr: "2*Rational(3,5)*Rational(2,5)", expect: "Rational(12,25)" },
        ],
      },
      {
        q: R`Quần thể ban đầu có tỉ lệ $0{,}5\,\mathrm{AA}:0{,}4\,\mathrm{Aa}:0{,}1\,\mathrm{aa}$. Sau một thế hệ ngẫu phối, tỉ lệ các kiểu gene là bao nhiêu? Nếu thay vào đó quần thể tự thụ phấn ba thế hệ thì tỉ lệ dị hợp còn bao nhiêu?`,
        qEn: R`A population starts at $0.5\,\mathrm{AA}:0.4\,\mathrm{Aa}:0.1\,\mathrm{aa}$. What are the genotype proportions after one generation of random mating? If instead it self-fertilises for three generations, what share is heterozygous?`,
        answer: R`Ngẫu phối: $0{,}49\,\mathrm{AA}:0{,}42\,\mathrm{Aa}:0{,}09\,\mathrm{aa}$. Tự thụ ba thế hệ: dị hợp còn $0{,}05$, tức $5\%$.`,
        answerEn: R`Random mating: $0.49\,\mathrm{AA}:0.42\,\mathrm{Aa}:0.09\,\mathrm{aa}$. Three generations of selfing: $0.05$, or $5\%$, heterozygous.`,
        steps: [
          R`Tần số allele: $p=0{,}5+\tfrac{0{,}4}2=0{,}7$ và $q=0{,}3$.`,
          R`Ngẫu phối: $p^2=0{,}49$, $2pq=0{,}42$, $q^2=0{,}09$; tổng bằng $1$.`,
          R`Tự thụ: $0{,}4\cdot\left(\tfrac12\right)^3=0{,}05$.`,
        ],
        stepsEn: [
          R`$p=0.5+\tfrac{0.4}2=0.7$, $q=0.3$.`,
          R`Random mating: $p^2=0.49$, $2pq=0.42$, $q^2=0.09$; they sum to $1$.`,
          R`Selfing: $0.4\cdot\left(\tfrac12\right)^3=0.05$.`,
        ],
        checks: [
          { expr: "Rational(1,2)+Rational(4,10)/2", expect: "Rational(7,10)" },
          { expr: "2*Rational(7,10)*Rational(3,10)", expect: "Rational(42,100)" },
          { expr: "Rational(4,10)*Rational(1,2)**3", expect: "Rational(1,20)" },
        ],
      },
    ],
  },
];
