import { ArrowUpRight, Download } from "lucide-react";
import { FaGithub, FaInstagram, FaLinkedin } from "react-icons/fa";
import { PROFILE, UI_COPY, type Lang, type RoutePath } from "@/data/site-data";

interface FooterProps {
  lang: Lang;
  onNavigate: (route: RoutePath, opts?: { hash?: string; prefill?: string }) => void;
  hideCta?: boolean;
}

export function Footer({ lang, onNavigate, hideCta = false }: FooterProps) {
  const copy = UI_COPY[lang];

  const links: { label: string; route: RoutePath }[] = [
    { label: copy.nav.home, route: "/" },
    { label: copy.nav.skills, route: "/skills" },
    { label: copy.nav.projects, route: "/projects" },
    { label: copy.nav.certifications, route: "/certifications" },
    { label: copy.nav.openSource, route: "/open-source" },
    { label: copy.nav.experience, route: "/experience" },
    { label: copy.nav.contact, route: "/contact" },
  ];

  return (
    <div className="w-full overflow-hidden bg-white text-[#111111] dark:bg-[#0E1015] dark:text-white">
      {!hideCta && (
        <section className="mx-auto flex w-full max-w-[1320px] flex-col items-start justify-between gap-10 px-6 py-24 sm:px-12 md:flex-row md:items-center lg:px-16 lg:py-28">
          <h2 className="select-none">
            <span className="block text-[clamp(3rem,6.5vw,5.2rem)] leading-[0.95] font-semibold tracking-[-0.04em] text-[#0B1320] dark:text-white">
              {copy.sections.ctaLine1}
            </span>
            <span
              className="mt-1 block text-[clamp(2.8rem,6.2vw,5rem)] leading-[1.02] font-bold text-[#347BE5] sm:pl-12 dark:text-[#60A5FA]"
              style={{ fontFamily: "var(--font-script)" }}
            >
              {copy.sections.ctaLine2}
            </span>
          </h2>

          <button
            type="button"
            onClick={() => onNavigate("/contact")}
            className="group inline-flex cursor-pointer items-center gap-3 rounded-[22px] bg-[#111111] px-9 py-6 text-[20px] font-semibold text-white shadow-[0_24px_45px_-16px_rgba(0,0,0,0.45)] transition-all duration-300 hover:rotate-0 hover:scale-[1.03] hover:bg-[#1E293B] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2573E2] sm:px-11 sm:py-7 sm:text-[22px] md:-rotate-6 dark:bg-white dark:text-[#0B1320] dark:hover:bg-[#E2E8F0]"
          >
            <span>{copy.sections.startProject}</span>
            <ArrowUpRight className="size-6 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>
        </section>
      )}

      <footer className="border-t border-black/8 pt-10 dark:border-white/10">
        <div className="mx-auto flex w-full max-w-[1320px] flex-col items-center justify-between gap-6 px-6 sm:px-12 md:flex-row lg:px-16">
          <a
            href={PROFILE.resumeUrl}
            download="Sujal_Bolke_Resume.pdf"
            className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#2573E2] hover:underline dark:text-[#60A5FA]"
          >
            <Download className="size-3.5" />
            <span>{copy.nav.downloadResume}</span>
          </a>

          <ul className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-[13.5px] font-medium text-[#374151] dark:text-slate-300">
            {links.map((item) => (
              <li key={item.route}>
                <button
                  type="button"
                  onClick={() => onNavigate(item.route)}
                  className="cursor-pointer transition-colors hover:text-[#2573E2] dark:hover:text-[#60A5FA]"
                >
                  {item.label}
                </button>
              </li>
            ))}
            <li>
              <button
                type="button"
                onClick={() => onNavigate("/privacy")}
                className="cursor-pointer transition-colors hover:text-[#2573E2] dark:hover:text-[#60A5FA]"
              >
                Privacy
              </button>
            </li>
          </ul>

          <div className="flex items-center gap-4 text-[#111111] dark:text-white">
            <a href={PROFILE.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="hover:text-[#2573E2] dark:hover:text-[#60A5FA]">
              <FaGithub className="size-4.5" />
            </a>
            <a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="hover:text-[#2573E2] dark:hover:text-[#60A5FA]">
              <FaLinkedin className="size-4.5" />
            </a>
            <a href={PROFILE.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="hover:text-[#2573E2] dark:hover:text-[#60A5FA]">
              <FaInstagram className="size-4.5" />
            </a>
          </div>
        </div>

        {/* Halftone Dot Wordmark */}
        <div className="mt-10 overflow-hidden px-4 pb-6 text-center select-none">
          <div className="halftone-wordmark-text text-[clamp(3.2rem,13vw,11rem)] leading-[0.88] font-black tracking-[-0.04em] uppercase">
            SUJAL BOLKE
          </div>
        </div>
      </footer>
    </div>
  );
}
