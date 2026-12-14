import { Suspense, lazy, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { PipelineVisualizer, ProjectArchitectureDiagram } from './InfraGraphics'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'
import './ArchitectureBlueprints.css'

const Project3DPreview = lazy(() => import('./Project3DPreview'))

const BLUEPRINTS = [
  {
    id: 'gitops',
    tab: '01 · CI/CD GitOps',
    title: 'End-to-End GitOps CI/CD Pipeline',
    summary: 'Zero-touch GitHub Actions delivery with Trivy CVE gating, <75MB multi-stage Docker builds, AWS ECR, and Kubernetes HPA rolling updates.',
  },
  {
    id: 'vpc',
    tab: '02 · 3-Tier AWS VPC',
    title: 'Automated 3-Tier AWS VPC Architecture',
    summary: 'Modular Terraform HCL across 2 Availability Zones with public/private subnets, NAT Gateways, S3 + DynamoDB state locking, and Ansible hardening.',
  },
  {
    id: 'mlserving',
    tab: '03 · ML Microservice',
    title: 'Rice Guard AI Containerized Serving',
    summary: 'Hybrid MobileNetV2 + DenseNet121 + ResNet50V2 ensemble packaged in Docker serving a <200ms Django REST API on AWS.',
  },
  {
    id: 'observability',
    tab: '04 · K8s Observability',
    title: 'Prometheus & Grafana Telemetry Stack',
    summary: 'Real-time pod and node metrics via Node Exporter + kube-state-metrics, PromQL Alertmanager rules, and unified SLO dashboards.',
  },
]

export default function ArchitectureBlueprints() {
  const [activeId, setActiveId] = useState('gitops')
  const reduce = usePrefersReducedMotion()
  const active = BLUEPRINTS.find((b) => b.id === activeId) || BLUEPRINTS[0]

  return (
    <div className="bezel-shell arch-bp-shell">
      <div className="arch-bp">
        <div className="arch-bp__head">
          <div className="arch-bp__head-grid">
            <div>
              <span className="arch-bp__kicker">ARCHITECTURE BLUEPRINTS · 3D + INTERACTIVE NODES</span>
              <h3 className="arch-bp__title">{active.title}</h3>
              <p className="arch-bp__summary">{active.summary}</p>
            </div>
            {!reduce && (
              <div className="arch-bp__3d" aria-label={`3D topology for ${active.title}`}>
                <Suspense fallback={null}>
                  <Project3DPreview type={active.id} />
                </Suspense>
                <span className="arch-bp__3d-hint">DRAG 3D TOPOLOGY</span>
              </div>
            )}
          </div>

          <div className="arch-bp__tabs" role="tablist" aria-label="Architecture blueprints">
            {BLUEPRINTS.map((bp) => {
              const isSelected = bp.id === activeId
              return (
                <button
                  key={bp.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  className={`arch-bp__tab ${isSelected ? 'is-active' : ''}`}
                  onClick={() => setActiveId(bp.id)}
                >
                  <span>{bp.tab}</span>
                  {isSelected && (
                    <motion.span
                      className="arch-bp__pill"
                      layoutId="arch-bp-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    />
                  )}
                </button>
              )
            })}
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={active.id}
            role="tabpanel"
            initial={reduce ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? undefined : { opacity: 0, y: -6 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="arch-bp__body"
          >
            {active.id === 'gitops' ? (
              <PipelineVisualizer />
            ) : (
              <ProjectArchitectureDiagram type={active.id} />
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  )
}
