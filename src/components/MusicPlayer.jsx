import React, { useEffect, useRef, useState, useCallback } from "react";
import { Volume2, VolumeX } from "lucide-react";
import { WEDDING_DATA } from "../data/weddingData";

const AUDIO_SRC = WEDDING_DATA.music.src;
const START_AT_SECONDS = WEDDING_DATA.music.startAtSeconds || 0;
const START_VOLUME = 0.2;
const TARGET_VOLUME = 0.58;

export default function MusicPlayer() {
  const [playing, setPlaying] = useState(false);

  const audioElRef = useRef(null);
  const fadeIntervalRef = useRef(null);
  const userPausedRef = useRef(false);
  const playingRef = useRef(false);
  const startingRef = useRef(false);
  const hasSeekedRef = useRef(false);

  const clearFade = useCallback(() => {
    if (fadeIntervalRef.current) {
      clearInterval(fadeIntervalRef.current);
      fadeIntervalRef.current = null;
    }
  }, []);

  const fadeVolume = useCallback(
    (audio, target, durationMs = 700, onDone) => {
      clearFade();
      const steps = 16;
      const stepMs = durationMs / steps;
      const startVol = audio.volume;
      const delta = (target - startVol) / steps;
      let step = 0;

      fadeIntervalRef.current = setInterval(() => {
        step += 1;
        const next = Math.max(0, Math.min(1, startVol + delta * step));
        audio.volume = next;
        if (step >= steps) {
          clearFade();
          audio.volume = target;
          onDone?.();
        }
      }, stepMs);
    },
    [clearFade]
  );

  const seekToStart = useCallback((audio) => {
    if (START_AT_SECONDS <= 0) {
      hasSeekedRef.current = true;
      return;
    }
    if (audio.readyState >= 1) {
      try {
        audio.currentTime = START_AT_SECONDS;
        hasSeekedRef.current = true;
      } catch {
        // will retry on loadedmetadata
      }
    }
  }, []);

  // Calls audio.play() synchronously inside user gesture; guarded against double-fire
  const startPlayback = useCallback(() => {
    const audio = audioElRef.current;
    if (!audio) return Promise.resolve(false);
    if (playingRef.current || startingRef.current) return Promise.resolve(true);

    startingRef.current = true;
    audio.muted = false;
    audio.volume = START_VOLUME;

    if (!hasSeekedRef.current) {
      seekToStart(audio);
    }

    const playPromise = audio.play();
    if (!playPromise) {
      startingRef.current = false;
      playingRef.current = true;
      setPlaying(true);
      fadeVolume(audio, TARGET_VOLUME, 750);
      return Promise.resolve(true);
    }

    return playPromise
      .then(() => {
        if (!hasSeekedRef.current) seekToStart(audio);
        startingRef.current = false;
        playingRef.current = true;
        setPlaying(true);
        fadeVolume(audio, TARGET_VOLUME, 750);
        return true;
      })
      .catch(() => {
        startingRef.current = false;
        return false;
      });
  }, [fadeVolume, seekToStart]);

  const stopPlayback = useCallback(() => {
    const audio = audioElRef.current;
    startingRef.current = false;
    playingRef.current = false;
    setPlaying(false);
    if (audio && !audio.paused) {
      fadeVolume(audio, 0, 380, () => {
        audio.pause();
      });
    }
  }, [fadeVolume]);

  const toggleMusic = () => {
    if (playingRef.current) {
      userPausedRef.current = true;
      stopPlayback();
    } else {
      userPausedRef.current = false;
      startPlayback();
    }
  };

  // Loop back to START_AT_SECONDS when the song reaches the end
  const handleEnded = () => {
    const audio = audioElRef.current;
    if (!audio || userPausedRef.current) return;
    audio.currentTime = START_AT_SECONDS;
    audio.play().catch(() => {});
  };

  // Ensure initial seek applies as soon as audio metadata is available
  const handleLoadedMetadata = () => {
    const audio = audioElRef.current;
    if (audio && !hasSeekedRef.current) {
      seekToStart(audio);
    }
  };

  useEffect(() => {
    let unlocked = false;

    const removeUnlockListeners = () => {
      window.removeEventListener("pointerdown", unlockOnGesture, true);
      window.removeEventListener("touchstart", unlockOnGesture, true);
      window.removeEventListener("click", unlockOnGesture, true);
      window.removeEventListener("keydown", unlockOnGesture, true);
    };

    const unlockOnGesture = () => {
      if (unlocked || userPausedRef.current) return;
      startPlayback().then((ok) => {
        if (ok) {
          unlocked = true;
          removeUnlockListeners();
        }
      });
    };

    // 1. Attempt immediate unmuted autoplay on page load
    startPlayback().then((ok) => {
      window.__weddingAutoplayResult = ok ? "allowed" : "blocked";
      window.dispatchEvent(
        new CustomEvent("wedding-autoplay-checked", { detail: { allowed: ok } })
      );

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

    const handleExplicitStart = () => {
      if (!userPausedRef.current && !playingRef.current && !startingRef.current) {
        startPlayback().then((ok) => {
          if (ok) {
            unlocked = true;
            removeUnlockListeners();
          }
        });
      }
    };
    window.addEventListener("start-wedding-music", handleExplicitStart);

    const handleVisibility = () => {
      const audio = audioElRef.current;
      if (!audio) return;
      if (document.hidden && playingRef.current) {
        audio.pause();
      } else if (
        !document.hidden &&
        playingRef.current &&
        !userPausedRef.current
      ) {
        audio.play().catch(() => {});
      }
    };
    document.addEventListener("visibilitychange", handleVisibility);

    return () => {
      removeUnlockListeners();
      window.removeEventListener("start-wedding-music", handleExplicitStart);
      document.removeEventListener("visibilitychange", handleVisibility);
      clearFade();
    };
  }, [startPlayback, clearFade]);

  return (
    <>
      <audio
        ref={audioElRef}
        preload="auto"
        playsInline
        onLoadedMetadata={handleLoadedMetadata}
        onEnded={handleEnded}
      >
        <source src={AUDIO_SRC} type="audio/mpeg" />
      </audio>

      <button
        type="button"
        onClick={toggleMusic}
        aria-label={
          playing ? "Pause Beanie - Piano Version" : "Play Beanie - Piano Version"
        }
        title={
          playing
            ? "Pause Beanie – Piano Version"
            : "Play Beanie – Piano Version"
        }
        style={{
          bottom: "calc(1rem + env(safe-area-inset-bottom, 0px))",
          right: "calc(1rem + env(safe-area-inset-right, 0px))",
        }}
        className="fixed z-40 h-11 w-11 sm:w-auto sm:h-12 sm:px-4 rounded-full velvet-bg border border-[#DFBC68] text-[#F4E0A3] shadow-[0_10px_28px_rgba(36,4,10,0.45)] flex items-center justify-center gap-2.5 hover:scale-105 active:scale-95 transition-transform cursor-pointer"
      >
        {playing ? (
          <>
            <div className="flex items-end gap-[2.5px] h-4" aria-hidden="true">
              <span className="w-[2.5px] h-full bg-[#F4E0A3] rounded-full eq-bar-1 origin-bottom" />
              <span className="w-[2.5px] h-full bg-[#F4E0A3] rounded-full eq-bar-2 origin-bottom" />
              <span className="w-[2.5px] h-full bg-[#F4E0A3] rounded-full eq-bar-3 origin-bottom" />
            </div>
            <span className="hidden sm:inline font-[family-name:var(--font-sans)] text-[10px] uppercase tracking-[0.16em]">
              Beanie · Piano
            </span>
            <Volume2 className="w-4 h-4 sm:hidden" />
          </>
        ) : (
          <>
            <VolumeX className="w-4 h-4 text-[#F4E0A3]/85" />
            <span className="hidden sm:inline font-[family-name:var(--font-sans)] text-[10px] uppercase tracking-[0.16em]">
              Play Music
            </span>
          </>
        )}
      </button>
    </>
  );
}
