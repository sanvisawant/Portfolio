import type { Transition, Variants } from 'motion/react'

export const EASE_OUT_EXPO: [number, number, number, number] = [0.22, 1, 0.36, 1]

export const DEFAULT_VIEWPORT = {
  once: true,
  amount: 0.18,
} as const

export const SPRING_CARD: Transition = {
  type: 'spring',
  stiffness: 260,
  damping: 22,
  mass: 0.7,
}

/**
 * Reusable fade-up + subtle blur-reduction entrance variant.
 * Respects reduced-motion via MotionConfig and component-level fallbacks.
 */
export const fadeUpBlurVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 24,
    filter: 'blur(8px)',
  },
  visible: (customDelay = 0) => ({
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: {
      duration: 0.7,
      delay: customDelay,
      ease: EASE_OUT_EXPO,
    },
  }),
}

export const reducedFadeVariants: Variants = {
  hidden: { opacity: 0 },
  visible: (customDelay = 0) => ({
    opacity: 1,
    transition: {
      duration: 0.35,
      delay: customDelay,
    },
  }),
}

export const staggerContainerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: (staggerDelay = 0.1) => ({
    opacity: 1,
    transition: {
      staggerChildren: staggerDelay,
      delayChildren: 0.08,
    },
  }),
}

export const staggerItemVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 20,
    filter: 'blur(6px)',
  },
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

export const letterContainerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.032,
      delayChildren: 0.14,
    },
  },
}

export const letterItemVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 26,
    filter: 'blur(6px)',
  },
  visible: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: {
      duration: 0.55,
      ease: EASE_OUT_EXPO,
    },
  },
}
