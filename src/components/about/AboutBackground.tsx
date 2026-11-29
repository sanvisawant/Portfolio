import type { MotionValue } from 'motion/react'
import { ParallaxLayer } from '../motion/MotionPrimitives'
import { BackgroundPlanets } from '../BackgroundPlanets'

interface AboutBackgroundProps {
  scrollProgress: MotionValue<number>
}

export function AboutBackground({ scrollProgress }: AboutBackgroundProps) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {/* Continuous deep-purple gradient flowing seamlessly from Hero (#211B42) */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, #211B42 0%, #27204E 26%, #30285B 54%, #261F4B 84%, #211B42 100%)',
        }}
      />

      {/* Slow-moving large blurred lavender forms */}
      <ParallaxLayer
        progress={scrollProgress}
        yRange={[-45, 45]}
        className="absolute -top-24 left-[-10%] h-[460px] w-[460px] rounded-full bg-[#6259A8]/28 blur-[135px]"
      >
        <div className="h-full w-full" />
      </ParallaxLayer>

      <ParallaxLayer
        progress={scrollProgress}
        yRange={[52, -52]}
        className="absolute top-[24%] right-[-8%] h-[520px] w-[520px] rounded-full bg-[#8179CF]/24 blur-[145px]"
      >
        <div className="h-full w-full" />
      </ParallaxLayer>

      <ParallaxLayer
        progress={scrollProgress}
        yRange={[-34, 38]}
        className="absolute bottom-[6%] left-[24%] h-[360px] w-[520px] rounded-full bg-[#B1AAF0]/12 blur-[130px]"
      >
        <div className="h-full w-full" />
      </ParallaxLayer>

      {/* Flowing digital stream lines across the section */}
      <ParallaxLayer
        progress={scrollProgress}
        yRange={[-28, 32]}
        className="absolute inset-x-0 top-[10%] opacity-45"
      >
        <svg
          viewBox="0 0 1440 460"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-auto w-full"
        >
          <defs>
            <linearGradient
              id="aboutStreamArc"
              x1="0"
              y1="200"
              x2="1440"
              y2="120"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#6259A8" stopOpacity="0" />
              <stop offset="35%" stopColor="#B1AAF0" stopOpacity="0.32" />
              <stop offset="72%" stopColor="#E4E0FF" stopOpacity="0.26" />
              <stop offset="100%" stopColor="#6259A8" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path
            d="M-40 290 C 280 120, 560 360, 880 210 C 1120 95, 1290 190, 1480 85"
            stroke="url(#aboutStreamArc)"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M-40 345 C 320 205, 580 410, 910 265 C 1150 155, 1320 230, 1480 145"
            stroke="#B1AAF0"
            strokeOpacity="0.14"
            strokeWidth="1.5"
            strokeDasharray="6 8"
            strokeLinecap="round"
          />
        </svg>
      </ParallaxLayer>

      {/* Subtle architectural dot-matrix texture */}
      <div
        className="bg-architectural-grid absolute inset-0 opacity-30"
        style={{
          maskImage:
            'radial-gradient(ellipse 75% 65% at 50% 50%, black 15%, transparent 80%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 75% 65% at 50% 50%, black 15%, transparent 80%)',
        }}
      />

      {/* 2 small distant decorative planets floating independently in background */}
      <BackgroundPlanets section="about" scrollProgress={scrollProgress} />

      {/* Smooth top & bottom edges */}
      <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#211B42] to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#211B42] to-transparent" />
    </div>
  )
}
