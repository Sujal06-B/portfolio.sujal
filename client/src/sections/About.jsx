import { useEffect, useRef, useState } from 'react'
import { useInView } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { about, openTo, profile } from '../data/content'
import Reveal from '../components/Reveal'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'
import './About.css'

function AnimatedMetric({ value }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.5 })
  const reduce = usePrefersReducedMotion()
  const match = value.match(/^([^0-9]*)(\d+)(.*)$/)
  const [display, setDisplay] = useState(value)

  useEffect(() => {
    if (!inView || reduce || !match) {
      setDisplay(value)
      return
    }
    const prefix = match[1]
    const target = parseInt(match[2], 10)
    const suffix = match[3]
    const duration = 900
    const start = performance.now()

    let raf = 0
    const step = (now) => {
      const t = Math.min(1, (now - start) / duration)
      const eased = 1 - Math.pow(1 - t, 3)
      const current = Math.round(target * eased)
      setDisplay(`${prefix}${current}${suffix}`)
      if (t < 1) raf = requestAnimationFrame(step)
    }
    raf = requestAnimationFrame(step)
    return () => cancelAnimationFrame(raf)
  }, [inView, reduce, value])

  return <span ref={ref}>{display}</span>
}

export default function About() {
  const scrubRef = useRef(null)
  const reduce = usePrefersReducedMotion()

  useEffect(() => {
    if (reduce || !scrubRef.current) return
    gsap.registerPlugin(ScrollTrigger)
    const words = scrubRef.current.querySelectorAll('.scrub-word')
    if (!words.length) return

    const ctx = gsap.context(() => {
      gsap.fromTo(
        words,
        { opacity: 0.22 },
        {
          opacity: 1,
          stagger: 0.05,
          ease: 'none',
          scrollTrigger: {
            trigger: scrubRef.current,
            start: 'top 84%',
            end: 'bottom 58%',
            scrub: true,
          },
        }
      )
    }, scrubRef)

    return () => ctx.revert()
  }, [reduce])

  const leadWords = about.paragraphs[0].split(' ')

  return (
    <section className="section section--compact about" id="about">
      <div className="wrap">
        <Reveal className="section-header">
          <div>
            <div className="eyebrow">Profile &amp; Direction</div>
            <h2 className="section-title">
              Bridging application code and <span className="serif-accent">cloud operations</span>
            </h2>
          </div>
          <p className="section-subtitle">
            {openTo.startDate} across {openTo.workModes.slice(0, 4).join(', ')}, or Remote.
          </p>
        </Reveal>

        <div className="about-editorial">
          <Reveal className="about-prose" delay={0.05}>
            <div className="about-paragraphs" ref={scrubRef}>
              <p>
                {leadWords.map((word, i) => (
                  <span key={`${word}-${i}`} className="scrub-word">
                    {word}{' '}
                  </span>
                ))}
              </p>
              {about.paragraphs.slice(1).map((p) => (
                <p key={p.slice(0, 24)}>{p}</p>
              ))}
            </div>

            <div className="about-roles-row">
              <span className="about-roles-label">Target Roles:</span>
              <div className="about-roles-list">
                {openTo.roles.map((role) => (
                  <span key={role} className="about-role-pill">
                    {role}
                  </span>
                ))}
              </div>
            </div>

            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="about-linkedin-link"
            >
              Connect on LinkedIn (linkedin.com/in/sujalbolke/) ↗
            </a>
          </Reveal>

          <Reveal className="about-metrics-panel" delay={0.1}>
            <div className="about-ledger">
              {about.stats.map((stat) => (
                <div className="ledger-cell" key={stat.label}>
                  <span className="ledger-val">
                    <AnimatedMetric value={stat.value} />
                  </span>
                  <span className="ledger-lbl">{stat.label}</span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
