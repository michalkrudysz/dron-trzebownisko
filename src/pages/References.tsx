import { useState, useRef } from "react";
import classes from "./References.module.scss";
import { useLanguage } from "../store/language/languageContext";
import ReferenceBox from "../components/ReferenceBox";
import REFERENCES from "../../data/references";
import REFERENCES_CONTENT from "../../data/referencesContent";
import type { ModalHandle } from "../components/useModal";
import { handleModalReference } from "../utils/handleModalReference";
import ModalReference from "../components/ModalReference";

export default function References() {
  const [referenceImage, setReferenceImage] = useState<string | null>(null);
  const modalReferenceRef = useRef<ModalHandle>(null);
  const { language } = useLanguage();

  const handleReferenceClick = (imageSrc: string) => {
    handleModalReference(setReferenceImage, modalReferenceRef, imageSrc);
  };

  const { left, leftInfo, rightDescription } = REFERENCES_CONTENT[language];

  return (
    <>
      <div className={classes.headline}>
        <div className={classes.container}>
          <div className={classes.left}>
            <h1>{left}</h1>
            <p>{leftInfo}</p>
          </div>
          <div className={classes.right}>
            <h2>{rightDescription}</h2>
          </div>
        </div>
      </div>
      <ul className={classes.references}>
        <ModalReference image={referenceImage} ref={modalReferenceRef} />
        {REFERENCES.map((reference) => (
          <li
            key={reference.id}
            onClick={() => handleReferenceClick(reference.referenceImage)}
          >
            <ReferenceBox {...reference} />
          </li>
        ))}
      </ul>
    </>
  );
}
