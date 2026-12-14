import { ArrowRight, ArrowUpRight, Briefcase, CheckCircle2, GraduationCap, MapPin } from "lucide-react";
import { ExperienceJourneyRoad } from "@/components/ExperienceJourneyRoad";
import { MaskedHeading } from "@/components/MaskedHeading";
import { EXPERIENCE_DATA, PROFILE, type Lang } from "@/data/site-data";

interface ExperiencePageProps {
  lang: Lang;
  onContact: () => void;
}

export function ExperiencePage({ lang, onContact }: ExperiencePageProps) {
  return (
    <div className="w-full bg-white text-[#111111] dark:bg-[#0E1015] dark:text-white">
      <section className="mx-auto w-full max-w-[1100px] px-5 pt-32 pb-20 sm:px-10">
        <div className="grid grid-cols-1 items-start gap-12 md:grid-cols-[260px_1fr]">
          {/* Polaroid */}
          <figure className="mx-auto w-[235px] -rotate-2 rounded-[4px] bg-white p-3.5 pb-5 shadow-[0_24px_48px_-18px_rgba(12,20,38,0.28)] ring-1 ring-black/6 sm:w-[255px] dark:bg-[#F8FAFC]">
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
              Sujal Bolke
            </figcaption>
          </figure>

          <div>
            <p className="inline-flex items-center gap-1.5 text-[13px] font-semibold tracking-[0.06em] text-[#2573E2] uppercase dark:text-[#60A5FA]">
              <MapPin className="size-3.5" />
              <span>{PROFILE.location} · {PROFILE.workModes}</span>
            </p>
            <MaskedHeading
              text={lang === "hi" ? "अनुभव और सफ़र" : "Experience & Journey"}
              className="mt-2 text-[clamp(2.2rem,5vw,3.5rem)] leading-[1.06] font-semibold tracking-[-0.035em]"
            />
            <p className="mt-3 text-[17.5px] text-[#525252] dark:text-slate-400">
              {EXPERIENCE_DATA.role} at {EXPERIENCE_DATA.company} ({EXPERIENCE_DATA.meta})
            </p>

            {/* Current Role Card */}
            <div className="mt-8 rounded-[22px] border border-black/8 bg-[#F8FAFC] p-6 dark:border-white/10 dark:bg-[#141821]">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <Briefcase className="size-5 text-[#2573E2] dark:text-[#60A5FA]" />
                  <h2 className="text-[20px] font-semibold">{EXPERIENCE_DATA.company}</h2>
                </div>
                <div className="flex flex-wrap gap-2">
                  {EXPERIENCE_DATA.sites.map((site) => (
                    <a
                      key={site}
                      href={`https://${site}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-full border border-black/10 bg-white px-3 py-1 text-[12px] font-semibold hover:border-[#2573E2] dark:border-white/15 dark:bg-[#0E1015]"
                    >
                      <span>{site}</span>
                      <ArrowUpRight className="size-3" />
                    </a>
                  ))}
                </div>
              </div>

              <ul className="mt-5 space-y-3">
                {EXPERIENCE_DATA.bullets.map((b) => (
                  <li key={b.slice(0, 24)} className="flex items-start gap-2.5 text-[14.5px] leading-relaxed text-[#374151] dark:text-slate-300">
                    <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-[#22C55E]" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* 5-Stage Engineering Journey (Scroll-linked Winding Road) */}
            <div className="mt-12">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h2 className="text-[20px] font-semibold tracking-tight">
                  {lang === "hi" ? "इंजीनियरिंग सफ़र (2023 – 2026)" : "Engineering Timeline (2023 – 2026)"}
                </h2>
                <span className="text-[12.5px] font-medium text-[#64748B] dark:text-slate-400">
                  Scroll to trace journey
                </span>
              </div>
              <ExperienceJourneyRoad />
            </div>

            {/* Education */}
            <div className="mt-10">
              <h2 className="inline-flex items-center gap-2 text-[20px] font-semibold">
                <GraduationCap className="size-5 text-[#2573E2] dark:text-[#60A5FA]" />
                <span>Education</span>
              </h2>
              <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
                {EXPERIENCE_DATA.education.map((edu) => (
                  <div
                    key={edu.qual}
                    className="rounded-2xl border border-black/8 bg-[#F8FAFC] p-4 dark:border-white/10 dark:bg-[#141821]"
                  >
                    <div className="text-[12px] font-bold text-[#2573E2] dark:text-[#60A5FA]">{edu.year}</div>
                    <div className="mt-1 text-[15px] font-semibold">{edu.qual}</div>
                    <div className="mt-1 text-[12.5px] text-[#525252] dark:text-slate-400">{edu.board}</div>
                    <div className="mt-2 text-[12.5px] font-semibold">{edu.score}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-10">
              <button
                type="button"
                onClick={onContact}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#111111] px-6 py-3.5 text-[15px] font-medium text-white transition-colors hover:bg-[#2573E2] dark:bg-white dark:text-[#111111]"
              >
                <span>Connect for DevOps / SRE roles</span>
                <ArrowRight className="size-4" />
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
