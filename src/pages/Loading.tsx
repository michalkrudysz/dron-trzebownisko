import { createPortal } from "react-dom";
import { getMountElement } from "../utils/getMountElement";
import { useLanguage } from "../store/language/languageContext";
import droneBody from "../assets/loading/drone-body.png";
import propeller from "../assets/loading/propeller.png";
import classes from "./Loading.module.scss";

const currentYear = new Date().getFullYear();

export default function Loading() {
  const { language } = useLanguage();
  return createPortal(
    <div className={classes.loading}>
      <div role="status" className={classes.status}>
        <div className={classes.drone} aria-hidden="true">
          <img src={droneBody} alt="" />
          {[1, 2, 3, 4].map((rotor) => (
            <img key={rotor} src={propeller} alt="" className={classes.rotor} />
          ))}
        </div>
        {language === "PL" ? "Ładowanie…" : "Loading…"}
      </div>
      <footer>© 2017 – {currentYear} DronTrzebownisko.pl</footer>
    </div>,
    getMountElement("loading")
  );
}
