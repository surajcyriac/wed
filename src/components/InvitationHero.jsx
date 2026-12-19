import React, { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import { GoldDivider, PaperFlowerCorner, MandalaWatermark } from './RoyalOrnaments'
import { WEDDING_DATA } from '../data/weddingData'

export default function InvitationHero() {
  const { groom, bride } = WEDDING_DATA.couple
  const sectionRef = useRef(null)

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  })

  // Multi-speed scroll parallax layers
  const archY = useTransform(scrollYProgress, [0, 1], [0, -48])
  const mandalaY = useTransform(scrollYProgress, [0, 1], [0, 110])
  const mandalaScale = useTransform(scrollYProgress, [0, 1], [1, 1.14])
  const flowersTopY = useTransform(scrollYProgress, [0, 1], [0, -85])
  const flowersBotY = useTransform(scrollYProgress, [0, 1], [0, 75])
  const cueOpacity = useTransform(scrollYProgress, [0, 0.25], [1, 0])

  return (
    <section
      ref={sectionRef}
      id="invitation"
      className="relative min-h-[100svh] flex flex-col items-center justify-center px-4 sm:px-5 pt-20 sm:pt-24 pb-14 sm:pb-20 overflow-hidden bg-blush-jaali"
    >
      {/* Warm golden aura behind the royal arch */}
      <div
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[580px] rounded-full blur-3xl opacity-70"
        style={{
          background:
            'radial-gradient(circle, rgba(255,248,232,0.95) 0%, rgba(223,188,104,0.26) 52%, transparent 75%)',
        }}
      />

      {/* Parallax corner paper flowers drifting at distinct speeds */}
      <motion.div style={{ y: flowersTopY }} className="pointer-events-none absolute inset-0">
        <PaperFlowerCorner position="tl" />
        <PaperFlowerCorner position="tr" />
      </motion.div>
      <motion.div style={{ y: flowersBotY }} className="pointer-events-none absolute inset-0">
        <PaperFlowerCorner position="bl" />
        <PaperFlowerCorner position="br" />
      </motion.div>

      {/* Parallax rotating mandala halo */}
      <motion.div
        style={{ y: mandalaY, scale: mandalaScale }}
        className="pointer-events-none absolute flex items-center justify-center"
      >
        <MandalaWatermark className="w-[540px] h-[540px] sm:w-[700px] sm:h-[700px] text-[#C9A14A]/[0.12] animate-slow-spin" />
      </motion.div>

      <motion.div
        style={{ y: archY }}
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 flex flex-col items-center w-full max-w-[470px]"
      >
        <p className="font-[family-name:var(--font-hindi)] text-[#A37B2C] text-2xl sm:text-3xl tracking-wider mb-5 drop-shadow-[0_2px_10px_rgba(255,244,204,0.8)]">
          ॥ शुभ विवाह ॥
        </p>

        {/* Ornate Mughal Arch Card */}
        <div className="relative w-full rounded-t-[210px] rounded-b-[24px] p-[6px] bg-gradient-to-b from-[#F4E0A3] via-[#C9A14A] to-[#DFBC68] royal-card-shadow">
          {/* Gilded apex jewel crest */}
          <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 z-20 w-7 h-7 rotate-45 rounded-[5px] bg-gradient-to-br from-[#FFF4CC] via-[#DFBC68] to-[#9A7428] border border-[#FFF4CC] shadow-[0_4px_14px_rgba(163,123,44,0.45)] flex items-center justify-center">
            <div className="w-2.5 h-2.5 rounded-[2px] bg-[#520B1A]" />
          </div>

          <div className="relative rounded-t-[204px] rounded-b-[19px] bg-gradient-to-b from-[#FFFDF9] via-[#FCF5ED] to-[#F8E7E1] px-5 sm:px-9 pt-12 sm:pt-16 pb-8 sm:pb-10 text-center border border-[#C9A14A]/40">
            {/* Inner delicate arch hairline */}
            <div className="pointer-events-none absolute inset-3 rounded-t-[192px] rounded-b-[12px] border border-[#C9A14A]/35" />

            <p className="font-[family-name:var(--font-sans)] text-[10px] uppercase tracking-[0.28em] text-[#8A621A]">
              Together with their families
            </p>

            {/* Couple Names */}
            <div className="mt-5">
              <h1 className="font-[family-name:var(--font-display)] text-3xl sm:text-4xl font-bold text-[#4A0917] tracking-tight">
                {groom.name}
              </h1>
              <p className="mt-1 font-[family-name:var(--font-sans)] text-[11px] tracking-[0.14em] uppercase text-[#6B1124]/70">
                {groom.credentials}
              </p>

              <span className="block my-2 font-[family-name:var(--font-script)] text-4xl sm:text-5xl text-[#C9A14A] leading-none">
                &amp;
              </span>

              <h1 className="font-[family-name:var(--font-display)] text-3xl sm:text-4xl font-bold text-[#4A0917] tracking-tight">
                {bride.name}
              </h1>
              <p className="mt-1 font-[family-name:var(--font-sans)] text-[11px] tracking-[0.14em] uppercase text-[#6B1124]/70">
                {bride.credentials}
              </p>
            </div>

            <GoldDivider className="my-6" />

            {/* Parents' Names */}
            <div className="space-y-3 text-[#4A0917]/90">
              <div>
                <p className="font-[family-name:var(--font-serif)] italic text-sm text-[#A37B2C]">
                  {groom.parentsPrefix}
                </p>
                <p className="font-[family-name:var(--font-serif)] text-base sm:text-lg font-medium leading-snug">
                  {groom.parents}
                </p>
              </div>

              <p className="font-[family-name:var(--font-script)] text-2xl text-[#C9A14A] leading-none">
                and
              </p>

              <div>
                <p className="font-[family-name:var(--font-serif)] italic text-sm text-[#A37B2C]">
                  {bride.parentsPrefix}
                </p>
                <p className="font-[family-name:var(--font-serif)] text-base sm:text-lg font-medium leading-snug">
                  {bride.parents}
                </p>
              </div>
            </div>

            <p className="mt-7 font-[family-name:var(--font-serif)] italic text-lg sm:text-xl text-[#520B1A] leading-relaxed">
              request the pleasure of your company at their wedding
            </p>
          </div>
        </div>

        {/* Scroll Down Cue */}
        <motion.a
          href="#save-the-date"
          style={{ opacity: cueOpacity }}
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
          className="mt-8 flex flex-col items-center gap-1 text-[#6B1124]/70 hover:text-[#4A0917] transition-colors"
        >
          <span className="font-[family-name:var(--font-sans)] text-[10px] uppercase tracking-[0.26em]">
            Scroll to explore
          </span>
          <ChevronDown className="w-4 h-4 text-[#C9A14A]" />
        </motion.a>
      </motion.div>
    </section>
  )
}
