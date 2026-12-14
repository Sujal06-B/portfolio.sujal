import { Suspense, lazy, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  PiArrowRightBold,
  PiBellRingingDuotone,
  PiChartLineUpDuotone,
  PiCloudArrowUpDuotone,
  PiCpuDuotone,
  PiCubeDuotone,
  PiDeviceMobileDuotone,
  PiGitBranchDuotone,
  PiGlobeDuotone,
  PiGraphDuotone,
  PiHardDrivesDuotone,
  PiLightningDuotone,
  PiLockKeyDuotone,
  PiPulseDuotone,
  PiShieldCheckDuotone,
} from "react-icons/pi";

const Project3DPreview = lazy(() => import("./Project3DPreview.jsx"));

type BlueprintId = "gitops" | "vpc" | "mlserving" | "observability";

interface BlueprintTab {
  id: BlueprintId;
  tab: string;
  title: string;
  summary: string;
}

const BLUEPRINTS: BlueprintTab[] = [
  {
    id: "gitops",
    tab: "01 · CI/CD GitOps",
    title: "End-to-End GitOps CI/CD Pipeline",
    summary:
      "Zero-touch GitHub Actions delivery with Trivy CVE gating, <75MB multi-stage Docker builds, AWS ECR, and Kubernetes HPA rolling updates.",
  },
  {
    id: "vpc",
    tab: "02 · 3-Tier AWS VPC",
    title: "Automated 3-Tier AWS VPC Architecture",
    summary:
      "Modular Terraform HCL across 2 Availability Zones with public/private subnets, NAT Gateways, S3 + DynamoDB state locking, and Ansible hardening.",
  },
  {
    id: "mlserving",
    tab: "03 · ML Microservice",
    title: "Rice Guard AI Containerized Serving",
    summary:
      "Hybrid MobileNetV2 + DenseNet121 + ResNet50V2 ensemble packaged in Docker serving a <200ms Django REST API on AWS.",
  },
  {
    id: "observability",
    tab: "04 · K8s Observability",
    title: "Prometheus & Grafana Telemetry Stack",
    summary:
      "Real-time pod and node metrics via Node Exporter + kube-state-metrics, PromQL Alertmanager rules, and unified SLO dashboards.",
  },
];

const PIPELINE_STAGES = [
  {
    id: "commit",
    step: "01",
    label: "Git Push",
    tool: "Trunk / Main",
    icon: PiGitBranchDuotone,
    metric: "Branch Protected",
    detail: "Semantic commit triggers automated webhook on protected main branch.",
  },
  {
    id: "ci",
    step: "02",
    label: "CI & Scan",
    tool: "GitHub Actions + Trivy",
    icon: PiShieldCheckDuotone,
    metric: "0 Critical CVEs",
    detail: "Runs unit tests, linting, and Trivy container vulnerability scanning.",
  },
  {
    id: "build",
    step: "03",
    label: "Containerize",
    tool: "Multi-Stage Docker",
    icon: PiCubeDuotone,
    metric: "<75MB Image",
    detail: "Compiles distroless / multi-stage image with 100% dev-to-prod parity.",
  },
  {
    id: "registry",
    step: "04",
    label: "Artifact Push",
    tool: "AWS ECR",
    icon: PiCloudArrowUpDuotone,
    metric: "Immutable Tag",
    detail: "Signs and pushes tagged container artifact to private AWS ECR repository.",
  },
  {
    id: "deploy",
    step: "05",
    label: "Orchestrate",
    tool: "Kubernetes + HPA",
    icon: PiHardDrivesDuotone,
    metric: "99.9% Uptime",
    detail: "Rolling update via NGINX Ingress with Readiness Probes & Horizontal Pod Autoscaling.",
  },
  {
    id: "observe",
    step: "06",
    label: "Observe",
    tool: "Prometheus + Grafana",
    icon: PiPulseDuotone,
    metric: "<200ms p95",
    detail: "Live PromQL metrics, Alertmanager rules, and operational health dashboards.",
  },
];

const MINI_DIAGRAMS: Record<
  Exclude<BlueprintId, "gitops">,
  {
    caption: string;
    nodes: {
      label: string;
      sub: string;
      icon: typeof PiCubeDuotone;
      detail: string;
      sla: string;
    }[];
  }
> = {
  vpc: {
    caption: "3-Tier AWS VPC Topology (Click any node to inspect)",
    nodes: [
      {
        label: "Terraform HCL",
        sub: "S3 + DynamoDB Lock",
        icon: PiCubeDuotone,
        detail:
          "Remote backend state locking prevents concurrent apply conflicts across team environments.",
        sla: "Zero Drift",
      },
      {
        label: "Public Subnet",
        sub: "IGW + NAT Gateway",
        icon: PiGlobeDuotone,
        detail:
          "Routes ingress traffic cleanly across 2 Availability Zones with redundant NAT Gateways.",
        sla: "2 AZ Redundant",
      },
      {
        label: "Private Subnet",
        sub: "Hardened EC2 Nodes",
        icon: PiLockKeyDuotone,
        detail:
          "Isolated compute nodes with zero direct public IP exposure and strict security groups.",
        sla: "Private Isolation",
      },
      {
        label: "Ansible Roles",
        sub: "Docker + Firewall",
        icon: PiShieldCheckDuotone,
        detail:
          "Idempotent playbooks install Docker runtimes, UFW rules, and SSH hardening automatically.",
        sla: "Auto-Hardened",
      },
    ],
  },
  mlserving: {
    caption: "Containerized Deep Learning Inference Flow (Click any node)",
    nodes: [
      {
        label: "Field Capture",
        sub: "3,798 Rice Images",
        icon: PiDeviceMobileDuotone,
        detail:
          "Curated dataset spanning Leaf Blast, Bacterial Blight, Brown Spot, and Healthy leaf classes.",
        sla: "90% Accuracy",
      },
      {
        label: "Fusion Ensemble",
        sub: "MobileNet + DenseNet",
        icon: PiCpuDuotone,
        detail:
          "Feature-fused MobileNetV2, DenseNet121, and ResNet50V2 weights optimized for CPU/RAM bounds.",
        sla: "3-Model Fusion",
      },
      {
        label: "Docker Container",
        sub: "4GB RAM Footprint",
        icon: PiCubeDuotone,
        detail:
          "Containerized Django REST inference service with reproducible dependencies and zero bloat.",
        sla: "4GB RAM",
      },
      {
        label: "AWS Inference API",
        sub: "<200ms Response",
        icon: PiLightningDuotone,
        detail:
          "Low-latency REST endpoint delivering real-time disease diagnostics and 15 FPS edge support.",
        sla: "<200ms p95",
      },
    ],
  },
  observability: {
    caption: "Kubernetes Telemetry & Alerting Pipeline (Click any node)",
    nodes: [
      {
        label: "Node & Pod Exporters",
        sub: "kube-state-metrics",
        icon: PiHardDrivesDuotone,
        detail:
          "Collects per-pod CPU, memory, restart counts, and node health across cluster workloads.",
        sla: "15s Scrape",
      },
      {
        label: "Prometheus TSDB",
        sub: "PromQL Rules",
        icon: PiGraphDuotone,
        detail:
          "Evaluates latency SLIs, OOMKill conditions, and saturation thresholds continuously.",
        sla: "Real-Time",
      },
      {
        label: "Alertmanager",
        sub: "Slack & Email Routing",
        icon: PiBellRingingDuotone,
        detail:
          "Deduplicates, groups, and routes high-severity alerts to on-call channels automatically.",
        sla: "Sub-Minute",
      },
      {
        label: "Grafana Dashboards",
        sub: "SLO & Latency Views",
        icon: PiChartLineUpDuotone,
        detail:
          "Unified operational visibility into HTTP p95 latency, error budgets, and pod scaling.",
        sla: "99.9% SLO",
      },
    ],
  },
};

export function ArchitectureBlueprintsPanel() {
  const [activeId, setActiveId] = useState<BlueprintId>("gitops");
  const [selectedPipelineStep, setSelectedPipelineStep] = useState<number>(0);
  const [selectedMiniNode, setSelectedMiniNode] = useState<number>(0);
  const reduce = useReducedMotion();

  const active = BLUEPRINTS.find((b) => b.id === activeId) ?? BLUEPRINTS[0];

  const handleTabChange = (id: BlueprintId) => {
    setActiveId(id);
    setSelectedMiniNode(0);
  };

  return (
    <div className="rounded-[26px] border border-black/8 bg-[#F8FAFC] p-5 shadow-[0_20px_50px_-28px_rgba(12,20,38,0.22)] sm:p-8 dark:border-white/10 dark:bg-[#141821]">
      {/* Header + 3D Topology Preview */}
      <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-[1fr_280px]">
        <div>
          <span className="inline-block text-[11.5px] font-bold tracking-[0.1em] text-[#1E6DDB] uppercase dark:text-[#60A5FA]">
            Architecture Blueprints · 3D + Interactive Nodes
          </span>
          <h2 className="mt-2 text-[22px] font-semibold tracking-tight text-[#111111] sm:text-[26px] dark:text-white">
            {active.title}
          </h2>
          <p className="mt-2 max-w-[680px] text-[14.5px] leading-relaxed text-[#4B5563] dark:text-slate-300">
            {active.summary}
          </p>
        </div>

        {!reduce && (
          <div
            aria-label={`3D topology for ${active.title}`}
            className="relative h-[165px] w-full overflow-hidden rounded-[18px] border border-black/8 bg-[#0E1015] shadow-inner dark:border-white/10"
          >
            <Suspense fallback={null}>
              <Project3DPreview type={active.id} />
            </Suspense>
            <span className="pointer-events-none absolute right-2.5 bottom-2 rounded-full bg-black/55 px-2.5 py-0.5 text-[10px] font-semibold tracking-wider text-white/80 uppercase backdrop-blur-xs">
              Drag 3D Topology
            </span>
          </div>
        )}
      </div>

      {/* Tabs */}
      <div
        role="tablist"
        aria-label="Architecture blueprints"
        className="mt-6 flex flex-wrap gap-2 border-b border-black/8 pb-4 dark:border-white/10"
      >
        {BLUEPRINTS.map((bp) => {
          const isSelected = bp.id === activeId;
          return (
            <button
              key={bp.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => handleTabChange(bp.id)}
              className={`relative cursor-pointer rounded-full px-4 py-2 text-[13px] font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2573E2] ${
                isSelected
                  ? "text-white"
                  : "border border-black/10 bg-white text-[#374151] hover:border-[#2573E2] dark:border-white/10 dark:bg-[#0E1015] dark:text-slate-300"
              }`}
            >
              {isSelected && (
                <motion.span
                  layoutId="arch-blueprint-pill"
                  transition={{ type: "spring", stiffness: 420, damping: 32 }}
                  className="absolute inset-0 rounded-full bg-[#111111] dark:bg-[#2573E2]"
                />
              )}
              <span className="relative z-10">{bp.tab}</span>
            </button>
          );
        })}
      </div>

      {/* Body */}
      <AnimatePresence mode="wait">
        <motion.div
          key={active.id}
          role="tabpanel"
          initial={reduce ? false : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduce ? undefined : { opacity: 0, y: -6 }}
          transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
          className="mt-6"
        >
          {active.id === "gitops" ? (
            <div>
              <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                <span className="text-[12.5px] font-semibold text-[#525252] dark:text-slate-400">
                  Interactive 6-Stage CI/CD Flow (Click any node to inspect)
                </span>
                <span className="rounded-full bg-[#22C55E]/15 px-3 py-0.5 text-[11.5px] font-semibold text-[#15803D] dark:text-[#4ADE80]">
                  {PIPELINE_STAGES[selectedPipelineStep].metric}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
                {PIPELINE_STAGES.map((stage, idx) => {
                  const Icon = stage.icon;
                  const isActive = idx === selectedPipelineStep;
                  return (
                    <button
                      key={stage.id}
                      type="button"
                      onClick={() => setSelectedPipelineStep(idx)}
                      className={`group flex cursor-pointer flex-col items-start rounded-2xl border p-3.5 text-left transition-all ${
                        isActive
                          ? "border-[#2573E2] bg-white shadow-[0_10px_24px_-12px_rgba(37,115,226,0.4)] dark:border-[#60A5FA] dark:bg-[#0E1015]"
                          : "border-black/8 bg-white/70 hover:border-[#2573E2]/40 dark:border-white/10 dark:bg-[#0E1015]/60"
                      }`}
                    >
                      <div className="flex w-full items-center justify-between">
                        <span className="text-[11px] font-bold text-[#2573E2] dark:text-[#60A5FA]">
                          {stage.step}
                        </span>
                        <Icon
                          size={18}
                          className={
                            isActive
                              ? "text-[#2573E2] dark:text-[#60A5FA]"
                              : "text-[#64748B] dark:text-slate-400"
                          }
                        />
                      </div>
                      <div className="mt-2.5 text-[14px] font-semibold text-[#111111] dark:text-white">
                        {stage.label}
                      </div>
                      <div className="mt-0.5 text-[11.5px] text-[#64748B] dark:text-slate-400">
                        {stage.tool}
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-black/8 bg-white px-5 py-3.5 dark:border-white/10 dark:bg-[#0E1015]">
                <p className="text-[13.5px] text-[#374151] dark:text-slate-300">
                  <strong className="font-semibold text-[#111111] dark:text-white">
                    {PIPELINE_STAGES[selectedPipelineStep].label}:
                  </strong>{" "}
                  {PIPELINE_STAGES[selectedPipelineStep].detail}
                </p>
                <span className="inline-flex items-center gap-1 text-[12px] font-semibold text-[#2573E2] dark:text-[#60A5FA]">
                  <span>{PIPELINE_STAGES[selectedPipelineStep].tool}</span>
                  <PiArrowRightBold size={12} />
                </span>
              </div>
            </div>
          ) : (
            <div>
              <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                <span className="text-[12.5px] font-semibold text-[#525252] dark:text-slate-400">
                  {MINI_DIAGRAMS[active.id].caption}
                </span>
                <span className="rounded-full bg-[#2573E2]/12 px-3 py-0.5 text-[11.5px] font-semibold text-[#2573E2] dark:bg-[#60A5FA]/15 dark:text-[#60A5FA]">
                  {MINI_DIAGRAMS[active.id].nodes[selectedMiniNode].sla}
                </span>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {MINI_DIAGRAMS[active.id].nodes.map((node, idx) => {
                  const Icon = node.icon;
                  const isActive = idx === selectedMiniNode;
                  return (
                    <button
                      key={node.label}
                      type="button"
                      onClick={() => setSelectedMiniNode(idx)}
                      className={`flex cursor-pointer flex-col items-start rounded-2xl border p-4 text-left transition-all ${
                        isActive
                          ? "border-[#2573E2] bg-white shadow-[0_10px_24px_-12px_rgba(37,115,226,0.4)] dark:border-[#60A5FA] dark:bg-[#0E1015]"
                          : "border-black/8 bg-white/70 hover:border-[#2573E2]/40 dark:border-white/10 dark:bg-[#0E1015]/60"
                      }`}
                    >
                      <Icon
                        size={20}
                        className={
                          isActive
                            ? "text-[#2573E2] dark:text-[#60A5FA]"
                            : "text-[#64748B] dark:text-slate-400"
                        }
                      />
                      <div className="mt-3 text-[14.5px] font-semibold text-[#111111] dark:text-white">
                        {node.label}
                      </div>
                      <div className="mt-0.5 text-[12px] text-[#64748B] dark:text-slate-400">
                        {node.sub}
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="mt-4 rounded-2xl border border-black/8 bg-white px-5 py-3.5 text-[13.5px] text-[#374151] dark:border-white/10 dark:bg-[#0E1015] dark:text-slate-300">
                <strong className="font-semibold text-[#111111] dark:text-white">
                  {MINI_DIAGRAMS[active.id].nodes[selectedMiniNode].label}:
                </strong>{" "}
                {MINI_DIAGRAMS[active.id].nodes[selectedMiniNode].detail}
              </div>
            </div>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
