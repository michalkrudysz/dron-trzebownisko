import { useLayoutEffect, useRef } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Header from "../components/Header";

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

  return (
    <>
      <Header />
      <main ref={main} tabIndex={-1}>
        <Outlet key={key} />
      </main>
    </>
  );
}
