import { useLayoutEffect, useRef } from "react";
import { previewSources } from "../utils/previewSources";
import { usePhotoNavigation } from "../utils/usePhotoNavigation";
import PhotoControls from "./PhotoControls";
import SourceLink from "./SourceLink";
import type { Photo } from "../../data/photos";
import { useLanguage } from "../store/language/languageContext";
import Dialog from "./Dialog";
import classes from "./PhotoModal.module.scss";

type PhotoModalProps = {
  photos: readonly Photo[];
  startIndex: number;
  preview: string;
  onDismiss: (index: number) => void;
};

export default function PhotoModal({
  photos,
  startIndex,
  preview,
  onDismiss,
}: PhotoModalProps) {
  const { language } = useLanguage();
  const { index, move, onKeyDown, swipe } = usePhotoNavigation(
    photos.length,
    startIndex
  );
  const figure = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    figure.current?.scrollTo(0, 0);
  }, [index]);

  const photo = photos[index];
  if (!photo) return null;
  const fallback =
    index === startIndex && preview
      ? preview
      : previewSources(photo.src)?.split(" ")[0];
  const title = photo.alt[language];
  const polish = language === "PL";

  return (
    <Dialog
      mount="photo"
      label={title}
      onDismiss={() => onDismiss(index)}
      onKeyDown={(event) => {
        onKeyDown(event);
        if (event.defaultPrevented && event.target instanceof HTMLAnchorElement)
          figure.current?.focus({ preventScroll: true });
      }}
    >
      <div className={classes.viewer}>
        <figure
          ref={figure}
          className={classes.photo}
          tabIndex={0}
          aria-label={title}
          {...swipe}
        >
          <img
            key={photo.src}
            width="1920"
            height="1080"
            style={{
              backgroundImage: fallback ? `url("${fallback}")` : undefined,
            }}
            src={photo.src}
            alt={title}
            onError={({ currentTarget }) => {
              if (
                fallback &&
                currentTarget.getAttribute("src") === photo.src &&
                currentTarget.src !== fallback
              )
                currentTarget.src = fallback;
            }}
          />
          <figcaption className={classes.caption}>
            <h2>{title}</h2>
            <p className={classes.date}>
              {polish
                ? "Rok z archiwalnego podpisu"
                : "Year in the original caption"}{" "}
              ·&nbsp;{photo.year}
            </p>
            <h3>{polish ? "Ciekawostka" : "Fun fact"}</h3>
            <p>{photo.info[language]}</p>
            {photo.sources.map((source) => (
              <SourceLink key={source.url} source={source} />
            ))}
          </figcaption>
        </figure>
        <PhotoControls
          placement="dialog"
          count={photos.length}
          index={index}
          onMove={move}
        />
      </div>
    </Dialog>
  );
}
