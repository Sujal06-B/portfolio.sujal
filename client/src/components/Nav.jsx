import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { PiCommandBold, PiDownloadSimpleBold, PiMoonDuotone, PiSunDuotone } from 'react-icons/pi'
import { nav, profile } from '../data/content'
import { useTheme } from '../context/ThemeContext'
import Logo from './Logo'
import './Nav.css'

export default function Nav({ onOpenCommand }) {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('home')
  const { theme, toggleTheme } = useTheme()
  const resumeHref = `${import.meta.env.BASE_URL}${profile.resume}`

  useEffect(() => {
    const ids = ['home', 'about', 'skills', 'projects', 'experience', 'certifications', 'opensource', 'contact']
    const toNav = {
      home: 'home',
      about: 'home',
      skills: 'skills',
      projects: 'projects',
      experience: 'experience',
      certifications: 'certifications',
      opensource: 'opensource',
      contact: 'contact',
    }
    const update = () => {
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 48) {
        setActive('contact')
        return
      }
      const marker = Math.min(200, window.innerHeight * 0.28)
      let current = 'home'
      for (const id of ids) {
        const el = document.getElementById(id)
        if (!el) continue
        if (el.getBoundingClientRect().top <= marker) current = toNav[id]
      }
      setActive(current)
    }

    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  return (
    <header className="island-header">
      <nav className="island-nav" aria-label="Primary navigation">
        <Link to="/" className="island-logo" onClick={() => setOpen(false)} aria-label="Sujal Bolke home">
          <Logo compact />
        </Link>

        <ul className="island-links">
          {nav.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                className={active === item.id ? 'is-active' : ''}
                onClick={() => {
                  setActive(item.id)
                  setOpen(false)
                }}
              >
                {item.label}
                {active === item.id && (
                  <motion.span
                    className="island-active-pill"
                    layoutId="island-nav-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                  />
                )}
              </a>
            </li>
          ))}
        </ul>

        <div className="island-actions">
          <a
            href={resumeHref}
            download="Sujal_Bolke_Resume.pdf"
            className="island-resume"
            aria-label="Download resume PDF"
          >
            <PiDownloadSimpleBold size={14} aria-hidden="true" />
            <span>Resume</span>
          </a>

          <button
            type="button"
            className="island-cmdk"
            onClick={onOpenCommand}
            aria-label="Open command palette (Ctrl+K or Cmd+K)"
            title="Command Palette (⌘K)"
          >
            <PiCommandBold size={13} aria-hidden="true" />
            <span>K</span>
          </button>

          <button
            type="button"
            className="island-theme"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            title={theme === 'dark' ? 'Light mode' : 'Dark mode'}
          >
            {theme === 'dark' ? <PiSunDuotone size={16} /> : <PiMoonDuotone size={16} />}
          </button>

          <button
            type="button"
            className={`island-toggle ${open ? 'is-open' : ''}`}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            <span />
            <span />
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            className="island-drawer"
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.28, ease: [0.32, 0.72, 0, 1] }}
          >
            {nav.map((item, idx) => (
              <motion.a
                key={item.id}
                href={`#${item.id}`}
                className={active === item.id ? 'is-active' : ''}
                onClick={() => {
                  setActive(item.id)
                  setOpen(false)
                }}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.04 * idx, duration: 0.25, ease: [0.32, 0.72, 0, 1] }}
              >
                {item.label}
              </motion.a>
            ))}
            <a
              href={resumeHref}
              download="Sujal_Bolke_Resume.pdf"
              className="island-drawer__resume"
              onClick={() => setOpen(false)}
            >
              <PiDownloadSimpleBold size={15} aria-hidden="true" />
              Download Resume (PDF)
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
