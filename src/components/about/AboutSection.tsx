import { useRef } from 'react'
import { useScroll, useSpring } from 'motion/react'
import { AboutBackground } from './AboutBackground'
import {
  MainIntroCard,
  PersonalInfoCards,
  QuoteHighlightCard,
} from './AboutCards'
import { ParallaxLayer, Reveal } from '../motion/MotionPrimitives'

export function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null)

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  })

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 95,
    damping: 24,
    mass: 0.45,
  })

  return (
    <section
      ref={sectionRef}
      id="about"
      aria-labelledby="about-heading"
      className="relative overflow-x-clip py-24 sm:py-28 lg:py-32"
    >
      <AboutBackground scrollProgress={smoothProgress} />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-5 sm:px-8 lg:px-10">
        {/* Section Header */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <Reveal className="max-w-2xl">
            <span className="surface-neumorphic-inset inline-flex items-center gap-2.5 rounded-full px-4 py-1.5 text-xs font-semibold tracking-[0.22em] text-[#E4E0FF] uppercase">
              <span
                aria-hidden="true"
                className="h-2 w-2 rounded-full bg-[#B1AAF0] shadow-[0_0_10px_#B1AAF0]"
              />
              01 — GET TO KNOW ME
            </span>

            <h2
              id="about-heading"
              className="mt-5 font-display text-4xl leading-[1.06] font-bold tracking-tight text-[#F5F2FF] sm:text-5xl"
            >
              A little{' '}
              <span className="text-lavender-gradient">about me.</span>
            </h2>

            <p className="mt-4 font-display text-lg leading-snug font-medium text-[#E4E0FF]/90 sm:text-xl">
              Curious mind.{' '}
              <span className="text-[#B1AAF0]">Creative thinking.</span>{' '}
              Building with{' '}
              <span className="text-[#E4E0FF] underline decoration-[#8179CF]/65 decoration-2 underline-offset-4">
                technology.
              </span>
            </p>
          </Reveal>

          {/* Subtle asymmetric decorative UI module on desktop */}
          <ParallaxLayer
            progress={smoothProgress}
            yRange={[16, -16]}
            className="hidden lg:block"
          >
            <Reveal delay={0.15}>
              <div className="surface-glass flex items-center gap-3 rounded-2xl px-4 py-3">
                <div className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#6259A8]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#8179CF]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#B1AAF0] shadow-[0_0_8px_#B1AAF0]" />
                </div>
                <span className="h-4 w-px bg-[#E4E0FF]/15" />
                <span className="font-display text-xs font-medium tracking-wide text-[#E4E0FF]/85">
                  AI × Product Craft
                </span>
              </div>
            </Reveal>
          </ParallaxLayer>
        </div>

        {/* Asymmetric Editorial Composition */}
        <div className="mt-12 grid grid-cols-1 items-start gap-10 lg:mt-16 lg:grid-cols-12 lg:gap-12">
          {/* Left Column — Main Introduction Card + Highlight Quote Card */}
          <div className="space-y-8 lg:col-span-7 lg:space-y-10">
            <MainIntroCard />
            <QuoteHighlightCard />
          </div>

          {/* Right Column — Staggered Floating Personal Information Cards */}
          <div className="lg:col-span-5 lg:pt-6">
            <PersonalInfoCards />
          </div>
        </div>
      </div>
    </section>
  )
}
