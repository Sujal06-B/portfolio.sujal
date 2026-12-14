import { useState } from "react";
import { ArrowRight, Layers, LayoutGrid, Plus } from "lucide-react";
import { ProjectDeck } from "@/components/ui/scroll-stacking-cards";
import { FollowText } from "@/src/components/FollowText";
import { GlassButton } from "@/src/components/Glassmorphism";
import { HonorsBook } from "@/src/components/HonorsBook";
import { ProjectCard } from "@/src/components/ProjectCard";
import { DECK_PROJECTS } from "@/src/data/deck-projects";
import {
  FAQS,
  HOBBIES,
  HOW_IT_WORKS_STEPS,
  PORTFOLIO_PROJECTS,
  SERVICES,
  TESTIMONIALS,
  UI_COPY,
  type AppItem,
  type HobbyItem,
  type Lang,
  type PortfolioProject,
  type RoutePath,
  type ServiceItem,
} from "@/src/data/site-data";
import { HeroSection } from "@/src/components/HeroSection";
import { ServiceIllustration } from "@/src/components/ServiceIllustrations";
import { TechStackGravitySection } from "@/src/components/TechStackGravitySection";

interface HomePageProps {
  lang: Lang;
  dark: boolean;
  onNavigate: (route: RoutePath, opts?: { hash?: string; prefill?: string }) => void;
  onSelectProject: (project: PortfolioProject) => void;
  onSelectApp: (app: AppItem) => void;
  onSelectService: (service: ServiceItem) => void;
  onSelectHobby: (hobby: HobbyItem) => void;
}

export function HomePage({
  lang,
  dark,
  onNavigate,
  onSelectProject,
  onSelectApp,
  onSelectService,
  onSelectHobby,
}: HomePageProps) {
  const [workView, setWorkView] = useState<"grid" | "deck">("grid");
  const [openFaqIds, setOpenFaqIds] = useState<Record<string, boolean>>({});

  const copy = UI_COPY[lang].sections;
  const featuredProjects = PORTFOLIO_PROJECTS.filter((p) => p.featuredOnHome);

  const toggleFaq = (id: string) => {
    setOpenFaqIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const leftFaqs = FAQS.slice(0, 3);
  const rightFaqs = FAQS.slice(3, 6);

  return (
    <div className="w-full bg-white text-[#111111] dark:bg-[#0E1015] dark:text-white">
      {/* 1. Sky Hero with Orbiting Apps */}
      <HeroSection
        lang={lang}
        dark={dark}
        onSeeWork={() => onNavigate("/work")}
        onFreeReview={() =>
          onNavigate("/contact", {
            prefill:
              "Hi Sujal,\nI'd like to connect regarding a DevOps / Cloud or Full-Stack opportunity.\nDetails: ",
          })
        }
        onSelectApp={onSelectApp}
        onSelectHobby={onSelectHobby}
      />

      {/* 2. Websites I've built (Exact 2x2 grid + integrated 3D Scroll Deck mode) */}
      <section
        id="work"
        className="mx-auto w-full max-w-[1380px] px-5 pt-14 pb-12 sm:px-10 lg:px-14"
      >
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <h2 className="text-[20px] font-semibold tracking-[-0.02em] sm:text-[22px]">
            <FollowText text={copy.websitesBuilt} />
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
                <ProjectCard
                  key={project.id}
                  project={project}
                  lang={lang}
                  onSelect={onSelectProject}
                />
              ))}
            </div>

            <div className="mt-10 flex justify-center">
              <GlassButton
                variant="dark"
                borderRadius="9999px"
                onClick={() => onNavigate("/work")}
                className="group gap-2 px-6 py-3 text-[14.5px] font-medium text-white"
              >
                <span>{copy.seeAllWork}</span>
                <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </GlassButton>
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

      {/* 3. Technical Skills - Interactive Tech Stack Gravity Playground */}
      <TechStackGravitySection lang={lang} />

      {/* 4. What clients say */}
      <section className="mx-auto w-full max-w-[1380px] px-5 py-12 sm:px-10 lg:px-14">
        <h2 className="mb-6 text-[20px] font-semibold tracking-[-0.02em] sm:text-[22px]">
          {copy.whatClientsSay}
        </h2>
        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {TESTIMONIALS.map((t) => {
            const linkedProject = PORTFOLIO_PROJECTS.find((p) => p.id === t.projectId);
            return (
              <figure
                key={t.id}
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
                    {lang === "ja" ? t.quoteJa : t.quote}
                  </blockquote>
                </div>

                <figcaption className="mt-8 pt-2 text-[14px]">
                  <div className="font-semibold text-[#111111] dark:text-white">
                    {lang === "ja" ? t.ownerPrefixJa : `${t.ownerPrefix} `}
                    <button
                      type="button"
                      onClick={() => linkedProject && onSelectProject(linkedProject)}
                      className="cursor-pointer underline decoration-black/40 underline-offset-4 transition-colors hover:text-[#2573E2] hover:decoration-[#2573E2] dark:decoration-white/40 dark:hover:text-[#60A5FA]"
                    >
                      {t.projectName}
                    </button>
                  </div>
                  <div className="mt-0.5 text-[13.5px] text-[#64748B] dark:text-slate-400">
                    {lang === "ja" ? t.locationJa : t.location}
                  </div>
                </figcaption>
              </figure>
            );
          })}
        </div>
      </section>

      {/* 5. What I do */}
      <section className="mx-auto w-full max-w-[1380px] px-5 py-12 sm:px-10 lg:px-14">
        <div className="mb-6">
          <h2 className="text-[20px] font-semibold tracking-[-0.02em] sm:text-[22px]">
            {copy.whatIDo}
          </h2>
          <p className="mt-1.5 text-[15px] text-[#525252] dark:text-slate-400">
            {copy.whatIDoSub}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {SERVICES.map((service) => (
            <button
              key={service.id}
              type="button"
              onClick={() => onSelectService(service)}
              className="group flex cursor-pointer flex-col rounded-[22px] border border-black/8 bg-white p-5 text-left transition-all duration-200 hover:-translate-y-0.5 hover:border-[#2573E2]/35 hover:shadow-[0_18px_36px_-22px_rgba(37,115,226,0.3)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2573E2] dark:border-white/10 dark:bg-[#141821] dark:hover:border-[#60A5FA]/40"
            >
              <ServiceIllustration id={service.id} />
              <h3 className="mt-5 text-[18px] font-semibold tracking-[-0.015em] text-[#111111] transition-colors group-hover:text-[#2573E2] dark:text-white dark:group-hover:text-[#60A5FA]">
                {lang === "ja" ? service.titleJa : service.title}
              </h3>
              <p className="mt-2 text-[14.5px] leading-[1.6] text-[#4B5563] dark:text-slate-300">
                {lang === "ja" ? service.descriptionJa : service.description}
              </p>
            </button>
          ))}
        </div>

        <div className="mt-6 flex justify-end">
          <button
            type="button"
            onClick={() =>
              onNavigate("/contact", {
                prefill:
                  "Hi Sujal,\nI'd like to discuss a DevOps, Cloud, or Full-Stack project/role.\nDetails: ",
              })
            }
            className="group inline-flex cursor-pointer items-center gap-1.5 text-[14.5px] font-medium text-[#111111] underline decoration-black/40 underline-offset-4 transition-colors hover:text-[#2573E2] hover:decoration-[#2573E2] dark:text-white dark:decoration-white/40 dark:hover:text-[#60A5FA]"
          >
            <span>{copy.hireMe}</span>
            <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" />
          </button>
        </div>
      </section>

      {/* 6. How it works */}
      <section className="mx-auto w-full max-w-[1380px] px-5 py-12 sm:px-10 lg:px-14">
        <h2 className="mb-6 text-[20px] font-semibold tracking-[-0.02em] sm:text-[22px]">
          {copy.howItWorks}
        </h2>

        <div className="relative rounded-[24px] border border-black/8 bg-white px-7 py-10 sm:px-10 sm:py-12 dark:border-white/10 dark:bg-[#141821]">
          {/* Subtle curved arc connector behind desktop numbers */}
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
            {HOW_IT_WORKS_STEPS.map((step) => (
              <li key={step.num} className="relative flex flex-col">
                <span className="grid size-10 place-items-center rounded-full bg-[#347BE5] text-[15px] font-bold text-white shadow-[0_8px_18px_-6px_rgba(52,123,229,0.65)]">
                  {step.num}
                </span>
                <h3 className="mt-5 text-[16.5px] font-semibold tracking-[-0.01em] text-[#111111] dark:text-white">
                  {lang === "ja" ? step.titleJa : step.title}
                </h3>
                <p className="mt-1.5 text-[14.5px] leading-[1.58] text-[#525252] dark:text-slate-400">
                  {lang === "ja" ? step.descJa : step.desc}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 7. About me Polaroid Split */}
      <section className="mx-auto w-full max-w-[1140px] px-6 py-16 sm:px-12 lg:py-24">
        <div className="grid grid-cols-1 items-center gap-12 md:grid-cols-[270px_1fr] lg:gap-16">
          {/* Polaroid Portrait */}
          <figure className="mx-auto w-[235px] -rotate-3 rounded-[4px] bg-white p-3.5 pb-5 shadow-[0_24px_48px_-18px_rgba(12,20,38,0.28)] ring-1 ring-black/6 transition-transform duration-300 hover:rotate-0 sm:w-[255px] dark:bg-[#F8FAFC]">
            <div className="aspect-[3/3.8] w-full overflow-hidden bg-slate-200">
              <img
                src={`${import.meta.env.BASE_URL}images/site/sujal-avatar.jpg`}
                alt="Portrait of Sujal N. Bolke"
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
              {copy.aboutMe}
            </p>
            <p className="mt-3 text-[24px] leading-[1.42] font-normal tracking-[-0.02em] text-[#111111] sm:text-[31px] dark:text-white">
              {copy.aboutLeadStart}
              <span className="font-medium text-[#2573E2] dark:text-[#60A5FA]">
                {copy.aboutLeadHighlight}
              </span>
              {copy.aboutLeadEnd}
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-end gap-4">
              <GlassButton
                variant="dark"
                borderRadius="9999px"
                onClick={() => onNavigate("/contact")}
                className="group gap-3 py-2 pr-2 pl-6 text-[15px] font-medium text-white"
              >
                <span>{copy.workWithMe}</span>
                <span className="grid size-9 place-items-center rounded-full bg-[#347BE5] text-white transition-transform duration-200 group-hover:translate-x-0.5">
                  <ArrowRight className="size-4" />
                </span>
              </GlassButton>
            </div>
          </div>
        </div>
      </section>

      {/* 8. Honors, Research & Certifications — Scroll-Driven 3D Book */}
      <HonorsBook
        items={HOBBIES}
        title={copy.myHobbies}
        lang={lang}
        onSelectHobby={onSelectHobby}
      />

      {/* 9. Frequently asked questions - Soft Ice-Blue Band */}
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
                        <span>{lang === "ja" ? faq.qJa : faq.q}</span>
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
                            {lang === "ja" ? faq.aJa : faq.a}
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
