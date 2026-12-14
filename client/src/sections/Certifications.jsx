import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { PiCaretDownBold, PiMagnifyingGlassPlusDuotone, PiXBold } from 'react-icons/pi'
import { certifications } from '../data/content'
import Reveal from '../components/Reveal'
import CredentialShelf from '../components/CredentialShelf'
import './Certifications.css'

export default function Certifications() {
  const [showAll, setShowAll] = useState(false)
  const [preview, setPreview] = useState(null)

  useEffect(() => {
    if (!preview) return
    const onKey = (e) => {
      if (e.key === 'Escape') setPreview(null)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [preview])

  return (
    <section className="section certifications" id="certifications">
      <div className="wrap">
        <Reveal className="section-header">
          <div>
            <div className="eyebrow">{certifications.tag}</div>
            <h2 className="section-title">
              Verified <span className="serif-accent">certifications</span> &amp; honors
            </h2>
          </div>
          <p className="section-subtitle">{certifications.subtitle}</p>
        </Reveal>

        <CredentialShelf
          featured={certifications.featured}
          scans={certifications.items}
          onOpenScan={(cert) => setPreview(cert)}
        />

        <Reveal delay={0.14} className="certs-drawer-wrap">
          <button
            type="button"
            className="certs-toggle-btn"
            aria-expanded={showAll}
            onClick={() => setShowAll((v) => !v)}
          >
            <span>
              {showAll
                ? 'Hide verified certificate scans'
                : `View ${certifications.items.length} verified certificate & competition scans`}
            </span>
            <PiCaretDownBold
              size={14}
              className={showAll ? 'is-rotated' : ''}
              aria-hidden="true"
            />
          </button>

          <AnimatePresence>
            {showAll && (
              <motion.div
                className="certs-grid"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.28, ease: [0.32, 0.72, 0, 1] }}
              >
                {certifications.items.map((cert) => (
                  <button
                    type="button"
                    className="cert-card cert-card--interactive"
                    key={cert.id}
                    onClick={() => setPreview(cert)}
                    aria-label={`Preview ${cert.title}`}
                  >
                    <div className="cert-card__img">
                      <img
                        src={`${import.meta.env.BASE_URL}${cert.image}`}
                        alt={`${cert.title} - ${cert.org}`}
                        loading="lazy"
                      />
                      <span className="cert-card__zoom" aria-hidden="true">
                        <PiMagnifyingGlassPlusDuotone size={18} />
                      </span>
                    </div>
                    <div className="cert-card__body">
                      <span className="cert-card__score">{cert.score}</span>
                      <h4>{cert.title}</h4>
                      <p>{cert.org}</p>
                    </div>
                  </button>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </Reveal>
      </div>

      <AnimatePresence>
        {preview && (
          <motion.div
            className="cert-lightbox"
            role="dialog"
            aria-modal="true"
            aria-label={preview.title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setPreview(null)}
          >
            <motion.div
              className="cert-lightbox__dialog"
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 8 }}
              transition={{ duration: 0.22, ease: [0.32, 0.72, 0, 1] }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="cert-lightbox__head">
                <div>
                  <strong>{preview.title}</strong>
                  <span>{preview.org} - {preview.score}</span>
                </div>
                <button
                  type="button"
                  className="cert-lightbox__close"
                  onClick={() => setPreview(null)}
                  aria-label="Close preview"
                >
                  <PiXBold size={16} />
                </button>
              </div>
              <img
                src={`${import.meta.env.BASE_URL}${preview.image}`}
                alt={`${preview.title} - ${preview.org}`}
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
