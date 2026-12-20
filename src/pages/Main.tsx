import { Suspense, useLayoutEffect, useRef, useState } from "react";
import { matchPath, Outlet, useLocation } from "react-router-dom";
import NAVIGATION_CONTENT from "../../data/navigationContent";
import { navigationPages, paths } from "../paths";
import { useLanguage } from "../store/language/languageContext";
import { setPageMetadata } from "../utils/setPageMetadata";
import Header from "../components/Header";
import { getMountElement } from "../utils/getMountElement";
import { pageAssetsReady } from "../utils/pageAssetsReady";
import type { PageStatus } from "../utils/usePageStatus";
import LoadError from "./LoadError";

function Page({ hasShownPage }: { hasShownPage: { current: boolean } }) {
  const { key, pathname } = useLocation();
  const { language } = useLanguage();
  const section =
    navigationPages.find((name) => matchPath(paths[name], pathname)) ?? "quiz";
  const [menuOpen, setMenuOpen] = useState(false);
  const [status, setStatus] = useState<
    Exclude<PageStatus, "menu"> | "failed"
  >("loading");
  const main = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const content = NAVIGATION_CONTENT[language];
    setPageMetadata(content[section], content.descriptions[section]);
  }, [language, section]);

  useLayoutEffect(() => {
    const root = getMountElement("root");
    let active = true;
    window.scrollTo(0, 0);
    void pageAssetsReady(root).then(
      () => {
        if (!active) return;
        root.toggleAttribute("inert", false);
        // Back can restore the same history key after an interrupted load,
        // but the replacement main element still needs keyboard focus.
        if (hasShownPage.current) main.current?.focus({ preventScroll: true });
        hasShownPage.current = true;
        setStatus("ready");
      },
      () => {
        if (active) setStatus("failed");
      }
    );
    return () => {
      active = false;
      root.toggleAttribute("inert", true);
    };
  }, [key, hasShownPage]);

  if (status === "failed") return <LoadError />;
  const pageStatus: PageStatus = menuOpen ? "menu" : status;
  return (
    <>
      <Header isOpen={menuOpen} setIsOpen={setMenuOpen} />
      <main ref={main} tabIndex={-1}>
        <Outlet context={pageStatus} />
      </main>
    </>
  );
}

export default function Main() {
  const { key, pathname } = useLocation();
  const hasShownPage = useRef(false);

  // The static loader and the footer both need the destination's glow
  // even while Suspense is waiting for its page module.
  useLayoutEffect(() => {
    document.documentElement.toggleAttribute(
      "data-home",
      pathname === paths.home
    );
  }, [pathname]);

  return (
    <Suspense key={key} fallback={null}>
      <Page hasShownPage={hasShownPage} />
    </Suspense>
  );
}
