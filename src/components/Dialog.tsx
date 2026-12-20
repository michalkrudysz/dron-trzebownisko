import {
  useLayoutEffect,
  useRef,
  type KeyboardEventHandler,
  type ReactNode,
} from "react";
import INTERFACE_CONTENT from "../../data/interfaceContent";
import { createPortal } from "react-dom";
import { leaveFullscreen } from "../utils/useFullscreen";
import { useLanguage } from "../store/language/languageContext";
import closeIcon from "../assets/close-reference.png";
import classes from "./Dialog.module.scss";

type DialogProps = {
  label: string;
  // Fades the page in behind the dialog instead of dimming it at once.
  dim?: boolean;
  onDismiss: () => void;
  onKeyDown?: KeyboardEventHandler<HTMLDialogElement>;
  className?: string | undefined;
  children: ReactNode;
};

export default function Dialog({
  label,
  dim = false,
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
      className={[classes.dialog, dim && classes.dim].filter(Boolean).join(" ")}
      aria-label={label}
      // React passes events from a portal up to the components that opened
      // it. The dialog keeps its keys and touches to itself.
      onKeyDown={(event) => {
        onKeyDown?.(event);
        event.stopPropagation();
      }}
      onTouchStart={stop}
      onTouchEnd={stop}
      onTouchCancel={stop}
      onCancel={(event) => {
        event.preventDefault();
        // Escape leaves full screen first and closes the dialog the next time.
        if (!(event.cancelable && leaveFullscreen())) onDismiss();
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
          aria-label={INTERFACE_CONTENT[language].close}
        >
          <img src={closeIcon} alt="" />
        </button>
        {children}
      </div>
    </dialog>,
    document.body
  );
}

function stop(event: { stopPropagation: () => void }) {
  event.stopPropagation();
}
