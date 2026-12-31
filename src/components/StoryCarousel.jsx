import React, { useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Heart } from "lucide-react";
import { GoldDivider } from "./RoyalOrnaments";
import { WEDDING_DATA } from "../data/weddingData";
import { assetUrl } from "../utils/assetPath";

function StoryCard({ item }) {
  return (
    <article className="shrink-0 w-[74vw] max-w-[300px] sm:w-[330px] sm:max-w-none rounded-[24px] bg-[#FFFDF9] p-3.5 sm:p-4 border border-[#DFBC68]/75 flex flex-col text-center">
      {/* Tall Editorial Portrait Photo Frame (2:3 ratio so 60–100% of vertical photo height is visible) */}
      <div className="relative aspect-[2/3] w-full rounded-[16px] overflow-hidden border border-[#C9A14A]/45 bg-gradient-to-br from-[#F7E0E3] via-[#F5E6D3] to-[#EBD1B5] flex flex-col items-center justify-center">
        {item.image ? (
          <img
            src={assetUrl(item.image)}
            alt={item.title}
            className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
            style={{ objectPosition: item.objectPosition || "50% 25%" }}
            loading="lazy"
            decoding="async"
          />
        ) : (
          <div className="flex flex-col items-center justify-center px-6 text-center">
            <div className="w-14 h-14 rounded-full bg-[#4A0917]/10 border border-[#C9A14A]/60 flex items-center justify-center mb-3">
              <Heart className="w-6 h-6 text-[#6B1124]/70" />
            </div>
            <span className="font-[family-name:var(--font-sans)] text-[10px] uppercase tracking-[0.24em] text-[#6B1124]/70">
              {item.chapter} · Couple Photo
            </span>
          </div>
        )}
        <div className="pointer-events-none absolute inset-2 rounded-[11px] border border-[#FFFDF9]/50" />
      </div>

      {/* Story Caption */}
      <div className="px-3 pt-5 pb-2 flex-1 flex flex-col items-center">
        <span className="font-[family-name:var(--font-sans)] text-[10px] uppercase tracking-[0.24em] text-[#A37B2C]">
          {item.chapter}
        </span>
        <h3 className="mt-1 font-[family-name:var(--font-display)] text-2xl font-bold text-[#4A0917]">
          {item.title}
        </h3>
        <p className="mt-2 font-[family-name:var(--font-serif)] italic text-base text-[#4A0917]/85 leading-relaxed">
          {item.caption}
        </p>
        <p className="mt-auto pt-3 font-[family-name:var(--font-sans)] text-[11px] uppercase tracking-[0.2em] text-[#A37B2C]">
          {item.place} · {item.year}
        </p>
      </div>
    </article>
  );
}

export default function StoryCarousel() {
  const sectionRef = useRef(null);
  const [isPaused, setIsPaused] = useState(false);
  const chapters = WEDDING_DATA.story;

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);

  return (
    <section
      ref={sectionRef}
      id="our-story"
      className="relative py-24 overflow-hidden"
    >
      {/* Romantic Intertwined Hands & Rose Petals Parallax Background with Subtle Blur */}
      <div
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
        aria-hidden="true"
      >
        <motion.div
          style={{ y: bgY }}
          className="absolute -inset-y-20 inset-x-0"
        >
          <img
            src={assetUrl("/image/our-story-bg.jpg")}
            alt=""
            className="w-full h-full object-cover object-center blur-[2.5px] scale-105 brightness-[1.03] saturate-[1.04]"
            loading="lazy"
            decoding="async"
          />
        </motion.div>
        {/* Warm translucent blush-ivory veil so gold & maroon typography stays crisp */}
        <div className="absolute inset-0 bg-[#FAF0E8]/62" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.8 }}
        className="relative z-10 text-center px-5"
      >
        <p className="font-[family-name:var(--font-sans)] text-[11px] uppercase tracking-[0.28em] text-[#A37B2C]">
          Moments That Led Us Here
        </p>
        <h2 className="mt-2 font-[family-name:var(--font-display)] text-3xl sm:text-4xl font-bold text-[#4A0917]">
          Our Story
        </h2>
        <GoldDivider className="my-4" />
        <p className="font-[family-name:var(--font-serif)] italic text-base text-[#6B1124]/80">
          Tap or hold any photo to pause
        </p>
      </motion.div>

      {/* Continuous Seamless Infinite Marquee Ribbon */}
      <div
        className={`story-marquee-wrapper relative z-10 mt-8 w-full overflow-hidden py-4 ${
          isPaused ? "is-paused" : ""
        }`}
        style={{
          WebkitMaskImage:
            "linear-gradient(to right, transparent 0%, black 6%, black 94%, transparent 100%)",
          maskImage:
            "linear-gradient(to right, transparent 0%, black 6%, black 94%, transparent 100%)",
        }}
        onClick={() => setIsPaused((p) => !p)}
        onTouchStart={() => setIsPaused(true)}
        onTouchEnd={() => setIsPaused(false)}
        onTouchCancel={() => setIsPaused(false)}
      >
        <div className="story-marquee-track">
          {/* Set 1 */}
          <div className="flex gap-5 pr-5">
            {chapters.map((item) => (
              <StoryCard key={`a-${item.id}`} item={item} />
            ))}
          </div>
          {/* Set 2 (exact duplicate for pixel-seamless infinite loop) */}
          <div className="flex gap-5 pr-5" aria-hidden="true">
            {chapters.map((item) => (
              <StoryCard key={`b-${item.id}`} item={item} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
