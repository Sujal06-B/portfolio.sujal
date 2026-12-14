import {
  ArrowRight,
  ArrowUpRight,
  Award,
  Briefcase,
  CheckCircle2,
  Download,
  GraduationCap,
  MapPin,
} from "lucide-react";
import { ExperienceJourneyRoad } from "@/src/components/ExperienceJourneyRoad";
import { GlassButton } from "@/src/components/Glassmorphism";
import { APPS_LIST, type AppItem, type Lang } from "@/src/data/site-data";

interface AboutPageProps {
  lang: Lang;
  onContact: () => void;
  onSelectApp: (app: AppItem) => void;
}

const ORELSE_SITES = [
  { label: "orelse.ai", href: "https://orelse.ai/" },
  { label: "ova.ngo", href: "https://ova.ngo/" },
  { label: "cornerreach.com", href: "https://cornerreach.com/" },
];

const ORELSE_BULLETS = [
  "Engineered automated GitHub Actions CI/CD workflows for core web platforms (orelse.ai, ova.ngo), automating testing, Docker image packaging, and cloud deployment - reducing release cycle duration by 45%.",
  "Containerized multi-service MERN applications using multi-stage Dockerfiles and Docker Compose, achieving 100% environment parity between local development and production servers.",
  "Managed Linux virtual machines (AWS EC2); configured Nginx reverse proxy routing, SSL/TLS automation with Certbot, and automated Bash cron jobs for log rotation and database backups.",
  "Contributed production features to orelse.ai, ova.ngo, and cornerreach.com while enforcing trunk-based Git workflows, branch protection rules, and code reviews for zero-downtime releases.",
];

const EDUCATION_LIST = [
  {
    qual: "B.Sc. in Computer Science",
    year: "2023 – May 2026",
    board: "Ajara Mahavidyalaya, Shivaji University",
    detail: "OS · Networks · Linux · DBMS · DSA",
  },
  {
    qual: "H.S.C. (Science - PCM)",
    year: "2023",
    board: "Ajara Mahavidyalaya, Maharashtra State Board",
    detail: "62.33%",
  },
  {
    qual: "S.S.C.",
    year: "2021",
    board: "Ajara Highschool, Maharashtra State Board",
    detail: "80.20%",
  },
];

const HONORS_LIST = [
  {
    title: "1st Place Winner (Gold) - State-Level Web Design Championship",
    sub: "Technoparv-2025 · Outperformed 60+ collegiate teams",
  },
  {
    title: "1st Place Winner - State-Level Web Design & Technical PPT",
    sub: "Tech-Fusion 2025 · State-level engineering showcase",
  },
  {
    title: "2nd Place (Runner-Up) - Elite Coders State Competition (C & C++)",
    sub: "Sant Gajanan Maharaj College, Mahagaon",
  },
  {
    title: "Published Scientific Researcher - JSRI Vol. 12(3), March 2026",
    sub: "Rice Guard AI · Containerized Deep Learning Cloud Microservice",
  },
];

const CERT_PILLS = [
  "Docker & K8s",
  "Terraform & Ansible",
  "AWS & CI/CD",
  "Prometheus & Grafana",
  "Sarathi Diploma",
];

export function AboutPage({ lang, onContact, onSelectApp }: AboutPageProps) {
  return (
    <div className="w-full bg-white text-[#111111] dark:bg-[#0E1015] dark:text-white">
      <section className="mx-auto w-full max-w-[1140px] px-5 pt-32 pb-20 sm:px-10">
        <div className="grid grid-cols-1 items-start gap-12 md:grid-cols-[260px_1fr]">
          {/* Polaroid */}
          <figure className="mx-auto w-[235px] -rotate-2 rounded-[4px] bg-white p-3.5 pb-5 shadow-[0_24px_48px_-18px_rgba(12,20,38,0.28)] ring-1 ring-black/6 sm:w-[255px] dark:bg-[#F8FAFC]">
            <div className="aspect-[3/3.8] w-full overflow-hidden bg-slate-200">
              <img
                src={`${import.meta.env.BASE_URL}images/site/sujal-avatar.jpg`}
                alt="Sujal N. Bolke"
                className="size-full object-cover object-top"
              />
            </div>
            <figcaption
              className="mt-3 text-center text-[24px] font-bold text-[#111111]"
              style={{ fontFamily: "var(--font-script)" }}
            >
              Sujal
            </figcaption>
          </figure>

          <div>
            <p className="inline-flex items-center gap-1.5 text-[13px] font-semibold tracking-[0.06em] text-[#2573E2] uppercase dark:text-[#60A5FA]">
              <MapPin className="size-3.5" />
              <span>Experience &amp; Credentials · Kolhapur, MH · Open to Remote &amp; Relocation</span>
            </p>
            <h1 className="mt-2 text-[clamp(2.2rem,5vw,3.5rem)] leading-[1.06] font-semibold tracking-[-0.035em]">
              {lang === "ja"
                ? "実務経験・研究・受賞歴"
                : "Production work, research, and honors"}
            </h1>
            <p className="mt-3 text-[17.5px] leading-relaxed text-[#525252] dark:text-slate-400">
              {lang === "ja"
                ? "ORELSE Private Limitedでの実践的なスタートアップ開発、査読付きML研究、州レベルの競技会での受賞歴。"
                : "Hands-on startup engineering at ORELSE Private Limited, peer-reviewed ML research, and state-level competition wins."}
            </p>

            {/* Featured Role Card */}
            <div className="mt-8 rounded-[22px] border border-black/8 bg-[#F8FAFC] p-6 dark:border-white/10 dark:bg-[#141821]">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2.5">
                    <Briefcase className="size-5 text-[#2573E2] dark:text-[#60A5FA]" />
                    <h2 className="text-[20px] font-semibold">
                      Software Developer &amp; DevOps Intern
                    </h2>
                  </div>
                  <p className="mt-1 text-[13.5px] font-medium text-[#525252] dark:text-slate-400">
                    ORELSE Private Limited · 2024 – Present · Kolhapur / Hybrid
                  </p>
                </div>

                <div className="flex flex-wrap gap-2">
                  {ORELSE_SITES.map((site) => (
                    <a
                      key={site.label}
                      href={site.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-full border border-black/10 bg-white px-3 py-1 text-[12px] font-semibold transition-colors hover:border-[#2573E2] hover:text-[#2573E2] dark:border-white/15 dark:bg-[#0E1015] dark:hover:border-[#60A5FA] dark:hover:text-[#60A5FA]"
                    >
                      <span>{site.label}</span>
                      <ArrowUpRight className="size-3" />
                    </a>
                  ))}
                </div>
              </div>

              <ul className="mt-5 space-y-3">
                {ORELSE_BULLETS.map((bullet) => (
                  <li
                    key={bullet.slice(0, 24)}
                    className="flex items-start gap-2.5 text-[14.5px] leading-relaxed text-[#374151] dark:text-slate-300"
                  >
                    <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-[#22C55E]" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Full-Width Education & Honors Split */}
        <div className="mt-12 grid grid-cols-1 gap-5 lg:grid-cols-2">
          {/* Education */}
          <div className="rounded-[22px] border border-black/8 bg-[#F8FAFC] p-6 dark:border-white/10 dark:bg-[#141821]">
            <div className="flex items-center gap-2 text-[14px] font-semibold text-[#2573E2] dark:text-[#60A5FA]">
              <GraduationCap className="size-4.5" />
              <span>Education</span>
            </div>
            <div className="mt-4 space-y-3.5">
              {EDUCATION_LIST.map((edu) => (
                <div
                  key={edu.qual}
                  className="rounded-2xl border border-black/8 bg-white p-4 dark:border-white/10 dark:bg-[#0E1015]"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-[15px] font-semibold text-[#111111] dark:text-white">
                      {edu.qual}
                    </span>
                    <span className="text-[12px] font-bold text-[#2573E2] dark:text-[#60A5FA]">
                      {edu.year}
                    </span>
                  </div>
                  <p className="mt-1 text-[13px] text-[#525252] dark:text-slate-400">
                    {edu.board}
                  </p>
                  <p className="mt-1.5 text-[12.5px] font-semibold text-[#374151] dark:text-slate-300">
                    {edu.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Honors & Certifications */}
          <div className="rounded-[22px] border border-black/8 bg-[#F8FAFC] p-6 dark:border-white/10 dark:bg-[#141821]">
            <div className="flex items-center gap-2 text-[14px] font-semibold text-[#2573E2] dark:text-[#60A5FA]">
              <Award className="size-4.5" />
              <span>Honors &amp; Certifications</span>
            </div>

            <ul className="mt-4 space-y-3">
              {HONORS_LIST.map((honor) => (
                <li
                  key={honor.title}
                  className="rounded-2xl border border-black/8 bg-white p-3.5 dark:border-white/10 dark:bg-[#0E1015]"
                >
                  <div className="text-[14px] font-semibold text-[#111111] dark:text-white">
                    {honor.title}
                  </div>
                  <div className="mt-0.5 text-[12.5px] text-[#525252] dark:text-slate-400">
                    {honor.sub}
                  </div>
                </li>
              ))}
            </ul>

            <p className="mt-4 text-[13.5px] leading-relaxed text-[#4B5563] dark:text-slate-300">
              DevOps Zero to Hero (Josh Batch - Linux, Docker, Kubernetes, Jenkins, Terraform,
              Ansible, AWS, Prometheus &amp; Grafana) plus Government Diploma in Skill Development
              (Sarathi).
            </p>

            <div className="mt-4 flex flex-wrap gap-2">
              {CERT_PILLS.map((pill) => (
                <span
                  key={pill}
                  className="rounded-full border border-[#2573E2]/20 bg-white px-3 py-1 text-[12px] font-semibold text-[#111111] dark:border-[#60A5FA]/25 dark:bg-[#0E1015] dark:text-slate-200"
                >
                  {pill}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Full-Width Winding Journey Timeline */}
        <div className="mt-16">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <div>
              <p className="text-[12px] font-bold tracking-[0.08em] text-[#2573E2] uppercase dark:text-[#60A5FA]">
                Engineering Timeline · 2023 – 2026
              </p>
              <h2 className="mt-1 text-[24px] font-semibold tracking-tight sm:text-[28px]">
                From CS foundations to production DevOps
              </h2>
            </div>
            <span className="text-[12.5px] font-medium text-[#64748B] dark:text-slate-400">
              Scroll to trace the journey
            </span>
          </div>

          <ExperienceJourneyRoad />
        </div>

        {/* Core Engineering Stack */}
        <div className="mt-16">
          <h2 className="text-[20px] font-semibold">Core Engineering Stack</h2>
          <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {APPS_LIST.map((app) => (
              <button
                key={app.id}
                type="button"
                onClick={() => onSelectApp(app)}
                className="flex cursor-pointer items-center gap-3 rounded-2xl border border-black/8 bg-white p-3 text-left transition-colors hover:border-[#2573E2]/45 dark:border-white/10 dark:bg-[#141821]"
              >
                <img
                  src={app.icon}
                  alt={app.name}
                  className="size-10 rounded-xl object-cover"
                />
                <span className="text-[13.5px] font-semibold">{app.name}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Actions */}
        <div className="mt-10 flex flex-wrap items-center gap-3">
          <GlassButton
            variant="dark"
            borderRadius="9999px"
            onClick={onContact}
            className="gap-2 px-6 py-3.5 text-[15px] font-medium text-white"
          >
            <span>Get in touch</span>
            <ArrowRight className="size-4" />
          </GlassButton>

          <GlassButton
            variant="light"
            borderRadius="9999px"
            href={`${import.meta.env.BASE_URL}Sujal_Resume.pdf`}
            download="Sujal_Bolke_Resume.pdf"
            className="gap-2 px-6 py-3.5 text-[15px] font-medium text-[#111111] hover:text-[#2573E2] dark:text-white dark:hover:text-[#60A5FA]"
          >
            <Download className="size-4" />
            <span>Download Resume</span>
          </GlassButton>
        </div>
      </section>
    </div>
  );
}
