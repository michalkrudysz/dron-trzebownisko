import { useLayoutEffect, useRef } from "react";

export function useQuizHeading() {
  const heading = useRef<HTMLHeadingElement>(null);

  useLayoutEffect(() => {
    window.scrollTo(0, 0);
    heading.current?.focus({ preventScroll: true });
  }, []);

  return heading;
}
