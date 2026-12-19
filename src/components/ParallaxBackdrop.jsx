import React from 'react'
import { motion, useScroll, useTransform, useSpring } from 'framer-motion'
import { MandalaWatermark } from './RoyalOrnaments'

export default function ParallaxBackdrop() {
  const { scrollYProgress } = useScroll()
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 26,
    restDelta: 0.001,
  })

  // Multi-depth parallax layers drifting at distinct speeds
  const mandalaTopY = useTransform(smoothProgress, [0, 1], ['0%', '-28%'])
  const mandalaTopRot = useTransform(smoothProgress, [0, 1], [0, 42])

  const mandalaMidY = useTransform(smoothProgress, [0, 1], ['18%', '-36%'])
  const mandalaMidRot = useTransform(smoothProgress, [0, 1], [0, -55])

  const orb1Y = useTransform(smoothProgress, [0, 1], ['0%', '-45%'])
  const orb2Y = useTransform(smoothProgress, [0, 1], ['10%', '-60%'])
  const orb3Y = useTransform(smoothProgress, [0, 1], ['25%', '-35%'])

  return (
    <>
      {/* Subtle shimmering gold scroll-progress filament at the very top */}
      <motion.div
        style={{ scaleX: smoothProgress, transformOrigin: '0% 50%' }}
        className="fixed top-0 left-0 right-0 h-[3px] z-50 bg-gradient-to-r from-[#A37B2C] via-[#FFF0BC] to-[#C9A14A] shadow-[0_0_12px_rgba(244,224,163,0.75)] pointer-events-none"
        aria-hidden="true"
      />

      {/* Deep Parallax Atmospheric Layer */}
      <div
        className="fixed inset-0 z-[1] pointer-events-none overflow-hidden select-none"
        aria-hidden="true"
      >
        {/* Slow drifting giant upper-left gold mandala */}
        <motion.div
          style={{ y: mandalaTopY, rotate: mandalaTopRot }}
          className="absolute -top-28 -left-28 sm:-left-20 w-[420px] h-[420px] sm:w-[580px] sm:h-[580px] text-[#C9A14A]/[0.09]"
        >
          <MandalaWatermark className="w-full h-full" />
        </motion.div>

        {/* Counter-rotating lower-right gold mandala */}
        <motion.div
          style={{ y: mandalaMidY, rotate: mandalaMidRot }}
          className="absolute top-[42%] -right-32 sm:-right-24 w-[460px] h-[460px] sm:w-[640px] sm:h-[640px] text-[#DFBC68]/[0.09]"
        >
          <MandalaWatermark className="w-full h-full" />
        </motion.div>

        {/* Warm candlelit rose-gold parallax bokeh orbs */}
        <motion.div
          style={{ y: orb1Y }}
          className="absolute top-[18%] left-[12%] w-64 h-64 sm:w-96 sm:h-96 rounded-full blur-3xl opacity-30"
          initial={false}
        >
          <div
            className="w-full h-full rounded-full"
            style={{
              background:
                'radial-gradient(circle, rgba(255,240,188,0.65) 0%, rgba(223,188,104,0.18) 50%, transparent 72%)',
            }}
          />
        </motion.div>

        <motion.div
          style={{ y: orb2Y }}
          className="absolute top-[55%] right-[8%] w-72 h-72 sm:w-[420px] sm:h-[420px] rounded-full blur-3xl opacity-25"
        >
          <div
            className="w-full h-full rounded-full"
            style={{
              background:
                'radial-gradient(circle, rgba(232,152,168,0.55) 0%, rgba(201,161,74,0.16) 55%, transparent 75%)',
            }}
          />
        </motion.div>

        <motion.div
          style={{ y: orb3Y }}
          className="absolute top-[78%] left-[18%] w-60 h-60 sm:w-80 sm:h-80 rounded-full blur-3xl opacity-25"
        >
          <div
            className="w-full h-full rounded-full"
            style={{
              background:
                'radial-gradient(circle, rgba(244,224,163,0.6) 0%, rgba(168,52,78,0.14) 55%, transparent 75%)',
            }}
          />
        </motion.div>
      </div>
    </>
  )
}
