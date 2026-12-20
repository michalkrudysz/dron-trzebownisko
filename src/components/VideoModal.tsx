import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
} from "react";
import { useLanguage } from "../store/language/languageContext";
import { useFullscreen } from "../utils/useFullscreen";
import type { Video } from "../../data/portfolioContent";
import Dialog from "./Dialog";
import MediaError from "./MediaError";
import classes from "./VideoModal.module.scss";
import playIcon from "../assets/play.png";
import pauseIcon from "../assets/pause.png";
import forwardIcon from "../assets/right-arrow-player.png";
import backwardIcon from "../assets/left-arrow-player.png";

type Playback = "loading" | "buffering" | "playing" | "paused" | "failed";

type VideoModalProps = {
  clip: Video;
  poster: string;
  onDismiss: () => void;
};

// The style sheet sizes the player from the film's proportions and draws the
// played part of the timeline from the share of the film already shown.
type PlayerStyle = CSSProperties & { "--ratio": string };
type TimelineStyle = CSSProperties & { "--played": number };

function formatTime(seconds: number) {
  const minutes = Math.floor(seconds / 60);
  const rest = Math.floor(seconds % 60);
  return `${String(minutes).padStart(2, "0")}:${String(rest).padStart(2, "0")}`;
}

export default function VideoModal({
  clip,
  poster,
  onDismiss,
}: VideoModalProps) {
  const { language } = useLanguage();
  const polish = language === "PL";
  const shell = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const playButton = useRef<HTMLButtonElement>(null);
  const fullscreen = useFullscreen(shell, video);
  const title = clip.title[language];
  const [playback, setPlayback] = useState<Playback>("loading");
  const playing = playback === "playing" || playback === "buffering";
  const waiting = playback === "loading" || playback === "buffering";
  const failed = playback === "failed";
  const [duration, setDuration] = useState(0);
  const [time, setTime] = useState(0);

  const start = useCallback((player: HTMLVideoElement) => {
    void player.play().catch(() => {
      if (video.current === player && player.paused && !player.error)
        setPlayback("paused");
    });
  }, []);

  useLayoutEffect(() => {
    playButton.current?.focus();
    if (video.current?.paused) start(video.current);
  }, [failed, start]);

  useEffect(() => {
    const player = video.current;
    return () => {
      // Removing a video from the page alone can leave its stream running.
      if (player && !player.isConnected) {
        player.removeAttribute("src");
        player.load();
      }
    };
  }, [failed]);

  // In full screen the controls step aside once the film has played for three
  // seconds without a move, a touch or a key. A mouse resting on them keeps
  // them in view.
  const immersed = fullscreen.active && playback === "playing";
  useEffect(() => {
    const frame = shell.current;
    const buttons = bar.current;
    if (!immersed || !frame || !buttons) return;
    let timer = 0;
    let resting = false;
    let revealed = 0;
    const rest = () => frame.toggleAttribute("data-idle", !resting);
    const wait = () => {
      frame.removeAttribute("data-idle");
      clearTimeout(timer);
      timer = window.setTimeout(rest, 3000);
    };
    const wake = (event: Event) => {
      if (event instanceof PointerEvent) {
        const mouse = event.pointerType === "mouse";
        resting =
          mouse &&
          event.target instanceof Node &&
          buttons.contains(event.target);
        if (!mouse && event.type === "pointerdown" && frame.dataset.idle === "")
          revealed = event.timeStamp;
      }
      wait();
    };
    // A finger on the resting screen only brings the controls back. Its tap
    // does not reach the film or a control that was out of sight.
    const reveal = (event: Event) => {
      if (event.timeStamp - revealed > 700) return;
      revealed = 0;
      event.stopPropagation();
      event.preventDefault();
    };
    const signs = ["pointermove", "pointerdown", "keydown"];
    for (const sign of signs) frame.addEventListener(sign, wake);
    frame.addEventListener("click", reveal, true);
    wait();
    return () => {
      clearTimeout(timer);
      frame.removeAttribute("data-idle");
      for (const sign of signs) frame.removeEventListener(sign, wake);
      frame.removeEventListener("click", reveal, true);
    };
  }, [immersed]);

  function togglePlayback() {
    const player = video.current;
    if (!player) return;
    playButton.current?.focus({ preventScroll: true });
    if (player.paused) {
      start(player);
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

  function onKeyDown(event: KeyboardEvent<HTMLDialogElement>) {
    if (event.key !== "f" && event.key !== "F") return;
    if (event.altKey || event.ctrlKey || event.metaKey || event.repeat) return;
    event.preventDefault();
    fullscreen.toggle();
  }

  const playLabel = playing
    ? polish
      ? "Pauza"
      : "Pause"
    : polish
      ? "Odtwórz"
      : "Play";
  const fullscreenLabel = fullscreen.active
    ? polish
      ? "Wyjdź z pełnego ekranu"
      : "Exit full screen"
    : polish
      ? "Pełny ekran"
      : "Full screen";
  const proportions: PlayerStyle = { "--ratio": clip.aspectRatio };
  const progress: TimelineStyle = { "--played": duration ? time / duration : 0 };

  return (
    <Dialog
      mount="video-modal"
      label={title}
      onDismiss={onDismiss}
      onKeyDown={onKeyDown}
    >
      {failed ? (
        <MediaError
          message={
            polish
              ? "Nie udało się wczytać filmu."
              : "The video could not be loaded."
          }
          onRetry={() => {
            setDuration(0);
            setTime(0);
            setPlayback("loading");
          }}
        />
      ) : (
        <div ref={shell} className={classes.player} style={proportions}>
          <div className={classes.frame}>
            <video
              aria-label={title}
              ref={video}
              src={clip.src}
              poster={poster}
              playsInline
              onClick={togglePlayback}
              onPlay={() => setPlayback("buffering")}
              onPlaying={() => setPlayback("playing")}
              onWaiting={({ currentTarget }) => {
                if (!currentTarget.paused) setPlayback("buffering");
              }}
              onPause={({ currentTarget }) => {
                if (!currentTarget.error) setPlayback("paused");
              }}
              onError={() => setPlayback("failed")}
              onDurationChange={({ currentTarget }) => {
                if (Number.isFinite(currentTarget.duration))
                  setDuration(currentTarget.duration);
              }}
              onTimeUpdate={({ currentTarget }) =>
                setTime(currentTarget.currentTime)
              }
            />
            {waiting && (
              <span role="status" className={classes.waiting}>
                {polish ? "Ładowanie filmu…" : "Loading video…"}
              </span>
            )}
          </div>
          <div ref={bar} className={classes.controls}>
            <div className={classes.buttons}>
              <button
                type="button"
                aria-label={polish ? "Cofnij o 10 sekund" : "Back 10 seconds"}
                onClick={() => skip(-10)}
              >
                <img src={backwardIcon} alt="" />
              </button>
              <button
                type="button"
                ref={playButton}
                className={classes.play}
                aria-label={playLabel}
                onClick={togglePlayback}
              >
                <img src={playing ? pauseIcon : playIcon} alt="" />
              </button>
              <button
                type="button"
                aria-label={
                  polish ? "Przewiń o 10 sekund" : "Forward 10 seconds"
                }
                onClick={() => skip(10)}
              >
                <img src={forwardIcon} alt="" />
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
                style={progress}
                aria-label={polish ? "Pozycja filmu" : "Video position"}
                aria-valuetext={formatTime(time)}
                onChange={(event) => seek(event.currentTarget.valueAsNumber)}
              />
              <span>{formatTime(duration)}</span>
            </div>
            {fullscreen.available && (
              <button
                type="button"
                className={classes.fullscreen}
                aria-label={fullscreenLabel}
                aria-keyshortcuts="F"
                onClick={(event) => {
                  event.currentTarget.focus({ preventScroll: true });
                  fullscreen.toggle();
                }}
              >
                <span />
              </button>
            )}
          </div>
        </div>
      )}
    </Dialog>
  );
}
