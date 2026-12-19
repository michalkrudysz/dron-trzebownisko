import type { Production } from "../../data/portfolioContent";
import type { ModalHandle } from "./useModal";
import classes from "./Film.module.scss";
import { useRef } from "react";
import VideoModal from "./VideoModal";

interface FilmProps {
  material: Production;
  isReversed: boolean;
}

export default function Film({ material, isReversed }: FilmProps) {
  const videoModal = useRef<ModalHandle>(null);

  return (
    <>
      <VideoModal ref={videoModal} videoData={material.videoSrc} />
      <div
        className={`${classes["movies"]} ${isReversed ? classes.reversed : ""}`}
      >
        <div className={classes.left}>
          <div className={classes.description}>
            <div className={classes["title-box"]}>{material.titleBox}</div>
            <div className={classes["text-box"]}>{material.textBox}</div>
            <p className={classes.text}>{material.text}</p>
          </div>
        </div>
        <div className={classes.right}>
          <div
            onClick={() => videoModal.current?.openModal()}
            className={classes["video-box"]}
          >
            <img src={material.src} alt={material.alt}></img>
          </div>
        </div>
      </div>
    </>
  );
}
