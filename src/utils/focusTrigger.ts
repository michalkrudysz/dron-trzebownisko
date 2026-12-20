import type { MouseEvent } from "react";

// Safari does not focus a clicked button. Focus it before a dialog opens, so
// closing the dialog hands focus back to the button that opened it.
export function focusTrigger(event: MouseEvent<HTMLElement>) {
  event.currentTarget.focus({ preventScroll: true });
}
