import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useSpring } from 'motion/react'
import { ChevronDown } from 'lucide-react'
import { Navbar } from './Navbar'
import { HeroBackground } from './HeroBackground'
import { HeroContent } from './HeroContent'
import { HeroVisual } from './HeroVisual'

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const prefersReducedMotion = useReducedMotion()

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  })

  const smoothScroll = useSpring(scrollYProgress, {
    stiffness: 95,
    damping: 24,
    mass: 0.45,
  })

  const handleScrollDown = () => {
    const aboutEl = document.getElementById('about')
    if (aboutEl) {
      aboutEl.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <section
      ref={sectionRef}
      id="home"
      aria-label="Hero introduction"
      className="relative flex min-h-screen flex-col justify-between overflow-x-clip"
    >
      <HeroBackground scrollProgress={smoothScroll} />
      <Navbar />

      {/* Main Asymmetric Two-Column Hero Container */}
      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-1 items-center px-5 pt-28 pb-16 sm:px-8 lg:px-10 lg:pt-32 lg:pb-20">
        <div className="grid w-full grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-8">
          {/* Left Side — Introduction & CTAs */}
          <div className="lg:col-span-6">
            <HeroContent />
          </div>

          {/* Right Side — 3D AI Neural Network & Holographic UI */}
          <div className="lg:col-span-6">
            <HeroVisual scrollProgress={smoothScroll} />
          </div>
        </div>
      </div>

      {/* Smooth Transition Cue into Section 2 */}
      <motion.div
        id="hero-next-cue"
        initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.78, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 pb-8 text-center"
      >
        <button
          type="button"
          onClick={handleScrollDown}
          aria-label="Scroll to next section"
          className="surface-glass group inline-flex cursor-pointer items-center gap-2 rounded-full px-4 py-2 text-xs font-medium tracking-wider text-[#E4E0FF]/80 transition-colors hover:text-[#F5F2FF] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B1AAF0]"
        >
          <span>Scroll to explore</span>
          <motion.span
            animate={prefersReducedMotion ? undefined : { y: [0, 3, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            className="inline-flex"
          >
            <ChevronDown className="h-3.5 w-3.5 text-[#B1AAF0]" />
          </motion.span>
        </button>
      </motion.div>
    </section>
  )
}
