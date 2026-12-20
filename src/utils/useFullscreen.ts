import { useState, useSyncExternalStore, type RefObject } from "react";

type SystemPlayer = HTMLVideoElement & { webkitEnterFullscreen: () => void };

// An iPhone shows a film full screen only in its own player.
function hasSystemPlayer(video: HTMLVideoElement): video is SystemPlayer {
  return "webkitEnterFullscreen" in video;
}

function subscribe(update: () => void) {
  document.addEventListener("fullscreenchange", update);
  return () => document.removeEventListener("fullscreenchange", update);
}

function ignore() {
  return undefined;
}

export function useFullscreen(
  frame: RefObject<HTMLElement>,
  video: RefObject<HTMLVideoElement>
) {
  // Older iPhones leave fullscreenElement undefined instead of null.
  const active = useSyncExternalStore(subscribe, () =>
    Boolean(document.fullscreenElement)
  );
  const [available] = useState(
    () =>
      document.fullscreenEnabled ||
      "webkitEnterFullscreen" in HTMLVideoElement.prototype
  );

  function toggle() {
    const film = video.current;
    if (document.fullscreenElement) {
      void document.exitFullscreen().catch(ignore);
    } else if (document.fullscreenEnabled) {
      void frame.current?.requestFullscreen().catch(ignore);
    } else if (film && hasSystemPlayer(film)) {
      try {
        film.webkitEnterFullscreen();
      } catch {
        // The system player refuses a film that has not loaded yet.
      }
    }
  }

  return { active, available, toggle };
}
