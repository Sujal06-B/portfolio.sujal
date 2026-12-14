import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronDown, ZoomIn } from "lucide-react";
import { CredentialShelfBook } from "@/components/CredentialShelfBook";
import { MaskedHeading } from "@/components/MaskedHeading";
import { CERTIFICATIONS, type CertScan, type Lang } from "@/data/site-data";

interface CertificationsPageProps {
  lang: Lang;
  onSelectCert: (cert: CertScan) => void;
}

export function CertificationsPage({ lang, onSelectCert }: CertificationsPageProps) {
  const [showAll, setShowAll] = useState(false);
  const reduce = useReducedMotion();

  return (
    <div className="w-full bg-white text-[#111111] dark:bg-[#0E1015] dark:text-white">
      <section className="mx-auto w-full max-w-[1260px] px-5 pt-32 pb-20 sm:px-10">
        <p className="text-[13px] font-semibold tracking-[0.08em] text-[#2573E2] uppercase dark:text-[#60A5FA]">
          {lang === "hi" ? "प्रमाणपत्र और सम्मान" : "Certifications & Credentials"}
        </p>
        <MaskedHeading
          text={lang === "hi" ? "सर्टिफिकेशन और शोध" : "Verified training & research"}
          className="mt-2 text-[clamp(2.2rem,5vw,3.8rem)] leading-[1.06] font-semibold tracking-[-0.035em]"
        />
        <p className="mt-3 max-w-[640px] text-[16.5px] leading-relaxed text-[#525252] dark:text-slate-400">
          DevOps engineering bootcamp, peer-reviewed JSRI AI publication, state-level championships, and government skill diplomas.
        </p>

        {/* Interactive 3D Credential Dossier Shelf */}
        <CredentialShelfBook onSelectCert={onSelectCert} />

        {/* Collapsible Drawer for 11 Verified Certificate Scans */}
        <div className="mt-14">
          <button
            type="button"
            aria-expanded={showAll}
            onClick={() => setShowAll((v) => !v)}
            className="inline-flex cursor-pointer items-center gap-2.5 rounded-full border border-black/12 bg-[#F4F6FA] px-5 py-2.5 text-[14px] font-semibold text-[#111111] transition-all hover:border-[#2573E2] hover:bg-white dark:border-white/12 dark:bg-[#141821] dark:text-white dark:hover:border-[#60A5FA]"
          >
            <span>
              {showAll
                ? "Hide verified certificate scans"
                : `View ${CERTIFICATIONS.scans.length} verified certificate & competition scans`}
            </span>
            <ChevronDown
              className={`size-4 transition-transform duration-200 ${
                showAll ? "rotate-180" : ""
              }`}
              aria-hidden="true"
            />
          </button>

          <AnimatePresence initial={false}>
            {showAll && (
              <motion.div
                initial={reduce ? false : { opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={reduce ? undefined : { opacity: 0, height: 0 }}
                transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                className="overflow-hidden"
              >
                <div className="pt-8">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h2 className="text-[20px] font-semibold tracking-tight">
                      Verified certificate &amp; competition scans ({CERTIFICATIONS.scans.length})
                    </h2>
                    <p className="text-[13.5px] text-[#525252] dark:text-slate-400">
                      Click any scan to inspect full resolution.
                    </p>
                  </div>

                  <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {CERTIFICATIONS.scans.map((cert) => (
                      <button
                        key={cert.id}
                        type="button"
                        onClick={() => onSelectCert(cert)}
                        className="group flex cursor-pointer flex-col overflow-hidden rounded-[18px] border border-black/8 bg-[#F8FAFC] text-left transition-all hover:-translate-y-0.5 hover:border-[#2573E2]/45 hover:shadow-md dark:border-white/10 dark:bg-[#141821]"
                      >
                        <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-200 dark:bg-slate-800">
                          <img
                            src={cert.image}
                            alt={cert.title}
                            loading="lazy"
                            className="size-full object-cover transition-transform duration-300 group-hover:scale-105"
                          />
                          <span className="absolute top-3 right-3 grid size-8 place-items-center rounded-full bg-white/90 text-[#111111] opacity-0 shadow-sm transition-opacity group-hover:opacity-100">
                            <ZoomIn className="size-4" />
                          </span>
                        </div>
                        <div className="p-4">
                          <span className="text-[11px] font-bold tracking-wider text-[#2573E2] uppercase dark:text-[#60A5FA]">
                            {cert.score}
                          </span>
                          <h3 className="mt-1 text-[15.5px] font-semibold">{cert.title}</h3>
                          <p className="mt-0.5 text-[13px] text-[#525252] dark:text-slate-400">
                            {cert.org}
                          </p>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>
    </div>
  );
}
