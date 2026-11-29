import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Menu, X } from 'lucide-react'

export interface NavItem {
  id: string
  label: string
}

const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'contact', label: 'Contact' },
]

export function Navbar() {
  const [activeId, setActiveId] = useState<string>('home')
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) =>
      document.getElementById(item.id),
    ).filter((el): el is HTMLElement => el !== null)

    if (sections.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id)
        }
      },
      {
        rootMargin: '-35% 0px -45% 0px',
        threshold: [0.1, 0.25, 0.5],
      },
    )

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  const handleNavClick = (id: string) => {
    setActiveId(id)
    setMobileOpen(false)

    if (id === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' })
      return
    }

    const target = document.getElementById(id)
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <motion.header
      initial={{ opacity: 0, y: -18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-x-0 top-4 z-50 px-4 sm:px-6 lg:px-8"
    >
      <nav
        aria-label="Primary navigation"
        className="surface-glass mx-auto max-w-5xl rounded-[22px] px-3 py-2.5 sm:px-4"
      >
        <div className="flex items-center justify-between gap-4">
          {/* Personal Monogram */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault()
              handleNavClick('home')
            }}
            className="group flex items-center gap-2.5 rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B1AAF0]"
            aria-label="Sanvi Sawant — Home"
          >
            <span className="surface-neumorphic relative flex h-10 w-10 items-center justify-center rounded-xl font-display text-sm font-bold tracking-wider text-[#F5F2FF] transition-transform duration-300 group-hover:scale-105">
              <span className="bg-gradient-to-br from-[#F5F2FF] via-[#E4E0FF] to-[#B1AAF0] bg-clip-text text-transparent">
                SS
              </span>
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 rounded-xl opacity-0 ring-1 ring-[#B1AAF0]/50 transition-opacity duration-300 group-hover:opacity-100"
              />
            </span>
          </a>

          {/* Desktop Navigation Links */}
          <ul className="hidden items-center gap-1 md:flex">
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault()
                      handleNavClick(item.id)
                    }}
                    className={`relative inline-flex items-center rounded-xl px-3.5 py-2 text-sm font-medium transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B1AAF0] ${
                      isActive
                        ? 'text-[#F5F2FF]'
                        : 'text-[#E4E0FF]/75 hover:text-[#F5F2FF]'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="navbar-active-pill"
                        transition={{
                          type: 'spring',
                          stiffness: 380,
                          damping: 32,
                        }}
                        className="absolute inset-0 -z-10 rounded-xl border border-[#E4E0FF]/25 bg-gradient-to-br from-[#8179CF]/35 to-[#6259A8]/30 shadow-[inset_0_1px_0_rgba(228,224,255,0.28),0_6px_16px_-6px_rgba(177,170,240,0.45)]"
                      />
                    )}
                    {item.label}
                  </a>
                </li>
              )
            })}
          </ul>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="surface-neumorphic flex h-10 w-10 items-center justify-center rounded-xl text-[#E4E0FF] transition-colors hover:text-[#F5F2FF] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B1AAF0] md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {/* Mobile Dropdown Navigation */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25, ease: 'easeInOut' }}
              className="overflow-hidden md:hidden"
            >
              <ul className="mt-3 grid grid-cols-2 gap-2 border-t border-[#E4E0FF]/12 pt-3 pb-1">
                {NAV_ITEMS.map((item) => {
                  const isActive = activeId === item.id
                  return (
                    <li key={item.id}>
                      <a
                        href={`#${item.id}`}
                        onClick={(e) => {
                          e.preventDefault()
                          handleNavClick(item.id)
                        }}
                        className={`flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium transition-all ${
                          isActive
                            ? 'border border-[#E4E0FF]/25 bg-[#6259A8]/40 text-[#F5F2FF] shadow-[0_6px_16px_-6px_rgba(177,170,240,0.4)]'
                            : 'text-[#E4E0FF]/80 hover:bg-[#30285B]/60 hover:text-[#F5F2FF]'
                        }`}
                      >
                        <span>{item.label}</span>
                        {isActive && (
                          <span className="h-1.5 w-1.5 rounded-full bg-[#B1AAF0] shadow-[0_0_8px_#B1AAF0]" />
                        )}
                      </a>
                    </li>
                  )
                })}
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </motion.header>
  )
}
