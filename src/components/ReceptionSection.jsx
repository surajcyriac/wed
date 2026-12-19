import React from "react";
import { motion } from "framer-motion";
import { GaneshEmblem, GoldDivider, MandalaWatermark } from "./RoyalOrnaments";
import { WEDDING_DATA } from "../data/weddingData";

export default function ReceptionSection() {
  const { reception, couple } = WEDDING_DATA;

  return (
    <section
      id="reception"
      className="relative py-24 px-5 flex flex-col items-center justify-center overflow-hidden bg-champagne-silk royal-section-seam"
    >
      <motion.div
        initial={{ opacity: 0, y: 28, scale: 0.98 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        className="relative w-full max-w-[420px] rounded-[28px] p-[2.5px] bg-gradient-to-b from-[#F4E0A3] via-[#C9A14A] to-[#8A621A] shadow-[0_26px_65px_rgba(58,7,18,0.34)]"
      >
        <div className="relative rounded-[25.5px] velvet-bg px-7 sm:px-10 py-12 text-center overflow-hidden">
          <MandalaWatermark className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[380px] h-[380px] text-[#DFBC68]/[0.07]" />

          {/* Ornate inner gold border */}
          <div className="pointer-events-none absolute inset-3.5 rounded-[18px] border border-[#DFBC68]/45" />
          <div className="pointer-events-none absolute inset-5 rounded-[14px] border border-[#DFBC68]/20" />

          <div className="relative z-10 flex flex-col items-center">
            <GaneshEmblem className="w-12 h-12 opacity-90" />

            <p className="mt-3 font-[family-name:var(--font-hindi)] text-[#F4E0A3] text-base sm:text-lg tracking-wider">
              {reception.invocation}
            </p>

            <h2 className="mt-3 font-[family-name:var(--font-display)] text-3xl sm:text-4xl font-bold gold-foil-text">
              {reception.title}
            </h2>

            <GoldDivider className="my-5 max-w-[180px]" />

            <p className="font-[family-name:var(--font-display)] text-xl sm:text-2xl text-[#FFF6E5]">
              {couple.groom.name}{" "}
              <span className="font-[family-name:var(--font-script)] text-3xl text-[#DFBC68] mx-1">
                &amp;
              </span>{" "}
              {couple.bride.name}
            </p>

            <p className="mt-3 font-[family-name:var(--font-serif)] italic text-lg text-[#F8E8E6]/85 leading-relaxed">
              {reception.inviteLine}
            </p>

            <div className="mt-7 px-5 py-3 rounded-xl bg-[#24040A]/55 border border-[#DFBC68]/40 w-full max-w-[280px]">
              <p className="font-[family-name:var(--font-sans)] text-xs uppercase tracking-[0.2em] text-[#F4E0A3]">
                {reception.dateNote}
              </p>
              <p className="mt-1.5 font-[family-name:var(--font-serif)] text-lg text-[#FFF6E5]">
                {reception.venue}
              </p>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
