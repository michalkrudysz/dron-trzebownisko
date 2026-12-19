import { Suspense, useLayoutEffect, useRef, useState } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Header from "../components/Header";
import { getMountElement } from "../utils/getMountElement";
import { pageAssetsReady } from "../utils/pageAssetsReady";
import type { PageStatus } from "../utils/usePageStatus";
import LoadError from "./LoadError";

function Page({ previous }: { previous: { current: string } }) {
  const { key } = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const [status, setStatus] = useState<"loading" | "ready" | "failed">(
    "loading"
  );
  const main = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const root = getMountElement("root");
    let active = true;
    window.scrollTo(0, 0);
    void pageAssetsReady(root).then(
      () => {
        if (!active) return;
        root.toggleAttribute("inert", false);
        if (previous.current !== key)
          main.current?.focus({ preventScroll: true });
        previous.current = key;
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
  }, [key, previous]);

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
  const { key } = useLocation();
  const previous = useRef(key);

  return (
    <Suspense key={key} fallback={null}>
      <Page previous={previous} />
    </Suspense>
  );
}
