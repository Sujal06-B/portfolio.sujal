import { useRef, useState } from "react";
import { Download, Globe, MapPin } from "lucide-react";
import { GlassButton } from "@/src/components/Glassmorphism";
import { LettersPullUp } from "@/src/components/LettersPullUp";
import { PondRippleCanvas } from "@/src/components/PondRippleCanvas";
import {
  APPS_LIST,
  UI_COPY,
  type AppItem,
  type HobbyItem,
  type Lang,
} from "@/src/data/site-data";

interface HeroSectionProps {
  lang: Lang;
  dark: boolean;
  onSeeWork: () => void;
  onFreeReview: () => void;
  onSelectApp: (app: AppItem) => void;
  onSelectHobby: (hobby: HobbyItem) => void;
}

interface OrbitNode {
  id: string;
  name: string;
  desc: string;
  icon: string;
  ring: "inner" | "outer";
  angleDeg: number;
  badge?: string;
  onClick: () => void;
}

export function HeroSection({
  lang,
  dark,
  onSeeWork,
  onFreeReview,
  onSelectApp,
  onSelectHobby: _onSelectHobby,
}: HeroSectionProps) {
  const [nameTipOpen, setNameTipOpen] = useState(false);
  const [hoveredNode, setHoveredNode] = useState<OrbitNode | null>(null);
  const orbitStageRef = useRef<HTMLDivElement | null>(null);
  const heroContentRef = useRef<HTMLDivElement | null>(null);

  const handleHeroPointerMove = (e: React.PointerEvent<HTMLElement>) => {
    const stage = orbitStageRef.current;
    if (!stage) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    stage.style.transform = `translate3d(${(nx * 14).toFixed(1)}px, ${(ny * 14).toFixed(1)}px, 0)`;
  };

  const handleHeroPointerLeave = () => {
    if (orbitStageRef.current) {
      orbitStageRef.current.style.transform = "translate3d(0px, 0px, 0)";
    }
  };

  const copy = UI_COPY[lang].hero;

  const orbitNodes: OrbitNode[] = APPS_LIST.map((app) => ({
    id: app.id,
    name: app.name,
    desc: lang === "ja" ? app.shortDescJa : app.shortDesc,
    icon: app.icon,
    ring: app.orbitRing ?? "inner",
    angleDeg: app.orbitAngle ?? 0,
    badge: app.status,
    onClick: () => onSelectApp(app),
  }));

  const innerNodes = orbitNodes.filter((n) => n.ring === "inner");
  const outerNodes = orbitNodes.filter((n) => n.ring === "outer");

  return (
    <section
      id="hero-section"
      onPointerMove={handleHeroPointerMove}
      onPointerLeave={handleHeroPointerLeave}
      className="hero-sky-bg relative flex min-h-[100svh] w-full flex-col justify-between overflow-hidden px-6 pt-28 pb-10 sm:px-12 lg:px-16"
    >
      <PondRippleCanvas
        dark={dark}
        contentRef={heroContentRef}
        distortMaxScale={6}
      />
      <div
        ref={heroContentRef}
        className="relative z-10 mx-auto my-auto grid w-full max-w-[1320px] grid-cols-1 items-center gap-12 py-8 lg:grid-cols-[1.08fr_0.92fr] lg:gap-8"
      >
        {/* Left Typographic Column */}
        <div className="relative z-10 max-w-[600px]">
          <div className="relative inline-block">
            <button
              type="button"
              onMouseEnter={() => setNameTipOpen(true)}
              onMouseLeave={() => setNameTipOpen(false)}
              onFocus={() => setNameTipOpen(true)}
              onBlur={() => setNameTipOpen(false)}
              onClick={() => setNameTipOpen((v) => !v)}
              className="group inline-flex cursor-pointer items-center gap-2 text-[22px] font-normal text-white/95 sm:text-[26px]"
              aria-describedby="sujal-meaning-tip"
            >
              <span aria-hidden className="inline-block transition-transform duration-300 group-hover:rotate-12">
                👋
              </span>
              <span>
                {copy.greetingPrefix}{" "}
                <strong className="font-bold">
                  {copy.name}
                </strong>
              </span>
            </button>

            {/* Role Tooltip */}
            <div
              id="sujal-meaning-tip"
              role="tooltip"
              className={`pointer-events-none absolute -top-20 left-12 z-30 w-max max-w-[260px] rounded-2xl bg-white/95 px-4 py-2.5 text-left text-[#111111] shadow-[0_14px_34px_-10px_rgba(12,34,78,0.35)] backdrop-blur-md transition-all duration-200 dark:bg-[#151C28]/95 dark:text-white ${
                nameTipOpen ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"
              }`}
            >
              <div className="text-[16px] font-bold text-[#2573E2] dark:text-[#60A5FA]">
                {copy.tooltipHindi}
              </div>
              <div className="text-[12.5px] leading-snug text-[#374151] dark:text-slate-300">
                {copy.tooltipTextStart}
                <em className="font-semibold text-[#111111] not-italic dark:text-white">
                  {copy.tooltipSky}
                </em>
                {copy.tooltipTextEnd}
              </div>
            </div>
          </div>

          {/* Oversized Display Role Lockup */}
          <div className="mt-2 select-none">
            <div className="text-[clamp(4.4rem,9.2vw,7.6rem)] leading-[0.86] font-normal tracking-[-0.045em] text-white">
              <LettersPullUp
                key={`top-${lang}`}
                text={copy.roleTop}
                delay={0.05}
                stagger={0.025}
                immediate
              />
            </div>
            <div
              className="mt-1 text-[clamp(2.9rem,5.4vw,4.7rem)] leading-[1.02] font-bold tracking-[-0.01em] text-white"
              style={{ fontFamily: "var(--font-script)" }}
            >
              <LettersPullUp
                key={`script-${lang}`}
                text={copy.roleScript}
                delay={0.32}
                stagger={0.022}
                immediate
              />
            </div>
          </div>

          <h1 className="mt-5 max-w-[440px] text-[15.5px] leading-[1.58] font-normal text-white/92 sm:text-[17px]">
            {copy.subhead}
          </h1>

          {/* Hero Action Buttons */}
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <GlassButton
              variant="dark"
              borderRadius="14px"
              onClick={onSeeWork}
              className="group gap-2.5 px-5 py-3 text-[14.5px] font-medium text-white"
            >
              <span className="size-1.5 rounded-full bg-white transition-transform duration-200 group-hover:scale-125" />
              <span>{copy.ctaWork}</span>
            </GlassButton>

            <GlassButton
              variant="light"
              borderRadius="14px"
              onClick={onFreeReview}
              className="group gap-2.5 px-5 py-3 text-[14.5px] font-medium text-[#111111] dark:text-white"
            >
              <span className="size-1.5 rounded-full bg-[#111111] transition-transform duration-200 group-hover:scale-125 dark:bg-white" />
              <span>{copy.ctaReview}</span>
            </GlassButton>

            <GlassButton
              variant="light"
              borderRadius="14px"
              href={`${import.meta.env.BASE_URL}Sujal_Resume.pdf`}
              download="Sujal_Bolke_Resume.pdf"
              className="group gap-2 px-4 py-3 text-[14.5px] font-medium text-[#111111] dark:text-white"
            >
              <Download className="size-4 transition-transform duration-200 group-hover:translate-y-0.5" />
              <span>{copy.ctaResume}</span>
            </GlassButton>
          </div>
        </div>

        {/* Right Interactive Orbital Showcase */}
        <div
          id="orbit-stage"
          ref={orbitStageRef}
          className="relative mx-auto flex aspect-square w-full max-w-[330px] items-center justify-center transition-transform duration-300 ease-out will-change-transform sm:max-w-[460px] lg:max-w-[510px]"
        >
          {/* Outer Orbital Ring */}
          <div
            className={`absolute inset-[4%] rounded-full border border-[#1E5BB8]/18 dark:border-white/15 ${
              hoveredNode ? "orbit-paused" : ""
            }`}
          >
            <div className="orbit-outer relative size-full">
              {outerNodes.map((node) => {
                const rad = (node.angleDeg * Math.PI) / 180;
                const leftPct = 50 + 50 * Math.cos(rad);
                const topPct = 50 + 50 * Math.sin(rad);
                return (
                  <div
                    key={node.id}
                    className="absolute -translate-x-1/2 -translate-y-1/2"
                    style={{ left: `${leftPct}%`, top: `${topPct}%` }}
                  >
                    <div className="orbit-outer-counter">
                      <button
                        type="button"
                        onClick={node.onClick}
                        onMouseEnter={() => setHoveredNode(node)}
                        onMouseLeave={() => setHoveredNode(null)}
                        onFocus={() => setHoveredNode(node)}
                        onBlur={() => setHoveredNode(null)}
                        aria-label={`${node.name}: ${node.desc}`}
                        className="group grid size-12 cursor-pointer place-items-center overflow-hidden rounded-[14px] bg-white shadow-[0_12px_28px_-6px_rgba(14,35,75,0.3)] transition-transform duration-200 hover:scale-115 focus-visible:scale-115 focus-visible:outline-2 focus-visible:outline-white sm:size-[54px]"
                      >
                        <img
                          src={node.icon}
                          alt={node.name}
                          className={
                            node.id === "youtube"
                              ? "size-8 object-contain"
                              : "size-full object-cover"
                          }
                        />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Inner Orbital Ring */}
          <div
            className={`absolute inset-[21%] rounded-full border border-[#1E5BB8]/20 dark:border-white/15 ${
              hoveredNode ? "orbit-paused" : ""
            }`}
          >
            <div className="orbit-inner relative size-full">
              {innerNodes.map((node) => {
                const rad = (node.angleDeg * Math.PI) / 180;
                const leftPct = 50 + 50 * Math.cos(rad);
                const topPct = 50 + 50 * Math.sin(rad);
                return (
                  <div
                    key={node.id}
                    className="absolute -translate-x-1/2 -translate-y-1/2"
                    style={{ left: `${leftPct}%`, top: `${topPct}%` }}
                  >
                    <div className="orbit-inner-counter">
                      <button
                        type="button"
                        onClick={node.onClick}
                        onMouseEnter={() => setHoveredNode(node)}
                        onMouseLeave={() => setHoveredNode(null)}
                        onFocus={() => setHoveredNode(node)}
                        onBlur={() => setHoveredNode(null)}
                        aria-label={`${node.name}: ${node.desc}`}
                        className="group grid size-12 cursor-pointer place-items-center overflow-hidden rounded-[14px] bg-white shadow-[0_12px_28px_-6px_rgba(14,35,75,0.32)] transition-transform duration-200 hover:scale-115 focus-visible:scale-115 focus-visible:outline-2 focus-visible:outline-white sm:size-[54px]"
                      >
                        <img
                          src={node.icon}
                          alt={node.name}
                          className="size-full object-cover"
                        />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Center Avatar */}
          <div className="relative z-10 flex size-24 items-center justify-center overflow-hidden rounded-full border-2 border-white/80 shadow-[0_18px_24px_rgba(15,35,75,0.28)] sm:size-28">
            <img
              src={`${import.meta.env.BASE_URL}images/site/sujal-avatar.jpg`}
              alt="Sujal N. Bolke"
              className="size-full object-cover object-top"
            />
          </div>

          {/* Active Orbit Node Info Card */}
          {hoveredNode && (
            <div
              role="status"
              className="pointer-events-none absolute -bottom-3 left-1/2 z-30 w-[265px] -translate-x-1/2 rounded-2xl bg-white/95 px-4 py-3 text-left shadow-[0_20px_44px_-12px_rgba(10,25,60,0.35)] backdrop-blur-md dark:border dark:border-white/10 dark:bg-[#161D29]/95"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-[14px] font-bold text-[#111111] dark:text-white">
                  {hoveredNode.name}
                </span>
                {hoveredNode.badge && (
                  <span className="text-[11px] font-semibold text-[#DC2626]">
                    {hoveredNode.badge}
                  </span>
                )}
              </div>
              <p className="mt-1 text-[12.5px] leading-snug text-[#4B5563] dark:text-slate-300">
                {hoveredNode.desc}
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Bottom-left Location Strip */}
      <div className="relative z-10 mx-auto w-full max-w-[1320px] pt-4">
        <div className="flex flex-col gap-1 text-[12px] font-semibold tracking-[0.06em] uppercase sm:text-[13px]">
          <div className="flex items-center gap-1.5 text-[#64748B] dark:text-slate-400">
            <span>{copy.basedIn}</span>
            <MapPin className="size-3.5 text-[#111111] dark:text-white" strokeWidth={2.3} />
            <span className="text-[#111111] dark:text-white">{copy.location}</span>
          </div>
          <div className="flex items-center gap-1.5 text-[#64748B] dark:text-slate-400">
            <Globe className="size-3.5" strokeWidth={2} />
            <span>{copy.workingGlobally}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
