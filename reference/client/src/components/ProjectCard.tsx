import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import type { Lang, PortfolioProject } from "@/src/data/site-data";

interface ProjectCardProps {
  project: PortfolioProject;
  lang: Lang;
  onSelect: (project: PortfolioProject) => void;
}

export function ProjectCard({ project, lang, onSelect }: ProjectCardProps) {
  return (
    <button
      type="button"
      onClick={() => onSelect(project)}
      className="group relative flex aspect-[16/9] w-full cursor-pointer flex-col justify-between overflow-hidden rounded-[22px] border border-black/8 bg-gradient-to-br from-white via-[#F8FAFC] to-[#EEF5FF] p-5 text-left shadow-[0_12px_32px_-16px_rgba(15,35,75,0.16)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#2573E2]/40 hover:shadow-[0_20px_40px_-18px_rgba(37,115,226,0.28)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2573E2] sm:p-6 dark:border-white/10 dark:from-[#141821] dark:via-[#141A26] dark:to-[#162338] dark:shadow-[0_14px_34px_-16px_rgba(0,0,0,0.55)] dark:hover:border-[#60A5FA]/45"
    >
      {/* Subtle architectural grid & radial accent */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-45 dark:opacity-30"
        style={{
          backgroundImage:
            "radial-gradient(circle at 88% 16%, rgba(52, 123, 229, 0.16), transparent 46%), linear-gradient(to right, rgba(52, 123, 229, 0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(52, 123, 229, 0.06) 1px, transparent 1px)",
          backgroundSize: "100% 100%, 32px 32px, 32px 32px",
        }}
      />

      {/* Top metadata & hover arrow */}
      <div className="relative z-10 flex items-start justify-between gap-3">
        <span className="inline-flex items-center rounded-full border border-[#2573E2]/20 bg-[#EEF5FF] px-3 py-1 text-[11.5px] font-semibold tracking-[0.04em] text-[#2573E2] uppercase dark:border-[#60A5FA]/25 dark:bg-[#1A2942] dark:text-[#60A5FA]">
          {project.location} · {project.year}
        </span>

        <span
          aria-hidden
          className="grid size-9 shrink-0 place-items-center rounded-full border border-black/8 bg-white text-[#111111] shadow-xs transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:border-[#2573E2] group-hover:bg-[#2573E2] group-hover:text-white dark:border-white/12 dark:bg-[#1C2433] dark:text-white dark:group-hover:border-[#60A5FA] dark:group-hover:bg-[#60A5FA] dark:group-hover:text-[#0B1320]"
        >
          <ArrowUpRight className="size-4" />
        </span>
      </div>

      {/* Center title, subtitle & outcome */}
      <div className="relative z-10 my-auto py-2">
        <h3 className="text-[20px] leading-snug font-bold tracking-[-0.02em] text-[#111111] transition-colors group-hover:text-[#2573E2] sm:text-[23px] dark:text-white dark:group-hover:text-[#60A5FA]">
          {project.name}
        </h3>
        <p className="mt-1 line-clamp-2 text-[13.5px] leading-relaxed text-[#4B5563] sm:text-[14.5px] dark:text-slate-300">
          {lang === "ja" ? project.subtitleJa : project.subtitle}
        </p>

        <div className="mt-3 hidden items-center gap-1.5 text-[12.5px] font-medium text-[#0F172A] sm:inline-flex dark:text-slate-200">
          <CheckCircle2 className="size-3.5 shrink-0 text-[#2573E2] dark:text-[#60A5FA]" />
          <span className="line-clamp-1">{project.outcome}</span>
        </div>
      </div>

      {/* Bottom stack tags */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 border-t border-black/6 pt-3 dark:border-white/10">
        <div className="flex flex-wrap gap-1.5">
          {project.stack.slice(0, 4).map((tech) => (
            <span
              key={tech}
              className="rounded-lg bg-black/[0.045] px-2.5 py-0.5 text-[11.5px] font-medium text-[#374151] dark:bg-white/[0.08] dark:text-slate-200"
            >
              {tech}
            </span>
          ))}
        </div>
        <span className="hidden text-[12px] font-medium text-[#64748B] lg:inline dark:text-slate-400">
          {lang === "ja" ? project.scopeJa : project.scope}
        </span>
      </div>
    </button>
  );
}
