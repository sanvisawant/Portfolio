import {
  useEffect,
  useState,
  type MouseEvent,
  type ReactNode,
} from 'react'
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  type MotionValue,
} from 'motion/react'
import {
  DEFAULT_VIEWPORT,
  SPRING_CARD,
  fadeUpBlurVariants,
  reducedFadeVariants,
  staggerContainerVariants,
  staggerItemVariants,
} from '../../lib/motion'

/**
 * Detects whether the current device supports fine pointer hover (desktop),
 * so mobile devices automatically skip pointer-driven 3D tilt.
 */
export function useCanHover() {
  const [canHover, setCanHover] = useState(false)

  useEffect(() => {
    const media = window.matchMedia('(hover: hover) and (pointer: fine)')
    const update = () => setCanHover(media.matches)
    update()
    media.addEventListener('change', update)
    return () => media.removeEventListener('change', update)
  }, [])

  return canHover
}

interface RevealProps {
  children: ReactNode
  delay?: number
  className?: string
}

export function Reveal({ children, delay = 0, className }: RevealProps) {
  const prefersReducedMotion = useReducedMotion()

  return (
    <motion.div
      variants={prefersReducedMotion ? reducedFadeVariants : fadeUpBlurVariants}
      custom={delay}
      initial="hidden"
      whileInView="visible"
      viewport={DEFAULT_VIEWPORT}
      className={className}
    >
      {children}
    </motion.div>
  )
}

interface StaggerGroupProps {
  children: ReactNode
  staggerDelay?: number
  className?: string
}

export function StaggerGroup({
  children,
  staggerDelay = 0.12,
  className,
}: StaggerGroupProps) {
  return (
    <motion.div
      variants={staggerContainerVariants}
      custom={staggerDelay}
      initial="hidden"
      whileInView="visible"
      viewport={DEFAULT_VIEWPORT}
      className={className}
    >
      {children}
    </motion.div>
  )
}

interface StaggerItemProps {
  children: ReactNode
  className?: string
}

export function StaggerItem({ children, className }: StaggerItemProps) {
  const prefersReducedMotion = useReducedMotion()

  return (
    <motion.div
      variants={prefersReducedMotion ? reducedFadeVariants : staggerItemVariants}
      className={className}
    >
      {children}
    </motion.div>
  )
}

interface ParallaxLayerProps {
  children: ReactNode
  progress: MotionValue<number>
  yRange: [number, number]
  className?: string
}

export function ParallaxLayer({
  children,
  progress,
  yRange,
  className,
}: ParallaxLayerProps) {
  const prefersReducedMotion = useReducedMotion()
  const y = useTransform(progress, [0, 1], yRange)

  return (
    <motion.div
      style={prefersReducedMotion ? undefined : { y }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

interface InteractiveCardProps {
  children: ReactNode
  className?: string
  maxTilt?: number
}

/**
 * Reusable interactive card with desktop pointer-driven 3D tilt,
 * spring hover scale/glow, and touch-friendly mobile feedback.
 */
export function InteractiveCard({
  children,
  className = '',
  maxTilt = 6,
}: InteractiveCardProps) {
  const prefersReducedMotion = useReducedMotion()
  const canHover = useCanHover()
  const enableTilt = canHover && !prefersReducedMotion

  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)

  const rotateX = useSpring(
    useTransform(mouseY, [-0.5, 0.5], [maxTilt, -maxTilt]),
    SPRING_CARD,
  )
  const rotateY = useSpring(
    useTransform(mouseX, [-0.5, 0.5], [-maxTilt, maxTilt]),
    SPRING_CARD,
  )

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!enableTilt) return
    const rect = e.currentTarget.getBoundingClientRect()
    const x = (e.clientX - rect.left) / rect.width - 0.5
    const y = (e.clientY - rect.top) / rect.height - 0.5
    mouseX.set(x)
    mouseY.set(y)
  }

  const handleMouseLeave = () => {
    mouseX.set(0)
    mouseY.set(0)
  }

  return (
    <div style={{ perspective: 1000 }}>
      <motion.div
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={
          enableTilt
            ? {
                rotateX,
                rotateY,
                transformStyle: 'preserve-3d',
              }
            : undefined
        }
        whileHover={
          enableTilt
            ? { scale: 1.02, y: -4 }
            : undefined
        }
        whileTap={
          prefersReducedMotion
            ? undefined
            : { scale: 0.985 }
        }
        transition={SPRING_CARD}
        className={`group relative transition-[border-color,box-shadow] duration-300 ${className}`}
      >
        {children}
      </motion.div>
    </div>
  )
}
