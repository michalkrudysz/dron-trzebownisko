import { createPortal } from "react-dom";
import {
  useState,
  useRef,
  forwardRef,
  type MouseEvent,
  useEffect,
} from "react";
import { getMountElement } from "../utils/getMountElement";
import { useModal, type ModalHandle } from "./useModal";
import classes from "./VideoModal.module.scss";
import buttonClose from "../assets/close-reference.png";
import buttonPlay from "../assets/play.png";
import rightArrowPlayer from "../assets/right-arrow-player.png";
import leftArrowPlayer from "../assets/left-arrow-player.png";
import pause from "../assets/pause.png";

interface VideoModalProps {
  videoData: string | undefined;
}

function formatTime(seconds: number) {
  const result = new Date(seconds * 1000).toISOString().slice(11, 19);
  return result.startsWith("00:") ? result.slice(3) : result;
}

const VideoModal = forwardRef<ModalHandle, VideoModalProps>(function VideoModal(
  { videoData },
  ref
) {
  const { isOpen, closeModal } = useModal(ref);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);

  function togglePlayPause() {
    const video = videoRef.current;
    if (!video) return;

    if (video.paused) {
      video.play().catch(() => setIsPlaying(false));
    } else {
      video.pause();
    }
  }

  function skipSeconds(offset: -10 | 10) {
    const video = videoRef.current;
    if (video) video.currentTime += offset;
  }

  function handleProgressBarClick(event: MouseEvent<HTMLDivElement>) {
    const video = videoRef.current;
    if (!video || !Number.isFinite(video.duration)) return;

    const { left, width } = event.currentTarget.getBoundingClientRect();
    if (width > 0) {
      video.currentTime = ((event.clientX - left) / width) * video.duration;
    }
  }

  useEffect(() => {
    const video = videoRef.current;
    if (!isOpen || !video) return;

    video.play().catch(() => setIsPlaying(false));
    const interval = setInterval(() => {
      if (Number.isFinite(video.duration) && video.duration > 0) {
        setProgress((video.currentTime / video.duration) * 100);
      }
      setCurrentTime(video.currentTime);
    }, 100);

    return () => clearInterval(interval);
  }, [isOpen]);

  useEffect(() => {
    function handleKeydown(event: KeyboardEvent) {
      if (event.code === "Space") {
        event.preventDefault();
        togglePlayPause();
      }
    }

    document.addEventListener("keydown", handleKeydown);
    return () => document.removeEventListener("keydown", handleKeydown);
  }, []);

  if (!isOpen) {
    return null;
  }

  return createPortal(
    <>
      <div
        className={classes["progress-container"]}
        onClick={handleProgressBarClick}
      >
        <div className={classes["current-time"]}>{formatTime(currentTime)}</div>
        <div
          className={classes["progress-bar"]}
          style={{ width: `${progress}%` }}
        ></div>
      </div>
      <img
        className={classes["button-close"]}
        onClick={closeModal}
        src={buttonClose}
        alt="close"
      />
      <div className={classes.controls}>
        <button onClick={() => skipSeconds(-10)}>
          <img src={leftArrowPlayer} alt="backward" />
        </button>
        <button onClick={togglePlayPause}>
          {isPlaying ? (
            <img src={pause} alt="pause" />
          ) : (
            <img src={buttonPlay} alt="play" />
          )}
        </button>
        <button onClick={() => skipSeconds(10)}>
          <img src={rightArrowPlayer} alt="forward" />
        </button>
      </div>
      <div className={classes.modal} onClick={togglePlayPause}>
        <div className={classes["modal-content"]}>
          <video
            ref={videoRef}
            className={classes.video}
            onPlay={() => setIsPlaying(true)}
            onPause={() => setIsPlaying(false)}
            controls={false}
            autoPlay
          >
            <source
              onClick={(e) => e.stopPropagation()}
              src={videoData}
              type="video/mp4"
            />
          </video>
        </div>
      </div>

      <div className={classes.shadow}></div>
    </>,
    getMountElement("video-modal")
  );
});

export default VideoModal;
