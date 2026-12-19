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
          <img src={logo} alt={companyName} aria-hidden="true" />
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
                ? "Otwórz pełny skan w nowej karcie"
                : "Open full scan in a new tab"
            }
          >
            <span>
              {language === "PL" ? "Otwórz pełny skan" : "Open full scan"} ↗
            </span>
            <img src={referenceImage} alt="reference" />
          </a>
        </Dialog>
      )}
    </>
  );
}
