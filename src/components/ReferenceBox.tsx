import { useRef, useState } from "react";
import type { Reference } from "../../data/references";
import { useLanguage } from "../store/language/languageContext";
import { focusTrigger } from "../utils/focusTrigger";
import { scanImage } from "../utils/scanSources";
import { typeset } from "../utils/typography";
import Dialog from "./Dialog";
import MediaError from "./MediaError";
import classes from "./ReferenceBox.module.scss";

type ScanState = "closed" | "loading" | "ready" | "failed";

type ReferenceBoxProps = {
  reference: Reference;
  placement?: "card" | "list";
  locked?: boolean;
};

export default function ReferenceBox({
  reference,
  placement = "card",
  locked = false,
}: ReferenceBoxProps) {
  const [scan, setScan] = useState<ScanState>("closed");
  const focusAfterRetry = useRef(false);
  const { language } = useLanguage();
  const polish = language === "PL";
  const { companyName, logo, referenceImage, description } = reference;

  return (
    <>
      <button
        type="button"
        className={placement === "list" ? classes.row : classes.card}
        data-locked={locked || undefined}
        aria-haspopup="dialog"
        onClick={(event) => {
          focusTrigger(event);
          setScan("loading");
        }}
      >
        <span className={classes.avatar}>
          <img src={logo} alt="" />
        </span>
        <span className={classes.content}>
          <strong className={classes.company}>{typeset(companyName)}</strong>
          <span className={classes.quote}>
            {typeset(description[language])}
          </span>
          {placement === "list" && (
            <span className={classes.action}>
              {polish ? "Pokaż dokument" : "View the document"}
            </span>
          )}
        </span>
      </button>
      {scan !== "closed" && (
        <Dialog
          dim
          label={companyName}
          onDismiss={() => {
            focusAfterRetry.current = false;
            setScan("closed");
          }}
        >
          {scan === "failed" ? (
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
          ) : (
            <div className={classes.sheet}>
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
                <img
                  src={scanImage(referenceImage)}
                  alt={
                    polish
                      ? `Skan referencji · ${companyName}`
                      : `Reference letter · ${companyName}`
                  }
                  onLoad={() => setScan("ready")}
                  onError={({ currentTarget }) => {
                    // Fall back to the original scan before giving up.
                    if (currentTarget.getAttribute("src") !== referenceImage)
                      currentTarget.src = referenceImage;
                    else setScan("failed");
                  }}
                />
              </a>
              {scan === "loading" && (
                <p role="status" className={classes.loading}>
                  {polish ? "Ładowanie skanu…" : "Loading scan…"}
                </p>
              )}
            </div>
          )}
        </Dialog>
      )}
    </>
  );
}
