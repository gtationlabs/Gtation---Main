import { Header } from "@/components/layout/Header";
import { HeaderTopBar } from "@/components/layout/HeaderTopBar";
import { Footer } from "@/components/layout/Footer";
import { BackToTop } from "@/components/layout/BackToTop";
import { SmoothScroll } from "@/components/motion/SmoothScroll";
import { Preloader } from "@/components/motion/Preloader";
import { CustomCursor } from "@/components/motion/CustomCursor";
import { MotionRefresh } from "@/components/motion/MotionRefresh";
import { site } from "@/content/site";
import { getNav } from "@/lib/nav";

/** Header, smooth-scroll main + footer and global UI. Shared by the (site) layout and the root 404. */
export function SiteShell({ children }: { children: React.ReactNode }) {
  return (
    <>
      {site.features.preloader && <Preloader />}
      <a
        href="#main"
        className="sr-only z-[100] rounded-pill bg-theme px-5 py-3 font-semibold text-on-theme focus:not-sr-only focus:fixed focus:top-4 focus:left-4"
      >
        Skip to content
      </a>
      {/* Fixed UI stays outside the smooth-scroll wrapper (transforms break position: fixed). */}
      <Header nav={getNav()} topBar={<HeaderTopBar />} />
      <SmoothScroll>
        <main id="main" tabIndex={-1} className="outline-none">
          {children}
        </main>
        <Footer />
      </SmoothScroll>
      <BackToTop />
      {site.features.customCursor && <CustomCursor />}
      <MotionRefresh />
    </>
  );
}
