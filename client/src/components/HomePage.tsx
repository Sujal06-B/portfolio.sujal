import { useState } from "react";
import { ArrowRight, ArrowUpRight, Layers, LayoutGrid, Plus } from "lucide-react";
import { AboutMetricsLedger, ScrollScrubBio } from "@/components/AboutMetricsAndScrub";
import { ProjectDeck } from "@/components/ui/scroll-stacking-cards";
import { DECK_PROJECTS } from "@/data/deck-projects";
import {
  BASE_URL,
  FAQS,
  ORBIT_TOOLS,
  PORTFOLIO_PROJECTS,
  PROFILE,
  SERVICES,
  UI_COPY,
  type Lang,
  type OrbitTool,
  type PortfolioProject,
  type RoutePath,
  type ServiceItem,
} from "@/data/site-data";
import { HeroSection } from "@/components/HeroSection";
import { DevOpsIcon } from "@/components/DevOpsIcon";
import { ServiceIllustration } from "@/components/ServiceIllustrations";

interface HomePageProps {
  lang: Lang;
  dark: boolean;
  onNavigate: (route: RoutePath, opts?: { hash?: string; prefill?: string }) => void;
  onSelectProject: (project: PortfolioProject) => void;
  onSelectTool: (tool: OrbitTool) => void;
  onSelectService: (service: ServiceItem) => void;
}

const HIGHLIGHTS = [
  {
    id: "orelse",
    quote:
      "Engineered automated GitHub Actions CI/CD workflows for orelse.ai & ova.ngo, cutting release cycles by 45% with 100% Docker dev-to-prod parity.",
    quoteHi:
      "orelse.ai और ova.ngo के लिए GitHub Actions CI/CD पाइपलाइन बनाई, जिससे रिलीज़ साइकिल 45% तेज़ हुई।",
    prefix: "Production Impact @ ",
    label: "ORELSE Pvt. Ltd.",
    sub: "Kolhapur · 2024 – Present",
    route: "/experience" as RoutePath,
  },
  {
    id: "jsri",
    quote:
      "Co-authored and published Rice Guard AI in JSRI Vol. 12(3) (March 2026) — 90% ensemble accuracy served via a <200ms containerized Django REST API.",
    quoteHi:
      "JSRI Vol. 12(3) में Rice Guard AI शोध प्रकाशित — <200ms लेटेंसी वाला कंटेनराइज़्ड Django REST API।",
    prefix: "Published Research · ",
    label: "JSRI Vol. 12(3)",
    sub: "March 2026 · 3,798 Images",
    route: "/certifications" as RoutePath,
  },
  {
    id: "technoparv",
    quote:
      "1st Place (Gold) at Technoparv-2025 State Web Design Championship outperforming 60+ collegiate teams, plus 1st Place at Tech-Fusion 2025.",
    quoteHi:
      "Technoparv-2025 राज्य स्तरीय वेब डिज़ाइन चैंपियनशिप में 60+ टीमों के बीच प्रथम स्थान (गोल्ड)।",
    prefix: "State Champion · ",
    label: "Technoparv-2025",
    sub: "Maharashtra · 60+ Teams",
    route: "/certifications" as RoutePath,
  },
];

const PROCESS_STEPS = [
  {
    num: 1,
    title: "Code & Containerize",
    titleHi: "कोड और कंटेनराइज़",
    desc: "Build MERN/Python services and package multi-stage <75MB Docker images.",
    descHi: "MERN/Python सेवाएं बनाएं और <75MB मल्टी-स्टेज Docker इमेज पैक करें।",
  },
  {
    num: 2,
    title: "Automated CI & Scan",
    titleHi: "स्वचालित CI और स्कैन",
    desc: "Run tests, SonarQube quality checks, and Trivy CVE gates on every commit.",
    descHi: "हर कमिट पर टेस्ट, क्वालिटी चेक और Trivy सुरक्षा स्कैन चलाएं।",
  },
  {
    num: 3,
    title: "Terraform & K8s Deploy",
    titleHi: "Terraform और K8s डिप्लॉय",
    desc: "Provision AWS VPC/EKS via Terraform & roll out zero-downtime K8s updates.",
    descHi: "Terraform से AWS VPC/EKS बनाएं और ज़ीरो-डाउनटाइम K8s अपडेट करें।",
  },
  {
    num: 4,
    title: "Observe & Scale",
    titleHi: "मॉनिटर और स्केल",
    desc: "Track p95 latency and pod health with Prometheus, Alertmanager & Grafana.",
    descHi: "Prometheus, Alertmanager और Grafana से क्लस्टर हेल्थ मॉनिटर करें।",
  },
];

const JOURNEY_PANELS = [
  {
    id: "orelse",
    title: "ORELSE Pvt. Ltd.",
    subtitle: "CI/CD · AWS EC2 · MERN",
    image: `${BASE_URL}images/site/hobby-graphic.webp`,
    route: "/experience" as RoutePath,
  },
  {
    id: "research",
    title: "JSRI AI Research",
    subtitle: "90% Acc · <200ms Docker API",
    image: `${BASE_URL}images/site/hobby-3d.webp`,
    route: "/certifications" as RoutePath,
  },
  {
    id: "awards",
    title: "State Championships",
    subtitle: "1st Place (60+ Teams)",
    image: `${BASE_URL}images/site/hobby-photo.jpg`,
    route: "/certifications" as RoutePath,
  },
  {
    id: "opensource",
    title: "Open Source & Labs",
    subtitle: "K8s · Terraform · Trivy",
    image: `${BASE_URL}images/site/hobby-youtube.webp`,
    route: "/open-source" as RoutePath,
  },
];

export function HomePage({
  lang,
  dark,
  onNavigate,
  onSelectProject,
  onSelectTool,
  onSelectService,
}: HomePageProps) {
  const [workView, setWorkView] = useState<"grid" | "deck">("grid");
  const [activePanelId, setActivePanelId] = useState<string>("orelse");
  const [openFaqIds, setOpenFaqIds] = useState<Record<string, boolean>>({});

  const copy = UI_COPY[lang].sections;
  const featuredProjects = PORTFOLIO_PROJECTS.filter((p) => p.featuredOnHome);
  const leftFaqs = FAQS.slice(0, 2);
  const rightFaqs = FAQS.slice(2, 4);

  const toggleFaq = (id: string) => {
    setOpenFaqIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="w-full bg-white text-[#111111] dark:bg-[#0E1015] dark:text-white">
      {/* 1. Sky Hero with Orbiting DevOps Stack */}
      <HeroSection
        lang={lang}
        onSeeWork={() => onNavigate("/projects")}
        onSelectTool={onSelectTool}
      />

      {/* 2. Selected Projects (2x2 Grid + 3D Scroll Deck mode) */}
      <section
        id="work"
        className="mx-auto w-full max-w-[1380px] px-5 pt-14 pb-12 sm:px-10 lg:px-14"
      >
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <h2 className="text-[20px] font-semibold tracking-[-0.02em] sm:text-[22px]">
            {copy.featuredProjects}
          </h2>

          <div
            role="tablist"
            aria-label="Project display mode"
            className="inline-flex items-center rounded-xl border border-black/10 bg-[#F4F6FA] p-1 dark:border-white/10 dark:bg-[#171C26]"
          >
            <button
              type="button"
              role="tab"
              aria-selected={workView === "grid"}
              onClick={() => setWorkView("grid")}
              className={`inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-3 py-1.5 text-[13px] font-medium transition-colors ${
                workView === "grid"
                  ? "bg-white text-[#111111] shadow-xs dark:bg-[#2573E2] dark:text-white"
                  : "text-[#525252] hover:text-[#111111] dark:text-slate-400 dark:hover:text-white"
              }`}
            >
              <LayoutGrid className="size-3.5" />
              <span>{copy.gridMode}</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={workView === "deck"}
              onClick={() => setWorkView("deck")}
              className={`inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-3 py-1.5 text-[13px] font-medium transition-colors ${
                workView === "deck"
                  ? "bg-white text-[#111111] shadow-xs dark:bg-[#2573E2] dark:text-white"
                  : "text-[#525252] hover:text-[#111111] dark:text-slate-400 dark:hover:text-white"
              }`}
            >
              <Layers className="size-3.5" />
              <span>{copy.deckMode}</span>
            </button>
          </div>
        </div>

        {workView === "grid" ? (
          <>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {featuredProjects.map((project) => (
                <button
                  key={project.id}
                  type="button"
                  onClick={() => onSelectProject(project)}
                  className="group relative aspect-[16/9] w-full cursor-pointer overflow-hidden rounded-[22px] bg-[#14171F] text-left shadow-[0_12px_32px_-16px_rgba(10,16,30,0.35)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2573E2]"
                >
                  <img
                    src={project.image}
                    alt={`${project.name} — ${project.subtitle}`}
                    loading="lazy"
                    className="size-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.035]"
                  />
                  <div
                    aria-hidden
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-[46%] bg-gradient-to-t from-black/82 via-black/44 to-transparent"
                  />
                  <span
                    aria-hidden
                    className="absolute top-4 right-4 grid size-9 place-items-center rounded-full bg-white/90 text-[#111111] opacity-0 shadow-md transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100"
                  >
                    <ArrowUpRight className="size-4" />
                  </span>
                  <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 px-5 pb-4 text-white sm:px-6 sm:pb-5">
                    <div>
                      <p className="text-[19px] font-semibold tracking-[-0.015em] sm:text-[21px]">
                        {project.name}
                      </p>
                      <p className="mt-0.5 text-[13.5px] text-white/85 sm:text-[14.5px]">
                        {lang === "hi" ? project.subtitleHi : project.subtitle}
                      </p>
                    </div>
                    <span className="shrink-0 text-right text-[13px] font-medium text-white/95 sm:text-[14px]">
                      {lang === "hi" ? project.scopeHi : project.scope}
                    </span>
                  </div>
                </button>
              ))}
            </div>

            <div className="mt-10 flex justify-center">
              <button
                type="button"
                onClick={() => onNavigate("/projects")}
                className="group inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#111111] px-6 py-3 text-[14.5px] font-medium text-white shadow-[0_12px_28px_-10px_rgba(0,0,0,0.4)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#2573E2] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2573E2] dark:bg-white dark:text-[#111111] dark:hover:bg-[#60A5FA]"
              >
                <span>{copy.seeAllProjects}</span>
                <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </button>
            </div>
          </>
        ) : (
          <div
            className="-mx-5 rounded-[28px] py-4 sm:-mx-6"
            style={{ background: dark ? "#141821" : "#E7E8EA" }}
          >
            <ProjectDeck
              projects={DECK_PROJECTS}
              ground={dark ? "#141821" : "#E7E8EA"}
              darkGround={dark}
            />
          </div>
        )}
      </section>

      {/* 3. Core DevOps Stack Shelf (Matching Apps Shelf) */}
      <section className="mx-auto w-full max-w-[1000px] px-6 py-12 text-center sm:py-16">
        <h3 className="text-[20px] font-semibold tracking-[-0.02em] sm:text-[22px]">
          {lang === "hi" ? "मुख्य DevOps और क्लाउड टूल्स" : "Core DevOps & Cloud Stack"}
        </h3>
        <div className="mt-7 flex flex-wrap items-start justify-center gap-6 sm:gap-9">
          {ORBIT_TOOLS.map((tool) => (
            <button
              key={tool.id}
              type="button"
              onClick={() => onSelectTool(tool)}
              className="group flex w-[88px] cursor-pointer flex-col items-center gap-2.5 focus-visible:outline-none"
            >
              <div
                className="grid size-[74px] place-items-center rounded-[18px] bg-white shadow-[0_10px_24px_-8px_rgba(12,20,38,0.22)] ring-1 ring-black/6 transition-transform duration-200 group-hover:-translate-y-1 group-hover:scale-105 sm:size-[80px] dark:bg-[#151C28] dark:ring-white/10"
              >
                <DevOpsIcon id={tool.id} className="size-8 sm:size-9" color={tool.color} />
              </div>
              <span className="text-[13px] font-medium text-[#374151] transition-colors group-hover:text-[#111111] dark:text-slate-300 dark:group-hover:text-white">
                {tool.name}
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* 4. Impact & Highlights (3-column Cards matching Testimonials) */}
      <section className="mx-auto w-full max-w-[1380px] px-5 py-12 sm:px-10 lg:px-14">
        <h2 className="mb-6 text-[20px] font-semibold tracking-[-0.02em] sm:text-[22px]">
          {lang === "hi" ? "प्रमुख उपलब्धियां और प्रभाव" : "Verified Impact & Recognition"}
        </h2>
        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {HIGHLIGHTS.map((h) => (
            <figure
              key={h.id}
              className="flex flex-col justify-between rounded-[22px] border border-black/8 bg-white p-7 shadow-[0_6px_22px_-16px_rgba(0,0,0,0.12)] sm:p-8 dark:border-white/10 dark:bg-[#141821]"
            >
              <div>
                <span
                  aria-hidden
                  className="block text-[34px] leading-none font-bold text-[#347BE5] dark:text-[#60A5FA]"
                >
                  “
                </span>
                <blockquote className="mt-3 text-[15.5px] leading-[1.68] text-[#222222] dark:text-slate-200">
                  {lang === "hi" ? h.quoteHi : h.quote}
                </blockquote>
              </div>

              <figcaption className="mt-8 pt-2 text-[14px]">
                <div className="font-semibold text-[#111111] dark:text-white">
                  {h.prefix}
                  <button
                    type="button"
                    onClick={() => onNavigate(h.route)}
                    className="cursor-pointer underline decoration-black/40 underline-offset-4 transition-colors hover:text-[#2573E2] hover:decoration-[#2573E2] dark:decoration-white/40 dark:hover:text-[#60A5FA]"
                  >
                    {h.label}
                  </button>
                </div>
                <div className="mt-0.5 text-[13.5px] text-[#64748B] dark:text-slate-400">
                  {h.sub}
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* 5. What I Do (3-Column Service Cards with Ice-Blue Illustrations) */}
      <section className="mx-auto w-full max-w-[1380px] px-5 py-12 sm:px-10 lg:px-14">
        <div className="mb-6">
          <h2 className="text-[20px] font-semibold tracking-[-0.02em] sm:text-[22px]">
            {copy.servicesTitle}
          </h2>
          <p className="mt-1.5 text-[15px] text-[#525252] dark:text-slate-400">
            {lang === "hi"
              ? "MERN और Python एप्लिकेशन से लेकर प्रोडक्शन क्लाउड डिप्लॉयमेंट तक।"
              : "From MERN & Python application code to automated, observable cloud infrastructure."}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {SERVICES.slice(0, 3).map((service) => (
            <button
              key={service.id}
              type="button"
              onClick={() => onSelectService(service)}
              className="group flex cursor-pointer flex-col rounded-[22px] border border-black/8 bg-white p-5 text-left transition-all duration-200 hover:-translate-y-0.5 hover:border-[#2573E2]/35 hover:shadow-[0_18px_36px_-22px_rgba(37,115,226,0.3)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2573E2] dark:border-white/10 dark:bg-[#141821] dark:hover:border-[#60A5FA]/40"
            >
              <ServiceIllustration id={service.id} />
              <h3 className="mt-5 text-[18px] font-semibold tracking-[-0.015em] text-[#111111] transition-colors group-hover:text-[#2573E2] dark:text-white dark:group-hover:text-[#60A5FA]">
                {lang === "hi" ? service.titleHi : service.title}
              </h3>
              <p className="mt-2 text-[14.5px] leading-[1.6] text-[#4B5563] dark:text-slate-300">
                {lang === "hi" ? service.descHi : service.desc}
              </p>
            </button>
          ))}
        </div>

        <div className="mt-6 flex justify-end">
          <button
            type="button"
            onClick={() => onNavigate("/skills")}
            className="group inline-flex cursor-pointer items-center gap-1.5 text-[14.5px] font-medium text-[#111111] underline decoration-black/40 underline-offset-4 transition-colors hover:text-[#2573E2] hover:decoration-[#2573E2] dark:text-white dark:decoration-white/40 dark:hover:text-[#60A5FA]"
          >
            <span>Explore full skills matrix</span>
            <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" />
          </button>
        </div>
      </section>

      {/* 6. How It Works (4-Step Curved Arc Process) */}
      <section className="mx-auto w-full max-w-[1380px] px-5 py-12 sm:px-10 lg:px-14">
        <h2 className="mb-6 text-[20px] font-semibold tracking-[-0.02em] sm:text-[22px]">
          {lang === "hi" ? "मेरी DevOps कार्यप्रणाली" : "How I ship to production"}
        </h2>

        <div className="relative rounded-[24px] border border-black/8 bg-white px-7 py-10 sm:px-10 sm:py-12 dark:border-white/10 dark:bg-[#141821]">
          <svg
            aria-hidden
            viewBox="0 0 1000 44"
            preserveAspectRatio="none"
            className="pointer-events-none absolute top-[54px] right-[12%] left-[6%] hidden h-[34px] w-[78%] md:block"
          >
            <path
              d="M 10 24 Q 165 4 330 24 T 660 24 T 985 24"
              fill="none"
              stroke="#BFDBFE"
              strokeWidth="2"
              className="dark:stroke-[#1E3A5F]"
            />
          </svg>

          <ol className="relative grid grid-cols-1 gap-8 md:grid-cols-4 md:gap-7">
            {PROCESS_STEPS.map((step) => (
              <li key={step.num} className="relative flex flex-col">
                <span className="grid size-10 place-items-center rounded-full bg-[#347BE5] text-[15px] font-bold text-white shadow-[0_8px_18px_-6px_rgba(52,123,229,0.65)]">
                  {step.num}
                </span>
                <h3 className="mt-5 text-[16.5px] font-semibold tracking-[-0.01em] text-[#111111] dark:text-white">
                  {lang === "hi" ? step.titleHi : step.title}
                </h3>
                <p className="mt-1.5 text-[14.5px] leading-[1.58] text-[#525252] dark:text-slate-400">
                  {lang === "hi" ? step.descHi : step.desc}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 7. About Me Polaroid Split */}
      <section className="mx-auto w-full max-w-[1140px] px-6 py-16 sm:px-12 lg:py-24">
        <div className="grid grid-cols-1 items-center gap-12 md:grid-cols-[270px_1fr] lg:gap-16">
          <figure className="mx-auto w-[235px] -rotate-3 rounded-[4px] bg-white p-3.5 pb-5 shadow-[0_24px_48px_-18px_rgba(12,20,38,0.28)] ring-1 ring-black/6 transition-transform duration-300 hover:rotate-0 sm:w-[255px] dark:bg-[#F8FAFC]">
            <div className="aspect-[3/3.8] w-full overflow-hidden bg-slate-200">
              <img
                src={PROFILE.aboutPhoto}
                alt={PROFILE.name}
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
            <p
              className="text-[28px] font-bold text-[#347BE5] dark:text-[#60A5FA]"
              style={{ fontFamily: "var(--font-script)" }}
            >
              About me
            </p>
            <ScrollScrubBio
              text="I'm a MERN Stack developer currently engineering platforms at ORELSE Private Limited, transitioning into DevOps & Cloud SRE to build resilient, automated infrastructure."
            />

            <AboutMetricsLedger />

            <div className="mt-8 flex flex-wrap items-center justify-end gap-4">
              <button
                type="button"
                onClick={() => onNavigate("/experience")}
                className="group inline-flex cursor-pointer items-center gap-3 rounded-full bg-[#111111] py-2 pr-2 pl-6 text-[15px] font-medium text-white shadow-[0_14px_28px_-10px_rgba(0,0,0,0.4)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#1E293B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2573E2] dark:bg-white dark:text-[#111111]"
              >
                <span>{copy.readExperience}</span>
                <span className="grid size-9 place-items-center rounded-full bg-[#347BE5] text-white transition-transform duration-200 group-hover:translate-x-0.5">
                  <ArrowRight className="size-4" />
                </span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 8. Interactive 4-Panel Expanding Horizontal Accordion */}
      <section className="mx-auto w-full max-w-[1380px] px-5 pt-4 pb-20 sm:px-10 lg:px-14">
        <h2 className="mb-6 text-[20px] font-semibold tracking-[-0.02em] sm:text-[22px]">
          {lang === "hi" ? "अनुभव, शोध और प्रमाणपत्र" : "Experience, Research & Credentials"}
        </h2>

        <div className="flex h-[360px] w-full flex-col gap-3 sm:h-[420px] md:flex-row md:gap-0">
          {JOURNEY_PANELS.map((panel, index) => {
            const isExpanded = activePanelId === panel.id;
            return (
              <button
                key={panel.id}
                type="button"
                onMouseEnter={() => setActivePanelId(panel.id)}
                onFocus={() => setActivePanelId(panel.id)}
                onClick={() => onNavigate(panel.route)}
                aria-label={`${panel.title} — ${panel.subtitle}`}
                className={`group relative h-full cursor-pointer overflow-hidden rounded-[22px] bg-[#111318] text-left shadow-[0_20px_44px_-18px_rgba(0,0,0,0.45)] transition-[flex-grow] duration-500 ease-[cubic-bezier(0.25,1,0.5,1)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2573E2] ${
                  index > 0 ? "md:-ml-4" : ""
                }`}
                style={{
                  flexGrow: isExpanded ? 3.4 : 1,
                  flexBasis: 0,
                  zIndex: isExpanded ? 20 : index + 1,
                }}
              >
                <img
                  src={panel.image}
                  alt={panel.title}
                  className="size-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-[48%] bg-gradient-to-t from-black/85 via-black/40 to-transparent"
                />
                <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                  <p className="truncate text-[17px] font-semibold tracking-[-0.01em] sm:text-[18px]">
                    {panel.title}
                  </p>
                  <p className="mt-1 truncate text-[13px] text-white/85">{panel.subtitle}</p>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* 9. Frequently Asked Questions — Soft Ice-Blue Band */}
      <section className="w-full bg-[#EEF5FF] py-20 sm:py-24 dark:bg-[#121824]">
        <div className="mx-auto w-full max-w-[1060px] px-5 sm:px-10">
          <h2 className="text-center text-[30px] font-semibold tracking-[-0.03em] text-[#0B1320] sm:text-[38px] dark:text-white">
            {copy.faqTitle}
          </h2>

          <div className="mt-11 grid grid-cols-1 gap-4 md:grid-cols-2">
            {[leftFaqs, rightFaqs].map((col, colIdx) => (
              <div key={colIdx} className="flex flex-col gap-4">
                {col.map((faq) => {
                  const open = Boolean(openFaqIds[faq.id]);
                  return (
                    <div
                      key={faq.id}
                      className="overflow-hidden rounded-[22px] bg-white shadow-[0_4px_18px_-12px_rgba(15,35,75,0.16)] transition-shadow hover:shadow-[0_10px_24px_-14px_rgba(15,35,75,0.22)] dark:border dark:border-white/8 dark:bg-[#182030]"
                    >
                      <button
                        type="button"
                        aria-expanded={open}
                        onClick={() => toggleFaq(faq.id)}
                        className="flex w-full cursor-pointer items-center justify-between gap-4 px-6 py-5 text-left text-[15.5px] font-semibold text-[#111111] focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#2573E2] sm:text-[16px] dark:text-white"
                      >
                        <span>{lang === "hi" ? faq.qHi : faq.q}</span>
                        <Plus
                          className={`size-4 shrink-0 text-[#475569] transition-transform duration-200 dark:text-slate-400 ${
                            open ? "rotate-45 text-[#2573E2] dark:text-[#60A5FA]" : ""
                          }`}
                        />
                      </button>

                      <div
                        className={`grid transition-[grid-template-rows,opacity] duration-250 ease-out ${
                          open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                        }`}
                      >
                        <div className="overflow-hidden">
                          <p className="px-6 pt-0 pb-5 text-[14.5px] leading-[1.68] text-[#4B5563] dark:text-slate-300">
                            {lang === "hi" ? faq.aHi : faq.a}
                          </p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
