import React, { useEffect, useState, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { CalendarPlus, Download } from "lucide-react";
import { GoldDivider, PaperFlowerCorner } from "./RoyalOrnaments";
import { WEDDING_DATA } from "../data/weddingData";

function getTimeLeft() {
  const target = new Date(WEDDING_DATA.wedding.isoDate).getTime();
  const diff = Math.max(0, Math.floor((target - Date.now()) / 1000));
  return {
    days: Math.floor(diff / 86400),
    hours: Math.floor((diff % 86400) / 3600),
    minutes: Math.floor((diff % 3600) / 60),
    seconds: diff % 60,
  };
}

export default function CountdownSection() {
  const [time, setTime] = useState(getTimeLeft);
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const contentY = useTransform(scrollYProgress, [0, 1], [32, -32]);
  const flowersY = useTransform(scrollYProgress, [0, 1], [-45, 45]);

  useEffect(() => {
    const id = setInterval(() => setTime(getTimeLeft()), 1000);
    return () => clearInterval(id);
  }, []);

  const downloadIcs = () => {
    const ics = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//Shubham & Sara Wedding//EN",
      "BEGIN:VEVENT",
      "DTSTART:20270202T061800Z",
      "DTEND:20270202T093000Z",
      "SUMMARY:Shubham & Sara Wedding",
      "LOCATION:Banquet Hall, Silver Star, Amravati, Maharashtra",
      "DESCRIPTION:Wedding celebration of Dr. Shubham and Dr. Sara. Shubh Muhurat at 11:48 AM.",
      "END:VEVENT",
      "END:VCALENDAR",
    ].join("\r\n");

    const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "Shubham-and-Sara-Wedding.ics";
    a.click();
    URL.revokeObjectURL(url);
  };

  const units = [
    { label: "Days", value: String(time.days) },
    { label: "Hours", value: String(time.hours).padStart(2, "0") },
    { label: "Mins", value: String(time.minutes).padStart(2, "0") },
    { label: "Secs", value: String(time.seconds).padStart(2, "0") },
  ];

  return (
    <section
      ref={sectionRef}
      id="countdown"
      className="relative py-24 px-5 flex flex-col items-center justify-center overflow-hidden bg-champagne-silk"
    >
      <motion.div style={{ y: flowersY }} className="pointer-events-none absolute inset-0">
        <PaperFlowerCorner position="bl" />
        <PaperFlowerCorner position="br" />
      </motion.div>

      <motion.div
        style={{ y: contentY }}
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.8 }}
        className="relative z-10 w-full max-w-[480px] text-center flex flex-col items-center"
      >
        <p className="font-[family-name:var(--font-sans)] text-[11px] uppercase tracking-[0.28em] text-[#A37B2C]">
          Until We Say Forever
        </p>
        <h2 className="mt-2 font-[family-name:var(--font-display)] text-3xl sm:text-4xl font-bold text-[#4A0917]">
          Counting Down
        </h2>
        <GoldDivider className="my-5" />

        {/* 4 Ornate Royal Tiles */}
        <div className="grid grid-cols-4 gap-2 sm:gap-4 w-full mt-2">
          {units.map((u) => (
            <div
              key={u.label}
              className="relative rounded-2xl p-[1.5px] bg-gradient-to-b from-[#F4E0A3] via-[#C9A14A] to-[#8A621A] shadow-[0_14px_30px_rgba(58,7,18,0.22)]"
            >
              <div className="rounded-[14.5px] velvet-bg py-3.5 sm:py-5 px-1 flex flex-col items-center justify-center">
                <span className="font-[family-name:var(--font-display)] text-xl sm:text-4xl font-bold gold-foil-text tabular-nums leading-none">
                  {u.value}
                </span>
                <span className="mt-2 font-[family-name:var(--font-sans)] text-[9px] sm:text-[10px] uppercase tracking-[0.22em] text-[#F4E0A3]/80">
                  {u.label}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Calendar Action Buttons */}
        <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
          <a
            href={WEDDING_DATA.wedding.calendarUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full gold-shimmer text-[#2D040C] font-[family-name:var(--font-sans)] text-xs font-semibold uppercase tracking-[0.16em] shadow-[0_10px_26px_rgba(163,123,44,0.35)] hover:brightness-105 transition-all"
          >
            <CalendarPlus className="w-4 h-4" />
            Add to Calendar
          </a>

          <button
            type="button"
            onClick={downloadIcs}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-[#C9A14A] bg-[#FFFDF9]/80 text-[#4A0917] font-[family-name:var(--font-sans)] text-xs font-semibold uppercase tracking-[0.14em] hover:bg-[#4A0917] hover:text-[#F4E0A3] transition-colors cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            Save .ICS
          </button>
        </div>
      </motion.div>
    </section>
  );
}
