import type { MouseEvent } from 'react'
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'motion/react'
import { Cpu, Layers, Sparkles } from 'lucide-react'

const EQUALIZER_BARS = [42, 74, 56, 92, 68, 84, 48]

export function HeroVisual() {
  const prefersReducedMotion = useReducedMotion()

  const pointerX = useMotionValue(0)
  const pointerY = useMotionValue(0)

  const smoothX = useSpring(pointerX, { stiffness: 120, damping: 20, mass: 0.6 })
  const smoothY = useSpring(pointerY, { stiffness: 120, damping: 20, mass: 0.6 })

  // Layered parallax depths
  const backX = useTransform(smoothX, [-1, 1], [-10, 10])
  const backY = useTransform(smoothY, [-1, 1], [-8, 8])

  const midX = useTransform(smoothX, [-1, 1], [-18, 18])
  const midY = useTransform(smoothY, [-1, 1], [-14, 14])

  const frontX = useTransform(smoothX, [-1, 1], [-26, 26])
  const frontY = useTransform(smoothY, [-1, 1], [-20, 20])

  const handlePointerMove = (e: MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion) return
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
    <motion.div
      initial={{ opacity: 0, scale: 0.94, y: 18 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.85, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
      onMouseMove={handlePointerMove}
      onMouseLeave={handlePointerLeave}
      aria-hidden="true"
      className="relative mx-auto flex h-[400px] w-full max-w-[540px] items-center justify-center select-none sm:h-[470px] lg:h-[520px]"
    >
      {/* Soft luminous lavender aura behind composition */}
      <div className="pointer-events-none absolute inset-10 rounded-full bg-radial from-[#8179CF]/35 via-[#6259A8]/18 to-transparent blur-3xl" />

      {/* Layer 0: Back Neumorphic Architectural Slab */}
      <motion.div
        style={prefersReducedMotion ? undefined : { x: backX, y: backY }}
        className="surface-neumorphic absolute h-[74%] w-[78%] -rotate-6 rounded-[40px]"
      >
        {/* Subtle inset recessed UI channel */}
        <div className="surface-neumorphic-inset absolute inset-5 rounded-[30px] opacity-85" />
        {/* Architectural corner ticks */}
        <div className="absolute top-6 right-7 flex gap-1.5">
          <span className="h-1.5 w-1.5 rounded-full bg-[#B1AAF0]/45" />
          <span className="h-1.5 w-1.5 rounded-full bg-[#8179CF]/40" />
          <span className="h-1.5 w-1.5 rounded-full bg-[#6259A8]/40" />
        </div>
      </motion.div>

      {/* Layer 1: Secondary Tilted Glass Panel */}
      <motion.div
        style={prefersReducedMotion ? undefined : { x: backX, y: backY }}
        className="surface-glass absolute h-[66%] w-[72%] translate-x-4 translate-y-3 rotate-3 rounded-[36px]"
      />

      {/* Layer 2: Sculpted 3D Lavender Geometric Composition (SVG + CSS Depth) */}
      <motion.div
        style={prefersReducedMotion ? undefined : { x: midX, y: midY }}
        animate={
          prefersReducedMotion
            ? undefined
            : { y: [-6, 6, -6], rotate: [-0.8, 0.8, -0.8] }
        }
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        className="relative z-10 flex h-[310px] w-[310px] items-center justify-center sm:h-[360px] sm:w-[360px]"
      >
        <svg
          viewBox="0 0 360 360"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-full w-full drop-shadow-[0_28px_42px_rgba(14,10,36,0.68)]"
        >
          <defs>
            {/* 3D Isometric Prism Gradients */}
            <linearGradient id="prismTop" x1="120" y1="68" x2="238" y2="152" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#F5F2FF" />
              <stop offset="55%" stopColor="#E4E0FF" />
              <stop offset="100%" stopColor="#B1AAF0" />
            </linearGradient>
            <linearGradient id="prismLeft" x1="94" y1="125" x2="180" y2="265" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#B1AAF0" />
              <stop offset="100%" stopColor="#6259A8" />
            </linearGradient>
            <linearGradient id="prismRight" x1="180" y1="138" x2="266" y2="255" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#8179CF" />
              <stop offset="100%" stopColor="#30285B" />
            </linearGradient>

            {/* Translucent Optical Lens / Acrylic Sphere */}
            <radialGradient id="glassSphere" cx="35%" cy="30%" r="70%">
              <stop offset="0%" stopColor="#F5F2FF" stopOpacity="0.9" />
              <stop offset="32%" stopColor="#E4E0FF" stopOpacity="0.45" />
              <stop offset="72%" stopColor="#8179CF" stopOpacity="0.28" />
              <stop offset="100%" stopColor="#30285B" stopOpacity="0.65" />
            </radialGradient>

            {/* Ribbon Conduit Gradient */}
            <linearGradient id="ribbonGrad" x1="42" y1="230" x2="318" y2="118" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#6259A8" stopOpacity="0.2" />
              <stop offset="40%" stopColor="#B1AAF0" stopOpacity="0.95" />
              <stop offset="75%" stopColor="#E4E0FF" stopOpacity="0.95" />
              <stop offset="100%" stopColor="#8179CF" stopOpacity="0.2" />
            </linearGradient>

            {/* 3D Clay Capsule Gradient */}
            <linearGradient id="capsuleGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#E4E0FF" />
              <stop offset="45%" stopColor="#B1AAF0" />
              <stop offset="100%" stopColor="#6259A8" />
            </linearGradient>
          </defs>

          {/* Curved Tech Spline Conduit */}
          <path
            d="M 46 238 C 96 286, 154 274, 198 206 C 234 150, 278 108, 322 128"
            stroke="url(#ribbonGrad)"
            strokeWidth="5"
            strokeLinecap="round"
            opacity="0.72"
          />
          <path
            d="M 52 146 C 110 88, 178 96, 224 148 C 266 196, 294 214, 324 198"
            stroke="#B1AAF0"
            strokeOpacity="0.28"
            strokeWidth="2"
            strokeDasharray="6 7"
            strokeLinecap="round"
          />

          {/* Soft Ground Contact Shadow */}
          <ellipse
            cx="180"
            cy="276"
            rx="78"
            ry="18"
            fill="#140E2E"
            opacity="0.55"
          />

          {/* Central Sculpted 3D Isometric Rounded Cube / Prism */}
          <g>
            {/* Top Face */}
            <path
              d="M180 78 L254 121 C260 124.5 260 133.5 254 137 L180 180 L106 137 C100 133.5 100 124.5 106 121 Z"
              fill="url(#prismTop)"
            />
            {/* Left Face */}
            <path
              d="M102 132 L180 177 L180 264 L106 221 C102.5 219 101 215 101 211 Z"
              fill="url(#prismLeft)"
            />
            {/* Right Face */}
            <path
              d="M258 132 L259 211 C259 215 257.5 219 254 221 L180 264 L180 177 Z"
              fill="url(#prismRight)"
            />
            {/* Specular Edge Highlight */}
            <path
              d="M106 130 L180 173 L254 130"
              stroke="#F5F2FF"
              strokeOpacity="0.7"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <line
              x1="180"
              y1="173"
              x2="180"
              y2="258"
              stroke="#E4E0FF"
              strokeOpacity="0.45"
              strokeWidth="1.75"
              strokeLinecap="round"
            />
          </g>

          {/* Translucent Frosted Acrylic Sphere (Optical UI Lens) */}
          <g>
            <circle
              cx="262"
              cy="112"
              r="34"
              fill="url(#glassSphere)"
              stroke="#E4E0FF"
              strokeOpacity="0.45"
              strokeWidth="1.5"
            />
            {/* Crisp specular highlight arc */}
            <path
              d="M244 96 A22 22 0 0 1 268 88"
              stroke="#F5F2FF"
              strokeOpacity="0.85"
              strokeWidth="3"
              strokeLinecap="round"
            />
          </g>

          {/* 3D Claymorphic Pill Module (Bottom Left) */}
          <g transform="translate(56 202) rotate(-24)">
            <rect
              x="0"
              y="0"
              width="74"
              height="34"
              rx="17"
              fill="url(#capsuleGrad)"
              stroke="#F5F2FF"
              strokeOpacity="0.4"
              strokeWidth="1.25"
            />
            <rect
              x="10"
              y="7"
              width="32"
              height="6"
              rx="3"
              fill="#F5F2FF"
              opacity="0.48"
            />
          </g>

          {/* Small Beveled Diamond/Octa Accent */}
          <g transform="translate(274 224) rotate(16)">
            <rect
              x="0"
              y="0"
              width="28"
              height="28"
              rx="8"
              fill="#8179CF"
              fillOpacity="0.72"
              stroke="#E4E0FF"
              strokeOpacity="0.5"
              strokeWidth="1.2"
            />
            <circle cx="14" cy="14" r="4.5" fill="#F5F2FF" opacity="0.85" />
          </g>

          {/* Tech Node Dots along Conduit */}
          <circle cx="88" cy="264" r="5" fill="#E4E0FF" />
          <circle cx="88" cy="264" r="10" fill="#B1AAF0" opacity="0.28" />
          <circle cx="306" cy="126" r="4.5" fill="#B1AAF0" />
        </svg>
      </motion.div>

      {/* Layer 3A: Floating Glass UI Card — Top Left (Generative AI Pulse) */}
      <motion.div
        style={prefersReducedMotion ? undefined : { x: frontX, y: frontY }}
        animate={prefersReducedMotion ? undefined : { y: [0, -8, 0] }}
        transition={{ duration: 6.5, repeat: Infinity, ease: 'easeInOut' }}
        className="surface-glass absolute top-7 left-0 z-20 w-[205px] rounded-2xl p-3.5 sm:top-10 sm:left-2 sm:w-[224px]"
      >
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-[#8179CF] to-[#6259A8] text-[#F5F2FF] shadow-[0_6px_14px_-4px_rgba(177,170,240,0.65)]">
              <Sparkles className="h-4 w-4" />
            </span>
            <div>
              <p className="font-display text-xs font-semibold text-[#F5F2FF]">
                AI &amp; GenAI
              </p>
              <p className="text-[11px] text-[#E4E0FF]/70">Intelligent Flows</p>
            </div>
          </div>
          <span className="h-2 w-2 rounded-full bg-[#B1AAF0] shadow-[0_0_8px_#B1AAF0]" />
        </div>

        {/* Animated signal / synthesis bars */}
        <div className="surface-neumorphic-inset mt-3 flex h-10 items-end justify-between gap-1.5 rounded-xl px-3 py-2">
          {EQUALIZER_BARS.map((height, idx) => (
            <motion.span
              key={idx}
              animate={
                prefersReducedMotion
                  ? undefined
                  : {
                      height: [`${height * 0.65}%`, `${height}%`, `${height * 0.65}%`],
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
      </motion.div>

      {/* Layer 3B: Floating Glass UI Card — Bottom Right (Full-Stack Systems) */}
      <motion.div
        style={prefersReducedMotion ? undefined : { x: frontX, y: frontY }}
        animate={prefersReducedMotion ? undefined : { y: [0, 8, 0] }}
        transition={{
          duration: 7.2,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: 0.7,
        }}
        className="surface-glass absolute right-0 bottom-7 z-20 w-[212px] rounded-2xl p-3.5 sm:right-2 sm:bottom-10 sm:w-[232px]"
      >
        <div className="flex items-center gap-2.5">
          <span className="surface-neumorphic flex h-8 w-8 items-center justify-center rounded-xl text-[#B1AAF0]">
            <Layers className="h-4 w-4" />
          </span>
          <div>
            <p className="font-display text-xs font-semibold text-[#F5F2FF]">
              Full-Stack Craft
            </p>
            <p className="text-[11px] text-[#E4E0FF]/70">Product Architecture</p>
          </div>
        </div>

        {/* Mini tactile node progress strip */}
        <div className="mt-3 space-y-2">
          <div className="flex items-center justify-between text-[11px] text-[#E4E0FF]/80">
            <span>UI × Intelligence</span>
            <span className="font-medium text-[#B1AAF0]">Active</span>
          </div>
          <div className="surface-neumorphic-inset h-2 w-full overflow-hidden rounded-full p-0.5">
            <div className="h-full w-4/5 rounded-full bg-gradient-to-r from-[#6259A8] via-[#8179CF] to-[#E4E0FF] shadow-[0_0_10px_rgba(177,170,240,0.65)]" />
          </div>
        </div>
      </motion.div>

      {/* Layer 3C: Floating Micro-Chip Pill — Top Right */}
      <motion.div
        style={prefersReducedMotion ? undefined : { x: midX, y: midY }}
        animate={prefersReducedMotion ? undefined : { y: [-4, 4, -4] }}
        transition={{
          duration: 5.5,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: 0.4,
        }}
        className="surface-neumorphic absolute top-16 right-3 z-20 hidden items-center gap-2 rounded-full px-3.5 py-2 sm:flex"
      >
        <Cpu className="h-3.5 w-3.5 text-[#B1AAF0]" />
        <span className="font-display text-[11px] font-medium tracking-wide text-[#E4E0FF]">
          Creative Tech
        </span>
      </motion.div>
    </motion.div>
  )
}
