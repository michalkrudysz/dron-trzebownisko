import {
  useLayoutEffect,
  useRef,
  type KeyboardEventHandler,
  type ReactNode,
} from "react";
import { createPortal } from "react-dom";
import { getMountElement, type DialogMount } from "../utils/getMountElement";
import { useLanguage } from "../store/language/languageContext";
import closeIcon from "../assets/close-reference.png";
import classes from "./Dialog.module.scss";

type DialogProps = {
  mount: DialogMount;
  label: string;
  onDismiss: () => void;
  onKeyDown?: KeyboardEventHandler<HTMLDialogElement>;
  className?: string | undefined;
  children: ReactNode;
};

export default function Dialog({
  mount,
  label,
  onDismiss,
  onKeyDown,
  className,
  children,
}: DialogProps) {
  const ref = useRef<HTMLDialogElement>(null);
  const { language } = useLanguage();

  useLayoutEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    dialog.showModal();
    return () => {
      dialog.close();
    };
  }, []);

  return createPortal(
    <dialog
      ref={ref}
      className={classes.dialog}
      aria-label={label}
      onKeyDown={onKeyDown}
      onCancel={(event) => {
        // Escape leaves full screen first and closes the dialog the next time.
        const leaving = event.cancelable && Boolean(document.fullscreenElement);
        event.preventDefault();
        if (leaving) void document.exitFullscreen().catch(() => undefined);
        else onDismiss();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) onDismiss();
      }}
    >
      <div className={[classes.stage, className].filter(Boolean).join(" ")}>
        <button
          type="button"
          className={classes.close}
          onClick={onDismiss}
          aria-label={language === "PL" ? "Zamknij" : "Close"}
        >
          <img src={closeIcon} alt="" />
        </button>
        {children}
      </div>
    </dialog>,
    getMountElement(mount)
  );
}
