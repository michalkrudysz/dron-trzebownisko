import { useState } from "react";
import type { Reference } from "../../data/references";
import { useLanguage } from "../store/language/languageContext";
import Dialog from "./Dialog";
import classes from "./ReferenceBox.module.scss";

export default function ReferenceBox({ reference }: { reference: Reference }) {
  const [isOpen, setIsOpen] = useState(false);
  const { language } = useLanguage();
  const { companyName, logo, referenceImage, descriptionPL, descriptionEN } =
    reference;

  return (
    <>
      <button
        type="button"
        className={classes.card}
        aria-haspopup="dialog"
        onClick={() => setIsOpen(true)}
      >
        <span className={classes.avatar}>
          <img src={logo} alt="" />
        </span>
        <span className={classes.content}>
          <strong className={classes.company}>{companyName}</strong>
          <span className={classes.quote}>
            {language === "PL" ? descriptionPL : descriptionEN}
          </span>
        </span>
      </button>
      {isOpen && (
        <Dialog
          mount="modal-reference"
          label={companyName}
          onDismiss={() => setIsOpen(false)}
        >
          <a
            className={classes.document}
            href={referenceImage}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={
              language === "PL"
                ? "Pełny skan w nowej karcie"
                : "Full scan in a new tab"
            }
          >
            <span>{language === "PL" ? "Pełny skan" : "Full scan"} ↗</span>
            <img
              src={referenceImage}
              alt={
                language === "PL"
                  ? `Skan referencji · ${companyName}`
                  : `Reference letter · ${companyName}`
              }
            />
          </a>
        </Dialog>
      )}
    </>
  );
}
