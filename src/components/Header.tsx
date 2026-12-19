import { useEffect, useRef, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import NAVIGATION_CONTENT from "../../data/navigationContent";
import { paths } from "../paths";
import { useLanguage } from "../store/language/languageContext";
import logo from "../assets/logo-small.png";
import menu from "../assets/hamburger-menu.png";
import closeMenuIcon from "../assets/close-menu.png";
import classes from "./Header.module.scss";
import linkStyles from "./NavLink.module.scss";

const pages = [
  "home",
  "portfolio",
  "references",
  "discover",
] satisfies (keyof typeof paths)[];

export default function Header() {
  const { language, toggleLanguage } = useLanguage();
  const content = NAVIGATION_CONTENT[language];
  const [isOpen, setIsOpen] = useState(false);
  const header = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    const controller = new AbortController();
    const { signal } = controller;

    function closeOutside(event: Event) {
      if (
        event.target instanceof Node &&
        !header.current?.contains(event.target)
      ) {
        setIsOpen(false);
      }
    }

    document.addEventListener("click", closeOutside, { signal });
    document.addEventListener(
      "keydown",
      (event) => {
        if (event.key === "Escape") {
          setIsOpen(false);
          toggle.current?.focus();
        }
      },
      { signal }
    );
    const observer = new ResizeObserver(() => {
      if (!toggle.current?.offsetWidth) setIsOpen(false);
    });
    if (toggle.current) observer.observe(toggle.current);

    return () => {
      controller.abort();
      observer.disconnect();
    };
  }, [isOpen]);

  return (
    <header className={classes.header} ref={header}>
      <Link
        to={paths.home}
        className={classes.logo}
        onClick={() => setIsOpen(false)}
      >
        <img
          src={logo}
          alt={`Dron Trzebownisko – ${content.home}`}
          width="872"
          height="298"
        />
      </Link>
      <button
        type="button"
        className={classes.language}
        onClick={toggleLanguage}
        lang={content.languageSwitch.toLowerCase()}
        aria-label={language === "PL" ? "EN – English" : "PL – Polski"}
      >
        {content.languageSwitch}
      </button>
      <button
        type="button"
        className={classes.toggle}
        ref={toggle}
        aria-expanded={isOpen}
        aria-controls="navigation"
        aria-label={language === "PL" ? "Menu główne" : "Main menu"}
        onClick={() => setIsOpen((open) => !open)}
      >
        <img src={isOpen ? closeMenuIcon : menu} alt="" />
      </button>
      <nav id="navigation" className={classes.menu}>
        {pages.map((page) => (
          <NavLink
            key={page}
            to={paths[page]}
            className={
              (page === "discover" ? linkStyles.primary : linkStyles.link) ?? ""
            }
            onClick={() => setIsOpen(false)}
          >
            {content[page]}
          </NavLink>
        ))}
      </nav>
    </header>
  );
}
