import React, { useState, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { MapPin, Navigation, Copy, Check, BookOpen } from "lucide-react";
import { GoldDivider, PaperFlowerCorner } from "./RoyalOrnaments";
import { WEDDING_DATA } from "../data/weddingData";

export default function VenueMapSection({ onReplayBook }) {
  const [copied, setCopied] = useState(false);
  const { wedding, couple } = WEDDING_DATA;
  const sectionRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const mapY = useTransform(scrollYProgress, [0, 1], [34, -26]);
  const flowersY = useTransform(scrollYProgress, [0, 1], [-40, 35]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(wedding.fullAddress);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = wedding.fullAddress;
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand("copy");
      } catch {
        // ignore fallback error
      }
      ta.remove();
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    }
  };

  return (
    <section
      ref={sectionRef}
      id="venue"
      className="relative pt-20 pb-28 px-5 flex flex-col items-center justify-center overflow-hidden royal-champagne-mist"
    >
      <motion.div
        style={{ y: flowersY }}
        className="pointer-events-none absolute inset-0"
      >
        <PaperFlowerCorner position="bl" />
        <PaperFlowerCorner position="br" />
      </motion.div>

      <motion.div
        style={{ y: mapY }}
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.8 }}
        className="relative z-10 w-full max-w-[420px] flex flex-col items-center text-center"
      >
        <p className="font-[family-name:var(--font-sans)] text-[11px] uppercase tracking-[0.28em] text-[#A37B2C]">
          Venue &amp; Directions
        </p>
        <h2 className="mt-2 font-[family-name:var(--font-display)] text-3xl sm:text-4xl font-bold text-[#4A0917]">
          How to Reach
        </h2>
        <GoldDivider className="my-5" />

        {/* Stylised Illustrated Royal Map Card */}
        <div className="w-full rounded-[24px] p-[2px] bg-gradient-to-b from-[#DFBC68] via-[#C9A14A]/65 to-[#DFBC68] royal-card-shadow">
          <div className="relative h-56 rounded-[22px] overflow-hidden bg-[#EFE4D4]">
            {/* Architectural Parchment Road Grid SVG */}
            <svg
              viewBox="0 0 400 220"
              className="absolute inset-0 w-full h-full"
              preserveAspectRatio="xMidYMid slice"
              aria-hidden="true"
            >
              {/* Soft green garden blocks */}
              <rect
                x="20"
                y="20"
                width="95"
                height="65"
                rx="10"
                fill="#DDE6D5"
                opacity="0.7"
              />
              <rect
                x="285"
                y="128"
                width="95"
                height="70"
                rx="10"
                fill="#DDE6D5"
                opacity="0.7"
              />
              <rect
                x="135"
                y="135"
                width="120"
                height="65"
                rx="10"
                fill="#E8D8C3"
                opacity="0.65"
              />
              {/* Subtle city roads */}
              <path d="M0 112 H400" stroke="#FFFBF4" strokeWidth="14" />
              <path
                d="M0 112 H400"
                stroke="#DFBC68"
                strokeWidth="1"
                strokeDasharray="6 6"
                opacity="0.7"
              />
              <path d="M200 0 V220" stroke="#FFFBF4" strokeWidth="12" />
              <path
                d="M-10 195 L320 0"
                stroke="#FFFBF4"
                strokeWidth="8"
                opacity="0.85"
              />
              <path
                d="M90 0 L145 220"
                stroke="#FFFBF4"
                strokeWidth="6"
                opacity="0.75"
              />
              <path
                d="M295 0 L265 220"
                stroke="#FFFBF4"
                strokeWidth="6"
                opacity="0.75"
              />
              {/* Compass rose watermark */}
              <g
                transform="translate(352, 42)"
                opacity="0.45"
                stroke="#8A621A"
                strokeWidth="1.2"
              >
                <circle cx="0" cy="0" r="16" fill="none" />
                <path d="M0 -13 L3 0 L0 13 L-3 0 Z" fill="#C9A14A" />
                <path d="M-13 0 L0 -3 L13 0 L0 3 Z" fill="none" />
              </g>
            </svg>

            {/* Pulsing Golden Location Pin */}
            <div className="absolute left-1/2 top-[48%] -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
              <div className="relative flex items-center justify-center">
                <span className="absolute w-16 h-16 rounded-full bg-[#C9A14A]/30 animate-ping" />
                <span className="absolute w-11 h-11 rounded-full bg-[#4A0917]/20" />
                <div className="relative w-11 h-11 rounded-full velvet-bg border-2 border-[#F4E0A3] shadow-[0_8px_20px_rgba(58,7,18,0.4)] flex items-center justify-center">
                  <MapPin className="w-5 h-5 text-[#F4E0A3]" />
                </div>
              </div>
              <div className="mt-2 px-3.5 py-1 rounded-full bg-[#FFFDF9]/95 border border-[#C9A14A]/70 shadow-md">
                <span className="font-[family-name:var(--font-sans)] text-[11px] font-semibold tracking-wide text-[#4A0917]">
                  Silver Star · Amravati
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Venue Address */}
        <div className="mt-7">
          <h3 className="font-[family-name:var(--font-display)] text-2xl font-bold text-[#4A0917]">
            Silver Star
          </h3>
          <p className="mt-1 font-[family-name:var(--font-serif)] text-lg text-[#6B1124]/85">
            Amravati, Maharashtra
          </p>
        </div>

        {/* Action Buttons */}
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <a
            href={wedding.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full gold-shimmer text-[#2D040C] font-[family-name:var(--font-sans)] text-xs font-semibold uppercase tracking-[0.16em] shadow-[0_10px_24px_rgba(163,123,44,0.34)] hover:brightness-105 transition-all"
          >
            <Navigation className="w-4 h-4" />
            Get Directions
          </a>

          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-[#C9A14A] bg-[#FFFDF9] text-[#4A0917] font-[family-name:var(--font-sans)] text-xs font-semibold uppercase tracking-[0.14em] hover:bg-[#4A0917] hover:text-[#F4E0A3] transition-colors cursor-pointer"
          >
            {copied ? (
              <Check className="w-4 h-4 text-emerald-600" />
            ) : (
              <Copy className="w-4 h-4" />
            )}
            {copied ? "Address Copied" : "Copy Address"}
          </button>
        </div>

        {/* Family Sign-off Footer */}
        <footer className="mt-16 pt-8 border-t border-[#C9A14A]/35 w-full flex flex-col items-center">
          <p className="font-[family-name:var(--font-serif)] italic text-lg text-[#A37B2C]">
            With love &amp; blessings
          </p>
          <p className="mt-1 font-[family-name:var(--font-display)] text-xl font-bold text-[#4A0917]">
            {couple.familiesSignOff}
          </p>

          {onReplayBook && (
            <button
              type="button"
              onClick={onReplayBook}
              className="mt-7 inline-flex items-center gap-2 text-xs font-[family-name:var(--font-sans)] uppercase tracking-[0.2em] text-[#6B1124]/65 hover:text-[#4A0917] transition-colors cursor-pointer"
            >
              <BookOpen className="w-3.5 h-3.5 text-[#C9A14A]" />
              Replay Royal Book Opening
            </button>
          )}
        </footer>
      </motion.div>
    </section>
  );
}
