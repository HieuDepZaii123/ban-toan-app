/**
 * Words for the "reading financial statements" page. Numbers quoted here come from
 * SAMPLE_JOURNAL and NEXT_MONTH in statements.ts; the page test checks both agree.
 */
import type { FinanceLang } from "./cashflow.ts";
import type { GuideSection } from "./guide.ts";
import type { AccountType, IncomeCode, SheetGroup, SheetLineId } from "./statements.ts";

export type StatementRow = {
  code: IncomeCode;
  /** Printed form code, e.g. "01". */
  number: string;
  name: Record<FinanceLang, string>;
  formula?: string;
};

/** Gazette issue that prints form B02-DN (Circular 99/2025/TT-BTC, appendix IV). */
const B02_GAZETTE_URL = "https://congbaocdn.chinhphu.vn/CongBaoCP/VanBan/2025/10/46529/59652-1-20251577-157899-2025-tt-btc.pdf";

/** Income statement rows in the order and with the codes of form B02-DN. */
export const STATEMENT_ROWS: readonly StatementRow[] = [
  { code: "c01", number: "01", name: { vi: "Doanh thu bán hàng và cung cấp dịch vụ", en: "Revenue from sales and services" } },
  { code: "c02", number: "02", name: { vi: "Các khoản giảm trừ doanh thu", en: "Revenue deductions" } },
  { code: "c10", number: "10", name: { vi: "Doanh thu thuần", en: "Net revenue" }, formula: "01 − 02" },
  { code: "c11", number: "11", name: { vi: "Giá vốn hàng bán", en: "Cost of goods sold" } },
  { code: "c20", number: "20", name: { vi: "Lợi nhuận gộp", en: "Gross profit" }, formula: "10 − 11" },
  { code: "c21", number: "21", name: { vi: "Lãi/lỗ bán, thanh lý bất động sản đầu tư", en: "Gain or loss on investment property" } },
  { code: "c22", number: "22", name: { vi: "Doanh thu hoạt động tài chính", en: "Financial income" } },
  { code: "c23", number: "23", name: { vi: "Chi phí tài chính", en: "Financial expenses" } },
  { code: "c24", number: "24", name: { vi: "Trong đó: chi phí đi vay", en: "Of which: borrowing costs" } },
  { code: "c25", number: "25", name: { vi: "Chi phí bán hàng", en: "Selling expenses" } },
  { code: "c26", number: "26", name: { vi: "Chi phí quản lý doanh nghiệp", en: "Administrative expenses" } },
  { code: "c30", number: "30", name: { vi: "Lợi nhuận thuần từ hoạt động kinh doanh", en: "Operating profit" }, formula: "20 + 21 + 22 − (23 + 25 + 26)" },
  { code: "c31", number: "31", name: { vi: "Thu nhập khác", en: "Other income" } },
  { code: "c32", number: "32", name: { vi: "Chi phí khác", en: "Other expenses" } },
  { code: "c40", number: "40", name: { vi: "Lợi nhuận khác", en: "Other profit" }, formula: "31 − 32" },
  { code: "c50", number: "50", name: { vi: "Tổng lợi nhuận kế toán trước thuế", en: "Profit before tax" }, formula: "30 + 40" },
  { code: "c51", number: "51", name: { vi: "Chi phí thuế TNDN hiện hành", en: "Current income tax" } },
  { code: "c52", number: "52", name: { vi: "Chi phí thuế TNDN hoãn lại", en: "Deferred income tax" } },
  { code: "c60", number: "60", name: { vi: "Lợi nhuận sau thuế", en: "Profit after tax" }, formula: "50 − 51 − 52" },
];

/** Names used in the profit bridge, one per contributing line. */
export function bridgeName(code: IncomeCode, lang: FinanceLang): string {
  return STATEMENT_ROWS.find(row => row.code === code)?.name[lang] ?? code;
}

export const TYPE_NAMES: Record<AccountType, Record<FinanceLang, string>> = {
  asset: { vi: "Tài sản", en: "Asset" },
  liability: { vi: "Nợ phải trả", en: "Liability" },
  equity: { vi: "Vốn chủ", en: "Equity" },
  revenue: { vi: "Doanh thu", en: "Revenue" },
  expense: { vi: "Chi phí", en: "Expense" },
};

export const SHEET_LINE_NAMES: Record<SheetLineId, Record<FinanceLang, string>> = {
  cash: { vi: "Tiền", en: "Cash" },
  receivables: { vi: "Phải thu khách hàng", en: "Accounts receivable" },
  inventory: { vi: "Hàng tồn kho", en: "Inventory" },
  prepaid: { vi: "Chi phí trả trước", en: "Prepaid expenses" },
  equipmentNet: { vi: "Thiết bị (đã trừ hao mòn)", en: "Equipment, net of depreciation" },
  payables: { vi: "Phải trả người bán", en: "Accounts payable" },
  wagesPayable: { vi: "Phải trả người lao động", en: "Wages payable" },
  taxPayable: { vi: "Thuế phải nộp", en: "Tax payable" },
  loan: { vi: "Vay dài hạn", en: "Long-term loan" },
  capital: { vi: "Vốn góp của chủ", en: "Owner’s capital" },
  retained: { vi: "Lợi nhuận chưa phân phối", en: "Retained earnings" },
};

export const SHEET_GROUP_NAMES: Record<SheetGroup, Record<FinanceLang, string>> = {
  currentAssets: { vi: "A. Tài sản ngắn hạn", en: "A. Current assets" },
  longAssets: { vi: "B. Tài sản dài hạn", en: "B. Non-current assets" },
  currentDebt: { vi: "Nợ ngắn hạn", en: "Current liabilities" },
  longDebt: { vi: "Nợ dài hạn", en: "Non-current liabilities" },
  equity: { vi: "D. Vốn chủ sở hữu", en: "D. Owner’s equity" },
};

export const CASH_STEP_NAMES: Record<string, Record<FinanceLang, string>> = {
  profit: { vi: "Lợi nhuận sau thuế", en: "Profit after tax" },
  depreciation: { vi: "Cộng lại khấu hao (chi phí không tốn tiền)", en: "Add back depreciation (a cost with no cash)" },
  receivables: { vi: "Khách còn nợ tăng", en: "Increase in receivables" },
  inventory: { vi: "Hàng tồn kho tăng", en: "Increase in inventory" },
  prepaid: { vi: "Tiền trả trước tăng", en: "Increase in prepayments" },
  payables: { vi: "Nợ nhà cung cấp tăng", en: "Increase in payables" },
  wagesPayable: { vi: "Lương còn nợ tăng", en: "Increase in wages owed" },
  taxPayable: { vi: "Thuế còn nợ tăng", en: "Increase in tax owed" },
  equipment: { vi: "Mua thiết bị", en: "Buy equipment" },
  loan: { vi: "Tiền vay", en: "Borrowing" },
  capital: { vi: "Chủ góp vốn", en: "Owner’s capital put in" },
  distributions: { vi: "Chủ rút lợi nhuận", en: "Owner’s draw" },
};

type PageText = {
  money: GuideSection[];
  margins: GuideSection[];
  statementIntro: GuideSection[];
  statementReading: GuideSection[];
  ledgerIntro: GuideSection[];
  balanceProof: GuideSection[];
  balanceReading: GuideSection[];
  personal: GuideSection[];
};

const VI: PageText = {
  money: [
    {
      id: "dinh-nghia-lai-lo",
      title: "Ba định nghĩa",
      blocks: [
        {
          kind: "list",
          items: [
            "Doanh thu (revenue): giá trị hàng hóa, dịch vụ đã giao cho khách trong kỳ, dù khách trả ngay hay còn nợ.",
            "Chi phí (expense): phần nguồn lực đã tiêu dùng để tạo ra doanh thu và vận hành trong kỳ, dù đã trả tiền hay chưa.",
            "Lợi nhuận (profit) = Doanh thu − Chi phí. Kết quả âm gọi là lỗ.",
          ],
        },
        {
          kind: "p",
          text: "Cách ghi này gọi là cơ sở dồn tích (accrual basis): ghi khi giao hàng hoặc khi đã tiêu dùng, không chờ tiền đổi chủ. Tiếng Anh còn tách cost (giá bỏ ra để có một thứ) với expense (phần giá đó đã dùng trong kỳ). Máy pha 120 triệu là cost lúc mua; mỗi tháng chỉ 2 triệu khấu hao mới là expense.",
        },
      ],
    },
    {
      id: "tien-khac-lai",
      title: "Tiền ra chưa chắc là chi phí, tiền vào chưa chắc là doanh thu",
      blocks: [
        {
          kind: "table",
          caption: "Quán cà phê mẫu, tháng 1 (triệu đồng, bỏ qua thuế giá trị gia tăng)",
          headers: ["Việc trong tháng", "Tiền", "Vào lãi lỗ của tháng"],
          rows: [
            ["Chủ góp 150, vay ngân hàng 100", "+250", "Không phải doanh thu: đó là vốn và nợ"],
            ["Bán 120, khách trả ngay 90", "+90", "Doanh thu 120"],
            ["Thu lại 10 tiền khách còn nợ", "+10", "Không thêm doanh thu"],
            ["Mua máy pha 120", "−120", "Chi phí 2 (khấu hao); 118 vẫn là tài sản"],
            ["Trả trước 3 tháng tiền thuê: 60", "−60", "Chi phí 20; còn 40 là trả trước"],
            ["Nhập hàng 60, mới trả 40", "−40", "Giá vốn 45 (phần đã bán); 15 còn trong kho"],
            ["Lương 27, mới trả 20", "−20", "Chi phí 27"],
            ["Trả lãi vay", "−1", "Chi phí 1"],
            ["Chủ rút 8", "−8", "Không phải chi phí: là chia lợi nhuận"],
            ["Tính thuế TNDN 5, chưa nộp", "0", "Chi phí thuế 5"],
          ],
        },
        {
          kind: "p",
          text: "Cộng cột Tiền được +101, đúng bằng tiền trong két cuối tháng. Lãi sau thuế chỉ là 20. Hai con số trả lời hai câu hỏi khác nhau; mục 4 nối chúng lại với nhau.",
        },
      ],
    },
    {
      id: "cac-tang-lai",
      title: "Các tầng lợi nhuận",
      blocks: [
        {
          kind: "formula",
          lines: [
            "Lợi nhuận gộp = Doanh thu thuần − Giá vốn hàng bán",
            "Lợi nhuận từ kinh doanh = Lợi nhuận gộp − Chi phí bán hàng − Chi phí quản lý ± hoạt động tài chính",
            "Lợi nhuận trước thuế = Lợi nhuận từ kinh doanh + Lợi nhuận khác",
            "Lợi nhuận sau thuế = Lợi nhuận trước thuế − Thuế thu nhập doanh nghiệp",
          ],
          note: "Tháng mẫu: 120 − 45 = 75 lãi gộp; trừ 40 bán hàng, 9 quản lý, 1 lãi vay còn 25; thuế giả định 20% còn 20. Thuế suất thật tùy loại hình và quy mô doanh nghiệp.",
        },
      ],
    },
  ],
  margins: [
    {
      id: "bien-va-cong-gia",
      title: "Biên lãi (margin) không phải tỷ lệ cộng giá (markup)",
      blocks: [
        {
          kind: "formula",
          lines: [
            "Biên lãi gộp m = (p − c) / p, chia cho giá bán",
            "Tỷ lệ cộng giá k = (p − c) / c, chia cho giá vốn",
            "Đổi qua lại: m = k / (1 + k) và k = m / (1 − m)",
          ],
          note: "Điều kiện p > 0, c > 0 (nên luôn có m < 1 và k > −1). Chứng minh: p = c(1 + k) nên m = ck / (c(1 + k)) = k / (1 + k); giải ngược ra k.",
        },
        {
          kind: "p",
          text: "Ly có giá vốn 15 nghìn, bán 40 nghìn: biên 62,5% nhưng cộng giá tới 166,7%. Ngược lại, “cộng 50% vào giá vốn” chỉ cho biên 33,3%. Muốn biên 50% thì phải cộng 100%.",
        },
      ],
    },
  ],
  statementIntro: [
    {
      id: "kqkd-la-gi",
      title: "Báo cáo này trả lời câu gì?",
      blocks: [
        {
          kind: "p",
          text: "Báo cáo kết quả hoạt động kinh doanh (income statement) kể chuyện cả một kỳ, đi từ doanh thu xuống dần đến lãi sau thuế: kỳ này lãi hay lỗ, và vì đâu. Nó giống một cuốn phim; bảng cân đối ở mục 3 mới là bức ảnh chụp một thời điểm.",
        },
        {
          kind: "p",
          text: "Mã số dưới đây theo mẫu B02-DN của Thông tư 99/2025/TT-BTC (áp dụng cho năm tài chính bắt đầu từ 01/01/2026, thay Thông tư 200/2014/TT-BTC), đã đối chiếu với bản đăng trên Công báo; một số tên dòng được rút gọn. Doanh nghiệp nhỏ có thể dùng chế độ riêng với mẫu gọn hơn; công ty cổ phần còn ghi lãi trên cổ phiếu (mã 70, 71).",
          source: { href: B02_GAZETTE_URL, label: "Mẫu B02-DN trên Công báo số 1577 + 1578 (PDF)" },
        },
      ],
    },
  ],
  statementReading: [
    {
      id: "doc-kqkd",
      title: "Đọc theo thứ tự này",
      blocks: [
        {
          kind: "list",
          ordered: true,
          items: [
            "Kỳ và đơn vị: tháng, quý hay năm; triệu hay tỷ đồng. Chỉ so hai kỳ dài bằng nhau.",
            "Doanh thu thuần (mã 10): tăng hay giảm, nhờ bán nhiều hơn hay giá khác đi; mã 02 cho biết phải giảm giá, nhận trả hàng bao nhiêu.",
            "Lợi nhuận gộp (20) và biên gộp (20 chia 10): sản phẩm cốt lõi còn lời bao nhiêu trước chi phí vận hành.",
            "Chi phí bán hàng (25) và quản lý (26): có tăng nhanh hơn doanh thu không.",
            "Lợi nhuận từ kinh doanh (30): phần do hoạt động chính cộng với tài chính tạo ra.",
            "Lợi nhuận khác (40): thường là khoản một lần, đừng tính nó sẽ lặp lại.",
            "Lãi sau thuế (60), rồi đối chiếu với dòng tiền, vì lãi chưa phải là tiền.",
          ],
        },
      ],
    },
    {
      id: "bay-kqkd",
      title: "Những cái bẫy quen thuộc",
      blocks: [
        {
          kind: "list",
          items: [
            "Doanh thu không phải tiền đã thu: bán chịu vẫn là doanh thu.",
            "Một khoản một lần (thanh lý máy cũ, được đền bù) có thể làm lãi trông đẹp hơn sức thật.",
            "Mã 30 không phải EBIT: nó đã trừ chi phí tài chính và cộng doanh thu tài chính.",
            "Mã 24 “Trong đó” nằm sẵn trong mã 23, không trừ thêm lần nữa.",
            "Biên gộp từ 62,5% xuống 53,2% là giảm 9,3 điểm phần trăm, tức giảm khoảng 14,9% so với chính nó. Hai cách nói, hai con số.",
          ],
        },
      ],
    },
  ],
  ledgerIntro: [
    {
      id: "duong-di",
      title: "Một việc đi từ hóa đơn đến bảng cân đối thế nào?",
      blocks: [
        {
          kind: "list",
          ordered: true,
          items: [
            "Chứng từ: hóa đơn, phiếu thu, sao kê, tức bằng chứng của việc đã xảy ra.",
            "Sổ nhật ký: ghi từng việc theo thời gian, mỗi việc ghi Nợ chỗ này, Có chỗ kia, hai bên bằng nhau.",
            "Sổ cái (ledger): gom các dòng đó theo tài khoản (Tiền, Phải thu, Vay…). Số dư của từng tài khoản nằm ở đây.",
            "Cân đối thử: cộng mọi số dư Nợ và mọi số dư Có; hai tổng phải bằng nhau.",
            "Báo cáo: tài khoản doanh thu, chi phí sang báo cáo kết quả kinh doanh; tài khoản tài sản, nợ, vốn sang bảng cân đối.",
          ],
        },
        {
          kind: "table",
          caption: "Nợ và Có chỉ là tên hai cột (trái và phải), không phải xấu và tốt",
          headers: ["Loại tài khoản", "Tăng ghi", "Giảm ghi", "Số dư thường ở"],
          rows: [
            ["Tài sản (tiền, hàng, máy)", "Nợ", "Có", "Nợ"],
            ["Hao mòn lũy kế (trừ vào tài sản)", "Có", "Nợ", "Có"],
            ["Nợ phải trả", "Có", "Nợ", "Có"],
            ["Vốn chủ sở hữu", "Có", "Nợ", "Có"],
            ["Doanh thu", "Có", "Nợ", "Có"],
            ["Chi phí", "Nợ", "Có", "Nợ"],
          ],
        },
      ],
    },
  ],
  balanceProof: [
    {
      id: "vi-sao-can",
      title: "Vì sao bảng cân đối luôn cân (khi ghi đúng quy tắc)",
      blocks: [
        {
          kind: "p",
          text: "Định lý. Nếu mọi bút toán có tổng Nợ bằng tổng Có, và sổ bắt đầu từ một trạng thái đã cân (ở đây là toàn số 0), thì sau bất kỳ số bút toán nào: Tài sản = Nợ phải trả + Vốn chủ + (Doanh thu − Chi phí).",
        },
        {
          kind: "p",
          text: "Chứng minh. Gọi s(a) = tổng Nợ − tổng Có của tài khoản a. Mỗi bút toán làm tổng các s(a) đổi đúng bằng Nợ trừ Có của chính nó, tức là 0. Quy nạp theo số bút toán, tổng các s(a) luôn bằng 0. Cộng s của tài sản (hao mòn mang dấu âm) được A; của nợ phải trả là −L; của vốn là −E; của doanh thu là −R; của chi phí là X. Vậy A − L − E − R + X = 0, tức A = L + E + (R − X). Khi khóa sổ, R − X kết chuyển vào lợi nhuận chưa phân phối và còn lại A = L + E. ∎",
        },
        {
          kind: "p",
          text: "Chiều ngược lại sai: cân chưa chắc đúng. Ghi tiền mua máy vào chi phí thay vì tài sản, bỏ sót cả bút toán, hay ghi một bút toán hai lần, bảng vẫn cân ngon lành.",
        },
      ],
    },
  ],
  balanceReading: [
    {
      id: "doc-can-doi",
      title: "Cách đọc bảng cân đối",
      blocks: [
        {
          kind: "list",
          ordered: true,
          items: [
            "Xem ngày lập: mọi con số là số dư tại đúng thời điểm đó.",
            "Kiểm tra Tổng tài sản = Tổng nguồn vốn. Đây là điều kiện cần, không đủ.",
            "Bên nguồn vốn: bao nhiêu là của người khác (nợ), bao nhiêu là của chủ.",
            "Bên tài sản: tiền nằm ở đâu. Khách nợ và hàng tồn tăng nhanh thì tiền dễ kẹt.",
            "Nợ ngắn hạn so với tài sản ngắn hạn: hệ số hiện hành. Bỏ hàng tồn và trả trước ra được hệ số nhanh, thận trọng hơn.",
            "So với bảng kỳ trước, khoản nào đổi thì lần ngược về sổ cái xem vì sao.",
          ],
        },
      ],
    },
  ],
  personal: [
    {
      id: "tui-tien",
      title: "Áp dụng cho túi tiền của bạn",
      blocks: [
        {
          kind: "table",
          caption: "Cùng một khung, đổi tên cho quen",
          headers: ["Doanh nghiệp", "Cá nhân, gia đình"],
          rows: [
            ["Doanh thu", "Lương, thu nhập làm thêm"],
            ["Chi phí", "Chi tiêu đã dùng trong kỳ"],
            ["Lợi nhuận", "Phần để dành"],
            ["Tài sản", "Tiền, sổ tiết kiệm, nhà, xe"],
            ["Nợ phải trả", "Vay mua nhà, dư nợ thẻ tín dụng"],
            ["Vốn chủ sở hữu", "Tài sản ròng = tài sản − nợ"],
          ],
        },
        {
          kind: "p",
          text: "Quẹt thẻ là đã tiêu và đã nợ, dù tiền trong tài khoản chưa nhúc nhích. Còn muốn biết ngày nào trong tháng sẽ hụt tiền thì quay về sổ dòng tiền.",
        },
      ],
    },
  ],
};

const EN: PageText = {
  money: [
    {
      id: "dinh-nghia-lai-lo",
      title: "Three definitions",
      blocks: [
        {
          kind: "list",
          items: [
            "Revenue: the value of goods and services delivered to customers in the period, whether they paid already or still owe you.",
            "Expense: resources used up to earn that revenue and run the business in the period, whether or not you have paid for them.",
            "Profit = Revenue − Expenses. A negative result is a loss.",
          ],
        },
        {
          kind: "p",
          text: "This is the accrual basis: record when goods are delivered or resources used, not when money changes hands. A cost is what you give up to get something; an expense is the part of that cost used up in the period. A 120-million coffee machine is a cost when bought; only the 2 million of monthly depreciation is an expense.",
        },
      ],
    },
    {
      id: "tien-khac-lai",
      title: "Cash out is not always an expense, cash in is not always revenue",
      blocks: [
        {
          kind: "table",
          caption: "The sample coffee shop, month 1 (million VND, VAT ignored)",
          headers: ["What happened", "Cash", "In this month’s profit"],
          rows: [
            ["Owner puts in 150, bank lends 100", "+250", "Not revenue: capital and debt"],
            ["Sales of 120, 90 paid at once", "+90", "Revenue 120"],
            ["10 collected from a customer’s debt", "+10", "No new revenue"],
            ["Buy the coffee machine, 120", "−120", "Expense 2 (depreciation); 118 stays an asset"],
            ["Three months of rent in advance: 60", "−60", "Expense 20; 40 stays prepaid"],
            ["Supplies received 60, 40 paid", "−40", "Cost of goods 45 (what was sold); 15 in stock"],
            ["Wages of 27, 20 paid", "−20", "Expense 27"],
            ["Loan interest paid", "−1", "Expense 1"],
            ["Owner draws 8", "−8", "Not an expense: a share of profit"],
            ["Income tax of 5 booked, unpaid", "0", "Tax expense 5"],
          ],
        },
        {
          kind: "p",
          text: "The Cash column adds up to +101, exactly the money in the till at month-end. Profit after tax is only 20. The two numbers answer different questions; section 4 connects them.",
        },
      ],
    },
    {
      id: "cac-tang-lai",
      title: "Layers of profit",
      blocks: [
        {
          kind: "formula",
          lines: [
            "Gross profit = Net revenue − Cost of goods sold",
            "Operating profit = Gross profit − Selling − Administrative expenses ± financial items",
            "Profit before tax = Operating profit + Other profit",
            "Profit after tax = Profit before tax − Corporate income tax",
          ],
          note: "Sample month: 120 − 45 = 75 gross; less 40 selling, 9 administrative and 1 interest leaves 25; at an assumed 20% tax, 20. Actual rates depend on the type and size of the business.",
        },
      ],
    },
  ],
  margins: [
    {
      id: "bien-va-cong-gia",
      title: "Margin is not markup",
      blocks: [
        {
          kind: "formula",
          lines: [
            "Gross margin m = (p − c) / p, divided by the price",
            "Markup k = (p − c) / c, divided by the cost",
            "Converting: m = k / (1 + k) and k = m / (1 − m)",
          ],
          note: "Requires p > 0 and c > 0 (so m < 1 and k > −1 always). Proof: p = c(1 + k), so m = ck / (c(1 + k)) = k / (1 + k); solve for k.",
        },
        {
          kind: "p",
          text: "A cup costing 15 thousand and selling for 40 has a 62.5% margin but a 166.7% markup. The other way round, “add 50% to cost” gives only a 33.3% margin. A 50% margin needs a 100% markup.",
        },
      ],
    },
  ],
  statementIntro: [
    {
      id: "kqkd-la-gi",
      title: "What does it answer?",
      blocks: [
        {
          kind: "p",
          text: "An income statement tells the story of a whole period, stepping from revenue down to profit after tax: did we make money, and why. It is a film; the balance sheet in section 3 is a photograph of one moment.",
        },
        {
          kind: "p",
          text: "Line codes follow Vietnam’s form B02-DN under Circular 99/2025/TT-BTC (for financial years starting on or after 1 January 2026, replacing Circular 200/2014/TT-BTC) and were checked against the text in the Government Gazette; some line names are shortened. Small businesses may use a shorter form; joint-stock companies also report earnings per share (codes 70 and 71).",
          source: { href: B02_GAZETTE_URL, label: "Form B02-DN in the Government Gazette, issue 1577–1578 (PDF, in Vietnamese)" },
        },
      ],
    },
  ],
  statementReading: [
    {
      id: "doc-kqkd",
      title: "Read it in this order",
      blocks: [
        {
          kind: "list",
          ordered: true,
          items: [
            "Period and unit: month, quarter or year; millions or billions. Compare periods of equal length only.",
            "Net revenue (line 10): up or down, from volume or price; line 02 shows discounts and returns.",
            "Gross profit (20) and gross margin (20 ÷ 10): what the core product earns before running costs.",
            "Selling (25) and administrative (26) expenses: are they growing faster than revenue?",
            "Operating profit (30): what the main activity plus financing produce.",
            "Other profit (40): usually one-off; do not expect it again.",
            "Profit after tax (60), then check it against cash flow, because profit is not yet money.",
          ],
        },
      ],
    },
    {
      id: "bay-kqkd",
      title: "Common traps",
      blocks: [
        {
          kind: "list",
          items: [
            "Revenue is not money collected: sales on credit still count.",
            "A one-off item (selling an old machine, a compensation payment) can make profit look stronger than it is.",
            "Line 30 is not EBIT: financial expenses are already deducted and financial income added.",
            "Line 24, “of which”, is already inside line 23; do not subtract it again.",
            "Gross margin falling from 62.5% to 53.2% is 9.3 percentage points, or about 14.9% of itself. Two phrasings, two numbers.",
          ],
        },
      ],
    },
  ],
  ledgerIntro: [
    {
      id: "duong-di",
      title: "How does an event travel from a receipt to the balance sheet?",
      blocks: [
        {
          kind: "list",
          ordered: true,
          items: [
            "Source documents: invoices, receipts, bank statements, the evidence that something happened.",
            "Journal: each event in date order, debiting one place and crediting another, with equal totals.",
            "Ledger: the same lines regrouped by account (Cash, Receivables, Loan…). Each account’s balance lives here.",
            "Trial balance: add all debit balances and all credit balances; the two totals must match.",
            "Statements: revenue and expense accounts feed the income statement; asset, liability and equity accounts feed the balance sheet.",
          ],
        },
        {
          kind: "table",
          caption: "Debit and credit are just the left and right columns, not bad and good",
          headers: ["Account type", "Increase", "Decrease", "Usual balance"],
          rows: [
            ["Assets (cash, stock, machines)", "Debit", "Credit", "Debit"],
            ["Accumulated depreciation (reduces assets)", "Credit", "Debit", "Credit"],
            ["Liabilities", "Credit", "Debit", "Credit"],
            ["Owner’s equity", "Credit", "Debit", "Credit"],
            ["Revenue", "Credit", "Debit", "Credit"],
            ["Expenses", "Debit", "Credit", "Debit"],
          ],
        },
      ],
    },
  ],
  balanceProof: [
    {
      id: "vi-sao-can",
      title: "Why the balance sheet always balances (when the rules are followed)",
      blocks: [
        {
          kind: "p",
          text: "Theorem. If every entry has equal total debits and credits, and the books start from a balanced state (all zeros here), then after any number of entries: Assets = Liabilities + Equity + (Revenue − Expenses).",
        },
        {
          kind: "p",
          text: "Proof. Let s(a) be total debits minus total credits of account a. Each entry changes the sum of all s(a) by exactly its own debits minus credits, which is 0. By induction on the number of entries, that sum stays 0. Over the assets (depreciation counted negatively) s adds to A; over liabilities to −L; equity −E; revenue −R; expenses X. So A − L − E − R + X = 0, that is A = L + E + (R − X). Closing the books moves R − X into retained earnings, leaving A = L + E. ∎",
        },
        {
          kind: "p",
          text: "The converse is false: balanced does not mean correct. Book the machine as an expense instead of an asset, skip a whole entry, or post one twice, and the sheet still balances beautifully.",
        },
      ],
    },
  ],
  balanceReading: [
    {
      id: "doc-can-doi",
      title: "How to read a balance sheet",
      blocks: [
        {
          kind: "list",
          ordered: true,
          items: [
            "Check the date: every figure is the balance at that moment.",
            "Check total assets = total liabilities and equity. Necessary, not sufficient.",
            "On the funding side: how much belongs to others (debt), how much to the owner.",
            "On the asset side: where the money sits. Fast-growing receivables and stock trap cash.",
            "Current liabilities against current assets: the current ratio. Leave out stock and prepayments for the more cautious quick ratio.",
            "Compare with the previous sheet; trace any change back through the ledger.",
          ],
        },
      ],
    },
  ],
  personal: [
    {
      id: "tui-tien",
      title: "For your own pocket",
      blocks: [
        {
          kind: "table",
          caption: "The same frame with familiar names",
          headers: ["Business", "Person or household"],
          rows: [
            ["Revenue", "Salary and side income"],
            ["Expenses", "Spending used up in the period"],
            ["Profit", "What you save"],
            ["Assets", "Cash, savings, home, vehicle"],
            ["Liabilities", "Mortgage, credit-card balance"],
            ["Owner’s equity", "Net worth = assets − debts"],
          ],
        },
        {
          kind: "p",
          text: "A card payment is spent and owed even though your bank account has not moved yet. To see which day of the month runs short, go back to the cash-flow ledger.",
        },
      ],
    },
  ],
};

export function statementsText(lang: FinanceLang): PageText {
  return lang === "en" ? EN : VI;
}
