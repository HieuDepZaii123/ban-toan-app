/**
 * Một nguồn cho điều hướng: thanh trên cùng hiện các nhóm, hàng dưới hiện các trang trong nhóm đang mở,
 * và Mục lục bên phải liệt kê đủ mọi trang theo nhóm.
 */
type NavPage = {
  href: string;
  id: string;
  label: string;
  en: string;
  /** Các đường con (ví dụ /kien-thuc/10) cũng thuộc trang này. */
  nested?: boolean;
  /** Đường khác cũng tính là trang này (ví dụ tờ chuyên đề /t/... thuộc trang Chuyên đề). */
  also?: string[];
};

type NavGroup = {
  id: "today" | "learn" | "practice" | "explore" | "classroom" | "premium" | "more";
  label: string;
  en: string;
  /** Nhóm có tab trên thanh đầu trang; nhóm "Khác" chỉ nằm trong Mục lục. */
  top: boolean;
  pages: NavPage[];
};

/**
 * Sáu khu trên thanh đầu trang. Hôm nay là vòng học hằng ngày; Khám phá đào sâu và chứng minh;
 * Lớp học dành cho giáo viên và phụ huynh. Mọi trang cũ vẫn còn, chỉ được xếp lại.
 */
export const NAV_GROUPS: NavGroup[] = [
  {
    id: "today",
    label: "Hôm nay",
    en: "Today",
    top: true,
    pages: [
      { href: "/hom-nay", id: "today", label: "Hôm nay", en: "Today" },
      { href: "/bam-lop", id: "bamlop", label: "Bám lớp", en: "Keep up with class" },
      { href: "/so-loi", id: "miss", label: "Sổ lỗi", en: "Miss book" },
      { href: "/on-loi-sai", id: "review", label: "Ôn lỗi sai", en: "Mistake review" },
      { href: "/lo-trinh", id: "plan", label: "Lộ trình riêng", en: "Study plan" },
      { href: "/bai-mau", id: "faded", label: "Bài mẫu rồi tự làm", en: "Worked examples" },
      { href: "/on-tron", id: "mix", label: "Ôn trộn hằng ngày", en: "Daily mixed review" },
      { href: "/the-cong-thuc", id: "cards", label: "Thẻ công thức", en: "Formula cards" },
      { href: "/danh-gia", id: "assess", label: "Đánh giá", en: "Assess" },
    ],
  },
  {
    id: "learn",
    label: "Học",
    en: "Learn",
    top: true,
    pages: [
      { href: "/", id: "home", label: "Chuyên đề", en: "Topics", also: ["/t/"] },
      { href: "/kien-thuc", id: "grades", label: "Lớp 1–12", en: "Grades 1–12", nested: true },
      { href: "/so-cong-thuc", id: "formula", label: "Công thức", en: "Formulas" },
      { href: "/phuong-phap", id: "methods", label: "Phương pháp giải", en: "Methods", nested: true },
      { href: "/hoc-lech", id: "hoclech", label: "Toán cho người học lệch", en: "Learn from your strengths", nested: true },
      { href: "/tai-lieu", id: "packs", label: "Tài liệu ôn tập", en: "Study notes", nested: true },
    ],
  },
  {
    id: "practice",
    label: "Luyện và thi",
    en: "Practice",
    top: true,
    pages: [
      { href: "/luyen", id: "drill", label: "Đề luyện", en: "Mixed drill" },
      { href: "/luyen-lop", id: "lop", label: "Lớp 1–9", en: "Grades 1–9", nested: true },
      { href: "/luyen-thpt", id: "thpt", label: "THPT 10–12", en: "Grades 10–12" },
      { href: "/de-thi", id: "dethi", label: "Đề thi theo lớp", en: "Exam papers", nested: true },
      { href: "/thi-thu", id: "exam2025", label: "Thi thử 2025", en: "2025 mock exam" },
      { href: "/cham-bai", id: "check", label: "Chấm bài", en: "Mark my working" },
      { href: "/phan-tich-dinh-luong", id: "quant", label: "Phân tích định lượng", en: "Quantitative analysis" },
    ],
  },
  {
    id: "explore",
    label: "Khám phá",
    en: "Explore",
    top: true,
    pages: [
      { href: "/xuong-hinh", id: "workshop", label: "Xưởng hình", en: "Workshop" },
      { href: "/sang-tao", id: "create", label: "Xưởng sáng tạo", en: "Creative studio" },
      { href: "/thi-nghiem", id: "labs", label: "Thí nghiệm", en: "Labs" },
      { href: "/tu-duy", id: "think", label: "Tư duy và sáng tạo", en: "Thinking and creating" },
      { href: "/nang-luc", id: "nangluc", label: "8 năng lực tư duy", en: "8 thinking skills", nested: true },
      { href: "/vi-sao", id: "why", label: "Vì sao công thức đúng", en: "Why formulas are true" },
      { href: "/khong-may-tinh", id: "nocalc", label: "Không máy tính", en: "No calculator" },
      { href: "/to-mo", id: "curious", label: "Góc tò mò", en: "Curiosity corner" },
      { href: "/quoc-te", id: "intl", label: "Chương trình các nước", en: "Other countries' curricula", nested: true },
      { href: "/phan-tich-thpt", id: "thpt-deep-dive", label: "Giải mã chuyên đề THPT", en: "High-school topics decoded" },
      { href: "/khoa-hoc", id: "science", label: "Khoa học", en: "Science", nested: true },
      { href: "/blog", id: "blog", label: "Blog", en: "Blog" },
      { href: "/nghien-cuu", id: "research", label: "Nghiên cứu", en: "Research" },
      { href: "/dai-hoc", id: "university", label: "Đại học", en: "University" },
      { href: "/may-tinh", id: "calc", label: "Máy tính", en: "Calculator" },
      { href: "/quan-ly-tai-chinh", id: "finance", label: "Tài chính cá nhân", en: "Personal finance" },
      { href: "/bao-cao-tai-chinh", id: "statements", label: "Báo cáo tài chính", en: "Financial statements" },
    ],
  },
  {
    id: "classroom",
    label: "Lớp học",
    en: "Classroom",
    top: true,
    pages: [
      { href: "/lop-hoc", id: "assign", label: "Giao bài", en: "Assignments" },
      { href: "/soan-tai-lieu", id: "soan", label: "Soạn tài liệu", en: "Documents" },
      { href: "/phu-huynh", id: "parent", label: "Phụ huynh", en: "Parents", also: ["/bao-cao"] },
    ],
  },
  {
    id: "premium",
    label: "Nâng cấp",
    en: "Upgrade",
    top: true,
    pages: [
      { href: "/nang-cap", id: "premium", label: "Các gói", en: "Plans" },
      { href: "/tai-khoan", id: "account", label: "Tài khoản", en: "Account" },
    ],
  },
  {
    id: "more",
    label: "Khác",
    en: "More",
    top: false,
    pages: [
      { href: "/gioi-thieu", id: "about", label: "Giới thiệu", en: "About" },
      { href: "/gioi-thieu-ban-be", id: "refer", label: "Giới thiệu bạn bè", en: "Refer a friend" },
      { href: "/chinh-sach", id: "policy", label: "Chính sách", en: "Policy" },
    ],
  },
];

/** Mọi trang có đường riêng, theo thứ tự nhóm. Mục lục và test đọc danh sách này. */
export const MENU_LINKS: NavPage[] = NAV_GROUPS.flatMap((group) => group.pages);

function matches(page: NavPage, path: string): boolean {
  if (path === page.href) return true;
  if (page.nested && path.startsWith(`${page.href}/`)) return true;
  return (page.also ?? []).some((prefix) => path.startsWith(prefix));
}

/** Trang và nhóm chứa `path`, hoặc null nếu đường không thuộc trang nào. */
export function locate(path: string): { group: NavGroup; page: NavPage } | null {
  for (const group of NAV_GROUPS) {
    const page = group.pages.find((item) => matches(item, path));
    if (page) return { group, page };
  }
  return null;
}

/** Mã trang đang mở ("" nếu không có). */
export function menuArea(path: string): string {
  return locate(path)?.page.id ?? "";
}
