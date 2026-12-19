import React, { useEffect, useRef, useState, useCallback } from "react";
import { Volume2, VolumeX } from "lucide-react";

const AUDIO_SRC = "/audio/beanie-piano.mpeg";
const TARGET_VOLUME = 0.55;

export default function MusicPlayer() {
  const [playing, setPlaying] = useState(false);

  const audioElRef = useRef(null);
  const fadeIntervalRef = useRef(null);
  const userPausedRef = useRef(false);
  const playingRef = useRef(false);

  const clearFade = useCallback(() => {
    if (fadeIntervalRef.current) {
      clearInterval(fadeIntervalRef.current);
      fadeIntervalRef.current = null;
    }
  }, []);

  const fadeVolume = useCallback(
    (audio, target, durationMs = 700, onDone) => {
      clearFade();
      const steps = 18;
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

  const startPlayback = useCallback(async () => {
    const audio = audioElRef.current;
    if (!audio || playingRef.current) return true;

    try {
      audio.volume = 0;
      await audio.play();
      playingRef.current = true;
      setPlaying(true);
      fadeVolume(audio, TARGET_VOLUME, 900);
      return true;
    } catch {
      return false;
    }
  }, [fadeVolume]);

  const stopPlayback = useCallback(() => {
    const audio = audioElRef.current;
    playingRef.current = false;
    setPlaying(false);
    if (audio && !audio.paused) {
      fadeVolume(audio, 0, 420, () => {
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

  // Attempt immediate autoplay from the very beginning of the site;
  // if browser policy requires a user gesture, unlock on the very first interaction anywhere.
  useEffect(() => {
    let unlocked = false;

    const removeUnlockListeners = () => {
      window.removeEventListener("pointerdown", unlockOnGesture, true);
      window.removeEventListener("touchstart", unlockOnGesture, true);
      window.removeEventListener("click", unlockOnGesture, true);
      window.removeEventListener("keydown", unlockOnGesture, true);
    };

    const unlockOnGesture = async () => {
      if (unlocked || userPausedRef.current) return;
      const ok = await startPlayback();
      if (ok) {
        unlocked = true;
        removeUnlockListeners();
      }
    };

    // 1. Try playing immediately on load
    startPlayback().then((ok) => {
      if (ok) {
        unlocked = true;
      } else {
        // 2. Otherwise start on the very first tap/click/key anywhere on the page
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
      if (!userPausedRef.current && !playingRef.current) {
        startPlayback().then((ok) => {
          if (ok) {
            unlocked = true;
            removeUnlockListeners();
          }
        });
      }
    };
    window.addEventListener("start-wedding-music", handleExplicitStart);

    // Pause cleanly when tab is hidden / phone locked; resume when returning
    const handleVisibility = () => {
      const audio = audioElRef.current;
      if (!audio) return;
      if (document.hidden && playingRef.current) {
        audio.pause();
      } else if (!document.hidden && playingRef.current && !userPausedRef.current) {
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
      <audio ref={audioElRef} loop preload="auto" playsInline>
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
