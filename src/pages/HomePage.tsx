import { useEffect, useRef, useState, useCallback } from "react";
import { useLanguage } from "../store/language/languageContext";
import HOME_PAGE_CONTENT from "../../data/homePageContent";
import REFERENCES from "../../data/references";
import classes from "./HomePage.module.scss";
import { Link } from "react-router-dom";
import ReferenceBox from "../components/ReferenceBox";
import type { ModalHandle } from "../components/useModal";
import ModalReference from "../components/ModalReference";
import linkStyles from "../components/NavLink.module.scss";
import { getRandomIndexes } from "../utils/getRandomIndexes";
import { handleModalReference } from "../utils/handleModalReference";

const positions = [classes.first, classes.second, classes.third];
const currentYear = new Date().getFullYear();

export default function HomePage() {
  const { language } = useLanguage();
  const [indexes, setIndexes] = useState(() =>
    getRandomIndexes(REFERENCES.length, positions.length)
  );
  const [referenceImage, setReferenceImage] = useState<string | null>(null);
  const modalReferenceRef = useRef<ModalHandle>(null);

  const refreshIndexes = useCallback(() => {
    setIndexes(getRandomIndexes(REFERENCES.length, positions.length));
  }, []);

  useEffect(() => {
    const intervalId = setInterval(refreshIndexes, 2500);
    return () => clearInterval(intervalId);
  }, [refreshIndexes]);

  const content = HOME_PAGE_CONTENT[language];

  const handleReferenceClick = (imageSrc: string) => {
    handleModalReference(setReferenceImage, modalReferenceRef, imageSrc);
  };

  return (
    <>
      <div className={classes["home-page"]}>
        <section className={classes.section}>
          <div className={classes["left-container"]}>
            <h1 className={classes.h1}>
              <span className={classes["highlighted-text"]}>
                {content.greeting.split(" ")[0]}
              </span>
              {content.greeting.split(" ").slice(1).join(" ")}
            </h1>
            <h2 className={classes.h2}>{content.description}</h2>
            <div className={classes["button-container"]}>
              <Link to="/portfolio" className={linkStyles.link}>
                {content.buttons.portfolio}
              </Link>
              <Link
                to="/discover"
                className={`${linkStyles.link} ${linkStyles.linkExplore}`}
              >
                {content.buttons.discover}
              </Link>
            </div>
          </div>
          <div className={classes["right-container"]}>
            <ModalReference image={referenceImage} ref={modalReferenceRef} />
            {indexes.map((index, position) => {
              const reference = REFERENCES[index];
              if (!reference) return null;

              return (
                <div
                  key={reference.id}
                  onClick={() => handleReferenceClick(reference.referenceImage)}
                  className={positions[position]}
                >
                  <ReferenceBox {...reference} />
                </div>
              );
            })}
          </div>
        </section>
      </div>
      <div className={classes["shadow"]}></div>
      <footer
        className={classes.footer}
      >{`© 2017 - ${currentYear} Michał Krudysz`}</footer>
    </>
  );
}
