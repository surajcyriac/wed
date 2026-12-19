import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Music } from "lucide-react";
import { GaneshEmblem, MandalaWatermark, GoldDivider } from "./RoyalOrnaments";
import { WEDDING_DATA } from "../data/weddingData";

export default function WelcomeIntro({ onComplete }) {
  // 'checking' -> 'gate' (if browser blocked autoplay) -> 'revealing' (plays reveal animation synced with music)
  const [mode, setMode] = useState(() =>
    window.__weddingAutoplayResult === "allowed"
      ? "revealing"
      : window.__weddingAutoplayResult === "blocked"
        ? "gate"
        : "checking"
  );

  // Listen for MusicPlayer's immediate autoplay check on page load
  useEffect(() => {
    if (mode !== "checking") return;

    const handleCheck = (e) => {
      setMode(e.detail?.allowed ? "revealing" : "gate");
    };
    window.addEventListener("wedding-autoplay-checked", handleCheck);

    // Fallback timeout in case event already fired
    const fallback = setTimeout(() => {
      setMode(
        window.__weddingAutoplayResult === "allowed" ? "revealing" : "gate"
      );
    }, 350);

    return () => {
      window.removeEventListener("wedding-autoplay-checked", handleCheck);
      clearTimeout(fallback);
    };
  }, [mode]);

  // Once the reveal animation + music are running, advance smoothly to the 3D Book
  useEffect(() => {
    if (mode !== "revealing") return;
    const timer = setTimeout(() => {
      onComplete();
    }, 4000);
    return () => clearTimeout(timer);
  }, [mode, onComplete]);

  const handleInteraction = () => {
    if (mode === "gate" || mode === "checking") {
      // Synchronously unlock Beanie - Piano Version & start the reveal animation together!
      window.dispatchEvent(new Event("start-wedding-music"));
      setMode("revealing");
    } else {
      onComplete();
    }
  };

  return (
    <motion.div
      key="welcome-intro"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.04 }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      onClick={handleInteraction}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center px-6 text-center velvet-bg cursor-pointer overflow-hidden select-none"
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") handleInteraction();
      }}
      aria-label={
        mode === "revealing"
          ? "Continue to wedding book"
          : "Tap to enter wedding invitation with music"
      }
    >
      {/* Rotating sacred mandala watermark */}
      <MandalaWatermark className="absolute w-[520px] h-[520px] sm:w-[700px] sm:h-[700px] text-[#DFBC68]/[0.08] animate-slow-spin" />

      {/* Ornate inset hairline frame */}
      <div className="pointer-events-none absolute inset-4 sm:inset-8 border border-[#C9A14A]/25 rounded-2xl" />
      <div className="pointer-events-none absolute inset-6 sm:inset-10 border border-[#C9A14A]/15 rounded-xl" />

      {mode === "revealing" ? (
        <div className="relative z-10 max-w-md flex flex-col items-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.82, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          >
            <GaneshEmblem className="w-16 h-16 sm:w-20 sm:h-20 drop-shadow-[0_0_24px_rgba(223,188,104,0.3)]" />
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="mt-4 font-[family-name:var(--font-hindi)] text-[#F4E0A3]/90 text-base sm:text-lg tracking-wider"
          >
            ॥ श्री गणेशाय नमः ॥
          </motion.p>

          <motion.div
            initial={{ opacity: 0, scaleX: 0.5 }}
            animate={{ opacity: 1, scaleX: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="w-full"
          >
            <GoldDivider className="my-4" />
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.8 }}
            className="font-[family-name:var(--font-sans)] uppercase tracking-[0.26em] text-[10px] sm:text-xs text-[#F4E0A3]/75"
          >
            Welcome to the Wedding Celebration of
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 1,
              delay: 1.05,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="mt-4 font-[family-name:var(--font-display)] text-3xl sm:text-5xl font-bold leading-tight gold-foil-text drop-shadow-[0_4px_20px_rgba(0,0,0,0.45)]"
          >
            {WEDDING_DATA.couple.groom.name}
            <span className="block font-[family-name:var(--font-script)] text-3xl sm:text-4xl font-normal text-[#F4E0A3] my-1">
              &amp;
            </span>
            {WEDDING_DATA.couple.bride.name}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 1.6 }}
            className="mt-5 font-[family-name:var(--font-serif)] italic text-[#F8E8E6]/80 text-lg"
          >
            {WEDDING_DATA.wedding.dateDisplay} · {WEDDING_DATA.wedding.city}
          </motion.p>

          {/* Subtle golden progress indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.85, duration: 0.6 }}
            className="mt-10 flex flex-col items-center gap-3"
          >
            <div className="w-36 h-[2px] bg-[#C9A14A]/20 rounded-full overflow-hidden">
              <motion.div
                initial={{ x: "-100%" }}
                animate={{ x: "0%" }}
                transition={{ duration: 3.6, ease: "linear" }}
                className="h-full w-full bg-gradient-to-r from-[#C9A14A] via-[#FFF0BC] to-[#C9A14A]"
              />
            </div>
            <span className="font-[family-name:var(--font-sans)] text-[10px] uppercase tracking-[0.26em] text-[#F4E0A3]/55">
              Tap anywhere to continue
            </span>
          </motion.div>
        </div>
      ) : (
        /* Instant 1-tap Royal Entry Gate when browser blocks unmuted autoplay */
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="relative z-10 max-w-sm flex flex-col items-center"
        >
          <GaneshEmblem className="w-20 h-20 drop-shadow-[0_0_24px_rgba(223,188,104,0.35)]" />

          <p className="mt-4 font-[family-name:var(--font-hindi)] text-[#F4E0A3] text-lg tracking-wider">
            ॥ श्री गणेशाय नमः ॥
          </p>

          <GoldDivider className="my-5 max-w-[160px]" />

          <p className="font-[family-name:var(--font-sans)] text-[10px] uppercase tracking-[0.28em] text-[#F4E0A3]/75">
            You Are Cordially Invited
          </p>

          <motion.div
            animate={{ scale: [1, 1.04, 1] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
            className="mt-7 inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full gold-shimmer text-[#2D040C] font-[family-name:var(--font-sans)] text-xs font-semibold uppercase tracking-[0.18em] shadow-[0_12px_32px_rgba(201,161,74,0.4)]"
          >
            <Music className="w-4 h-4" />
            <span>Tap to Begin Celebration</span>
          </motion.div>

          <p className="mt-4 font-[family-name:var(--font-serif)] italic text-sm text-[#F8E8E6]/65">
            Best experienced with sound on
          </p>
        </motion.div>
      )}
    </motion.div>
  );
}
