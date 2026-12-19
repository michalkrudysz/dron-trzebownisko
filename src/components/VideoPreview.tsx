import { useState } from "react";
import type { Video } from "../../data/portfolioContent";
import { useLanguage } from "../store/language/languageContext";
import { previewSources } from "../utils/previewSources";
import VideoModal from "./VideoModal";
import classes from "./VideoPreview.module.scss";

export default function VideoPreview({ video }: { video: Video }) {
  const [isOpen, setIsOpen] = useState(false);
  const { language } = useLanguage();
  const title = video.title[language];

  return (
    <>
      <button
        type="button"
        className={classes.preview}
        aria-haspopup="dialog"
        aria-label={`${language === "PL" ? "Odtwórz" : "Play"} ${title}`}
        onClick={() => setIsOpen(true)}
      >
        <img
          loading="lazy"
          sizes="auto, (min-width: 44rem) 48vw, 94vw"
          alt={title}
          decoding="async"
          srcSet={previewSources(video.poster)}
          src={video.poster}
        />
      </button>
      {isOpen && (
        <VideoModal
          title={title}
          src={video.src}
          onDismiss={() => setIsOpen(false)}
        />
      )}
    </>
  );
}
