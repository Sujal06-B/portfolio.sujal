import type { Project } from "@/components/ui/scroll-stacking-cards";
import { BASE_URL } from "./site-data";

export const DECK_PROJECTS: Project[] = [
  {
    name: "GitOps CI/CD Pipeline",
    summary: "GitHub Actions + Trivy CVE gating + <75MB multi-stage Docker images + AWS ECR + K8s Rolling Updates.",
    url: "https://github.com/Sujal06-B",
    display: "github.com/Sujal06-B · 99.9% Uptime",
    image: `${BASE_URL}images/site/setsuna-cover.webp`,
    accent: "#2573E2",
  },
  {
    name: "AWS 3-Tier VPC (IaC)",
    summary: "Modular Terraform HCL across 2 AZs with S3 + DynamoDB state locking and Ansible EC2 hardening.",
    url: "https://github.com/Sujal06-B",
    display: "Terraform + Ansible · 2 AZ HA",
    image: `${BASE_URL}images/site/akbar-cover.webp`,
    accent: "#FF9900",
  },
  {
    name: "Rice Guard AI (JSRI)",
    summary: "Published JSRI Vol. 12(3) deep learning ensemble served via containerized Django REST API (<200ms).",
    url: "https://github.com/Sujal06-B",
    display: "90% Accuracy · <200ms Inference",
    image: `${BASE_URL}images/site/troose-cover.webp`,
    accent: "#22C55E",
  },
  {
    name: "K8s Observability Stack",
    summary: "Prometheus + Node Exporter + kube-state-metrics + Alertmanager + Grafana SLO dashboards.",
    url: "https://github.com/Sujal06-B",
    display: "Prometheus + Grafana · Sub-min Alerts",
    image: `${BASE_URL}images/site/posflex-cover.webp`,
    accent: "#E6522C",
  },
  {
    name: "Hospitality Web App",
    summary: "React.js + Tailwind CSS SPA with 95+ Google Lighthouse mobile score and automated HTTPS delivery.",
    url: "https://sujal06-b.github.io",
    display: "sujal06-b.github.io · 95+ Lighthouse",
    image: `${BASE_URL}images/site/taj-cover.webp`,
    accent: "#6366F1",
  },
];
