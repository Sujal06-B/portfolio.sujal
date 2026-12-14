import { useState } from "react";
import { Activity, ArrowRight, Cloud, Code2, Container, FileCode2, Workflow } from "lucide-react";
import { MaskedHeading } from "@/components/MaskedHeading";
import { SKILL_GROUPS, type Lang, type RoutePath } from "@/data/site-data";

interface SkillsPageProps {
  lang: Lang;
  onNavigate: (route: RoutePath) => void;
}

const ICONS: Record<string, typeof Cloud> = {
  cloud: Cloud,
  containers: Container,
  cicd: Workflow,
  iac: FileCode2,
  observability: Activity,
  fullstack: Code2,
};

export function SkillsPage({ lang, onNavigate }: SkillsPageProps) {
  const [activeCat, setActiveCat] = useState<string>("all");

  const visible =
    activeCat === "all"
      ? SKILL_GROUPS
      : SKILL_GROUPS.filter((g) => g.id === activeCat);

  return (
    <div className="w-full bg-white text-[#111111] dark:bg-[#0E1015] dark:text-white">
      <section className="mx-auto w-full max-w-[1260px] px-5 pt-32 pb-20 sm:px-10">
        <p className="text-[13px] font-semibold tracking-[0.08em] text-[#2573E2] uppercase dark:text-[#60A5FA]">
          {lang === "hi" ? "टेक्निकल स्किल्स" : "DevOps & Full-Stack Toolkit"}
        </p>
        <MaskedHeading
          text={lang === "hi" ? "स्किल्स और इन्फ्रास्ट्रक्चर" : "Skills & engineering stack"}
          className="mt-2 text-[clamp(2.2rem,5vw,3.8rem)] leading-[1.06] font-semibold tracking-[-0.035em]"
        />
        <p className="mt-3 max-w-[640px] text-[16.5px] leading-relaxed text-[#525252] dark:text-slate-400">
          {lang === "hi"
            ? "AWS क्लाउड, Docker, Kubernetes, Terraform, CI/CD, और MERN / Python स्टैक।"
            : "Production-tested tools across cloud provisioning, container orchestration, CI/CD pipelines, observability, and MERN/Python development."}
        </p>

        {/* Category Filter Tabs */}
        <div className="mt-8 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setActiveCat("all")}
            className={`cursor-pointer rounded-full px-4 py-2 text-[13.5px] font-semibold transition-colors ${
              activeCat === "all"
                ? "bg-[#111111] text-white dark:bg-[#2573E2]"
                : "border border-black/10 bg-[#F4F6FA] text-[#374151] hover:border-[#2573E2] dark:border-white/10 dark:bg-[#141821] dark:text-slate-300"
            }`}
          >
            All ({SKILL_GROUPS.length})
          </button>
          {SKILL_GROUPS.map((g) => (
            <button
              key={g.id}
              type="button"
              onClick={() => setActiveCat(g.id)}
              className={`cursor-pointer rounded-full px-4 py-2 text-[13.5px] font-semibold transition-colors ${
                activeCat === g.id
                  ? "bg-[#111111] text-white dark:bg-[#2573E2]"
                  : "border border-black/10 bg-[#F4F6FA] text-[#374151] hover:border-[#2573E2] dark:border-white/10 dark:bg-[#141821] dark:text-slate-300"
              }`}
            >
              {g.category}
            </button>
          ))}
        </div>

        {/* Skills Grid */}
        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {visible.map((group) => {
            const Icon = ICONS[group.id] || Cloud;
            return (
              <article
                key={group.id}
                className="flex flex-col justify-between rounded-[22px] border border-black/8 bg-[#F8FAFC] p-6 transition-all hover:border-[#2573E2]/40 hover:bg-white hover:shadow-md dark:border-white/10 dark:bg-[#141821] dark:hover:bg-[#19202D]"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-2 text-[12px] font-bold tracking-wider text-[#2573E2] uppercase dark:text-[#60A5FA]">
                      <Icon className="size-4" />
                      <span>{group.category}</span>
                    </span>
                  </div>
                  <h2 className="mt-3 text-[20px] font-semibold tracking-tight">{group.title}</h2>
                  <p className="mt-2 text-[14px] leading-relaxed text-[#525252] dark:text-slate-400">
                    {group.description}
                  </p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {group.chips.map((chip) => (
                      <span
                        key={chip}
                        className="rounded-lg border border-black/8 bg-white px-2.5 py-1 text-[12.5px] font-medium text-[#111111] dark:border-white/10 dark:bg-[#0E1015] dark:text-slate-200"
                      >
                        {chip}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-12 flex justify-center">
          <button
            type="button"
            onClick={() => onNavigate("/projects")}
            className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#111111] px-6 py-3 text-[15px] font-semibold text-white hover:bg-[#2573E2] dark:bg-white dark:text-[#111111]"
          >
            <span>See these skills in action (Projects)</span>
            <ArrowRight className="size-4" />
          </button>
        </div>
      </section>
    </div>
  );
}
