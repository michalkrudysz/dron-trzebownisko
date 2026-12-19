import { useLayoutEffect, useRef } from "react";
import { usePageStatus } from "./usePageStatus";

export function useQuizHeading() {
  const loading = usePageStatus() === "loading";
  const heading = useRef<HTMLHeadingElement>(null);

  useLayoutEffect(() => {
    const title = heading.current;
    if (loading || !title) return;
    window.scrollTo(0, 0);
    title.focus({ preventScroll: true });
    if (title.getBoundingClientRect().bottom > window.innerHeight)
      title.scrollIntoView({ block: "nearest" });
  }, [loading]);

  return heading;
}
