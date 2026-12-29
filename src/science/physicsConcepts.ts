import type { ScienceLayer } from "./lessons.ts";

type Pair = [string, string];

export type PhysicsConceptId = "spectrum" | "radiation" | "interference" | "current" | "magnetic" | "optics" | "motion";

export type PhysicsConcept = {
  id: PhysicsConceptId;
  label: Pair;
  title: Pair;
  core: Pair;
  formula: Pair;
  use: Pair;
  limits: Pair;
  example: Pair;
  drill: ScienceLayer["drill"];
};

/** hc expressed in eV·nm, from the exact SI constants h, c and e. */
export const HC_EV_NM = 1239.8419843320025;
/** Wien displacement constant b in m·K. */
const WIEN_B = 2.897771955e-3;
/** Stefan–Boltzmann constant in W·m⁻²·K⁻⁴. */
const STEFAN_BOLTZMANN = 5.670374419e-8;
/** Vacuum permeability used in the long straight wire formula, in T·m/A. */
const MU0_OVER_TWO_PI = 2e-7;

/** Photon energy in electronvolts for a wavelength in nanometres. */
export function photonEnergyEv(wavelengthNm: number) {
  return HC_EV_NM / wavelengthNm;
}

/** Peak wavelength in nanometres of a blackbody at absolute temperature `temperatureK`. */
export function wienWavelengthNm(temperatureK: number) {
  return (WIEN_B / temperatureK) * 1e9;
}

/** Total blackbody power emitted per square metre of surface, in W/m². */
export function blackbodyFluxWm2(temperatureK: number) {
  return STEFAN_BOLTZMANN * temperatureK ** 4;
}

/** Young double-slit fringe spacing in millimetres. */
export function fringeSpacingMm(wavelengthNm: number, slitSeparationMm: number, screenDistanceM: number) {
  const wavelengthM = wavelengthNm * 1e-9;
  const separationM = slitSeparationMm * 1e-3;
  return (wavelengthM * screenDistanceM / separationM) * 1e3;
}

/** Peak value of a sinusoidal voltage or current with the given RMS value. */
export function peakFromRms(rms: number) {
  return rms * Math.SQRT2;
}

/** Current through a resistor for a DC voltage or an AC RMS voltage. */
export function resistorCurrent(voltage: number, resistanceOhm: number) {
  return voltage / resistanceOhm;
}

/** Average power in a resistor for a DC voltage or an AC RMS voltage. */
export function resistorPower(voltage: number, resistanceOhm: number) {
  return (voltage * voltage) / resistanceOhm;
}

/** Magnetic field in microtesla at distance `distanceM` from a long straight wire carrying `currentA`. */
export function straightWireFieldMicroTesla(currentA: number, distanceM: number) {
  return (MU0_OVER_TWO_PI * currentA / distanceM) * 1e6;
}

export const physicsConcepts: PhysicsConcept[] = [
  {
    id: "spectrum",
    label: ["Quang phổ", "Spectrum"],
    title: [
      "Quang phổ: mỗi nguyên tử có một mã vạch riêng",
      "Spectra: every atom has its own barcode",
    ],
    core: [
      "Quang phổ là sự phân bố cường độ bức xạ theo bước sóng hoặc tần số. Nguồn nóng, đặc phát quang phổ liên tục trải dài nhiều bước sóng. Khí loãng bị kích thích phát các vạch sáng rời rạc; khí lạnh nằm trước nguồn liên tục hấp thụ đúng những bước sóng ấy, để lại các vạch tối. Bốn vạch nhìn thấy của hydrogen là 656 nm (đỏ Hα), 486 nm (lam Hβ), 434 nm (tím Hγ) và 410 nm (tím Hδ).",
      "A spectrum is the distribution of radiation intensity over wavelength or frequency. A hot, dense source emits a continuous spectrum spread across many wavelengths. A low-density excited gas emits discrete bright lines; cool gas in front of a continuous source absorbs those same wavelengths, leaving dark lines. The four visible hydrogen lines are 656 nm (red Hα), 486 nm (blue Hβ), 434 nm (violet Hγ) and 410 nm (violet Hδ).",
    ],
    formula: [
      "Với photon ánh sáng: $E=hf=\\dfrac{hc}{\\lambda}$ và $c=\\lambda f$. Trong chân không $c\\approx3{,}00\\times10^8\\ \\mathrm{m/s}$, $h\\approx6{,}626\\times10^{-34}\\ \\mathrm{J\\cdot s}$; tiện dụng $hc\\approx1240\\ \\mathrm{eV\\cdot nm}$.",
      "For a light photon: $E=hf=\\dfrac{hc}{\\lambda}$ and $c=\\lambda f$. In vacuum $c\\approx3.00\\times10^8\\ \\mathrm{m/s}$, $h\\approx6.626\\times10^{-34}\\ \\mathrm{J\\cdot s}$; a handy value is $hc\\approx1240\\ \\mathrm{eV\\cdot nm}$.",
    ],
    use: [
      "Các nhà thiên văn đọc vạch quang phổ của sao và thiên hà để biết nguyên tố nào có mặt. Vạch bị dịch về phía đỏ cho biết nguồn đang lùi xa; dịch về phía xanh tím cho biết nguồn đang tiến lại gần (hiệu ứng Doppler). Trong phòng thí nghiệm, quang phổ hấp thụ giúp nhận diện chất và đo nồng độ.",
      "Astronomers read the spectral lines of stars and galaxies to identify which elements are present. Lines shifted toward the red show a receding source; shifts toward the blue-violet show an approaching source (the Doppler effect). In the laboratory, absorption spectra help identify substances and measure concentrations.",
    ],
    limits: [
      "Vạch đặc trưng chỉ rõ nguyên tử hoặc ion trong điều kiện phù hợp; nhiệt độ cao, mật độ lớn hoặc điện trường mạnh có thể làm vạch rộng và chồng lấp. Bước sóng trong không khí hơi khác trong chân không. Màu trên màn hình chỉ là xấp xỉ cảm nhận của mắt; bức xạ ngoài vùng nhìn thấy không nhìn thấy trực tiếp.",
      "Characteristic lines identify an atom or ion under suitable conditions; high temperature, high density or strong electric fields can broaden and overlap them. Wavelengths in air differ slightly from those in vacuum. Screen colours only approximate human perception; radiation outside the visible range cannot be seen directly.",
    ],
    example: [
      "Ánh sáng lục 550 nm có $E=hc/\\lambda\\approx2{,}254\\ \\mathrm{eV}$. Vạch đỏ Hα của hydrogen ở 656 nm có năng lượng thấp hơn, $E\\approx1{,}890\\ \\mathrm{eV}$, vì bước sóng càng dài thì năng lượng photon càng nhỏ.",
      "Green light at 550 nm has $E=hc/\\lambda\\approx2.254\\ \\mathrm{eV}$. The red Hα line of hydrogen at 656 nm has lower energy, $E\\approx1.890\\ \\mathrm{eV}$, because a longer wavelength means a less energetic photon.",
    ],
    drill: {
      q: "Một photon ánh sáng có bước sóng $500\\ \\mathrm{nm}$. Tính năng lượng của nó theo eV, làm tròn đến 3 chữ số thập phân.",
      qEn: "A light photon has wavelength $500\\ \\mathrm{nm}$. Find its energy in eV, rounded to 3 decimal places.",
      steps: [
        "Dùng $E=hc/\\lambda$ với hằng số tiện dụng $hc\\approx1239{,}84\\ \\mathrm{eV\\cdot nm}$.",
        "Thay số: $E\\approx\\dfrac{1239{,}84}{500}$.",
        "$E\\approx2{,}47968\\ \\mathrm{eV}$, làm tròn thành $2{,}480\\ \\mathrm{eV}$.",
      ],
      stepsEn: [
        "Use $E=hc/\\lambda$ with the convenient constant $hc\\approx1239.84\\ \\mathrm{eV\\cdot nm}$.",
        "Substitute: $E\\approx\\dfrac{1239.84}{500}$.",
        "$E\\approx2.47968\\ \\mathrm{eV}$, which rounds to $2.480\\ \\mathrm{eV}$.",
      ],
      answer: "Khoảng $2{,}480\\ \\mathrm{eV}$.",
      answerEn: "About $2.480\\ \\mathrm{eV}$.",
    },
  },
  {
    id: "radiation",
    label: ["Bức xạ nhiệt", "Thermal radiation"],
    title: [
      "Bức xạ nhiệt: vật càng nóng phát càng mạnh và lệch về sóng ngắn",
      "Thermal radiation: hotter objects radiate more and at shorter wavelengths",
    ],
    core: [
      "Mọi vật có nhiệt độ tuyệt đối lớn hơn $0\\ \\mathrm{K}$ đều phát bức xạ điện từ. Vật hấp thụ và phát hoàn hảo gọi là vật đen; phổ của nó chỉ phụ thuộc nhiệt độ. Khi nhiệt độ tăng, tổng năng lượng phát ra trên mỗi mét vuông tăng rất nhanh và bước sóng đỉnh dịch về phía sóng ngắn. Sắt nung chuyển dần từ đỏ sang vàng rồi trắng. Tia cực tím năng lượng cao, tia X và tia gamma là bức xạ ion hóa; ánh sáng nhìn thấy, hồng ngoại, vi ba và sóng radio nói chung không ion hóa ở cường độ thông thường.",
      "Every object with absolute temperature above $0\\ \\mathrm{K}$ emits electromagnetic radiation. An ideal absorber and emitter is called a blackbody; its spectrum depends only on temperature. As temperature rises, the total power emitted per square metre grows rapidly and the peak wavelength shifts toward shorter waves. Heated iron glows from red to yellow to white. High-energy ultraviolet, X-rays and gamma rays are ionizing radiation; visible light, infrared, microwaves and radio waves are generally non-ionizing at ordinary intensities.",
    ],
    formula: [
      "$\\lambda_{\\max}T=b$ với $b\\approx2{,}898\\times10^{-3}\\ \\mathrm{m\\cdot K}$; $\\quad M=\\sigma T^4$ với $\\sigma\\approx5{,}670\\times10^{-8}\\ \\mathrm{W\\cdot m^{-2}\\cdot K^{-4}}$. Trong hai công thức, $T$ là nhiệt độ tuyệt đối tính bằng kelvin (K).",
      "$\\lambda_{\\max}T=b$ with $b\\approx2.898\\times10^{-3}\\ \\mathrm{m\\cdot K}$; $\\quad M=\\sigma T^4$ with $\\sigma\\approx5.670\\times10^{-8}\\ \\mathrm{W\\cdot m^{-2}\\cdot K^{-4}}$. In both formulas, $T$ is absolute temperature in kelvin (K).",
    ],
    use: [
      "Camera nhiệt ghi tia hồng ngoại do người, động vật và máy móc phát ra. Mặt Trời có $T\\approx5772\\ \\mathrm{K}$ nên đỉnh phổ ở khoảng 502 nm, trong vùng nhìn thấy; ở ngoài bầu khí quyển Trái Đất, công suất nhận được chỉ khoảng $1361\\ \\mathrm{W/m^2}$ vì khoảng cách rất lớn. Khí quyển còn hấp thụ và phản xạ một phần, nên lúc trưa trời quang mặt đất chỉ nhận khoảng $1000\\ \\mathrm{W/m^2}$. Trong xây dựng, lớp phủ mái phản xạ hồng ngoại giúp giảm hấp thụ nhiệt.",
      "Thermal cameras record the infrared radiated by people, animals and machinery. The Sun has $T\\approx5772\\ \\mathrm{K}$, so its spectrum peaks near 502 nm, in the visible range; above Earth's atmosphere the power received is only about $1361\\ \\mathrm{W/m^2}$ because of the huge distance. The atmosphere absorbs and reflects part of it, so the ground gets only about $1000\\ \\mathrm{W/m^2}$ at noon on a clear day. In buildings, roof coatings that reflect infrared help reduce heat absorption.",
    ],
    limits: [
      "Vật đen là lý tưởng hóa; vật thật phát kém hơn ở nhiều bước sóng (độ phát xạ nhỏ hơn 1). Định luật Wien cho bước sóng đỉnh khi phổ vẽ theo bước sóng, không phải theo tần số. $M=\\sigma T^4$ là công suất trên mỗi mét vuông bề mặt, không phải toàn bộ vật; muốn có công suất toàn phần phải nhân thêm diện tích bề mặt. Phải dùng kelvin, không dùng độ C. Không phải mọi bức xạ đều là bức xạ nhiệt.",
      "A blackbody is an idealization; real objects emit less than ideal at many wavelengths (emissivity below 1). Wien's law gives the peak wavelength when the spectrum is plotted against wavelength, not frequency. $M=\\sigma T^4$ is power per square metre of surface, not the whole object; multiply by surface area for total power. Use kelvin, not degrees Celsius. Not all radiation is thermal radiation.",
    ],
    example: [
      "Mặt Trời với $T\\approx5772\\ \\mathrm{K}$ có $\\lambda_{\\max}=b/T\\approx502\\ \\mathrm{nm}$ và $M\\approx6{,}3\\times10^7\\ \\mathrm{W/m^2}$. Cơ thể người ở $T\\approx310\\ \\mathrm{K}$ có $\\lambda_{\\max}\\approx9{,}3\\ \\mu\\mathrm{m}$ (hồng ngoại) và $M\\approx524\\ \\mathrm{W/m^2}$.",
      "The Sun at $T\\approx5772\\ \\mathrm{K}$ has $\\lambda_{\\max}=b/T\\approx502\\ \\mathrm{nm}$ and $M\\approx6.3\\times10^7\\ \\mathrm{W/m^2}$. A human body at $T\\approx310\\ \\mathrm{K}$ has $\\lambda_{\\max}\\approx9.3\\ \\mu\\mathrm{m}$ (infrared) and $M\\approx524\\ \\mathrm{W/m^2}$.",
    ],
    drill: {
      q: "Một ngôi sao giả định là vật đen có nhiệt độ bề mặt $4000\\ \\mathrm{K}$. Tìm bước sóng đỉnh của phổ, làm tròn đến 1 nm, và cho biết nó thuộc vùng nào.",
      qEn: "A star modelled as a blackbody has surface temperature $4000\\ \\mathrm{K}$. Find its peak wavelength, rounded to 1 nm, and name the spectral region.",
      steps: [
        "Dùng $\\lambda_{\\max}=b/T$ với $b\\approx2{,}898\\times10^{-3}\\ \\mathrm{m\\cdot K}$.",
        "$\\lambda_{\\max}\\approx\\dfrac{2{,}898\\times10^{-3}}{4000}\\approx7{,}244\\times10^{-7}\\ \\mathrm{m}$.",
        "Đổi sang nanomét: $7{,}244\\times10^{-7}\\ \\mathrm{m}=724\\ \\mathrm{nm}$, gần ranh giới đỏ và hồng ngoại.",
      ],
      stepsEn: [
        "Use $\\lambda_{\\max}=b/T$ with $b\\approx2.898\\times10^{-3}\\ \\mathrm{m\\cdot K}$.",
        "$\\lambda_{\\max}\\approx\\dfrac{2.898\\times10^{-3}}{4000}\\approx7.244\\times10^{-7}\\ \\mathrm{m}$.",
        "Convert to nanometres: $7.244\\times10^{-7}\\ \\mathrm{m}=724\\ \\mathrm{nm}$, near the red edge of the visible range.",
      ],
      answer: "Khoảng $724\\ \\mathrm{nm}$, vùng đỏ sẫm.",
      answerEn: "About $724\\ \\mathrm{nm}$, deep red.",
    },
  },
  {
    id: "interference",
    label: ["Giao thoa sóng", "Wave interference"],
    title: [
      "Giao thoa sóng: hai sóng gặp nhau tạo vân sáng và vân tối",
      "Wave interference: two waves meet to form bright and dark fringes",
    ],
    core: [
      "Khi hai sóng kết hợp gặp nhau, độ dời tại mỗi điểm là tổng các độ dời. Nếu hiệu đường đi bằng số nguyên lần bước sóng, hai sóng cùng pha và tăng cường nhau; nếu hiệu đường đi bằng nửa bước sóng lẻ, chúng ngược pha và triệt tiêu nhau. Ánh sáng đơn sắc qua hai khe hẹp chiếu lên màn cho các vân sáng, tối xen kẽ. Tai nghe chống ồn chủ động tạo sóng gần ngược pha với tiếng ồn để giảm nó.",
      "When two coherent waves meet, the displacement at each point is the sum of their displacements. If the path difference is a whole number of wavelengths, the waves are in phase and reinforce each other; if it is an odd number of half-wavelengths, they are out of phase and cancel. Monochromatic light through two narrow slits forms alternating bright and dark fringes on a screen. Noise-cancelling headphones create waves nearly out of phase with incoming noise to reduce it.",
    ],
    formula: [
      "$\\Delta=d\\sin\\theta$; vân sáng khi $\\Delta=k\\lambda$, vân tối khi $\\Delta=\\left(k+\\tfrac12\\right)\\lambda$ với $k\\in\\mathbb Z$. Khi $L\\gg d$ và góc nhỏ, khoảng vân $i=\\dfrac{\\lambda L}{d}$, trong đó $d$ là khoảng cách hai khe, $L$ là khoảng cách từ hai khe đến màn.",
      "$\\Delta=d\\sin\\theta$; bright fringes when $\\Delta=k\\lambda$, dark fringes when $\\Delta=\\left(k+\\tfrac12\\right)\\lambda$ with $k\\in\\mathbb Z$. For $L\\gg d$ and small angles, the fringe spacing is $i=\\dfrac{\\lambda L}{d}$, where $d$ is the slit separation and $L$ is the distance from the slits to the screen.",
    ],
    use: [
      "Hiện tượng giao thoa giúp kiểm tra độ phẳng bề mặt gương, thấu kính và đo bước sóng ánh sáng. Màu óng ánh trên bong bóng xà phòng, váng dầu và một số tem chống hàng giả là giao thoa trong màng mỏng. Kính chống phản xạ dùng màng phủ để hai phản xạ triệt tiêu nhau ở bước sóng cần dùng.",
      "Interference helps test the flatness of mirrors and lenses and measure light wavelengths. Iridescent colours on soap bubbles, oil films and some anti-counterfeit labels come from thin-film interference. Anti-reflective coatings use layers arranged so two reflections cancel at the wavelengths of interest.",
    ],
    limits: [
      "Cần hai nguồn kết hợp (cùng tần số, hiệu pha ổn định); ánh sáng tự nhiên thông thường không duy trì vân ổn định. Công thức khoảng vân là gần đúng cho $L\\gg d$, góc nhỏ và môi trường đồng nhất. Ánh sáng trắng cho vân trung tâm trắng với các dải màu hai bên. Với sóng âm, kích thước phòng và vật cản ảnh hưởng mạnh đến kết quả; tai nghe chống ồn hiệu quả nhất với tiếng ồn đều, tần số thấp.",
      "Two coherent sources are needed (same frequency, stable phase difference); ordinary natural light does not give steady fringes. The spacing formula is approximate for $L\\gg d$, small angles and a uniform medium. White light gives a white central fringe with coloured bands on either side. For sound, room size and obstacles strongly affect the result; noise-cancelling headphones work best on steady, low-frequency noise.",
    ],
    example: [
      "Với $\\lambda=600\\ \\mathrm{nm}$, $d=0{,}50\\ \\mathrm{mm}$ và $L=2{,}0\\ \\mathrm{m}$: $i=\\lambda L/d=2{,}4\\ \\mathrm{mm}$. Nếu tăng $d$ gấp đôi, vân sít lại còn một nửa; nếu tăng $L$ gấp đôi, vân giãn ra gấp đôi.",
      "With $\\lambda=600\\ \\mathrm{nm}$, $d=0.50\\ \\mathrm{mm}$ and $L=2.0\\ \\mathrm{m}$: $i=\\lambda L/d=2.4\\ \\mathrm{mm}$. Doubling $d$ halves the spacing; doubling $L$ doubles it.",
    ],
    drill: {
      q: "Ánh sáng đơn sắc $\\lambda=500\\ \\mathrm{nm}$ chiếu qua hai khe cách nhau $d=0{,}25\\ \\mathrm{mm}$ đến màn cách xa $L=1{,}5\\ \\mathrm{m}$. Tìm khoảng vân theo mm.",
      qEn: "Monochromatic light of $\\lambda=500\\ \\mathrm{nm}$ passes through two slits $d=0.25\\ \\mathrm{mm}$ apart onto a screen $L=1.5\\ \\mathrm{m}$ away. Find the fringe spacing in millimetres.",
      steps: [
        "Đổi đơn vị: $500\\ \\mathrm{nm}=5{,}0\\times10^{-7}\\ \\mathrm{m}$ và $0{,}25\\ \\mathrm{mm}=2{,}5\\times10^{-4}\\ \\mathrm{m}$.",
        "Dùng $i=\\lambda L/d$: $i=\\dfrac{5{,}0\\times10^{-7}\\times1{,}5}{2{,}5\\times10^{-4}}$.",
        "$i=3{,}0\\times10^{-3}\\ \\mathrm{m}=3{,}0\\ \\mathrm{mm}$.",
      ],
      stepsEn: [
        "Convert units: $500\\ \\mathrm{nm}=5.0\\times10^{-7}\\ \\mathrm{m}$ and $0.25\\ \\mathrm{mm}=2.5\\times10^{-4}\\ \\mathrm{m}$.",
        "Use $i=\\lambda L/d$: $i=\\dfrac{5.0\\times10^{-7}\\times1.5}{2.5\\times10^{-4}}$.",
        "$i=3.0\\times10^{-3}\\ \\mathrm{m}=3.0\\ \\mathrm{mm}$.",
      ],
      answer: "Khoảng $3{,}0\\ \\mathrm{mm}$.",
      answerEn: "About $3.0\\ \\mathrm{mm}$.",
    },
  },
  {
    id: "current",
    label: ["Dòng điện AC/DC", "AC/DC current"],
    title: [
      "Dòng điện một chiều và xoay chiều: khác cách truyền năng lượng",
      "Direct and alternating current: different ways to deliver energy",
    ],
    core: [
      "Dòng điện một chiều (DC) chạy theo một chiều không đổi, như từ pin, ắc quy hoặc bộ sạc. Dòng điện xoay chiều (AC) đổi chiều tuần hoàn; dạng hình sin có $u(t)=U_0\\cos(\\omega t)$ và tần số $f=\\omega/(2\\pi)$. Lưới điện Việt Nam dùng khoảng $220\\ \\mathrm{V}$ hiệu dụng, $50\\ \\mathrm{Hz}$; nhiều nước dùng $110$–$120\\ \\mathrm{V}$, $60\\ \\mathrm{Hz}$. AC dễ tăng, giảm điện áp bằng máy biến áp nên thuận lợi truyền tải xa; DC phù hợp pin và thiết bị điện tử.",
      "Direct current (DC) flows in one unchanging direction, as from a battery or charger. Alternating current (AC) reverses periodically; a sinusoidal source has $u(t)=U_0\\cos(\\omega t)$ and frequency $f=\\omega/(2\\pi)$. Vietnam's grid uses about $220\\ \\mathrm{V}$ RMS at $50\\ \\mathrm{Hz}$; many countries use $110$–$120\\ \\mathrm{V}$ at $60\\ \\mathrm{Hz}$. AC is easy to step up or down with transformers, which suits long-distance transmission; DC suits batteries and electronic devices.",
    ],
    formula: [
      "Với dòng xoay chiều hình sin: $U_{\\mathrm{rms}}=\\dfrac{U_0}{\\sqrt2}$ và $I_{\\mathrm{rms}}=\\dfrac{I_0}{\\sqrt2}$. Với điện trở thuần $R$: $I_{\\mathrm{rms}}=\\dfrac{U_{\\mathrm{rms}}}{R}$ và công suất trung bình $P=U_{\\mathrm{rms}}I_{\\mathrm{rms}}=\\dfrac{U_{\\mathrm{rms}}^2}{R}$. Với tải tổng quát, $P=U_{\\mathrm{rms}}I_{\\mathrm{rms}}\\cos\\varphi$.",
      "For a sinusoidal AC source: $U_{\\mathrm{rms}}=\\dfrac{U_0}{\\sqrt2}$ and $I_{\\mathrm{rms}}=\\dfrac{I_0}{\\sqrt2}$. For a pure resistor $R$: $I_{\\mathrm{rms}}=\\dfrac{U_{\\mathrm{rms}}}{R}$ and average power $P=U_{\\mathrm{rms}}I_{\\mathrm{rms}}=\\dfrac{U_{\\mathrm{rms}}^2}{R}$. For a general load, $P=U_{\\mathrm{rms}}I_{\\mathrm{rms}}\\cos\\varphi$.",
    ],
    use: [
      "Pin điện thoại cung cấp DC; bộ sạc đổi AC từ lưới điện thành DC. Lưới điện xoay chiều được truyền đi xa rồi hạ áp gần nơi tiêu thụ. Đèn LED và mạch điện tử thường cần DC ổn định. Điện áp ghi trên thiết bị dùng AC là giá trị hiệu dụng, không phải giá trị đỉnh.",
      "A phone battery supplies DC; its charger converts AC from the grid into DC. AC grids deliver power over long distances and step it down near users. LEDs and electronic circuits usually need steady DC. The voltage printed on an AC device is an RMS value, not a peak value.",
    ],
    limits: [
      "Hệ số $1/\\sqrt2$ chỉ đúng cho dòng xoay chiều hình sin; dạng méo phải đo giá trị hiệu dụng thực và công suất còn phụ thuộc hệ số công suất. Điện áp ổ cắm dao động quanh giá trị danh định và dây dẫn gây hao phí. Cả AC và DC đều có thể gây điện giật hoặc cháy nếu quá dòng; không tự thử nghiệm với điện áp lưới trong nhà.",
      "The $1/\\sqrt2$ factor holds only for pure sine waves; distorted waveforms need true-RMS measurement, and power also depends on the power factor. Mains voltage varies around its nominal value and wires waste energy. Both AC and DC can cause electric shock or fire if current is excessive; do not experiment with mains voltage at home.",
    ],
    example: [
      "Điện áp lưới danh định $220\\ \\mathrm{V_{rms}}$ có biên độ $U_0=220\\sqrt2\\approx311\\ \\mathrm{V}$. Điện trở $R=484\\ \\Omega$ mắc vào lưới này có $I_{\\mathrm{rms}}\\approx0{,}455\\ \\mathrm{A}$ và $P\\approx100\\ \\mathrm{W}$. Với DC $220\\ \\mathrm{V}$, cùng điện trở cũng tiêu thụ $100\\ \\mathrm{W}$ trung bình, nhưng dòng chỉ theo một chiều.",
      "Nominal mains voltage $220\\ \\mathrm{V_{rms}}$ has peak value $U_0=220\\sqrt2\\approx311\\ \\mathrm{V}$. A resistor $R=484\\ \\Omega$ across it draws $I_{\\mathrm{rms}}\\approx0.455\\ \\mathrm{A}$ and dissipates $P\\approx100\\ \\mathrm{W}$. With DC at $220\\ \\mathrm{V}$, the same resistor also dissipates $100\\ \\mathrm{W}$ on average, but the current flows in only one direction.",
    ],
    drill: {
      q: "Một điện trở $121\\ \\Omega$ mắc vào nguồn xoay chiều có điện áp hiệu dụng $220\\ \\mathrm{V}$. Tính công suất trung bình và cường độ dòng điện hiệu dụng, làm tròn dòng điện đến 2 chữ số thập phân.",
      qEn: "A $121\\ \\Omega$ resistor is connected to an AC supply with RMS voltage $220\\ \\mathrm{V}$. Find the average power and the RMS current, rounding the current to 2 decimal places.",
      steps: [
        "Dùng $P=U_{\\mathrm{rms}}^2/R$: $P=\\dfrac{220^2}{121}=\\dfrac{48400}{121}=400\\ \\mathrm{W}$.",
        "Dùng $I_{\\mathrm{rms}}=U_{\\mathrm{rms}}/R$: $I_{\\mathrm{rms}}=\\dfrac{220}{121}\\approx1{,}818\\ \\mathrm{A}$.",
        "Làm tròn: $P=400\\ \\mathrm{W}$ và $I_{\\mathrm{rms}}\\approx1{,}82\\ \\mathrm{A}$.",
      ],
      stepsEn: [
        "Use $P=U_{\\mathrm{rms}}^2/R$: $P=\\dfrac{220^2}{121}=\\dfrac{48400}{121}=400\\ \\mathrm{W}$.",
        "Use $I_{\\mathrm{rms}}=U_{\\mathrm{rms}}/R$: $I_{\\mathrm{rms}}=\\dfrac{220}{121}\\approx1.818\\ \\mathrm{A}$.",
        "Round: $P=400\\ \\mathrm{W}$ and $I_{\\mathrm{rms}}\\approx1.82\\ \\mathrm{A}$.",
      ],
      answer: "$P=400\\ \\mathrm{W}$; $I_{\\mathrm{rms}}\\approx1{,}82\\ \\mathrm{A}$.",
      answerEn: "$P=400\\ \\mathrm{W}$; $I_{\\mathrm{rms}}\\approx1.82\\ \\mathrm{A}$.",
    },
  },
  {
    id: "magnetic",
    label: ["Từ trường", "Magnetic field"],
    title: [
      "Từ trường: lực từ tác dụng từ xa",
      "Magnetic fields: magnetic forces act at a distance",
    ],
    core: [
      "Từ trường là trường vectơ mô tả tác dụng từ tại mỗi điểm; nam châm, dòng điện và điện tích chuyển động tạo ra từ trường. Đường sức từ đi ra từ cực bắc và đi vào cực nam; hiện chưa quan sát thấy cực từ đơn độc. Dòng điện thẳng dài tạo các đường sức là những vòng tròn đồng tâm quanh dây, chiều xác định bằng quy tắc bàn tay phải. Từ trường Trái Đất ở bề mặt khoảng 25–65 µT, đủ để la bàn định hướng.",
      "A magnetic field is a vector field describing the magnetic force at each point; magnets, currents and moving charges produce it. Field lines leave the north pole and enter the south pole; isolated magnetic poles have not been observed. A long straight current makes concentric circular field lines around the wire, with direction given by the right-hand grip rule. Earth's surface field is about 25–65 µT, enough to turn a compass needle.",
    ],
    formula: [
      "$B=\\dfrac{\\mu_0 I}{2\\pi r}=2\\times10^{-7}\\dfrac{I}{r}$ cho dây thẳng rất dài trong chân không hoặc không khí, với $\\mu_0\\approx4\\pi\\times10^{-7}\\ \\mathrm{T\\cdot m/A}$. Lực từ lên đoạn dây dài $L$: $F=BIL\\sin\\theta$; lên điện tích $q$ chuyển động với vận tốc $v$: $F=qvB\\sin\\theta$. Đơn vị của $B$ là tesla (T), $1\\ \\mathrm{T}=10^6\\ \\mu\\mathrm{T}$.",
      "$B=\\dfrac{\\mu_0 I}{2\\pi r}=2\\times10^{-7}\\dfrac{I}{r}$ for a very long straight wire in vacuum or air, with $\\mu_0\\approx4\\pi\\times10^{-7}\\ \\mathrm{T\\cdot m/A}$. Force on a wire segment of length $L$: $F=BIL\\sin\\theta$; force on a charge $q$ moving at speed $v$: $F=qvB\\sin\\theta$. The SI unit of $B$ is the tesla (T), $1\\ \\mathrm{T}=10^6\\ \\mu\\mathrm{T}$.",
    ],
    use: [
      "Máy biến áp, động cơ điện, loa và nhiều cảm biến dùng từ trường. Chụp cộng hưởng từ (MRI) tạo từ trường mạnh cỡ 1,5–3 T, hàng chục nghìn lần từ trường Trái Đất. Nam châm điện trong cần cẩu phế liệu hút sắt thép. Một số loài chim và cá được cho là cảm nhận từ trường để định hướng, cơ chế vẫn đang được nghiên cứu.",
      "Transformers, electric motors, loudspeakers and many sensors use magnetic fields. Magnetic resonance imaging (MRI) uses strong fields of about 1.5–3 T, tens of thousands of times Earth's field. Electromagnets in scrap cranes lift iron and steel. Some birds and fish are thought to sense magnetic fields for navigation; the mechanisms are still being studied.",
    ],
    limits: [
      "Công thức trên chỉ đúng cho dây thẳng rất dài, ở xa hai đầu dây, trong môi trường đồng nhất; gần đầu dây, cuộn dây hoặc lõi sắt từ phải tính khác. Từ trường là vectơ nên các nguồn phải cộng theo vectơ. Từ trường mạnh có thể làm hỏng thẻ từ, nam châm cấy ghép và thiết bị điện tử; máy MRI hút mạnh các vật bằng sắt từ nên phải tuân thủ quy tắc an toàn của cơ sở y tế.",
      "The formula applies only to a very long straight wire, far from its ends, in a uniform medium; near ends, coils or ferromagnetic cores the field is different. Magnetic field is a vector, so fields from several sources add as vectors. Strong fields can damage magnetic cards, implanted magnets and electronics; MRI machines attract ferromagnetic objects strongly, so medical safety rules must be followed.",
    ],
    example: [
      "Dòng $I=10\\ \\mathrm{A}$ trong dây thẳng dài: tại $r=10\\ \\mathrm{cm}=0{,}10\\ \\mathrm{m}$, $B=2\\times10^{-7}\\times10/0{,}10=2{,}0\\times10^{-5}\\ \\mathrm{T}=20\\ \\mu\\mathrm{T}$, cùng cỡ với từ trường Trái Đất. Tại $r=5\\ \\mathrm{cm}$, $B=40\\ \\mu\\mathrm{T}$; xa gấp đôi thì nhỏ đi một nửa.",
      "For $I=10\\ \\mathrm{A}$ in a long straight wire: at $r=10\\ \\mathrm{cm}=0.10\\ \\mathrm{m}$, $B=2\\times10^{-7}\\times10/0.10=2.0\\times10^{-5}\\ \\mathrm{T}=20\\ \\mu\\mathrm{T}$, comparable to Earth's field. At $r=5\\ \\mathrm{cm}$, $B=40\\ \\mu\\mathrm{T}$; twice as far gives half the field.",
    ],
    drill: {
      q: "Một dây dẫn thẳng dài mang dòng điện $10\\ \\mathrm{A}$. Tính độ lớn từ trường trong không khí tại điểm cách dây $5\\ \\mathrm{cm}$.",
      qEn: "A long straight wire carries a current of $10\\ \\mathrm{A}$. Find the magnetic field in air at a point $5\\ \\mathrm{cm}$ from the wire.",
      steps: [
        "Đổi khoảng cách: $r=5\\ \\mathrm{cm}=0{,}05\\ \\mathrm{m}$.",
        "Dùng $B=2\\times10^{-7}\\dfrac{I}{r}$: $B=2\\times10^{-7}\\times\\dfrac{10}{0{,}05}$.",
        "$B=4\\times10^{-5}\\ \\mathrm{T}=40\\ \\mu\\mathrm{T}$.",
      ],
      stepsEn: [
        "Convert the distance: $r=5\\ \\mathrm{cm}=0.05\\ \\mathrm{m}$.",
        "Use $B=2\\times10^{-7}\\dfrac{I}{r}$: $B=2\\times10^{-7}\\times\\dfrac{10}{0.05}$.",
        "$B=4\\times10^{-5}\\ \\mathrm{T}=40\\ \\mu\\mathrm{T}$.",
      ],
      answer: "Khoảng $40\\ \\mu\\mathrm{T}$.",
      answerEn: "About $40\\ \\mu\\mathrm{T}$.",
    },
  },
  {
    id: "optics",
    label: ["Phản xạ và khúc xạ", "Reflection and refraction"],
    title: ["Ánh sáng gặp mặt phân cách", "Light at an interface"],
    core: ["Tia phản xạ trở về môi trường cũ. Tia khúc xạ đi qua mặt phân cách và lệch về phía pháp tuyến khi chiết suất tăng và tia tới xiên. Đo mọi góc từ pháp tuyến, đường vuông góc với mặt phân cách.", "The reflected ray returns to the first medium. At oblique incidence the transmitted ray bends toward the normal when the refractive index increases. Measure angles from the normal, perpendicular to the interface."],
    formula: ["Góc phản xạ $i'=i$. Định luật Snell $n_1\\sin i=n_2\\sin r$. Khi $n_1>n_2$, góc giới hạn $i_c=\\arcsin(n_2/n_1)$. Nếu $i>i_c$ thì xảy ra phản xạ toàn phần.", "Reflection gives $i'=i$. Snell's law gives $n_1\\sin i=n_2\\sin r$. For $n_1>n_2$, the critical angle is $i_c=\\arcsin(n_2/n_1)$. Total internal reflection occurs for $i>i_c$."],
    use: ["Khúc xạ làm chiếc đũa trông như bị gãy ở mặt nước. Phản xạ toàn phần giúp dẫn ánh sáng trong sợi quang.", "Refraction makes a chopstick appear bent in water. Total internal reflection guides light in optical fibres."],
    limits: ["Mô hình tia sáng với hai môi trường trong suốt, đồng nhất, đẳng hướng. Ở góc giới hạn, tia khúc xạ đi sát mặt phân cách. Độ dày nét không biểu thị công suất.", "Ray model for transparent, homogeneous, isotropic media. At the critical angle the transmitted ray grazes the surface. Line widths do not encode power."],
    example: ["Từ không khí vào thủy tinh với $i=30°$, $\\sin r=1/3$ nên $r\\approx19{,}47°$.", "From air into glass at $i=30°$, $\\sin r=1/3$ gives $r\\approx19.47°$."],
    drill: {
      q: "Từ thủy tinh ($n_1=1{,}5$) ra không khí ($n_2=1$) với $i=45°$, có tia khúc xạ không?",
      qEn: "Does a ray pass from glass ($n_1=1.5$) into air ($n_2=1$) at $i=45°$?",
      steps: ["Tính góc giới hạn.", "$i_c=\\arcsin(2/3)\\approx41{,}81°<45°$."],
      stepsEn: ["Find the critical angle.", "$i_c=\\arcsin(2/3)\\approx41.81°<45°$."],
      answer: "Không. Có phản xạ toàn phần.", answerEn: "No. Total internal reflection occurs.",
    },
  },
  {
    id: "motion",
    label: ["Li độ, vận tốc, gia tốc", "Displacement, velocity, acceleration"],
    title: ["Đọc chuyển động từ ba đồ thị theo thời gian", "Reading motion from three time plots"],
    core: ["Chọn chiều dương và gốc tọa độ cố định. Li độ x có dấu. Độ dốc đồ thị x theo thời gian cho vận tốc v, độ dốc đồ thị v cho gia tốc a.", "Choose a positive direction and a fixed origin. Displacement x is signed. The slope of x against time gives velocity v, and the slope of v gives acceleration a."],
    formula: ["$v=dx/dt$, $a=dv/dt=d^2x/dt^2$. Khi gia tốc không đổi, $x=x_0+v_0t+at^2/2$, $v=v_0+at$. Với dao động điều hòa, đặt $\\theta=\\omega t+\\varphi$, ta có $x=A\\cos\\theta$, $v=-A\\omega\\sin\\theta$, $a=-\\omega^2x$.", "$v=dx/dt$, $a=dv/dt=d^2x/dt^2$. For constant acceleration, $x=x_0+v_0t+at^2/2$, $v=v_0+at$. For simple harmonic motion, let $\\theta=\\omega t+\\varphi$. Then $x=A\\cos\\theta$, $v=-A\\omega\\sin\\theta$, $a=-\\omega^2x$."],
    use: ["So sánh xe đổi chiều với vật gắn lò xo. Tại điểm quay đầu, vận tốc bằng 0 dù gia tốc có thể khác 0.", "Compare a reversing cart with a mass on a spring. Velocity vanishes at a turning point even when acceleration is nonzero."],
    limits: ["Xét chuyển động một chiều, t tính bằng giây, góc tính bằng radian. Dao động điều hòa lý tưởng có biên độ A và tần số góc ω không đổi, gốc tại vị trí cân bằng.", "One dimension, time in seconds and angles in radians. Ideal harmonic motion has constant amplitude A and angular frequency ω, with equilibrium at the origin."],
    example: ["Với $x=2\\cos(\\pi t)$ m, tại $t=0$ thì $x=2$ m, $v=0$ và $a=-2\\pi^2$ m/s².", "For $x=2\\cos(\\pi t)$ m, at $t=0$ we have $x=2$ m, $v=0$ and $a=-2\\pi^2$ m/s²."],
    drill: {
      q: "Cho $x=4t-t^2$ (m), t tính bằng giây. Khi nào vật đổi chiều và ở đâu?",
      qEn: "Given $x=4t-t^2$ (m) with t in seconds, when and where does the object reverse?",
      steps: ["Lấy đạo hàm để tìm vận tốc.", "$v=4-2t$ đổi dấu từ dương sang âm tại $t=2$. Thay vào x."],
      stepsEn: ["Differentiate to find velocity.", "$v=4-2t$ changes from positive to negative at $t=2$. Substitute into x."],
      answer: "Tại $t=2$ s, $x=4$ m.", answerEn: "At $t=2$ s, $x=4$ m.",
    },
  },
];

export const physicsConceptReferences = [
  "BIPM (2019). The International System of Units (SI), 9th edition. SI Brochure.",
  "OpenStax (2023). University Physics, Volumes 2 and 3. Rice University.",
  "Halliday, D., Resnick, R. & Walker, J. (2021). Fundamentals of Physics, 12th edition. Wiley.",
  "NIST. CODATA Recommended Values of the Fundamental Physical Constants.",
];
