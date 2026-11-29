import type { MouseEvent } from 'react'
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  type MotionValue,
} from 'motion/react'
import { Activity, Layers, Sparkles, Terminal } from 'lucide-react'
import { NeuralNetworkStage } from './three/NeuralNetworkStage'
import {
  InteractiveCard,
  ParallaxLayer,
  useCanHover,
} from './motion/MotionPrimitives'
import { EASE_OUT_EXPO } from '../lib/motion'

const EQUALIZER_BARS = [42, 74, 56, 92, 68, 84, 48]

interface HeroVisualProps {
  scrollProgress: MotionValue<number>
}

export function HeroVisual({ scrollProgress }: HeroVisualProps) {
  const prefersReducedMotion = useReducedMotion()
  const canHover = useCanHover()
  const enablePointerParallax = canHover && !prefersReducedMotion

  const pointerX = useMotionValue(0)
  const pointerY = useMotionValue(0)

  const smoothX = useSpring(pointerX, { stiffness: 110, damping: 20, mass: 0.6 })
  const smoothY = useSpring(pointerY, { stiffness: 110, damping: 20, mass: 0.6 })

  const cardFrontX = useTransform(smoothX, [-1, 1], [-16, 16])
  const cardFrontY = useTransform(smoothY, [-1, 1], [-12, 12])

  const cardMidX = useTransform(smoothX, [-1, 1], [-10, 10])
  const cardMidY = useTransform(smoothY, [-1, 1], [-8, 8])

  const handlePointerMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!enablePointerParallax) return
    const rect = e.currentTarget.getBoundingClientRect()
    const normalizedX = ((e.clientX - rect.left) / rect.width) * 2 - 1
    const normalizedY = ((e.clientY - rect.top) / rect.height) * 2 - 1
    pointerX.set(normalizedX)
    pointerY.set(normalizedY)
  }

  const handlePointerLeave = () => {
    pointerX.set(0)
    pointerY.set(0)
  }

  return (
    <div
      onMouseMove={handlePointerMove}
      onMouseLeave={handlePointerLeave}
      className="relative mx-auto flex h-[430px] w-full max-w-[580px] items-center justify-center select-none sm:h-[500px] lg:h-[550px]"
    >
      {/* Central 3D AI Neural Network Composition (no outer frame) */}
      <ParallaxLayer
        progress={scrollProgress}
        yRange={[0, 38]}
        className="relative z-10 h-full w-full"
      >
        <NeuralNetworkStage variant="hero" className="h-full w-full" />
      </ParallaxLayer>

      {/* Floating Panel 1 — Top Left: AI & GenAI (kept strictly inside right column) */}
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 20, scale: 0.94 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.75, delay: 0.4, ease: EASE_OUT_EXPO }}
        style={enablePointerParallax ? { x: cardFrontX, y: cardFrontY } : undefined}
        className="absolute top-4 left-2 z-20 w-[198px] sm:top-8 sm:left-3 sm:w-[218px]"
      >
        <motion.div
          animate={prefersReducedMotion ? undefined : { y: [0, -7, 0] }}
          transition={{ duration: 6.5, repeat: Infinity, ease: 'easeInOut' }}
        >
          <InteractiveCard
            maxTilt={7}
            className="surface-glass rounded-2xl p-3.5 hover:border-[#E4E0FF]/35 hover:shadow-[0_22px_44px_-12px_rgba(13,9,32,0.8),0_0_26px_-6px_rgba(177,170,240,0.32)]"
          >
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-[#8179CF] to-[#6259A8] text-[#F5F2FF] shadow-[0_6px_14px_-4px_rgba(177,170,240,0.65)] transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6">
                  <Sparkles className="h-4 w-4" />
                </span>
                <div>
                  <p className="font-display text-xs font-semibold text-[#F5F2FF]">
                    AI &amp; GenAI
                  </p>
                  <p className="text-[11px] text-[#E4E0FF]/70">
                    Intelligent Flows
                  </p>
                </div>
              </div>
              <span className="h-2 w-2 rounded-full bg-[#B1AAF0] shadow-[0_0_8px_#B1AAF0]" />
            </div>

            <div className="surface-neumorphic-inset mt-3 flex h-9 items-end justify-between gap-1.5 rounded-xl px-3 py-2">
              {EQUALIZER_BARS.map((height, idx) => (
                <motion.span
                  key={idx}
                  animate={
                    prefersReducedMotion
                      ? undefined
                      : {
                          height: [
                            `${height * 0.65}%`,
                            `${height}%`,
                            `${height * 0.65}%`,
                          ],
                        }
                  }
                  transition={{
                    duration: 2.2 + idx * 0.18,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                  style={{ height: `${height}%` }}
                  className="w-2 rounded-full bg-gradient-to-t from-[#6259A8] via-[#B1AAF0] to-[#E4E0FF]"
                />
              ))}
            </div>
          </InteractiveCard>
        </motion.div>
      </motion.div>

      {/* Holographic Code Snippet Overlay — Top Right */}
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 16, scale: 0.94 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.75, delay: 0.52, ease: EASE_OUT_EXPO }}
        style={enablePointerParallax ? { x: cardMidX, y: cardMidY } : undefined}
        className="absolute top-12 right-2 z-20 hidden w-[205px] sm:block"
      >
        <motion.div
          animate={prefersReducedMotion ? undefined : { y: [-4, 5, -4] }}
          transition={{ duration: 7.4, repeat: Infinity, ease: 'easeInOut' }}
        >
          <InteractiveCard
            maxTilt={6}
            className="surface-glass rounded-2xl px-3.5 py-2.5 hover:border-[#E4E0FF]/35"
          >
            <div className="flex items-center justify-between text-[10px] font-medium text-[#B1AAF0]">
              <span className="inline-flex items-center gap-1.5">
                <Terminal className="h-3 w-3 transition-transform duration-300 group-hover:scale-110" />
                neural.ts
              </span>
              <span className="h-1.5 w-1.5 rounded-full bg-[#B1AAF0]" />
            </div>
            <pre className="mt-1.5 overflow-hidden font-mono text-[10.5px] leading-snug text-[#E4E0FF]/90">
              <code>
                <span className="text-[#B1AAF0]">const</span> agent ={' '}
                <span className="text-[#8179CF]">await</span> ai.think()
                {'\n'}
                <span className="text-[#E4E0FF]/60">// sync: 0.98</span>
              </code>
            </pre>
          </InteractiveCard>
        </motion.div>
      </motion.div>

      {/* Holographic Data Visualization Chip — Bottom Left */}
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 18, scale: 0.94 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.75, delay: 0.6, ease: EASE_OUT_EXPO }}
        style={enablePointerParallax ? { x: cardMidX, y: cardMidY } : undefined}
        className="absolute bottom-14 left-3 z-20 hidden w-[184px] sm:block"
      >
        <motion.div
          animate={prefersReducedMotion ? undefined : { y: [4, -5, 4] }}
          transition={{ duration: 6.8, repeat: Infinity, ease: 'easeInOut' }}
        >
          <InteractiveCard
            maxTilt={6}
            className="surface-glass rounded-2xl px-3.5 py-2.5 hover:border-[#E4E0FF]/35"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-[10.5px] font-medium text-[#E4E0FF]/85">
                <Activity className="h-3.5 w-3.5 text-[#B1AAF0] transition-transform duration-300 group-hover:scale-110" />
                Neural Stream
              </span>
              <span className="font-mono text-[10px] text-[#B1AAF0]">99.4%</span>
            </div>
            <svg
              aria-hidden="true"
              viewBox="0 0 140 28"
              fill="none"
              className="mt-1.5 h-6 w-full"
            >
              <path
                d="M2 20 C 18 20, 26 7, 42 12 C 58 17, 68 4, 86 11 C 102 17, 118 6, 138 9"
                stroke="#B1AAF0"
                strokeWidth="1.75"
                strokeLinecap="round"
              />
              <circle cx="138" cy="9" r="2.5" fill="#F5F2FF" />
            </svg>
          </InteractiveCard>
        </motion.div>
      </motion.div>

      {/* Floating Panel 2 — Bottom Right: Full-Stack Craft */}
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 22, scale: 0.94 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.75, delay: 0.66, ease: EASE_OUT_EXPO }}
        style={enablePointerParallax ? { x: cardFrontX, y: cardFrontY } : undefined}
        className="absolute right-2 bottom-4 z-20 w-[206px] sm:right-3 sm:bottom-8 sm:w-[228px]"
      >
        <motion.div
          animate={prefersReducedMotion ? undefined : { y: [0, 7, 0] }}
          transition={{
            duration: 7.2,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: 0.7,
          }}
        >
          <InteractiveCard
            maxTilt={7}
            className="surface-glass rounded-2xl p-3.5 hover:border-[#E4E0FF]/35 hover:shadow-[0_22px_44px_-12px_rgba(13,9,32,0.8),0_0_26px_-6px_rgba(177,170,240,0.32)]"
          >
            <div className="flex items-center gap-2.5">
              <span className="surface-neumorphic flex h-8 w-8 items-center justify-center rounded-xl text-[#B1AAF0] transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6 group-hover:text-[#E4E0FF]">
                <Layers className="h-4 w-4" />
              </span>
              <div>
                <p className="font-display text-xs font-semibold text-[#F5F2FF]">
                  Full-Stack Craft
                </p>
                <p className="text-[11px] text-[#E4E0FF]/70">
                  Product Architecture
                </p>
              </div>
            </div>

            <div className="mt-3 space-y-2">
              <div className="flex items-center justify-between text-[11px] text-[#E4E0FF]/80">
                <span>UI × Intelligence</span>
                <span className="font-medium text-[#B1AAF0]">Active</span>
              </div>
              <div className="surface-neumorphic-inset h-2 w-full overflow-hidden rounded-full p-0.5">
                <div className="h-full w-4/5 rounded-full bg-gradient-to-r from-[#6259A8] via-[#8179CF] to-[#E4E0FF] shadow-[0_0_10px_rgba(177,170,240,0.65)]" />
              </div>
            </div>
          </InteractiveCard>
        </motion.div>
      </motion.div>
    </div>
  )
}
