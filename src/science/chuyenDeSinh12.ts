/**
 * Sinh học lớp 12 theo chương trình GDPT 2018: liên kết và hoán vị gene, di truyền liên kết giới tính và phả hệ,
 * sinh thái quần thể và hiệu suất sinh thái, chọn lọc tự nhiên làm đổi tần số allele.
 * Đây là các mảng có nhiều câu nhất trong đề tốt nghiệp 2024–2026. Mỗi đáp số được kiểm bằng SymPy.
 */
import type { ChuyenDe } from "./chuyenDe.ts";

const R = String.raw;

export const sinh12: ChuyenDe[] = [
  {
    id: "lien-ket-hoan-vi",
    area: "sinh-hoc",
    title: ["Lớp 12 · Liên kết gene, hoán vị gene và bản đồ di truyền", "Grade 12 · Gene linkage, crossing over and genetic maps"],
    giaiThich: {
      vi: [
        R`Hai gene nằm trên cùng một nhiễm sắc thể có xu hướng di truyền cùng nhau: đó là liên kết gene. Khi đó phép lai không cho tỉ lệ $9:3:3:1$ như hai gene phân li độc lập. Cơ thể $\dfrac{AB}{ab}$ (dị hợp đều) và $\dfrac{Ab}{aB}$ (dị hợp chéo) có cùng kiểu gene từng locus nhưng cho giao tử khác nhau.`,
        R`Trong giảm phân, trao đổi chéo giữa hai chromatid không chị em tạo giao tử hoán vị. Với tần số hoán vị $f$, cơ thể $\dfrac{AB}{ab}$ cho giao tử liên kết $AB=ab=\dfrac{1-f}{2}$ và giao tử hoán vị $Ab=aB=\dfrac f2$. Luôn có $f\le50\%$, và giao tử hoán vị luôn chiếm tỉ lệ nhỏ hơn.`,
        R`Lai phân tích (lai với $\dfrac{ab}{ab}$) cho thấy thẳng tỉ lệ giao tử, nên $f$ bằng tổng tỉ lệ hai lớp kiểu hình ít nhất. Khoảng cách giữa hai gene trên bản đồ tính bằng centimorgan: $1\%$ hoán vị ứng với $1\ \mathrm{cM}$. Gene càng xa nhau thì hoán vị càng nhiều.`,
      ],
      en: [
        R`Two genes on the same chromosome tend to be inherited together: this is linkage. Crosses then do not give the $9:3:3:1$ ratio of independent genes. Individuals $\dfrac{AB}{ab}$ (coupling) and $\dfrac{Ab}{aB}$ (repulsion) carry the same alleles at each locus but produce different gametes.`,
        R`In meiosis, crossing over between non-sister chromatids makes recombinant gametes. With recombination frequency $f$, an $\dfrac{AB}{ab}$ individual gives parental gametes $AB=ab=\dfrac{1-f}{2}$ and recombinant gametes $Ab=aB=\dfrac f2$. Always $f\le50\%$, and recombinants are always the smaller classes.`,
        R`A test cross (with $\dfrac{ab}{ab}$) shows the gamete ratios directly, so $f$ is the combined share of the two rarest phenotype classes. Map distance is measured in centimorgans: $1\%$ recombination corresponds to $1\ \mathrm{cM}$. The farther apart two genes are, the more they recombine.`,
      ],
    },
    ungDung: [
      "Hiểu cách các nhà khoa học lập bản đồ gene, vì sao chọn giống dựa vào gene liên kết với tính trạng mong muốn, và giải dạng bài liên kết, hoán vị chiếm phần lớn câu quy luật di truyền trong đề.",
      "See how scientists map genes and why breeders select using markers linked to desired traits, and solve the linkage and crossing-over questions that dominate inheritance items on the exam.",
    ],
    kyNang: [
      "Đọc tỉ lệ từ dữ liệu đếm, nhận ra lớp nào là lớp hoán vị và đổi một tần số thành khoảng cách.",
      "Read proportions from counts, identify which classes are recombinant and turn a frequency into a distance.",
    ],
    luyen: [
      {
        q: R`Lai phân tích cây $\dfrac{AB}{ab}$ thu được $420$ cây kiểu hình trội cả hai tính trạng, $380$ cây lặn cả hai, $105$ cây chỉ trội về A và $95$ cây chỉ trội về B. Tính tần số hoán vị và khoảng cách giữa hai gene.`,
        qEn: R`A test cross of $\dfrac{AB}{ab}$ gives $420$ plants dominant for both traits, $380$ recessive for both, $105$ dominant only for A and $95$ dominant only for B. Find the recombination frequency and the distance between the genes.`,
        answer: R`Tần số hoán vị $20\%$, hai gene cách nhau $20\ \mathrm{cM}$.`,
        answerEn: R`Recombination frequency $20\%$; the genes are $20\ \mathrm{cM}$ apart.`,
        steps: [
          R`Hai lớp nhiều nhất ($420$ và $380$) là lớp liên kết; hai lớp ít nhất ($105$ và $95$) là lớp hoán vị.`,
          R`Tổng số cây $1000$, nên $f=\dfrac{105+95}{1000}=20\%$, tương ứng $20\ \mathrm{cM}$.`,
        ],
        stepsEn: [
          R`The two largest classes ($420$ and $380$) are parental; the two smallest ($105$ and $95$) are recombinant.`,
          R`There are $1000$ plants, so $f=\dfrac{105+95}{1000}=20\%$, or $20\ \mathrm{cM}$.`,
        ],
        checks: [{ expr: "Rational(105+95, 420+380+105+95)", expect: "Rational(1,5)" }],
      },
      {
        q: R`Cây $\dfrac{AB}{ab}$ có tần số hoán vị $20\%$ tự thụ phấn, hoán vị xảy ra như nhau ở cả hai giới, A và B trội hoàn toàn. Tính tỉ lệ cây con có kiểu hình lặn cả hai tính trạng.`,
        qEn: R`An $\dfrac{AB}{ab}$ plant with $20\%$ recombination is self-fertilised, with the same recombination in both sexes and complete dominance of A and B. Find the share of offspring recessive for both traits.`,
        answer: R`Tỉ lệ $16\%$.`,
        answerEn: R`$16\%$.`,
        steps: [
          R`Giao tử $ab$ là giao tử liên kết: $\dfrac{1-0{,}2}{2}=0{,}4$.`,
          R`Cây lặn cả hai cần $ab$ từ cả bố lẫn mẹ: $0{,}4\cdot0{,}4=0{,}16$. Nếu phân li độc lập thì chỉ là $\tfrac1{16}\approx6{,}25\%$.`,
        ],
        stepsEn: [
          R`The $ab$ gamete is parental: $\dfrac{1-0.2}{2}=0.4$.`,
          R`A double recessive needs $ab$ from both parents: $0.4\cdot0.4=0.16$. With independent genes it would be only $\tfrac1{16}\approx6.25\%$.`,
        ],
        checks: [{ expr: "((1-Rational(2,10))/2)**2", expect: "Rational(4,25)" }],
      },
    ],
  },
  {
    id: "lien-ket-gioi-tinh",
    area: "sinh-hoc",
    title: ["Lớp 12 · Di truyền liên kết với giới tính và phân tích phả hệ", "Grade 12 · Sex-linked inheritance and pedigree analysis"],
    giaiThich: {
      vi: [
        R`Ở người, nữ có cặp nhiễm sắc thể giới tính $XX$, nam có $XY$. Gene nằm trên $X$ mà không có trên $Y$ thì nam chỉ có một allele, nên một allele lặn như $X^a$ đã đủ biểu hiện bệnh. Vì vậy bệnh lặn liên kết $X$ như máu khó đông, mù màu đỏ–lục gặp ở nam nhiều hơn hẳn ở nữ.`,
        R`Con trai nhận $X$ từ mẹ và $Y$ từ bố, con gái nhận một $X$ từ mỗi người. Bố bệnh $X^aY$ truyền $X^a$ cho mọi con gái nhưng không truyền cho con trai. Mẹ mang gene $X^AX^a$ có khả năng sinh con trai bệnh với xác suất $\tfrac12$.`,
        R`Khi đọc phả hệ: bố mẹ bình thường sinh con bệnh thì bệnh do allele lặn; nếu có con gái bệnh mà bố bình thường thì gene không thể nằm trên $X$, phải trên nhiễm sắc thể thường. Bệnh trội liên kết $X$ thì bố bệnh truyền cho mọi con gái. Luôn nêu rõ giả thiết trước khi tính xác suất.`,
      ],
      en: [
        R`In humans, females have $XX$ and males $XY$. A gene on $X$ with no copy on $Y$ gives males a single allele, so one recessive allele such as $X^a$ is enough to show the condition. That is why X-linked recessive conditions such as haemophilia and red–green colour blindness are far more common in males.`,
        R`Sons get $X$ from their mother and $Y$ from their father; daughters get one $X$ from each. An affected father $X^aY$ passes $X^a$ to every daughter and never to a son. A carrier mother $X^AX^a$ has an affected son with probability $\tfrac12$.`,
        R`Reading pedigrees: unaffected parents with an affected child point to a recessive allele; an affected daughter with an unaffected father rules out X-linkage, so the gene is autosomal. In X-linked dominant conditions an affected father passes it to every daughter. State your assumptions before computing probabilities.`,
      ],
    },
    ungDung: [
      "Hiểu vì sao tư vấn di truyền hỏi về bên ngoại, vì sao mù màu thường gặp ở con trai, và giải câu phả hệ có mặt trong mọi đề tốt nghiệp Sinh học gần đây.",
      "See why genetic counsellors ask about the mother's side and why colour blindness is mostly seen in boys, and solve the pedigree items that appear on every recent graduation biology exam.",
    ],
    kyNang: [
      "Lập luận loại trừ từ dữ kiện phả hệ, tách xác suất theo giới tính của con và kiểm tra giả thiết trước khi tính.",
      "Reason by elimination from pedigree facts, split probabilities by the child's sex and check assumptions before computing.",
    ],
    luyen: [
      {
        q: R`Mẹ có kiểu gene $X^AX^a$ (mang gene máu khó đông), bố bình thường $X^AY$. Tính xác suất họ sinh một con trai bị bệnh, và xác suất một đứa con gái của họ mang gene bệnh.`,
        qEn: R`The mother is $X^AX^a$ (a haemophilia carrier) and the father is unaffected, $X^AY$. Find the probability that a child is an affected son, and the probability that a daughter of theirs is a carrier.`,
        answer: R`Con trai bệnh: $\tfrac14$ trên tổng số con; mỗi con gái có xác suất mang gene $\tfrac12$ và không bị bệnh.`,
        answerEn: R`An affected son: $\tfrac14$ of all children; each daughter is a carrier with probability $\tfrac12$ and is unaffected.`,
        steps: [
          R`Con trai nhận $Y$ từ bố và $X^a$ từ mẹ với xác suất $\tfrac12$. Xác suất sinh con trai là $\tfrac12$, nên con trai bệnh chiếm $\tfrac12\cdot\tfrac12=\tfrac14$.`,
          R`Con gái luôn nhận $X^A$ từ bố, nên không bệnh; mang gene khi nhận $X^a$ từ mẹ, xác suất $\tfrac12$.`,
        ],
        stepsEn: [
          R`A son gets $Y$ from his father and $X^a$ from his mother with probability $\tfrac12$. A child is a son with probability $\tfrac12$, so affected sons are $\tfrac12\cdot\tfrac12=\tfrac14$.`,
          R`A daughter always gets $X^A$ from her father, so she is unaffected; she is a carrier if she gets $X^a$ from her mother, probability $\tfrac12$.`,
        ],
        checks: [
          { expr: "Rational(1,2)*Rational(1,2)", expect: "Rational(1,4)" },
          { expr: "Rational(1,2)", expect: "Rational(1,2)" },
        ],
      },
      {
        q: R`Một phép lai ở ruồi giấm: ruồi cái mắt trắng $X^wX^w$ lai với ruồi đực mắt đỏ $X^WY$. Tỉ lệ kiểu hình ở đời con theo giới tính là bao nhiêu? Lai ngược lại (cái đỏ thuần chủng, đực trắng) thì sao?`,
        qEn: R`In fruit flies, a white-eyed female $X^wX^w$ is crossed with a red-eyed male $X^WY$. What are the offspring phenotypes by sex? What about the reciprocal cross (pure red female, white male)?`,
        answer: R`Phép lai đầu: mọi con cái mắt đỏ, mọi con đực mắt trắng, tức một nửa số con mắt đỏ. Lai ngược: mọi con đều mắt đỏ. Kết quả khác nhau khi đổi vai bố mẹ là dấu hiệu gene trên $X$.`,
        answerEn: R`First cross: all daughters red-eyed and all sons white-eyed, so half the offspring are red-eyed. Reciprocal: all offspring red-eyed. Different results when the parents' roles swap are the sign of an X-linked gene.`,
        steps: [
          R`Con cái nhận $X^W$ từ bố và $X^w$ từ mẹ: $X^WX^w$, mắt đỏ. Con đực nhận $X^w$ từ mẹ: $X^wY$, mắt trắng.`,
          R`Lai ngược: mẹ $X^WX^W$ cho mọi con $X^W$, nên con cái $X^WX^w$ và con đực $X^WY$ đều mắt đỏ.`,
        ],
        stepsEn: [
          R`Daughters get $X^W$ from the father and $X^w$ from the mother: $X^WX^w$, red. Sons get $X^w$ from the mother: $X^wY$, white.`,
          R`Reciprocal: the $X^WX^W$ mother gives $X^W$ to every child, so daughters $X^WX^w$ and sons $X^WY$ are all red.`,
        ],
        checks: [{ expr: "Rational(1,2)*1 + Rational(1,2)*0", expect: "Rational(1,2)" }],
      },
    ],
  },
  {
    id: "sinh-thai-quan-the",
    area: "sinh-hoc",
    title: ["Lớp 12 · Sinh thái: kích thước quần thể, chuỗi thức ăn và hiệu suất sinh thái", "Grade 12 · Ecology: population size, food chains and ecological efficiency"],
    giaiThich: {
      vi: [
        R`Kích thước quần thể thay đổi theo sinh sản, tử vong, nhập cư và xuất cư. Trong điều kiện thuận lợi, với tốc độ tăng mỗi năm $r$ không đổi, $N_t=N_0(1+r)^t$: tăng theo hàm mũ. Thực tế nguồn sống có hạn nên quần thể thường tăng chậm dần rồi dao động quanh sức chứa của môi trường (đường cong chữ S).`,
        R`Ước lượng số cá thể động vật bằng phương pháp bắt, đánh dấu, thả, bắt lại: đánh dấu $M$ con, lần sau bắt $C$ con thấy $m$ con có dấu. Nếu các con trộn lẫn ngẫu nhiên thì $\dfrac mC\approx\dfrac MN$, nên $N\approx\dfrac{MC}{m}$. Thực vật thì đếm trong các ô tiêu chuẩn chọn ngẫu nhiên.`,
        R`Năng lượng đi qua chuỗi thức ăn từ sinh vật sản xuất lên các bậc dinh dưỡng cao hơn, mỗi bậc mất phần lớn qua hô hấp và chất thải. Hiệu suất sinh thái là tỉ lệ năng lượng bậc sau trên bậc trước, thường khoảng $10\%$. Vì vậy chuỗi thức ăn hiếm khi quá $4$ hoặc $5$ bậc, và ăn thực vật nuôi được nhiều người hơn ăn thịt.`,
      ],
      en: [
        R`Population size changes through births, deaths, immigration and emigration. Under good conditions with a constant yearly growth rate $r$, $N_t=N_0(1+r)^t$: exponential growth. In reality resources are limited, so populations usually slow down and fluctuate around the carrying capacity (an S-shaped curve).`,
        R`Animal numbers are estimated by capture–mark–recapture: mark $M$ animals, later catch $C$ and find $m$ marked. If animals mix at random, $\dfrac mC\approx\dfrac MN$, so $N\approx\dfrac{MC}{m}$. Plants are counted in randomly placed quadrats.`,
        R`Energy flows up a food chain from producers to higher trophic levels, and each level loses most of it through respiration and waste. Ecological efficiency is the ratio of energy at one level to the level below, typically about $10\%$. That is why food chains rarely exceed $4$ or $5$ levels, and why plant food feeds more people than meat.`,
      ],
    },
    ungDung: [
      "Ước lượng số cá trong ao hay số chim trong vườn quốc gia, hiểu vì sao cá voi xanh ăn sinh vật phù du lại sống được, vì sao tháp năng lượng luôn hẹp dần lên trên, và giải phần sinh thái chiếm khoảng một phần tư đề tốt nghiệp.",
      "Estimate the fish in a pond or the birds in a national park, see why blue whales can live on plankton and why energy pyramids always narrow upwards, and solve the ecology part that makes up about a quarter of the graduation exam.",
    ],
    kyNang: [
      "Dùng tỉ lệ để ước lượng một số lớn không đếm trực tiếp được, làm việc với hàm mũ và nhân liên tiếp các tỉ lệ phần trăm.",
      "Use ratios to estimate a large number that cannot be counted directly, work with exponentials and chain percentages.",
    ],
    luyen: [
      {
        q: R`Đánh dấu $50$ con cá trong một hồ rồi thả lại. Một tuần sau bắt $40$ con, thấy $10$ con có dấu. Ước lượng số cá trong hồ.`,
        qEn: R`Fifty fish in a lake are marked and released. A week later $40$ are caught, of which $10$ are marked. Estimate the number of fish in the lake.`,
        answer: R`Khoảng $200$ con.`,
        answerEn: R`About $200$ fish.`,
        steps: [
          R`Tỉ lệ cá có dấu trong lần bắt sau: $10/40=\tfrac14$.`,
          R`Coi tỉ lệ này bằng tỉ lệ trong cả hồ: $50/N=\tfrac14$ nên $N\approx200$. Kết quả sai lệch nếu dấu bị mất hoặc cá có dấu dễ bị bắt hơn.`,
        ],
        stepsEn: [
          R`Share marked in the second catch: $10/40=\tfrac14$.`,
          R`Assume the lake has the same share: $50/N=\tfrac14$, so $N\approx200$. The estimate is off if marks are lost or marked fish are easier to catch.`,
        ],
        checks: [{ expr: "50*40/10", expect: "200" }],
      },
      {
        q: R`Sinh vật sản xuất trên một cánh đồng tích lũy $1\,000\,000\ \mathrm{kcal}$. Hiệu suất sinh thái mỗi bậc là $10\%$. Động vật ăn thịt bậc 1 (bậc dinh dưỡng cấp 3) nhận được bao nhiêu năng lượng?`,
        qEn: R`Producers in a field store $1\,000\,000\ \mathrm{kcal}$. Ecological efficiency is $10\%$ at each step. How much energy reaches the first-level carnivores (third trophic level)?`,
        answer: R`Khoảng $10\,000\ \mathrm{kcal}$.`,
        answerEn: R`About $10\,000\ \mathrm{kcal}$.`,
        steps: [
          R`Bậc 2 (động vật ăn cỏ): $10\%$ của $1\,000\,000$ là $100\,000\ \mathrm{kcal}$.`,
          R`Bậc 3: $10\%$ của $100\,000$ là $10\,000\ \mathrm{kcal}$, chỉ còn $1\%$ năng lượng ban đầu.`,
        ],
        stepsEn: [
          R`Level 2 (herbivores): $10\%$ of $1\,000\,000$ is $100\,000\ \mathrm{kcal}$.`,
          R`Level 3: $10\%$ of $100\,000$ is $10\,000\ \mathrm{kcal}$, just $1\%$ of the start.`,
        ],
        checks: [{ expr: "1000000*Rational(1,10)**2", expect: "10000" }],
      },
      {
        q: R`Một quần thể có $1000$ cá thể, tỉ lệ sinh $12\%$ và tỉ lệ tử $4\%$ mỗi năm, không có di cư. Ước lượng số cá thể sau $2$ năm nếu các tỉ lệ không đổi.`,
        qEn: R`A population of $1000$ has a $12\%$ yearly birth rate and a $4\%$ death rate, with no migration. Estimate its size after $2$ years if the rates stay fixed.`,
        answer: R`Khoảng $1166$ cá thể.`,
        answerEn: R`About $1166$ individuals.`,
        steps: [
          R`Tốc độ tăng mỗi năm: $r=12\%-4\%=8\%$.`,
          R`Sau $2$ năm: $1000\cdot1{,}08^2=1166{,}4$, làm tròn khoảng $1166$ cá thể.`,
        ],
        stepsEn: [
          R`Yearly growth rate: $r=12\%-4\%=8\%$.`,
          R`After $2$ years: $1000\cdot1.08^2=1166.4$, about $1166$ individuals.`,
        ],
        checks: [{ expr: "1000*(1+Rational(12,100)-Rational(4,100))**2", expect: "Rational(11664,10)" }],
      },
    ],
  },
  {
    id: "chon-loc-tu-nhien",
    area: "sinh-hoc",
    title: ["Lớp 12 · Tiến hóa: chọn lọc tự nhiên làm thay đổi tần số allele", "Grade 12 · Evolution: natural selection changes allele frequencies"],
    lab: "selection",
    giaiThich: {
      vi: [
        R`Tiến hóa nhỏ là sự thay đổi tần số allele và thành phần kiểu gene của quần thể qua các thế hệ. Các nhân tố tiến hóa gồm đột biến (tạo allele mới, là nguồn biến dị sơ cấp), di nhập gene, giao phối không ngẫu nhiên, các yếu tố ngẫu nhiên (phiêu bạt di truyền, rõ nhất ở quần thể nhỏ) và chọn lọc tự nhiên. Chỉ chọn lọc tự nhiên làm quần thể thích nghi một cách có hướng.`,
        R`Chọn lọc tự nhiên tác động trực tiếp lên kiểu hình, qua đó gián tiếp lên kiểu gene. Ví dụ đơn giản nhất: kiểu gene $aa$ chết trước khi sinh sản, còn $AA$ và $Aa$ sống như nhau, quần thể giao phối ngẫu nhiên. Nếu thế hệ này có tần số allele $a$ là $q$ thì thế hệ sau có $q'=\dfrac{q}{1+q}$, và sau $n$ thế hệ $q_n=\dfrac{q_0}{1+nq_0}$.`,
        R`Công thức này cho thấy chọn lọc chống allele lặn rất chậm khi allele đã hiếm, vì allele lặn ẩn trong cá thể dị hợp không bị đào thải. Đây cũng là cách vi khuẩn kháng kháng sinh và sâu kháng thuốc tăng lên: thuốc là áp lực chọn lọc giữ lại những cá thể vốn đã mang allele kháng. Kéo thanh trượt bên dưới để thấy tần số $q$ giảm qua các thế hệ.`,
      ],
      en: [
        R`Microevolution is change in a population's allele frequencies and genotype mix across generations. The evolutionary forces are mutation (new alleles, the primary source of variation), gene flow, non-random mating, chance events (genetic drift, strongest in small populations) and natural selection. Only natural selection adapts a population in a consistent direction.`,
        R`Natural selection acts directly on phenotypes and through them on genotypes. The simplest case: $aa$ dies before reproducing, $AA$ and $Aa$ survive equally, and mating is random. If allele $a$ has frequency $q$ now, the next generation has $q'=\dfrac{q}{1+q}$, and after $n$ generations $q_n=\dfrac{q_0}{1+nq_0}$.`,
        R`The formula shows that selection against a recessive allele becomes very slow once it is rare, because recessive alleles hidden in heterozygotes escape removal. The same logic explains rising antibiotic-resistant bacteria and pesticide-resistant pests: the chemical is a selection pressure that keeps individuals already carrying resistance alleles. Drag the slider below to watch $q$ fall over the generations.`,
      ],
    },
    ungDung: [
      "Hiểu vì sao phải uống kháng sinh đủ liều, vì sao bệnh di truyền lặn không tự biến mất, cách sâu hại thích nghi với thuốc trừ sâu, và giải các câu tiến hóa có số liệu trong đề tốt nghiệp.",
      "See why antibiotics must be taken in full courses, why recessive genetic diseases do not simply vanish and how pests adapt to pesticides, and solve the data-based evolution questions on the graduation exam.",
    ],
    kyNang: [
      "Lập công thức truy hồi từ một quy tắc, chứng minh công thức tổng quát bằng quy nạp và đọc xu hướng của một dãy số.",
      "Build a recurrence from a rule, prove its closed form by induction and read the trend of a sequence.",
    ],
    luyen: [
      {
        q: R`Quần thể giao phối ngẫu nhiên có tần số allele $a$ là $0{,}5$. Kiểu gene $aa$ chết trước tuổi sinh sản. Tính tần số allele $a$ sau $1$ thế hệ và sau $3$ thế hệ.`,
        qEn: R`A randomly mating population has allele $a$ at frequency $0.5$. Genotype $aa$ dies before breeding age. Find the frequency of $a$ after $1$ and after $3$ generations.`,
        answer: R`Sau $1$ thế hệ $q=\tfrac13\approx0{,}33$; sau $3$ thế hệ $q=0{,}2$.`,
        answerEn: R`After $1$ generation $q=\tfrac13\approx0.33$; after $3$ generations $q=0.2$.`,
        steps: [
          R`Một thế hệ: $q_1=\dfrac{0{,}5}{1+0{,}5}=\tfrac13$.`,
          R`Ba thế hệ: $q_3=\dfrac{0{,}5}{1+3\cdot0{,}5}=\dfrac{0{,}5}{2{,}5}=0{,}2$.`,
          R`Kiểm bằng cách lặp: $\tfrac13\to\tfrac14\to\tfrac15$, khớp công thức tổng quát.`,
        ],
        stepsEn: [
          R`One generation: $q_1=\dfrac{0.5}{1+0.5}=\tfrac13$.`,
          R`Three generations: $q_3=\dfrac{0.5}{1+3\cdot0.5}=\dfrac{0.5}{2.5}=0.2$.`,
          R`Check by iterating: $\tfrac13\to\tfrac14\to\tfrac15$, matching the closed form.`,
        ],
        checks: [
          { expr: "Rational(1,2)/(1+Rational(1,2))", expect: "Rational(1,3)" },
          { expr: "Rational(1,2)/(1+3*Rational(1,2))", expect: "Rational(1,5)" },
        ],
      },
      {
        q: R`Theo mô hình trên, cần bao nhiêu thế hệ để tần số allele $a$ giảm từ $0{,}02$ xuống $0{,}01$?`,
        qEn: R`In the same model, how many generations does it take for allele $a$ to fall from $0.02$ to $0.01$?`,
        answer: R`Cần $50$ thế hệ.`,
        answerEn: R`$50$ generations.`,
        steps: [
          R`Giải $\dfrac{0{,}02}{1+0{,}02\,n}=0{,}01$ nên $0{,}02=0{,}01+0{,}0002\,n$.`,
          R`Suy ra $n=50$. Từ $0{,}5$ xuống $0{,}25$ chỉ cần $2$ thế hệ: allele càng hiếm, chọn lọc càng chậm.`,
        ],
        stepsEn: [
          R`Solve $\dfrac{0.02}{1+0.02\,n}=0.01$, so $0.02=0.01+0.0002\,n$.`,
          R`Hence $n=50$. Going from $0.5$ to $0.25$ takes only $2$ generations: the rarer the allele, the slower the selection.`,
        ],
        checks: [
          { expr: "solve(Eq(Rational(2,100)/(1+Rational(2,100)*n), Rational(1,100)), n)[0]", expect: "50" },
          { expr: "solve(Eq(Rational(1,2)/(1+Rational(1,2)*n), Rational(1,4)), n)[0]", expect: "2" },
        ],
      },
    ],
  },
];
