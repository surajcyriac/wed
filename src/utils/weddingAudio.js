import { WEDDING_DATA } from "../data/weddingData";
import { assetUrl } from "./assetPath";

const AUDIO_SRC = assetUrl(WEDDING_DATA.music.src);
const START_AT_SECONDS = WEDDING_DATA.music.startAtSeconds || 0;
const START_VOLUME = 0.2;
const TARGET_VOLUME = 0.58;

// Standalone singleton Audio instance completely detached from React's DOM & re-render cycle
let audio = null;
let playing = false;
let starting = false;
let userPaused = false;
let hasSeeked = false;
let fadeTimer = null;
let initialized = false;
const listeners = new Set();

function notify() {
  listeners.forEach((fn) => fn(playing));
}

function clearFade() {
  if (fadeTimer) {
    clearInterval(fadeTimer);
    fadeTimer = null;
  }
}

function fadeVolume(target, durationMs = 700, onDone) {
  if (!audio) return;
  clearFade();
  const steps = 14;
  const stepMs = Math.round(durationMs / steps);
  const startVol = audio.volume;
  const delta = (target - startVol) / steps;
  let step = 0;

  fadeTimer = setInterval(() => {
    if (!audio) {
      clearFade();
      return;
    }
    step += 1;
    audio.volume = Math.max(0, Math.min(1, startVol + delta * step));
    if (step >= steps) {
      clearFade();
      audio.volume = target;
      onDone?.();
    }
  }, stepMs);
}

function seekToStart() {
  if (!audio || START_AT_SECONDS <= 0) {
    hasSeeked = true;
    return;
  }
  if (audio.readyState >= 1) {
    try {
      audio.currentTime = START_AT_SECONDS;
      hasSeeked = true;
    } catch {
      // retry on loadedmetadata
    }
  }
}

function ensureAudio() {
  if (audio) return audio;
  audio = new Audio(AUDIO_SRC);
  audio.preload = "auto";
  audio.playsInline = true;

  audio.addEventListener("loadedmetadata", () => {
    if (!hasSeeked) seekToStart();
  });

  audio.addEventListener("ended", () => {
    if (!audio || userPaused) return;
    audio.currentTime = START_AT_SECONDS;
    audio.play().catch(() => {});
  });

  return audio;
}

export function startWeddingMusic() {
  const el = ensureAudio();
  if (playing || starting) return Promise.resolve(true);

  starting = true;
  el.muted = false;
  el.volume = START_VOLUME;
  if (!hasSeeked) seekToStart();

  const p = el.play();
  if (!p) {
    starting = false;
    playing = true;
    notify();
    fadeVolume(TARGET_VOLUME, 700);
    return Promise.resolve(true);
  }

  return p
    .then(() => {
      if (!hasSeeked) seekToStart();
      starting = false;
      playing = true;
      notify();
      fadeVolume(TARGET_VOLUME, 700);
      return true;
    })
    .catch(() => {
      starting = false;
      return false;
    });
}

export function stopWeddingMusic() {
  starting = false;
  playing = false;
  notify();
  if (audio && !audio.paused) {
    fadeVolume(0, 360, () => {
      audio?.pause();
    });
  }
}

export function toggleWeddingMusic() {
  if (playing) {
    userPaused = true;
    stopWeddingMusic();
  } else {
    userPaused = false;
    startWeddingMusic();
  }
}

export function isWeddingMusicPlaying() {
  return playing;
}

export function subscribeWeddingMusic(fn) {
  listeners.add(fn);
  fn(playing);
  return () => listeners.delete(fn);
}

export function initWeddingAudio() {
  if (initialized || typeof window === "undefined") return;
  initialized = true;
  ensureAudio();

  let unlocked = false;

  const removeUnlock = () => {
    window.removeEventListener("pointerdown", unlockOnGesture, true);
    window.removeEventListener("touchstart", unlockOnGesture, true);
    window.removeEventListener("click", unlockOnGesture, true);
    window.removeEventListener("keydown", unlockOnGesture, true);
  };

  const unlockOnGesture = () => {
    if (unlocked || userPaused) return;
    startWeddingMusic().then((ok) => {
      if (ok) {
        unlocked = true;
        removeUnlock();
      }
    });
  };

  startWeddingMusic().then((ok) => {
    if (ok) {
      unlocked = true;
    } else {
      window.addEventListener("pointerdown", unlockOnGesture, {
        capture: true,
        passive: true,
      });
      window.addEventListener("touchstart", unlockOnGesture, {
        capture: true,
        passive: true,
      });
      window.addEventListener("click", unlockOnGesture, { capture: true });
      window.addEventListener("keydown", unlockOnGesture, { capture: true });
    }
  });

  window.addEventListener("start-wedding-music", () => {
    if (!userPaused && !playing && !starting) {
      startWeddingMusic().then((ok) => {
        if (ok) {
          unlocked = true;
          removeUnlock();
        }
      });
    }
  });

  document.addEventListener("visibilitychange", () => {
    if (!audio) return;
    if (document.hidden && playing) {
      audio.pause();
    } else if (!document.hidden && playing && !userPaused) {
      audio.play().catch(() => {});
    }
  });
}
