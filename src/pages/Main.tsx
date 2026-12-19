import { useLayoutEffect, useRef, useState, type Ref } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Header from "../components/Header";

function Page({ mainRef }: { mainRef: Ref<HTMLElement> }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <Header isOpen={menuOpen} setIsOpen={setMenuOpen} />
      <main ref={mainRef} tabIndex={-1}>
        <Outlet context={menuOpen} />
      </main>
    </>
  );
}

export default function Main() {
  const { key } = useLocation();
  const previous = useRef(key);
  const main = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    if (previous.current === key) return;
    previous.current = key;
    window.scrollTo(0, 0);
    main.current?.focus({ preventScroll: true });
  }, [key]);

  return <Page key={key} mainRef={main} />;
}
