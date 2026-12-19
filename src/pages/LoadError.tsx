import { useLayoutEffect } from "react";
import { useLanguage } from "../store/language/languageContext";
import { getMountElement } from "../utils/getMountElement";
import { paths } from "../paths";
import styles from "../components/NavLink.module.scss";

export default function LoadError() {
  const { language } = useLanguage();
  const polish = language === "PL";
  useLayoutEffect(() => {
    const root = getMountElement("root");
    root.toggleAttribute("inert", false);
    root.querySelector("h1")?.focus();
    return () => {
      root.toggleAttribute("inert", true);
    };
  }, []);
  return (
    <main className="load-error">
      <h1 tabIndex={-1}>
        {polish
          ? "Nie udało się wczytać strony"
          : "The page could not be loaded"}
      </h1>
      <button
        type="button"
        className={styles.primary}
        onClick={() => window.location.reload()}
      >
        {polish ? "Spróbuj ponownie" : "Try again"}
      </button>
      <a href={paths.home} className={styles.link}>
        {polish ? "Strona główna" : "Home"}
      </a>
    </main>
  );
}
