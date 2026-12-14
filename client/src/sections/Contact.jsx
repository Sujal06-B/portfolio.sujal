import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  PiArrowUpRightBold,
  PiCheckBold,
  PiCopyDuotone,
  PiDownloadSimpleBold,
  PiEnvelopeSimpleDuotone,
  PiGithubLogoDuotone,
  PiLinkedinLogoDuotone,
  PiPhoneDuotone,
} from 'react-icons/pi'
import { contact, profile } from '../data/content'
import Reveal from '../components/Reveal'
import './Contact.css'

export default function Contact() {
  const [copied, setCopied] = useState(false)

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2200)
    } catch {
      window.location.href = `mailto:${profile.email}`
    }
  }

  return (
    <section className="section contact" id="contact">
      <div className="wrap">
        <Reveal>
          <div className="bezel-shell">
            <div className="bezel-core contact-core">
              <div className="eyebrow">Get in touch</div>
              <h2 className="contact-title">
                Let&apos;s engineer something <span className="serif-accent">reliable</span>
              </h2>
              <p className="contact-body">{contact.body}</p>

              <div className="contact-cards">
                <a href={`mailto:${profile.email}`} className="contact-card">
                  <span className="contact-card__icon" aria-hidden="true">
                    <PiEnvelopeSimpleDuotone size={20} />
                  </span>
                  <div className="contact-card__text">
                    <span className="contact-card__label">Email</span>
                    <span className="contact-card__value">{profile.email}</span>
                  </div>
                  <PiArrowUpRightBold size={14} className="contact-card__arrow" aria-hidden="true" />
                </a>

                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-card"
                >
                  <span className="contact-card__icon" aria-hidden="true">
                    <PiGithubLogoDuotone size={20} />
                  </span>
                  <div className="contact-card__text">
                    <span className="contact-card__label">GitHub</span>
                    <span className="contact-card__value">@Sujal06-B</span>
                  </div>
                  <PiArrowUpRightBold size={14} className="contact-card__arrow" aria-hidden="true" />
                </a>
              </div>

              <div className="contact-actions">
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-pill btn-pill--primary"
                >
                  <span>Connect on LinkedIn</span>
                  <span className="btn-pill__icon" aria-hidden="true">
                    <PiLinkedinLogoDuotone size={16} />
                  </span>
                </a>

                <button
                  type="button"
                  onClick={copyEmail}
                  className="btn-pill btn-pill--ghost"
                  aria-label="Copy email address to clipboard"
                >
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.span
                      key={copied ? 'copied' : 'copy'}
                      initial={{ opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      transition={{ duration: 0.16 }}
                    >
                      {copied ? 'Email copied' : 'Copy email'}
                    </motion.span>
                  </AnimatePresence>
                  <span className="btn-pill__icon" aria-hidden="true">
                    {copied ? <PiCheckBold size={14} /> : <PiCopyDuotone size={15} />}
                  </span>
                </button>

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
              </div>

              <div className="contact-links">
                <a href={profile.phoneHref}>
                  <PiPhoneDuotone size={14} aria-hidden="true" />
                  <span>{profile.phone}</span>
                </a>
                <a href={profile.instagram} target="_blank" rel="noopener noreferrer">
                  Instagram <PiArrowUpRightBold size={12} aria-hidden="true" />
                </a>
                <span>{profile.location}</span>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
