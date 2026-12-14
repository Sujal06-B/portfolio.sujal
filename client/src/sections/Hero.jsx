import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { PiArrowUpRightBold, PiDownloadSimpleBold } from 'react-icons/pi'
import { FaGithub, FaLinkedin, FaInstagram } from 'react-icons/fa'
import { hero, profile } from '../data/content'
import { HeroGraphicViewport } from '../components/InfraGraphics'
import TechMarquee from '../components/TechMarquee'
import WarpedGrid from '../components/WarpedGrid'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'
import './Hero.css'

const ease = [0.22, 1, 0.36, 1]

const SPECIALIZATIONS = [
  'DevOps & Cloud Engineer',
  'Kubernetes & GitOps Architect',
  'Terraform & AWS IaC',
  'Full-Stack MERN & Python',
]

export default function Hero({ onOpenCommand }) {
  const reduce = usePrefersReducedMotion()
  const graphicSrc = `${import.meta.env.BASE_URL}${hero.graphic}`
  const [specIdx, setSpecIdx] = useState(0)

  useEffect(() => {
    if (reduce) return
    const timer = setInterval(() => {
      setSpecIdx((i) => (i + 1) % SPECIALIZATIONS.length)
    }, 2800)
    return () => clearInterval(timer)
  }, [reduce])

  return (
    <section id="home" className="hero-root" aria-labelledby="hero-heading">
      <WarpedGrid />
      <div className="hero-shell wrap">
        <div className="hero-copy">
          <div className="eyebrow hero-eyebrow">
            <AnimatePresence mode="wait">
              <motion.span
                key={SPECIALIZATIONS[specIdx]}
                initial={reduce ? false : { opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduce ? undefined : { opacity: 0, y: -6 }}
                transition={{ duration: 0.25, ease }}
              >
                {SPECIALIZATIONS[specIdx]}
              </motion.span>
            </AnimatePresence>
          </div>

          <h1 id="hero-heading" className="hero-title">
            <span className="hero-title__clip">
              <motion.span
                className="hero-title__line"
                initial={reduce ? false : { y: '105%' }}
                animate={{ y: '0%' }}
                transition={{ duration: 0.72, delay: 0.06, ease }}
              >
                I architect <span className="serif-accent">cloud systems</span>
              </motion.span>
            </span>
            <span className="hero-title__clip">
              <motion.span
                className="hero-title__line"
                initial={reduce ? false : { y: '105%' }}
                animate={{ y: '0%' }}
                transition={{ duration: 0.72, delay: 0.16, ease }}
              >
                and ship resilient code.
              </motion.span>
            </span>
          </h1>

          <motion.p
            className="hero-bio"
            initial={reduce ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.26, ease }}
          >
            <strong>{profile.name}</strong> - Engineering CI/CD pipelines, Kubernetes clusters, and production MERN / Python platforms at ORELSE Private Limited.
          </motion.p>

          <motion.div
            className="hero-actions"
            initial={reduce ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.34, ease }}
          >
            <a href="#projects" className="btn-pill btn-pill--primary">
              <span>Selected work</span>
              <span className="btn-pill__icon" aria-hidden="true">
                <PiArrowUpRightBold size={14} />
              </span>
            </a>

            <a
              href={`${import.meta.env.BASE_URL}${profile.resume}`}
              download="Sujal_Bolke_Resume.pdf"
              className="btn-pill btn-pill--ghost"
            >
              <span>Download resume</span>
              <span className="btn-pill__icon" aria-hidden="true">
                <PiDownloadSimpleBold size={14} />
              </span>
            </a>
          </motion.div>

          <motion.div
            className="hero-meta-row"
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.5 }}
          >
            <nav className="hero-socials" aria-label="Social links">
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
              >
                <FaGithub size={18} />
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
              >
                <FaLinkedin size={18} />
              </a>
              <a
                href={profile.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
              >
                <FaInstagram size={18} />
              </a>
            </nav>
            <span className="hero-meta-sep" aria-hidden="true" />
            <span className="hero-availability">Open to DevOps · Cloud · SRE · Full-Stack</span>
            {onOpenCommand && (
              <>
                <span className="hero-meta-sep" aria-hidden="true" />
                <button type="button" className="hero-cmdk-hint" onClick={onOpenCommand}>
                  Press <kbd>⌘K</kbd> for shortcuts
                </button>
              </>
            )}
          </motion.div>

          <motion.div
            className="hero-telemetry"
            initial={reduce ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.58, ease }}
            aria-label="Engineering impact metrics"
          >
            {hero.telemetry.map((item) => (
              <div className="hero-telemetry__cell" key={item.label}>
                <span className="hero-telemetry__val">{item.value}</span>
                <span className="hero-telemetry__lbl">{item.label}</span>
              </div>
            ))}
          </motion.div>
        </div>

        <aside className="hero-visual">
          <HeroGraphicViewport
            src={graphicSrc}
            alt={`Architectural DevOps & Full-Stack illustration for ${profile.name}`}
          />
        </aside>
      </div>

      <div className="wrap">
        <TechMarquee />
      </div>
    </section>
  )
}
