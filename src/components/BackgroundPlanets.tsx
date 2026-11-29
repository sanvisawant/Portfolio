import { motion, useReducedMotion, type MotionValue } from 'motion/react'
import { ParallaxLayer } from './motion/MotionPrimitives'

interface SmallPlanetSpec {
  id: string
  size: number
  positionClass: string
  parallaxRange: [number, number]
  floatDuration: number
  rotateDuration: number
  hasRing?: boolean
  opacityClass: string
  gradient: string
}

const HERO_PLANETS: SmallPlanetSpec[] = [
  {
    id: 'hero-p1',
    size: 34,
    positionClass: 'top-[15%] left-[6%] hidden md:block',
    parallaxRange: [0, 70],
    floatDuration: 9,
    rotateDuration: 42,
    hasRing: true,
    opacityClass: 'opacity-45',
    gradient:
      'radial-gradient(circle at 32% 30%, #E4E0FF 0%, #8179CF 52%, #2B2354 100%)',
  },
  {
    id: 'hero-p2',
    size: 20,
    positionClass: 'bottom-[18%] left-[44%] hidden lg:block',
    parallaxRange: [0, -55],
    floatDuration: 11,
    rotateDuration: 34,
    opacityClass: 'opacity-40',
    gradient:
      'radial-gradient(circle at 35% 28%, #F5F2FF 0%, #B1AAF0 48%, #30285B 100%)',
  },
  {
    id: 'hero-p3',
    size: 26,
    positionClass: 'top-[12%] right-[6%] hidden sm:block',
    parallaxRange: [0, 50],
    floatDuration: 10,
    rotateDuration: 48,
    opacityClass: 'opacity-35',
    gradient:
      'radial-gradient(circle at 30% 30%, #E4E0FF 0%, #6259A8 60%, #211B42 100%)',
  },
]

const ABOUT_PLANETS: SmallPlanetSpec[] = [
  {
    id: 'about-p1',
    size: 38,
    positionClass: 'top-[14%] left-[5%] hidden md:block',
    parallaxRange: [-55, 55],
    floatDuration: 10.5,
    rotateDuration: 46,
    hasRing: true,
    opacityClass: 'opacity-40',
    gradient:
      'radial-gradient(circle at 34% 28%, #E4E0FF 0%, #8179CF 54%, #261F4B 100%)',
  },
  {
    id: 'about-p2',
    size: 22,
    positionClass: 'bottom-[14%] right-[5%] hidden sm:block',
    parallaxRange: [45, -45],
    floatDuration: 8.8,
    rotateDuration: 36,
    opacityClass: 'opacity-45',
    gradient:
      'radial-gradient(circle at 30% 30%, #F5F2FF 0%, #B1AAF0 50%, #30285B 100%)',
  },
]

interface BackgroundPlanetsProps {
  section: 'hero' | 'about'
  scrollProgress: MotionValue<number>
}

/**
 * Renders 3-5 subtle, small, distant 3D-shaded planets across the deep purple
 * background, moving independently from the main AI neural network visual.
 */
export function BackgroundPlanets({
  section,
  scrollProgress,
}: BackgroundPlanetsProps) {
  const prefersReducedMotion = useReducedMotion()
  const planets = section === 'hero' ? HERO_PLANETS : ABOUT_PLANETS

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0">
      {planets.map((planet) => (
        <ParallaxLayer
          key={planet.id}
          progress={scrollProgress}
          yRange={planet.parallaxRange}
          className={`absolute ${planet.positionClass} ${planet.opacityClass}`}
        >
          <motion.div
            animate={
              prefersReducedMotion
                ? undefined
                : { y: [-6, 6, -6] }
            }
            transition={{
              duration: planet.floatDuration,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="relative flex items-center justify-center"
            style={{ width: planet.size, height: planet.size }}
          >
            {/* Subtle soft ambient glow */}
            <div
              className="absolute inset-0 scale-150 rounded-full bg-[#8179CF]/25 blur-md"
            />

            {/* Small shaded sphere */}
            <motion.div
              animate={
                prefersReducedMotion ? undefined : { rotate: 360 }
              }
              transition={{
                duration: planet.rotateDuration,
                repeat: Infinity,
                ease: 'linear',
              }}
              className="relative h-full w-full rounded-full shadow-[inset_-4px_-4px_10px_rgba(20,14,46,0.75),0_0_14px_rgba(177,170,240,0.22)]"
              style={{ background: planet.gradient }}
            />

            {/* Optional delicate miniature ring */}
            {planet.hasRing && (
              <div
                className="pointer-events-none absolute rounded-full border border-[#E4E0FF]/35"
                style={{
                  width: planet.size * 1.65,
                  height: planet.size * 0.44,
                  transform: 'rotate(-22deg)',
                }}
              />
            )}
          </motion.div>
        </ParallaxLayer>
      ))}
    </div>
  )
}
