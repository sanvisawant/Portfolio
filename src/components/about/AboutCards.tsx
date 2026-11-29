import { motion, useReducedMotion } from 'motion/react'
import {
  BrainCircuit,
  Lightbulb,
  Palette,
  type LucideIcon,
} from 'lucide-react'
import {
  InteractiveCard,
  Reveal,
  StaggerGroup,
  StaggerItem,
} from '../motion/MotionPrimitives'
import { SPRING_CARD } from '../../lib/motion'

interface InfoCardData {
  id: string
  tag: string
  title: string
  description: string
  icon: LucideIcon
  desktopOffsetClass: string
}

const INFO_CARDS: InfoCardData[] = [
  {
    id: 'exploring',
    tag: 'CURRENTLY EXPLORING',
    title: "Exploring what's next",
    description: 'AI Agents, LLMs, Generative AI and intelligent applications.',
    icon: BrainCircuit,
    desktopOffsetClass: 'lg:-translate-x-4',
  },
  {
    id: 'love',
    tag: 'WHAT I LOVE',
    title: 'Building ideas',
    description:
      'Turning concepts into practical products through experimentation and technology.',
    icon: Lightbulb,
    desktopOffsetClass: 'lg:translate-x-4',
  },
  {
    id: 'beyond',
    tag: 'BEYOND CODE',
    title: 'Creative by nature',
    description: 'Designing in Figma and Canva, reading books and dancing.',
    icon: Palette,
    desktopOffsetClass: 'lg:-translate-x-1',
  },
]

export function MainIntroCard() {
  return (
    <Reveal delay={0.1}>
      <div className="relative">
        {/* Layered neumorphic backing plate for asymmetric depth */}
        <div
          aria-hidden="true"
          className="surface-neumorphic absolute -inset-2.5 hidden translate-x-3 translate-y-3 rounded-[34px] opacity-65 sm:block"
        />

        <div className="surface-glass relative rounded-[28px] p-6 sm:p-8 lg:p-10">
          {/* Subtle top specular accent line */}
          <div
            aria-hidden="true"
            className="mb-6 flex items-center justify-between gap-4"
          >
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-[#B1AAF0] shadow-[0_0_8px_#B1AAF0]" />
              <span className="h-1.5 w-10 rounded-full bg-gradient-to-r from-[#8179CF]/70 to-transparent" />
            </div>
            <span className="surface-neumorphic-inset rounded-full px-3 py-1 text-[11px] font-medium tracking-wider text-[#E4E0FF]/80">
              XIE · Computer Engineering
            </span>
          </div>

          <StaggerGroup staggerDelay={0.1}>
            <StaggerItem>
              <h3 className="font-display text-2xl font-bold tracking-tight text-[#F5F2FF] sm:text-3xl">
                Hey, I&apos;m{' '}
                <span className="text-lavender-gradient">Sanvi!</span>
              </h3>
            </StaggerItem>

            <div className="mt-5 space-y-4 text-[15px] leading-relaxed text-[#E4E0FF]/85 sm:text-base">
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
                  I enjoy exploring new technologies, experimenting with ideas
                  and turning them into functional products. From building
                  AI-powered applications to participating in hackathons, I love
                  learning by creating and solving real-world problems.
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
                  <span className="font-medium text-[#B1AAF0]">
                    Generative AI
                  </span>{' '}
                  and{' '}
                  <span className="font-medium text-[#E4E0FF]">
                    full-stack development
                  </span>
                  , while continuously improving my engineering and
                  problem-solving skills.
                </p>
              </StaggerItem>
            </div>
          </StaggerGroup>
        </div>
      </div>
    </Reveal>
  )
}

export function PersonalInfoCards() {
  const prefersReducedMotion = useReducedMotion()

  return (
    <StaggerGroup staggerDelay={0.14} className="flex flex-col gap-5 sm:gap-6">
      {INFO_CARDS.map((card) => {
        const Icon = card.icon
        return (
          <StaggerItem key={card.id} className={card.desktopOffsetClass}>
            <InteractiveCard
              maxTilt={6}
              className="surface-lavender-card rounded-[24px] p-5 sm:p-6"
            >
              <div className="flex items-start gap-4">
                {/* Icon inside neumorphic container with animated hover response */}
                <motion.div
                  whileHover={
                    prefersReducedMotion
                      ? undefined
                      : { rotate: -6, scale: 1.08 }
                  }
                  transition={SPRING_CARD}
                  className="surface-neumorphic flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl text-[#B1AAF0] transition-colors duration-300 group-hover:text-[#E4E0FF] group-hover:shadow-[0_0_20px_-4px_rgba(177,170,240,0.45)]"
                >
                  <Icon className="h-5 w-5 transition-transform duration-300 group-hover:scale-110" />
                </motion.div>

                <div className="min-w-0 flex-1">
                  <p className="text-[11px] font-semibold tracking-[0.18em] text-[#B1AAF0]/85 uppercase">
                    {card.tag}
                  </p>
                  <h3 className="mt-1 font-display text-lg font-semibold text-[#F5F2FF] sm:text-[1.1875rem]">
                    {card.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#E4E0FF]/80">
                    {card.description}
                  </p>
                </div>
              </div>
            </InteractiveCard>
          </StaggerItem>
        )
      })}
    </StaggerGroup>
  )
}

export function QuoteHighlightCard() {
  return (
    <Reveal delay={0.34}>
      <div className="lg:pl-8 xl:pl-12">
        <InteractiveCard
          maxTilt={4}
          className="surface-quote-card relative overflow-hidden rounded-[26px] p-6 sm:p-8"
        >
          {/* Oversized decorative quotation marks */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -top-4 left-5 font-display text-[6.5rem] leading-none font-bold text-[#B1AAF0]/18 select-none sm:text-[7.5rem]"
          >
            &ldquo;
          </span>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute right-6 -bottom-11 font-display text-[6.5rem] leading-none font-bold text-[#8179CF]/16 select-none sm:text-[7.5rem]"
          >
            &rdquo;
          </span>

          <div className="relative z-10 pl-3 sm:pl-6">
            <div className="mb-3 flex items-center gap-2.5">
              <span
                aria-hidden="true"
                className="h-0.5 w-6 rounded-full bg-gradient-to-r from-[#B1AAF0] to-[#8179CF]"
              />
              <span className="text-[11px] font-semibold tracking-[0.2em] text-[#B1AAF0] uppercase">
                Philosophy
              </span>
            </div>

            <blockquote className="space-y-2.5">
              <p className="font-display text-xl font-semibold tracking-tight text-[#F5F2FF] sm:text-2xl">
                More than just writing code.
              </p>
              <p className="max-w-xl text-sm leading-relaxed text-[#E4E0FF]/85 sm:text-[15px]">
                I enjoy understanding the problem, thinking about the experience
                and building solutions that people can actually use.
              </p>
            </blockquote>
          </div>
        </InteractiveCard>
      </div>
    </Reveal>
  )
}
