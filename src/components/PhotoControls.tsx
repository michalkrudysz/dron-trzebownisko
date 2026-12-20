import type { MouseEvent } from "react";
import INTERFACE_CONTENT from "../../data/interfaceContent";
import leftArrow from "../assets/left-arrow.png";
import rightArrow from "../assets/right-arrow.png";
import { useLanguage } from "../store/language/languageContext";
import classes from "./PhotoControls.module.scss";

type PhotoControlsProps = {
  index: number;
  count: number;
  onMove: (step: -1 | 1) => void;
  placement: "carousel" | "dialog";
};

export default function PhotoControls({
  index,
  count,
  onMove,
  placement,
}: PhotoControlsProps) {
  const { language } = useLanguage();
  if (count < 2) return null;

  function move(step: -1 | 1) {
    return (event: MouseEvent<HTMLButtonElement>) => {
      event.currentTarget.focus({ preventScroll: true });
      onMove(step);
    };
  }

  return (
    <div
      className={classes.controls}
      data-placement={placement}
      onFocus={(event) => {
        if (placement === "carousel" && event.target.matches(":focus-visible"))
          event.target.scrollIntoView({ block: "nearest", inline: "nearest" });
      }}
    >
      <button
        type="button"
        aria-label={INTERFACE_CONTENT[language].previousPhoto}
        onClick={move(-1)}
      >
        <img src={leftArrow} alt="" draggable={false} />
      </button>
      <span aria-live="polite" aria-atomic="true">
        {index + 1} / {count}
      </span>
      <button
        type="button"
        aria-label={INTERFACE_CONTENT[language].nextPhoto}
        onClick={move(1)}
      >
        <img src={rightArrow} alt="" draggable={false} />
      </button>
    </div>
  );
}
