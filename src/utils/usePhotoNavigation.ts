import { useRef, useState, type KeyboardEvent, type TouchEvent } from "react";

type TouchStart = { x: number; y: number; id: number };

export function usePhotoNavigation(count: number, startIndex = 0) {
  const [index, setIndex] = useState(startIndex);
  const start = useRef<TouchStart | null>(null);

  function move(step: -1 | 1) {
    setIndex((current) => (current + step + count) % count);
  }

  function onKeyDown(event: KeyboardEvent<HTMLElement>) {
    if (count < 2 || event.defaultPrevented) return;
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey)
      return;
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    event.stopPropagation();
    move(event.key === "ArrowLeft" ? -1 : 1);
  }

  function onTouchStart(event: TouchEvent<HTMLElement>) {
    // A dialog in a React portal can bubble touches to the underlying carousel.
    if (
      !(event.target instanceof Node) ||
      !event.currentTarget.contains(event.target)
    )
      return;
    const touch = event.touches[0];
    start.current =
      touch && event.touches.length === 1
        ? { x: touch.clientX, y: touch.clientY, id: touch.identifier }
        : null;
  }

  function onTouchEnd(event: TouchEvent<HTMLElement>) {
    const from = start.current;
    start.current = null;
    const touch = event.changedTouches[0];
    if (
      count < 2 ||
      !from ||
      touch?.identifier !== from.id ||
      event.touches.length
    )
      return;
    const dx = touch.clientX - from.x;
    const dy = touch.clientY - from.y;
    if (Math.abs(dx) < 40 || Math.abs(dx) < Math.abs(dy) * 1.5) return;
    if (event.cancelable) event.preventDefault();
    event.stopPropagation();
    move(dx < 0 ? 1 : -1);
  }

  function onTouchCancel() {
    start.current = null;
  }

  return {
    index,
    setIndex,
    move,
    onKeyDown,
    swipe: { onTouchStart, onTouchEnd, onTouchCancel },
  };
}
