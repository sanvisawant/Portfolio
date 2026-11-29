import { motion, useReducedMotion, type MotionValue } from 'motion/react'
import { ParallaxLayer } from './motion/MotionPrimitives'
import { BackgroundPlanets } from './BackgroundPlanets'
import { EASE_OUT_EXPO } from '../lib/motion'

interface HeroBackgroundProps {
  scrollProgress: MotionValue<number>
}

export function HeroBackground({ scrollProgress }: HeroBackgroundProps) {
  const prefersReducedMotion = useReducedMotion()

  return (
    <motion.div
      aria-hidden="true"
      initial={prefersReducedMotion ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.95, ease: EASE_OUT_EXPO }}
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {/* Base deep purple gradient canvas */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(120% 90% at 15% 15%, #30285B 0%, #211B42 52%, #1C163B 100%)',
        }}
      />

      {/* Soft blurred lavender & periwinkle ambient blooms with gentle scroll parallax */}
      <ParallaxLayer
        progress={scrollProgress}
        yRange={[0, 70]}
        className="absolute -top-36 -left-28 h-[480px] w-[480px]"
      >
        <motion.div
          animate={
            prefersReducedMotion
              ? undefined
              : {
                  scale: [1, 1.06, 1],
                  opacity: [0.32, 0.42, 0.32],
                }
          }
          transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
          className="h-full w-full rounded-full bg-[#6259A8]/40 blur-[130px]"
        />
      </ParallaxLayer>

      <ParallaxLayer
        progress={scrollProgress}
        yRange={[0, -60]}
        className="absolute top-[16%] right-[-8%] h-[540px] w-[540px]"
      >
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
          className="h-full w-full rounded-full bg-[#8179CF]/30 blur-[140px]"
        />
      </ParallaxLayer>

      <ParallaxLayer
        progress={scrollProgress}
        yRange={[0, 45]}
        className="absolute -bottom-32 left-[28%] h-[380px] w-[540px]"
      >
        <div className="h-full w-full rounded-full bg-[#B1AAF0]/15 blur-[130px]" />
      </ParallaxLayer>

      {/* Subtle architectural dot-matrix texture */}
      <div
        className="bg-architectural-grid absolute inset-0 opacity-35"
        style={{
          maskImage:
            'radial-gradient(ellipse 68% 60% at 72% 45%, black 15%, transparent 75%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 68% 60% at 72% 45%, black 15%, transparent 75%)',
        }}
      />

      {/* 3 small distant decorative planets floating independently in background */}
      <BackgroundPlanets section="hero" scrollProgress={scrollProgress} />

      {/* Smooth bottom blend into Section 2 */}
      <div className="absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-[#211B42] via-[#211B42]/70 to-transparent" />
    </motion.div>
  )
}
