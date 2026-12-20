import { useRef, useState } from "react";
import INTERFACE_CONTENT from "../../data/interfaceContent";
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
  const ui = INTERFACE_CONTENT[language];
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
              {ui.viewDocument}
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
              message={ui.scanFailed}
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
                aria-label={ui.openDocument}
              >
                <img
                  src={scanImage(referenceImage)}
                  alt={ui.scan(companyName)}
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
                  {ui.scanLoading}
                </p>
              )}
            </div>
          )}
        </Dialog>
      )}
    </>
  );
}
