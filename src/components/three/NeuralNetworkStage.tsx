import { Component, Suspense, lazy, useState, type ReactNode } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { NeuralNetworkFallback } from './NeuralNetworkFallback'
import { EASE_OUT_EXPO } from '../../lib/motion'

const LazyNeuralNetworkCanvas = lazy(() => import('./NeuralNetworkCanvas'))

class CanvasErrorBoundary extends Component<
  { fallback: ReactNode; children: ReactNode },
  { hasError: boolean }
> {
  state = { hasError: false }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback
    }
    return this.props.children
  }
}

interface NeuralNetworkStageProps {
  variant: 'hero' | 'about'
  className?: string
  enterOnScroll?: boolean
}

export function NeuralNetworkStage({
  variant,
  className = '',
  enterOnScroll = false,
}: NeuralNetworkStageProps) {
  const prefersReducedMotion = useReducedMotion()
  const [webglFailed, setWebglFailed] = useState(false)

  const fallback = <NeuralNetworkFallback variant={variant} />

  const entranceProps = enterOnScroll
    ? {
        initial: { opacity: 0, scale: 0.92, y: 24, filter: 'blur(8px)' },
        whileInView: { opacity: 1, scale: 1, y: 0, filter: 'blur(0px)' },
        viewport: { once: true, amount: 0.18 },
        transition: { duration: 0.9, ease: EASE_OUT_EXPO },
      }
    : {
        initial: { opacity: 0, scale: 0.9, y: 20 },
        animate: { opacity: 1, scale: 1, y: 0 },
        transition: { duration: 0.95, delay: 0.2, ease: EASE_OUT_EXPO },
      }

  return (
    <motion.div
      {...(prefersReducedMotion ? {} : entranceProps)}
      className={`relative flex items-center justify-center ${className}`}
    >
      {/* Subtle soft lavender core lighting aura */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-10 rounded-full bg-radial from-[#8179CF]/30 via-[#6259A8]/14 to-transparent blur-3xl"
      />

      {webglFailed ? (
        fallback
      ) : (
        <CanvasErrorBoundary fallback={fallback}>
          <Suspense fallback={fallback}>
            <LazyNeuralNetworkCanvas
              variant={variant}
              reducedMotion={Boolean(prefersReducedMotion)}
              onError={() => setWebglFailed(true)}
            />
          </Suspense>
        </CanvasErrorBoundary>
      )}
    </motion.div>
  )
}
