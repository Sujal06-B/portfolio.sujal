import { Link } from 'react-router-dom'
import { PiArrowLeftBold, PiEnvelopeSimpleDuotone } from 'react-icons/pi'
import Logo from '../components/Logo'
import './NotFound.css'

export default function NotFound() {
  return (
    <main className="not-found">
      <div className="not-found__inner bezel-shell">
        <div className="bezel-core" style={{ padding: '44px 36px' }}>
          <Logo />
          <p className="not-found__code" style={{ marginTop: 24 }}>404</p>
          <h1>This route is offline</h1>
          <p className="not-found__copy">
            The page you asked for is not in this deploy. Head home and keep exploring the portfolio.
          </p>
          <div className="not-found__actions">
            <Link to="/" className="btn-pill btn-pill--primary">
              <span>Back to home</span>
              <span className="btn-pill__icon" aria-hidden="true">
                <PiArrowLeftBold size={14} />
              </span>
            </Link>
            <a href="mailto:bolkesujal@gmail.com" className="btn-pill btn-pill--ghost">
              <span>Contact me</span>
              <span className="btn-pill__icon" aria-hidden="true">
                <PiEnvelopeSimpleDuotone size={15} />
              </span>
            </a>
          </div>
        </div>
      </div>
    </main>
  )
}
