import './Logo.css'

/** Custom SB Monogram - geometric S + B architectural mark */
export default function Logo({ compact = false, className = '' }) {
  return (
    <span className={`brand-logo ${compact ? 'brand-logo--compact' : ''} ${className}`.trim()}>
      <svg
        className="brand-logo__mark"
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <rect
          x="1.5"
          y="1.5"
          width="37"
          height="37"
          rx="10"
          fill="var(--surface)"
          stroke="var(--border-strong)"
          strokeWidth="1.5"
        />
        <path
          d="M18 12H13.5C11.843 12 10.5 13.343 10.5 15C10.5 16.657 11.843 18 13.5 18H16C17.657 18 19 19.343 19 21C19 22.657 17.657 24 16 24H10.5"
          stroke="var(--text)"
          strokeWidth="2.3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M22.5 12V28M22.5 12H26.5C28.157 12 29.5 13.343 29.5 15C29.5 16.657 28.157 18 26.5 18H22.5M22.5 18H27C28.657 18 30 19.343 30 21V25C30 26.657 28.657 28 27 28H22.5"
          stroke="var(--green)"
          strokeWidth="2.3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      {!compact && (
        <span className="brand-logo__word">
          <span className="brand-logo__name">sujal</span>
          <span className="brand-logo__dot">.</span>
          <span className="brand-logo__role">bolke</span>
        </span>
      )}
    </span>
  )
}
