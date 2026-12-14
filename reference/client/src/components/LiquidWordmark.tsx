import { useEffect, useId, useRef, useState } from "react";

interface LiquidWordmarkProps {
  text: string;
}

/**
 * Interactive halftone wordmark with real-time SVG fractal turbulence
 * displacement, cursor velocity agitation, and viscous water damping.
 */
export function LiquidWordmark({ text }: LiquidWordmarkProps) {
  const rawId = useId();
  const filterId = `water-ripple-${rawId.replace(/[^a-zA-Z0-9_-]/g, "")}`;

  const containerRef = useRef<HTMLDivElement | null>(null);
  const textRef = useRef<HTMLSpanElement | null>(null);
  const turbRef = useRef<SVGFETurbulenceElement | null>(null);
  const dispRef = useRef<SVGFEDisplacementMapElement | null>(null);
  const [filterActive, setFilterActive] = useState(false);

  const stateRef = useRef({
    hovering: false,
    energy: 0,
    agitation: 0,
    phase: 0,
    targetX: 0,
    targetY: 0,
    curX: 0,
    curY: 0,
    lastClientX: 0,
    lastClientY: 0,
    hasLastPos: false,
    rafId: null as number | null,
  });

  useEffect(() => {
    return () => {
      if (stateRef.current.rafId !== null) {
        cancelAnimationFrame(stateRef.current.rafId);
      }
    };
  }, []);

  const startLoop = () => {
    const s = stateRef.current;
    if (s.rafId !== null) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    setFilterActive(true);

    const tick = () => {
      const targetEnergy = s.hovering ? 1 : 0;
      const easeRate = s.hovering ? 0.085 : 0.032;
      s.energy += (targetEnergy - s.energy) * easeRate;
      s.agitation *= 0.935;
      s.curX += (s.targetX - s.curX) * 0.1;
      s.curY += (s.targetY - s.curY) * 0.1;
      s.phase += 0.032 + s.agitation * 0.045;

      const freqX =
        0.011 + Math.sin(s.phase * 0.75) * 0.0024 + s.agitation * 0.0038;
      const freqY =
        0.026 + Math.cos(s.phase * 0.92) * 0.0042 + s.agitation * 0.0055;
      const scale =
        s.energy * (18 + s.agitation * 26 + Math.sin(s.phase * 1.35) * 4.5);

      if (turbRef.current) {
        turbRef.current.setAttribute(
          "baseFrequency",
          `${freqX.toFixed(4)} ${freqY.toFixed(4)}`
        );
      }
      if (dispRef.current) {
        dispRef.current.setAttribute("scale", scale.toFixed(2));
      }

      if (textRef.current) {
        const rotX = -s.curY * 3.5 * s.energy;
        const rotY = s.curX * 3.5 * s.energy;
        const driftX = s.curX * 10 * s.energy;
        const floatY = Math.sin(s.phase) * 3.5 * s.energy;

        textRef.current.style.transform = `perspective(900px) rotateX(${rotX.toFixed(
          2
        )}deg) rotateY(${rotY.toFixed(2)}deg) translate3d(${driftX.toFixed(
          1
        )}px, ${floatY.toFixed(1)}px, 0)`;

        const bgX =
          s.curX * 16 * s.energy + Math.sin(s.phase * 0.85) * 5 * s.energy;
        const bgY =
          s.curY * 12 * s.energy + Math.cos(s.phase * 0.7) * 4 * s.energy;
        textRef.current.style.backgroundPosition = `${bgX.toFixed(
          1
        )}px ${bgY.toFixed(1)}px`;
      }

      if (!s.hovering && s.energy < 0.003 && s.agitation < 0.003) {
        s.energy = 0;
        s.agitation = 0;
        s.rafId = null;
        if (dispRef.current) dispRef.current.setAttribute("scale", "0");
        if (textRef.current) {
          textRef.current.style.transform = "";
          textRef.current.style.backgroundPosition = "";
        }
        setFilterActive(false);
        return;
      }

      s.rafId = requestAnimationFrame(tick);
    };

    s.rafId = requestAnimationFrame(tick);
  };

  const handlePointerEnter = (e: React.PointerEvent<HTMLDivElement>) => {
    const s = stateRef.current;
    s.hovering = true;
    s.agitation = Math.min(1.2, s.agitation + 0.55);
    s.lastClientX = e.clientX;
    s.lastClientY = e.clientY;
    s.hasLastPos = true;
    startLoop();
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = containerRef.current;
    if (!el) return;
    const s = stateRef.current;
    const rect = el.getBoundingClientRect();
    s.targetX = (e.clientX - rect.left) / rect.width - 0.5;
    s.targetY = (e.clientY - rect.top) / rect.height - 0.5;

    if (s.hasLastPos) {
      const dist = Math.hypot(
        e.clientX - s.lastClientX,
        e.clientY - s.lastClientY
      );
      s.agitation = Math.min(1.35, s.agitation + dist * 0.012);
    }
    s.lastClientX = e.clientX;
    s.lastClientY = e.clientY;
    s.hasLastPos = true;
  };

  const handlePointerLeave = () => {
    const s = stateRef.current;
    s.hovering = false;
    s.hasLastPos = false;
    s.targetX = 0;
    s.targetY = 0;
  };

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      onPointerEnter={handlePointerEnter}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative mt-6 w-full cursor-pointer select-none overflow-hidden pb-6 text-center leading-[1.05] sm:pb-10"
    >
      {/* Hidden SVG water displacement filter */}
      <svg className="pointer-events-none absolute size-0 overflow-hidden" aria-hidden="true">
        <defs>
          <filter
            id={filterId}
            x="-15%"
            y="-20%"
            width="130%"
            height="140%"
            colorInterpolationFilters="sRGB"
          >
            <feTurbulence
              ref={turbRef}
              type="fractalNoise"
              baseFrequency="0.011 0.026"
              numOctaves="2"
              seed="7"
              result="noise"
            />
            <feDisplacementMap
              ref={dispRef}
              in="SourceGraphic"
              in2="noise"
              scale="0"
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>
        </defs>
      </svg>

      <span
        ref={textRef}
        style={{ filter: filterActive ? `url(#${filterId})` : undefined }}
        className="halftone-wordmark-text inline-block text-[clamp(6.5rem,24vw,22rem)] font-extrabold tracking-[-0.04em] lowercase will-change-transform"
      >
        {text}
      </span>
    </div>
  );
}
