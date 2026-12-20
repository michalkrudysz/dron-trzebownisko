import { useEffect, type RefObject } from "react";

// While `watching`, marks the frame with data-idle after three seconds
// without a move, a touch or a key. A mouse resting on the controls keeps them
// in view.
export function useIdle(
  frame: RefObject<HTMLElement>,
  controls: RefObject<HTMLElement>,
  watching: boolean
) {
  useEffect(() => {
    const screen = frame.current;
    const bar = controls.current;
    if (!watching || !screen || !bar) return;
    let timer = 0;
    let idle = false;
    let resting = false;
    let revealed = 0;
    const mark = (quiet: boolean) => {
      idle = quiet;
      screen.toggleAttribute("data-idle", quiet);
    };
    const wait = () => {
      mark(false);
      clearTimeout(timer);
      timer = window.setTimeout(() => mark(!resting), 3000);
    };
    const wake = (event: Event) => {
      if (event instanceof PointerEvent) {
        const mouse = event.pointerType === "mouse";
        resting =
          mouse && event.target instanceof Node && bar.contains(event.target);
        if (idle && !mouse && event.type === "pointerdown")
          revealed = event.timeStamp;
      }
      wait();
    };
    // A finger on the resting screen only brings the controls back. Its tap
    // does not reach the film or a control that was out of sight.
    const reveal = (event: Event) => {
      if (event.timeStamp - revealed > 700) return;
      revealed = 0;
      event.stopPropagation();
      event.preventDefault();
    };
    const signs = ["pointermove", "pointerdown", "keydown"];
    for (const sign of signs) screen.addEventListener(sign, wake);
    screen.addEventListener("click", reveal, true);
    wait();
    return () => {
      clearTimeout(timer);
      mark(false);
      for (const sign of signs) screen.removeEventListener(sign, wake);
      screen.removeEventListener("click", reveal, true);
    };
  }, [frame, controls, watching]);
}
