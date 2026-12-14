import { ArrowUpRight, GitPullRequest } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { MaskedHeading } from "@/components/MaskedHeading";
import { OPEN_SOURCE_ITEMS, PROFILE, type Lang } from "@/data/site-data";

export function OpenSourcePage({ lang }: { lang: Lang }) {
  return (
    <div className="w-full bg-white text-[#111111] dark:bg-[#0E1015] dark:text-white">
      <section className="mx-auto w-full max-w-[1160px] px-5 pt-32 pb-20 sm:px-10">
        <p className="text-[13px] font-semibold tracking-[0.08em] text-[#2573E2] uppercase dark:text-[#60A5FA]">
          {lang === "hi" ? "ओपन सोर्स" : "Open Source Contributions"}
        </p>
        <MaskedHeading
          text={lang === "hi" ? "कम्युनिटी PR और DevOps टूल्स" : "Community PRs & DevOps tooling"}
          className="mt-2 text-[clamp(2.2rem,5vw,3.8rem)] leading-[1.06] font-semibold tracking-[-0.035em]"
        />
        <p className="mt-3 max-w-[620px] text-[16.5px] leading-relaxed text-[#525252] dark:text-slate-400">
          Reusable Kubernetes manifests, Terraform remote backend templates, Trivy security workflows, and VPS boilerplates.
        </p>

        <div className="mt-10 space-y-4">
          {OPEN_SOURCE_ITEMS.map((item) => (
            <article
              key={item.id}
              className="flex flex-col justify-between gap-5 rounded-[22px] border border-black/8 bg-[#F8FAFC] p-6 transition-all hover:border-[#2573E2]/40 hover:bg-white sm:flex-row sm:items-center dark:border-white/10 dark:bg-[#141821] dark:hover:bg-[#19202D]"
            >
              <div className="max-w-[680px]">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="inline-flex items-center gap-1.5 text-[13.5px] font-bold text-[#2573E2] dark:text-[#60A5FA]">
                    <GitPullRequest className="size-4" />
                    <span>{item.repo}</span>
                  </span>
                  <span className="rounded-full bg-[#22C55E]/15 px-2.5 py-0.5 text-[11px] font-semibold text-[#15803D] dark:text-[#4ADE80]">
                    {item.status}
                  </span>
                  <span className="text-[12px] text-[#64748B] dark:text-slate-400">{item.type}</span>
                </div>
                <h2 className="mt-2 text-[19px] font-semibold tracking-tight">{item.title}</h2>
                <p className="mt-1.5 text-[14.5px] leading-relaxed text-[#4B5563] dark:text-slate-300">
                  {item.summary}
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {item.tech.map((t) => (
                    <span
                      key={t}
                      className="rounded-lg border border-black/8 bg-white px-2.5 py-0.5 text-[12px] font-medium dark:border-white/10 dark:bg-[#0E1015]"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <a
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center gap-1.5 self-start rounded-full bg-[#111111] px-4 py-2.5 text-[13.5px] font-semibold text-white hover:bg-[#2573E2] sm:self-center dark:bg-white dark:text-[#111111]"
              >
                <FaGithub className="size-4" />
                <span>View PR</span>
                <ArrowUpRight className="size-3.5" />
              </a>
            </article>
          ))}
        </div>

        <div className="mt-12 rounded-[22px] border border-black/8 bg-[#F4F6FA] p-6 flex flex-wrap items-center justify-between gap-4 dark:border-white/10 dark:bg-[#141821]">
          <div>
            <h3 className="text-[18px] font-semibold">Explore all repositories on GitHub</h3>
            <p className="text-[14px] text-[#525252] dark:text-slate-400">
              Follow @Sujal06-B for Docker, Terraform, Kubernetes, and MERN open-source templates.
            </p>
          </div>
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-[#2573E2] px-5 py-2.5 text-[14px] font-semibold text-white hover:bg-[#1D4ED8]"
          >
            <FaGithub className="size-4" />
            <span>github.com/Sujal06-B</span>
            <ArrowUpRight className="size-4" />
          </a>
        </div>
      </section>
    </div>
  );
}
