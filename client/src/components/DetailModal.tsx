import { useEffect } from "react";
import { ArrowUpRight, BookOpen, CheckCircle2, ServerCog, Terminal, Trophy, X } from "lucide-react";
import type {
  AppItem,
  BlogPost,
  HobbyItem,
  PortfolioProject,
  ServiceItem,
} from "@/src/data/site-data";

export type ActiveModal =
  | { kind: "project"; item: PortfolioProject }
  | { kind: "app"; item: AppItem }
  | { kind: "service"; item: ServiceItem }
  | { kind: "hobby"; item: HobbyItem }
  | { kind: "post"; item: BlogPost }
  | null;

interface DetailModalProps {
  modal: ActiveModal;
  onClose: () => void;
  onContactWithMessage: (message: string) => void;
}

export function DetailModal({
  modal,
  onClose,
  onContactWithMessage,
}: DetailModalProps) {
  useEffect(() => {
    if (!modal) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [modal, onClose]);

  if (!modal) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/55 p-4 backdrop-blur-sm sm:p-6"
      onClick={onClose}
    >
      <div
        className="relative max-h-[88vh] w-full max-w-[680px] overflow-y-auto rounded-[24px] bg-white p-6 text-[#111111] shadow-2xl sm:p-8 dark:border dark:border-white/10 dark:bg-[#141821] dark:text-white"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="absolute top-5 right-5 grid size-9 cursor-pointer place-items-center rounded-full bg-black/6 text-[#111111] transition-colors hover:bg-black/12 dark:bg-white/10 dark:text-white dark:hover:bg-white/18"
        >
          <X className="size-4" />
        </button>

        {modal.kind === "project" && (
          <div>
            <div className="relative overflow-hidden rounded-[18px] border border-black/8 bg-gradient-to-br from-white via-[#F8FAFC] to-[#EEF5FF] p-6 dark:border-white/10 dark:from-[#161D2B] dark:via-[#141A26] dark:to-[#182640]">
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0 opacity-45 dark:opacity-30"
                style={{
                  backgroundImage:
                    "radial-gradient(circle at 88% 18%, rgba(52, 123, 229, 0.18), transparent 48%), linear-gradient(to right, rgba(52, 123, 229, 0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(52, 123, 229, 0.06) 1px, transparent 1px)",
                  backgroundSize: "100% 100%, 28px 28px, 28px 28px",
                }}
              />
              <div className="relative z-10 pr-10">
                <span className="inline-flex items-center rounded-full border border-[#2573E2]/20 bg-[#EEF5FF] px-3 py-1 text-[11.5px] font-semibold tracking-[0.04em] text-[#2573E2] uppercase dark:border-[#60A5FA]/25 dark:bg-[#1A2942] dark:text-[#60A5FA]">
                  {modal.item.location} · {modal.item.year}
                </span>
                <h2 className="mt-3 text-[24px] leading-tight font-bold tracking-tight text-[#111111] sm:text-[27px] dark:text-white">
                  {modal.item.name}
                </h2>
                <p className="mt-1 text-[14px] font-medium text-[#2573E2] dark:text-[#60A5FA]">
                  {modal.item.scope}
                </p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {modal.item.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg bg-black/[0.05] px-2.5 py-0.5 text-[11.5px] font-medium text-[#374151] dark:bg-white/[0.08] dark:text-slate-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <p className="mt-5 text-[15px] leading-relaxed text-[#374151] dark:text-slate-300">
              {modal.item.summary}
            </p>

            <div className="mt-5 rounded-2xl bg-[#EEF5FF] p-4 dark:bg-[#162338]">
              <div className="text-[12px] font-semibold tracking-wider text-[#2573E2] uppercase dark:text-[#60A5FA]">
                Result
              </div>
              <p className="mt-1 text-[14.5px] font-medium text-[#0F172A] dark:text-white">
                {modal.item.outcome}
              </p>
            </div>

            <ul className="mt-5 space-y-2.5">
              {modal.item.highlights.map((h) => (
                <li key={h} className="flex items-start gap-2.5 text-[14.5px] text-[#374151] dark:text-slate-300">
                  <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-[#2573E2] dark:text-[#60A5FA]" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>

            <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-black/8 pt-5 dark:border-white/10">
              <a
                href={modal.item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-[#111111] px-5 py-2.5 text-[14px] font-semibold text-white transition-colors hover:bg-[#2573E2] dark:bg-white dark:text-[#111111] dark:hover:bg-[#60A5FA]"
              >
                <span>Visit live site</span>
                <ArrowUpRight className="size-4" />
              </a>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onContactWithMessage(
                    `Hi Sujal,\nI saw ${modal.item.name} in your portfolio and would like to discuss it.\nDetails: `
                  );
                }}
                className="cursor-pointer rounded-xl border border-black/15 px-4 py-2.5 text-[14px] font-medium transition-colors hover:bg-black/5 dark:border-white/15 dark:hover:bg-white/10"
              >
                Discuss this project
              </button>
            </div>
          </div>
        )}

        {modal.kind === "app" && (
          <div>
            <div className="flex items-center gap-4 pr-10">
              <img
                src={modal.item.icon}
                alt={modal.item.name}
                className="size-16 rounded-[16px] object-cover shadow-md"
              />
              <div>
                <h2 className="text-[24px] font-bold tracking-tight">{modal.item.name}</h2>
                <p className="text-[13.5px] font-medium text-[#64748B] dark:text-slate-400">
                  {modal.item.platform} · {modal.item.status}
                </p>
              </div>
            </div>
            <p className="mt-5 text-[15.5px] leading-relaxed text-[#374151] dark:text-slate-300">
              {modal.item.longDesc}
            </p>
            <ul className="mt-5 space-y-2.5">
              {modal.item.features.map((f) => (
                <li key={f} className="flex items-start gap-2.5 text-[14.5px] text-[#374151] dark:text-slate-300">
                  <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-[#2573E2] dark:text-[#60A5FA]" />
                  <span>{f}</span>
                </li>
              ))}
            </ul>
            <div className="mt-6 flex flex-wrap gap-3 border-t border-black/8 pt-5 dark:border-white/10">
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onContactWithMessage(
                    `Hi Sujal,\nI'd like to connect regarding ${modal.item.name}:\n`
                  );
                }}
                className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[#111111] px-5 py-2.5 text-[14px] font-semibold text-white hover:bg-[#2573E2] dark:bg-white dark:text-[#111111]"
              >
                <span>Ask about {modal.item.name}</span>
                <ArrowUpRight className="size-4" />
              </button>
            </div>
          </div>
        )}

        {modal.kind === "service" && (
          <div>
            <p className="text-[12px] font-semibold tracking-wider text-[#2573E2] uppercase dark:text-[#60A5FA]">
              Service
            </p>
            <h2 className="mt-1 pr-10 text-[26px] font-bold tracking-tight">
              {modal.item.title}
            </h2>
            <p className="mt-3 text-[15.5px] leading-relaxed text-[#374151] dark:text-slate-300">
              {modal.item.description}
            </p>
            <ul className="mt-5 space-y-3">
              {modal.item.bullets.map((b) => (
                <li key={b} className="flex items-start gap-2.5 text-[14.5px] text-[#374151] dark:text-slate-300">
                  <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-[#2573E2] dark:text-[#60A5FA]" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
            <div className="mt-6 border-t border-black/8 pt-5 dark:border-white/10">
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onContactWithMessage(modal.item.ctaMessage);
                }}
                className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[#111111] px-5 py-2.5 text-[14px] font-semibold text-white hover:bg-[#2573E2] dark:bg-white dark:text-[#111111]"
              >
                <span>Connect on this</span>
                <ArrowUpRight className="size-4" />
              </button>
            </div>
          </div>
        )}

        {modal.kind === "hobby" && (() => {
          const HobbyIcon =
            modal.item.id === "web-design-champ"
              ? Trophy
              : modal.item.id === "ai-research"
                ? BookOpen
                : modal.item.id === "devops-bootcamp"
                  ? ServerCog
                  : Terminal;

          return (
            <div>
              <div className="relative overflow-hidden rounded-[18px] border border-black/8 bg-gradient-to-br from-white via-[#F8FAFC] to-[#EEF5FF] p-6 dark:border-white/10 dark:from-[#161D2B] dark:via-[#141A26] dark:to-[#182640]">
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-0 opacity-45 dark:opacity-30"
                  style={{
                    backgroundImage:
                      "radial-gradient(circle at 88% 18%, rgba(52, 123, 229, 0.18), transparent 48%), linear-gradient(to right, rgba(52, 123, 229, 0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(52, 123, 229, 0.06) 1px, transparent 1px)",
                    backgroundSize: "100% 100%, 28px 28px, 28px 28px",
                  }}
                />
                <div className="relative z-10 pr-10">
                  <span className="grid size-11 place-items-center rounded-2xl border border-[#2573E2]/20 bg-[#EEF5FF] text-[#2573E2] dark:border-[#60A5FA]/25 dark:bg-[#1A2942] dark:text-[#60A5FA]">
                    <HobbyIcon className="size-5" />
                  </span>
                  <h2 className="mt-4 text-[24px] font-bold tracking-tight text-[#111111] dark:text-white">
                    {modal.item.title}
                  </h2>
                  <p className="mt-1 text-[13.5px] font-medium text-[#2573E2] dark:text-[#60A5FA]">
                    {modal.item.subtitle}
                  </p>
                </div>
              </div>
              <p className="mt-5 text-[15px] leading-relaxed text-[#374151] dark:text-slate-300">
                {modal.item.story}
              </p>
            <ul className="mt-4 space-y-2">
              {modal.item.highlights.map((h) => (
                <li key={h} className="flex items-start gap-2.5 text-[14px] text-[#374151] dark:text-slate-300">
                  <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-[#2573E2] dark:text-[#60A5FA]" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>
            <div className="mt-6 border-t border-black/8 pt-5 dark:border-white/10">
              <a
                href={modal.item.externalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-[#111111] px-5 py-2.5 text-[14px] font-semibold text-white hover:bg-[#2573E2] dark:bg-white dark:text-[#111111]"
              >
                <span>{modal.item.externalLabel}</span>
                <ArrowUpRight className="size-4" />
              </a>
            </div>
            </div>
          );
        })()}

        {modal.kind === "post" && (
          <article>
            <div className="text-[13px] font-medium text-[#2573E2] dark:text-[#60A5FA]">
              {modal.item.category} · {modal.item.date} · {modal.item.readTime}
            </div>
            <h2 className="mt-2 pr-10 text-[25px] leading-snug font-bold tracking-tight">
              {modal.item.title}
            </h2>
            <div className="mt-5 space-y-4 text-[15.5px] leading-[1.7] text-[#374151] dark:text-slate-300">
              {modal.item.body.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>
          </article>
        )}
      </div>
    </div>
  );
}
