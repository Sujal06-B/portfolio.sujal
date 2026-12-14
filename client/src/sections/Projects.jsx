import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  PiArrowUpRightBold,
  PiCheckCircleDuotone,
  PiGithubLogoDuotone,
  PiWarningCircleDuotone,
  PiWrenchDuotone,
  PiXBold,
} from 'react-icons/pi'
import { projects } from '../data/content'
import Reveal from '../components/Reveal'
import TechIcon from '../components/TechIcon'
import ArchitectureBlueprints from '../components/ArchitectureBlueprints'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'
import './Projects.css'

const FILTERS = [
  { id: 'all', label: 'All Work' },
  { id: 'devops', label: 'DevOps & IaC' },
  { id: 'ai', label: 'AI & Cloud' },
  { id: 'fullstack', label: 'Full-Stack' },
]

function matchesFilter(project, filterId, techFilter) {
  if (techFilter) {
    const keyword = techFilter.toLowerCase().split(' ')[0]
    const haystack = [...project.tech, project.tag, project.solution].join(' ').toLowerCase()
    return haystack.includes(keyword)
  }
  if (filterId === 'all') return true
  if (filterId === 'devops') return ['gitops-cicd', 'aws-vpc-iac', 'k8s-observability'].includes(project.id)
  if (filterId === 'ai') return project.id === 'rice-guard-ai'
  if (filterId === 'fullstack') return project.id === 'hospitality-web'
  return true
}

function ProjectCard({ project, index, featured = false }) {
  const reduce = usePrefersReducedMotion()

  return (
    <motion.div
      layout={!reduce}
      initial={reduce ? false : { opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={reduce ? undefined : { opacity: 0, y: -12 }}
      transition={{ duration: 0.35, delay: index * 0.04, ease: [0.22, 1, 0.36, 1] }}
      className={featured ? 'bento-featured' : 'bento-card'}
    >
      <motion.article
        className="bezel-shell project-shell"
        whileHover={reduce ? undefined : { y: -3 }}
        transition={{ type: 'spring', stiffness: 320, damping: 28 }}
      >
        <div className="bezel-core project-core">
          <div className="project-top">
            <span className="project-index">0{index + 1}</span>
            <span className="project-category">{project.tag}</span>
          </div>

          <h3 className="project-title">{project.title}</h3>

          <div className="case-grid">
            <div className="case-block">
              <div className="case-label">
                <PiWarningCircleDuotone size={18} aria-hidden="true" />
                <span>Problem Solved</span>
              </div>
              <p>{project.problem}</p>
            </div>

            <div className="case-block">
              <div className="case-label">
                <PiWrenchDuotone size={18} aria-hidden="true" />
                <span>DevOps Architecture</span>
              </div>
              <p>{project.solution}</p>
            </div>
          </div>

          <div className="outcomes-wrap">
            <div className="case-label case-label--green">
              <PiCheckCircleDuotone size={18} aria-hidden="true" />
              <span>Outcomes</span>
            </div>
            <div className="project-metrics">
              {project.outcomes.map((m) => (
                <span className="project-metric" key={m}>
                  {m}
                </span>
              ))}
            </div>
          </div>

          <div className="project-footer">
            <div className="project-tools-group">
              <span className="tools-heading">Tools Used</span>
              <div className="project-tech">
                {project.tech.map((t) => (
                  <span key={t}>
                    <TechIcon name={t} size={18} />
                    <span>{t}</span>
                  </span>
                ))}
              </div>
            </div>

            {project.links && project.links.length > 0 && (
              <div className="project-links">
                {project.links.map((link) => {
                  const isGithub = link.href.includes('github.com')
                  return (
                    <a
                      key={link.label}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-link"
                    >
                      {isGithub ? <PiGithubLogoDuotone size={18} /> : <PiArrowUpRightBold size={15} />}
                      <span>{link.label}</span>
                    </a>
                  )
                })}
              </div>
            )}
          </div>
        </div>
      </motion.article>
    </motion.div>
  )
}

export default function Projects({ techFilter, onClearTechFilter }) {
  const [filter, setFilter] = useState('all')
  const filtered = projects.items.filter((p) => matchesFilter(p, filter, techFilter))
  const visible = filtered.length > 0 ? filtered : projects.items

  return (
    <section className="section projects" id="projects">
      <div className="wrap">
        <Reveal className="section-header">
          <div>
            <div className="eyebrow">{projects.tag}</div>
            <h2 className="section-title">
              Systems, pipelines, and <span className="serif-accent">measurable</span> outcomes
            </h2>
          </div>
          <p className="section-subtitle">{projects.subtitle}</p>
        </Reveal>

        <ArchitectureBlueprints />

        <div className="project-controls">
          <div className="project-filters" role="tablist" aria-label="Filter projects by category">
            {FILTERS.map((f) => {
              const active = !techFilter && filter === f.id
              return (
                <button
                  key={f.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  className={`project-filter-btn ${active ? 'is-active' : ''}`}
                  onClick={() => {
                    onClearTechFilter?.()
                    setFilter(f.id)
                  }}
                >
                  <span>{f.label}</span>
                  {active && (
                    <motion.span
                      className="project-filter-pill"
                      layoutId="project-filter-pill"
                      transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                    />
                  )}
                </button>
              )
            })}
          </div>

          {techFilter && (
            <button
              type="button"
              className="tech-filter-clear"
              onClick={onClearTechFilter}
            >
              <TechIcon name={techFilter} size={15} />
              <span>Filtered: {techFilter}</span>
              <PiXBold size={12} aria-hidden="true" />
            </button>
          )}
        </div>

        <motion.div className="bento-grid" layout>
          <AnimatePresence mode="popLayout">
            {visible.map((project, i) => (
              <ProjectCard
                key={project.id}
                project={project}
                index={i}
                featured={project.id === 'gitops-cicd'}
              />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  )
}
