import { motion } from 'framer-motion'
import { PiArrowUpRightBold, PiGitPullRequestDuotone } from 'react-icons/pi'
import { FaGithub, FaLinkedin, FaInstagram, FaEnvelope } from 'react-icons/fa'
import { openSource, profile } from '../data/content'
import Reveal from '../components/Reveal'
import TechIcon from '../components/TechIcon'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'
import './OpenSource.css'

export default function OpenSource() {
  const reduce = usePrefersReducedMotion()

  return (
    <section className="section section--compact opensource" id="opensource">
      <div className="wrap">
        <Reveal className="section-header">
          <div>
            <div className="eyebrow">{openSource.tag}</div>
            <h2 className="section-title">
              Open source &amp; <span className="serif-accent">community</span> tooling
            </h2>
          </div>
          <p className="section-subtitle">{openSource.subtitle}</p>
        </Reveal>

        <div className="oss-ledger">
          {openSource.items.map((item, idx) => (
            <Reveal key={item.id} delay={0.04 * idx}>
              <motion.article
                className="oss-row"
                whileHover={reduce ? undefined : { x: 4 }}
                transition={{ type: 'spring', stiffness: 360, damping: 28 }}
              >
                <div className="oss-row__left">
                  <div className="oss-row__meta">
                    <span className="oss-repo">
                      <PiGitPullRequestDuotone size={19} aria-hidden="true" />
                      <span>{item.repo}</span>
                    </span>
                    <span className="oss-status">{item.status}</span>
                  </div>
                  <h3>{item.title}</h3>
                  <p className="oss-summary">{item.summary}</p>
                </div>

                <div className="oss-row__right">
                  <div className="oss-tech">
                    {item.tech.map((t) => (
                      <span key={t}>
                        <TechIcon name={t} size={17} />
                        <span>{t}</span>
                      </span>
                    ))}
                  </div>
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="oss-link"
                  >
                    <span>View PR</span>
                    <PiArrowUpRightBold size={13} aria-hidden="true" />
                  </a>
                </div>
              </motion.article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.12}>
          <div className="oss-social-bar">
            <span className="oss-social-label">Connect &amp; follow my work</span>
            <div className="oss-social-links">
              <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                <FaGithub size={20} />
                <span>GitHub</span>
              </a>
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                <FaLinkedin size={20} />
                <span>LinkedIn</span>
              </a>
              <a href={profile.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                <FaInstagram size={20} />
                <span>Instagram</span>
              </a>
              <a href={`mailto:${profile.email}`} aria-label="Email">
                <FaEnvelope size={18} />
                <span>Email</span>
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
