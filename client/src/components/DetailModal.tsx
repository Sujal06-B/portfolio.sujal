import { useEffect } from "react";
import { ArrowUpRight, CheckCircle2, X } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import type {
  CertScan,
  OrbitTool,
  PortfolioProject,
  ServiceItem,
} from "@/data/site-data";

export type ActiveModal =
  | { kind: "project"; item: PortfolioProject }
  | { kind: "tool"; item: OrbitTool }
  | { kind: "service"; item: ServiceItem }
  | { kind: "cert"; item: CertScan }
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
            <p className="text-[12px] font-semibold tracking-[0.08em] text-[#2573E2] uppercase dark:text-[#60A5FA]">
              {modal.item.scope}
            </p>
            <h2 className="mt-1.5 pr-10 text-[26px] font-bold tracking-tight">
              {modal.item.name}
            </h2>
            <p className="mt-1 text-[15px] text-[#525252] dark:text-slate-400">
              {modal.item.subtitle}
            </p>

            <div className="mt-5 overflow-hidden rounded-2xl border border-black/8 dark:border-white/10">
              <img
                src={modal.item.image}
                alt={modal.item.name}
                className="aspect-[16/9] w-full object-cover object-top"
              />
            </div>

            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="rounded-2xl bg-[#F4F6FA] p-4 dark:bg-[#1B2230]">
                <h3 className="text-[12px] font-bold tracking-wider text-[#2573E2] uppercase dark:text-[#60A5FA]">
                  Problem Solved
                </h3>
                <p className="mt-1.5 text-[14px] leading-relaxed text-[#374151] dark:text-slate-300">
                  {modal.item.problem}
                </p>
              </div>
              <div className="rounded-2xl bg-[#F4F6FA] p-4 dark:bg-[#1B2230]">
                <h3 className="text-[12px] font-bold tracking-wider text-[#2573E2] uppercase dark:text-[#60A5FA]">
                  Architecture
                </h3>
                <p className="mt-1.5 text-[14px] leading-relaxed text-[#374151] dark:text-slate-300">
                  {modal.item.solution}
                </p>
              </div>
            </div>

            <div className="mt-5">
              <h3 className="text-[13px] font-bold uppercase tracking-wider text-[#525252] dark:text-slate-400">
                Measured Outcomes
              </h3>
              <ul className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                {modal.item.outcomes.map((o) => (
                  <li key={o} className="flex items-start gap-2 text-[14px]">
                    <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-[#22C55E]" />
                    <span>{o}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-5 flex flex-wrap gap-2">
              {modal.item.tech.map((t) => (
                <span
                  key={t}
                  className="rounded-full border border-black/10 px-3 py-1 text-[12px] font-medium dark:border-white/15"
                >
                  {t}
                </span>
              ))}
            </div>

            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href={modal.item.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#111111] px-5 py-2.5 text-[14px] font-semibold text-white hover:bg-[#2573E2] dark:bg-white dark:text-[#111111]"
              >
                <FaGithub className="size-4" />
                <span>GitHub Repo</span>
              </a>
              {modal.item.liveUrl && (
                <a
                  href={modal.item.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-black/15 px-5 py-2.5 text-[14px] font-semibold dark:border-white/20"
                >
                  <span>Live Demo</span>
                  <ArrowUpRight className="size-4" />
                </a>
              )}
            </div>
          </div>
        )}

        {modal.kind === "tool" && (
          <div>
            <p className="text-[12px] font-semibold tracking-[0.08em] text-[#2573E2] uppercase dark:text-[#60A5FA]">
              {modal.item.category}
            </p>
            <h2 className="mt-1.5 text-[28px] font-bold tracking-tight">{modal.item.name}</h2>
            <p className="mt-3 text-[15.5px] leading-relaxed text-[#374151] dark:text-slate-300">
              {modal.item.longDesc}
            </p>
            <ul className="mt-5 space-y-2">
              {modal.item.highlights.map((h) => (
                <li key={h} className="flex items-center gap-2.5 text-[14.5px] font-medium">
                  <CheckCircle2 className="size-4 text-[#2573E2] dark:text-[#60A5FA]" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>
            <div className="mt-7">
              <button
                type="button"
                onClick={() => {
                  const name = modal.item.name;
                  onClose();
                  onContactWithMessage(`Hi Sujal,\nI'd like to discuss a DevOps / Cloud role involving ${name}.`);
                }}
                className="cursor-pointer rounded-full bg-[#111111] px-6 py-2.5 text-[14px] font-semibold text-white hover:bg-[#2573E2] dark:bg-white dark:text-[#111111]"
              >
                Discuss {modal.item.name} experience
              </button>
            </div>
          </div>
        )}

        {modal.kind === "service" && (
          <div>
            <p className="text-[12px] font-semibold tracking-[0.08em] text-[#2573E2] uppercase dark:text-[#60A5FA]">
              Core Engineering Capability
            </p>
            <h2 className="mt-1.5 text-[28px] font-bold tracking-tight">{modal.item.title}</h2>
            <p className="mt-2 text-[15.5px] text-[#4B5563] dark:text-slate-300">
              {modal.item.desc}
            </p>
            <ul className="mt-5 space-y-2.5">
              {modal.item.details.map((d) => (
                <li key={d} className="flex items-start gap-2.5 text-[14.5px]">
                  <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-[#22C55E]" />
                  <span>{d}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {modal.kind === "cert" && (
          <div>
            <p className="text-[12px] font-semibold tracking-[0.08em] text-[#2573E2] uppercase dark:text-[#60A5FA]">
              {modal.item.org} · {modal.item.score}
            </p>
            <h2 className="mt-1.5 pr-10 text-[24px] font-bold tracking-tight">
              {modal.item.title}
            </h2>
            <p className="mt-1 text-[14px] text-[#525252] dark:text-slate-400">
              {modal.item.detail}
            </p>
            <div className="mt-5 overflow-hidden rounded-2xl border border-black/10 dark:border-white/10">
              <img
                src={modal.item.image}
                alt={modal.item.title}
                className="max-h-[60vh] w-full object-contain bg-black/5 dark:bg-black/30"
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
