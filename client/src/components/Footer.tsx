import { useRef } from "react";
import { ArrowUpRight, Github, Linkedin, Mail } from "lucide-react";
import { FollowText } from "@/src/components/FollowText";
import { GlassButton } from "@/src/components/Glassmorphism";
import { LiquidWordmark } from "@/src/components/LiquidWordmark";
import { PondRippleCanvas } from "@/src/components/PondRippleCanvas";
import { UI_COPY, type Lang, type RoutePath } from "@/src/data/site-data";

interface FooterProps {
  lang: Lang;
  dark: boolean;
  onNavigate: (route: RoutePath, opts?: { hash?: string; prefill?: string }) => void;
  hideCta?: boolean;
}

export function Footer({ lang, dark, onNavigate, hideCta = false }: FooterProps) {
  const copy = UI_COPY[lang];
  const wordmarkWrapRef = useRef<HTMLDivElement | null>(null);

  return (
    <div className="w-full overflow-hidden bg-white text-[#111111] dark:bg-[#0E1015] dark:text-white">
      {!hideCta && (
        <section className="mx-auto flex w-full max-w-[1320px] flex-col items-start justify-between gap-10 px-6 py-24 sm:px-12 md:flex-row md:items-center lg:px-16 lg:py-28">
          <h2 className="select-none">
            <span className="block text-[clamp(3rem,6.5vw,5.2rem)] leading-[0.95] font-semibold tracking-[-0.04em] text-[#0B1320] dark:text-white">
              <FollowText text={copy.sections.ctaLine1} radius={200} maxShift={6} maxRotate={7} />
            </span>
            <span
              className="mt-1 block text-[clamp(2.8rem,6.2vw,5rem)] leading-[1.02] font-bold text-[#347BE5] sm:pl-12 dark:text-[#60A5FA]"
              style={{ fontFamily: "var(--font-script)" }}
            >
              <FollowText text={copy.sections.ctaLine2} radius={200} maxShift={6} maxRotate={7} />
            </span>
          </h2>

          <div className="transition-transform duration-300 hover:rotate-0 md:-rotate-6">
            <GlassButton
              variant="dark"
              borderRadius="22px"
              onClick={() => onNavigate("/contact")}
              className="group gap-3 px-9 py-6 text-[20px] font-semibold text-white sm:px-11 sm:py-7 sm:text-[22px]"
            >
              <span>{copy.sections.startProject}</span>
              <ArrowUpRight className="size-6 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </GlassButton>
          </div>
        </section>
      )}

      <footer className="border-t border-black/8 pt-10 dark:border-white/10">
        <div className="mx-auto flex w-full max-w-[1320px] flex-col items-center justify-between gap-6 px-6 sm:px-12 md:flex-row lg:px-16">
          <div className="hidden w-[124px] md:block" aria-hidden />

          <ul className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-[13.5px] font-medium text-[#374151] dark:text-slate-300">
            <li>
              <button
                type="button"
                onClick={() => onNavigate("/work")}
                className="cursor-pointer transition-colors hover:text-[#2573E2] dark:hover:text-[#60A5FA]"
              >
                {copy.nav.myWork}
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onNavigate("/contact")}
                className="cursor-pointer transition-colors hover:text-[#2573E2] dark:hover:text-[#60A5FA]"
              >
                {copy.nav.contact}
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onNavigate("/about")}
                className="cursor-pointer transition-colors hover:text-[#2573E2] dark:hover:text-[#60A5FA]"
              >
                {copy.nav.about}
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onNavigate("/blog")}
                className="cursor-pointer transition-colors hover:text-[#2573E2] dark:hover:text-[#60A5FA]"
              >
                {copy.nav.blog}
              </button>
            </li>
            <li>
              <a
                href="https://github.com/Sujal06-B"
                target="_blank"
                rel="noopener noreferrer"
                className="cursor-pointer transition-colors hover:text-[#2573E2] dark:hover:text-[#60A5FA]"
              >
                {copy.footer.restaurantApp}
              </a>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onNavigate("/privacy")}
                className="cursor-pointer transition-colors hover:text-[#2573E2] dark:hover:text-[#60A5FA]"
              >
                {copy.footer.privacy}
              </button>
            </li>
          </ul>

          <ul className="flex items-center gap-2.5">
            <li>
              <a
                href="https://linkedin.com/in/sujalbolke"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="grid size-9 place-items-center rounded-full border border-black/10 text-[#111111] transition-colors hover:border-[#2573E2] hover:text-[#2573E2] dark:border-white/15 dark:text-white dark:hover:border-[#60A5FA] dark:hover:text-[#60A5FA]"
              >
                <Linkedin className="size-4" />
              </a>
            </li>
            <li>
              <a
                href="mailto:bolkesujal@gmail.com"
                aria-label="Email Sujal"
                className="grid size-9 place-items-center rounded-full border border-black/10 text-[#111111] transition-colors hover:border-[#2573E2] hover:text-[#2573E2] dark:border-white/15 dark:text-white dark:hover:border-[#60A5FA] dark:hover:text-[#60A5FA]"
              >
                <Mail className="size-4" />
              </a>
            </li>
            <li>
              <a
                href="https://github.com/Sujal06-B"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="grid size-9 place-items-center rounded-full border border-black/10 text-[#111111] transition-colors hover:border-[#2573E2] hover:text-[#2573E2] dark:border-white/15 dark:text-white dark:hover:border-[#60A5FA] dark:hover:text-[#60A5FA]"
              >
                <Github className="size-4" />
              </a>
            </li>
          </ul>
        </div>

        <div className="mt-6 text-center text-[12.5px] text-[#64748B] dark:text-slate-400">
          <p>{copy.footer.copyright}</p>
          <p className="mt-3 text-[12px] opacity-80">{copy.footer.updated}</p>
        </div>

        {/* Giant Halftone Blue Wordmark on Interactive Pond Ripple Surface */}
        <div
          className={`relative mt-6 w-full overflow-hidden pt-6 pb-4 sm:pb-6 ${
            dark
              ? "bg-gradient-to-b from-[#0E1015] via-[#0F2344] to-[#173666]"
              : "bg-gradient-to-b from-white via-[#EFF6FF] to-[#DBEAFE]"
          }`}
        >
          <PondRippleCanvas
            dark={dark}
            variant="footer"
            contentRef={wordmarkWrapRef}
            distortMaxScale={18}
          />
          <div ref={wordmarkWrapRef} className="relative z-10">
            <LiquidWordmark text="sujal" />
          </div>
        </div>
      </footer>
    </div>
  );
}
