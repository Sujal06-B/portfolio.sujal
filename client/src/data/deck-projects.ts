import type { Project } from "@/components/ui/scroll-stacking-cards";

export const DECK_PROJECTS: Project[] = [
  {
    name: "GitOps CI/CD Pipeline",
    summary:
      "Zero-touch GitHub Actions pipeline with Trivy security scanning, <75MB multi-stage Docker images, AWS ECR, and Kubernetes HPA.",
    url: "https://github.com/Sujal06-B",
    display: "Docker · Kubernetes · GitHub Actions · AWS",
    image: `${import.meta.env.BASE_URL}images/site/project-gitops.svg`,
    accent: "#2573E2",
  },
  {
    name: "AWS 3-Tier VPC (IaC)",
    summary:
      "Reusable Terraform HCL modules provisioning a 2-AZ AWS VPC with S3/DynamoDB state locking and Ansible EC2 hardening.",
    url: "https://github.com/Sujal06-B",
    display: "Terraform · AWS · Ansible · Linux",
    image: `${import.meta.env.BASE_URL}images/site/project-iac.svg`,
    accent: "#2573E2",
  },
  {
    name: "Rice Guard AI",
    summary:
      "Containerized deep learning ensemble vision model (90% accuracy across 3,798 images) served via Django REST API at <200ms latency. Published in JSRI Vol. 12(3).",
    url: "https://github.com/Sujal06-B",
    display: "Python · Django · Docker · AWS · JSRI",
    image: `${import.meta.env.BASE_URL}images/site/project-riceguard.svg`,
    accent: "#2573E2",
  },
  {
    name: "ORELSE & OVA.NGO",
    summary:
      "Production MERN platforms and automated GitHub Actions CI/CD workflows reducing release cycle duration by 45% with 100% Docker environment parity.",
    url: "https://orelse.ai",
    display: "orelse.ai · ova.ngo",
    image: `${import.meta.env.BASE_URL}images/site/project-orelse.svg`,
    accent: "#2573E2",
  },
  {
    name: "CornerReach",
    summary:
      "Production full-stack MERN features engineered with reusable React component libraries, secure RESTful APIs, and 100% WCAG accessibility.",
    url: "https://cornerreach.com",
    display: "cornerreach.com",
    image: `${import.meta.env.BASE_URL}images/site/project-cornerreach.svg`,
    accent: "#2573E2",
  },
  {
    name: "Hospitality Web App",
    summary:
      "Responsive React & Tailwind SPA featuring dynamic room galleries, persistent dark mode, 95+ Lighthouse mobile score, and sub-1s initial render.",
    url: "https://sujal06-b.github.io",
    display: "sujal06-b.github.io",
    image: `${import.meta.env.BASE_URL}images/site/project-hospitality.svg`,
    accent: "#2573E2",
  },
];
