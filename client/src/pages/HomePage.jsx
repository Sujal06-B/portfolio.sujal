import { useEffect, useState } from 'react'
import { motion, useScroll, useSpring } from 'framer-motion'
import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Nav from '../components/Nav'
import Footer from '../components/Footer'
import GoToTop from '../components/GoToTop'
import CommandPalette from '../components/CommandPalette'
import Hero from '../sections/Hero'
import About from '../sections/About'
import Skills from '../sections/Skills'
import Projects from '../sections/Projects'
import Experience from '../sections/Experience'
import Certifications from '../sections/Certifications'
import OpenSource from '../sections/OpenSource'
import Contact from '../sections/Contact'
import { useTheme } from '../context/ThemeContext'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'

export default function HomePage() {
  const reduce = usePrefersReducedMotion()
  const { toggleTheme } = useTheme()
  const [techFilter, setTechFilter] = useState(null)
  const [cmdkOpen, setCmdkOpen] = useState(false)

  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 220, damping: 32, restDelta: 0.001 })

  useEffect(() => {
    if (reduce) return
    gsap.registerPlugin(ScrollTrigger)
    const lenis = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    })

    lenis.on('scroll', ScrollTrigger.update)

    let rafId = 0
    const raf = (time) => {
      lenis.raf(time)
      rafId = requestAnimationFrame(raf)
    }
    rafId = requestAnimationFrame(raf)

    return () => {
      cancelAnimationFrame(rafId)
      lenis.destroy()
      ScrollTrigger.getAll().forEach((t) => t.kill())
    }
  }, [reduce])

  // Global keyboard shortcuts: Cmd/Ctrl+K for Command Palette, T for theme
  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setCmdkOpen((v) => !v)
        return
      }
      const tag = document.activeElement?.tagName?.toLowerCase()
      if (tag === 'input' || tag === 'textarea' || e.metaKey || e.ctrlKey || e.altKey) return
      if (e.key.toLowerCase() === 't' && !cmdkOpen) {
        toggleTheme()
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [cmdkOpen, toggleTheme])

  // Delegated cursor spotlight coordinates on .bezel-shell cards
  useEffect(() => {
    if (reduce) return
    const onPointerMove = (e) => {
      const shell = e.target?.closest?.('.bezel-shell')
      if (!shell) return
      const rect = shell.getBoundingClientRect()
      shell.style.setProperty('--spot-x', `${e.clientX - rect.left}px`)
      shell.style.setProperty('--spot-y', `${e.clientY - rect.top}px`)
    }
    window.addEventListener('pointermove', onPointerMove, { passive: true })
    return () => window.removeEventListener('pointermove', onPointerMove)
  }, [reduce])

  const handleSelectTech = (tech) => {
    setTechFilter(tech)
    const el = document.getElementById('projects')
    if (el) {
      el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' })
    }
  }

  return (
    <>
      {!reduce && <motion.div className="scroll-progress-bar" style={{ scaleX }} aria-hidden="true" />}
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>
      <div className="bg-grain" aria-hidden />
      <Nav onOpenCommand={() => setCmdkOpen(true)} />
      <CommandPalette
        open={cmdkOpen}
        onClose={() => setCmdkOpen(false)}
        onSelectTech={handleSelectTech}
      />
      <main id="main-content">
        <Hero onOpenCommand={() => setCmdkOpen(true)} />
        <About />
        <Skills onSelectTech={handleSelectTech} />
        <Projects techFilter={techFilter} onClearTechFilter={() => setTechFilter(null)} />
        <Experience />
        <Certifications />
        <OpenSource />
        <Contact />
      </main>
      <Footer />
      <GoToTop />
    </>
  )
}
