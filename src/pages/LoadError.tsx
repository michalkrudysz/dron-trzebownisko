import { useLayoutEffect } from "react";
import INTERFACE_CONTENT from "../../data/interfaceContent";
import NAVIGATION_CONTENT from "../../data/navigationContent";
import { useLanguage } from "../store/language/languageContext";
import { getMountElement } from "../utils/getMountElement";
import { setPageMetadata } from "../utils/setPageMetadata";
import { paths } from "../paths";
import styles from "../components/NavLink.module.scss";

export default function LoadError() {
  const { language } = useLanguage();
  const ui = INTERFACE_CONTENT[language];
  const message = ui.pageFailed;
  useLayoutEffect(() => {
    setPageMetadata(message);
    const root = getMountElement("root");
    root.toggleAttribute("inert", false);
    root.querySelector("h1")?.focus();
    return () => {
      root.toggleAttribute("inert", true);
    };
  }, [message]);
  return (
    <main className="load-error">
      <h1 tabIndex={-1}>{message}</h1>
      <button
        type="button"
        className={styles.primary}
        onClick={() => window.location.reload()}
      >
        {ui.retry}
      </button>
      <a href={paths.home} className={styles.link}>
        {NAVIGATION_CONTENT[language].home}
      </a>
    </main>
  );
}
