import { useLayoutEffect, useRef, useState } from "react";
import { useLanguage } from "../store/language/languageContext";
import Dialog from "./Dialog";
import classes from "./VideoModal.module.scss";
import playIcon from "../assets/play.png";
import pauseIcon from "../assets/pause.png";
import forwardIcon from "../assets/right-arrow-player.png";
import backwardIcon from "../assets/left-arrow-player.png";

type VideoModalProps = {
  title: string;
  src: string;
  onDismiss: () => void;
};

function formatTime(seconds: number) {
  const minutes = Math.floor(seconds / 60);
  const rest = Math.floor(seconds % 60);
  return `${String(minutes).padStart(2, "0")}:${String(rest).padStart(2, "0")}`;
}

export default function VideoModal({ title, src, onDismiss }: VideoModalProps) {
  const { language } = useLanguage();
  const polish = language === "PL";
  const video = useRef<HTMLVideoElement>(null);
  const playButton = useRef<HTMLButtonElement>(null);
  const [playing, setPlaying] = useState(false);
  const [duration, setDuration] = useState(0);
  const [time, setTime] = useState(0);

  useLayoutEffect(() => {
    playButton.current?.focus();
  }, []);

  function togglePlayback() {
    const player = video.current;
    if (!player) return;
    if (player.paused) {
      void player.play().catch(() => {
        setPlaying(false);
      });
    } else {
      player.pause();
    }
  }

  function seek(to: number) {
    const player = video.current;
    if (!player || !duration) return;
    player.currentTime = Math.max(0, Math.min(to, duration));
    setTime(player.currentTime);
  }

  function skip(seconds: -10 | 10) {
    if (video.current) seek(video.current.currentTime + seconds);
  }

  const playLabel = playing
    ? polish
      ? "Pauza"
      : "Pause"
    : polish
      ? "Odtwórz"
      : "Play";

  return (
    <Dialog mount="video-modal" label={title} onDismiss={onDismiss}>
      <div className={classes.player}>
        <video
          aria-label={title}
          ref={video}
          src={src}
          autoPlay
          playsInline
          onClick={togglePlayback}
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          onEnded={() => setPlaying(false)}
          onDurationChange={({ currentTarget }) => {
            if (Number.isFinite(currentTarget.duration))
              setDuration(currentTarget.duration);
          }}
          onTimeUpdate={({ currentTarget }) =>
            setTime(currentTarget.currentTime)
          }
        />
        <div className={classes.controls}>
          <div className={classes.buttons}>
            <button
              type="button"
              aria-label={polish ? "Cofnij o 10 sekund" : "Back 10 seconds"}
              onClick={() => skip(-10)}
            >
              <img src={backwardIcon} alt="backward" />
            </button>
            <button
              type="button"
              ref={playButton}
              aria-label={playLabel}
              onClick={togglePlayback}
            >
              <img
                src={playing ? pauseIcon : playIcon}
                alt={playing ? "pause" : "play"}
              />
            </button>
            <button
              type="button"
              aria-label={polish ? "Przewiń o 10 sekund" : "Forward 10 seconds"}
              onClick={() => skip(10)}
            >
              <img src={forwardIcon} alt="forward" />
            </button>
          </div>
          <div className={classes.timeline}>
            <span>{formatTime(time)}</span>
            <input
              type="range"
              min={0}
              max={duration}
              step={0.1}
              value={time}
              aria-label={polish ? "Pozycja filmu" : "Video position"}
              aria-valuetext={formatTime(time)}
              onChange={(event) => seek(event.currentTarget.valueAsNumber)}
            />
            <span>{formatTime(duration)}</span>
          </div>
        </div>
      </div>
    </Dialog>
  );
}
