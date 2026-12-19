import React from "react";
import { motion } from "framer-motion";
import { Music } from "lucide-react";
import { GaneshEmblem, MandalaWatermark, GoldDivider } from "./RoyalOrnaments";
import { WEDDING_DATA } from "../data/weddingData";

export default function WelcomeIntro({ onComplete }) {
  const handleEnter = () => {
    // Synchronously unlock & start Beanie - Piano Version inside the user gesture
    window.dispatchEvent(new Event("start-wedding-music"));
    onComplete();
  };

  return (
    <motion.div
      key="welcome-intro"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.04 }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      onClick={handleEnter}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center px-6 text-center velvet-bg cursor-pointer overflow-hidden select-none"
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") handleEnter();
      }}
      aria-label="Tap to begin celebration with music"
    >
      {/* Rotating sacred mandala watermark */}
      <MandalaWatermark className="absolute w-[520px] h-[520px] sm:w-[700px] sm:h-[700px] text-[#DFBC68]/[0.08] animate-slow-spin" />

      {/* Ornate inset hairline frame */}
      <div className="pointer-events-none absolute inset-4 sm:inset-8 border border-[#C9A14A]/25 rounded-2xl" />
      <div className="pointer-events-none absolute inset-6 sm:inset-10 border border-[#C9A14A]/15 rounded-xl" />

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
          transition={{ duration: 0.8, delay: 0.35 }}
          className="mt-4 font-[family-name:var(--font-hindi)] text-[#F4E0A3]/90 text-base sm:text-lg tracking-wider"
        >
          ॥ श्री गणेशाय नमः ॥
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scaleX: 0.5 }}
          animate={{ opacity: 1, scaleX: 1 }}
          transition={{ duration: 0.8, delay: 0.55 }}
          className="w-full"
        >
          <GoldDivider className="my-4" />
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.75 }}
          className="font-[family-name:var(--font-sans)] uppercase tracking-[0.26em] text-[10px] sm:text-xs text-[#F4E0A3]/75"
        >
          Welcome to the Wedding Celebration of
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 1,
            delay: 0.95,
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
          transition={{ duration: 0.8, delay: 1.45 }}
          className="mt-4 font-[family-name:var(--font-serif)] italic text-[#F8E8E6]/80 text-lg"
        >
          {WEDDING_DATA.wedding.dateDisplay} · {WEDDING_DATA.wedding.city}
        </motion.p>

        {/* Shimmering Royal Enter Button */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.75 }}
          className="mt-8 flex flex-col items-center gap-3"
        >
          <motion.button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              handleEnter();
            }}
            animate={{ scale: [1, 1.04, 1] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
            className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full gold-shimmer text-[#2D040C] font-[family-name:var(--font-sans)] text-xs font-semibold uppercase tracking-[0.18em] shadow-[0_12px_32px_rgba(201,161,74,0.4)] cursor-pointer hover:brightness-105 transition-all"
          >
            <Music className="w-4 h-4" />
            <span>Tap to Begin Celebration</span>
          </motion.button>

          <span className="font-[family-name:var(--font-serif)] italic text-sm text-[#F8E8E6]/65">
            Best experienced with sound on
          </span>
        </motion.div>
      </div>
    </motion.div>
  );
}
