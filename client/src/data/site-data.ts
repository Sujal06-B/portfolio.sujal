export type Lang = "en" | "ja";

export type RoutePath =
  | "/"
  | "/work"
  | "/about"
  | "/contact"
  | "/blog"
  | "/privacy";

export interface PortfolioProject {
  id: string;
  name: string;
  subtitle: string;
  subtitleJa: string;
  scope: string;
  scopeJa: string;
  image: string;
  url: string;
  featuredOnHome: boolean;
  location: string;
  year: string;
  summary: string;
  highlights: string[];
  outcome: string;
  stack: string[];
}

export interface AppItem {
  id: string;
  name: string;
  shortDesc: string;
  shortDescJa: string;
  longDesc: string;
  icon: string;
  platform: string;
  orbitRing?: "inner" | "outer";
  orbitAngle?: number;
  features: string[];
  accent: string;
  status: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  quoteJa: string;
  ownerPrefix: string;
  ownerPrefixJa: string;
  projectName: string;
  projectId: string;
  location: string;
  locationJa: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  titleJa: string;
  description: string;
  descriptionJa: string;
  bullets: string[];
  ctaMessage: string;
}

export interface HobbyItem {
  id: string;
  title: string;
  titleJa: string;
  subtitle: string;
  image: string;
  isYoutube?: boolean;
  story: string;
  highlights: string[];
  externalUrl: string;
  externalLabel: string;
}

export interface FaqItem {
  id: string;
  q: string;
  qJa: string;
  a: string;
  aJa: string;
}

export interface BlogPost {
  id: string;
  title: string;
  category: string;
  date: string;
  readTime: string;
  excerpt: string;
  tags: string[];
  body: string[];
}

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: "gitops-cicd",
    name: "End-to-End GitOps CI/CD Pipeline",
    subtitle: "Microservices delivery on Kubernetes & AWS",
    subtitleJa: "Kubernetes・AWS向けマイクロサービスGitOps CI/CD",
    scope: "Docker, Kubernetes, GitHub Actions, AWS",
    scopeJa: "Docker・Kubernetes・GitHub Actions・AWS",
    image: `${import.meta.env.BASE_URL}images/site/project-gitops.svg`,
    url: "https://github.com/Sujal06-B",
    featuredOnHome: true,
    location: "DevOps & Cloud Engineering",
    year: "2025 – 2026",
    summary:
      "Zero-touch GitHub Actions pipeline triggered on commit with automated Trivy security scanning, lightweight multi-stage Docker images (<75MB), AWS ECR publishing, and Kubernetes Rolling Updates.",
    highlights: [
      "Automated Trivy vulnerability scanning on every commit before image push to AWS ECR",
      "Multi-stage & distroless Docker builds keeping microservice images under 75MB",
      "Kubernetes Deployments with ClusterIP networking and NGINX Ingress custom domain routing",
      "Horizontal Pod Autoscaling (HPA), resource limits, and Readiness/Liveness probes",
    ],
    outcome: "Sustained 99.9% uptime and zero-downtime resilience during simulated peak traffic loads.",
    stack: ["Docker", "Kubernetes", "GitHub Actions", "AWS ECR", "Trivy", "NGINX Ingress"],
  },
  {
    id: "aws-iac-vpc",
    name: "Automated AWS 3-Tier VPC Stack",
    subtitle: "Infrastructure as Code with Terraform & Ansible",
    subtitleJa: "Terraform・AnsibleによるAWS 3層VPC自動化",
    scope: "Terraform, AWS, Ansible, Linux",
    scopeJa: "Terraform・AWS・Ansible・Linux",
    image: `${import.meta.env.BASE_URL}images/site/project-iac.svg`,
    url: "https://github.com/Sujal06-B",
    featuredOnHome: true,
    location: "Cloud Infrastructure",
    year: "2025",
    summary:
      "Reusable Terraform (HCL) modules provisioning a production 3-tier AWS VPC across 2 Availability Zones, paired with S3/DynamoDB remote state locking and Ansible EC2 configuration.",
    highlights: [
      "Modular Terraform HCL provisioning Public/Private Subnets, NAT Gateways, IGW, and Route Tables across 2 AZs",
      "Remote Terraform state locking with AWS S3 and DynamoDB to prevent concurrent state corruption",
      "Automated Ansible playbooks configuring EC2 instances with Docker runtimes and firewall hardening",
    ],
    outcome: "Reproducible multi-AZ production cloud infrastructure provisioned in minutes.",
    stack: ["Terraform", "AWS VPC", "S3 & DynamoDB", "Ansible", "EC2", "Linux"],
  },
  {
    id: "rice-guard-ai",
    name: "Rice Guard AI",
    subtitle: "Containerized cloud model serving & JSRI paper",
    subtitleJa: "コンテナ化AIモデル推論基盤（JSRI論文掲載）",
    scope: "Python, Django, Docker, AWS",
    scopeJa: "Python・Django・Docker・AWS",
    image: `${import.meta.env.BASE_URL}images/site/project-riceguard.svg`,
    url: "https://github.com/Sujal06-B",
    featuredOnHome: true,
    location: "JSRI Vol. 12(3) · March 2026",
    year: "2025 – 2026",
    summary:
      "Hybrid deep learning ensemble fusing MobileNetV2, DenseNet121, and ResNet50V2 (90% accuracy across 3,798 field images), packaged into an optimized Docker container and Django REST API.",
    highlights: [
      "Published peer-reviewed paper in Journal of Science Research International (JSRI), Vol. 12(3), March 2026",
      "90% classification accuracy across 3,798 real-world crop leaf images (6 classes)",
      "High-throughput Django REST API delivering predictions with <200ms inference latency",
      "Edge-optimized Android prototype running at 15 FPS for offline field diagnosis",
    ],
    outcome: "Slashed agricultural disease diagnosis time from days to under 200ms.",
    stack: ["Python", "Django", "Docker", "TensorFlow/PyTorch", "AWS"],
  },
  {
    id: "orelse-platforms",
    name: "ORELSE & OVA.NGO Platforms",
    subtitle: "Production MERN apps & CI/CD automation",
    subtitleJa: "MERN本番プラットフォーム＆CI/CD自動化",
    scope: "MERN Stack, GitHub Actions, Nginx, EC2",
    scopeJa: "MERN・GitHub Actions・Nginx・EC2",
    image: `${import.meta.env.BASE_URL}images/site/project-orelse.svg`,
    url: "https://orelse.ai",
    featuredOnHome: true,
    location: "ORELSE Private Limited · Kolhapur / Hybrid",
    year: "2024 – Present",
    summary:
      "Engineered core web platforms (orelse.ai, ova.ngo) and automated GitHub Actions CI/CD workflows, Docker Compose multi-service parity, Nginx reverse proxies, and Certbot SSL/TLS.",
    highlights: [
      "Automated testing, Docker packaging, and cloud deployment via GitHub Actions",
      "Containerized multi-service MERN apps achieving 100% dev-to-prod environment parity",
      "Managed AWS EC2 Linux VMs with Nginx reverse proxy, Certbot SSL/TLS, and Bash backup cron jobs",
      "Enforced trunk-based Git workflows, branch protection rules, and zero-downtime releases",
    ],
    outcome: "Reduced release cycle duration by 45% across production web platforms.",
    stack: ["React.js", "Node.js", "MongoDB", "Docker", "GitHub Actions", "AWS EC2"],
  },
  {
    id: "cornerreach",
    name: "CornerReach",
    subtitle: "Production full-stack web features",
    subtitleJa: "本番フルスタックWeb機能開発",
    scope: "React.js, Node.js, REST APIs, WCAG",
    scopeJa: "React.js・Node.js・REST API・WCAG",
    image: `${import.meta.env.BASE_URL}images/site/project-cornerreach.svg`,
    url: "https://cornerreach.com",
    featuredOnHome: false,
    location: "ORELSE Private Limited",
    year: "2024",
    summary:
      "Contributed production full-stack features to cornerreach.com, building reusable React component libraries, secure RESTful API endpoints, and 100% WCAG-accessible interfaces.",
    highlights: [
      "Reusable React component library with cross-browser consistency",
      "Secure RESTful API endpoints for dynamic client data handling",
      "100% WCAG accessibility compliance across desktop and mobile viewports",
    ],
    outcome: "Delivered accessible, maintainable production features in an agile startup team.",
    stack: ["React.js", "Express.js", "MongoDB", "RESTful APIs", "WCAG"],
  },
  {
    id: "hospitality-app",
    name: "Responsive Hospitality Web App",
    subtitle: "High-speed React & Tailwind SPA",
    subtitleJa: "高速React・TailwindホスピタリティSPA",
    scope: "React.js, Tailwind CSS, Performance",
    scopeJa: "React.js・Tailwind CSS・高速化",
    image: `${import.meta.env.BASE_URL}images/site/project-hospitality.svg`,
    url: "https://sujal06-b.github.io",
    featuredOnHome: false,
    location: "GitHub Pages",
    year: "2024",
    summary:
      "Designed and deployed a responsive single-page hospitality application featuring dynamic room galleries, interactive booking inquiries, and persistent dark mode.",
    highlights: [
      "Dynamic room galleries and interactive booking inquiry workflows",
      "Persistent dark mode with zero layout shift and optimized assets",
      "95+ Google Lighthouse mobile score and sub-1s initial page render",
    ],
    outcome: "Achieved 95+ Lighthouse mobile performance and sub-second first render.",
    stack: ["React.js", "Tailwind CSS", "JavaScript", "HTML5", "GitHub Pages"],
  },
];

export const APPS_LIST: AppItem[] = [
  {
    id: "aws-cloud",
    name: "AWS Cloud",
    shortDesc: "EC2, S3, IAM, VPC, ECR, Route 53 & CloudWatch production infrastructure.",
    shortDescJa: "EC2・S3・IAM・VPC・ECR・Route 53によるAWSクラウド基盤。",
    longDesc:
      "Hands-on production experience provisioning and administering multi-AZ AWS VPCs, EC2 Linux servers, S3/DynamoDB remote backends, IAM policies, ECR container registries, and Route 53 DNS.",
    icon: `${import.meta.env.BASE_URL}images/site/stack-aws.svg`,
    platform: "Cloud & Infrastructure",
    orbitRing: "outer",
    orbitAngle: 62,
    features: [
      "3-tier VPC architecture across multiple Availability Zones",
      "EC2 Linux server administration with Nginx & Certbot SSL/TLS",
      "ECR image registries, IAM least-privilege roles & CloudWatch monitoring",
    ],
    accent: "#FF9900",
    status: "Production",
  },
  {
    id: "docker-k8s",
    name: "Docker & K8s",
    shortDesc: "Multi-stage distroless containers (<75MB) and Kubernetes HPA orchestration.",
    shortDescJa: "マルチステージDockerとKubernetes HPAオーケストレーション。",
    longDesc:
      "Containerizing multi-service MERN and Python/Django applications with Docker Compose and deploying resilient workloads onto Kubernetes using Deployments, ClusterIP, NGINX Ingress, and HPA.",
    icon: `${import.meta.env.BASE_URL}images/site/stack-k8s.svg`,
    platform: "Containers & Orchestration",
    orbitRing: "inner",
    orbitAngle: 70,
    features: [
      "Multi-stage & distroless Dockerfiles (<75MB images) with 100% dev/prod parity",
      "Kubernetes Rolling Updates, ConfigMaps, Secrets & NGINX Ingress",
      "Horizontal Pod Autoscaling (HPA) with Readiness & Liveness probes",
    ],
    accent: "#2563EB",
    status: "Production",
  },
  {
    id: "terraform-ansible",
    name: "Terraform",
    shortDesc: "Modular HCL provisioning with S3/DynamoDB locking and Ansible playbooks.",
    shortDescJa: "Terraform HCLとAnsibleによるInfrastructure as Code。",
    longDesc:
      "Automating cloud infrastructure provisioning and server configuration using reusable Terraform modules, remote state locking, and Ansible roles for firewall hardening and runtime setup.",
    icon: `${import.meta.env.BASE_URL}images/site/stack-tf.svg`,
    platform: "Infrastructure as Code",
    orbitRing: "outer",
    orbitAngle: 244,
    features: [
      "Reusable Terraform HCL modules for VPC, subnets, NAT & routing",
      "Remote state locking via AWS S3 + DynamoDB",
      "Ansible playbooks for automated EC2 Docker & security hardening",
    ],
    accent: "#7C3AED",
    status: "IaC",
  },
  {
    id: "github-actions",
    name: "CI/CD",
    shortDesc: "Zero-touch GitHub Actions & Jenkins pipelines with Trivy security scanning.",
    shortDescJa: "GitHub Actions・Jenkins・TrivyによるゼロタッチCI/CD。",
    longDesc:
      "Building automated CI/CD pipelines using GitHub Actions (workflows, self-hosted runners, matrix builds) and Jenkins declarative pipelines, cutting release cycle duration by 45%.",
    icon: `${import.meta.env.BASE_URL}images/site/stack-cicd.svg`,
    platform: "CI/CD & Automation",
    orbitRing: "inner",
    orbitAngle: 170,
    features: [
      "Automated testing, Trivy vulnerability scanning & Docker builds",
      "Self-hosted runners & zero-downtime cloud deployments",
      "Prometheus & Grafana operational dashboards and Alertmanager rules",
    ],
    accent: "#0EA5E9",
    status: "45% Faster",
  },
  {
    id: "mern-stack",
    name: "MERN Stack",
    shortDesc: "React.js, Node.js, Express.js & MongoDB full-stack web applications.",
    shortDescJa: "React・Node.js・Express・MongoDBフルスタック開発。",
    longDesc:
      "Full-stack JavaScript/TypeScript engineering for production platforms including orelse.ai, ova.ngo, and cornerreach.com, with reusable React UI systems, Tailwind CSS, and RESTful APIs.",
    icon: `${import.meta.env.BASE_URL}images/site/stack-mern.svg`,
    platform: "Full-Stack Web",
    orbitRing: "inner",
    orbitAngle: 252,
    features: [
      "Responsive React.js & Tailwind CSS interfaces (95+ Lighthouse scores)",
      "Node.js & Express.js RESTful APIs with MongoDB & MySQL",
      "100% WCAG accessibility and trunk-based Git workflows",
    ],
    accent: "#10B981",
    status: "Full-Stack",
  },
  {
    id: "rice-guard-stack",
    name: "Python & AI",
    shortDesc: "Django REST APIs & containerized ensemble ML serving (<200ms latency).",
    shortDescJa: "Python・Djangoによる高速AIモデル推論API（200ms未満）。",
    longDesc:
      "Combining Python/Django backend engineering with applied deep learning (TensorFlow, Keras, PyTorch, CNN ensembles) to serve real-time computer vision inference in production Docker containers.",
    icon: `${import.meta.env.BASE_URL}images/site/stack-ai.svg`,
    platform: "Python & ML Serving",
    orbitRing: "outer",
    orbitAngle: 344,
    features: [
      "Hybrid CNN ensemble (MobileNetV2, DenseNet121, ResNet50V2) at 90% accuracy",
      "High-throughput Django REST API with <200ms inference latency",
      "Published peer-reviewed research in JSRI Vol. 12(3), March 2026",
    ],
    accent: "#6366F1",
    status: "Published",
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "orelse-impact",
    quote:
      "Engineered automated GitHub Actions CI/CD workflows for core web platforms (orelse.ai, ova.ngo), automating testing, Docker image packaging, and cloud deployment - cutting release cycle duration by 45% with 100% dev-to-prod parity.",
    quoteJa:
      "orelse.aiやova.ngo向けにGitHub Actions CI/CDワークフローを構築し、テスト・Dockerパッケージング・クラウドデプロイを自動化。リリースサイクルを45%短縮しました。",
    ownerPrefix: "Production Impact at",
    ownerPrefixJa: "実務実績：",
    projectName: "ORELSE Private Limited",
    projectId: "orelse-platforms",
    location: "Software Developer & DevOps Intern (2024 – Present)",
    locationJa: "ソフトウェア開発＆DevOpsインターン（2024 – 現在）",
  },
  {
    id: "jsri-publication",
    quote:
      "Published peer-reviewed research in Journal of Science Research International (JSRI, Vol. 12(3), March 2026) for Rice Guard AI - achieving 90% accuracy across 3,798 field images with a <200ms containerized Django REST API.",
    quoteJa:
      "Rice Guard AIの研究論文がJSRI Vol. 12(3)（2026年3月）に掲載。3,798枚の画像で90%の精度と200ms未満のコンテナ推論APIを実現しました。",
    ownerPrefix: "Published Research ·",
    ownerPrefixJa: "査読付き論文：",
    projectName: "Rice Guard AI",
    projectId: "rice-guard-ai",
    location: "JSRI Vol. 12(3) · March 2026",
    locationJa: "国際科学技術研究ジャーナル（2026年3月）",
  },
  {
    id: "technoparv-award",
    quote:
      "1st Place Winner (Gold) at the State-Level Web Design Championship (Technoparv-2025), outperforming 60+ collegiate teams, plus 1st Place at Tech-Fusion 2025 and Runner-Up at Elite Coders C/C++ State Competition.",
    quoteJa:
      "州レベルのWebデザイン選手権（Technoparv-2025）で60以上の大学チームを抑えて優勝（金賞）。Tech-Fusion 2025でも1位を獲得しました。",
    ownerPrefix: "State Champion ·",
    ownerPrefixJa: "州大会優勝：",
    projectName: "Technoparv-2025",
    projectId: "hospitality-app",
    location: "60+ Competing College Teams · Kolhapur, MH",
    locationJa: "60以上の大学チームが参加・マハラシュトラ州",
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: "cicd-devops",
    title: "CI/CD & Container Orchestration",
    titleJa: "CI/CD・コンテナオーケストレーション",
    description:
      "Zero-touch GitHub Actions & Jenkins pipelines, multi-stage Docker builds, and Kubernetes HPA.",
    descriptionJa:
      "GitHub Actions・Jenkinsの自動化、軽量Dockerビルド、Kubernetes HPAによる高可用運用。",
    bullets: [
      "Automated build, test & Trivy security vulnerability scanning on every commit",
      "Lightweight multi-stage & distroless Docker images (<75MB) pushed to AWS ECR",
      "Kubernetes Deployments with Rolling Updates, NGINX Ingress & Horizontal Pod Autoscaling",
      "Prometheus (PromQL, Exporters, Alertmanager) & Grafana operational dashboards",
    ],
    ctaMessage:
      "Hi Sujal,\nI'd like to connect regarding DevOps / CI/CD & Kubernetes engineering.\nDetails: ",
  },
  {
    id: "cloud-iac",
    title: "AWS Cloud & Infrastructure as Code",
    titleJa: "AWSクラウド・Infrastructure as Code",
    description:
      "Modular Terraform HCL, S3/DynamoDB state locking, Ansible provisioning, and Linux hardening.",
    descriptionJa:
      "Terraform HCLモジュール設計、S3/DynamoDBステートロック、AnsibleによるEC2自動構築。",
    bullets: [
      "Production 3-tier AWS VPCs across multiple Availability Zones (EC2, S3, IAM, Route 53)",
      "Remote Terraform state locking with S3 & DynamoDB for safe team workflows",
      "Ansible playbooks for automated Docker runtime setup & firewall hardening",
      "Nginx reverse proxy routing, Certbot SSL/TLS automation & Bash backup cron jobs",
    ],
    ctaMessage:
      "Hi Sujal,\nI'd like to discuss AWS cloud architecture or Terraform / Ansible automation.\nDetails: ",
  },
  {
    id: "fullstack-ai",
    title: "Full-Stack MERN & Python/AI Serving",
    titleJa: "MERNフルスタック・Python/AI推論基盤",
    description:
      "Production React/Node.js web apps, Django REST APIs, and low-latency containerized ML models.",
    descriptionJa:
      "React/Node.js本番アプリ開発、Django REST API、コンテナ化された低遅延ML推論サービス。",
    bullets: [
      "Responsive React.js & Tailwind CSS applications with 95+ Lighthouse scores & WCAG compliance",
      "Node.js, Express.js & MongoDB / MySQL backends with clean RESTful APIs",
      "Python & Django REST APIs serving containerized deep learning models (<200ms latency)",
      "Trunk-based Git workflows, branch protection & zero-downtime releases",
    ],
    ctaMessage:
      "Hi Sujal,\nI'd like to discuss a Full-Stack (MERN / Python) or AI engineering role/project.\nDetails: ",
  },
];

export const HOW_IT_WORKS_STEPS = [
  {
    num: "1",
    title: "Architect & Plan",
    titleJa: "設計・要件定義",
    desc: "Map system boundaries, AWS VPC topology, and service contracts.",
    descJa: "システム境界、AWS VPC構成、API仕様を明確に設計します。",
  },
  {
    num: "2",
    title: "Provision with IaC",
    titleJa: "IaCによる基盤構築",
    desc: "Codify cloud infrastructure in Terraform modules and Ansible roles.",
    descJa: "TerraformモジュールとAnsibleで再現可能なインフラを構築。",
  },
  {
    num: "3",
    title: "Containerize & Automate",
    titleJa: "コンテナ化・CI/CD自動化",
    desc: "Build <75MB Docker images with Trivy scans and GitHub Actions.",
    descJa: "軽量Dockerビルド、Trivy脆弱性検査、GitHub Actionsを統合。",
  },
  {
    num: "4",
    title: "Deploy & Observe",
    titleJa: "本番デプロイ・監視",
    desc: "Roll out on Kubernetes / EC2 with Prometheus & Grafana alerts.",
    descJa: "KubernetesやEC2へ無停止デプロイし、Prometheus/Grafanaで監視。",
  },
];

export const HOBBIES: HobbyItem[] = [
  {
    id: "web-design-champ",
    title: "State Web Design Champion",
    titleJa: "州Webデザイン大会 優勝",
    subtitle: "1st Place (Gold) · Technoparv-2025",
    image: `${import.meta.env.BASE_URL}images/site/hobby-webdesign.svg`,
    story:
      "Won 1st Place (Gold) at the State-Level Web Design Championship at Technoparv-2025 outperforming 60+ collegiate teams, as well as 1st Place at Tech-Fusion 2025 for Web Design & Technical PPT.",
    highlights: [
      "1st Place Winner (Gold) at Technoparv-2025 across 60+ competing college teams",
      "1st Place Winner at Tech-Fusion 2025 (Web Design & Technical PPT)",
      "Government Diploma (Sarathi) in Advanced Web Designing & Business Communication",
    ],
    externalUrl: "https://sujal06-b.github.io",
    externalLabel: "View Portfolio",
  },
  {
    id: "ai-research",
    title: "Published AI Researcher",
    titleJa: "AI研究論文の出版",
    subtitle: "JSRI Vol. 12(3) · March 2026",
    image: `${import.meta.env.BASE_URL}images/site/hobby-research.svg`,
    story:
      "Authored and published a peer-reviewed research paper in the Journal of Science Research International (JSRI) documenting Rice Guard AI - a hybrid CNN ensemble deployed as a <200ms cloud microservice.",
    highlights: [
      "90% classification accuracy across 3,798 real-world crop leaf images",
      "Hybrid MobileNetV2 + DenseNet121 + ResNet50V2 dual-pooling architecture",
      "Edge-optimized Android prototype running at 15 FPS offline",
    ],
    externalUrl: "https://github.com/Sujal06-B",
    externalLabel: "Explore GitHub",
  },
  {
    id: "devops-bootcamp",
    title: "DevOps Zero to Hero",
    titleJa: "DevOps Zero to Hero修了",
    subtitle: "Train With Shubham · 2026",
    image: `${import.meta.env.BASE_URL}images/site/hobby-devops.svg`,
    story:
      "Completed intensive hands-on training in Linux administration, Shell scripting, Git/GitHub, Docker, Kubernetes, Jenkins, Terraform, Ansible, AWS, and Prometheus & Grafana observability.",
    highlights: [
      "End-to-end GitOps CI/CD pipelines with Trivy security scanning",
      "Multi-AZ AWS 3-tier VPC provisioning with Terraform & Ansible",
      "Kubernetes HPA auto-scaling, Ingress routing & Prometheus alerting",
    ],
    externalUrl: "https://github.com/Sujal06-B",
    externalLabel: "See DevOps Repos",
  },
  {
    id: "competitive-coding",
    title: "C/C++ & Linux Internals",
    titleJa: "C/C++競技プログラミング＆Linux",
    subtitle: "Elite Coders State Runner-Up",
    image: `${import.meta.env.BASE_URL}images/site/hobby-coding.svg`,
    story:
      "Secured 2nd Place (Runner-Up) at the Elite Coders State Competition in C & C++ (Sant Gajanan Maharaj College), backed by deep academic focus on Operating Systems, Computer Networks, and Linux Internals.",
    highlights: [
      "2nd Place Runner-Up in State-Level C & C++ Competition",
      "B.Sc Computer Science coursework in OS, Networks, DBMS & Algorithms",
      "Daily Linux CLI, Bash automation, and system hardening practice",
    ],
    externalUrl: "https://linkedin.com/in/sujalbolke",
    externalLabel: "Connect on LinkedIn",
  },
];

export const FAQS: FaqItem[] = [
  {
    id: "roles",
    q: "What roles is Sujal targeting?",
    qJa: "どのような職種を希望していますか？",
    a: "DevOps Engineer, Cloud Engineer, Platform Engineer, Site Reliability Engineer (SRE), Associate Cloud Consultant, and Full-Stack & DevOps / MERN Stack Developer roles.",
    aJa: "DevOpsエンジニア、クラウドエンジニア、プラットフォームエンジニア、SRE、フルスタック（MERN/Python）開発者を志望しています。",
  },
  {
    id: "experience",
    q: "What production experience do you have?",
    qJa: "これまでの実務経験について教えてください。",
    a: "Software Developer & DevOps Intern at ORELSE Private Limited (2024 – Present), where I built GitHub Actions CI/CD pipelines for orelse.ai and ova.ngo (cutting release cycles by 45%), containerized MERN services with Docker Compose, and managed AWS EC2 + Nginx + Certbot.",
    aJa: "ORELSE Private Limited（2024年〜現在）にてソフトウェア開発・DevOpsインターンとして勤務。orelse.aiやova.ngoのCI/CD構築によりリリース時間を45%短縮し、Docker ComposeやAWS EC2運用を担当しました。",
  },
  {
    id: "education",
    q: "What is your educational background?",
    qJa: "学歴について教えてください。",
    a: "Bachelor of Science (B.Sc) in Computer Science at Ajara Mahavidyalaya, Shivaji University (2023 – May 2026, Kolhapur, MH), with coursework in Operating Systems, Computer Networks, Linux Internals, DBMS, and Algorithms.",
    aJa: "シヴァージー大学 Ajara Mahavidyalaya コンピュータサイエンス理学士（2023年〜2026年5月卒業予定）。OS、ネットワーク、Linux内部構造、DBMS、アルゴリズムを専攻。",
  },
  {
    id: "locations",
    q: "Which locations are you open to?",
    qJa: "勤務希望地はどこですか？",
    a: "Open to opportunities in Bengaluru, Pune, Mumbai, Hyderabad, and Remote (India / Global).",
    aJa: "ベンガルール、プネー、ムンバイ、ハイデラバード、およびリモート（インド国内外）での勤務に対応可能です。",
  },
  {
    id: "research",
    q: "Tell me about your published research.",
    qJa: "出版された研究論文について教えてください。",
    a: "I authored and published a peer-reviewed paper in the Journal of Science Research International (JSRI, Vol. 12(3), March 2026) on Rice Guard AI - a deep learning ensemble (90% accuracy across 3,798 images) served via a containerized Django REST API with <200ms latency.",
    aJa: "2026年3月にJSRI Vol. 12(3)に査読付き論文を掲載。3,798枚の稲葉画像で90%の精度を達成したディープラーニングモデルをDocker + Django REST APIで200ms未満の遅延で配信しました。",
  },
  {
    id: "contact-how",
    q: "How can recruiters or teams reach you?",
    qJa: "採用担当者やチームはどのように連絡できますか？",
    a: "You can reach me directly at bolkesujal@gmail.com, +91 7410109645, via LinkedIn (linkedin.com/in/sujalbolke), or through the Contact page on this site.",
    aJa: "bolkesujal@gmail.com、+91 7410109645、LinkedIn（linkedin.com/in/sujalbolke）、または本サイトのContactページから直接ご連絡いただけます。",
  },
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: "gitops-trivy-eks",
    title: "Building a Zero-Touch GitOps CI/CD Pipeline with Trivy & Kubernetes HPA",
    category: "DevOps & CI/CD",
    date: "March 2026",
    readTime: "6 min read",
    excerpt:
      "How to take a microservice from git push to a <75MB distroless container on AWS ECR and Kubernetes with automated Trivy security scanning and zero-downtime HPA scaling.",
    tags: ["Docker", "Kubernetes", "GitHub Actions", "Trivy", "AWS ECR"],
    body: [
      "Shipping microservices reliably requires eliminating manual steps between a commit and production. In my End-to-End GitOps CI/CD project, every push triggers a GitHub Actions workflow that runs automated tests, builds a multi-stage Docker image, and scans it with Trivy before anything reaches AWS ECR.",
      "Using multi-stage builds and distroless base images shrank the final runtime container below 75MB, reducing both attack surface and pod pull times on Kubernetes.",
      "Inside the cluster, Deployments use Rolling Update strategies paired with Readiness/Liveness probes, NGINX Ingress routing, and Horizontal Pod Autoscaling (HPA) so traffic spikes never cause downtime.",
    ],
  },
  {
    id: "terraform-3tier-vpc",
    title: "Provisioning a Production 3-Tier AWS VPC with Terraform & Ansible",
    category: "Cloud & IaC",
    date: "February 2026",
    readTime: "7 min read",
    excerpt:
      "Designing reusable Terraform HCL modules across 2 Availability Zones with S3 + DynamoDB remote state locking and automated Ansible EC2 hardening.",
    tags: ["Terraform", "AWS VPC", "Ansible", "S3", "DynamoDB"],
    body: [
      "Clicking through the AWS Console does not scale or survive team collaboration. By structuring network, compute, and state backend into reusable Terraform HCL modules, an entire 3-tier VPC across 2 Availability Zones - Public/Private Subnets, NAT Gateways, Internet Gateways, and Route Tables - can be stood up consistently.",
      "To prevent concurrent state corruption, remote state lives in an encrypted AWS S3 bucket backed by a DynamoDB lock table.",
      "Once Terraform outputs the EC2 inventory, Ansible playbooks take over automatically to install Docker runtimes, configure firewall policies, and harden SSH access.",
    ],
  },
  {
    id: "rice-guard-ai-serving",
    title: "Serving Ensemble Vision Models at <200ms with Django & Docker (JSRI 2026)",
    category: "AI & Cloud Serving",
    date: "March 2026",
    readTime: "8 min read",
    excerpt:
      "Lessons from packaging a MobileNetV2 + DenseNet121 + ResNet50V2 crop disease ensemble (90% accuracy) into a production Dockerized Django REST API.",
    tags: ["Python", "Django", "Docker", "Deep Learning", "JSRI"],
    body: [
      "Training an accurate deep learning model is only half the engineering problem; making it usable in the field requires low-latency serving. For Rice Guard AI, we fused MobileNetV2, DenseNet121, and ResNet50V2 with dual-pooling feature extraction, reaching 90% accuracy across 3,798 field images.",
      "To serve predictions reliably, we packaged the inference engine inside an optimized Docker container behind a high-throughput Django REST API, keeping inference latency under 200ms.",
      "The architecture and real-world agricultural evaluation were published in the Journal of Science Research International (JSRI), Vol. 12(3), March 2026.",
    ],
  },
  {
    id: "orelse-release-velocity",
    title: "Cutting Release Cycles by 45% with GitHub Actions & Docker Compose",
    category: "Full-Stack & DevOps",
    date: "January 2026",
    readTime: "5 min read",
    excerpt:
      "Bridging local MERN development and AWS EC2 production at ORELSE Private Limited using multi-stage Dockerfiles, Nginx, and Certbot SSL automation.",
    tags: ["MERN", "GitHub Actions", "Docker Compose", "Nginx", "AWS EC2"],
    body: [
      "At ORELSE Private Limited, shipping updates across orelse.ai and ova.ngo initially required manual server steps and risked environment drift between developer laptops and production EC2 instances.",
      "By containerizing the multi-service MERN stack with multi-stage Dockerfiles and Docker Compose, we achieved 100% environment parity. Wiring GitHub Actions to run tests, package images, and deploy behind Nginx + Certbot SSL cut release cycle duration by 45%.",
      "Automated Bash cron jobs handle log rotation and database backups so production stays resilient around the clock.",
    ],
  },
];

export const SCRIPTABLE_WIDGETS = [
  {
    id: "tf-remote-backend",
    name: "Terraform S3 + DynamoDB Backend",
    desc: "Production remote state configuration with encryption and concurrent state locking.",
    code: `terraform {
  backend "s3" {
    bucket         = "sujal-tf-state-prod"
    key            = "vpc-3tier/terraform.tfstate"
    region         = "ap-south-1"
    dynamodb_table = "terraform-state-locks"
    encrypt        = true
  }
}`,
  },
  {
    id: "gh-actions-trivy",
    name: "GitHub Actions Trivy + ECR Step",
    desc: "Automated container vulnerability scan before pushing multi-stage Docker images to AWS ECR.",
    code: `- name: Build & Scan Docker Image
  run: |
    docker build -t $ECR_REGISTRY/$IMAGE_NAME:$GITHUB_SHA .
    trivy image --exit-code 1 --severity HIGH,CRITICAL \\
      $ECR_REGISTRY/$IMAGE_NAME:$GITHUB_SHA
- name: Push to AWS ECR
  run: docker push $ECR_REGISTRY/$IMAGE_NAME:$GITHUB_SHA`,
  },
];

export const GITHUB_REPOS = [
  {
    name: "gitops-k8s-cicd-pipeline",
    lang: "YAML / Dockerfile",
    stars: "DevOps",
    desc: "Zero-touch GitHub Actions pipeline with Trivy scanning, <75MB multi-stage Docker images, AWS ECR, and Kubernetes HPA.",
    url: "https://github.com/Sujal06-B",
  },
  {
    name: "aws-3tier-vpc-terraform-ansible",
    lang: "HCL / Ansible",
    stars: "IaC",
    desc: "Modular Terraform 3-tier AWS VPC across 2 AZs with S3/DynamoDB remote locking and Ansible EC2 hardening.",
    url: "https://github.com/Sujal06-B",
  },
  {
    name: "rice-guard-ai-django-docker",
    lang: "Python / Django",
    stars: "JSRI 2026",
    desc: "Containerized deep learning ensemble vision model (90% accuracy) served via Django REST API at <200ms latency.",
    url: "https://github.com/Sujal06-B",
  },
  {
    name: "orelse-mern-docker-cicd",
    lang: "TypeScript / MERN",
    stars: "Production",
    desc: "Multi-service MERN architecture with Docker Compose parity, Nginx reverse proxy, and automated GitHub Actions CI/CD.",
    url: "https://github.com/Sujal06-B",
  },
];

export const UI_COPY = {
  en: {
    nav: {
      myWork: "Projects",
      myHobbies: "Achievements",
      contact: "Contact",
      about: "About",
      blog: "Notes",
    },
    hero: {
      greetingPrefix: "Hey, I'm",
      name: "Sujal",
      tooltipHindi: "सुजल (Sujal N. Bolke)",
      tooltipTextStart: "DevOps & Cloud Engineer · ",
      tooltipSky: "MERN & Python",
      tooltipTextEnd: " developer.",
      roleTop: "devops & cloud",
      roleScript: "full-stack engineer",
      subhead:
        "Sujal N. Bolke: DevOps & Cloud Engineer and Full-Stack Developer (MERN / Python) building automated CI/CD pipelines, AWS Terraform infrastructure, and scalable web platforms.",
      ctaWork: "See my projects",
      ctaReview: "Get in touch",
      ctaResume: "Download Resume",
      basedIn: "BASED IN",
      location: "KOLHAPUR, MH, INDIA",
      workingGlobally: "OPEN TO BENGALURU · PUNE · MUMBAI · HYDERABAD · REMOTE",
    },
    sections: {
      websitesBuilt: "Featured Projects & Platforms",
      gridMode: "Grid",
      deckMode: "3D Scroll Deck",
      seeAllWork: "See all projects",
      apps: "Core Tech Stack",
      whatClientsSay: "Experience & Recognition",
      whatIDo: "Engineering Capabilities",
      whatIDoSub: "Bridging full-stack application development with automated cloud operations.",
      hireMe: "Discuss a role or project",
      howItWorks: "Engineering Workflow",
      aboutMe: "About me",
      aboutLeadStart:
        "Hi, I'm Sujal N. Bolke, a DevOps & Cloud Engineer and Full-Stack Developer at ORELSE Private Limited, building ",
      aboutLeadHighlight: "automated cloud pipelines",
      aboutLeadEnd: " and scalable MERN & Python/Django systems.",
      workWithMe: "Connect with me",
      myHobbies: "Honors, Research & Certifications",
      faqTitle: "Frequently asked questions",
      ctaLine1: "Let's engineer",
      ctaLine2: "something reliable.",
      startProject: "Get in touch",
    },
    footer: {
      restaurantApp: "GitHub",
      privacy: "Privacy",
      copyright: "© 2026 Sujal N. Bolke. All rights reserved.",
      updated: "Updated 2026 · Kolhapur, MH, India",
    },
  },
  ja: {
    nav: {
      myWork: "プロジェクト",
      myHobbies: "実績・資格",
      contact: "お問い合わせ",
      about: "私について",
      blog: "技術ノート",
    },
    hero: {
      greetingPrefix: "こんにちは、",
      name: "Sujalです",
      tooltipHindi: "सुजल (Sujal N. Bolke)",
      tooltipTextStart: "DevOps＆クラウドエンジニア・",
      tooltipSky: "MERN / Python",
      tooltipTextEnd: " 開発者。",
      roleTop: "devops & cloud",
      roleScript: "full-stack engineer",
      subhead:
        "Sujal N. Bolke：CI/CDパイプライン自動化、AWS Terraform基盤構築、MERN/Pythonフルスタック開発を手がけるDevOps＆クラウドエンジニア。",
      ctaWork: "プロジェクトを見る",
      ctaReview: "お問い合わせ",
      ctaResume: "履歴書をダウンロード",
      basedIn: "拠点",
      location: "インド・マハラシュトラ州コラプール",
      workingGlobally: "ベンガルール・プネー・ムンバイ・リモート対応可能",
    },
    sections: {
      websitesBuilt: "主なプロジェクト・本番実績",
      gridMode: "グリッド表示",
      deckMode: "3Dスクロールデッキ",
      seeAllWork: "すべての実績を見る",
      apps: "コア技術スタック",
      whatClientsSay: "実務実績・受賞・論文",
      whatIDo: "専門領域",
      whatIDoSub: "アプリケーション開発と自動化されたクラウド運用をシームレスに橋渡しします。",
      hireMe: "採用・プロジェクトのご相談",
      howItWorks: "エンジニアリングフロー",
      aboutMe: "私について",
      aboutLeadStart:
        "こんにちは、ORELSE Private Limitedで開発と運用を担当するSujal N. Bolkeです。",
      aboutLeadHighlight: "自動化されたクラウド基盤",
      aboutLeadEnd: "とスケーラブルなMERN・Python/Djangoシステムを構築しています。",
      workWithMe: "連絡する",
      myHobbies: "受賞・研究・認定資格",
      faqTitle: "よくある質問",
      ctaLine1: "信頼性の高いシステムを、",
      ctaLine2: "一緒に構築しましょう。",
      startProject: "お問い合わせ",
    },
    footer: {
      restaurantApp: "GitHub",
      privacy: "プライバシー",
      copyright: "© 2026 Sujal N. Bolke. All rights reserved.",
      updated: "2026年更新 · インド・コラプール",
    },
  },
} as const;
