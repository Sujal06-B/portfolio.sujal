import { useEffect, useRef, useState } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { PiArrowUpBold, PiArrowRightBold } from 'react-icons/pi'
import { FaGithub, FaLinkedin, FaInstagram, FaEnvelope } from 'react-icons/fa'
import { nav, profile } from '../data/content'
import Logo from './Logo'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'
import './Footer.css'

function getIstTime() {
  try {
    return new Intl.DateTimeFormat('en-IN', {
      timeZone: 'Asia/Kolkata',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    }).format(new Date())
  } catch {
    return 'IST'
  }
}

export default function Footer() {
  const year = new Date().getFullYear()
  const canvasRef = useRef(null)
  const reduce = usePrefersReducedMotion()
  const [istTime, setIstTime] = useState(getIstTime)
  const [hoveredCta, setHoveredCta] = useState(false)

  useEffect(() => {
    const id = setInterval(() => setIstTime(getIstTime()), 30000)
    return () => clearInterval(id)
  }, [])

  const { scrollYProgress } = useScroll({
    target: canvasRef,
    offset: ['start end', 'end end'],
  })

  const watermarkY = useTransform(scrollYProgress, [0, 1], [68, -8])
  const crowdY = useTransform(scrollYProgress, [0, 1], [26, 0])

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' })
  }

  return (
    <footer className="editorial-footer">
      <div className="wrap editorial-footer__top">
        <div className="editorial-footer__meta">
          <Logo />
          <nav className="editorial-footer__nav" aria-label="Footer navigation">
            {nav.map((item) => (
              <a key={item.id} href={`#${item.id}`}>
                {item.label}
              </a>
            ))}
            <a
              href={`${import.meta.env.BASE_URL}${profile.resume}`}
              download="Sujal_Bolke_Resume.pdf"
            >
              Resume
            </a>
          </nav>
          <span className="editorial-footer__copy">
            Kolhapur, IN · {istTime} IST · &copy; {year} {profile.name}
          </span>
        </div>

        <div className="editorial-footer__headline-row">
          <a
            href="#contact"
            className="editorial-footer__headline-link"
            onMouseEnter={() => setHoveredCta(true)}
            onMouseLeave={() => setHoveredCta(false)}
          >
            <span className="editorial-footer__headline">
              {hoveredCta ? "Let's ship something" : 'See you around.'}
            </span>
            {hoveredCta && <PiArrowRightBold size={24} className="headline-arrow" aria-hidden="true" />}
          </a>

          <div className="editorial-footer__right">
            <div className="editorial-footer__socials">
              <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                <FaGithub size={17} />
              </a>
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                <FaLinkedin size={17} />
              </a>
              <a href={profile.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                <FaInstagram size={17} />
              </a>
              <a href={`mailto:${profile.email}`} aria-label="Email">
                <FaEnvelope size={16} />
              </a>
            </div>
            <button type="button" onClick={scrollToTop} className="editorial-footer__top-btn">
              <span>Back to top</span>
              <PiArrowUpBold size={13} aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      <div className="editorial-footer__canvas" ref={canvasRef}>
        <motion.div
          className="editorial-footer__watermark"
          style={reduce ? undefined : { y: watermarkY }}
          aria-hidden="true"
        >
          SUJAL.
        </motion.div>

        <motion.div
          className="editorial-footer__crowd"
          style={reduce ? undefined : { y: crowdY }}
        >
          <img
            src={`${import.meta.env.BASE_URL}footer-crowd.jpg`}
            alt="Editorial illustration of Sujal Bolke surrounded by engineers and collaborators"
            loading="lazy"
          />
        </motion.div>

        <p className="editorial-footer__whisper">
          Finally, some traffic on my website.
        </p>
      </div>
    </footer>
  )
}
