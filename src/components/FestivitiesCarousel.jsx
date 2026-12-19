import React, { useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  Clock,
  MapPin,
  Calendar,
} from "lucide-react";
import { FestivityArtwork, GoldDivider, MandalaWatermark } from "./RoyalOrnaments";
import { WEDDING_DATA } from "../data/weddingData";

export default function FestivitiesCarousel() {
  const scrollerRef = useRef(null);
  const sectionRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const items = WEDDING_DATA.festivities;

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const mandalaY = useTransform(scrollYProgress, [0, 1], [-70, 70]);
  const mandalaRot = useTransform(scrollYProgress, [0, 1], [0, 48]);
  const trackY = useTransform(scrollYProgress, [0, 1], [28, -28]);

  const handleScroll = () => {
    const el = scrollerRef.current;
    if (!el) return;
    const maxScroll = el.scrollWidth - el.clientWidth;
    if (maxScroll <= 0) return;
    const idx = Math.round((el.scrollLeft / maxScroll) * (items.length - 1));
    setActiveIndex(Math.max(0, Math.min(items.length - 1, idx)));
  };

  const scrollToIndex = (index) => {
    const el = scrollerRef.current;
    if (!el) return;
    const clamped = Math.max(0, Math.min(items.length - 1, index));
    const card = el.children[clamped];
    if (card) {
      card.scrollIntoView({
        behavior: "smooth",
        inline: "center",
        block: "nearest",
      });
    }
  };

  return (
    <section
      ref={sectionRef}
      id="festivities"
      className="relative py-24 overflow-hidden bg-royal-damask"
    >
      <motion.div
        style={{ y: mandalaY, rotate: mandalaRot }}
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
      >
        <MandalaWatermark className="w-[540px] h-[540px] sm:w-[700px] sm:h-[700px] text-[#DFBC68]/[0.09]" />
      </motion.div>
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.8 }}
        className="text-center px-5"
      >
        <p className="font-[family-name:var(--font-sans)] text-[11px] uppercase tracking-[0.28em] text-[#F4E0A3]/80">
          Three Days of Celebration
        </p>
        <h2 className="mt-2 font-[family-name:var(--font-display)] text-3xl sm:text-4xl font-bold gold-foil-text">
          Wedding Festivities
        </h2>
        <GoldDivider className="my-4" />
        <p className="font-[family-name:var(--font-serif)] italic text-base text-[#F8E8E6]/80">
          Swipe to explore each ceremony →
        </p>
      </motion.div>

      {/* Carousel Track */}
      <motion.div style={{ y: trackY }} className="relative z-10 mt-8 max-w-[1100px] mx-auto">
        <div
          ref={scrollerRef}
          onScroll={handleScroll}
          className="flex gap-4 sm:gap-5 overflow-x-auto snap-x snap-mandatory no-scrollbar py-6 px-[9vw] sm:px-[calc(50%-175px)]"
        >
          {items.map((event) => (
            <article
              key={event.id}
              className="snap-center shrink-0 w-[82vw] max-w-[340px] sm:w-[350px] sm:max-w-none rounded-[26px] p-[2px] bg-gradient-to-b from-[#DFBC68] via-[#C9A14A]/50 to-[#DFBC68] royal-card-shadow"
            >
              <div
                className={`h-full rounded-[24px] bg-gradient-to-b ${event.accentBg} px-6 py-7 flex flex-col items-center text-center relative overflow-hidden`}
              >
                {/* Delicate corner arcs */}
                <div className="pointer-events-none absolute inset-3 rounded-[18px] border border-[#C9A14A]/25" />

                <FestivityArtwork type={event.id} />

                <h3 className="mt-4 font-[family-name:var(--font-display)] text-2xl font-bold text-[#4A0917]">
                  {event.title}
                </h3>
                <p className="font-[family-name:var(--font-serif)] italic text-sm text-[#A37B2C]">
                  {event.subtitle}
                </p>

                <div className="w-16 h-[1px] bg-[#C9A14A]/45 my-4" />

                <div className="space-y-2.5 text-sm sm:text-base text-[#4A0917]/90 w-full">
                  <div className="flex items-center justify-center gap-2 font-medium">
                    <Calendar className="w-4 h-4 text-[#C9A14A] shrink-0" />
                    <span>{event.date}</span>
                  </div>
                  <div className="flex items-center justify-center gap-2">
                    <Clock className="w-4 h-4 text-[#C9A14A] shrink-0" />
                    <span>{event.time}</span>
                  </div>
                  <div className="flex items-start justify-center gap-2 text-[#6B1124]/85">
                    <MapPin className="w-4 h-4 text-[#C9A14A] shrink-0 mt-1" />
                    <span>{event.venue}</span>
                  </div>
                </div>

                {/* Dress Code Pill with Colour Swatch */}
                <div className="mt-auto pt-6 w-full flex justify-center">
                  <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-[#FFFDF9]/90 border border-[#C9A14A]/55 shadow-sm">
                    <span
                      className="w-5 h-5 rounded-full border border-[#C9A14A] shrink-0 shadow-inner"
                      style={{
                        background: `linear-gradient(135deg, ${event.swatchColors[0]} 0%, ${event.swatchColors[1]} 100%)`,
                      }}
                      aria-hidden="true"
                    />
                    <span className="font-[family-name:var(--font-sans)] text-[11px] font-medium tracking-wide text-[#4A0917]">
                      {event.dressCode}
                    </span>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Navigation Arrows & Dots */}
        <div className="mt-2 flex items-center justify-center gap-5">
          <button
            type="button"
            onClick={() => scrollToIndex(activeIndex - 1)}
            disabled={activeIndex === 0}
            aria-label="Previous ceremony"
            className="w-11 h-11 sm:w-9 sm:h-9 rounded-full border border-[#DFBC68]/65 bg-[#24040A]/60 text-[#F4E0A3] flex items-center justify-center disabled:opacity-30 hover:bg-[#DFBC68] hover:text-[#24040A] transition-colors cursor-pointer disabled:cursor-default"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          <div className="flex items-center gap-2.5">
            {items.map((ev, i) => (
              <button
                key={ev.id}
                type="button"
                onClick={() => scrollToIndex(i)}
                aria-label={`View ${ev.title}`}
                className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                  i === activeIndex
                    ? "w-7 bg-[#F4E0A3]"
                    : "w-2 bg-[#DFBC68]/40 hover:bg-[#DFBC68]/80"
                }`}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={() => scrollToIndex(activeIndex + 1)}
            disabled={activeIndex === items.length - 1}
            aria-label="Next ceremony"
            className="w-11 h-11 sm:w-9 sm:h-9 rounded-full border border-[#DFBC68]/65 bg-[#24040A]/60 text-[#F4E0A3] flex items-center justify-center disabled:opacity-30 hover:bg-[#DFBC68] hover:text-[#24040A] transition-colors cursor-pointer disabled:cursor-default"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </motion.div>
    </section>
  );
}
