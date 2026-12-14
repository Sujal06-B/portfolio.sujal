import { useState } from "react";
import { Globe, MapPin } from "lucide-react";
import { DevOpsIcon } from "@/components/DevOpsIcon";
import {
  ORBIT_TOOLS,
  PROFILE,
  UI_COPY,
  type Lang,
  type OrbitTool,
} from "@/data/site-data";

interface HeroSectionProps {
  lang: Lang;
  onSeeWork: () => void;
  onSelectTool: (tool: OrbitTool) => void;
}

export function HeroSection({
  lang,
  onSeeWork,
  onSelectTool,
}: HeroSectionProps) {
  const [nameTipOpen, setNameTipOpen] = useState(false);
  const [hoveredNode, setHoveredNode] = useState<OrbitTool | null>(null);

  const copy = UI_COPY[lang].hero;
  const innerNodes = ORBIT_TOOLS.filter((n) => n.ring === "inner");
  const outerNodes = ORBIT_TOOLS.filter((n) => n.ring === "outer");

  return (
    <section className="hero-sky-bg relative flex min-h-[100svh] w-full flex-col justify-between overflow-x-clip px-6 pt-28 pb-10 sm:px-12 lg:px-16">
      <div className="mx-auto my-auto grid w-full max-w-[1320px] grid-cols-1 items-center gap-12 py-8 lg:grid-cols-[1.08fr_0.92fr] lg:gap-8">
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
                <strong className="font-bold">{copy.name}</strong>
              </span>
            </button>

            <div
              id="sujal-meaning-tip"
              role="tooltip"
              className={`pointer-events-none absolute -top-20 left-12 z-30 w-max max-w-[280px] rounded-2xl bg-white/95 px-4 py-2.5 text-left text-[#111111] shadow-[0_14px_34px_-10px_rgba(12,34,78,0.35)] backdrop-blur-md transition-all duration-200 dark:bg-[#151C28]/95 dark:text-white ${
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

          {/* Oversized Display Role Lockup (exact reference style: sans + Caveat script) */}
          <div className="mt-2 select-none">
            <div className="text-[clamp(4.4rem,9.2vw,7.6rem)] leading-[0.86] font-normal tracking-[-0.045em] text-white">
              {copy.titleLine1}
            </div>
            <div
              className="mt-1 text-[clamp(2.9rem,5.4vw,4.7rem)] leading-[1.02] font-bold tracking-[-0.01em] text-white"
              style={{ fontFamily: "var(--font-script)" }}
            >
              {copy.titleLine2}
            </div>
          </div>

          <h1 className="mt-5 max-w-[460px] text-[15.5px] leading-[1.58] font-normal text-white/92 sm:text-[17px]">
            {copy.subtitle}
          </h1>

          {/* Hero Action Buttons (exact rounded-[9px] dot buttons from reference) */}
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onSeeWork}
              className="group inline-flex cursor-pointer items-center gap-2.5 rounded-[9px] bg-[#0B1320] px-5 py-3 text-[14.5px] font-medium text-white shadow-[0_10px_25px_-8px_rgba(7,15,32,0.45)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#162238] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <span className="size-1.5 rounded-full bg-white transition-transform duration-200 group-hover:scale-125" />
              <span>{copy.seeWork}</span>
            </button>

            <a
              href={PROFILE.resumeUrl}
              download="Sujal_Bolke_Resume.pdf"
              className="group inline-flex items-center gap-2.5 rounded-[9px] bg-white px-5 py-3 text-[14.5px] font-medium text-[#111111] shadow-[0_10px_25px_-10px_rgba(12,34,78,0.22)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-white/95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B1320]"
            >
              <span className="size-1.5 rounded-full bg-[#111111] transition-transform duration-200 group-hover:scale-125" />
              <span>{copy.downloadResume}</span>
            </a>
          </div>
        </div>

        {/* Right Interactive Orbital Showcase */}
        <div className="relative mx-auto flex aspect-square w-full max-w-[330px] items-center justify-center sm:max-w-[460px] lg:max-w-[510px]">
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
                        onClick={() => onSelectTool(node)}
                        onMouseEnter={() => setHoveredNode(node)}
                        onMouseLeave={() => setHoveredNode(null)}
                        onFocus={() => setHoveredNode(node)}
                        onBlur={() => setHoveredNode(null)}
                        aria-label={`${node.name}: ${node.shortDesc}`}
                        className="group grid size-12 cursor-pointer place-items-center overflow-hidden rounded-[14px] bg-white shadow-[0_12px_28px_-6px_rgba(14,35,75,0.3)] transition-transform duration-200 hover:scale-115 focus-visible:scale-115 focus-visible:outline-2 focus-visible:outline-white sm:size-[54px] dark:bg-[#151C28]"
                      >
                        <DevOpsIcon id={node.id} className="size-7" color={node.color} />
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
                        onClick={() => onSelectTool(node)}
                        onMouseEnter={() => setHoveredNode(node)}
                        onMouseLeave={() => setHoveredNode(null)}
                        onFocus={() => setHoveredNode(node)}
                        onBlur={() => setHoveredNode(null)}
                        aria-label={`${node.name}: ${node.shortDesc}`}
                        className="group grid size-12 cursor-pointer place-items-center overflow-hidden rounded-[14px] bg-white shadow-[0_12px_28px_-6px_rgba(14,35,75,0.32)] transition-transform duration-200 hover:scale-115 focus-visible:scale-115 focus-visible:outline-2 focus-visible:outline-white sm:size-[54px] dark:bg-[#151C28]"
                      >
                        <DevOpsIcon id={node.id} className="size-7" color={node.color} />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Center Avatar */}
          <div className="relative z-10 flex size-24 items-center justify-center sm:size-28">
            <img
              src={`${import.meta.env.BASE_URL}images/site/hero-avatar.webp`}
              alt={PROFILE.name}
              className="size-full object-contain drop-shadow-[0_18px_24px_rgba(15,35,75,0.28)]"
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
                  <span className="text-[11px] font-semibold text-[#2573E2] dark:text-[#60A5FA]">
                    {hoveredNode.badge}
                  </span>
                )}
              </div>
              <p className="mt-1 text-[12.5px] leading-snug text-[#4B5563] dark:text-slate-300">
                {lang === "hi" ? hoveredNode.shortDescHi : hoveredNode.shortDesc}
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Bottom-left Location Strip matching reference */}
      <div className="mx-auto w-full max-w-[1320px] pt-4">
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
