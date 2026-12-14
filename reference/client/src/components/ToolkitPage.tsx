import { useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Copy,
  Layers,
  Monitor,
  Sliders,
  Smartphone,
  Sparkles,
  Terminal,
} from "lucide-react";
import { ProjectDeck } from "@/components/ui/scroll-stacking-cards";
import { DECK_PROJECTS } from "@/src/data/deck-projects";
import {
  APPS_LIST,
  GITHUB_REPOS,
  SCRIPTABLE_WIDGETS,
  type AppItem,
  type Lang,
} from "@/src/data/site-data";
import {
  estimateProjectCost,
  type ProjectCategory,
} from "@/src/lib/site-utils";

interface ToolkitPageProps {
  lang: Lang;
  dark: boolean;
  onSelectApp: (app: AppItem) => void;
  onRequestQuote: (prefill: string) => void;
}

type ToolkitTab = "overview" | "mobile" | "widgets" | "repos" | "components" | "estimator";

export function ToolkitPage({
  lang,
  dark,
  onSelectApp,
  onRequestQuote,
}: ToolkitPageProps) {
  const [activeTab, setActiveTab] = useState<ToolkitTab>("overview");
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Interactive Cost Estimator state
  const [category, setCategory] = useState<ProjectCategory>("restaurant");
  const [pages, setPages] = useState(5);
  const [bilingual, setBilingual] = useState(true);
  const [onlineOrdering, setOnlineOrdering] = useState(false);
  const [bookingSystem, setBookingSystem] = useState(true);
  const [seoAeoSetup, setSeoAeoSetup] = useState(true);

  const estimate = estimateProjectCost({
    category,
    pages,
    bilingual,
    onlineOrdering,
    bookingSystem,
    seoAeoSetup,
  });

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard?.writeText(text).catch(() => {});
    setCopiedId(id);
    window.setTimeout(() => setCopiedId((cur) => (cur === id ? null : cur)), 1800);
  };

  const cards = [
    {
      id: "mobile" as const,
      icon: Smartphone,
      title: "Core Tech Stack",
      desc: "AWS Cloud, Docker & Kubernetes, Terraform & Ansible, CI/CD, MERN Stack, and Python/AI.",
      cta: "Browse Stack",
    },
    {
      id: "components" as const,
      icon: Layers,
      title: "Components",
      desc: "Animated React components I've built, free to copy from 21st.dev - including Scroll Stacking Cards.",
      cta: "See components",
    },
    {
      id: "estimator" as const,
      icon: Sliders,
      title: "Free Web Tools",
      desc: "Interactive tools built for founders, restaurants, creators, and business owners to plan budgets before hiring.",
      cta: "Explore Tools",
    },
    {
      id: "widgets" as const,
      icon: Sparkles,
      title: "IaC & CI/CD Snippets",
      desc: "Production Terraform S3/DynamoDB remote backend and GitHub Actions Trivy + ECR workflow snippets.",
      cta: "View Snippets",
    },
    {
      id: "repos" as const,
      icon: Terminal,
      title: "GitHub Repos",
      desc: "Public code for my DevOps pipelines, Terraform modules, and full-stack projects on GitHub.",
      cta: "View Repos",
    },
    {
      id: "overview" as const,
      icon: Monitor,
      title: "Desktop Apps",
      desc: "Hand-crafted macOS and Windows utilities built for speed and simplicity.",
      cta: "Coming soon",
    },
  ];

  const ground = dark ? "#141821" : "#E7E8EA";

  return (
    <div className="min-h-screen w-full bg-white text-[#111111] dark:bg-[#0E1015] dark:text-white">
      <section className="mx-auto w-full max-w-[1220px] px-5 pt-32 pb-16 sm:px-10">
        <p className="text-[13px] font-semibold tracking-[0.08em] text-[#2573E2] uppercase dark:text-[#60A5FA]">
          {lang === "ja" ? "DevOpsラボ" : "Tools & Infrastructure"}
        </p>
        <h1 className="mt-2 text-[clamp(2.4rem,5.5vw,4rem)] leading-[1.04] font-semibold tracking-[-0.035em]">
          {lang === "ja" ? "DevOpsラボ" : "DevOps & Stack Lab"}
        </h1>
        <p className="mt-3 max-w-[620px] text-[16.5px] leading-relaxed text-[#525252] dark:text-slate-400">
          {lang === "ja"
            ? "AWS・Terraform・CI/CDスニペット、GitHubリポジトリ、コア技術スタックのコレクション。"
            : "A curated collection of core cloud/DevOps stack modules, Terraform & GitHub Actions snippets, and repositories."}
        </p>

        {/* Category Filter Tabs */}
        <div className="mt-8 flex flex-wrap gap-2">
          {[
            { id: "overview" as const, label: "All categories" },
            { id: "components" as const, label: "React Components" },
            { id: "estimator" as const, label: "Website Cost Estimator" },
            { id: "mobile" as const, label: "Core Stack" },
            { id: "widgets" as const, label: "IaC & CI/CD Snippets" },
            { id: "repos" as const, label: "GitHub Repos" },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`cursor-pointer rounded-full px-4 py-2 text-[13.5px] font-medium transition-colors ${
                activeTab === tab.id
                  ? "bg-[#111111] text-white dark:bg-[#2573E2]"
                  : "border border-black/10 bg-white text-[#374151] hover:border-[#2573E2] dark:border-white/12 dark:bg-[#141821] dark:text-slate-300"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Overview Bento Cards */}
        {activeTab === "overview" && (
          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {cards.map((card) => {
              const Icon = card.icon;
              return (
                <button
                  key={card.title}
                  type="button"
                  onClick={() => setActiveTab(card.id)}
                  className="group flex cursor-pointer flex-col justify-between rounded-[22px] border border-black/8 bg-white p-7 text-left transition-all duration-200 hover:-translate-y-0.5 hover:border-[#2573E2]/40 hover:shadow-[0_18px_36px_-22px_rgba(37,115,226,0.3)] dark:border-white/10 dark:bg-[#141821]"
                >
                  <div>
                    <div className="grid size-11 place-items-center rounded-2xl bg-[#EEF5FF] text-[#2573E2] dark:bg-[#162338] dark:text-[#60A5FA]">
                      <Icon className="size-5" />
                    </div>
                    <h2 className="mt-5 text-[19px] font-semibold tracking-[-0.015em]">
                      {card.title}
                    </h2>
                    <p className="mt-2 text-[14.5px] leading-relaxed text-[#525252] dark:text-slate-400">
                      {card.desc}
                    </p>
                  </div>
                  <div className="mt-6 inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#2573E2] dark:text-[#60A5FA]">
                    <span>{card.cta}</span>
                    <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-1" />
                  </div>
                </button>
              );
            })}
          </div>
        )}

        {/* Mobile Apps View */}
        {activeTab === "mobile" && (
          <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2">
            {APPS_LIST.map((app) => (
              <button
                key={app.id}
                type="button"
                onClick={() => onSelectApp(app)}
                className="group flex cursor-pointer items-center gap-4 rounded-[20px] border border-black/8 bg-white p-5 text-left transition-all hover:border-[#2573E2]/40 hover:shadow-md dark:border-white/10 dark:bg-[#141821]"
              >
                <img
                  src={app.icon}
                  alt={app.name}
                  className="size-16 shrink-0 rounded-[16px] object-cover shadow-sm"
                />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-[17px] font-semibold">{app.name}</h3>
                    <ArrowUpRight className="size-4 text-[#64748B] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#2573E2]" />
                  </div>
                  <p className="mt-1 text-[14px] leading-snug text-[#525252] dark:text-slate-400">
                    {app.shortDesc}
                  </p>
                </div>
              </button>
            ))}
          </div>
        )}

        {/* Interactive Website Cost Estimator */}
        {activeTab === "estimator" && (
          <div className="mt-10 grid grid-cols-1 gap-8 rounded-[26px] border border-black/8 bg-[#F8FAFC] p-6 sm:p-8 lg:grid-cols-[1.2fr_0.8fr] dark:border-white/10 dark:bg-[#141821]">
            <div className="space-y-6">
              <div>
                <h2 className="text-[22px] font-semibold">Website & App Cost Estimator</h2>
                <p className="mt-1 text-[14.5px] text-[#525252] dark:text-slate-400">
                  Estimate your fixed-quote range and launch timeline before requesting a review.
                </p>
              </div>

              <div>
                <label className="text-[13px] font-semibold text-[#374151] dark:text-slate-300">
                  Business type
                </label>
                <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-3">
                  {(
                    [
                      ["restaurant", "Restaurant"],
                      ["business", "Small Business"],
                      ["recruitment", "Recruitment"],
                      ["trades", "Trades & Builder"],
                      ["ecommerce", "Online Shop"],
                      ["app", "iPhone / Web App"],
                    ] as const
                  ).map(([val, label]) => (
                    <button
                      key={val}
                      type="button"
                      onClick={() => setCategory(val)}
                      className={`cursor-pointer rounded-xl border px-3 py-2.5 text-[13.5px] font-medium transition-colors ${
                        category === val
                          ? "border-[#2573E2] bg-[#2573E2] text-white"
                          : "border-black/10 bg-white text-[#111111] hover:border-[#2573E2] dark:border-white/10 dark:bg-[#0E1015] dark:text-slate-200"
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between text-[13.5px] font-semibold">
                  <label htmlFor="pages-slider">Estimated pages</label>
                  <span className="text-[#2573E2] dark:text-[#60A5FA]">{pages} pages</span>
                </div>
                <input
                  id="pages-slider"
                  type="range"
                  min={1}
                  max={16}
                  value={pages}
                  onChange={(e) => setPages(Number(e.target.value))}
                  className="mt-2 w-full accent-[#2573E2]"
                />
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {[
                  {
                    label: "Bilingual EN / Japanese",
                    checked: bilingual,
                    toggle: () => setBilingual((v) => !v),
                  },
                  {
                    label: "Direct Online Ordering",
                    checked: onlineOrdering,
                    toggle: () => setOnlineOrdering((v) => !v),
                  },
                  {
                    label: "Table / Call Booking",
                    checked: bookingSystem,
                    toggle: () => setBookingSystem((v) => !v),
                  },
                  {
                    label: "Google + AI Search (AEO)",
                    checked: seoAeoSetup,
                    toggle: () => setSeoAeoSetup((v) => !v),
                  },
                ].map((opt) => (
                  <label
                    key={opt.label}
                    className="flex cursor-pointer items-center gap-3 rounded-xl border border-black/8 bg-white px-4 py-3 text-[14px] font-medium dark:border-white/10 dark:bg-[#0E1015]"
                  >
                    <input
                      type="checkbox"
                      checked={opt.checked}
                      onChange={opt.toggle}
                      className="size-4 accent-[#2573E2]"
                    />
                    <span>{opt.label}</span>
                  </label>
                ))}
              </div>
            </div>

            <div className="flex flex-col justify-between rounded-[20px] bg-[#0B1320] p-7 text-white">
              <div>
                <p className="text-[12px] font-semibold tracking-[0.08em] text-[#60A5FA] uppercase">
                  Estimated Fixed Quote
                </p>
                <div className="mt-3 text-[clamp(2rem,4vw,2.75rem)] font-bold tracking-tight tabular-nums">
                  ${estimate.minUsd.toLocaleString()} – ${estimate.maxUsd.toLocaleString()}
                </div>
                <p className="mt-2 text-[14.5px] text-slate-300">
                  Typical timeline: <strong>{estimate.weeksMin}–{estimate.weeksMax} weeks</strong>
                </p>
                <p className="mt-4 text-[13.5px] leading-relaxed text-slate-400">
                  Includes custom responsive design, admin dashboard, and a written fixed quote before any work begins.
                </p>
              </div>

              <button
                type="button"
                onClick={() =>
                  onRequestQuote(
                    `Hi Sujal,\nI used your estimator for a ${category} project (~${pages} pages${
                      bilingual ? ", bilingual EN/JA" : ""
                    }${onlineOrdering ? ", online ordering" : ""}${
                      bookingSystem ? ", booking system" : ""
                    }).\nEstimated range: $${estimate.minUsd.toLocaleString()}–$${estimate.maxUsd.toLocaleString()}.\nHere's a bit more about my business: `
                  )
                }
                className="mt-8 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-white px-5 py-3.5 text-[14.5px] font-semibold text-[#0B1320] transition-colors hover:bg-[#DBEAFE]"
              >
                <span>Get an exact fixed quote</span>
                <ArrowRight className="size-4" />
              </button>
            </div>
          </div>
        )}

        {/* Scriptable Widgets View */}
        {activeTab === "widgets" && (
          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
            {SCRIPTABLE_WIDGETS.map((w) => (
              <div
                key={w.id}
                className="flex flex-col justify-between rounded-[22px] border border-black/8 bg-white p-6 dark:border-white/10 dark:bg-[#141821]"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="text-[18px] font-semibold">{w.name}</h3>
                      <p className="mt-1 text-[14px] text-[#525252] dark:text-slate-400">
                        {w.desc}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleCopy(w.id, w.code)}
                      className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-lg border border-black/10 px-3 py-1.5 text-[12.5px] font-medium hover:bg-black/5 dark:border-white/15 dark:hover:bg-white/10"
                    >
                      {copiedId === w.id ? (
                        <>
                          <Check className="size-3.5 text-emerald-500" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="size-3.5" />
                          <span>Copy JS</span>
                        </>
                      )}
                    </button>
                  </div>
                  <pre className="mt-4 overflow-x-auto rounded-xl bg-[#0B1320] p-4 text-[12.5px] leading-relaxed text-slate-200">
                    <code>{w.code}</code>
                  </pre>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* GitHub Repos View */}
        {activeTab === "repos" && (
          <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2">
            {GITHUB_REPOS.map((repo) => (
              <a
                key={repo.name}
                href={repo.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col justify-between rounded-[20px] border border-black/8 bg-white p-6 transition-all hover:border-[#2573E2]/45 hover:shadow-md dark:border-white/10 dark:bg-[#141821]"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-mono text-[16px] font-semibold text-[#2573E2] dark:text-[#60A5FA]">
                      {repo.name}
                    </h3>
                    <span className="text-[12.5px] font-medium text-[#64748B] dark:text-slate-400">
                      ★ {repo.stars} · {repo.lang}
                    </span>
                  </div>
                  <p className="mt-2 text-[14.5px] leading-relaxed text-[#4B5563] dark:text-slate-300">
                    {repo.desc}
                  </p>
                </div>
              </a>
            ))}
          </div>
        )}
      </section>

      {/* Components Live Demo (ProjectDeck from scroll-stacking-cards.tsx) */}
      {activeTab === "components" && (
        <section
          className="w-full py-10"
          style={{ background: ground }}
        >
          <div className="mx-auto max-w-[1220px] px-5 pb-4 sm:px-10">
            <h2 className="text-[22px] font-semibold text-[#111318] dark:text-white">
              scroll-stacking-cards.tsx - ProjectDeck
            </h2>
            <p className="mt-1 text-[14.5px] text-[#4B5563] dark:text-slate-400">
              Built with Motion &amp; Tailwind CSS. Scroll down to watch cards deal smoothly in 3D perspective with a ground-matched corner cutout Visit button.
            </p>
          </div>
          <ProjectDeck
            projects={DECK_PROJECTS}
            ground={ground}
            darkGround={dark}
          />
        </section>
      )}
    </div>
  );
}
