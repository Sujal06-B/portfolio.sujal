export const profile = {
  name: 'Sujal N. Bolke',
  shortName: 'SB',
  role: 'DevOps & Cloud Engineer | Full-Stack Developer',
  headline: 'DevOps & Cloud Engineer | Full-Stack Software Developer (MERN / Python)',
  lead:
    "I'm Sujal N. Bolke, a DevOps & Cloud Engineer and Full-Stack Developer (MERN & Python) based in Kolhapur, India. Currently engineering platforms at ORELSE Private Limited, automating CI/CD pipelines, containerizing microservices, and shipping resilient cloud infrastructure on AWS.",
  availability: 'Open to DevOps · Cloud · SRE · Full-Stack Roles',
  location: 'Kolhapur, Maharashtra, India',
  phone: '+91 7410109645',
  phoneHref: 'tel:+917410109645',
  email: 'bolkesujal@gmail.com',
  github: 'https://github.com/Sujal06-B',
  linkedin: 'https://www.linkedin.com/in/sujalbolke/',
  instagram: 'https://www.instagram.com/sujalbolke/',
  graphic: 'hero-graphic.jpg',
  resume: 'Sujal_Resume.pdf',
  siteUrl: 'https://sujal06-b.github.io/PortfolioWesite/',
}

export const hero = {
  roleLine: 'Software Developer & DevOps Intern · ORELSE Pvt. Ltd. · Published JSRI Researcher',
  headline: 'I architect cloud pipelines and ship resilient full-stack systems.',
  bio: 'Bridging application development (MERN / Python) and cloud operations with Docker, Kubernetes, Terraform, GitHub Actions, and AWS.',
  pipelineLabel: 'Commit to Cluster',
  graphic: 'hero-graphic.jpg',
  telemetry: [
    { label: 'Release Cycle', value: '-45%' },
    { label: 'Model Inference', value: '<200ms' },
    { label: 'Cluster Uptime', value: '99.9%' },
  ],
}

export const nav = [
  { id: 'home', label: 'Home' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'certifications', label: 'Certs' },
  { id: 'opensource', label: 'Open Source' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
]

export const openTo = {
  tag: 'NOW HIRING SIGNAL',
  title: 'Target roles & availability',
  roles: [
    'DevOps & Cloud Engineer',
    'Site Reliability Engineer (SRE)',
    'Platform Engineer',
    'Full-Stack & DevOps Engineer (MERN / Python)',
  ],
  workModes: ['Bengaluru', 'Pune', 'Mumbai', 'Hyderabad', 'Remote (India / Global)'],
  startDate: 'Available for full-time & immediate onboarding',
  note: 'Equipped to own CI/CD automation, Infrastructure as Code, Kubernetes orchestration, and end-to-end MERN/Python delivery.',
}

export const about = {
  tag: 'PROFILE',
  title: 'Bridging application code and cloud operations',
  paragraphs: [
    "I'm a DevOps & Cloud Engineer and Full-Stack Developer (MERN Stack, Python/Django) currently engineering platforms at ORELSE Private Limited. I focus on turning application code into automated, observable, zero-downtime cloud deployments.",
    'My toolkit spans AWS (EC2, S3, IAM, VPC, ECR, Route 53), Docker multi-stage & distroless containers, Kubernetes orchestration, Terraform & Ansible IaC, GitHub Actions & Jenkins CI/CD, and Prometheus + Grafana observability.',
    'Beyond production web platforms (orelse.ai, ova.ngo, cornerreach.com), I co-authored and published peer-reviewed deep learning research (Rice Guard AI, JSRI March 2026) deployed as a <200ms containerized Django microservice.',
  ],
  stats: [
    { value: '45%', label: 'Faster release cycles via CI/CD' },
    { value: '90%', label: 'Rice Guard AI accuracy (3,798 imgs)' },
    { value: '<200ms', label: 'Containerized ML API latency' },
    { value: '1st', label: 'State Web Design Champion (60+ teams)' },
  ],
}

export const skills = {
  tag: 'CORE DEVOPS SKILLS',
  title: 'Infrastructure, automation & engineering stack',
  subtitle: 'Production-tested tools across cloud provisioning, container orchestration, CI/CD pipelines, and observability.',
  stack: [
    {
      id: 'cloud',
      title: 'Cloud & Linux Systems',
      category: 'Infrastructure',
      description: 'Provisioning secure virtual networks, IAM policies, object storage, and automated Linux servers.',
      chips: ['AWS EC2', 'AWS S3', 'IAM & VPC', 'AWS ECR', 'Route 53', 'CloudWatch', 'Linux (Ubuntu/Debian)', 'Bash Scripting'],
    },
    {
      id: 'containers',
      title: 'Containers & Orchestration',
      category: 'Runtime',
      description: 'Building lightweight distroless images and orchestrating auto-scaling, self-healing workloads.',
      chips: ['Docker', 'Multi-stage Builds', 'Docker Compose', 'Distroless Images', 'Kubernetes Pods', 'Deployments & Services', 'NGINX Ingress', 'HPA'],
    },
    {
      id: 'cicd',
      title: 'CI/CD & Security Scanning',
      category: 'Delivery',
      description: 'Zero-touch automated pipelines with vulnerability gating, artifact signing, and rolling updates.',
      chips: ['GitHub Actions', 'Self-hosted Runners', 'Jenkins Pipelines', 'Trivy Scanning', 'Git / Hooks'],
    },
    {
      id: 'iac',
      title: 'Infrastructure as Code (IaC)',
      category: 'Provisioning',
      description: 'Modular Terraform architectures with remote state locking and Ansible configuration management.',
      chips: ['Terraform (HCL)', 'Ansible Roles', 'AWS S3 & DynamoDB', 'Nginx Reverse Proxy', 'Certbot SSL/TLS'],
    },
    {
      id: 'observability',
      title: 'Monitoring & Observability',
      category: 'Reliability',
      description: 'Real-time cluster telemetry, PromQL alerting rules, and operational health dashboards.',
      chips: ['Prometheus', 'PromQL', 'Node Exporter', 'Alertmanager', 'Grafana Dashboards'],
    },
    {
      id: 'fullstack',
      title: 'Full-Stack & APIs',
      category: 'Application',
      description: 'Building production web apps and containerized REST microservices that run on the infrastructure.',
      chips: ['Python', 'JavaScript (ES6+)', 'React.js', 'Node.js', 'Express.js', 'MongoDB', 'Django', 'RESTful APIs', 'MySQL', 'Postman'],
    },
  ],
}

export const projects = {
  tag: 'DEVOPS & ENGINEERING PROJECTS',
  title: 'Problems solved, tools used & measurable outcomes',
  subtitle: 'Each project breaks down the engineering bottleneck, the architecture built to solve it, and the production outcome.',
  items: [
    {
      id: 'gitops-cicd',
      diagramType: 'gitops',
      tag: 'DevOps · GitOps · Kubernetes · AWS',
      title: 'End-to-End GitOps CI/CD Pipeline for Microservices',
      problem:
        'Manual server deployments caused environment drift, slow release cycles, and unverified container images reaching production.',
      solution:
        'Engineered a zero-touch GitHub Actions pipeline that runs Trivy vulnerability scans on commit, builds <75MB multi-stage Docker images, pushes to AWS ECR, and triggers Kubernetes Rolling Updates behind NGINX Ingress.',
      outcomes: [
        '<75MB multi-stage Docker images',
        '0 critical CVEs via Trivy gate',
        '99.9% uptime with K8s HPA auto-scaling',
        'Zero-downtime rolling updates',
      ],
      tech: ['Docker', 'Kubernetes', 'GitHub Actions', 'AWS ECR', 'Trivy', 'NGINX Ingress'],
      links: [{ label: 'GitHub Repo', href: 'https://github.com/Sujal06-B' }],
    },
    {
      id: 'aws-vpc-iac',
      diagramType: 'vpc',
      tag: 'IaC · Cloud Architecture · Terraform · Ansible',
      title: 'Automated AWS 3-Tier VPC Stack (IaC)',
      problem:
        'Click-ops AWS networking setup across availability zones was error-prone, undocumented, and impossible to reproduce reliably across environments.',
      solution:
        'Authored modular Terraform (HCL) templates provisioning a 3-tier VPC across 2 Availability Zones with Public/Private Subnets, NAT & Internet Gateways, S3 + DynamoDB state locking, and Ansible EC2 hardening playbooks.',
      outcomes: [
        '2 Availability Zones high-availability',
        'S3 + DynamoDB remote state locking',
        'Automated Docker & firewall hardening',
        'Reproducible infrastructure in minutes',
      ],
      tech: ['Terraform', 'AWS VPC / EC2', 'AWS S3 & DynamoDB', 'Ansible', 'Linux'],
      links: [{ label: 'GitHub Repo', href: 'https://github.com/Sujal06-B' }],
    },
    {
      id: 'rice-guard-ai',
      diagramType: 'mlserving',
      tag: 'Published Research · AI Microservice · Docker',
      title: 'Rice Guard AI - Containerized Cloud Model Serving',
      problem:
        'Farmers and field researchers lacked fast, accurate crop disease diagnosis, and heavy deep-learning ensembles struggled on low-memory servers.',
      solution:
        'Fused MobileNetV2, DenseNet121, and ResNet50V2 into a 90%-accuracy ensemble and packaged it into an optimized Docker container serving a high-throughput Django REST API on AWS.',
      outcomes: [
        '90% accuracy across 3,798 field images',
        '<200ms inference latency on 4GB RAM',
        'Published in JSRI Vol. 12(3), March 2026',
        '15 FPS offline Android edge prototype',
      ],
      tech: ['Python', 'Django', 'Docker', 'TensorFlow', 'PyTorch', 'AWS'],
      links: [{ label: 'GitHub Repo', href: 'https://github.com/Sujal06-B' }],
    },
    {
      id: 'k8s-observability',
      diagramType: 'observability',
      tag: 'Demo Project · Monitoring · SRE · Observability',
      title: 'Kubernetes Cluster Observability & Alerting Stack',
      isDemo: true,
      problem:
        'Containerized microservices failed silently under memory pressure without centralized metrics, pod-level visibility, or automated incident alerts.',
      solution:
        'Deployed Prometheus with Node Exporter and kube-state-metrics, configured custom PromQL alert rules in Alertmanager, and built Grafana operational dashboards tracking CPU, memory, and HTTP p95 latency.',
      outcomes: [
        'Real-time pod & node telemetry',
        'Automated Slack/Email alert routing',
        'Sub-minute anomaly detection',
        'Unified Grafana SLO dashboards',
      ],
      tech: ['Prometheus', 'Grafana', 'Kubernetes', 'Docker', 'Alertmanager', 'Linux'],
      links: [{ label: 'GitHub Repo', href: 'https://github.com/Sujal06-B' }],
    },
    {
      id: 'hospitality-web',
      diagramType: 'webapp',
      tag: 'Full-Stack · Frontend Craft · Lighthouse 95+',
      title: 'Custom Responsive Hospitality Web Application',
      problem:
        'Local hospitality businesses relied on slow, non-responsive templates with poor mobile performance and high bounce rates.',
      solution:
        'Designed and built a React.js + Tailwind CSS single-page application featuring dynamic room galleries, interactive booking inquiries, persistent dark mode, and automated GitHub Pages HTTPS deployment.',
      outcomes: [
        '95+ Google Lighthouse mobile score',
        '<1s initial page render',
        'WCAG-compliant accessible UI',
        'Automated HTTPS deployment',
      ],
      tech: ['React.js', 'Tailwind CSS', 'JavaScript', 'GitHub Pages'],
      links: [
        { label: 'Live Demo', href: 'https://sujal06-b.github.io' },
        { label: 'GitHub Repo', href: 'https://github.com/Sujal06-B' },
      ],
    },
  ],
}

export const openSource = {
  tag: 'OPEN SOURCE CONTRIBUTIONS',
  title: 'Community PRs, templates & DevOps tooling',
  subtitle: 'Sample contribution entries ready to be updated as new upstream PRs are merged.',
  items: [
    {
      id: 'oss-1',
      repo: 'kubernetes/website',
      type: 'Documentation & Manifests',
      status: 'Demo · Merged',
      title: 'Clarified HPA v2 target metrics & readiness probe examples',
      summary: 'Updated horizontal pod autoscaler YAML examples with explicit resource request baselines for predictable scaling.',
      tech: ['Kubernetes', 'Docker'],
      href: 'https://github.com/Sujal06-B',
    },
    {
      id: 'oss-2',
      repo: 'terraform-aws-modules/terraform-aws-vpc',
      type: 'IaC Module',
      status: 'Demo · PR',
      title: 'Added S3 + DynamoDB remote backend bootstrap example',
      summary: 'Contributed a minimal, copy-pasteable remote state locking configuration snippet for multi-AZ 3-tier VPC deployments.',
      tech: ['Terraform', 'AWS'],
      href: 'https://github.com/Sujal06-B',
    },
    {
      id: 'oss-3',
      repo: 'aquasecurity/trivy-action',
      type: 'CI/CD Workflow',
      status: 'Demo · Merged',
      title: 'Multi-stage Node/MERN container scan workflow template',
      summary: 'Shared a reusable GitHub Actions workflow failing builds on CRITICAL CVEs before pushing images to AWS ECR.',
      tech: ['GitHub Actions', 'Trivy', 'Docker'],
      href: 'https://github.com/Sujal06-B',
    },
    {
      id: 'oss-4',
      repo: 'Sujal06-B/devops-starter-kit',
      type: 'Maintainer',
      status: 'Demo · Active',
      title: 'Production Docker Compose + Nginx + Certbot boilerplate',
      summary: 'Open-source Linux VPS deployment starter with automated SSL renewal, log rotation cron, and Prometheus exporters.',
      tech: ['Nginx', 'Linux', 'Bash', 'Prometheus'],
      href: 'https://github.com/Sujal06-B',
    },
  ],
}

export const certifications = {
  tag: 'CERTIFICATIONS & CREDENTIALS',
  title: 'Verified training, research & championships',
  subtitle: 'DevOps engineering bootcamp, peer-reviewed AI publication, state-level championships, and government skill diplomas.',
  featured: [
    {
      id: 'devops-z2h',
      badge: 'DevOps Bootcamp · 2026',
      title: 'DevOps Zero to Hero (Josh Batch)',
      issuer: 'Train With Shubham',
      detail: 'Hands-on training across Linux, Shell Scripting, Git, Docker, Kubernetes, Jenkins, Terraform, Ansible, AWS, Prometheus & Grafana.',
      tech: ['Docker', 'Kubernetes', 'Terraform', 'AWS'],
    },
    {
      id: 'jsri-paper',
      badge: 'Peer-Reviewed · March 2026',
      title: 'Published Scientific Researcher - JSRI Vol. 12(3)',
      issuer: 'Journal of Science Research International',
      detail: 'Co-authored and published Rice Guard AI research documenting containerized deep learning microservice deployment (<200ms latency).',
      tech: ['Python', 'Django', 'Docker', 'AWS'],
    },
    {
      id: 'technoparv-gold',
      badge: '1st Place (Gold) · 2025',
      title: 'State-Level Web Design Championship',
      issuer: 'Technoparv-2025 · Dr. Ghali College',
      detail: 'Outperformed 60+ collegiate teams across Maharashtra in responsive UI architecture and live web engineering.',
      tech: ['React.js', 'Tailwind CSS', 'JavaScript'],
    },
    {
      id: 'sarathi-diploma',
      badge: 'Gov. Diploma · 2023',
      title: 'Sarathi CSMS-DEEP Skill Development Diploma',
      issuer: 'MKCL · SARTHI Maharashtra',
      detail: 'Completed 4-module certification covering English & Business Communication (94%), IT Fundamentals (86%), and Advanced Web Designing (78%).',
      tech: ['HTML5', 'CSS3', 'JavaScript'],
    },
  ],
  items: [
    {
      id: 'deep-diploma',
      title: 'CSMS-DEEP Diploma',
      org: 'MKCL · SARTHI',
      detail: 'Full digital employability program (4 modules)',
      score: 'Completed',
      image: 'certificates/IMG20260812121325.jpg',
    },
    {
      id: 'mod1',
      title: 'English, Communication & Soft Skills',
      org: 'MKCL · SARTHI · Module I',
      detail: 'CSMS-DEEP',
      score: '94%',
      image: 'certificates/IMG20260812121330.jpg',
    },
    {
      id: 'mod2',
      title: 'Basic Information Technology Skills',
      org: 'MKCL · SARTHI · Module II',
      detail: 'CSMS-DEEP',
      score: '86%',
      image: 'certificates/IMG20260812121336.jpg',
    },
    {
      id: 'mod3',
      title: 'Certificate in Web Designing',
      org: 'MKCL · SARTHI · Module III',
      detail: 'CSMS-DEEP',
      score: '73%',
      image: 'certificates/IMG20260812121340.jpg',
    },
    {
      id: 'mod4',
      title: 'Advanced Web Designing',
      org: 'MKCL · SARTHI · Module IV',
      detail: 'CSMS-DEEP',
      score: '78%',
      image: 'certificates/IMG20260812121347.jpg',
    },
    {
      id: 'sacs',
      title: 'SACS 2K26 - Code War & Reels',
      org: 'Shivraj College, Gadhinglaj',
      detail: 'National Level IT Competition · 13 Jan 2026',
      score: 'Participated',
      image: 'certificates/IMG20260812121505.jpg',
    },
    {
      id: 'technoparv',
      title: 'TECHNOPARV 2K25 - 1st Place',
      org: 'Dr. Ghali College, Gadhinglaj',
      detail: 'State Level Webpage Designing Championship (60+ teams)',
      score: '1st Place',
      image: 'certificates/IMG20260812121516.jpg',
    },
    {
      id: 'comp-a',
      title: 'Tech-Fusion 2025 - 1st Place',
      org: 'State Level Competition',
      detail: 'Web Design & Technical PPT Presentation',
      score: '1st Place',
      image: 'certificates/IMG20260812121521.jpg',
    },
    {
      id: 'comp-b',
      title: 'Elite Coders State Competition',
      org: 'Sant Gajanan Maharaj College',
      detail: 'C & C++ Programming',
      score: '2nd Place',
      image: 'certificates/IMG20260812121531.jpg',
    },
    {
      id: 'rice-conf',
      title: 'AI Conference - Rice Guard AI',
      org: 'Ajara Mahavidyalaya',
      detail: 'National Conference on AI in Life Sciences · Feb 2026',
      score: 'Presented',
      image: 'certificates/IMG20260812121538.jpg',
    },
    {
      id: 'comp-c',
      title: 'Technical Competition Credential',
      org: 'State / College Event',
      detail: 'Additional recognition document',
      score: 'Award',
      image: 'certificates/IMG20260812121554.jpg',
    },
  ],
}

export const experience = {
  tag: 'EXPERIENCE & JOURNEY',
  title: 'Engineering & DevOps journey',
  role: 'Software Developer & DevOps Intern',
  company: 'ORELSE Private Limited',
  meta: '2024 - Present · Kolhapur / Hybrid',
  bullets: [
    'Engineered automated GitHub Actions CI/CD workflows for core web platforms (orelse.ai, ova.ngo), automating testing, Docker image packaging, and cloud deployment - reducing release cycle duration by 45%.',
    'Containerized multi-service MERN applications using multi-stage Dockerfiles and Docker Compose, achieving 100% environment parity between local development and production servers.',
    'Managed Linux virtual machines (AWS EC2); configured Nginx reverse proxy routing, SSL/TLS automation with Certbot, and automated Bash cron jobs for log rotation and database backups.',
    'Contributed production features to orelse.ai, ova.ngo, and cornerreach.com while enforcing trunk-based Git workflows, branch protection rules, and code reviews for zero-downtime releases.',
  ],
  sites: ['orelse.ai', 'ova.ngo', 'cornerreach.com'],
  journey: [
    {
      id: 'learn',
      label: 'Foundations',
      accent: 'teal',
      icon: 'graduation',
      year: '2023',
      title: 'B.Sc. Computer Science Foundations',
      points: [
        'Started B.Sc. in Computer Science at Ajara Mahavidyalaya, Shivaji University',
        'Mastered Linux Internals, OS, Computer Networks, DBMS, and DSA',
        'Earned SARTHI Government Diploma in Web Designing & IT',
        'Built strong programming base in Python, JavaScript, Java, C, and C#',
      ],
    },
    {
      id: 'ship',
      label: 'Industry',
      accent: 'teal',
      icon: 'briefcase',
      year: '2024 - Present',
      title: 'Software & DevOps Intern @ ORELSE',
      points: [
        'Automated GitHub Actions CI/CD for orelse.ai & ova.ngo (-45% release cycle)',
        'Containerized MERN apps with multi-stage Dockerfiles & Compose (100% parity)',
        'Managed AWS EC2 Linux VMs, Nginx reverse proxies, Certbot SSL, & Bash cron',
        'Enforced trunk-based Git workflows and zero-downtime deployments',
      ],
    },
    {
      id: 'compete',
      label: 'Recognition',
      accent: 'champagne',
      icon: 'trophy',
      year: '2025',
      title: 'State-Level Design & Coding Honors',
      points: [
        '1st Place (Gold) - State-Level Web Design Championship, Technoparv-2025 (60+ teams)',
        '1st Place - State-Level Web Design & Technical PPT, Tech-Fusion 2025',
        '2nd Place - Elite Coders State Competition (C & C++), SGM College',
        'Shipped Custom Hospitality Web App (95+ Lighthouse mobile score)',
      ],
    },
    {
      id: 'research',
      label: 'Research',
      accent: 'champagne',
      icon: 'brain',
      year: '2025 - 2026',
      title: 'Rice Guard AI Published in JSRI',
      points: [
        'Built hybrid deep learning ensemble (90% accuracy across 3,798 images)',
        'Packaged into Docker container serving Django REST API (<200ms latency)',
        'Published peer-reviewed paper in JSRI Vol. 12(3), March 2026',
        'Presented at National Conference on AI in Life Sciences, Feb 2026',
      ],
    },
    {
      id: 'devops',
      label: 'Cloud & SRE',
      accent: 'teal',
      icon: 'rocket',
      year: '2026',
      title: 'DevOps, Kubernetes & AWS IaC',
      points: [
        'Completed DevOps Zero to Hero Bootcamp (Train With Shubham / Josh Batch)',
        'Built End-to-End GitOps CI/CD Pipeline on Kubernetes + AWS ECR + Trivy',
        'Provisioned 3-Tier AWS VPC Stack with Terraform & Ansible',
        'Open to DevOps, Cloud, SRE, and Full-Stack engineering roles',
      ],
    },
  ],
}

export const achievements = {
  tag: 'RECOGNITION',
  title: 'Honors, research & certifications',
  items: [
    {
      title: '1st Place Winner (Gold) - State-Level Web Design Championship',
      sub: 'Technoparv-2025 · Outperformed 60+ collegiate teams',
    },
    {
      title: '1st Place Winner - State-Level Web Design & Technical PPT',
      sub: 'Tech-Fusion 2025 · State-level engineering showcase',
    },
    {
      title: '2nd Place (Runner-Up) - Elite Coders State Competition (C & C++)',
      sub: 'Sant Gajanan Maharaj College, Mahagaon',
    },
    {
      title: 'Published Scientific Researcher - JSRI Vol. 12(3), March 2026',
      sub: 'Rice Guard AI · Containerized Deep Learning Cloud Microservice',
    },
  ],
  cert: {
    title: 'DevOps & Skill Certifications',
    body: 'DevOps Zero to Hero (Josh Batch - Linux, Docker, Kubernetes, Jenkins, Terraform, Ansible, AWS, Prometheus & Grafana) plus Government Diploma in Skill Development (Sarathi).',
    tags: ['Docker & K8s', 'Terraform & Ansible', 'AWS & CI/CD', 'Prometheus & Grafana', 'Sarathi Diploma'],
  },
}

export const education = {
  tag: 'EDUCATION',
  title: 'Academic record',
  rows: [
    {
      qual: 'B.Sc. in Computer Science',
      board: 'Ajara Mahavidyalaya, Shivaji University',
      year: '2023 - May 2026',
      score: 'OS · Networks · Linux · DBMS · DSA',
    },
    {
      qual: 'H.S.C. (Science - PCM)',
      board: 'Ajara Mahavidyalaya, Maharashtra State Board',
      year: '2023',
      score: '62.33%',
    },
    {
      qual: 'S.S.C.',
      board: 'Ajara Highschool, Maharashtra State Board',
      year: '2021',
      score: '80.20%',
    },
  ],
}

export const contact = {
  tag: 'CONTACT',
  title: "Let's engineer something reliable",
  body: 'DevOps & Cloud Engineer with full-stack MERN and Python experience - open to DevOps, Cloud, SRE, and Full-Stack roles across Bengaluru, Pune, Mumbai, Hyderabad, or Remote.',
}
