import { useState } from 'react'
import { motion, useReducedMotion, type Variants } from 'motion/react'
import { ArrowUpRight, Download, Github, Linkedin } from 'lucide-react'
import {
  EASE_OUT_EXPO,
  letterContainerVariants,
  letterItemVariants,
} from '../lib/motion'

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.12,
    },
  },
}

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 22, filter: 'blur(6px)' },
  visible: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: {
      duration: 0.65,
      ease: EASE_OUT_EXPO,
    },
  },
}

const FIRST_NAME = 'SANVI'.split('')
const LAST_NAME = 'SAWANT'.split('')

export function HeroContent() {
  const [resumeHint, setResumeHint] = useState(false)
  const prefersReducedMotion = useReducedMotion()

  const handleExploreClick = () => {
    const projectsEl = document.getElementById('projects')
    if (projectsEl) {
      projectsEl.scrollIntoView({ behavior: 'smooth', block: 'start' })
      return
    }
    const aboutEl = document.getElementById('about')
    if (aboutEl) {
      aboutEl.scrollIntoView({ behavior: 'smooth', block: 'start' })
      return
    }
    const cueEl = document.getElementById('hero-next-cue')
    if (cueEl) {
      cueEl.scrollIntoView({ behavior: 'smooth', block: 'end' })
    }
  }

  const handleResumeClick = async () => {
    try {
      const res = await fetch('/Sanvi_Sawant_Resume.pdf', { method: 'HEAD' })
      const contentType = res.headers.get('content-type') || ''
      if (res.ok && contentType.includes('pdf')) {
        const link = document.createElement('a')
        link.href = '/Sanvi_Sawant_Resume.pdf'
        link.download = 'Sanvi_Sawant_Resume.pdf'
        document.body.appendChild(link)
        link.click()
        link.remove()
        return
      }
    } catch {
      // Fallback to friendly inline hint when PDF is not yet added
    }

    setResumeHint(true)
    window.setTimeout(() => setResumeHint(false), 3800)
  }

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="relative z-10 flex flex-col items-start text-left"
    >
      {/* Introductory Label */}
      <motion.div variants={itemVariants} className="mb-5">
        <span className="surface-neumorphic-inset inline-flex items-center gap-2.5 rounded-full px-4 py-1.5 text-xs font-semibold tracking-[0.22em] text-[#E4E0FF] uppercase">
          <span
            aria-hidden="true"
            className="h-2 w-2 rounded-full bg-[#B1AAF0] shadow-[0_0_10px_#B1AAF0]"
          />
          HELLO, I&apos;M
        </span>
      </motion.div>

      {/* Main Heading — Letter-by-letter staggered reveal */}
      <h1
        aria-label="SANVI SAWANT"
        className="font-display text-5xl leading-[0.96] font-bold tracking-[-0.03em] text-[#F5F2FF] sm:text-6xl xl:text-[4.5rem]"
      >
        {prefersReducedMotion ? (
          <>
            SANVI{' '}
            <span className="text-lavender-gradient relative inline-block">
              SAWANT
            </span>
          </>
        ) : (
          <motion.span
            aria-hidden="true"
            variants={letterContainerVariants}
            initial="hidden"
            animate="visible"
            className="inline-flex flex-wrap gap-x-4"
          >
            <span className="inline-flex">
              {FIRST_NAME.map((char, index) => (
                <motion.span
                  key={`first-${index}`}
                  variants={letterItemVariants}
                  className="inline-block"
                >
                  {char}
                </motion.span>
              ))}
            </span>
            <span className="relative inline-flex">
              {LAST_NAME.map((char, index) => (
                <motion.span
                  key={`last-${index}`}
                  variants={letterItemVariants}
                  className="text-lavender-gradient inline-block"
                >
                  {char}
                </motion.span>
              ))}
              <motion.span
                initial={{ scaleX: 0, opacity: 0 }}
                animate={{ scaleX: 1, opacity: 0.75 }}
                transition={{ duration: 0.7, delay: 0.62, ease: EASE_OUT_EXPO }}
                style={{ originX: 0 }}
                className="absolute -bottom-1 left-0 h-[3px] w-2/5 rounded-full bg-gradient-to-r from-[#B1AAF0] to-transparent"
              />
            </span>
          </motion.span>
        )}
      </h1>

      {/* Headline */}
      <motion.h2
        variants={itemVariants}
        className="mt-5 max-w-xl font-display text-2xl leading-snug font-semibold tracking-tight text-[#F5F2FF]/95 sm:text-[1.75rem]"
      >
        Building{' '}
        <span className="text-[#B1AAF0]">intelligent products</span> with{' '}
        <span className="relative inline-block text-[#E4E0FF]">
          AI.
          <span
            aria-hidden="true"
            className="absolute inset-x-0 -bottom-0.5 h-2 rounded-full bg-[#8179CF]/30 blur-[3px]"
          />
        </span>
      </motion.h2>

      {/* Supporting Description */}
      <motion.p
        variants={itemVariants}
        className="mt-4 max-w-lg text-base leading-relaxed text-[#E4E0FF]/80 sm:text-[1.0625rem]"
      >
        Computer Engineering student exploring AI, Generative AI and full-stack
        development. I enjoy turning ideas into meaningful products through
        technology and creativity.
      </motion.p>

      {/* CTA Buttons */}
      <motion.div
        variants={itemVariants}
        className="mt-8 flex flex-wrap items-center gap-4"
      >
        <motion.button
          type="button"
          onClick={handleExploreClick}
          whileHover={prefersReducedMotion ? undefined : { y: -2, scale: 1.02 }}
          whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
          className="btn-primary-glow group inline-flex cursor-pointer items-center gap-2.5 rounded-2xl px-6 py-3.5 text-sm font-semibold text-[#F5F2FF] transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E4E0FF]"
        >
          <span>Explore My Work</span>
          <ArrowUpRight className="h-4 w-4 text-[#E4E0FF] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </motion.button>

        <motion.button
          type="button"
          onClick={handleResumeClick}
          whileHover={prefersReducedMotion ? undefined : { y: -2, scale: 1.02 }}
          whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
          className="btn-secondary-glass group inline-flex cursor-pointer items-center gap-2.5 rounded-2xl px-6 py-3.5 text-sm font-semibold text-[#E4E0FF] transition-all duration-300 hover:text-[#F5F2FF] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B1AAF0]"
        >
          <Download className="h-4 w-4 text-[#B1AAF0] transition-transform duration-300 group-hover:translate-y-0.5" />
          <span>Download Resume</span>
        </motion.button>
      </motion.div>

      {/* Inline feedback when resume file is not yet attached */}
      {resumeHint && (
        <motion.p
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-3 rounded-xl border border-[#B1AAF0]/25 bg-[#30285B]/75 px-3.5 py-2 text-xs text-[#E4E0FF]"
        >
          Resume download ready — add{' '}
          <code className="font-mono text-[#B1AAF0]">
            public/Sanvi_Sawant_Resume.pdf
          </code>{' '}
          to enable direct PDF download.
        </motion.p>
      )}

      {/* Social Links */}
      <motion.div
        variants={itemVariants}
        className="mt-8 flex items-center gap-3.5"
      >
        <span className="text-xs font-medium tracking-widest text-[#B1AAF0]/75 uppercase">
          Connect
        </span>
        <span
          aria-hidden="true"
          className="h-px w-8 bg-gradient-to-r from-[#8179CF]/60 to-transparent"
        />
        <div className="flex items-center gap-2.5">
          <motion.a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Sanvi Sawant on GitHub"
            whileHover={prefersReducedMotion ? undefined : { y: -2 }}
            whileTap={prefersReducedMotion ? undefined : { scale: 0.95 }}
            className="surface-neumorphic flex h-10 w-10 items-center justify-center rounded-xl text-[#E4E0FF]/85 transition-colors duration-200 hover:border-[#B1AAF0]/45 hover:text-[#F5F2FF] hover:shadow-[0_0_20px_-4px_rgba(177,170,240,0.5)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B1AAF0]"
          >
            <Github className="h-4 w-4" />
          </motion.a>
          <motion.a
            href="https://linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Sanvi Sawant on LinkedIn"
            whileHover={prefersReducedMotion ? undefined : { y: -2 }}
            whileTap={prefersReducedMotion ? undefined : { scale: 0.95 }}
            className="surface-neumorphic flex h-10 w-10 items-center justify-center rounded-xl text-[#E4E0FF]/85 transition-colors duration-200 hover:border-[#B1AAF0]/45 hover:text-[#F5F2FF] hover:shadow-[0_0_20px_-4px_rgba(177,170,240,0.5)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B1AAF0]"
          >
            <Linkedin className="h-4 w-4" />
          </motion.a>
        </div>
      </motion.div>
    </motion.div>
  )
}
