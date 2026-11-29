import type { MotionValue } from 'motion/react'
import { ParallaxLayer } from '../motion/MotionPrimitives'

interface AboutBackgroundProps {
  scrollProgress: MotionValue<number>
}

export function AboutBackground({ scrollProgress }: AboutBackgroundProps) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {/* Seamless continuation from Hero (#211B42) with subtle mid-section depth */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, #211B42 0%, #27204D 28%, #30285B 55%, #261F4B 82%, #211B42 100%)',
        }}
      />

      {/* Slow-moving large blurred lavender forms */}
      <ParallaxLayer
        progress={scrollProgress}
        yRange={[-42, 42]}
        className="absolute -top-20 left-[-10%] h-[440px] w-[440px] rounded-full bg-[#6259A8]/28 blur-[135px]"
      >
        <div className="h-full w-full" />
      </ParallaxLayer>

      <ParallaxLayer
        progress={scrollProgress}
        yRange={[48, -48]}
        className="absolute top-[28%] right-[-8%] h-[500px] w-[500px] rounded-full bg-[#8179CF]/24 blur-[145px]"
      >
        <div className="h-full w-full" />
      </ParallaxLayer>

      <ParallaxLayer
        progress={scrollProgress}
        yRange={[-30, 36]}
        className="absolute bottom-[6%] left-[22%] h-[360px] w-[520px] rounded-full bg-[#B1AAF0]/12 blur-[130px]"
      >
        <div className="h-full w-full" />
      </ParallaxLayer>

      {/* Translucent architectural rounded panels at distinct parallax speeds */}
      <ParallaxLayer
        progress={scrollProgress}
        yRange={[60, -60]}
        className="absolute top-[10%] right-[6%] hidden h-[360px] w-[280px] rotate-12 rounded-[44px] border border-[#E4E0FF]/[0.07] bg-gradient-to-br from-[#8179CF]/[0.08] to-transparent md:block"
      >
        <div className="h-full w-full" />
      </ParallaxLayer>

      <ParallaxLayer
        progress={scrollProgress}
        yRange={[-50, 50]}
        className="absolute bottom-[12%] left-[3%] hidden h-[300px] w-[320px] -rotate-12 rounded-[48px] border border-[#B1AAF0]/[0.07] bg-gradient-to-tr from-[#30285B]/55 to-transparent md:block"
      >
        <div className="h-full w-full" />
      </ParallaxLayer>

      {/* Abstract curved ribbon waves (pure geometric flow, no space visuals) */}
      <ParallaxLayer
        progress={scrollProgress}
        yRange={[-28, 32]}
        className="absolute inset-x-0 top-[14%] opacity-45"
      >
        <svg
          viewBox="0 0 1440 420"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-auto w-full"
        >
          <defs>
            <linearGradient id="aboutWaveA" x1="0" y1="180" x2="1440" y2="120" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#6259A8" stopOpacity="0" />
              <stop offset="35%" stopColor="#8179CF" stopOpacity="0.32" />
              <stop offset="70%" stopColor="#B1AAF0" stopOpacity="0.28" />
              <stop offset="100%" stopColor="#6259A8" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path
            d="M-40 280 C 260 120, 520 350, 840 210 C 1090 100, 1270 190, 1480 90"
            stroke="url(#aboutWaveA)"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M-40 330 C 310 190, 560 390, 890 250 C 1130 145, 1300 220, 1480 140"
            stroke="#B1AAF0"
            strokeOpacity="0.12"
            strokeWidth="1.5"
            strokeDasharray="6 8"
            strokeLinecap="round"
          />
        </svg>
      </ParallaxLayer>

      {/* Small independent decorative UI elements (desktop/tablet) */}
      <ParallaxLayer
        progress={scrollProgress}
        yRange={[70, -70]}
        className="surface-glass absolute top-[20%] left-[6%] hidden h-12 w-12 rotate-12 items-center justify-center rounded-2xl opacity-65 lg:flex"
      >
        <span className="h-2.5 w-2.5 rounded-full bg-[#B1AAF0]/80 shadow-[0_0_10px_#B1AAF0]" />
      </ParallaxLayer>

      <ParallaxLayer
        progress={scrollProgress}
        yRange={[-65, 65]}
        className="surface-neumorphic absolute right-[9%] bottom-[18%] hidden h-10 w-24 -rotate-6 items-center justify-center gap-2 rounded-full px-3 opacity-70 lg:flex"
      >
        <span className="h-1.5 w-8 rounded-full bg-[#B1AAF0]/50" />
        <span className="h-1.5 w-3 rounded-full bg-[#8179CF]/60" />
      </ParallaxLayer>

      {/* Subtle architectural dot-matrix texture */}
      <div
        className="bg-architectural-grid absolute inset-0 opacity-35"
        style={{
          maskImage:
            'radial-gradient(ellipse 75% 65% at 50% 50%, black 15%, transparent 80%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 75% 65% at 50% 50%, black 15%, transparent 80%)',
        }}
      />

      {/* Smooth top & bottom gradient edges */}
      <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-[#211B42] to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#211B42] to-transparent" />
    </div>
  )
}
