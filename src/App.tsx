import { Component, lazy, Suspense, useEffect, type ReactNode } from "react";
import { trackVisit } from "./lib/usage.ts";
import { ChatEntry } from "./chat/ChatEntry.tsx";
import { StudyClock } from "./ui/StudyClock.tsx";
import { HomeDesk } from "./home/HomeDesk.tsx";
import { canReloadPage, clearChunkRetryOnNavigation, isChunkError, shouldRetryChunk } from "./lib/chunkReload.ts";
import { captureReferral } from "./lib/referral.ts";
import { routePath } from "./lib/langPath.ts";
import { A, RouteProvider } from "./lib/route.tsx";
import { PageFrame } from "./ui/PageFrame.tsx";
import { prerenderPreview } from "./lib/prerenderPreview.ts";
import { useRoute } from "./lib/useRoute.ts";
import { setTheme, useSlice } from "./lib/store.ts";
import { t } from "./lib/text.ts";
import { StudyPlayer } from "./study/StudyPlayer.tsx";
import { useScrollDirection } from "./ui/scrollDirection.ts";
import { useFabGuard } from "./ui/fabGuard.ts";
import { Atmosphere } from "./ui/Atmosphere.tsx";
import { RightMenu } from "./ui/RightMenu.tsx";
import { SiteHeader } from "./ui/SiteHeader.tsx";
import { effectiveTheme, readThemeMode } from "./ui/themeMode.ts";
import { useLang } from "./ui/useLang.ts";

const TopicDesk = lazy(() => import("./topic/TopicDesk.tsx").then((mod) => ({ default: mod.TopicDesk })));
const Upgrade = lazy(() => import("./premium/Upgrade.tsx").then((mod) => ({ default: mod.Upgrade })));
const ExamPage = lazy(() => import("./pages/ExamPage.tsx").then((mod) => ({ default: mod.ExamPage })));
const DeThiPage = lazy(() => import("./pages/DeThiPage.tsx").then((mod) => ({ default: mod.DeThiPage })));
const LabsHub = lazy(() => import("./pages/LabsHub.tsx").then((mod) => ({ default: mod.LabsHub })));
const IntlPage = lazy(() => import("./intl/IntlPage.tsx").then((mod) => ({ default: mod.IntlPage })));
const CuriousPage = lazy(() => import("./curious/CuriousPage.tsx").then((mod) => ({ default: mod.CuriousPage })));
const ThinkHub = lazy(() => import("./pages/ThinkHub.tsx").then((mod) => ({ default: mod.ThinkHub })));
const NangLucPage = lazy(() => import("./pages/NangLucPage.tsx").then((mod) => ({ default: mod.NangLucPage })));
const WhyPage = lazy(() => import("./pages/WhyPage.tsx").then((mod) => ({ default: mod.WhyPage })));
const NoCalcPage = lazy(() => import("./pages/NoCalcPage.tsx").then((mod) => ({ default: mod.NoCalcPage })));
const KnowledgeMapPage = lazy(() => import("./learn/KnowledgeMapPage.tsx").then((mod) => ({ default: mod.KnowledgeMapPage })));
const AdaptivePage = lazy(() => import("./learn/AdaptivePage.tsx").then((mod) => ({ default: mod.AdaptivePage })));
const RetryPage = lazy(() => import("./learn/RetryPage.tsx").then((mod) => ({ default: mod.RetryPage })));
const ReviewPage = lazy(() => import("./pages/ReviewPage.tsx").then((mod) => ({ default: mod.ReviewPage })));
const StudyPackPage = lazy(() => import("./pages/StudyPackPage.tsx").then((mod) => ({ default: mod.StudyPackPage })));
const AccountPage = lazy(() => import("./pages/AccountPage.tsx").then((mod) => ({ default: mod.AccountPage })));
const PathPage = lazy(() => import("./pages/PathPage.tsx").then((mod) => ({ default: mod.PathPage })));
const PolicyPage = lazy(() => import("./pages/PolicyPage.tsx").then((mod) => ({ default: mod.PolicyPage })));
const ScienceDesk = lazy(() => import("./science/ScienceDesk.tsx").then((mod) => ({ default: mod.ScienceDesk })));
const GradeDesk = lazy(() => import("./grades/GradeDesk.tsx").then((mod) => ({ default: mod.GradeDesk })));
const FormulaPage = lazy(() => import("./pages/FormulaPage.tsx").then((mod) => ({ default: mod.FormulaPage })));
const QuantPage = lazy(() => import("./pages/QuantPage.tsx"));
const AssessPage = lazy(() => import("./pages/AssessPage.tsx").then((mod) => ({ default: mod.AssessPage })));
const CreatePage = lazy(() => import("./create/CreatePage.tsx").then((mod) => ({ default: mod.CreatePage })));
const WorkshopPage = lazy(() => import("./pages/WorkshopPage.tsx").then((mod) => ({ default: mod.WorkshopPage })));
const DrillPage = lazy(() => import("./pages/DrillPage.tsx").then((mod) => ({ default: mod.DrillPage })));
const MissPage = lazy(() => import("./pages/MissPage.tsx").then((mod) => ({ default: mod.MissPage })));
const ReferPage = lazy(() => import("./pages/ReferPage.tsx").then((mod) => ({ default: mod.ReferPage })));
const UnsubscribePage = lazy(() => import("./pages/UnsubscribePage.tsx").then((mod) => ({ default: mod.UnsubscribePage })));
const ConfirmNewsPage = lazy(() => import("./pages/ConfirmNewsPage.tsx").then((mod) => ({ default: mod.ConfirmNewsPage })));
const Blog = lazy(() => import("./blog/Blog.tsx"));
const AboutPage = lazy(() => import("./pages/AboutPage.tsx").then((mod) => ({ default: mod.AboutPage })));
const ResearchIdeasPage = lazy(() => import("./pages/ResearchIdeasPage.tsx").then((mod) => ({ default: mod.ResearchIdeasPage })));
const SearchPage = lazy(() => import("./pages/SearchPage.tsx").then((mod) => ({ default: mod.SearchPage })));
const DocPage = lazy(() => import("./pages/DocPage.tsx").then((mod) => ({ default: mod.DocPage })));
const UniversityPage = lazy(() => import("./pages/UniversityPage.tsx").then((mod) => ({ default: mod.UniversityPage })));
const MethodsPage = lazy(() => import("./pages/MethodsPage.tsx").then((mod) => ({ default: mod.MethodsPage })));
const DeepDivePage = lazy(() => import("./pages/DeepDivePage.tsx").then((mod) => ({ default: mod.DeepDivePage })));
const HocLechPage = lazy(() => import("./pages/HocLechPage.tsx").then((mod) => ({ default: mod.HocLechPage })));
const ThptPracticePage = lazy(() => import("./pages/ThptPracticePage.tsx").then((mod) => ({ default: mod.ThptPracticePage })));
const CheckPage = lazy(() => import("./pages/CheckPage.tsx").then((mod) => ({ default: mod.CheckPage })));
const ParentPage = lazy(() => import("./pages/ParentPage.tsx").then((mod) => ({ default: mod.ParentPage })));
const ReportPage = lazy(() => import("./pages/ReportPage.tsx").then((mod) => ({ default: mod.ReportPage })));
const GradePracticePage = lazy(() => import("./pages/GradePracticePage.tsx").then((mod) => ({ default: mod.GradePracticePage })));
const CalcPage = lazy(() => import("./pages/CalcPage.tsx").then((mod) => ({ default: mod.CalcPage })));
const FinancePage = lazy(() => import("./pages/FinancePage.tsx").then((mod) => ({ default: mod.FinancePage })));
const StatementsPage = lazy(() => import("./pages/StatementsPage.tsx").then((mod) => ({ default: mod.StatementsPage })));
const ClassroomPage = lazy(() => import("./pages/ClassroomPage.tsx").then((mod) => ({ default: mod.ClassroomPage })));
const AssignmentPage = lazy(() => import("./pages/AssignmentPage.tsx").then((mod) => ({ default: mod.AssignmentPage })));
const PhieuPage = lazy(() => import("./pages/PhieuPage.tsx").then((mod) => ({ default: mod.PhieuPage })));
const Journey = lazy(() => import("./journey/Journey.tsx"));
const FadedPage = lazy(() => import("./pages/FadedPage.tsx").then((mod) => ({ default: mod.FadedPage })));
const FormulaCardsPage = lazy(() => import("./pages/FormulaCardsPage.tsx").then((mod) => ({ default: mod.FormulaCardsPage })));
const MixPage = lazy(() => import("./pages/MixPage.tsx").then((mod) => ({ default: mod.MixPage })));
const TodayPage = lazy(() => import("./pages/TodayPage.tsx").then((mod) => ({ default: mod.TodayPage })));
const BamLopPage = lazy(() => import("./pages/BamLopPage.tsx").then((mod) => ({ default: mod.BamLopPage })));
const ProgressReportPage = lazy(() => import("./pages/ProgressReportPage.tsx").then((mod) => ({ default: mod.ProgressReportPage })));

export default function App() {
  useScrollDirection();
  useFabGuard();
  useEffect(() => { captureReferral(); }, []);
  return (
    <RouteProvider>
      <Atmosphere />
      <ThemeBridge />
      <Guarded />
      <StudyPlayer />
      <ChatEntry />
      <StudyClock />
      <RightMenu />
    </RouteProvider>
  );
}

function Guarded() {
  const { path } = useRoute();
  const lang = useLang();
  // Preserve the order in the economics lesson and the current drawings and
  // practice answers in the workshop while changing editions.
  const page = routePath(path);
  const pageKey = page === "/khoa-hoc/kinh-te" || page === "/xuong-hinh" ? page : path;
  return (
    <Boundary key={pageKey}>
      <Suspense fallback={<PageLoading label={t(lang, "Đang mở trang…", "Opening this page…")} />}>
        <Shell />
      </Suspense>
    </Boundary>
  );
}

/**
 * While a page's code loads: the usual header and a grey outline of a page, instead of a blank screen
 * with one line of text (which read as broken on a slow connection).
 */
function PageLoading({ label }: { label: string }) {
  const preview = prerenderPreview();
  if (preview) {
    // First visit: keep the readable text written by the static build instead of grey bars.
    return (
      <div className="desk">
        <SiteHeader />
        <main className="page-preview" role="status" aria-live="polite" aria-busy="true">
          <article className="page-preview-text" dangerouslySetInnerHTML={{ __html: preview }} />
          <p className="page-preview-note"><span className="page-preview-dot" aria-hidden="true" />{label}</p>
        </main>
      </div>
    );
  }
  return (
    <div className="desk">
      <SiteHeader />
      <main className="page-skel" role="status" aria-live="polite" aria-busy="true">
        <span className="sr">{label}</span>
        <i className="skel skel-kicker" aria-hidden="true" />
        <i className="skel skel-title" aria-hidden="true" />
        <i className="skel skel-line" aria-hidden="true" />
        <i className="skel skel-line is-short" aria-hidden="true" />
        <i className="skel skel-card" aria-hidden="true" />
      </main>
    </div>
  );
}

function topicId(path: string): string {
  try {
    return decodeURIComponent(path.slice(3));
  } catch {
    return "";
  }
}

function Shell() {
  const { path, search } = useRoute();
  useEffect(() => trackVisit(path), [path]);
  // A nested lazy view can fail after the shell mounts. Only reset on a different page.
  useEffect(clearChunkRetryOnNavigation, [path]);
  const route = routePath(path);
  if (route.startsWith("/t/")) return <TopicDesk id={topicId(route)} />;
  if (route === "/hom-nay" && new URLSearchParams(search).get("phan") === "hanh-trinh") return <Journey />;
  if (route === "/hom-nay") return <TodayPage />;
  if (route === "/bam-lop") return <BamLopPage />;
  if (route === "/lop-hoc") return <ClassroomPage />;
  if (route === "/lam-bai") return <AssignmentPage />;
  if (route === "/phieu") return <PhieuPage />;
  if (route === "/nang-cap") return <Upgrade />;
  if (route === "/chinh-sach") return <PolicyPage />;
  if (route === "/tai-khoan") return <AccountPage />;
  if (route === "/lo-trinh") return <PathPage />;
  if (route === "/thi-thu") return <ExamPage />;
  if (route === "/de-thi" || route.startsWith("/de-thi/")) return <DeThiPage path={route} />;
  if (route === "/cham-bai") return <CheckPage />;
  if (route === "/phu-huynh") return <ParentPage />;
  if (route === "/bao-cao") return <ReportPage />;
  if (route === "/on-loi-sai") return <ReviewPage />;
  if (route === "/ban-do-kien-thuc") return <KnowledgeMapPage />;
  if (route === "/luyen-thich-ung") return <AdaptivePage />;
  if (route === "/lam-lai") return <RetryPage />;
  if (route === "/tai-lieu" || route.startsWith("/tai-lieu/")) return <StudyPackPage path={route} />;
  if (route === "/so-cong-thuc") return <FormulaPage />;
  if (route === "/phan-tich-dinh-luong") return <QuantPage />;
  if (route === "/thi-nghiem") return <LabsHub />;
  if (route === "/tu-duy") return <ThinkHub />;
  if (route === "/nang-luc" || route.startsWith("/nang-luc/")) return <NangLucPage path={route} />;
  if (route === "/vi-sao") return <WhyPage />;
  if (route === "/khong-may-tinh") return <NoCalcPage />;
  if (route === "/to-mo") return <CuriousPage />;
  if (route === "/quoc-te" || route.startsWith("/quoc-te/")) return <IntlPage path={route} />;
  if (route === "/danh-gia") return <AssessPage />;
  if (route === "/xuong-hinh") return <WorkshopPage />;
  if (route === "/sang-tao") return <CreatePage />;
  if (route === "/luyen") return <DrillPage />;
  if (route === "/en/luyen") return <DrillPage />;
  if (route === "/so-loi") return <MissPage />;
  if (route === "/bai-mau" || route.startsWith("/bai-mau/")) return <FadedPage path={route} />;
  if (route === "/on-tron") return <MixPage />;
  if (route === "/the-cong-thuc") return <FormulaCardsPage />;
  if (route === "/gioi-thieu") return <AboutPage />;
  if (route === "/gioi-thieu-ban-be") return <ReferPage />;
  if (route === "/huy-nhan-tin") return <UnsubscribePage />;
  if (route === "/xac-nhan-tin") return <ConfirmNewsPage />;
  if (route === "/blog") return <Blog />;
  if (route === "/nghien-cuu") return <ResearchIdeasPage />;
  if (route === "/tim-kiem") return <SearchPage />;
  if (route === "/soan-tai-lieu") return <DocPage />;
  if (route === "/may-tinh") return <CalcPage />;
  if (route === "/quan-ly-tai-chinh") return <FinancePage />;
  if (route === "/bao-cao-tai-chinh") return <StatementsPage />;
  if (route === "/bao-cao-ca-nhan") return <ProgressReportPage />;
  if (route === "/phuong-phap" || route.startsWith("/phuong-phap/")) return <MethodsPage path={route} />;
  if (route === "/phan-tich-thpt") return <DeepDivePage />;
  if (route === "/hoc-lech" || route.startsWith("/hoc-lech/")) return <HocLechPage path={route} />;
  if (route === "/luyen-lop" || route.startsWith("/luyen-lop/")) return <GradePracticePage path={route} />;
  if (route === "/en/luyen-lop" || route.startsWith("/en/luyen-lop/")) return <GradePracticePage path={route} />;
  if (route === "/luyen-thpt") return <ThptPracticePage />;
  if (route === "/en/luyen-thpt") return <ThptPracticePage />;
  if (route === "/khoa-hoc" || route.startsWith("/khoa-hoc/")) return <ScienceDesk path={route} />;
  if (route === "/dai-hoc" || route.startsWith("/dai-hoc/")) return <UniversityPage path={route} />;
  if (route === "/kien-thuc" || route.startsWith("/kien-thuc/")) return <GradeDesk />;
  if (route === "/" || route === "") return <HomeDesk />;
  return <NotFound />;
}

function NotFound() {
  const lang = useLang();
  useEffect(() => {
    document.title = t(lang, "Không có trang này · Bàn Toán", "Page not found · Bàn Toán");
  }, [lang]);
  return (
    <PageFrame kicker="404" title={t(lang, "Không có trang này", "There is no page here")}>
      <p>{t(lang, "Đường dẫn có thể đã đổi hoặc gõ nhầm.", "The link may have changed or been mistyped.")}</p>
      <p>
        <A href="/">{t(lang, "Về bàn", "Back to the desk")}</A>
        {" · "}
        <A href="/kien-thuc">{t(lang, "Kiến thức lớp 1–12", "Lessons for grades 1–12")}</A>
      </p>
    </PageFrame>
  );
}

function Broken() {
  const lang = useLang();
  return (
    <main className="desk" id="content">
      <h1>{t(lang, "Bàn gặp lỗi", "The desk hit an error")}</h1>
      <p>{t(lang, "Chưa mở được trang này. Kiểm tra kết nối rồi tải lại hoặc quay về bàn.", "This page could not open. Check your connection and reload, or return to the desk.")}</p>
      <button type="button" className="text-btn" onClick={() => window.location.reload()}>{t(lang, "Tải lại", "Reload")}</button>{" "}
      <A href="/">{t(lang, "Về bàn", "Back to the desk")}</A>
    </main>
  );
}

function ThemeBridge() {
  const theme = useSlice((data) => data.theme);
  const lang = useLang();
  useEffect(() => {
    const apply = () => {
      const next = effectiveTheme(readThemeMode(theme));
      document.documentElement.dataset.theme = next;
      document.documentElement.lang = lang === "en" ? "en" : "vi";
      document.querySelector('meta[name="theme-color"]')?.setAttribute("content", next === "night" ? "#1c1612" : "#e7e0d2");
      window.dispatchEvent(new Event("ban-toan-theme"));
      if (next !== theme) setTheme(next);
    };
    apply();
    const id = window.setInterval(apply, 60_000);
    return () => window.clearInterval(id);
  }, [theme, lang]);
  return null;
}

class Boundary extends Component<{ children: ReactNode }, { message: string | null }> {
  state = { message: null as string | null };
  private retry?: AbortController;

  static getDerivedStateFromError(error: unknown) {
    return { message: error instanceof Error ? error.message : "Lỗi" };
  }

  componentDidCatch(error: unknown) {
    if (!isChunkError(error)) return;
    if (!shouldRetryChunk(error)) {
      window.dispatchEvent(new Event("bt-reader"));
      return;
    }
    const request = new AbortController();
    this.retry = request;
    void canReloadPage(request.signal).then((available) => {
      if (request.signal.aborted) return;
      if (available) window.location.reload();
      else window.dispatchEvent(new Event("bt-reader"));
    });
  }

  componentWillUnmount() {
    this.retry?.abort();
  }

  render() {
    if (this.state.message) return <Broken />;
    return this.props.children;
  }
}
