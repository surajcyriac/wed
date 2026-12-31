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
import { assetUrl } from "../utils/assetPath";

function VenueCard({ venue, copied, onCopy }) {
  return (
    <div className="rounded-[22px] p-[1.5px] bg-gradient-to-b from-[#F4E0A3]/75 via-[#C9A14A]/45 to-[#8A621A]/75 shadow-[0_14px_34px_rgba(0,0,0,0.42)] flex flex-col">
      <div className="h-full rounded-[20.5px] bg-[#1F0309]/80 p-4 sm:p-5 flex flex-col text-center">
        {/* Stylised Gold-on-Velvet Mini Map */}
        <div className="relative h-36 rounded-[14px] overflow-hidden bg-[#3B0814]/90 border border-[#DFBC68]/35">
          <svg
            viewBox="0 0 400 180"
            className="absolute inset-0 w-full h-full"
            preserveAspectRatio="xMidYMid slice"
            aria-hidden="true"
          >
            <rect
              x="18"
              y="16"
              width="85"
              height="52"
              rx="8"
              fill="#DFBC68"
              opacity="0.08"
            />
            <rect
              x="290"
              y="105"
              width="88"
              height="55"
              rx="8"
              fill="#DFBC68"
              opacity="0.08"
            />
            <path
              d="M0 92 H400"
              stroke="#DFBC68"
              strokeOpacity="0.26"
              strokeWidth="10"
            />
            <path
              d="M0 92 H400"
              stroke="#FFF0BC"
              strokeOpacity="0.4"
              strokeWidth="1"
              strokeDasharray="5 5"
            />
            <path
              d="M200 0 V180"
              stroke="#DFBC68"
              strokeOpacity="0.24"
              strokeWidth="8"
            />
            <path
              d="M-10 165 L310 0"
              stroke="#DFBC68"
              strokeOpacity="0.16"
              strokeWidth="6"
            />
          </svg>

          {/* Pulsing Golden Location Beacon */}
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
            <div className="relative flex items-center justify-center">
              <span className="absolute w-14 h-14 rounded-full bg-[#F4E0A3]/25 animate-ping" />
              <div className="relative w-9 h-9 rounded-full gold-shimmer border-2 border-[#FFF4CC] shadow-[0_6px_18px_rgba(0,0,0,0.55)] flex items-center justify-center">
                <MapPin className="w-4 h-4 text-[#2D040C]" />
              </div>
            </div>
            <span className="mt-1.5 px-3 py-0.5 rounded-full bg-[#180207]/90 border border-[#DFBC68]/65 font-[family-name:var(--font-sans)] text-[9.5px] font-semibold tracking-wider uppercase text-[#F4E0A3] whitespace-nowrap">
              {venue.badge}
            </span>
          </div>
        </div>

        {/* Venue Details */}
        <div className="mt-4 flex-1 flex flex-col items-center">
          <span className="font-[family-name:var(--font-sans)] text-[10px] uppercase tracking-[0.24em] text-[#DFBC68]">
            {venue.tag}
          </span>
          <h3 className="mt-1 font-[family-name:var(--font-display)] text-lg sm:text-xl font-bold text-[#FFF6E5] leading-snug">
            {venue.title}
          </h3>
          <p className="mt-1 font-[family-name:var(--font-serif)] text-base text-[#F8E8E6]/90">
            {venue.line2}
          </p>
          <p className="font-[family-name:var(--font-serif)] italic text-sm text-[#F4E0A3]/80">
            {venue.city}
          </p>
          <p className="mt-2 font-[family-name:var(--font-sans)] text-[10px] uppercase tracking-[0.16em] text-[#F4E0A3]/70">
            {venue.dateTime}
          </p>

          {/* Actions */}
          <div className="mt-auto pt-5 flex flex-col sm:flex-row items-stretch justify-center gap-2.5 w-full">
            <a
              href={venue.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-3 sm:py-2.5 rounded-full gold-shimmer text-[#2D040C] font-[family-name:var(--font-sans)] text-[11px] font-semibold uppercase tracking-[0.14em] shadow-[0_8px_20px_rgba(201,161,74,0.3)] hover:brightness-105 transition-all"
            >
              <Navigation className="w-3.5 h-3.5 shrink-0" />
              Directions
            </a>

            <button
              type="button"
              onClick={onCopy}
              className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-3 sm:py-2.5 rounded-full border border-[#DFBC68]/60 bg-[#29050D]/70 text-[#F4E0A3] font-[family-name:var(--font-sans)] text-[11px] font-semibold uppercase tracking-[0.12em] hover:bg-[#DFBC68] hover:text-[#24040A] transition-colors cursor-pointer"
            >
              {copied ? (
                <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
              ) : (
                <Copy className="w-3.5 h-3.5 shrink-0" />
              )}
              {copied ? "Copied" : "Copy"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ReceptionVenueSection({ onReplayBook }) {
  const [copiedId, setCopiedId] = useState(null);
  const { reception, couple, wedding } = WEDDING_DATA;
  const sectionRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);
  const cardY = useTransform(scrollYProgress, [0, 1], [36, -24]);

  const venues = [
    {
      id: "wedding",
      tag: "Wedding Venue",
      badge: "Silver Star · Amravati",
      title: "Silver Star",
      line2: "Banquet Hall & Terrace Lawns",
      city: "Amravati, Maharashtra",
      dateTime: `${wedding.day}, ${wedding.dateDisplay} · ${wedding.timeDisplay}`,
      fullAddress: wedding.fullAddress,
      mapsUrl: wedding.mapsUrl,
    },
    {
      id: "reception",
      tag: "Reception Venue",
      badge: "Kanyadan Lawn · Nashik",
      title: reception.venueName,
      line2: reception.venueLine2,
      city: reception.city,
      dateTime: reception.dateNote,
      fullAddress: reception.fullAddress,
      mapsUrl: reception.mapsUrl,
    },
  ];

  const handleCopy = async (id, address) => {
    try {
      await navigator.clipboard.writeText(address);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = address;
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand("copy");
      } catch {
        // ignore
      }
      ta.remove();
    }
    setCopiedId(id);
    setTimeout(() => {
      setCopiedId((prev) => (prev === id ? null : prev));
    }, 2200);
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
            src={assetUrl("/image/royal-palace-bg.jpg")}
            alt=""
            className="w-full h-full object-cover object-center blur-[2.5px] scale-105 brightness-[0.75] saturate-[1.08]"
            loading="lazy"
            decoding="async"
          />
        </motion.div>
        <div className="absolute inset-0 bg-[#24040A]/45" />
      </div>

      {/* Unified Grand Reception & Dual Venues Concierge Suite */}
      <motion.div
        style={{ y: cardY }}
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.12 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 w-full max-w-[820px]"
      >
        {/* Outer Gold Foil Frame */}
        <div className="rounded-[30px] p-[2px] bg-gradient-to-b from-[#FFF0BC]/90 via-[#C9A14A]/80 to-[#8A621A]/85 shadow-[0_32px_80px_rgba(10,1,3,0.65)]">
          <div className="relative rounded-[28px] bg-[#29050D]/74 backdrop-blur-md px-5 sm:px-10 py-8 sm:py-12 text-center overflow-hidden">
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

              <div className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#1C0207]/70 border border-[#DFBC68]/55 shadow-inner">
                <Sparkles className="w-3.5 h-3.5 text-[#F4E0A3] shrink-0" />
                <span className="font-[family-name:var(--font-sans)] text-[11px] uppercase tracking-[0.18em] text-[#F4E0A3]">
                  {reception.dateNote}
                </span>
              </div>
            </div>

            {/* ORNATE BRIDGE DIVIDER */}
            <div className="relative z-10 my-9 flex items-center gap-4">
              <div className="h-[1px] flex-1 bg-gradient-to-r from-transparent via-[#DFBC68]/45 to-[#DFBC68]/70" />
              <span className="font-[family-name:var(--font-sans)] text-[10px] uppercase tracking-[0.28em] text-[#F4E0A3]/80">
                How to Reach · Both Venues
              </span>
              <div className="h-[1px] flex-1 bg-gradient-to-l from-transparent via-[#DFBC68]/45 to-[#DFBC68]/70" />
            </div>

            {/* PART 2: BOTH VENUES VISIBLE DIRECTLY (NO TOGGLE) */}
            <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-5">
              {venues.map((v) => (
                <VenueCard
                  key={v.id}
                  venue={v}
                  copied={copiedId === v.id}
                  onCopy={() => handleCopy(v.id, v.fullAddress)}
                />
              ))}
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
