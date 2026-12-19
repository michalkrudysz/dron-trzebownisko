import { useEffect, useState, type RefObject } from "react";

const clamp = (value: number, min: number, max: number) =>
  Math.min(max, Math.max(min, value));

// Chooses the row that a list frames. The mouse or keyboard focus picks it,
// whichever moved last, and the first row waits in between. Without a pointer
// the page scroll chooses instead: a reading line moves down the window from
// the first row at the top of the page to the last row at its end, so every
// row has its turn however much room surrounds the list.
export function useRowTarget(list: RefObject<HTMLElement | null>) {
  const [target, setTarget] = useState(0);

  useEffect(() => {
    const element = list.current;
    if (!element) return;
    const touch = window.matchMedia("(hover: none)");
    let pointed = -1;
    let focused = -1;
    let latest: "pointer" | "focus" = "pointer";
    let frame = 0;

    function rowOf(node: EventTarget | null) {
      const row = node instanceof Element ? node.closest("li") : null;
      return row ? Array.from(element?.children ?? []).indexOf(row) : -1;
    }

    function scrolledRow() {
      const rows = Array.from(element?.children ?? []);
      const first = rows[0]?.getBoundingClientRect();
      const last = rows.at(-1)?.getBoundingClientRect();
      if (!first?.height || !last) return 0;
      const height = window.innerHeight;
      const range = Math.max(
        document.documentElement.scrollHeight - height,
        0
      );
      const scrolled = clamp(window.scrollY, 0, range);
      const margin = height * 0.15;
      const start = clamp(
        first.top + first.height / 2 + scrolled,
        margin,
        height - margin
      );
      const end = clamp(
        last.top + last.height / 2 + scrolled - range,
        margin,
        height - margin
      );
      const line = start + (end - start) * (range ? scrolled / range : 0);
      const index = rows.findIndex(
        (row) => row.getBoundingClientRect().bottom > line
      );
      return index < 0 ? rows.length - 1 : index;
    }

    function update() {
      frame = 0;
      if (touch.matches) {
        setTarget(scrolledRow());
        return;
      }
      const [chosen, other] =
        latest === "focus" ? [focused, pointed] : [pointed, focused];
      setTarget(Math.max(chosen >= 0 ? chosen : other, 0));
    }

    function schedule() {
      if (!frame) frame = requestAnimationFrame(update);
    }

    function point(event: PointerEvent) {
      if (event.pointerType === "touch") return;
      pointed = rowOf(event.target);
      latest = "pointer";
      update();
    }

    function leave() {
      pointed = -1;
      update();
    }

    function focus({ target: node }: FocusEvent) {
      if (!(node instanceof Element) || !node.matches(":focus-visible")) return;
      focused = rowOf(node);
      latest = "focus";
      update();
    }

    function blur() {
      focused = -1;
      update();
    }

    // The note above the list can open, and fonts can change the row heights.
    const resized = new ResizeObserver(schedule);
    resized.observe(document.body);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    touch.addEventListener("change", schedule);
    element.addEventListener("pointerover", point);
    element.addEventListener("pointerleave", leave);
    element.addEventListener("focusin", focus);
    element.addEventListener("focusout", blur);
    schedule();

    return () => {
      cancelAnimationFrame(frame);
      resized.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      touch.removeEventListener("change", schedule);
      element.removeEventListener("pointerover", point);
      element.removeEventListener("pointerleave", leave);
      element.removeEventListener("focusin", focus);
      element.removeEventListener("focusout", blur);
    };
  }, [list]);

  return target;
}
