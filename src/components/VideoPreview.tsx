import { useRef, useState } from "react";
import INTERFACE_CONTENT from "../../data/interfaceContent";
import type { Video } from "../../data/portfolioContent";
import { useLanguage } from "../store/language/languageContext";
import { focusTrigger } from "../utils/focusTrigger";
import { previewImage } from "../utils/previewSources";
import VideoModal from "./VideoModal";
import classes from "./VideoPreview.module.scss";

export default function VideoPreview({ video }: { video: Video }) {
  const [poster, setPoster] = useState<string | null>(null);
  const preview = useRef<HTMLImageElement>(null);
  const { language } = useLanguage();
  const title = video.title[language];

  return (
    <>
      <button
        type="button"
        className={classes.preview}
        aria-haspopup="dialog"
        aria-label={INTERFACE_CONTENT[language].playFilm(title)}
        onClick={(event) => {
          focusTrigger(event);
          setPoster(preview.current?.currentSrc ?? video.poster);
        }}
      >
        <img
          ref={preview}
          alt={title}
          decoding="async"
          {...previewImage(video.poster, "(min-width: 44rem) 48vw, 94vw")}
        />
      </button>
      {poster !== null && (
        <VideoModal
          clip={video}
          poster={poster}
          onDismiss={() => setPoster(null)}
        />
      )}
    </>
  );
}
