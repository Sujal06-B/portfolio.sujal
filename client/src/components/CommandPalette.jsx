import { useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  PiArrowRightBold,
  PiCommandBold,
  PiCopyDuotone,
  PiDownloadSimpleBold,
  PiFileTextDuotone,
  PiFunnelDuotone,
  PiMagnifyingGlassBold,
  PiMoonDuotone,
  PiSunDuotone,
} from 'react-icons/pi'
import { nav, profile } from '../data/content'
import { useTheme } from '../context/ThemeContext'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'
import './CommandPalette.css'

const TECH_FILTERS = ['Docker', 'Kubernetes', 'Terraform', 'AWS', 'Python', 'React.js']

export default function CommandPalette({ open, onClose, onSelectTech }) {
  const [query, setQuery] = useState('')
  const [activeIdx, setActiveIdx] = useState(0)
  const [copied, setCopied] = useState(false)
  const inputRef = useRef(null)
  const { theme, toggleTheme } = useTheme()
  const reduce = usePrefersReducedMotion()

  const items = useMemo(() => {
    const navItems = nav.map((n, i) => ({
      id: `nav-${n.id}`,
      group: 'Navigate',
      label: `Go to ${n.label}`,
      hint: `#${n.id}`,
      shortcut: `${i + 1}`,
      icon: PiArrowRightBold,
      action: () => {
        const el = document.getElementById(n.id)
        if (el) el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' })
        onClose()
      },
    }))

    const filterItems = TECH_FILTERS.map((tech) => ({
      id: `tech-${tech}`,
      group: 'Filter Projects',
      label: `Filter projects by ${tech}`,
      hint: 'Projects',
      icon: PiFunnelDuotone,
      action: () => {
        onSelectTech?.(tech)
        onClose()
      },
    }))

    const actionItems = [
      {
        id: 'act-copy-email',
        group: 'Actions',
        label: copied ? 'Copied email to clipboard' : `Copy email (${profile.email})`,
        hint: 'Clipboard',
        icon: PiCopyDuotone,
        action: async () => {
          try {
            await navigator.clipboard.writeText(profile.email)
            setCopied(true)
            setTimeout(() => {
              setCopied(false)
              onClose()
            }, 650)
          } catch {
            window.location.href = `mailto:${profile.email}`
            onClose()
          }
        },
      },
      {
        id: 'act-resume',
        group: 'Actions',
        label: 'Download Resume (PDF)',
        hint: 'Sujal_Bolke_Resume.pdf',
        icon: PiDownloadSimpleBold,
        action: () => {
          const a = document.createElement('a')
          a.href = `${import.meta.env.BASE_URL}${profile.resume}`
          a.download = 'Sujal_Bolke_Resume.pdf'
          a.click()
          onClose()
        },
      },
      {
        id: 'act-theme',
        group: 'Actions',
        label: `Switch to ${theme === 'dark' ? 'Light' : 'Dark'} mode`,
        hint: 'Appearance',
        shortcut: 'T',
        icon: theme === 'dark' ? PiSunDuotone : PiMoonDuotone,
        action: () => {
          toggleTheme()
          onClose()
        },
      },
      {
        id: 'act-llms',
        group: 'AI & Crawlers',
        label: 'Open AI-readable portfolio (llms.txt)',
        hint: 'Markdown',
        icon: PiFileTextDuotone,
        action: () => {
          window.open(`${import.meta.env.BASE_URL}llms.txt`, '_blank', 'noopener,noreferrer')
          onClose()
        },
      },
    ]

    return [...navItems, ...actionItems, ...filterItems]
  }, [copied, onClose, onSelectTech, reduce, theme, toggleTheme])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return items
    return items.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q) ||
        (item.hint && item.hint.toLowerCase().includes(q))
    )
  }, [items, query])

  useEffect(() => {
    if (open) {
      setQuery('')
      setActiveIdx(0)
      setTimeout(() => inputRef.current?.focus(), 20)
    }
  }, [open])

  useEffect(() => {
    if (!open) return
    const onKey = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        onClose()
      } else if (e.key === 'ArrowDown') {
        e.preventDefault()
        setActiveIdx((i) => (filtered.length ? (i + 1) % filtered.length : 0))
      } else if (e.key === 'ArrowUp') {
        e.preventDefault()
        setActiveIdx((i) => (filtered.length ? (i - 1 + filtered.length) % filtered.length : 0))
      } else if (e.key === 'Enter' && filtered[activeIdx]) {
        e.preventDefault()
        filtered[activeIdx].action()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [activeIdx, filtered, onClose, open])

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="cmdk-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label="Command palette"
        >
          <motion.div
            className="cmdk-dialog"
            initial={reduce ? false : { opacity: 0, scale: 0.96, y: -12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={reduce ? undefined : { opacity: 0, scale: 0.96, y: -8 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="cmdk-input-row">
              <PiMagnifyingGlassBold size={16} className="cmdk-search-icon" aria-hidden="true" />
              <input
                ref={inputRef}
                type="text"
                className="cmdk-input"
                placeholder="Type a command, section, or stack (e.g. Kubernetes, Resume)..."
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value)
                  setActiveIdx(0)
                }}
              />
              <kbd className="cmdk-kbd">ESC</kbd>
            </div>

            <div className="cmdk-list" role="listbox">
              {filtered.length === 0 ? (
                <div className="cmdk-empty">No matching commands for &ldquo;{query}&rdquo;</div>
              ) : (
                filtered.map((item, idx) => {
                  const Icon = item.icon
                  const isSelected = idx === activeIdx
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="option"
                      aria-selected={isSelected}
                      className={`cmdk-item ${isSelected ? 'is-selected' : ''}`}
                      onMouseEnter={() => setActiveIdx(idx)}
                      onClick={item.action}
                    >
                      <span className="cmdk-item__left">
                        <Icon size={15} className="cmdk-item__icon" aria-hidden="true" />
                        <span className="cmdk-item__label">{item.label}</span>
                      </span>
                      <span className="cmdk-item__right">
                        <span className="cmdk-item__hint">{item.group}</span>
                        {item.shortcut && <kbd className="cmdk-kbd">{item.shortcut}</kbd>}
                      </span>
                    </button>
                  )
                })
              )}
            </div>

            <div className="cmdk-footer">
              <span>
                <PiCommandBold size={12} aria-hidden="true" /> K to toggle
              </span>
              <span>↑↓ navigate · ↵ select · T theme</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
