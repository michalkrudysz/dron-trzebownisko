import { useRef, useState } from "react";
import type { Reference } from "../../data/references";
import { useLanguage } from "../store/language/languageContext";
import Dialog from "./Dialog";
import linkStyles from "./NavLink.module.scss";
import classes from "./ReferenceBox.module.scss";

type ScanState = "closed" | "loading" | "ready" | "failed";

export default function ReferenceBox({ reference }: { reference: Reference }) {
  const [scan, setScan] = useState<ScanState>("closed");
  const fullScan = useRef<HTMLAnchorElement>(null);
  const { language } = useLanguage();
  const polish = language === "PL";
  const { companyName, logo, referenceImage, descriptionPL, descriptionEN } =
    reference;

  return (
    <>
      <button
        type="button"
        className={classes.card}
        aria-haspopup="dialog"
        onClick={() => setScan("loading")}
      >
        <span className={classes.avatar}>
          <img src={logo} alt="" />
        </span>
        <span className={classes.content}>
          <strong className={classes.company}>{companyName}</strong>
          <span className={classes.quote}>
            {polish ? descriptionPL : descriptionEN}
          </span>
        </span>
      </button>
      {scan !== "closed" && (
        <Dialog
          mount="modal-reference"
          label={companyName}
          onDismiss={() => setScan("closed")}
        >
          <a
            ref={fullScan}
            className={classes.document}
            href={referenceImage}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={
              polish ? "Pełny skan w nowej karcie" : "Full scan in a new tab"
            }
          >
            <span>{polish ? "Pełny skan" : "Full scan"} ↗</span>
            {scan !== "failed" && (
              <img
                hidden={scan === "loading"}
                src={referenceImage}
                alt={
                  polish
                    ? `Skan referencji · ${companyName}`
                    : `Reference letter · ${companyName}`
                }
                onLoad={() => setScan("ready")}
                onError={() => setScan("failed")}
              />
            )}
          </a>
          {scan === "loading" && (
            <p role="status" className={classes.feedback}>
              {polish ? "Ładowanie skanu…" : "Loading scan…"}
            </p>
          )}
          {scan === "failed" && (
            <div className={classes.feedback}>
              <p role="alert">
                {polish
                  ? "Nie udało się wczytać skanu."
                  : "The scan could not be loaded."}
              </p>
              <button
                type="button"
                className={linkStyles.primary}
                onClick={() => {
                  fullScan.current?.focus();
                  setScan("loading");
                }}
              >
                {polish ? "Spróbuj ponownie" : "Try again"}
              </button>
            </div>
          )}
        </Dialog>
      )}
    </>
  );
}
