import React, { useEffect, useState, memo } from "react";
import { Volume2, VolumeX } from "lucide-react";
import {
  initWeddingAudio,
  subscribeWeddingMusic,
  toggleWeddingMusic,
  isWeddingMusicPlaying,
} from "../utils/weddingAudio";

function MusicPlayer() {
  const [playing, setPlaying] = useState(isWeddingMusicPlaying);

  useEffect(() => {
    initWeddingAudio();
    return subscribeWeddingMusic(setPlaying);
  }, []);

  return (
    <button
      type="button"
      onClick={toggleWeddingMusic}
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
  );
}

export default memo(MusicPlayer);
