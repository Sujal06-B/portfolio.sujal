import {
  PiMedalDuotone,
  PiGraduationCapDuotone,
  PiBriefcaseDuotone,
} from 'react-icons/pi'
import { achievements, education, experience } from '../data/content'
import Reveal from '../components/Reveal'
import ExperienceJourney from '../components/ExperienceJourney'
import './Experience.css'

export default function Experience() {
  return (
    <section className="section experience" id="experience">
      <div className="wrap">
        <Reveal className="section-header">
          <div>
            <div className="eyebrow">Experience &amp; Credentials</div>
            <h2 className="section-title">
              Production work, <span className="serif-accent">research</span>, and honors
            </h2>
          </div>
          <p className="section-subtitle">
            Hands-on startup engineering at ORELSE Private Limited, peer-reviewed ML research, and state-level competition wins.
          </p>
        </Reveal>

        <Reveal delay={0.05}>
          <div className="bezel-shell exp-featured-shell">
            <div className="bezel-core exp-featured-core">
              <div className="exp-head">
                <div className="exp-title-group">
                  <span className="exp-icon" aria-hidden>
                    <PiBriefcaseDuotone size={18} />
                  </span>
                  <div>
                    <h3>{experience.role}</h3>
                    <p className="exp-company">
                      {experience.company} · <span>{experience.meta}</span>
                    </p>
                  </div>
                </div>
                <div className="exp-sites">
                  {experience.sites.map((site) => (
                    <a
                      key={site}
                      href={`https://${site}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="exp-site-pill"
                    >
                      {site} ↗
                    </a>
                  ))}
                </div>
              </div>

              <ul className="exp-bullets">
                {experience.bullets.map((bullet) => (
                  <li key={bullet.slice(0, 28)}>{bullet}</li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>

        <div className="exp-split">
          <Reveal delay={0.08}>
            <div className="bezel-shell exp-col-shell">
              <div className="bezel-core exp-col-core">
                <div className="exp-col-head">
                  <PiGraduationCapDuotone size={18} aria-hidden />
                  <h3>Education</h3>
                </div>
                <div className="edu-list">
                  {education.rows.map((row) => (
                    <div className="edu-item" key={row.qual}>
                      <div className="edu-item__top">
                        <strong>{row.qual}</strong>
                        <span className="edu-year">{row.year}</span>
                      </div>
                      <p className="edu-board">{row.board}</p>
                      <span className="edu-score">{row.score}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.12}>
            <div className="bezel-shell exp-col-shell">
              <div className="bezel-core exp-col-core">
                <div className="exp-col-head">
                  <PiMedalDuotone size={18} aria-hidden />
                  <h3>Honors &amp; Certifications</h3>
                </div>
                <div className="honors-list">
                  {achievements.items.map((item) => (
                    <div className="honor-item" key={item.title}>
                      <strong>{item.title}</strong>
                      <span>{item.sub}</span>
                    </div>
                  ))}
                </div>
                <div className="cert-summary">
                  <p>{achievements.cert.body}</p>
                  <div className="cert-summary__tags">
                    {achievements.cert.tags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.14}>
          <ExperienceJourney />
        </Reveal>
      </div>
    </section>
  )
}
