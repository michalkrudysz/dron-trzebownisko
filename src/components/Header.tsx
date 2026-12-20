import { useLayoutEffect, useRef } from "react";
import INTERFACE_CONTENT from "../../data/interfaceContent";
import { Link, NavLink } from "react-router-dom";
import NAVIGATION_CONTENT from "../../data/navigationContent";
import { navigationPages, paths } from "../paths";
import { useLanguage } from "../store/language/languageContext";
import { typeset } from "../utils/typography";
import logo from "../assets/logo-small.png";
import menu from "../assets/hamburger-menu.png";
import closeMenuIcon from "../assets/close-menu.png";
import classes from "./Header.module.scss";
import linkStyles from "./NavLink.module.scss";

type HeaderProps = {
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
};

export default function Header({ isOpen, setIsOpen }: HeaderProps) {
  const { language, toggleLanguage } = useLanguage();
  const content = NAVIGATION_CONTENT[language];
  const toggle = useRef<HTMLButtonElement>(null);
  const navigation = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    if (!isOpen) return;
    navigation.current?.scrollTo(0, 0);

    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsOpen(false);
        toggle.current?.focus();
      }
    }

    document.addEventListener("keydown", closeOnEscape);
    const observer = new ResizeObserver(() => {
      if (!toggle.current?.offsetWidth) setIsOpen(false);
    });
    if (toggle.current) observer.observe(toggle.current);

    return () => {
      document.removeEventListener("keydown", closeOnEscape);
      observer.disconnect();
    };
  }, [isOpen, setIsOpen]);

  return (
    <header
      className={classes.header}
      onBlur={(event) => {
        // Only transfer focus when a layout change hides the active control.
        if (event.relatedTarget || event.target.offsetWidth) return;
        const nav = navigation.current;
        if (nav?.contains(event.target)) {
          toggle.current?.focus({ preventScroll: true });
        } else if (event.target === toggle.current) {
          const current = nav?.querySelector<HTMLAnchorElement>(
            'a[aria-current="page"]'
          );
          (current ?? nav?.querySelector("a"))?.focus({ preventScroll: true });
        }
      }}
    >
      <Link to={paths.home} className={classes.logo}>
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
        aria-label={INTERFACE_CONTENT[language].switchLanguage}
      >
        {content.languageSwitch}
      </button>
      <button
        type="button"
        className={classes.toggle}
        ref={toggle}
        aria-expanded={isOpen}
        aria-controls="navigation"
        aria-label={INTERFACE_CONTENT[language].mainMenu}
        onClick={() => setIsOpen(!isOpen)}
      >
        <img src={isOpen ? closeMenuIcon : menu} alt="" />
      </button>
      <nav ref={navigation} id="navigation" className={classes.menu}>
        {navigationPages.map((page) => (
          <NavLink
            key={page}
            to={paths[page]}
            className={
              (page === "discover" ? linkStyles.primary : linkStyles.link) ?? ""
            }
          >
            {typeset(content[page])}
          </NavLink>
        ))}
      </nav>
    </header>
  );
}
