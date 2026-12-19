import { useLayoutEffect, useRef, useState } from "react";
import { thumbnail } from "../utils/previewSources";
import { usePhotoNavigation } from "../utils/usePhotoNavigation";
import PhotoControls from "./PhotoControls";
import SourceLink from "./SourceLink";
import type { Photo } from "../../data/photos";
import { useLanguage } from "../store/language/languageContext";
import { typeset } from "../utils/typography";
import Dialog from "./Dialog";
import classes from "./PhotoModal.module.scss";

type PhotoModalProps = {
  photos: readonly Photo[];
  startIndex: number;
  preview: string;
  onDismiss: (index: number) => void;
};

type ViewerImageProps = {
  src: string;
  alt: string;
  preview: string | undefined;
  initial: boolean;
};

function ViewerImage({ src, alt, preview, initial }: ViewerImageProps) {
  const ref = useRef<HTMLImageElement>(null);
  const [failed, setFailed] = useState(false);
  const { language } = useLanguage();

  useLayoutEffect(() => {
    const image = ref.current;
    if (!image) return;

    // Show the cached thumbnail immediately. A burst of swipes only needs
    // the original of the slide the visitor stops on.
    let timer: number | undefined;
    let originalRequested = false;
    const showOriginal = () => {
      originalRequested = true;
      image.src = src;
    };
    image.onerror = () => {
      if (!originalRequested) {
        clearTimeout(timer);
        showOriginal();
      } else if (
        preview &&
        image.getAttribute("src") === src &&
        image.src !== preview
      ) {
        image.src = preview;
      } else {
        setFailed(true);
      }
    };
    if (preview && !initial) {
      image.src = preview;
      timer = window.setTimeout(showOriginal, 180);
    } else {
      showOriginal();
    }

    return () => {
      clearTimeout(timer);
      image.onerror = null;
      image.removeAttribute("src");
    };
  }, [src, preview, initial, failed]);

  if (failed) {
    return (
      <button
        type="button"
        className={classes.retry}
        onClick={(event) => {
          event.currentTarget.closest("figure")?.focus({ preventScroll: true });
          setFailed(false);
        }}
      >
        {language === "PL" ? "Wczytaj zdjęcie ponownie" : "Reload photo"}
      </button>
    );
  }

  return (
    <img
      ref={ref}
      width="1920"
      height="1080"
      alt={alt}
      style={{ backgroundImage: preview ? `url("${preview}")` : undefined }}
    />
  );
}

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
    // Replacing a slide also removes a focused caption link. Keep keyboard
    // navigation inside the dialog without stealing focus from its controls.
    if (document.activeElement === document.body)
      figure.current?.focus({ preventScroll: true });
  }, [index]);

  const photo = photos[index];
  if (!photo) return null;
  const fallback =
    index === startIndex && preview ? preview : thumbnail(photo.src);
  const title = photo.alt[language];
  const polish = language === "PL";

  return (
    <Dialog
      mount="photo"
      label={title}
      onDismiss={() => onDismiss(index)}
      onKeyDown={onKeyDown}
    >
      <div className={classes.viewer}>
        {/* Each scroll container owns the momentum of its own touch gesture. */}
        <figure
          key={photo.src}
          ref={figure}
          className={classes.photo}
          tabIndex={0}
          aria-label={title}
          {...swipe}
        >
          <ViewerImage
            src={photo.src}
            alt={title}
            preview={fallback}
            initial={index === startIndex}
          />
          <figcaption className={classes.caption}>
            <h2>{typeset(title)}</h2>
            <p className={classes.date}>
              {typeset(
                polish
                  ? "Rok z archiwalnego podpisu"
                  : "Year in the original caption"
              )}{" "}
              ·&nbsp;{photo.year}
            </p>
            <h3>{polish ? "Ciekawostka" : "Fun fact"}</h3>
            <p>{typeset(photo.info[language])}</p>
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
