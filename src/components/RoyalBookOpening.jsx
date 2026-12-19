import React, { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { GaneshEmblem, MandalaWatermark, GoldDivider } from "./RoyalOrnaments";
import { WEDDING_DATA } from "../data/weddingData";

export default function RoyalBookOpening({ onOpened }) {
  // 'closed' -> 'opening' (2.4s swing) -> 'reading' (zoom in & hold 3s) -> 'fading' (0.75s dissolve)
  const [phase, setPhase] = useState("closed");
  const timersRef = useRef([]);

  useEffect(() => {
    return () => {
      timersRef.current.forEach((id) => clearTimeout(id));
    };
  }, []);

  const handleOpen = () => {
    if (phase !== "closed") return;
    setPhase("opening");
    window.dispatchEvent(new Event("start-wedding-music"));

    // 1. After the 2.4s cover swing finishes, zoom into the open invitation page for reading
    const t1 = setTimeout(() => {
      setPhase("reading");
    }, 2400);

    // 2. Hold zoomed-in & fully readable for 3 seconds (plus 1.1s zoom-in = 3.5s from t1 -> 5900ms), then dissolve
    const t2 = setTimeout(() => {
      setPhase("fading");
    }, 5900);

    // 3. Hand off to the scrollable invitation once the dissolve completes
    const t3 = setTimeout(() => {
      onOpened();
    }, 6650);

    timersRef.current = [t1, t2, t3];
  };

  const isOpening = phase !== "closed";
  const isFading = phase === "fading";
  const stageClass =
    phase === "fading"
      ? "is-fading"
      : phase === "reading"
        ? "is-reading"
        : phase === "opening"
          ? "is-opening"
          : "";

  return (
    <motion.div
      key="book-stage"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-0 z-40 flex flex-col items-center justify-center px-4 overflow-hidden select-none velvet-bg"
    >
      {/* Warm golden spotlight halo behind the 3D book */}
      <div
        className="pointer-events-none absolute w-[460px] h-[460px] sm:w-[620px] sm:h-[620px] rounded-full blur-3xl opacity-35"
        style={{
          background:
            "radial-gradient(circle, rgba(244,224,163,0.48) 0%, rgba(201,161,74,0.16) 45%, transparent 72%)",
        }}
      />

      {/* Subtle architectural mandala watermark */}
      <MandalaWatermark className="absolute w-[560px] h-[560px] sm:w-[640px] sm:h-[640px] text-[#DFBC68]/[0.09] animate-slow-spin" />

      {/* Top subtle blessing */}
      <motion.div
        animate={{ opacity: isOpening ? 0 : 1, y: isOpening ? -16 : 0 }}
        transition={{ duration: 0.5 }}
        className="mb-5 sm:mb-6 text-center relative z-10"
      >
        <p className="font-[family-name:var(--font-sans)] text-[10px] sm:text-[11px] uppercase tracking-[0.28em] text-[#F4E0A3]/80">
          Chaudhari &amp; Waghmare Families Present
        </p>
      </motion.div>

      {/* Pure CSS 3D Perspective Stage */}
      <div
        className="relative flex items-center justify-center"
        style={{
          perspective: "1800px",
          perspectiveOrigin: "50% 48%",
        }}
      >
        {/* Ground shadow beneath the hardcover book */}
        <div
          className="absolute -bottom-8 left-1/2 -translate-x-1/2 w-[240px] sm:w-[310px] h-10 rounded-full bg-[#120104] blur-2xl pointer-events-none transition-all duration-1000"
          style={{
            opacity: isFading ? 0 : 0.55,
            transform: isOpening
              ? "translateX(-50%) scaleX(1.45)"
              : "translateX(-50%) scaleX(1)",
          }}
        />

        {/* Interactive 3D Book Body (rendered at native reading resolution so zoom-in is 1:1 sharp!) */}
        <div
          onClick={handleOpen}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") handleOpen();
          }}
          aria-label="Tap the book to open the wedding invitation"
          className={`book-body-stage relative w-[320px] h-[465px] sm:w-[400px] sm:h-[575px] cursor-pointer ${stageClass}`}
        >
          {/* Layered Cream Page-Block Depth (clean stacked paper edges on the right, zero 3D poking) */}
          <div
            className="absolute inset-y-[5px] left-[4px] -right-[8px] rounded-r-[11px] rounded-l-[3px] pointer-events-none"
            style={{
              background:
                "repeating-linear-gradient(90deg, #F5EAD8 0px, #DFC9A8 1.5px, #FBF4E8 3px)",
              boxShadow:
                "4px 14px 30px rgba(10, 1, 3, 0.6), inset -1px 0 0 #BFA47A",
              border: "1px solid #C9A14A",
            }}
          />

          {/* RIGHT INSIDE PAGE — Real Invitation Content Visible Inside the Open Book */}
          <div className="absolute inset-[3px] rounded-l-[3px] rounded-r-[11px] bg-[#FAF3EB] paper-grain flex flex-col items-center justify-center px-5 sm:px-7 py-6 sm:py-8 text-center shadow-[inset_16px_0_26px_rgba(58,7,18,0.16)] border border-[#DFBC68]/60">
            <div className="w-full h-full rounded-t-[155px] rounded-b-[10px] border-2 border-double border-[#C9A14A]/80 px-4 py-5 sm:py-7 flex flex-col items-center justify-center relative bg-gradient-to-b from-[#FFFDF9] to-[#FBF1E6]">
              <p className="font-[family-name:var(--font-hindi)] text-[#C9A14A] text-base sm:text-xl tracking-wide">
                ॥ शुभ विवाह ॥
              </p>

              <GoldDivider className="my-2.5 sm:my-3 max-w-[140px]" />

              <h2 className="font-[family-name:var(--font-display)] text-2xl sm:text-3xl font-bold text-[#4A0917] leading-snug">
                {WEDDING_DATA.couple.groom.name}
                  <p className="mt-2 font-[family-name:var(--font-sans)] font-light text-[9.5px] sm:text-[11px] tracking-wider uppercase text-[#6B1124]/80">
                {WEDDING_DATA.couple.groom.credentials} ·{" "}
              </p>
                <span className="block font-[family-name:var(--font-script)] text-3xl sm:text-4xl font-normal text-[#C9A14A] -my-0.5">
                  &amp;
                </span>
                
                {WEDDING_DATA.couple.bride.name}
              </h2>

              <p className="mt-2 font-[family-name:var(--font-sans)] text-[9.5px] sm:text-[11px] tracking-wider uppercase text-[#6B1124]/80">
                {WEDDING_DATA.couple.bride.credentials}
              </p>

              <div className="w-16 h-[1px] bg-[#C9A14A]/50 my-2.5 sm:my-3" />

              <p className="text-xs sm:text-sm text-[#4A0917]/85 leading-snug">
                {WEDDING_DATA.couple.groom.parentsPrefix}{" "}
                {WEDDING_DATA.couple.groom.parents}
              </p>
              <p className="text-xs italic text-[#C9A14A] my-0.5">&amp;</p>
              <p className="text-xs sm:text-sm text-[#4A0917]/85 leading-snug">
                {WEDDING_DATA.couple.bride.parentsPrefix}{" "}
                {WEDDING_DATA.couple.bride.parents}
              </p>

              <p className="mt-3 sm:mt-4 text-xs sm:text-sm italic text-[#6B1124]/90">
                request the pleasure of your company at their wedding
              </p>
            </div>
          </div>

          {/* FRONT HARDCOVER LID (Synced 1:1 with book-body-stage curve for immediate, seamless 3D swing) */}
          <div
            className="absolute inset-0 rounded-l-[5px] rounded-r-[14px]"
            style={{
              transformOrigin: "left center",
              transformStyle: "preserve-3d",
              transition: "transform 2.4s cubic-bezier(0.22, 0.85, 0.3, 1)",
              transform: isOpening
                ? "translateZ(2px) rotateY(-165deg)"
                : "translateZ(0px) rotateY(0deg)",
            }}
          >
            {/* INNER LEFT ENDPAPER (Placed first in DOM + rotated 180deg, hidden when closed) */}
            <div
              className="absolute inset-0 rounded-r-[5px] rounded-l-[14px] endpaper-pattern border border-[#C9A14A]/55 flex flex-col items-center justify-center p-6 sm:p-7 text-center shadow-[inset_-14px_0_26px_rgba(0,0,0,0.45)]"
              style={{
                transform: "rotateY(180deg) translateZ(1px)",
                backfaceVisibility: "hidden",
                WebkitBackfaceVisibility: "hidden",
              }}
            >
              <div className="w-full h-full border border-[#DFBC68]/35 rounded-lg flex flex-col items-center justify-center px-3 sm:px-4">
                <p className="font-[family-name:var(--font-hindi)] text-[#F4E0A3]/80 text-sm sm:text-base">
                  ॥ मंगलम् भगवान विष्णुः ॥
                </p>
                <GoldDivider className="my-3 max-w-[100px]" />
                <p className="font-[family-name:var(--font-serif)] italic text-[#F8E8E6]/75 text-xs sm:text-sm leading-relaxed">
                  Two souls, one sacred journey, blessed by love and family.
                </p>
              </div>
            </div>

            {/* OUTER FRONT COVER FACE (Placed second in DOM + facing front, crisp & intact before tap) */}
            <div
              className="absolute inset-0 rounded-l-[5px] rounded-r-[14px] overflow-hidden flex flex-col items-center justify-between py-6 sm:py-8 px-5 sm:px-6 text-center shadow-[0_22px_50px_rgba(12,1,4,0.58),inset_8px_0_18px_rgba(0,0,0,0.48)]"
              style={{
                transform: "rotateY(0deg) translateZ(1px)",
                backfaceVisibility: "hidden",
                WebkitBackfaceVisibility: "hidden",
                background:
                  "linear-gradient(145deg, #6E1024 0%, #4A0917 48%, #2E040D 100%)",
                border: "2px solid #C9A14A",
              }}
            >
              {/* Ribbed leather spine hinge accent on left edge */}
              <div className="absolute top-0 bottom-0 left-0 w-[14px] bg-gradient-to-r from-[#24040A] via-[#3A0712] to-transparent border-r border-black/35 flex flex-col justify-between py-10 px-[2px]">
                <span className="h-[2px] w-full bg-[#DFBC68]/55 rounded-full" />
                <span className="h-[2px] w-full bg-[#DFBC68]/55 rounded-full" />
                <span className="h-[2px] w-full bg-[#DFBC68]/55 rounded-full" />
                <span className="h-[2px] w-full bg-[#DFBC68]/55 rounded-full" />
              </div>

              {/* Ornate gilded inner border & corner clasps */}
              <div className="pointer-events-none absolute inset-[11px] left-[22px] rounded-[8px] border border-[#DFBC68]/65" />
              <div className="pointer-events-none absolute inset-[16px] left-[27px] rounded-[5px] border border-[#DFBC68]/30" />

              {/* Four gold corner brackets */}
              <span className="pointer-events-none absolute top-[11px] left-[22px] w-3.5 h-3.5 border-t-2 border-l-2 border-[#F4E0A3]" />
              <span className="pointer-events-none absolute top-[11px] right-[11px] w-3.5 h-3.5 border-t-2 border-r-2 border-[#F4E0A3]" />
              <span className="pointer-events-none absolute bottom-[11px] left-[22px] w-3.5 h-3.5 border-b-2 border-l-2 border-[#F4E0A3]" />
              <span className="pointer-events-none absolute bottom-[11px] right-[11px] w-3.5 h-3.5 border-b-2 border-r-2 border-[#F4E0A3]" />

              {/* Top Invocation */}
              <div className="relative z-10 mt-1 pl-3">
                <p className="font-[family-name:var(--font-hindi)] text-[#F4E0A3] text-base sm:text-lg tracking-wider">
                  श्री गणेशाय नमः
                </p>
              </div>

              {/* Center Ganesh Medallion & Title */}
              <div className="relative z-10 flex flex-col items-center pl-3">
                <div className="p-2.5 rounded-full bg-[#3A0712]/60 border border-[#DFBC68]/45 shadow-[0_0_24px_rgba(223,188,104,0.2)]">
                  <GaneshEmblem className="w-20 h-20 sm:w-28 sm:h-28" />
                </div>

                <h1 className="mt-5 sm:mt-6 font-[family-name:var(--font-display)] text-2xl sm:text-[34px] font-bold tracking-[0.06em] gold-foil-text">
                  Shubh Vivaah
                </h1>

                <GoldDivider className="my-3 sm:my-3.5 max-w-[155px]" />

                <p className="font-[family-name:var(--font-serif)] italic text-[#F8E8E6]/90 text-lg sm:text-xl tracking-wide">
                  Dr. Shubham &amp; Dr. Sara
                </p>
              </div>

              {/* Bottom Date Foil Stamp */}
              <div className="relative z-10 pl-3">
                <p className="font-[family-name:var(--font-sans)] text-[11px] sm:text-xs uppercase tracking-[0.26em] text-[#F4E0A3]/75">
                  2 February 2027 · Amravati
                </p>
              </div>

              {/* Diagonal luxury light sheen */}
              <div
                className="pointer-events-none absolute inset-0 opacity-20"
                style={{
                  background:
                    "linear-gradient(125deg, transparent 25%, rgba(255,244,204,0.45) 48%, transparent 70%)",
                }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Interactive Cue */}
      <motion.div
        animate={{ opacity: isOpening ? 0 : 1, y: isOpening ? 16 : 0 }}
        transition={{ duration: 0.45 }}
        className="mt-8 sm:mt-10 flex flex-col items-center gap-2 relative z-10"
      >
        <motion.button
          type="button"
          onClick={handleOpen}
          animate={{ opacity: [0.7, 1, 0.7] }}
          transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
          className="px-7 py-2.5 rounded-full border border-[#F4E0A3]/75 gold-shimmer text-[#2D040C] font-[family-name:var(--font-serif)] font-semibold italic text-base sm:text-lg tracking-wide shadow-[0_10px_30px_rgba(201,161,74,0.35)] hover:brightness-105 transition-all cursor-pointer"
        >
          Tap the book to open
        </motion.button>
      </motion.div>
    </motion.div>
  );
}
