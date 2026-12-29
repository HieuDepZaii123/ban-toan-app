/**
 * Bản đồ khái niệm của Bàn Toán: mỗi chương của sách lớp 1–12 (src/content/grades) là một khái niệm,
 * mỗi bài trong chương là một kỹ năng. Ở đây chỉ ghi khái niệm nào cần khái niệm nào ngay trước nó
 * (quan hệ tiên quyết trực tiếp). Tên, bài và số câu luyện lấy từ skillIndex.generated.ts.
 *
 * Mã dùng chung với các phần khác của app:
 * - mã kỹ năng = mã bài (lesson id, duy nhất trên cả 12 lớp), ví dụ "cong-10", "dinh-nghia-dao-ham";
 * - mã khái niệm = "<lớp>.<mã chương>", ví dụ "7.huu-ti", "11.dao-ham".
 * Gia sư, sổ lỗi và bảng đo hiệu quả học đều nên ghi theo đúng hai loại mã này.
 *
 * Quy ước khi thêm chương: chỉ ghi điều kiện cần trực tiếp (1–3 khái niệm), khái niệm cần phải ở lớp
 * thấp hơn hoặc cùng lớp và đứng trước. scripts/concept-map.test.ts kiểm tra đủ chương, không vòng.
 */

export type Strand = "so" | "dai" | "hinh" | "tk" | "kt";

export const STRANDS: { id: Strand; vi: string; en: string }[] = [
  { id: "so", vi: "Số và phép tính", en: "Numbers and operations" },
  { id: "dai", vi: "Đại số và hàm số", en: "Algebra and functions" },
  { id: "hinh", vi: "Hình học và đo lường", en: "Geometry and measurement" },
  { id: "tk", vi: "Thống kê và xác suất", en: "Statistics and probability" },
  { id: "kt", vi: "Toán trong đời sống", en: "Maths in daily life" },
];

/** [mã khái niệm, mạch, các khái niệm cần trước]. */
type Row = readonly [string, Strand, readonly string[]];

const ROWS: readonly Row[] = [
  // Lớp 1
  ["1.so-10", "so", []],
  ["1.cong-tru", "so", ["1.so-10"]],
  ["1.bai-toan-1", "so", ["1.cong-tru"]],
  ["1.so-20", "so", ["1.cong-tru"]],
  ["1.so-100", "so", ["1.so-20"]],
  ["1.do-xem", "hinh", ["1.so-20"]],
  ["1.hinh-vi-tri-1", "hinh", ["1.so-10"]],
  ["1.kinh-te-1", "kt", ["1.cong-tru"]],
  // Lớp 2
  ["2.cong-tru", "so", ["1.so-100"]],
  ["2.nhan", "so", ["2.cong-tru"]],
  ["2.den-1000", "so", ["1.so-100"]],
  ["2.duong-2", "hinh", ["1.hinh-vi-tri-1"]],
  ["2.do-dai", "hinh", ["1.do-xem", "2.cong-tru"]],
  ["2.do-luong-2", "hinh", ["1.do-xem"]],
  ["2.hinh-so-lieu-2", "tk", ["1.hinh-vi-tri-1", "1.so-20"]],
  ["2.kinh-te-2", "kt", ["2.cong-tru"]],
  // Lớp 3
  ["3.so-100000", "so", ["2.den-1000"]],
  ["3.so-sanh", "so", ["2.den-1000"]],
  ["3.bang-nhan-3", "so", ["2.nhan"]],
  ["3.nhan-chia", "so", ["3.bang-nhan-3"]],
  ["3.mot-phan", "so", ["3.bang-nhan-3"]],
  ["3.goc-hinh-3", "hinh", ["2.duong-2"]],
  ["3.do", "hinh", ["2.do-dai", "3.bang-nhan-3", "3.goc-hinh-3"]],
  ["3.dai-luong-3", "hinh", ["2.do-luong-2"]],
  ["3.hinh-3", "hinh", ["3.goc-hinh-3", "2.hinh-so-lieu-2"]],
  ["3.kha-nang", "tk", ["2.hinh-so-lieu-2"]],
  ["3.da-dang", "so", ["2.den-1000"]],
  ["3.logic", "so", ["3.nhan-chia"]],
  ["3.thong-ke", "tk", ["2.hinh-so-lieu-2", "2.cong-tru"]],
  ["3.kinh-te-3", "kt", ["3.nhan-chia"]],
  // Lớp 4
  ["4.lop-trieu", "so", ["3.so-100000"]],
  ["4.bon-phep-tinh", "so", ["3.nhan-chia"]],
  ["4.chia-het-4", "so", ["3.nhan-chia"]],
  ["4.bieu-thuc-chu-4", "dai", ["3.nhan-chia"]],
  ["4.phan-so", "so", ["3.mot-phan", "4.chia-het-4"]],
  ["4.do-luong-4", "hinh", ["3.dai-luong-3", "3.do"]],
  ["4.goc-duong", "hinh", ["3.goc-hinh-3"]],
  ["4.du-lieu-4", "tk", ["3.thong-ke"]],
  ["4.thong-ke-4", "tk", ["4.du-lieu-4", "4.bon-phep-tinh"]],
  ["4.kinh-te-4", "kt", ["4.phan-so"]],
  // Lớp 5
  ["5.thap-phan", "so", ["4.phan-so", "4.lop-trieu"]],
  ["5.chia-lam-tron", "so", ["5.thap-phan"]],
  ["5.phan-tram", "so", ["5.thap-phan", "4.phan-so"]],
  ["5.dien-tich", "hinh", ["3.do", "4.goc-duong"]],
  ["5.the-tich", "hinh", ["5.dien-tich"]],
  ["5.hinh-khoi-5", "hinh", ["5.the-tich"]],
  ["5.ti-so", "so", ["4.phan-so", "5.thap-phan"]],
  ["5.giai-toan-5", "so", ["5.ti-so", "4.bon-phep-tinh"]],
  ["5.thoi-gian", "hinh", ["4.do-luong-4", "5.thap-phan"]],
  ["5.bieu-do-5", "tk", ["4.du-lieu-4", "5.phan-tram"]],
  ["5.kinh-te-5", "kt", ["5.phan-tram"]],
  // Lớp 6
  ["6.tap-hop-6", "so", ["4.lop-trieu"]],
  ["6.so-tu-nhien", "so", ["4.bon-phep-tinh"]],
  ["6.chia-het", "so", ["4.chia-het-4", "6.so-tu-nhien"]],
  ["6.so-nguyen", "so", ["6.so-tu-nhien"]],
  ["6.phan-so", "so", ["4.phan-so", "6.so-nguyen", "6.chia-het"]],
  ["6.thap-phan", "so", ["5.chia-lam-tron", "6.so-nguyen"]],
  ["6.ti-so-pt", "so", ["5.phan-tram", "6.phan-so"]],
  ["6.hinh-phang-6", "hinh", ["4.goc-duong", "5.dien-tich"]],
  ["6.hinh", "hinh", ["4.goc-duong"]],
  ["6.tk-xs-6", "tk", ["5.bieu-do-5", "3.kha-nang"]],
  ["6.kinh-te-6", "kt", ["6.so-nguyen", "5.thap-phan"]],
  // Lớp 7
  ["7.huu-ti", "so", ["6.phan-so", "6.thap-phan"]],
  ["7.ti-le", "dai", ["7.huu-ti", "5.ti-so"]],
  ["7.dai-so", "dai", ["4.bieu-thuc-chu-4", "7.huu-ti"]],
  ["7.pheptinh-da-thuc-7", "dai", ["7.dai-so"]],
  ["7.goc-song-song", "hinh", ["6.hinh"]],
  ["7.tam-giac", "hinh", ["7.goc-song-song"]],
  ["7.quan-he-tam-giac-7", "hinh", ["7.tam-giac"]],
  ["7.dong-quy-7", "hinh", ["7.tam-giac"]],
  ["7.thong-ke", "tk", ["6.tk-xs-6", "6.ti-so-pt"]],
  ["7.khoi-7", "hinh", ["5.the-tich", "6.hinh"]],
  ["7.kinh-te-7", "kt", ["7.ti-le"]],
  // Lớp 8
  ["8.da-thuc-8", "dai", ["7.pheptinh-da-thuc-7"]],
  ["8.dang-thuc", "dai", ["8.da-thuc-8"]],
  ["8.phan-thuc-8", "dai", ["8.dang-thuc", "6.phan-so"]],
  ["8.pt-bac-nhat-8", "dai", ["7.dai-so"]],
  ["8.pt-ham", "dai", ["8.pt-bac-nhat-8", "6.so-nguyen"]],
  ["8.thales", "hinh", ["7.tam-giac", "7.ti-le"]],
  ["8.tam-giac", "hinh", ["8.thales", "7.huu-ti"]],
  ["8.dong-dang-8", "hinh", ["8.tam-giac"]],
  ["8.tu-giac", "hinh", ["7.goc-song-song", "6.hinh-phang-6", "7.khoi-7"]],
  ["8.tu-giac-dac-biet-8", "hinh", ["8.tu-giac", "7.tam-giac"]],
  ["8.du-lieu-8", "tk", ["7.thong-ke"]],
  ["8.xac-suat-8", "tk", ["7.thong-ke"]],
  ["8.kinh-te-8", "kt", ["8.pt-bac-nhat-8", "6.ti-so-pt"]],
  // Lớp 9
  ["9.can", "so", ["7.huu-ti", "8.dang-thuc"]],
  ["9.ham-b2", "dai", ["8.pt-ham"]],
  ["9.pt-quy-ve-bac-nhat", "dai", ["8.pt-bac-nhat-8", "8.dang-thuc", "8.phan-thuc-8"]],
  ["9.he-pt", "dai", ["8.pt-bac-nhat-8"]],
  ["9.pt-b2", "dai", ["9.pt-quy-ve-bac-nhat", "9.can"]],
  ["9.bpt", "dai", ["8.pt-bac-nhat-8"]],
  ["9.lg-vuong", "hinh", ["8.dong-dang-8", "8.tam-giac"]],
  ["9.tron", "hinh", ["7.quan-he-tam-giac-7", "8.tam-giac"]],
  ["9.tu-giac-noi-tiep-9", "hinh", ["9.tron"]],
  ["9.da-giac-deu-9", "hinh", ["9.tron", "7.dong-quy-7"]],
  ["9.khoi", "hinh", ["7.khoi-7", "5.dien-tich"]],
  ["9.tan-so", "tk", ["8.xac-suat-8", "8.du-lieu-8"]],
  ["9.kinh-te-9", "kt", ["9.he-pt"]],
  ["9.on-vao-10", "dai", ["9.can", "9.pt-b2", "9.he-pt", "9.tron"]],
  // Lớp 10
  ["10.menh-de", "dai", ["6.tap-hop-6"]],
  ["10.bpt-hai-an", "dai", ["9.bpt", "8.pt-ham"]],
  ["10.ham-so-10", "dai", ["9.ham-b2", "10.menh-de"]],
  ["10.ham-bac-hai", "dai", ["10.ham-so-10", "9.pt-b2"]],
  ["10.bac-hai-nc", "dai", ["10.ham-bac-hai"]],
  ["10.luong-giac", "hinh", ["9.lg-vuong"]],
  ["10.tam-giac-nc", "hinh", ["10.luong-giac"]],
  ["10.vecto", "hinh", ["7.tam-giac", "8.thales"]],
  ["10.vt-toa-do-10", "hinh", ["10.vecto", "8.pt-ham"]],
  ["10.toa-do", "hinh", ["10.vt-toa-do-10"]],
  ["10.duong-thang-nc", "hinh", ["10.toa-do"]],
  ["10.duong-tron-nc", "hinh", ["10.toa-do", "9.tron"]],
  ["10.conic-nc", "hinh", ["10.duong-tron-nc"]],
  ["10.conic-ud", "hinh", ["10.conic-nc"]],
  ["10.to-hop", "tk", ["9.tan-so", "6.so-tu-nhien"]],
  ["10.hinh-khoi-10", "hinh", ["9.khoi"]],
  ["10.thong-ke", "tk", ["8.du-lieu-8", "9.can"]],
  ["10.thong-ke-nc", "tk", ["10.thong-ke"]],
  ["10.xs", "tk", ["10.to-hop", "9.tan-so"]],
  // Lớp 11
  ["11.luong-giac", "dai", ["10.luong-giac", "10.ham-so-10"]],
  ["11.pt-lg-nc", "dai", ["11.luong-giac", "10.ham-bac-hai"]],
  ["11.day-so", "dai", ["10.ham-so-10"]],
  ["11.day-so-nc", "dai", ["11.day-so"]],
  ["11.gioi-han", "dai", ["11.day-so"]],
  ["11.mu-log", "dai", ["7.huu-ti", "10.ham-so-10"]],
  ["11.mu-log-nc", "dai", ["11.mu-log", "10.ham-bac-hai"]],
  ["11.dao-ham", "dai", ["11.gioi-han", "11.luong-giac", "11.mu-log"]],
  ["11.dai-cuong-kg-11", "hinh", ["10.hinh-khoi-10", "8.thales"]],
  ["11.khong-gian", "hinh", ["11.dai-cuong-kg-11"]],
  ["11.song-song-kg-11", "hinh", ["11.dai-cuong-kg-11"]],
  ["11.goc-kg-11", "hinh", ["11.khong-gian", "9.lg-vuong"]],
  ["11.the-tich-kg-11", "hinh", ["11.goc-kg-11"]],
  ["11.khoang-cach-11", "hinh", ["11.khong-gian"]],
  ["11.tk-11", "tk", ["10.thong-ke"]],
  ["11.xs-11", "tk", ["10.xs"]],
  // Lớp 12
  ["12.khao-sat", "dai", ["11.dao-ham"]],
  ["12.ung-dung-dh", "dai", ["12.khao-sat"]],
  ["12.do-thi-ham", "dai", ["12.khao-sat"]],
  ["12.tuong-giao-12", "dai", ["12.do-thi-ham"]],
  ["12.vecto-kg-12", "hinh", ["10.vecto", "11.khong-gian"]],
  ["12.vecto-ung-dung-12", "hinh", ["12.vecto-kg-12"]],
  ["12.tich-phan", "dai", ["11.dao-ham"]],
  ["12.ky-thuat-tp", "dai", ["12.tich-phan"]],
  ["12.tp-nang-cao", "dai", ["12.tich-phan"]],
  ["12.tp-van-dung", "dai", ["12.ky-thuat-tp", "12.tp-nang-cao"]],
  ["12.oxyz", "hinh", ["12.vecto-kg-12", "10.vt-toa-do-10"]],
  ["12.tich-co-huong", "hinh", ["12.oxyz"]],
  ["12.pt-oxyz", "hinh", ["12.oxyz", "10.toa-do"]],
  ["12.quan-he-oxyz", "hinh", ["12.pt-oxyz"]],
  ["12.dt-oxyz-nc", "hinh", ["12.pt-oxyz"]],
  ["12.dt-oxyz-kc", "hinh", ["12.dt-oxyz-nc", "12.tich-co-huong"]],
  ["12.mat-cau-vtt", "hinh", ["12.pt-oxyz", "10.duong-tron-nc"]],
  ["12.mat-cau-nc", "hinh", ["12.mat-cau-vtt"]],
  ["12.oxyz-tong-hop", "hinh", ["12.quan-he-oxyz", "12.dt-oxyz-kc"]],
  ["12.oxyz-van-dung-cao", "hinh", ["12.oxyz-tong-hop", "12.mat-cau-nc"]],
  ["12.oxyz-thuc-te", "hinh", ["12.oxyz-tong-hop"]],
  ["12.tk-12", "tk", ["11.tk-11"]],
  ["12.tk-12-nc", "tk", ["12.tk-12"]],
  ["12.kiem-dinh", "tk", ["12.tk-12-nc"]],
  ["12.xs-12", "tk", ["11.xs-11"]],
  ["12.xs-12-nc", "tk", ["12.xs-12"]],
  ["12.xs-12-ud", "tk", ["12.xs-12"]],
];

export type ConceptLink = { id: string; strand: Strand; needs: readonly string[] };

export const CONCEPT_LINKS: readonly ConceptLink[] = ROWS.map(([id, strand, needs]) => ({ id, strand, needs }));

export const conceptLinkById: ReadonlyMap<string, ConceptLink> = new Map(CONCEPT_LINKS.map((row) => [row.id, row]));

export function conceptGrade(id: string): number {
  return Number(id.split(".")[0]);
}

/** Khái niệm cần trước, cả gián tiếp, gần nhất đứng trước (tìm theo chiều rộng). */
export function allNeeds(id: string): string[] {
  const seen = new Set<string>();
  const order: string[] = [];
  let frontier = [...(conceptLinkById.get(id)?.needs ?? [])];
  while (frontier.length > 0) {
    const next: string[] = [];
    for (const need of frontier) {
      if (seen.has(need)) continue;
      seen.add(need);
      order.push(need);
      next.push(...(conceptLinkById.get(need)?.needs ?? []));
    }
    frontier = next;
  }
  return order;
}

/** Khái niệm dùng trực tiếp khái niệm này (chiều ngược lại). */
export function usedBy(id: string): string[] {
  return CONCEPT_LINKS.filter((row) => row.needs.includes(id)).map((row) => row.id);
}
