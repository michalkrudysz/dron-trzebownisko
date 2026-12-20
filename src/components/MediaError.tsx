import { useLayoutEffect, useRef } from "react";
import INTERFACE_CONTENT from "../../data/interfaceContent";
import { useLanguage } from "../store/language/languageContext";
import classes from "./Dialog.module.scss";
import linkStyles from "./NavLink.module.scss";

type MediaErrorProps = {
  message: string;
  onRetry: () => void;
};

export default function MediaError({ message, onRetry }: MediaErrorProps) {
  const { language } = useLanguage();
  const retry = useRef<HTMLButtonElement>(null);
  useLayoutEffect(() => {
    retry.current?.focus();
  }, []);
  return (
    <div className={classes.feedback}>
      <p role="alert">{message}</p>
      <button
        ref={retry}
        type="button"
        className={linkStyles.primary}
        onClick={onRetry}
      >
        {INTERFACE_CONTENT[language].retry}
      </button>
    </div>
  );
}
