import { useSyncExternalStore, type RefObject } from "react";

type SystemPlayer = HTMLVideoElement & { webkitEnterFullscreen: () => void };

// An iPhone shows a film full screen only in its own player.
function hasSystemPlayer(video: HTMLVideoElement): video is SystemPlayer {
  return "webkitEnterFullscreen" in video;
}

function subscribe(update: () => void) {
  document.addEventListener("fullscreenchange", update);
  return () => document.removeEventListener("fullscreenchange", update);
}

// Older iPhones leave fullscreenElement undefined instead of null.
function isActive() {
  return Boolean(document.fullscreenElement);
}

function ignore() {
  return undefined;
}

// Leaves full screen and tells whether there was one to leave.
export function leaveFullscreen() {
  if (!isActive()) return false;
  void document.exitFullscreen().catch(ignore);
  return true;
}

export function useFullscreen(
  frame: RefObject<HTMLElement>,
  video: RefObject<HTMLVideoElement>
) {
  const active = useSyncExternalStore(subscribe, isActive);
  const available =
    document.fullscreenEnabled ||
    "webkitEnterFullscreen" in HTMLVideoElement.prototype;

  function toggle() {
    if (leaveFullscreen()) return;
    const film = video.current;
    if (document.fullscreenEnabled) {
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
