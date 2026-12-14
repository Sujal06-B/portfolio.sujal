import { Suspense, lazy, useState, useRef } from 'react'
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion'
import {
  PiGitBranchDuotone,
  PiShieldCheckDuotone,
  PiCubeDuotone,
  PiCloudArrowUpDuotone,
  PiHardDrivesDuotone,
  PiPulseDuotone,
  PiGlobeDuotone,
  PiLockKeyDuotone,
  PiCpuDuotone,
  PiGraphDuotone,
  PiBellRingingDuotone,
  PiChartLineUpDuotone,
  PiLightningDuotone,
  PiDeviceMobileDuotone,
  PiArrowRightBold,
} from 'react-icons/pi'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'
import DotMatrixReveal from './DotMatrixReveal'
import './InfraGraphics.css'

const Hero3DScene = lazy(() => import('./Hero3DScene'))

const PIPELINE_STAGES = [
  {
    id: 'commit',
    step: '01',
    label: 'Git Push',
    tool: 'Trunk / Main',
    icon: PiGitBranchDuotone,
    metric: 'Branch Protected',
    detail: 'Semantic commit triggers automated webhook on protected main branch.',
  },
  {
    id: 'ci',
    step: '02',
    label: 'CI & Scan',
    tool: 'GitHub Actions + Trivy',
    icon: PiShieldCheckDuotone,
    metric: '0 Critical CVEs',
    detail: 'Runs unit tests, linting, and Trivy container vulnerability scanning.',
  },
  {
    id: 'build',
    step: '03',
    label: 'Containerize',
    tool: 'Multi-Stage Docker',
    icon: PiCubeDuotone,
    metric: '<75MB Image',
    detail: 'Compiles distroless / multi-stage image with 100% dev-to-prod parity.',
  },
  {
    id: 'registry',
    step: '04',
    label: 'Artifact Push',
    tool: 'AWS ECR',
    icon: PiCloudArrowUpDuotone,
    metric: 'Immutable Tag',
    detail: 'Signs and pushes tagged container artifact to private AWS ECR repository.',
  },
  {
    id: 'deploy',
    step: '05',
    label: 'Orchestrate',
    tool: 'Kubernetes + HPA',
    icon: PiHardDrivesDuotone,
    metric: '99.9% Uptime',
    detail: 'Rolling update via NGINX Ingress with Readiness Probes & Horizontal Pod Autoscaling.',
  },
  {
    id: 'observe',
    step: '06',
    label: 'Observe',
    tool: 'Prometheus + Grafana',
    icon: PiPulseDuotone,
    metric: '<200ms p95',
    detail: 'Live PromQL metrics, Alertmanager rules, and operational health dashboards.',
  },
]

const MINI_DIAGRAMS = {
  vpc: {
    caption: '3-Tier AWS VPC Topology (Click any node to inspect)',
    nodes: [
      {
        label: 'Terraform HCL',
        sub: 'S3 + DynamoDB Lock',
        icon: PiCubeDuotone,
        detail: 'Remote backend state locking prevents concurrent apply conflicts across team environments.',
        sla: 'Zero Drift',
      },
      {
        label: 'Public Subnet',
        sub: 'IGW + NAT Gateway',
        icon: PiGlobeDuotone,
        detail: 'Routes ingress traffic cleanly across 2 Availability Zones with redundant NAT Gateways.',
        sla: '2 AZ Redundant',
      },
      {
        label: 'Private Subnet',
        sub: 'Hardened EC2 Nodes',
        icon: PiLockKeyDuotone,
        detail: 'Isolated compute nodes with zero direct public IP exposure and strict security groups.',
        sla: 'Private Isolation',
      },
      {
        label: 'Ansible Roles',
        sub: 'Docker + Firewall',
        icon: PiShieldCheckDuotone,
        detail: 'Idempotent playbooks install Docker runtimes, UFW rules, and SSH hardening automatically.',
        sla: 'Auto-Hardened',
      },
    ],
  },
  mlserving: {
    caption: 'Containerized Deep Learning Inference Flow (Click any node)',
    sparkline: true,
    sparkLabel: 'Inference Latency (<200ms p95)',
    nodes: [
      {
        label: 'Field Image',
        sub: '3,798 Leaf Samples',
        icon: PiDeviceMobileDuotone,
        detail: 'Preprocesses 6 classes of real-world rice leaf images for field & cloud inference.',
        sla: '6 Disease Classes',
      },
      {
        label: 'Ensemble CNN',
        sub: 'MobileNet + DenseNet',
        icon: PiCpuDuotone,
        detail: 'Fuses MobileNetV2, DenseNet121, and ResNet50V2 with dual-pooling feature extraction.',
        sla: '90% Accuracy',
      },
      {
        label: 'Django API',
        sub: 'Docker Container',
        icon: PiCubeDuotone,
        detail: 'Serves optimized model weights inside a lightweight container tuned for 4GB RAM servers.',
        sla: '<200ms Latency',
      },
      {
        label: 'Edge / Cloud',
        sub: 'JSRI Published',
        icon: PiLightningDuotone,
        detail: 'Peer-reviewed in JSRI Vol. 12(3) alongside a 15 FPS offline Android edge prototype.',
        sla: '15 FPS Edge',
      },
    ],
  },
  observability: {
    caption: 'Kubernetes Telemetry & Alerting Flow (Click any node)',
    sparkline: true,
    sparkLabel: 'Cluster CPU & Memory Telemetry',
    nodes: [
      {
        label: 'K8s Workloads',
        sub: 'Pods & Nodes',
        icon: PiHardDrivesDuotone,
        detail: 'Exposes /metrics endpoints across deployments with readiness & liveness health checks.',
        sla: '100% Scraped',
      },
      {
        label: 'Exporters',
        sub: 'cAdvisor + Node',
        icon: PiGraphDuotone,
        detail: 'Collects container CPU throttling, memory RSS, disk I/O, and network saturation.',
        sla: '15s Scrape',
      },
      {
        label: 'Prometheus',
        sub: 'PromQL Scrape',
        icon: PiPulseDuotone,
        detail: 'Evaluates custom PromQL recording and alerting rules for p95 latency spikes.',
        sla: 'Sub-min Eval',
      },
      {
        label: 'Grafana + Alerts',
        sub: 'Dashboards & Pager',
        icon: PiBellRingingDuotone,
        detail: 'Routes Alertmanager incidents to Slack/Email and renders unified SLO dashboards.',
        sla: 'Zero Silent Fails',
      },
    ],
  },
  webapp: {
    caption: 'Static Edge Build & Lighthouse Flow (Click any node)',
    nodes: [
      {
        label: 'React + Tailwind',
        sub: 'Modular UI',
        icon: PiCubeDuotone,
        detail: 'Componentized galleries, booking inquiry forms, and persistent dark/light theme.',
        sla: 'WCAG Accessible',
      },
      {
        label: 'Asset Split',
        sub: 'Lazy Routes & Media',
        icon: PiChartLineUpDuotone,
        detail: 'Minimizes layout shifts (CLS) and compresses media for fast mobile hydration.',
        sla: '<1s Render',
      },
      {
        label: 'GitHub Pages',
        sub: 'HTTPS Edge CDN',
        icon: PiGlobeDuotone,
        detail: 'Automated build and HTTPS edge deployment directly from main branch.',
        sla: 'SSL Enforced',
      },
      {
        label: 'Lighthouse 95+',
        sub: 'Mobile Tuned',
        icon: PiLightningDuotone,
        detail: 'Verified 95+ Google Lighthouse mobile performance and SEO compliance.',
        sla: '95+ Score',
      },
    ],
  },
}

export function HeroGraphicViewport({ src, alt }) {
  const reduce = usePrefersReducedMotion()
  const ref = useRef(null)
  const [mode, setMode] = useState(reduce ? 'image' : '3d')
  const [replayKey, setReplayKey] = useState(0)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  })
  const imgY = useTransform(scrollYProgress, [0, 1], [0, 24])

  return (
    <div className="hero-perspective">
      <motion.div
        ref={ref}
        className="bezel-shell hero-frame-outer"
        initial={reduce ? false : { opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="bezel-core hero-frame-inner">
          {mode === '3d' && !reduce ? (
            <div className="hero-3d-stage" aria-label="Interactive 3D Cloud & Pipeline Core">
              <Suspense
                fallback={
                  <img
                    src={src}
                    alt={alt}
                    width={760}
                    height={950}
                    decoding="async"
                  />
                }
              >
                <Hero3DScene />
              </Suspense>
            </div>
          ) : (
            <>
              <DotMatrixReveal src={src} triggerKey={replayKey} />
              <motion.img
                src={src}
                alt={alt}
                width={760}
                height={950}
                decoding="async"
                fetchPriority="high"
                style={reduce ? undefined : { y: imgY }}
                initial={reduce ? false : { scale: 1.07 }}
                animate={{ scale: 1.02 }}
                transition={{ duration: 1.1, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
              />
            </>
          )}

          <motion.div
            className="hero-frame-caption"
            initial={reduce ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
          >
            <span>{mode === '3d' ? 'DRAG 3D CORE · PROD-CLUSTER' : 'Kolhapur, IN · Scan'}</span>
            {!reduce && (
              <button
                type="button"
                onClick={() => {
                  if (mode === '3d') {
                    setMode('image')
                    setReplayKey((k) => k + 1)
                  } else {
                    setMode('3d')
                  }
                }}
                title={mode === '3d' ? 'Switch to dot-matrix visual' : 'Switch to 3D interactive core'}
                style={{
                  background: 'none',
                  border: 'none',
                  color: 'var(--green-bright)',
                  font: 'inherit',
                  cursor: 'pointer',
                  padding: 0,
                  textDecoration: 'underline',
                  textUnderlineOffset: '3px',
                }}
              >
                {mode === '3d' ? 'Matrix Scan ↻' : '3D Core ↻'}
              </button>
            )}
          </motion.div>
        </div>
      </motion.div>
    </div>
  )
}

function TelemetrySparkline({ label }) {
  const reduce = usePrefersReducedMotion()

  return (
    <div className="sparkline-box" aria-hidden="true">
      <div className="sparkline-meta">
        <span>{label}</span>
        <code>OK · Nominal</code>
      </div>
      <svg viewBox="0 0 320 44" className="sparkline-svg" fill="none">
        <motion.path
          d="M 4 34 Q 32 28, 56 30 T 108 20 T 164 24 T 218 12 T 272 16 T 316 8"
          stroke="var(--green)"
          strokeWidth="2.2"
          strokeLinecap="round"
          initial={reduce ? { pathLength: 1 } : { pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
        />
      </svg>
    </div>
  )
}

export function ProjectArchitectureDiagram({ type }) {
  const reduce = usePrefersReducedMotion()
  const spec = MINI_DIAGRAMS[type]
  const [selectedIdx, setSelectedIdx] = useState(0)

  if (!spec) return null
  const activeNode = spec.nodes[selectedIdx] || spec.nodes[0]

  return (
    <div className="mini-arch" aria-label={spec.caption}>
      <div className="mini-arch__top">
        <div className="mini-arch__caption">{spec.caption}</div>
        {spec.sparkline && <TelemetrySparkline label={spec.sparkLabel} />}
      </div>

      <div className="mini-arch__track">
        <svg
          className="mini-arch__line"
          viewBox="0 0 1000 12"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <line x1="20" y1="6" x2="980" y2="6" className="pipeline-line-bg" />
          {!reduce && (
            <motion.line
              x1="20"
              y1="6"
              x2="980"
              y2="6"
              className="pipeline-line-flow"
              strokeDasharray="14 18"
              animate={{ strokeDashoffset: [0, -64] }}
              transition={{ duration: 2.4, repeat: Infinity, ease: 'linear' }}
            />
          )}
        </svg>

        <div className="mini-arch__flow" role="tablist" aria-label={spec.caption}>
          {spec.nodes.map((node, idx) => {
            const Icon = node.icon
            const isSelected = idx === selectedIdx
            return (
              <div className="mini-arch__step" key={node.label}>
                <motion.button
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  className={`mini-arch__node ${isSelected ? 'is-active' : ''}`}
                  onClick={() => setSelectedIdx(idx)}
                  initial={reduce ? false : { opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.45, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
                  whileHover={reduce ? undefined : { y: -3, scale: 1.02 }}
                  whileTap={reduce ? undefined : { scale: 0.98 }}
                >
                  <span className="mini-arch__icon">
                    <Icon size={22} />
                  </span>
                  <div>
                    <strong>{node.label}</strong>
                    <span>{node.sub}</span>
                  </div>
                </motion.button>
                {idx < spec.nodes.length - 1 && (
                  <motion.span
                    className="mini-arch__arrow"
                    aria-hidden="true"
                    animate={reduce ? undefined : { x: [0, 3, 0] }}
                    transition={{ duration: 1.8, repeat: Infinity, delay: idx * 0.25, ease: 'easeInOut' }}
                  >
                    <PiArrowRightBold size={14} />
                  </motion.span>
                )}
              </div>
            )
          })}
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={activeNode.label}
          className="mini-arch__detail"
          role="tabpanel"
          initial={reduce ? false : { opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduce ? undefined : { opacity: 0, y: -4 }}
          transition={{ duration: 0.18 }}
        >
          <p>{activeNode.detail}</p>
          <code>{activeNode.sla}</code>
        </motion.div>
      </AnimatePresence>
    </div>
  )
}

export function PipelineVisualizer() {
  const [selectedId, setSelectedId] = useState('deploy')
  const reduce = usePrefersReducedMotion()
  const activeStage = PIPELINE_STAGES.find((s) => s.id === selectedId) || PIPELINE_STAGES[0]

  return (
    <div className="pipeline-viz" aria-label="Interactive CI/CD and Cloud Architecture Pipeline">
      <div className="pipeline-viz__header">
        <div>
          <span className="pipeline-viz__kicker">GITOPS PIPELINE ARCHITECTURE</span>
          <h3 className="pipeline-viz__title">Commit to resilient Kubernetes cluster</h3>
        </div>
        <span className="pipeline-viz__badge">Zero-Touch Delivery</span>
      </div>

      <div className="pipeline-viz__track">
        <svg
          className="pipeline-viz__line"
          viewBox="0 0 1000 12"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <line x1="20" y1="6" x2="980" y2="6" className="pipeline-line-bg" />
          {!reduce && (
            <motion.line
              x1="20"
              y1="6"
              x2="980"
              y2="6"
              className="pipeline-line-flow"
              strokeDasharray="16 20"
              animate={{ strokeDashoffset: [0, -72] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: 'linear' }}
            />
          )}
        </svg>

        <div className="pipeline-viz__nodes" role="tablist" aria-label="Pipeline stages">
          {PIPELINE_STAGES.map((stage, idx) => {
            const Icon = stage.icon
            const isSelected = stage.id === selectedId
            return (
              <motion.button
                key={stage.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                className={`pipeline-node ${isSelected ? 'is-active' : ''}`}
                onClick={() => setSelectedId(stage.id)}
                initial={reduce ? false : { opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.4, delay: idx * 0.06, ease: [0.22, 1, 0.36, 1] }}
                whileHover={reduce ? undefined : { y: -3 }}
                whileTap={reduce ? undefined : { scale: 0.97 }}
              >
                <span className="pipeline-node__step">{stage.step}</span>
                <span className="pipeline-node__icon">
                  <Icon size={21} />
                </span>
                <span className="pipeline-node__label">{stage.label}</span>
                <span className="pipeline-node__tool">{stage.tool}</span>
              </motion.button>
            )
          })}
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={activeStage.id}
          className="pipeline-viz__detail"
          role="tabpanel"
          initial={reduce ? false : { opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduce ? undefined : { opacity: 0, y: -4 }}
          transition={{ duration: 0.22, ease: [0.32, 0.72, 0, 1] }}
        >
          <div className="pipeline-detail__left">
            <span className="pipeline-detail__step">STAGE {activeStage.step}</span>
            <strong>{activeStage.tool}</strong>
            <p>{activeStage.detail}</p>
          </div>
          <div className="pipeline-detail__metric">
            <span>TARGET SLA</span>
            <code>{activeStage.metric}</code>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  )
}
