import { useLayoutEffect, useRef, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { getMountElement, type DialogMount } from "../utils/getMountElement";
import { useLanguage } from "../store/language/languageContext";
import closeIcon from "../assets/close-reference.png";
import classes from "./Dialog.module.scss";

type DialogProps = {
  mount: DialogMount;
  label: string;
  onDismiss: () => void;
  children: ReactNode;
};

export default function Dialog({
  mount,
  label,
  onDismiss,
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
      onCancel={(event) => {
        event.preventDefault();
        onDismiss();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) onDismiss();
      }}
    >
      <button
        type="button"
        className={classes.close}
        onClick={onDismiss}
        aria-label={language === "PL" ? "Zamknij" : "Close"}
      >
        <img src={closeIcon} alt="close" />
      </button>
      {children}
    </dialog>,
    getMountElement(mount)
  );
}
