import { motion, useReducedMotion, type MotionValue } from 'motion/react'
import {
  BrainCircuit,
  Code2,
  Lightbulb,
  Palette,
  type LucideIcon,
} from 'lucide-react'
import {
  InteractiveCard,
  ParallaxLayer,
  Reveal,
  StaggerGroup,
  StaggerItem,
} from '../motion/MotionPrimitives'
import { NeuralNetworkStage } from '../three/NeuralNetworkStage'
import { DEFAULT_VIEWPORT, EASE_OUT_EXPO, SPRING_CARD } from '../../lib/motion'

export function IntroPanel() {
  return (
    <Reveal delay={0.1}>
      <div className="surface-glass relative rounded-[28px] p-6 sm:p-7 lg:p-8">
        <div
          aria-hidden="true"
          className="mb-4 flex items-center justify-between gap-3"
        >
          <span className="font-display text-lg font-bold tracking-tight text-[#F5F2FF] sm:text-xl">
            Hey, I&apos;m <span className="text-lavender-gradient">Sanvi!</span>
          </span>
          <span className="surface-neumorphic-inset shrink-0 rounded-full px-3 py-1 text-[11px] font-medium tracking-wider text-[#E4E0FF]/80">
            XIE · Comp Eng
          </span>
        </div>

        <StaggerGroup
          staggerDelay={0.1}
          className="space-y-3.5 text-sm leading-relaxed text-[#E4E0FF]/85 sm:text-[15px]"
        >
          <StaggerItem>
            <p>
              I&apos;m a Computer Engineering student at{' '}
              <span className="font-medium text-[#F5F2FF]">
                Xavier Institute of Engineering
              </span>
              , interested in the intersection of{' '}
              <span className="font-medium text-[#B1AAF0]">
                Artificial Intelligence
              </span>
              , technology and product development.
            </p>
          </StaggerItem>

          <StaggerItem>
            <p>
              I enjoy exploring new technologies, experimenting with ideas and
              turning them into functional products. From building AI-powered
              applications to participating in hackathons, I love learning by
              creating and solving real-world problems.
            </p>
          </StaggerItem>

          <StaggerItem>
            <p>
              I&apos;m currently exploring{' '}
              <span className="font-medium text-[#E4E0FF]">AI Agents</span>,{' '}
              <span className="font-medium text-[#E4E0FF]">
                Large Language Models
              </span>
              ,{' '}
              <span className="font-medium text-[#B1AAF0]">Generative AI</span>{' '}
              and{' '}
              <span className="font-medium text-[#E4E0FF]">
                full-stack development
              </span>
              , while continuously improving my engineering and problem-solving
              skills.
            </p>
          </StaggerItem>
        </StaggerGroup>
      </div>
    </Reveal>
  )
}

interface InfoPanelProps {
  tag: string
  description: string
  icon: LucideIcon
  className?: string
  cardClassName: string
  delay: number
}

function IntegratedInfoPanel({
  tag,
  description,
  icon: Icon,
  className = '',
  cardClassName,
  delay,
}: InfoPanelProps) {
  const prefersReducedMotion = useReducedMotion()

  return (
    <motion.div
      initial={
        prefersReducedMotion
          ? false
          : { opacity: 0, y: 20, filter: 'blur(6px)' }
      }
      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      viewport={DEFAULT_VIEWPORT}
      transition={{ duration: 0.7, delay, ease: EASE_OUT_EXPO }}
      className={className}
    >
      <InteractiveCard maxTilt={6} className={cardClassName}>
        <div className="flex items-start gap-3.5">
          <motion.span
            whileHover={
              prefersReducedMotion ? undefined : { rotate: -8, scale: 1.1 }
            }
            transition={SPRING_CARD}
            className="surface-neumorphic flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-[#B1AAF0] transition-colors duration-300 group-hover:text-[#E4E0FF] group-hover:shadow-[0_0_18px_-4px_rgba(177,170,240,0.5)]"
          >
            <Icon className="h-4 w-4 transition-transform duration-300 group-hover:scale-110" />
          </motion.span>
          <div className="min-w-0">
            <p className="text-[10.5px] font-semibold tracking-[0.18em] text-[#B1AAF0] uppercase">
              {tag}
            </p>
            <p className="mt-1.5 text-xs leading-relaxed text-[#E4E0FF]/86 sm:text-[13.5px]">
              {description}
            </p>
          </div>
        </div>
      </InteractiveCard>
    </motion.div>
  )
}

interface AboutTechEcosystemProps {
  scrollProgress: MotionValue<number>
}

export function AboutTechEcosystem({ scrollProgress }: AboutTechEcosystemProps) {
  const prefersReducedMotion = useReducedMotion()

  return (
    <div className="relative mx-auto w-full max-w-[620px]">
      {/* Tier 1: Smaller 3D Neural Network + Holographic Snippet + CURRENTLY EXPLORING */}
      <div className="grid grid-cols-1 items-center gap-5 sm:grid-cols-12">
        <div className="relative sm:col-span-7">
          {/* Compact 3D Neural Network Visual */}
          <ParallaxLayer
            progress={scrollProgress}
            yRange={[-18, 18]}
            className="relative h-[250px] w-full sm:h-[280px]"
          >
            <NeuralNetworkStage
              variant="about"
              enterOnScroll
              className="h-full w-full"
            />
          </ParallaxLayer>

          {/* Floating Holographic Code Micro-Overlay near top-left of neural cluster */}
          <motion.div
            initial={
              prefersReducedMotion ? false : { opacity: 0, y: 12, scale: 0.95 }
            }
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={DEFAULT_VIEWPORT}
            transition={{ duration: 0.65, delay: 0.25, ease: EASE_OUT_EXPO }}
            className="surface-glass pointer-events-none absolute top-2 left-2 z-20 hidden items-center gap-2 rounded-xl px-3 py-1.5 sm:inline-flex"
          >
            <Code2 className="h-3.5 w-3.5 text-[#B1AAF0]" />
            <code className="font-mono text-[10.5px] text-[#E4E0FF]/90">
              agent.route(<span className="text-[#B1AAF0]">&quot;intent&quot;</span>)
            </code>
          </motion.div>
        </div>

        {/* Panel 1 — CURRENTLY EXPLORING integrated alongside the neural network */}
        <div className="sm:col-span-5">
          <IntegratedInfoPanel
            tag="CURRENTLY EXPLORING"
            description="AI Agents, LLMs, Generative AI and intelligent applications."
            icon={BrainCircuit}
            delay={0.18}
            cardClassName="surface-glass rounded-[22px] p-4 sm:p-5 hover:border-[#E4E0FF]/35 hover:shadow-[0_22px_42px_-14px_rgba(13,9,32,0.8),0_0_24px_-6px_rgba(177,170,240,0.3)]"
          />
        </div>
      </div>

      {/* Subtle holographic circuit trace connector between tiers */}
      <div
        aria-hidden="true"
        className="pointer-events-none my-1 hidden h-6 items-center justify-center sm:flex"
      >
        <svg viewBox="0 0 420 24" fill="none" className="h-6 w-3/4 opacity-50">
          <path
            d="M 40 2 L 150 2 L 170 20 L 340 20"
            stroke="#8179CF"
            strokeOpacity="0.45"
            strokeWidth="1.25"
            strokeDasharray="4 5"
          />
          <circle cx="40" cy="2" r="2.5" fill="#B1AAF0" />
          <circle cx="340" cy="20" r="2.5" fill="#E4E0FF" />
        </svg>
      </div>

      {/* Tier 2: Asymmetric Offset Panels — WHAT I LOVE & BEYOND CODE */}
      <div className="mt-4 grid grid-cols-1 items-start gap-5 sm:mt-1 sm:grid-cols-12">
        <div className="sm:col-span-7 sm:pt-3">
          <IntegratedInfoPanel
            tag="WHAT I LOVE"
            description="Turning concepts into practical products through experimentation and technology."
            icon={Lightbulb}
            delay={0.3}
            cardClassName="surface-lavender-card rounded-[24px] p-4 sm:p-5"
          />
        </div>

        <div className="sm:col-span-5">
          <IntegratedInfoPanel
            tag="BEYOND CODE"
            description="Designing in Figma and Canva, reading books and dancing."
            icon={Palette}
            delay={0.42}
            cardClassName="surface-glass rounded-2xl p-4 hover:border-[#E4E0FF]/35 hover:shadow-[0_20px_38px_-14px_rgba(13,9,32,0.8),0_0_24px_-6px_rgba(177,170,240,0.28)]"
          />
        </div>
      </div>
    </div>
  )
}

export function PhilosophyPanel() {
  return (
    <Reveal delay={0.35}>
      <div className="mx-auto max-w-2xl">
        <InteractiveCard
          maxTilt={4}
          className="surface-quote-card relative overflow-hidden rounded-[22px] px-6 py-5 sm:px-8 sm:py-6"
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -top-3 left-4 font-display text-[4.5rem] leading-none font-bold text-[#B1AAF0]/18 select-none"
          >
            &ldquo;
          </span>

          <div className="relative z-10 flex flex-col gap-1.5 pl-4 sm:flex-row sm:items-center sm:justify-between sm:gap-6 sm:pl-6">
            <div className="shrink-0">
              <p className="font-display text-base font-semibold text-[#F5F2FF] sm:text-lg">
                More than just writing code.
              </p>
            </div>
            <span
              aria-hidden="true"
              className="hidden h-8 w-px shrink-0 bg-[#E4E0FF]/18 sm:block"
            />
            <p className="text-xs leading-relaxed text-[#E4E0FF]/82 sm:text-sm">
              I enjoy understanding the problem, thinking about the experience
              and building solutions that people can actually use.
            </p>
          </div>
        </InteractiveCard>
      </div>
    </Reveal>
  )
}
