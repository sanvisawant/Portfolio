import { useRef } from 'react'
import { useScroll, useSpring } from 'motion/react'
import { AboutBackground } from './AboutBackground'
import {
  AboutTechEcosystem,
  IntroPanel,
  PhilosophyPanel,
} from './AboutCards'
import { Reveal } from '../motion/MotionPrimitives'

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
        {/* Asymmetric Two-Column Composition */}
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* LEFT SIDE — Label, Heading & Compact Introduction Panel */}
          <div className="space-y-6 lg:col-span-5">
            <Reveal>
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
                More than just{' '}
                <span className="text-lavender-gradient">a developer.</span>
              </h2>
            </Reveal>

            <IntroPanel />
          </div>

          {/* RIGHT SIDE — Compact Neural Network + Integrated Personal Info Panels */}
          <div className="lg:col-span-7">
            <AboutTechEcosystem scrollProgress={smoothProgress} />
          </div>
        </div>

        {/* Bottom — Compact Philosophy Quote Panel */}
        <div className="mt-14 lg:mt-16">
          <PhilosophyPanel />
        </div>
      </div>
    </section>
  )
}
