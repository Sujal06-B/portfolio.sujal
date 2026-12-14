import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { ArchitectureBlueprintsPanel } from "@/components/ArchitectureBlueprintsPanel";
import { MaskedHeading } from "@/components/MaskedHeading";
import { ProjectDeck } from "@/components/ui/scroll-stacking-cards";
import { DECK_PROJECTS } from "@/data/deck-projects";
import {
  PORTFOLIO_PROJECTS,
  type Lang,
  type PortfolioProject,
} from "@/data/site-data";

interface ProjectsPageProps {
  lang: Lang;
  dark: boolean;
  onSelectProject: (project: PortfolioProject) => void;
}

type ProjectCategory = "all" | "devops" | "ai" | "fullstack";

const CATEGORY_TABS: { id: ProjectCategory; label: string }[] = [
  { id: "all", label: "All Work" },
  { id: "devops", label: "DevOps & IaC" },
  { id: "ai", label: "AI & Cloud" },
  { id: "fullstack", label: "Full-Stack" },
];

function matchesCategory(project: PortfolioProject, category: ProjectCategory): boolean {
  if (category === "all") return true;
  if (category === "devops") {
    return ["gitops-cicd", "aws-vpc-iac", "k8s-observability"].includes(project.id);
  }
  if (category === "ai") {
    return project.id === "rice-guard-ai";
  }
  return project.id === "hospitality-web";
}

export function ProjectsPage({ lang, dark, onSelectProject }: ProjectsPageProps) {
  const [category, setCategory] = useState<ProjectCategory>("all");
  const ground = dark ? "#141821" : "#E7E8EA";
  const filteredProjects = PORTFOLIO_PROJECTS.filter((p) => matchesCategory(p, category));

  return (
    <div className="w-full bg-white text-[#111111] dark:bg-[#0E1015] dark:text-white">
      <section className="mx-auto w-full max-w-[1380px] px-5 pt-32 pb-10 sm:px-10 lg:px-14">
        <p className="text-[13px] font-semibold tracking-[0.08em] text-[#2573E2] uppercase dark:text-[#60A5FA]">
          {lang === "hi" ? "प्रोजेक्ट्स" : "DevOps & Engineering Projects"}
        </p>
        <MaskedHeading
          text={lang === "hi" ? "मेरे प्रोजेक्ट्स" : "Systems & pipelines"}
          className="mt-2 text-[clamp(2.4rem,5.5vw,4rem)] leading-[1.04] font-semibold tracking-[-0.035em]"
        />
        <p className="mt-3 max-w-[600px] text-[16.5px] leading-relaxed text-[#525252] dark:text-slate-400">
          {lang === "hi"
            ? "हर प्रोजेक्ट में समस्या, आर्किटेक्चर और मापने योग्य परिणाम शामिल हैं।"
            : "Each project breaks down the engineering bottleneck, the cloud/DevOps architecture built to solve it, and the production outcome."}
        </p>

        <div className="mt-10">
          <ArchitectureBlueprintsPanel />
        </div>
      </section>

      {/* Interactive 3D Scroll-Stacking ProjectDeck */}
      <section
        aria-label="Interactive Project Deck"
        className="w-full transition-colors duration-300"
        style={{ background: ground }}
      >
        <div className="mx-auto max-w-[1380px] px-5 pt-10 sm:px-10 lg:px-14">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 className="text-[18px] font-semibold tracking-[-0.015em] text-[#111318] dark:text-white">
              {lang === "hi"
                ? "इंटरैक्टिव प्रोजेक्ट डेक (स्क्रॉल करें)"
                : "Interactive Project Deck — scroll to deal cards"}
            </h2>
            <span className="text-[13px] font-medium text-[#4B5563] dark:text-slate-400">
              {DECK_PROJECTS.length} case studies
            </span>
          </div>
        </div>

        <ProjectDeck projects={DECK_PROJECTS} ground={ground} darkGround={dark}>
          <div className="mx-auto max-w-[1180px] px-5 pt-[6vh] pb-14 sm:px-8">
            <p className="m-0 text-[clamp(36px,6.5vw,84px)] leading-[0.95] font-semibold tracking-[-0.045em] text-[#141414] dark:text-white">
              {lang === "hi" ? "कोड से क्लस्टर तक।" : "Commit to Cluster."}
            </p>
          </div>
        </ProjectDeck>
      </section>

      {/* Full Archive Grid with Category Filter Tabs */}
      <section className="mx-auto w-full max-w-[1380px] px-5 py-20 sm:px-10 lg:px-14">
        <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-[22px] font-semibold tracking-[-0.02em]">
              {lang === "hi" ? "सभी प्रोजेक्ट्स (क्लिक करें)" : "All case studies (click to inspect)"}
            </h2>
            <span className="text-[13.5px] text-[#64748B] dark:text-slate-400">
              Showing {filteredProjects.length} of {PORTFOLIO_PROJECTS.length} projects
            </span>
          </div>

          <div role="tablist" aria-label="Filter projects by category" className="flex flex-wrap gap-2">
            {CATEGORY_TABS.map((tab) => {
              const active = category === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setCategory(tab.id)}
                  className={`cursor-pointer rounded-full px-4 py-1.5 text-[13px] font-semibold transition-colors ${
                    active
                      ? "bg-[#111111] text-white dark:bg-[#2573E2]"
                      : "border border-black/10 bg-[#F4F6FA] text-[#374151] hover:border-[#2573E2] dark:border-white/10 dark:bg-[#141821] dark:text-slate-300"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {filteredProjects.map((project) => (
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
                className="pointer-events-none absolute inset-x-0 bottom-0 h-[54%] bg-gradient-to-t from-black/85 via-black/48 to-transparent"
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
                  <p className="mt-0.5 text-[13.5px] text-white/85">
                    {lang === "hi" ? project.subtitleHi : project.subtitle}
                  </p>
                </div>
                <span className="shrink-0 text-right text-[12.5px] font-medium text-white/95 sm:text-[13.5px]">
                  {lang === "hi" ? project.scopeHi : project.scope}
                </span>
              </div>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}
