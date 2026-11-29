import { MotionConfig } from 'motion/react'
import { HeroSection } from './components/HeroSection'

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <main className="min-h-screen bg-[#211B42] text-[#F5F2FF]">
        <HeroSection />
      </main>
    </MotionConfig>
  )
}

export default App
