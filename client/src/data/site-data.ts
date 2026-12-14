export type Lang = "en" | "hi";

export type RoutePath =
  | "/"
  | "/skills"
  | "/projects"
  | "/certifications"
  | "/open-source"
  | "/experience"
  | "/contact"
  | "/privacy";

export const BASE_URL = import.meta.env.BASE_URL || "/";

export const PROFILE = {
  name: "Sujal N. Bolke",
  brandName: "SUJAL BOLKE",
  role: "DevOps & Cloud Engineer",
  currentRole: "MERN Stack & DevOps Intern @ ORELSE",
  location: "Kolhapur, India",
  workModes: "Bengaluru · Pune · Mumbai · Hyderabad · Remote",
  email: "bolkesujal@gmail.com",
  phone: "+91 7410109645",
  phoneHref: "tel:+917410109645",
  github: "https://github.com/Sujal06-B",
  linkedin: "https://www.linkedin.com/in/sujalbolke/",
  instagram: "https://www.instagram.com/sujalbolke/",
  resumeUrl: `${BASE_URL}Sujal_Resume.pdf`,
  avatar: `${BASE_URL}profile-hero.png`,
  aboutPhoto: `${BASE_URL}profile.png`,
  heroGraphic: `${BASE_URL}hero-graphic.jpg`,
};

export interface OrbitTool {
  id: string;
  name: string;
  category: string;
  shortDesc: string;
  shortDescHi: string;
  longDesc: string;
  highlights: string[];
  color: string;
  ring: "inner" | "outer";
  angleDeg: number;
  badge?: string;
}

export const ORBIT_TOOLS: OrbitTool[] = [
  {
    id: "docker",
    name: "Docker",
    category: "Containers & Runtime",
    shortDesc: "Multi-stage & distroless builds (<75MB) with 100% dev-to-prod parity.",
    shortDescHi: "मल्टी-स्टेज और डिस्ट्रोलेस बिल्ड्स (<75MB), 100% एनवायरनमेंट पैरिटी।",
    longDesc:
      "Containerized multi-service MERN & Python/Django microservices using multi-stage Dockerfiles, Docker Compose, and distroless images—eliminating environment drift across local and AWS EC2/EKS environments.",
    highlights: ["<75MB multi-stage images", "100% dev-to-prod parity", "Docker Compose orchestration"],
    color: "#2496ED",
    ring: "inner",
    angleDeg: 170,
  },
  {
    id: "kubernetes",
    name: "Kubernetes",
    category: "Orchestration & SRE",
    shortDesc: "Zero-downtime rolling updates, NGINX Ingress, Probes & HPA scaling.",
    shortDescHi: "जीरो-डाउनटाइम रोलिंग अपडेट्स, NGINX इनग्रेस, और HPA ऑटो-स्केलिंग।",
    longDesc:
      "Orchestrating production-grade workloads with Deployments, Services, ConfigMaps, Secrets, Readiness/Liveness Probes, NGINX Ingress, and Horizontal Pod Autoscaling for 99.9% cluster uptime.",
    highlights: ["99.9% cluster uptime", "HPA auto-scaling", "Zero-downtime rolling updates"],
    color: "#326CE5",
    ring: "inner",
    angleDeg: 262,
  },
  {
    id: "terraform",
    name: "Terraform",
    category: "Infrastructure as Code",
    shortDesc: "Modular HCL 3-tier AWS VPCs with S3 + DynamoDB remote state locking.",
    shortDescHi: "S3 + DynamoDB स्टेट लॉकिंग के साथ मॉड्यूलर HCL 3-टियर AWS VPC।",
    longDesc:
      "Authored reusable Terraform (HCL) modules provisioning multi-AZ 3-tier VPCs, public/private subnets, NAT Gateways, and hardened EC2 clusters paired with Ansible playbooks.",
    highlights: ["2-AZ High Availability", "S3 + DynamoDB state lock", "Reproducible in minutes"],
    color: "#7B42BC",
    ring: "inner",
    angleDeg: 65,
  },
  {
    id: "aws",
    name: "AWS Cloud",
    category: "Cloud Infrastructure",
    shortDesc: "EC2, VPC, S3, IAM, ECR, Route 53 & CloudWatch production ops.",
    shortDescHi: "EC2, VPC, S3, IAM, ECR, Route 53 और CloudWatch प्रोडक्शन ऑप्स।",
    longDesc:
      "Managing production Linux EC2 instances, secure IAM & VPC networking, ECR container registries, Route 53 DNS, and S3 object storage for live startup platforms.",
    highlights: ["EC2, VPC, IAM, S3, ECR", "Nginx + Certbot SSL/TLS", "Automated Bash backups"],
    color: "#FF9900",
    ring: "outer",
    angleDeg: 244,
  },
  {
    id: "cicd",
    name: "GitHub Actions",
    category: "CI/CD & Security",
    shortDesc: "Automated pipelines + Trivy CVE gating cutting release cycles by 45%.",
    shortDescHi: "ऑटोमेटेड CI/CD और Trivy स्कैनिंग, रिलीज़ साइकिल 45% तेज़।",
    longDesc:
      "Engineered zero-touch GitHub Actions & Jenkins pipelines for orelse.ai and ova.ngo—automating tests, Trivy vulnerability scans, Docker packaging, and cloud deployment.",
    highlights: ["-45% release cycle time", "0 critical CVEs via Trivy", "Self-hosted runners"],
    color: "#22C55E",
    ring: "outer",
    angleDeg: 344,
    badge: "-45% release",
  },
  {
    id: "prometheus",
    name: "Prometheus",
    category: "Monitoring & Alerting",
    shortDesc: "PromQL telemetry, Node Exporter, Alertmanager & Grafana SLOs.",
    shortDescHi: "PromQL टेलीमेट्री, Node Exporter, Alertmanager और Grafana डैशबोर्ड।",
    longDesc:
      "Built unified observability stacks with Prometheus, Node Exporter, kube-state-metrics, Alertmanager Slack/Email routing, and Grafana operational dashboards.",
    highlights: ["Real-time pod telemetry", "PromQL alert rules", "Grafana p95 dashboards"],
    color: "#E6522C",
    ring: "outer",
    angleDeg: 62,
  },
];

export interface PortfolioProject {
  id: string;
  name: string;
  subtitle: string;
  subtitleHi: string;
  scope: string;
  scopeHi: string;
  image: string;
  featuredOnHome: boolean;
  problem: string;
  solution: string;
  outcomes: string[];
  tech: string[];
  githubUrl: string;
  liveUrl?: string;
}

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: "gitops-cicd",
    name: "GitOps CI/CD Pipeline",
    subtitle: "Zero-touch Kubernetes & AWS ECR delivery with Trivy security gating",
    subtitleHi: "Trivy सिक्योरिटी गेटिंग के साथ ज़ीरो-टच Kubernetes और AWS ECR पाइपलाइन",
    scope: "DevOps · GitOps · K8s",
    scopeHi: "DevOps · GitOps · K8s",
    image: `${BASE_URL}images/site/setsuna-cover.webp`,
    featuredOnHome: true,
    problem:
      "Manual server deployments caused environment drift, slow release cycles, and unverified container images reaching production.",
    solution:
      "Engineered a zero-touch GitHub Actions pipeline that runs Trivy vulnerability scans on commit, builds <75MB multi-stage Docker images, pushes to AWS ECR, and triggers Kubernetes Rolling Updates behind NGINX Ingress.",
    outcomes: [
      "<75MB multi-stage Docker images",
      "0 critical CVEs via Trivy gate",
      "99.9% uptime with K8s HPA auto-scaling",
      "Zero-downtime rolling updates",
    ],
    tech: ["Docker", "Kubernetes", "GitHub Actions", "AWS ECR", "Trivy", "NGINX Ingress"],
    githubUrl: "https://github.com/Sujal06-B",
  },
  {
    id: "aws-vpc-iac",
    name: "AWS 3-Tier VPC Stack (IaC)",
    subtitle: "Modular Terraform HCL & Ansible server hardening across 2 AZs",
    subtitleHi: "2 AZ में मॉड्यूलर Terraform HCL और Ansible सर्वर हार्डनिंग",
    scope: "Terraform · Ansible · AWS",
    scopeHi: "Terraform · Ansible · AWS",
    image: `${BASE_URL}images/site/akbar-cover.webp`,
    featuredOnHome: true,
    problem:
      "Click-ops AWS networking setup across availability zones was error-prone, undocumented, and impossible to reproduce reliably across environments.",
    solution:
      "Authored modular Terraform (HCL) templates provisioning a 3-tier VPC across 2 Availability Zones with Public/Private Subnets, NAT & Internet Gateways, S3 + DynamoDB state locking, and Ansible EC2 hardening playbooks.",
    outcomes: [
      "2 Availability Zones high-availability",
      "S3 + DynamoDB remote state locking",
      "Automated Docker & firewall hardening",
      "Reproducible infrastructure in minutes",
    ],
    tech: ["Terraform", "AWS VPC / EC2", "AWS S3 & DynamoDB", "Ansible", "Linux"],
    githubUrl: "https://github.com/Sujal06-B",
  },
  {
    id: "rice-guard-ai",
    name: "Rice Guard AI Microservice",
    subtitle: "Published JSRI Vol. 12(3) research — <200ms containerized ML API on AWS",
    subtitleHi: "प्रकाशित JSRI शोध — AWS पर <200ms कंटेनराइज़्ड ML API",
    scope: "Docker · Django · ML",
    scopeHi: "Docker · Django · ML",
    image: `${BASE_URL}images/site/troose-cover.webp`,
    featuredOnHome: true,
    problem:
      "Farmers and field researchers lacked fast, accurate crop disease diagnosis, and heavy deep-learning ensembles struggled on low-memory servers.",
    solution:
      "Fused MobileNetV2, DenseNet121, and ResNet50V2 into a 90%-accuracy ensemble and packaged it into an optimized Docker container serving a high-throughput Django REST API on AWS.",
    outcomes: [
      "90% accuracy across 3,798 field images",
      "<200ms inference latency on 4GB RAM",
      "Published in JSRI Vol. 12(3), March 2026",
      "15 FPS offline Android edge prototype",
    ],
    tech: ["Python", "Django", "Docker", "TensorFlow", "PyTorch", "AWS"],
    githubUrl: "https://github.com/Sujal06-B",
  },
  {
    id: "k8s-observability",
    name: "K8s Observability Stack",
    subtitle: "Prometheus, PromQL, Alertmanager & Grafana SLO dashboards",
    subtitleHi: "Prometheus, PromQL, Alertmanager और Grafana SLO डैशबोर्ड",
    scope: "SRE · Prometheus · Grafana",
    scopeHi: "SRE · Prometheus · Grafana",
    image: `${BASE_URL}images/site/posflex-cover.webp`,
    featuredOnHome: true,
    problem:
      "Containerized microservices failed silently under memory pressure without centralized metrics, pod-level visibility, or automated incident alerts.",
    solution:
      "Deployed Prometheus with Node Exporter and kube-state-metrics, configured custom PromQL alert rules in Alertmanager, and built Grafana operational dashboards tracking CPU, memory, and HTTP p95 latency.",
    outcomes: [
      "Real-time pod & node telemetry",
      "Automated Slack/Email alert routing",
      "Sub-minute anomaly detection",
      "Unified Grafana SLO dashboards",
    ],
    tech: ["Prometheus", "Grafana", "Kubernetes", "Docker", "Alertmanager", "Linux"],
    githubUrl: "https://github.com/Sujal06-B",
  },
  {
    id: "hospitality-web",
    name: "Responsive Hospitality App",
    subtitle: "95+ Lighthouse mobile score React.js + Tailwind SPA with automated HTTPS",
    subtitleHi: "95+ Lighthouse स्कोर वाला रिस्पॉन्सिव React.js + Tailwind वेब ऐप",
    scope: "MERN · React · Full-Stack",
    scopeHi: "MERN · React · Full-Stack",
    image: `${BASE_URL}images/site/taj-cover.webp`,
    featuredOnHome: false,
    problem:
      "Local hospitality businesses relied on slow, non-responsive templates with poor mobile performance and high bounce rates.",
    solution:
      "Designed and built a React.js + Tailwind CSS single-page application featuring dynamic room galleries, interactive booking inquiries, persistent dark mode, and automated GitHub Pages HTTPS deployment.",
    outcomes: [
      "95+ Google Lighthouse mobile score",
      "<1s initial page render",
      "WCAG-compliant accessible UI",
      "Automated HTTPS deployment",
    ],
    tech: ["React.js", "Tailwind CSS", "JavaScript", "GitHub Pages"],
    githubUrl: "https://github.com/Sujal06-B",
    liveUrl: "https://sujal06-b.github.io",
  },
];

export interface ServiceItem {
  id: string;
  title: string;
  titleHi: string;
  desc: string;
  descHi: string;
  details: string[];
}

export const SERVICES: ServiceItem[] = [
  {
    id: "cicd",
    title: "CI/CD & GitOps",
    titleHi: "CI/CD और GitOps",
    desc: "Automated GitHub Actions & Jenkins pipelines with Trivy security gating and zero-downtime rollouts.",
    descHi: "Trivy सुरक्षा और ज़ीरो-डाउनटाइम रोलआउट के साथ स्वचालित GitHub Actions और Jenkins पाइपलाइन।",
    details: [
      "45% faster release cycles engineered at ORELSE Private Limited",
      "Automated linting, unit tests, Trivy CVE scans, and AWS ECR pushes",
      "Trunk-based Git workflows with branch protection and rolling updates",
    ],
  },
  {
    id: "cloud-iac",
    title: "AWS & Terraform IaC",
    titleHi: "AWS और Terraform IaC",
    desc: "Reproducible 3-tier AWS VPCs, IAM security, EC2/EKS compute, and Ansible server hardening.",
    descHi: "पुनः प्रयोज्य 3-टियर AWS VPC, IAM सुरक्षा, EC2/EKS और Ansible सर्वर हार्डनिंग।",
    details: [
      "Modular Terraform (HCL) with S3 + DynamoDB remote state locking",
      "Nginx reverse proxies, Certbot SSL/TLS automation, and Bash cron backups",
      "Multi-AZ networking with Public/Private subnets and NAT Gateways",
    ],
  },
  {
    id: "containers",
    title: "Docker & Kubernetes",
    titleHi: "Docker और Kubernetes",
    desc: "Lightweight distroless containers and self-healing K8s clusters with HPA auto-scaling.",
    descHi: "हल्के डिस्ट्रोलेस कंटेनर और HPA ऑटो-स्केलिंग के साथ सेल्फ-हीलिंग Kubernetes क्लस्टर।",
    details: [
      "Multi-stage Dockerfiles (<75MB) and Docker Compose local-to-prod parity",
      "Kubernetes Deployments, NGINX Ingress, Readiness Probes & HPA",
      "Prometheus, PromQL, Alertmanager, and Grafana cluster observability",
    ],
  },
  {
    id: "mern",
    title: "MERN & Python Systems",
    titleHi: "MERN और Python सिस्टम",
    desc: "Production full-stack web apps and REST APIs built to run cleanly on cloud infrastructure.",
    descHi: "क्लाउड इन्फ्रास्ट्रक्चर पर चलने वाले प्रोडक्शन MERN और Python/Django वेब एप्लिकेशन।",
    details: [
      "Production contributions to orelse.ai, ova.ngo, and cornerreach.com",
      "React.js, Node.js, Express.js, MongoDB, Python, Django & MySQL",
      "Containerized ML model serving (<200ms latency, JSRI published)",
    ],
  },
];

export interface SkillGroup {
  id: string;
  category: string;
  title: string;
  description: string;
  chips: string[];
}

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: "cloud",
    category: "Infrastructure",
    title: "Cloud & Linux Systems",
    description: "Provisioning secure virtual networks, IAM policies, object storage, and automated Linux servers.",
    chips: ["AWS EC2", "AWS S3", "IAM & VPC", "AWS ECR", "Route 53", "CloudWatch", "Linux (Ubuntu/Debian)", "Bash Scripting"],
  },
  {
    id: "containers",
    category: "Runtime",
    title: "Containers & Orchestration",
    description: "Building lightweight distroless images and orchestrating auto-scaling, self-healing workloads.",
    chips: ["Docker", "Multi-stage Builds", "Docker Compose", "Distroless Images", "Kubernetes Pods", "Deployments & Services", "NGINX Ingress", "HPA"],
  },
  {
    id: "cicd",
    category: "Delivery",
    title: "CI/CD & Security Scanning",
    description: "Zero-touch automated pipelines with vulnerability gating, artifact signing, and rolling updates.",
    chips: ["GitHub Actions", "Self-hosted Runners", "Jenkins Pipelines", "Trivy Scanning", "Git / Hooks"],
  },
  {
    id: "iac",
    category: "Provisioning",
    title: "Infrastructure as Code (IaC)",
    description: "Modular Terraform architectures with remote state locking and Ansible configuration management.",
    chips: ["Terraform (HCL)", "Ansible Roles", "AWS S3 & DynamoDB", "Nginx Reverse Proxy", "Certbot SSL/TLS"],
  },
  {
    id: "observability",
    category: "Reliability",
    title: "Monitoring & Observability",
    description: "Real-time cluster telemetry, PromQL alerting rules, and operational health dashboards.",
    chips: ["Prometheus", "PromQL", "Node Exporter", "Alertmanager", "Grafana Dashboards"],
  },
  {
    id: "fullstack",
    category: "Application",
    title: "Full-Stack & APIs (MERN / Python)",
    description: "Building production web apps and containerized REST microservices that run on the infrastructure.",
    chips: ["Python", "JavaScript (ES6+)", "React.js", "Node.js", "Express.js", "MongoDB", "Django", "RESTful APIs", "MySQL", "Postman"],
  },
];

export interface FeaturedCert {
  id: string;
  badge: string;
  title: string;
  issuer: string;
  detail: string;
  tech: string[];
}

export interface CertScan {
  id: string;
  title: string;
  org: string;
  detail: string;
  score: string;
  image: string;
}

export const CERTIFICATIONS = {
  featured: [
    {
      id: "devops-z2h",
      badge: "DevOps Bootcamp · 2026",
      title: "DevOps Zero to Hero (Josh Batch)",
      issuer: "Train With Shubham",
      detail: "Hands-on training across Linux, Shell Scripting, Git, Docker, Kubernetes, Jenkins, Terraform, Ansible, AWS, Prometheus & Grafana.",
      tech: ["Docker", "Kubernetes", "Terraform", "AWS"],
    },
    {
      id: "jsri-paper",
      badge: "Peer-Reviewed · March 2026",
      title: "Published Scientific Researcher - JSRI Vol. 12(3)",
      issuer: "Journal of Science Research International",
      detail: "Co-authored and published Rice Guard AI research documenting containerized deep learning microservice deployment (<200ms latency).",
      tech: ["Python", "Django", "Docker", "AWS"],
    },
    {
      id: "technoparv-gold",
      badge: "1st Place (Gold) · 2025",
      title: "State-Level Web Design Championship",
      issuer: "Technoparv-2025 · Dr. Ghali College",
      detail: "Outperformed 60+ collegiate teams across Maharashtra in responsive UI architecture and live web engineering.",
      tech: ["React.js", "Tailwind CSS", "JavaScript"],
    },
    {
      id: "sarathi-diploma",
      badge: "Gov. Diploma · 2023",
      title: "Sarathi CSMS-DEEP Skill Development Diploma",
      issuer: "MKCL · SARTHI Maharashtra",
      detail: "Completed 4-module certification covering English & Business Communication (94%), IT Fundamentals (86%), and Advanced Web Designing (78%).",
      tech: ["HTML5", "CSS3", "JavaScript"],
    },
  ] as FeaturedCert[],
  scans: [
    { id: "deep-diploma", title: "CSMS-DEEP Diploma", org: "MKCL · SARTHI", detail: "Full digital employability program (4 modules)", score: "Completed", image: `${BASE_URL}certificates/IMG20260812121325.jpg` },
    { id: "mod1", title: "English, Communication & Soft Skills", org: "MKCL · SARTHI · Module I", detail: "CSMS-DEEP", score: "94%", image: `${BASE_URL}certificates/IMG20260812121330.jpg` },
    { id: "mod2", title: "Basic Information Technology Skills", org: "MKCL · SARTHI · Module II", detail: "CSMS-DEEP", score: "86%", image: `${BASE_URL}certificates/IMG20260812121336.jpg` },
    { id: "mod3", title: "Certificate in Web Designing", org: "MKCL · SARTHI · Module III", detail: "CSMS-DEEP", score: "73%", image: `${BASE_URL}certificates/IMG20260812121340.jpg` },
    { id: "mod4", title: "Advanced Web Designing", org: "MKCL · SARTHI · Module IV", detail: "CSMS-DEEP", score: "78%", image: `${BASE_URL}certificates/IMG20260812121347.jpg` },
    { id: "sacs", title: "SACS 2K26 - Code War & Reels", org: "Shivraj College, Gadhinglaj", detail: "National Level IT Competition · 13 Jan 2026", score: "Participated", image: `${BASE_URL}certificates/IMG20260812121505.jpg` },
    { id: "technoparv", title: "TECHNOPARV 2K25 - 1st Place", org: "Dr. Ghali College, Gadhinglaj", detail: "State Level Webpage Designing Championship (60+ teams)", score: "1st Place", image: `${BASE_URL}certificates/IMG20260812121516.jpg` },
    { id: "comp-a", title: "Tech-Fusion 2025 - 1st Place", org: "State Level Competition", detail: "Web Design & Technical PPT Presentation", score: "1st Place", image: `${BASE_URL}certificates/IMG20260812121521.jpg` },
    { id: "comp-b", title: "Elite Coders State Competition", org: "Sant Gajanan Maharaj College", detail: "C & C++ Programming", score: "2nd Place", image: `${BASE_URL}certificates/IMG20260812121531.jpg` },
    { id: "rice-conf", title: "AI Conference - Rice Guard AI", org: "Ajara Mahavidyalaya", detail: "National Conference on AI in Life Sciences · Feb 2026", score: "Presented", image: `${BASE_URL}certificates/IMG20260812121538.jpg` },
    { id: "comp-c", title: "Technical Competition Credential", org: "State / College Event", detail: "Additional recognition document", score: "Award", image: `${BASE_URL}certificates/IMG20260812121554.jpg` },
  ] as CertScan[],
};

export interface OpenSourceItem {
  id: string;
  repo: string;
  type: string;
  status: string;
  title: string;
  summary: string;
  tech: string[];
  href: string;
}

export const OPEN_SOURCE_ITEMS: OpenSourceItem[] = [
  {
    id: "oss-1",
    repo: "kubernetes/website",
    type: "Documentation & Manifests",
    status: "Demo · Merged",
    title: "Clarified HPA v2 target metrics & readiness probe examples",
    summary: "Updated horizontal pod autoscaler YAML examples with explicit resource request baselines for predictable scaling.",
    tech: ["Kubernetes", "Docker"],
    href: "https://github.com/Sujal06-B",
  },
  {
    id: "oss-2",
    repo: "terraform-aws-modules/terraform-aws-vpc",
    type: "IaC Module",
    status: "Demo · PR",
    title: "Added S3 + DynamoDB remote backend bootstrap example",
    summary: "Contributed a minimal, copy-pasteable remote state locking configuration snippet for multi-AZ 3-tier VPC deployments.",
    tech: ["Terraform", "AWS"],
    href: "https://github.com/Sujal06-B",
  },
  {
    id: "oss-3",
    repo: "aquasecurity/trivy-action",
    type: "CI/CD Workflow",
    status: "Demo · Merged",
    title: "Multi-stage Node/MERN container scan workflow template",
    summary: "Shared a reusable GitHub Actions workflow failing builds on CRITICAL CVEs before pushing images to AWS ECR.",
    tech: ["GitHub Actions", "Trivy", "Docker"],
    href: "https://github.com/Sujal06-B",
  },
  {
    id: "oss-4",
    repo: "Sujal06-B/devops-starter-kit",
    type: "Maintainer",
    status: "Demo · Active",
    title: "Production Docker Compose + Nginx + Certbot boilerplate",
    summary: "Open-source Linux VPS deployment starter with automated SSL renewal, log rotation cron, and Prometheus exporters.",
    tech: ["Nginx", "Linux", "Bash", "Prometheus"],
    href: "https://github.com/Sujal06-B",
  },
];

export const EXPERIENCE_DATA = {
  role: "Software Developer & DevOps Intern",
  company: "ORELSE Private Limited",
  meta: "2024 – Present · Kolhapur / Hybrid",
  sites: ["orelse.ai", "ova.ngo", "cornerreach.com"],
  bullets: [
    "Engineered automated GitHub Actions CI/CD workflows for core web platforms (orelse.ai, ova.ngo), automating testing, Docker image packaging, and cloud deployment—reducing release cycle duration by 45%.",
    "Containerized multi-service MERN applications using multi-stage Dockerfiles and Docker Compose, achieving 100% environment parity between local development and production servers.",
    "Managed Linux virtual machines (AWS EC2); configured Nginx reverse proxy routing, SSL/TLS automation with Certbot, and automated Bash cron jobs for log rotation and database backups.",
    "Contributed production features to orelse.ai, ova.ngo, and cornerreach.com while enforcing trunk-based Git workflows, branch protection rules, and code reviews for zero-downtime releases.",
  ],
  journey: [
    {
      id: "learn",
      label: "Foundations",
      year: "2023",
      title: "B.Sc. Computer Science Foundations",
      points: [
        "Started B.Sc. in Computer Science at Ajara Mahavidyalaya, Shivaji University",
        "Mastered Linux Internals, OS, Computer Networks, DBMS, and DSA",
        "Earned SARTHI Government Diploma in Web Designing & IT",
      ],
    },
    {
      id: "ship",
      label: "Industry",
      year: "2024 – Present",
      title: "Software & DevOps Intern @ ORELSE",
      points: [
        "Automated GitHub Actions CI/CD for orelse.ai & ova.ngo (-45% release cycle)",
        "Containerized MERN apps with multi-stage Dockerfiles & Compose (100% parity)",
        "Managed AWS EC2 Linux VMs, Nginx reverse proxies, Certbot SSL, & Bash cron",
      ],
    },
    {
      id: "compete",
      label: "Recognition",
      year: "2025",
      title: "State-Level Design & Coding Honors",
      points: [
        "1st Place (Gold) — State-Level Web Design Championship, Technoparv-2025 (60+ teams)",
        "1st Place — State-Level Web Design & Technical PPT, Tech-Fusion 2025",
        "2nd Place — Elite Coders State Competition (C & C++), SGM College",
      ],
    },
    {
      id: "research",
      label: "Research",
      year: "2025 – 2026",
      title: "Rice Guard AI Published in JSRI",
      points: [
        "Built hybrid deep learning ensemble (90% accuracy across 3,798 images)",
        "Packaged into Docker container serving Django REST API (<200ms latency)",
        "Published peer-reviewed paper in JSRI Vol. 12(3), March 2026",
      ],
    },
    {
      id: "devops",
      label: "Cloud & SRE",
      year: "2026",
      title: "DevOps, Kubernetes & AWS IaC",
      points: [
        "Completed DevOps Zero to Hero Bootcamp (Train With Shubham / Josh Batch)",
        "Built End-to-End GitOps CI/CD Pipeline on Kubernetes + AWS ECR + Trivy",
        "Provisioned 3-Tier AWS VPC Stack with Terraform & Ansible",
      ],
    },
  ],
  education: [
    { qual: "B.Sc. in Computer Science", board: "Ajara Mahavidyalaya, Shivaji University", year: "2023 – May 2026", score: "OS · Networks · Linux · DBMS · DSA" },
    { qual: "H.S.C. (Science - PCM)", board: "Ajara Mahavidyalaya, Maharashtra State Board", year: "2023", score: "62.33%" },
    { qual: "S.S.C.", board: "Ajara Highschool, Maharashtra State Board", year: "2021", score: "80.20%" },
  ],
};

export interface FaqItem {
  id: string;
  q: string;
  qHi: string;
  a: string;
  aHi: string;
}

export const FAQS: FaqItem[] = [
  {
    id: "faq-1",
    q: "What DevOps & Cloud roles are you targeting?",
    qHi: "आप किस DevOps और Cloud भूमिकाओं के लिए उपलब्ध हैं?",
    a: "I am open to full-time DevOps Engineer, Cloud Engineer, Site Reliability Engineer (SRE), Platform Engineer, and Full-Stack + DevOps (MERN / Python) roles across Bengaluru, Pune, Mumbai, Hyderabad, or Remote.",
    aHi: "मैं बेंगलुरु, पुणे, मुंबई, हैदराबाद या रिमोट में DevOps Engineer, Cloud Engineer, SRE, और Full-Stack + DevOps भूमिकाओं के लिए उपलब्ध हूँ।",
  },
  {
    id: "faq-2",
    q: "How does your MERN Stack experience help in DevOps?",
    qHi: "आपका MERN Stack अनुभव DevOps में कैसे मदद करता है?",
    a: "Building production apps at ORELSE (orelse.ai, ova.ngo, cornerreach.com) means I understand application bottlenecks firsthand—allowing me to write cleaner multi-stage Dockerfiles, faster CI/CD pipelines, and meaningful Prometheus alerts.",
    aHi: "ORELSE में प्रोडक्शन ऐप्स बनाने से मुझे एप्लिकेशन आर्किटेक्चर की गहरी समझ है, जिससे मैं बेहतर Dockerfiles, तेज़ CI/CD पाइपलाइन और सटीक अलर्ट्स बना पाता हूँ।",
  },
  {
    id: "faq-3",
    q: "What measurable impact did you deliver at ORELSE?",
    qHi: "ORELSE में आपने क्या प्रमुख परिणाम हासिल किए?",
    a: "I engineered GitHub Actions CI/CD workflows that cut release cycle duration by 45%, containerized MERN services with 100% dev-to-prod parity, and managed AWS EC2 Linux servers with Nginx + Certbot SSL.",
    aHi: "मैंने GitHub Actions CI/CD से रिलीज़ साइकिल 45% तेज़ किया, Docker से 100% एनवायरनमेंट पैरिटी हासिल की, और AWS EC2 + Nginx/SSL मैनेज किया।",
  },
  {
    id: "faq-4",
    q: "Can you explain your published Rice Guard AI work?",
    qHi: "आपके प्रकाशित Rice Guard AI शोध के बारे में बताएं?",
    a: "Published in JSRI Vol. 12(3) (March 2026), Rice Guard AI fuses MobileNetV2, DenseNet121, and ResNet50V2 to achieve 90% accuracy across 3,798 images, deployed as a <200ms containerized Django REST microservice on AWS.",
    aHi: "JSRI Vol. 12(3) में प्रकाशित यह शोध 90% सटीकता वाला डीप लर्निंग मॉडल है, जिसे AWS पर <200ms लेटेंसी वाले Docker + Django REST API के रूप में डिप्लॉय किया गया।",
  },
];

export const UI_COPY = {
  en: {
    nav: {
      home: "Home",
      skills: "Skills",
      projects: "Projects",
      certifications: "Certifications",
      openSource: "Open-source",
      experience: "Experience",
      contact: "Contact",
      downloadResume: "Download Resume",
    },
    hero: {
      greetingPrefix: "Hi, I'm",
      name: "Sujal Bolke",
      tooltipHindi: "सुजल (Sujal)",
      tooltipTextStart: "MERN Stack Developer → ",
      tooltipSky: "DevOps & Cloud Engineer",
      tooltipTextEnd: " at ORELSE Pvt. Ltd.",
      titleLine1: "devops",
      titleLine2: "& cloud engineer",
      subtitle:
        "Sujal Bolke: MERN Stack Developer transitioning into DevOps & SRE — automating CI/CD, Docker, Kubernetes & AWS.",
      seeWork: "View Projects",
      downloadResume: "Download Resume",
      basedIn: "Based in",
      location: "Kolhapur, India",
      workingGlobally: "Open to Remote · India / Global",
    },
    sections: {
      featuredProjects: "Selected DevOps & Cloud Projects",
      gridMode: "Grid",
      deckMode: "Deck",
      seeAllProjects: "View all projects",
      servicesTitle: "How I bridge code & cloud",
      aboutHeading: "MERN Developer evolving into DevOps & SRE.",
      aboutBody:
        "Currently engineering platforms at ORELSE Private Limited (orelse.ai, ova.ngo, cornerreach.com). I turn application code into automated, observable, zero-downtime cloud deployments.",
      readExperience: "Full experience",
      faqTitle: "Frequently asked questions",
      ctaLine1: "Let's ship something",
      ctaLine2: "reliable.",
      startProject: "Get in touch",
    },
  },
  hi: {
    nav: {
      home: "होम",
      skills: "स्किल्स",
      projects: "प्रोजेक्ट्स",
      certifications: "सर्टिफिकेशन",
      openSource: "ओपन-सोर्स",
      experience: "अनुभव",
      contact: "संपर्क",
      downloadResume: "रिज्यूमे डाउनलोड",
    },
    hero: {
      greetingPrefix: "नमस्ते, मैं हूँ",
      name: "सुजल बोल्के",
      tooltipHindi: "Sujal N. Bolke",
      tooltipTextStart: "ORELSE में ",
      tooltipSky: "MERN डेवलपर → DevOps & Cloud इंजीनियर",
      tooltipTextEnd: "।",
      titleLine1: "devops",
      titleLine2: "& cloud engineer",
      subtitle:
        "सुजल बोल्के: MERN Stack डेवलपर से DevOps & SRE — स्वचालित CI/CD, Docker, Kubernetes और AWS इन्फ्रास्ट्रक्चर।",
      seeWork: "प्रोजेक्ट्स देखें",
      downloadResume: "रिज्यूमे डाउनलोड",
      basedIn: "निवासी",
      location: "कोल्हापुर, भारत",
      workingGlobally: "रिमोट और ऑनसाइट के लिए उपलब्ध",
    },
    sections: {
      featuredProjects: "प्रमुख DevOps और क्लाउड प्रोजेक्ट्स",
      gridMode: "ग्रिड",
      deckMode: "डेक",
      seeAllProjects: "सभी प्रोजेक्ट्स देखें",
      servicesTitle: "कोड से क्लाउड तक का सफ़र",
      aboutHeading: "MERN डेवलपर से DevOps & SRE इंजीनियर।",
      aboutBody:
        "वर्तमान में ORELSE Private Limited (orelse.ai, ova.ngo, cornerreach.com) में कार्यरत। मैं एप्लिकेशन कोड को स्वचालित, ज़ीरो-डाउनटाइम क्लाउड डिप्लॉयमेंट में बदलता हूँ।",
      readExperience: "पूरा अनुभव देखें",
      faqTitle: "अक्सर पूछे जाने वाले प्रश्न",
      ctaLine1: "आइए मिलकर बनाएं",
      ctaLine2: "भरोसेमंद सिस्टम।",
      startProject: "संपर्क करें",
    },
  },
} as const;
