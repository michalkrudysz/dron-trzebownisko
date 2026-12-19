import { NavLink, useNavigate } from "react-router-dom";
import classes from "./Header.module.scss";
import linkStyles from "./NavLink.module.scss";
import logo from "../assets/logo-small.png";
import menu from "../assets/hamburger-menu.png";
import closeMenuIcon from "../assets/close-menu.png";
import { useLanguage } from "../store/language/languageContext";
import NAVIGATION_CONTENT from "../../data/navigationContent";

interface HeaderProps {
  toggleMenu: () => void;
  isOpen: boolean;
  closeMenu: () => void;
}

export default function Header({ toggleMenu, isOpen, closeMenu }: HeaderProps) {
  const { language, toggleLanguage } = useLanguage();
  const content = NAVIGATION_CONTENT[language];
  const navigate = useNavigate();
  const linkClass = linkStyles.link ?? "";

  return (
    <header className={classes.header}>
      <div className={classes["header-logo"]}>
        <img
          src={logo}
          alt="Logo"
          onClick={() => navigate("/")}
          style={{ cursor: "pointer" }}
        />
      </div>
      <nav className={classes.menu}>
        <NavLink to="/" className={linkClass} onClick={closeMenu}>
          {content.home}
        </NavLink>
        <NavLink to="/portfolio" className={linkClass} onClick={closeMenu}>
          {content.portfolio}
        </NavLink>
        <NavLink to="/references" className={linkClass} onClick={closeMenu}>
          {content.references}
        </NavLink>
        <NavLink
          to="/discover"
          className={`${linkClass} ${linkStyles.linkExplore}`}
          onClick={closeMenu}
        >
          {content.exploreTheMunicipality}
        </NavLink>
      </nav>
      <div className={classes.language} onClick={toggleLanguage}>
        {content.languageSwitch}
      </div>
      <div className={classes["hamburger-menu"]} onClick={toggleMenu}>
        <img
          src={isOpen ? closeMenuIcon : menu}
          alt={isOpen ? "Close menu" : "Open menu"}
        />
      </div>
    </header>
  );
}
