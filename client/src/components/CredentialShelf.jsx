import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { PiBookOpenDuotone, PiMagnifyingGlassPlusDuotone, PiXBold } from 'react-icons/pi'
import TechIcon from './TechIcon'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'
import './CredentialShelf.css'

const SPINE_PALETTES = ['cobalt', 'amber', 'slate', 'emerald']

/**
 * #8 Book Flip (adapted as a Credential Dossier Shelf): Hovering pulls a
 * credential spine off the shelf; clicking flips it open into a full dossier.
 */
export default function CredentialShelf({ featured = [], scans = [], onOpenScan }) {
  const [openId, setOpenId] = useState(featured[0]?.id || null)
  const reduce = usePrefersReducedMotion()

  const activeItem = featured.find((f) => f.id === openId) || null

  const findMatchingScan = (item) => {
    if (!item) return null
    if (item.id === 'jsri-paper') return scans.find((s) => s.id === 'rice-conf')
    if (item.id === 'technoparv-gold') return scans.find((s) => s.id === 'technoparv')
    if (item.id === 'sarathi-diploma') return scans.find((s) => s.id === 'deep-diploma')
    return null
  }

  const matchedScan = findMatchingScan(activeItem)

  return (
    <div className="cred-shelf-wrap">
      <div className="cred-shelf__head">
        <span className="cred-shelf__kicker">
          <PiBookOpenDuotone size={16} aria-hidden="true" />
          <span>INTERACTIVE CREDENTIAL SHELF · CLICK A SPINE TO OPEN</span>
        </span>
      </div>

      <div className="cred-shelf" role="tablist" aria-label="Credential dossier shelf">
        {featured.map((item, idx) => {
          const isOpen = item.id === openId
          const palette = SPINE_PALETTES[idx % SPINE_PALETTES.length]
          return (
            <motion.button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={isOpen}
              className={`cred-spine cred-spine--${palette} ${isOpen ? 'is-open' : ''}`}
              onClick={() => setOpenId(isOpen ? null : item.id)}
              whileHover={reduce ? undefined : { y: -12, rotateZ: -1.5 }}
              whileTap={reduce ? undefined : { scale: 0.98 }}
              transition={{ type: 'spring', stiffness: 320, damping: 24 }}
            >
              <span className="cred-spine__year">{item.badge.split('·').pop()?.trim()}</span>
              <span className="cred-spine__title">{item.title}</span>
              <span className="cred-spine__issuer">{item.issuer}</span>
            </motion.button>
          )
        })}
      </div>

      <AnimatePresence mode="wait">
        {activeItem && (
          <motion.div
            key={activeItem.id}
            className="bezel-shell cred-dossier-shell"
            role="tabpanel"
            initial={reduce ? false : { opacity: 0, rotateX: -14, y: 12 }}
            animate={{ opacity: 1, rotateX: 0, y: 0 }}
            exit={reduce ? undefined : { opacity: 0, rotateX: 10, y: -8 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            style={{ transformPerspective: 900 }}
          >
            <div className="bezel-core cred-dossier">
              <div className="cred-dossier__top">
                <div>
                  <span className="cred-dossier__badge">{activeItem.badge}</span>
                  <h3>{activeItem.title}</h3>
                  <p className="cred-dossier__issuer">{activeItem.issuer}</p>
                </div>
                <button
                  type="button"
                  className="cred-dossier__close"
                  onClick={() => setOpenId(null)}
                  aria-label="Close dossier"
                >
                  <PiXBold size={16} />
                </button>
              </div>

              <p className="cred-dossier__detail">{activeItem.detail}</p>

              <div className="cred-dossier__footer">
                <div className="cred-dossier__tech">
                  {activeItem.tech.map((t) => (
                    <span key={t}>
                      <TechIcon name={t} size={16} />
                      <span>{t}</span>
                    </span>
                  ))}
                </div>

                {matchedScan && onOpenScan && (
                  <button
                    type="button"
                    className="cred-dossier__scan-btn"
                    onClick={() => onOpenScan(matchedScan)}
                  >
                    <PiMagnifyingGlassPlusDuotone size={16} aria-hidden="true" />
                    <span>Inspect verified scan</span>
                  </button>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
