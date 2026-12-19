import React, { useState, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  MapPin,
  Navigation,
  Copy,
  Check,
  BookOpen,
  Sparkles,
} from "lucide-react";
import { GaneshEmblem, GoldDivider } from "./RoyalOrnaments";
import { WEDDING_DATA } from "../data/weddingData";

export default function ReceptionVenueSection({ onReplayBook }) {
  const [activeVenue, setActiveVenue] = useState("reception"); // 'reception' | 'wedding'
  const [copied, setCopied] = useState(false);
  const { reception, couple, wedding } = WEDDING_DATA;
  const sectionRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);
  const cardY = useTransform(scrollYProgress, [0, 1], [36, -24]);

  const currentVenue =
    activeVenue === "reception"
      ? {
          badge: "Kanyadan Lawn · Nashik",
          title: reception.venueName,
          line2: reception.venueLine2,
          city: reception.city,
          fullAddress: reception.fullAddress,
          mapsUrl: reception.mapsUrl,
        }
      : {
          badge: "Silver Star · Amravati",
          title: "Silver Star",
          line2: "Banquet Hall & Terrace Lawns",
          city: "Amravati, Maharashtra",
          fullAddress: wedding.fullAddress,
          mapsUrl: wedding.mapsUrl,
        };

  const handleSwitchVenue = (key) => {
    setActiveVenue(key);
    setCopied(false);
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(currentVenue.fullAddress);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = currentVenue.fullAddress;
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
      id="reception-venue"
      className="relative pt-20 sm:pt-32 pb-28 sm:pb-24 px-4 sm:px-5 flex flex-col items-center justify-center overflow-hidden"
    >
      {/* Parallax Indian Royal Palace Courtyard Background with Slight Cinematic Blur */}
      <div
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
        aria-hidden="true"
      >
        <motion.div
          style={{ y: bgY }}
          className="absolute -inset-y-20 inset-x-0"
        >
          <img
            src="/image/royal-palace-bg.jpg"
            alt=""
            className="w-full h-full object-cover object-center blur-[2.5px] scale-105 brightness-[0.75] saturate-[1.08]"
            loading="lazy"
            decoding="async"
          />
        </motion.div>
        <div className="absolute inset-0 bg-[#24040A]/45" />
      </div>

      {/* Unified Grand Reception & Venue Concierge Suite */}
      <motion.div
        style={{ y: cardY }}
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 w-full max-w-[740px]"
      >
        {/* Outer Gold Foil Frame */}
        <div className="rounded-[30px] p-[2px] bg-gradient-to-b from-[#FFF0BC]/90 via-[#C9A14A]/80 to-[#8A621A]/85 shadow-[0_32px_80px_rgba(10,1,3,0.65)]">
          <div className="relative rounded-[28px] bg-[#29050D]/74 backdrop-blur-md px-5 sm:px-11 py-8 sm:py-12 text-center overflow-hidden">
            {/* Subtle Inner Gold Architectural Hairline */}
            <div className="pointer-events-none absolute inset-3.5 rounded-[20px] border border-[#DFBC68]/35" />

            {/* PART 1: GRAND RECEPTION INVITATION */}
            <div className="relative z-10 flex flex-col items-center">
              <GaneshEmblem className="w-14 h-14 drop-shadow-[0_0_18px_rgba(223,188,104,0.35)]" />

              <p className="mt-3 font-[family-name:var(--font-hindi)] text-[#F4E0A3] text-base sm:text-lg tracking-wider">
                {reception.invocation}
              </p>

              <p className="mt-3 font-[family-name:var(--font-sans)] text-[10px] uppercase tracking-[0.3em] text-[#F4E0A3]/75">
                An Evening of Royal Celebrations
              </p>

              <h2 className="mt-1.5 font-[family-name:var(--font-display)] text-3xl sm:text-5xl font-bold gold-foil-text drop-shadow-[0_4px_18px_rgba(0,0,0,0.4)]">
                {reception.title}
              </h2>

              <GoldDivider className="my-5 max-w-[200px]" />

              <p className="font-[family-name:var(--font-display)] text-xl sm:text-2xl text-[#FFF6E5]">
                {couple.groom.name}{" "}
                <span className="font-[family-name:var(--font-script)] text-3xl sm:text-4xl text-[#DFBC68] mx-1">
                  &amp;
                </span>{" "}
                {couple.bride.name}
              </p>

              <p className="mt-2.5 font-[family-name:var(--font-serif)] italic text-lg sm:text-xl text-[#F8E8E6]/90 max-w-md leading-relaxed">
                {reception.inviteLine}
              </p>

              {/* Reception Date, Time & Venue Pill */}
              <div className="mt-6 flex flex-col items-center gap-2">
                <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#1C0207]/70 border border-[#DFBC68]/55 shadow-inner">
                  <Sparkles className="w-3.5 h-3.5 text-[#F4E0A3] shrink-0" />
                  <span className="font-[family-name:var(--font-sans)] text-[11px] uppercase tracking-[0.18em] text-[#F4E0A3]">
                    {reception.dateNote}
                  </span>
                </div>
                <p className="mt-1 font-[family-name:var(--font-serif)] text-lg text-[#FFF6E5]/95">
                  {reception.venueName}
                </p>
                <p className="font-[family-name:var(--font-serif)] italic text-base text-[#F4E0A3]/80">
                  {reception.venueLine2}, {reception.city}
                </p>
              </div>
            </div>

            {/* ORNATE BRIDGE DIVIDER BETWEEN RECEPTION & LOCATION */}
            <div className="relative z-10 my-8 flex items-center gap-4">
              <div className="h-[1px] flex-1 bg-gradient-to-r from-transparent via-[#DFBC68]/45 to-[#DFBC68]/70" />
              <span className="font-[family-name:var(--font-sans)] text-[10px] uppercase tracking-[0.28em] text-[#F4E0A3]/80">
                Venues &amp; Directions
              </span>
              <div className="h-[1px] flex-1 bg-gradient-to-l from-transparent via-[#DFBC68]/45 to-[#DFBC68]/70" />
            </div>

            {/* Venue Switcher Tabs (Reception Nashik / Wedding Amravati) */}
            <div className="relative z-10 mb-6 inline-flex p-1 rounded-full bg-[#1C0207]/70 border border-[#DFBC68]/45">
              <button
                type="button"
                onClick={() => handleSwitchVenue("reception")}
                className={`px-4 py-2 rounded-full font-[family-name:var(--font-sans)] text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.16em] transition-all cursor-pointer ${
                  activeVenue === "reception"
                    ? "gold-shimmer text-[#2D040C] shadow-md"
                    : "text-[#F4E0A3]/80 hover:text-[#FFF4CC]"
                }`}
              >
                Reception · Nashik
              </button>
              <button
                type="button"
                onClick={() => handleSwitchVenue("wedding")}
                className={`px-4 py-2 rounded-full font-[family-name:var(--font-sans)] text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.16em] transition-all cursor-pointer ${
                  activeVenue === "wedding"
                    ? "gold-shimmer text-[#2D040C] shadow-md"
                    : "text-[#F4E0A3]/80 hover:text-[#FFF4CC]"
                }`}
              >
                Wedding · Amravati
              </button>
            </div>

            {/* PART 2: HOW TO REACH (CONCIERGE MAP + ACTIONS) */}
            <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-6 items-center text-center md:text-left">
              {/* Stylised Gold-on-Velvet Architectural Map Preview */}
              <div className="rounded-[20px] p-[1.5px] bg-gradient-to-b from-[#F4E0A3]/80 via-[#C9A14A]/50 to-[#8A621A]/75 shadow-[0_14px_34px_rgba(0,0,0,0.45)]">
                <div className="relative h-52 rounded-[18.5px] overflow-hidden bg-[#3B0814]/90">
                  <svg
                    viewBox="0 0 400 220"
                    className="absolute inset-0 w-full h-full"
                    preserveAspectRatio="xMidYMid slice"
                    aria-hidden="true"
                  >
                    <rect
                      x="20"
                      y="20"
                      width="95"
                      height="65"
                      rx="10"
                      fill="#DFBC68"
                      opacity="0.08"
                    />
                    <rect
                      x="285"
                      y="128"
                      width="95"
                      height="70"
                      rx="10"
                      fill="#DFBC68"
                      opacity="0.08"
                    />
                    <rect
                      x="135"
                      y="135"
                      width="120"
                      height="65"
                      rx="10"
                      fill="#F4E0A3"
                      opacity="0.06"
                    />
                    <path
                      d="M0 112 H400"
                      stroke="#DFBC68"
                      strokeOpacity="0.28"
                      strokeWidth="12"
                    />
                    <path
                      d="M0 112 H400"
                      stroke="#FFF0BC"
                      strokeOpacity="0.45"
                      strokeWidth="1"
                      strokeDasharray="6 6"
                    />
                    <path
                      d="M200 0 V220"
                      stroke="#DFBC68"
                      strokeOpacity="0.26"
                      strokeWidth="10"
                    />
                    <path
                      d="M-10 195 L320 0"
                      stroke="#DFBC68"
                      strokeOpacity="0.18"
                      strokeWidth="7"
                    />
                    <path
                      d="M90 0 L145 220"
                      stroke="#DFBC68"
                      strokeOpacity="0.16"
                      strokeWidth="5"
                    />
                    <path
                      d="M295 0 L265 220"
                      stroke="#DFBC68"
                      strokeOpacity="0.16"
                      strokeWidth="5"
                    />
                    <g
                      transform="translate(352, 40)"
                      opacity="0.55"
                      stroke="#F4E0A3"
                      strokeWidth="1.1"
                    >
                      <circle cx="0" cy="0" r="15" fill="none" />
                      <path d="M0 -12 L3 0 L0 12 L-3 0 Z" fill="#DFBC68" />
                      <path d="M-12 0 L0 -3 L12 0 L0 3 Z" fill="none" />
                    </g>
                  </svg>

                  {/* Pulsing Golden Location Beacon */}
                  <div className="absolute left-1/2 top-[48%] -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
                    <div className="relative flex items-center justify-center">
                      <span className="absolute w-16 h-16 rounded-full bg-[#F4E0A3]/30 animate-ping" />
                      <span className="absolute w-11 h-11 rounded-full bg-[#DFBC68]/25" />
                      <div className="relative w-11 h-11 rounded-full gold-shimmer border-2 border-[#FFF4CC] shadow-[0_8px_22px_rgba(0,0,0,0.55)] flex items-center justify-center">
                        <MapPin className="w-5 h-5 text-[#2D040C]" />
                      </div>
                    </div>
                    <div className="mt-2 px-3.5 py-1 rounded-full bg-[#1F0309]/90 border border-[#DFBC68]/70 shadow-md whitespace-nowrap">
                      <span className="font-[family-name:var(--font-sans)] text-[10px] font-semibold tracking-wider uppercase text-[#F4E0A3]">
                        {currentVenue.badge}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Venue Address & Directions Actions */}
              <div className="flex flex-col items-center md:items-start">
                <p className="font-[family-name:var(--font-sans)] text-[10px] uppercase tracking-[0.26em] text-[#F4E0A3]/75">
                  How to Reach
                </p>
                <h3 className="mt-1 font-[family-name:var(--font-display)] text-xl sm:text-2xl font-bold text-[#FFF6E5] leading-snug">
                  {currentVenue.title}
                </h3>
                <p className="mt-1 font-[family-name:var(--font-serif)] text-lg text-[#F8E8E6]/90">
                  {currentVenue.line2}
                </p>
                <p className="font-[family-name:var(--font-serif)] italic text-base text-[#F4E0A3]/80">
                  {currentVenue.city}
                </p>

                <div className="mt-6 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center justify-center md:justify-start gap-3 w-full">
                  <a
                    href={currentVenue.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-5 py-3.5 sm:py-3 rounded-full gold-shimmer text-[#2D040C] font-[family-name:var(--font-sans)] text-xs font-semibold uppercase tracking-[0.16em] shadow-[0_10px_26px_rgba(201,161,74,0.35)] hover:brightness-105 transition-all"
                  >
                    <Navigation className="w-4 h-4" />
                    Get Directions
                  </a>

                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex items-center justify-center gap-2 px-5 py-3.5 sm:py-3 rounded-full border border-[#DFBC68]/65 bg-[#1C0207]/55 text-[#F4E0A3] font-[family-name:var(--font-sans)] text-xs font-semibold uppercase tracking-[0.14em] hover:bg-[#DFBC68] hover:text-[#24040A] transition-colors cursor-pointer"
                  >
                    {copied ? (
                      <Check className="w-4 h-4 text-emerald-400" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                    {copied ? "Copied" : "Copy Address"}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Royal Family Sign-Off Footer */}
        <footer className="mt-14 flex flex-col items-center text-center">
          <p className="font-[family-name:var(--font-serif)] italic text-lg text-[#F4E0A3]/90">
            With love &amp; blessings
          </p>
          <p className="mt-1 font-[family-name:var(--font-display)] text-xl sm:text-2xl font-bold gold-foil-text">
            {couple.familiesSignOff}
          </p>

          {onReplayBook && (
            <button
              type="button"
              onClick={onReplayBook}
              className="mt-6 inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#DFBC68]/35 bg-[#1C0207]/45 backdrop-blur-sm text-[11px] font-[family-name:var(--font-sans)] uppercase tracking-[0.2em] text-[#F4E0A3]/80 hover:text-[#FFF4CC] hover:border-[#DFBC68]/75 transition-colors cursor-pointer"
            >
              <BookOpen className="w-3.5 h-3.5 text-[#DFBC68]" />
              Replay Royal Book Opening
            </button>
          )}
        </footer>
      </motion.div>
    </section>
  );
}
