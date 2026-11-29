import { motion, useReducedMotion } from 'motion/react'

export function HeroBackground() {
  const prefersReducedMotion = useReducedMotion()

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {/* Base deep purple gradient canvas */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(120% 90% at 15% 15%, #30285B 0%, #211B42 52%, #1A1536 100%)',
        }}
      />

      {/* Soft blurred lavender & periwinkle ambient orbs (non-space lighting blooms) */}
      <motion.div
        animate={
          prefersReducedMotion
            ? undefined
            : {
                scale: [1, 1.06, 1],
                opacity: [0.34, 0.44, 0.34],
              }
        }
        transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -top-36 -left-28 h-[480px] w-[480px] rounded-full bg-[#6259A8]/40 blur-[130px]"
      />

      <motion.div
        animate={
          prefersReducedMotion
            ? undefined
            : {
                scale: [1, 1.08, 1],
                opacity: [0.28, 0.38, 0.28],
              }
        }
        transition={{
          duration: 14,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: 1.5,
        }}
        className="absolute top-[18%] right-[-8%] h-[520px] w-[520px] rounded-full bg-[#8179CF]/30 blur-[140px]"
      />

      <div className="absolute -bottom-32 left-[28%] h-[380px] w-[540px] rounded-full bg-[#B1AAF0]/15 blur-[130px]" />

      {/* Layered translucent architectural planes for depth */}
      <div className="absolute -top-24 right-[14%] h-[420px] w-[340px] rotate-12 rounded-[48px] border border-[#E4E0FF]/[0.06] bg-gradient-to-b from-[#6259A8]/[0.08] to-transparent backdrop-blur-[2px]" />
      <div className="absolute bottom-[8%] -left-20 h-[340px] w-[420px] -rotate-12 rounded-[56px] border border-[#B1AAF0]/[0.06] bg-gradient-to-tr from-[#30285B]/45 to-transparent" />

      {/* Masked architectural dot-matrix texture (UI grid accent, not stars) */}
      <div
        className="bg-architectural-grid absolute inset-0 opacity-45"
        style={{
          maskImage:
            'radial-gradient(ellipse 68% 60% at 72% 45%, black 15%, transparent 75%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 68% 60% at 72% 45%, black 15%, transparent 75%)',
        }}
      />

      {/* Smooth bottom blend into upcoming sections */}
      <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#211B42] via-[#211B42]/65 to-transparent" />
    </div>
  )
}
