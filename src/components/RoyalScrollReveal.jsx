import React, { useRef } from "react";
import { motion, useScroll, useTransform, useSpring, easeInOut } from "framer-motion";
import { Sparkles } from "lucide-react";
import {
  GoldDivider,
  PaperFlowerCorner,
  MandalaWatermark,
} from "./RoyalOrnaments";
import { WEDDING_DATA } from "../data/weddingData";

export default function RoyalScrollReveal() {
  const sectionRef = useRef(null);
  const doorRef = useRef(null);

  // Subtle background parallax across the section
  const { scrollYProgress: sectionProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const mandalaY = useTransform(sectionProgress, [0, 1], [-60, 60]);
  const mandalaRot = useTransform(sectionProgress, [0, 1], [-18, 24]);
  const flowerY = useTransform(sectionProgress, [0, 1], [50, -50]);

  // Door scroll choreography: begins parting as doors enter view,
  // and swings fully wide open right as the doors reach the center of the viewport!
  const { scrollYProgress: rawDoorProgress } = useScroll({
    target: doorRef,
    offset: ["start 92%", "center 52%"],
  });

  const smoothDoor = useSpring(rawDoorProgress, {
    stiffness: 65,
    damping: 26,
    mass: 0.8,
  });

  const leftDoorRotate = useTransform(smoothDoor, [0.12, 0.96], [0, -118], {
    ease: easeInOut,
  });
  const rightDoorRotate = useTransform(smoothDoor, [0.12, 0.96], [0, 118], {
    ease: easeInOut,
  });
  const sealOpacity = useTransform(smoothDoor, [0.08, 0.34], [1, 0], {
    ease: easeInOut,
  });
  const sealScale = useTransform(smoothDoor, [0.08, 0.34], [1, 1.24], {
    ease: easeInOut,
  });
  const contentOpacity = useTransform(smoothDoor, [0.28, 0.88], [0.12, 1], {
    ease: easeInOut,
  });
  const contentScale = useTransform(smoothDoor, [0.28, 0.96], [0.9, 1], {
    ease: easeInOut,
  });
  const haloOpacity = useTransform(smoothDoor, [0.18, 0.96], [0.22, 0.85], {
    ease: easeInOut,
  });

  return (
    <section
      ref={sectionRef}
      id="save-the-date"
      className="relative min-h-[100svh] flex flex-col items-center justify-center px-4 sm:px-5 py-20 sm:py-28 overflow-hidden bg-royal-damask"
    >
      {/* Parallax rotating golden mandala */}
      <motion.div
        style={{ y: mandalaY, rotate: mandalaRot }}
        className="pointer-events-none absolute flex items-center justify-center"
      >
        <MandalaWatermark className="w-[540px] h-[540px] sm:w-[720px] sm:h-[720px] text-[#DFBC68]/[0.09]" />
      </motion.div>

      <motion.div
        style={{ y: flowerY }}
        className="pointer-events-none absolute inset-0"
      >
        <PaperFlowerCorner position="tl" className="opacity-35" />
        <PaperFlowerCorner position="tr" className="opacity-35" />
      </motion.div>

      <div className="relative z-10 w-full max-w-[440px] flex flex-col items-center text-center">
        <p className="font-[family-name:var(--font-sans)] text-[11px] uppercase tracking-[0.28em] text-[#F4E0A3]/80">
          Mark the Auspicious Day
        </p>
        <h2 className="mt-2 font-[family-name:var(--font-display)] text-3xl sm:text-4xl font-bold gold-foil-text">
          Save the Date
        </h2>
        <p className="mt-1 font-[family-name:var(--font-serif)] italic text-lg text-[#F4E0A3]/85">
          The Royal Muhurat
        </p>

        {/* Tall Monumental 3D Jharokha Palace Gates */}
        <div
          ref={doorRef}
          className="mt-8 sm:mt-10 relative w-full max-w-[336px] sm:max-w-[416px] select-none"
        >
          {/* Warm golden sanctum glow intensifying as doors swing open */}
          <motion.div
            style={{ opacity: haloOpacity }}
            className="pointer-events-none absolute -inset-8 rounded-t-[220px] blur-3xl"
            aria-hidden="true"
          >
            <div
              className="w-full h-full rounded-t-[220px]"
              style={{
                background:
                  "radial-gradient(circle at 50% 45%, rgba(255,235,165,0.68) 0%, rgba(201,161,74,0.22) 55%, transparent 78%)",
              }}
            />
          </motion.div>

          {/* Outer Sculpted Gold Palace Arch */}
          <div className="relative rounded-t-[208px] rounded-b-[20px] p-[5px] bg-gradient-to-b from-[#FFF0BC] via-[#C9A14A] to-[#7C5716] shadow-[0_32px_80px_rgba(10,1,3,0.7)]">
            {/* Crown Finial Spire */}
            <div className="pointer-events-none absolute -top-5 left-1/2 -translate-x-1/2 z-30 flex flex-col items-center">
              <div className="w-3.5 h-3.5 rounded-full bg-gradient-to-b from-[#FFF4CC] to-[#C9A14A] shadow-[0_0_14px_rgba(255,244,204,0.9)]" />
              <div className="w-6 h-3 -mt-0.5 rounded-t-full bg-gradient-to-b from-[#F4E0A3] to-[#9A7428] border border-[#FFF4CC]/60" />
            </div>

            {/* Tall 3D Perspective Chamber */}
            <div
              className="relative h-[465px] sm:h-[565px] rounded-t-[203px] rounded-b-[15px] overflow-hidden bg-[#24040A]"
              style={{ perspective: "1500px" }}
            >
              {/* INNER SANCTUM — Illuminated Wedding Date & Venue */}
              <div
                className="absolute inset-0 flex flex-col items-center justify-center px-7 pt-16 pb-10 text-center"
                style={{
                  background:
                    "radial-gradient(circle at 50% 35%, #FFFDF8 0%, #FAF0E2 58%, #ECD2B8 100%)",
                }}
              >
                <div className="pointer-events-none absolute inset-3.5 rounded-t-[190px] rounded-b-[10px] border-2 border-double border-[#C9A14A]/70" />

                <motion.div
                  style={{ opacity: contentOpacity, scale: contentScale }}
                  className="relative z-10 flex flex-col items-center"
                >
                  <p className="font-[family-name:var(--font-hindi)] text-[#A37B2C] text-2xl tracking-wider">
                    {WEDDING_DATA.wedding.muhuratLabel}
                  </p>

                  <GoldDivider className="my-4 max-w-[140px]" />

                  <p className="font-[family-name:var(--font-sans)] text-[12px] font-bold uppercase tracking-[0.28em] text-[#6B1124]/75">
                    {WEDDING_DATA.wedding.day}
                  </p>

                  <h3 className="mt-2 font-[family-name:var(--font-display)] text-3xl sm:text-4xl font-bold text-[#4A0917] leading-tight">
                    2 February
                    <span className="block text-2xl sm:text-3xl text-[#A37B2C] mt-1">
                      2027
                    </span>
                  </h3>

                  <div className="mt-4 px-5 py-2 rounded-full bg-[#4A0917] text-[#F4E0A3] font-[family-name:var(--font-sans)] text-xs font-semibold uppercase tracking-[0.22em] shadow-md">
                    {WEDDING_DATA.wedding.timeDisplay}
                  </div>

                  <GoldDivider className="my-5 max-w-[140px]" />

                  <p className="font-[family-name:var(--font-serif)] text-2xl font-semibold text-[#4A0917]">
                    {WEDDING_DATA.wedding.venueShort}
                  </p>
                  <p className="mt-0.5 font-semibold font-[family-name:var(--font-serif)] text-2xl text-[#6B1124]/80">
                    {WEDDING_DATA.wedding.city}
                  </p>

                  <div className="mt-5 inline-flex items-center gap-1.5 text-[12px] font-[family-name:var(--font-sans)] uppercase tracking-[0.22em] text-[#A37B2C]">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Auspicious Wedding Muhurat</span>
                  </div>
                </motion.div>
              </div>

              {/* LEFT TALL 3D PALACE DOOR */}
              <motion.div
                style={{
                  rotateY: leftDoorRotate,
                  transformOrigin: "left center",
                  transformStyle: "preserve-3d",
                }}
                className="pointer-events-none absolute inset-y-0 left-0 w-1/2 z-20"
              >
                <div
                  className="w-full h-full border-r border-[#DFBC68]/80 relative overflow-hidden shadow-[inset_-14px_0_28px_rgba(0,0,0,0.5)]"
                  style={{
                    background:
                      "linear-gradient(160deg, #6A1023 0%, #440815 55%, #26030A 100%)",
                  }}
                >
                  {/* Carved Royal Arch Inlay Panels */}
                  <div className="absolute inset-3.5 right-2.5 rounded-tl-[185px] rounded-bl-[8px] border border-[#DFBC68]/55 flex flex-col justify-between p-3.5">
                    <div className="h-32 rounded-tl-[165px] border border-[#DFBC68]/35 bg-[#DFBC68]/[0.06]" />
                    <div className="flex-1 my-3 border border-[#DFBC68]/35 bg-[#DFBC68]/[0.04] flex items-center justify-center">
                      <svg
                        viewBox="0 0 60 150"
                        className="w-full h-full p-2.5 text-[#DFBC68]/45"
                        fill="none"
                      >
                        <path
                          d="M30 10 L52 75 L30 140 L8 75 Z"
                          stroke="currentColor"
                          strokeWidth="1.2"
                        />
                        <path
                          d="M30 28 L42 75 L30 122 L18 75 Z"
                          stroke="currentColor"
                          strokeWidth="0.9"
                        />
                        <circle
                          cx="30"
                          cy="75"
                          r="6"
                          stroke="currentColor"
                          strokeWidth="1.2"
                        />
                      </svg>
                    </div>
                    <div className="h-20 border border-[#DFBC68]/35 bg-[#DFBC68]/[0.06]" />
                  </div>
                  {/* Antique Brass Door Pull */}
                  <div className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 rounded-full border-2 border-[#F4E0A3] bg-[#3A0712] shadow-[0_0_10px_rgba(244,224,163,0.45)]" />
                </div>
              </motion.div>

              {/* RIGHT TALL 3D PALACE DOOR */}
              <motion.div
                style={{
                  rotateY: rightDoorRotate,
                  transformOrigin: "right center",
                  transformStyle: "preserve-3d",
                }}
                className="pointer-events-none absolute inset-y-0 right-0 w-1/2 z-20"
              >
                <div
                  className="w-full h-full border-l border-[#DFBC68]/80 relative overflow-hidden shadow-[inset_14px_0_28px_rgba(0,0,0,0.5)]"
                  style={{
                    background:
                      "linear-gradient(200deg, #6A1023 0%, #440815 55%, #26030A 100%)",
                  }}
                >
                  {/* Carved Royal Arch Inlay Panels */}
                  <div className="absolute inset-3.5 left-2.5 rounded-tr-[185px] rounded-br-[8px] border border-[#DFBC68]/55 flex flex-col justify-between p-3.5">
                    <div className="h-32 rounded-tr-[165px] border border-[#DFBC68]/35 bg-[#DFBC68]/[0.06]" />
                    <div className="flex-1 my-3 border border-[#DFBC68]/35 bg-[#DFBC68]/[0.04] flex items-center justify-center">
                      <svg
                        viewBox="0 0 60 150"
                        className="w-full h-full p-2.5 text-[#DFBC68]/45"
                        fill="none"
                      >
                        <path
                          d="M30 10 L52 75 L30 140 L8 75 Z"
                          stroke="currentColor"
                          strokeWidth="1.2"
                        />
                        <path
                          d="M30 28 L42 75 L30 122 L18 75 Z"
                          stroke="currentColor"
                          strokeWidth="0.9"
                        />
                        <circle
                          cx="30"
                          cy="75"
                          r="6"
                          stroke="currentColor"
                          strokeWidth="1.2"
                        />
                      </svg>
                    </div>
                    <div className="h-20 border border-[#DFBC68]/35 bg-[#DFBC68]/[0.06]" />
                  </div>
                  {/* Antique Brass Door Pull */}
                  <div className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 rounded-full border-2 border-[#F4E0A3] bg-[#3A0712] shadow-[0_0_10px_rgba(244,224,163,0.45)]" />
                </div>
              </motion.div>

              {/* CENTER EMBOSSED GOLDEN SEAL — Dissolves smoothly as doors begin parting */}
              <motion.div
                style={{ opacity: sealOpacity, scale: sealScale }}
                className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-30"
                aria-hidden="true"
              >
                <div
                  className="w-24 h-24 rounded-full flex items-center justify-center shadow-[0_12px_30px_rgba(0,0,0,0.65),inset_0_2px_6px_rgba(255,244,204,0.65)] border-2 border-[#F4E0A3]"
                  style={{
                    background:
                      "radial-gradient(circle at 35% 30%, #FFF0BC 0%, #DFBC68 42%, #9A7428 82%, #6E4D12 100%)",
                  }}
                >
                  <div className="w-[74px] h-[74px] rounded-full border border-[#520B1A]/45 bg-gradient-to-br from-[#F4E0A3]/40 to-[#8A621A]/40 flex items-center justify-center shadow-inner">
                    <span className="font-[family-name:var(--font-display)] text-lg font-bold text-[#3A0712] tracking-wider">
                      S &amp; S
                    </span>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
