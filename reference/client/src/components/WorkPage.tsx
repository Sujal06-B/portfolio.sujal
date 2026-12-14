import { ProjectDeck } from "@/components/ui/scroll-stacking-cards";
import { ProjectCard } from "@/src/components/ProjectCard";
import { DECK_PROJECTS } from "@/src/data/deck-projects";
import {
  APPS_LIST,
  PORTFOLIO_PROJECTS,
  type AppItem,
  type Lang,
  type PortfolioProject,
} from "@/src/data/site-data";

interface WorkPageProps {
  lang: Lang;
  dark: boolean;
  onSelectProject: (project: PortfolioProject) => void;
  onSelectApp: (app: AppItem) => void;
}

export function WorkPage({
  lang,
  dark,
  onSelectProject,
  onSelectApp,
}: WorkPageProps) {
  const ground = dark ? "#141821" : "#E7E8EA";

  return (
    <div className="w-full bg-white text-[#111111] dark:bg-[#0E1015] dark:text-white">
      {/* Header */}
      <section className="mx-auto w-full max-w-[1380px] px-5 pt-32 pb-10 sm:px-10 lg:px-14">
        <p className="text-[13px] font-semibold tracking-[0.08em] text-[#2573E2] uppercase dark:text-[#60A5FA]">
          {lang === "ja" ? "ポートフォリオ" : "Portfolio"}
        </p>
        <h1 className="mt-2 text-[clamp(2.4rem,5.5vw,4rem)] leading-[1.04] font-semibold tracking-[-0.035em]">
          {lang === "ja" ? "プロジェクト" : "My work"}
        </h1>
        <p className="mt-3 max-w-[580px] text-[16.5px] leading-relaxed text-[#525252] dark:text-slate-400">
          {lang === "ja"
            ? "CI/CDパイプライン、AWS Terraform基盤、MERNフルスタック、コンテナ化AI推論基盤の構築実績。"
            : "DevOps CI/CD pipelines, AWS Terraform infrastructure, full-stack MERN platforms, and containerized AI serving."}
        </p>
      </section>

      {/* Interactive 3D Scroll-Stacking ProjectDeck (from scroll-stacking-cards.tsx) */}
      <section
        aria-label="Interactive Project Deck"
        className="w-full transition-colors duration-300"
        style={{ background: ground }}
      >
        <div className="mx-auto max-w-[1380px] px-5 pt-10 sm:px-10 lg:px-14">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 className="text-[18px] font-semibold tracking-[-0.015em] text-[#111318] dark:text-white">
              {lang === "ja"
                ? "インタラクティブ・プロジェクトデッキ（スクロールで閲覧）"
                : "Interactive Project Deck - scroll to deal cards"}
            </h2>
            <span className="text-[13px] font-medium text-[#4B5563] dark:text-slate-400">
              {DECK_PROJECTS.length} featured projects
            </span>
          </div>
        </div>

        <ProjectDeck projects={DECK_PROJECTS} ground={ground} darkGround={dark}>
          <div className="mx-auto max-w-[1180px] px-5 pt-[6vh] pb-14 sm:px-8">
            <p className="m-0 text-[clamp(36px,6.5vw,92px)] leading-[0.95] font-semibold tracking-[-0.045em] text-[#141414] dark:text-white">
              {lang === "ja" ? "次はあなたのサイトです。" : "Yours could be next."}
            </p>
          </div>
        </ProjectDeck>
      </section>

      {/* Full 9-Project Archive Grid matching aakashmehra.com/work */}
      <section className="mx-auto w-full max-w-[1380px] px-5 py-20 sm:px-10 lg:px-14">
        <div className="mb-7 flex items-baseline justify-between">
          <h2 className="text-[22px] font-semibold tracking-[-0.02em]">
            {lang === "ja" ? "すべてのプロジェクト" : "All projects & platforms"}
          </h2>
          <span className="text-[13.5px] text-[#64748B] dark:text-slate-400">
            {PORTFOLIO_PROJECTS.length} projects
          </span>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {PORTFOLIO_PROJECTS.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              lang={lang}
              onSelect={onSelectProject}
            />
          ))}
        </div>

        {/* Apps Row */}
        <div className="mt-20 text-center">
          <h3 className="text-[22px] font-semibold tracking-[-0.02em]">
            {lang === "ja" ? "コア技術スタック" : "Core Tech Stack"}
          </h3>
          <div className="mt-7 flex flex-wrap items-start justify-center gap-6 sm:gap-9">
            {APPS_LIST.map((app) => (
              <button
                key={app.id}
                type="button"
                onClick={() => onSelectApp(app)}
                className="group flex w-[84px] cursor-pointer flex-col items-center gap-2.5 focus-visible:outline-none"
              >
                <div className="size-[76px] overflow-hidden rounded-[18px] bg-white shadow-[0_10px_24px_-8px_rgba(12,20,38,0.22)] ring-1 ring-black/6 transition-transform duration-200 group-hover:-translate-y-1 group-hover:scale-105 dark:ring-white/10">
                  <img
                    src={app.icon}
                    alt={`${app.name} app icon`}
                    className="size-full object-cover"
                  />
                </div>
                <span className="text-[13px] font-medium text-[#374151] dark:text-slate-300">
                  {app.name}
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
