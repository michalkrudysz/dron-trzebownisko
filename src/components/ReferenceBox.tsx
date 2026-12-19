import { useRef, useState } from "react";
import type { Reference } from "../../data/references";
import { useLanguage } from "../store/language/languageContext";
import { typeset } from "../utils/typography";
import Dialog from "./Dialog";
import MediaError from "./MediaError";
import dialogStyles from "./Dialog.module.scss";
import classes from "./ReferenceBox.module.scss";

type ScanState = "closed" | "loading" | "ready" | "failed";

export default function ReferenceBox({ reference }: { reference: Reference }) {
  const [scan, setScan] = useState<ScanState>("closed");
  const focusAfterRetry = useRef(false);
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
        onClick={(event) => {
          event.currentTarget.focus({ preventScroll: true });
          setScan("loading");
        }}
      >
        <span className={classes.avatar}>
          <img src={logo} alt="" />
        </span>
        <span className={classes.content}>
          <strong className={classes.company}>{typeset(companyName)}</strong>
          <span className={classes.quote}>
            {typeset(polish ? descriptionPL : descriptionEN)}
          </span>
        </span>
      </button>
      {scan !== "closed" && (
        <Dialog
          mount="modal-reference"
          label={companyName}
          onDismiss={() => {
            focusAfterRetry.current = false;
            setScan("closed");
          }}
        >
          <a
            hidden={scan !== "ready"}
            ref={(link) => {
              if (link && scan === "ready" && focusAfterRetry.current) {
                focusAfterRetry.current = false;
                link.focus();
              }
            }}
            className={classes.document}
            href={referenceImage}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={
              polish
                ? "Otwórz dokument w nowej karcie"
                : "Open document in a new tab"
            }
          >
            {scan !== "failed" && (
              <img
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
            <p role="status" className={dialogStyles.feedback}>
              {polish ? "Ładowanie skanu…" : "Loading scan…"}
            </p>
          )}
          {scan === "failed" && (
            <MediaError
              message={
                polish
                  ? "Nie udało się wczytać skanu."
                  : "The scan could not be loaded."
              }
              onRetry={() => {
                focusAfterRetry.current = true;
                setScan("loading");
              }}
            />
          )}
        </Dialog>
      )}
    </>
  );
}
