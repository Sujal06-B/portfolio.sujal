import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { BookOpen, Search, X } from "lucide-react";
import { CERTIFICATIONS, type CertScan } from "@/data/site-data";

const SPINE_STYLES = [
  "bg-gradient-to-br from-[#1E3A8A] via-[#2563EB] to-[#1D4ED8] text-white border-[#60A5FA]/35",
  "bg-gradient-to-br from-[#78350F] via-[#B45309] to-[#92400E] text-white border-[#FBBF24]/35",
  "bg-gradient-to-br from-[#1E293B] via-[#334155] to-[#0F172A] text-white border-slate-400/30",
  "bg-gradient-to-br from-[#064E3B] via-[#047857] to-[#065F46] text-white border-emerald-400/35",
];

interface CredentialShelfBookProps {
  onSelectCert: (cert: CertScan) => void;
}

export function CredentialShelfBook({ onSelectCert }: CredentialShelfBookProps) {
  const featured = CERTIFICATIONS.featured;
  const scans = CERTIFICATIONS.scans;
  const [openId, setOpenId] = useState<string | null>(featured[0]?.id ?? null);
  const reduce = useReducedMotion();

  const activeItem = featured.find((f) => f.id === openId) ?? null;

  const findMatchingScan = (id: string | undefined): CertScan | undefined => {
    if (!id) return undefined;
    if (id === "jsri-paper") return scans.find((s) => s.id === "rice-conf");
    if (id === "technoparv-gold") return scans.find((s) => s.id === "technoparv");
    if (id === "sarathi-diploma") return scans.find((s) => s.id === "deep-diploma");
    return undefined;
  };

  const matchedScan = findMatchingScan(activeItem?.id);

  return (
    <div className="mt-10">
      <div className="mb-4 flex items-center gap-2 text-[11.5px] font-bold tracking-[0.1em] text-[#2573E2] uppercase dark:text-[#60A5FA]">
        <BookOpen className="size-4" aria-hidden="true" />
        <span>Interactive Credential Shelf · Click a spine to open</span>
      </div>

      {/* 4 Book Spines */}
      <div
        role="tablist"
        aria-label="Credential dossier shelf"
        className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4"
      >
        {featured.map((item, idx) => {
          const isOpen = item.id === openId;
          const spinePalette = SPINE_STYLES[idx % SPINE_STYLES.length];
          const year = item.badge.split("·").pop()?.trim() ?? item.badge;

          return (
            <motion.button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={isOpen}
              onClick={() => setOpenId(isOpen ? null : item.id)}
              whileHover={reduce ? undefined : { y: -10, rotateZ: -1.2 }}
              whileTap={reduce ? undefined : { scale: 0.98 }}
              transition={{ type: "spring", stiffness: 320, damping: 24 }}
              className={`relative flex min-h-[172px] cursor-pointer flex-col justify-between rounded-[18px] border p-5 text-left shadow-[0_14px_30px_-14px_rgba(10,18,38,0.45)] transition-shadow focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2573E2] ${spinePalette} ${
                isOpen
                  ? "ring-2 ring-[#2573E2] ring-offset-2 ring-offset-white dark:ring-[#60A5FA] dark:ring-offset-[#0E1015]"
                  : "opacity-92 hover:opacity-100"
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="rounded-full bg-white/15 px-2.5 py-0.5 text-[11px] font-bold tracking-wider uppercase backdrop-blur-xs">
                  {year}
                </span>
                <span
                  aria-hidden
                  className={`size-2 rounded-full transition-transform ${
                    isOpen ? "scale-125 bg-white" : "bg-white/40"
                  }`}
                />
              </div>

              <div>
                <h2 className="text-[16.5px] leading-snug font-semibold tracking-tight">
                  {item.title}
                </h2>
                <p className="mt-1.5 text-[12px] text-white/80">{item.issuer}</p>
              </div>
            </motion.button>
          );
        })}
      </div>

      {/* 3D Flip-Open Dossier Panel */}
      <AnimatePresence mode="wait">
        {activeItem && (
          <motion.div
            key={activeItem.id}
            role="tabpanel"
            initial={reduce ? false : { opacity: 0, rotateX: -14, y: 12 }}
            animate={{ opacity: 1, rotateX: 0, y: 0 }}
            exit={reduce ? undefined : { opacity: 0, rotateX: 10, y: -8 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            style={{ transformPerspective: 900 }}
            className="mt-5 rounded-[22px] border border-black/10 bg-[#F8FAFC] p-6 shadow-[0_20px_48px_-22px_rgba(12,20,38,0.22)] sm:p-8 dark:border-white/12 dark:bg-[#141821]"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="inline-block rounded-full bg-[#1E6DDB]/12 px-3 py-1 text-[11.5px] font-semibold text-[#1E6DDB] dark:bg-[#60A5FA]/15 dark:text-[#60A5FA]">
                  {activeItem.badge}
                </span>
                <h3 className="mt-3 text-[22px] font-semibold tracking-tight text-[#111111] dark:text-white">
                  {activeItem.title}
                </h3>
                <p className="mt-1 text-[14px] font-medium text-[#525252] dark:text-slate-400">
                  {activeItem.issuer}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setOpenId(null)}
                aria-label="Close dossier"
                className="grid size-9 shrink-0 cursor-pointer place-items-center rounded-full border border-black/10 bg-white text-[#525252] transition-colors hover:border-[#2573E2] hover:text-[#111111] dark:border-white/12 dark:bg-[#0E1015] dark:text-slate-400 dark:hover:text-white"
              >
                <X className="size-4" />
              </button>
            </div>

            <p className="mt-4 max-w-[780px] text-[15px] leading-relaxed text-[#374151] dark:text-slate-300">
              {activeItem.detail}
            </p>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-black/8 pt-5 dark:border-white/10">
              <div className="flex flex-wrap gap-2">
                {activeItem.tech.map((t) => (
                  <span
                    key={t}
                    className="rounded-lg border border-black/8 bg-white px-3 py-1 text-[12.5px] font-medium text-[#111111] dark:border-white/10 dark:bg-[#0E1015] dark:text-slate-200"
                  >
                    {t}
                  </span>
                ))}
              </div>

              {matchedScan && (
                <button
                  type="button"
                  onClick={() => onSelectCert(matchedScan)}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#111111] px-4 py-2 text-[13px] font-semibold text-white transition-colors hover:bg-[#2573E2] dark:bg-white dark:text-[#111111] dark:hover:bg-[#60A5FA]"
                >
                  <Search className="size-3.5" aria-hidden="true" />
                  <span>Inspect verified scan</span>
                </button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
