import { useEffect, useId, useRef } from "react";

interface PondRippleCanvasProps {
  dark: boolean;
  variant?: "hero" | "footer";
  contentRef?: React.RefObject<HTMLElement | null>;
  distortMaxScale?: number;
  className?: string;
}

interface Ripple {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  baseAlpha: number;
  lineWidth: number;
  initialSpeed: number;
  waveCount: number;
  seed: number;
}

const MOVE_THROTTLE_MS = 60;
const MIN_MOVE_DIST = 20;
const RING_SEGMENTS = 48;

/**
 * Draws an organic, slightly perturbed circular wavefront so water ripples
 * look fluid rather than rigid geometric circles.
 */
function traceOrganicRing(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  radius: number,
  seed: number,
  wobbleAmp: number
) {
  ctx.beginPath();
  for (let s = 0; s <= RING_SEGMENTS; s++) {
    const a = (s / RING_SEGMENTS) * Math.PI * 2;
    const dr =
      Math.sin(a * 4 + seed) * wobbleAmp +
      Math.cos(a * 7 - seed * 1.3) * (wobbleAmp * 0.5);
    const rr = Math.max(1, radius + dr);
    const px = cx + Math.cos(a) * rr;
    const py = cy + Math.sin(a) * rr;
    if (s === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
}

/**
 * Realistic 3D-lit pond-water ripple canvas for Hero & Footer.
 * - Directional sky-light crest (top-left) + deep refraction trough (bottom-right).
 * - Organic perturbed wavefronts + 4-5 capillary wavelets + impact center glint.
 * - Syncs optional SVG displacement filter on foreground text/content.
 */
export function PondRippleCanvas({
  dark,
  variant = "hero",
  contentRef,
  distortMaxScale = 8,
  className = "",
}: PondRippleCanvasProps) {
  const rawId = useId();
  const filterId = `pond-refract-${rawId.replace(/[^a-zA-Z0-9_-]/g, "")}`;
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const turbRef = useRef<SVGFETurbulenceElement | null>(null);
  const dispRef = useRef<SVGFEDisplacementMapElement | null>(null);
  const darkRef = useRef(dark);
  darkRef.current = dark;
  const variantRef = useRef(variant);
  variantRef.current = variant;
  const distortRef = useRef(distortMaxScale);
  distortRef.current = distortMaxScale;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const parent = canvas.parentElement;
    if (!parent) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const nav = navigator as Navigator & {
      connection?: { saveData?: boolean };
    };
    const lowPerfDevice =
      (typeof navigator.hardwareConcurrency === "number" &&
        navigator.hardwareConcurrency <= 2) ||
      Boolean(nav.connection?.saveData);

    const maxRipples = prefersReducedMotion || lowPerfDevice ? 5 : 14;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let dpr = 1;
    const ripples: Ripple[] = [];
    let rafId: number | null = null;
    let lastTime = 0;
    let lastMoveTime = 0;
    let lastMoveX = -9999;
    let lastMoveY = -9999;
    let phase = 0;

    const resize = () => {
      const rect = parent.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const drawFrame = (now: number) => {
      const dt = lastTime ? Math.min((now - lastTime) / 1000, 0.05) : 0.016;
      lastTime = now;
      phase += dt * 2.4;

      ctx.clearRect(0, 0, width, height);

      const isDark = darkRef.current;
      const isFooterLight = variantRef.current === "footer" && !isDark;

      const glintRgb = isDark
        ? "224, 242, 254"
        : isFooterLight
          ? "255, 255, 255"
          : "255, 255, 255";
      const crestRgb = isDark
        ? "147, 197, 253"
        : isFooterLight
          ? "59, 130, 246"
          : "224, 242, 254";
      const troughRgb = isDark
        ? "4, 12, 32"
        : isFooterLight
          ? "30, 64, 175"
          : "15, 45, 115";

      let totalEnergy = 0;

      for (let i = ripples.length - 1; i >= 0; i--) {
        const r = ripples[i];
        const progress = r.radius / r.maxRadius;

        if (progress >= 1) {
          ripples.splice(i, 1);
          continue;
        }

        const currentSpeed = r.initialSpeed * (1 - progress * 0.45);
        r.radius += currentSpeed * dt;

        const fade = Math.pow(1 - progress, 1.6);
        const alpha = r.baseAlpha * fade;
        totalEnergy += alpha;

        // Impact center glint right after drop hits
        if (progress < 0.22) {
          const splashFade = 1 - progress / 0.22;
          const splashR = 4 + progress * 48;
          const splashGrad = ctx.createRadialGradient(
            r.x,
            r.y,
            0,
            r.x,
            r.y,
            splashR
          );
          splashGrad.addColorStop(
            0,
            `rgba(${glintRgb}, ${(alpha * splashFade * 0.65).toFixed(3)})`
          );
          splashGrad.addColorStop(1, `rgba(${glintRgb}, 0)`);
          ctx.beginPath();
          ctx.arc(r.x, r.y, splashR, 0, Math.PI * 2);
          ctx.fillStyle = splashGrad;
          ctx.fill();
        }

        // Soft refractive wave band around primary crest
        const bandInner = Math.max(0, r.radius - 20);
        const bandOuter = r.radius + 12;
        const bandGrad = ctx.createRadialGradient(
          r.x,
          r.y,
          bandInner,
          r.x,
          r.y,
          bandOuter
        );
        bandGrad.addColorStop(0, `rgba(${troughRgb}, 0)`);
        bandGrad.addColorStop(0.32, `rgba(${troughRgb}, ${(alpha * 0.18).toFixed(3)})`);
        bandGrad.addColorStop(0.66, `rgba(${crestRgb}, ${(alpha * 0.3).toFixed(3)})`);
        bandGrad.addColorStop(1, `rgba(${crestRgb}, 0)`);

        ctx.beginPath();
        ctx.arc(r.x, r.y, bandOuter, 0, Math.PI * 2);
        ctx.fillStyle = bandGrad;
        ctx.fill();

        // Concentric capillary wavelets with 3D directional lighting
        const ratios = [1, 0.78, 0.58, 0.4, 0.25];
        for (let w = 0; w < r.waveCount; w++) {
          const wRadius = r.radius * ratios[w];
          if (wRadius < 8) continue;

          const waveFalloff = Math.pow(0.66, w);
          const wAlpha = alpha * waveFalloff;
          const wWidth = Math.max(
            0.7,
            r.lineWidth * (1 - progress * 0.4) * Math.pow(0.8, w)
          );
          const wobble = Math.min(2.2, 0.8 + progress * 1.4) * Math.pow(0.8, w);

          // 1. Base organic ring
          traceOrganicRing(ctx, r.x, r.y, wRadius, r.seed + w * 1.7, wobble);
          ctx.strokeStyle = `rgba(${crestRgb}, ${(wAlpha * 0.55).toFixed(3)})`;
          ctx.lineWidth = wWidth;
          ctx.stroke();

          // 2. Top-left directional sky-light specular highlight arc
          if (w < 3) {
            ctx.beginPath();
            ctx.arc(
              r.x,
              r.y,
              wRadius,
              -Math.PI * 0.88,
              -Math.PI * 0.12
            );
            ctx.strokeStyle = `rgba(${glintRgb}, ${(wAlpha * 0.85).toFixed(3)})`;
            ctx.lineWidth = wWidth * 1.15;
            ctx.stroke();

            // 3. Bottom-right opposite refraction shadow trough arc
            ctx.beginPath();
            ctx.arc(
              r.x,
              r.y,
              Math.max(2, wRadius - 2.5),
              Math.PI * 0.12,
              Math.PI * 0.88
            );
            ctx.strokeStyle = `rgba(${troughRgb}, ${(wAlpha * 0.34).toFixed(3)})`;
            ctx.lineWidth = wWidth * 1.2;
            ctx.stroke();
          }
        }
      }

      if (contentRef?.current && turbRef.current && dispRef.current) {
        const maxScale = distortRef.current;
        const scale = Math.min(maxScale, totalEnergy * maxScale * 0.55);
        if (scale > 0.15 && ripples.length > 0) {
          const fx = 0.011 + Math.sin(phase * 0.8) * 0.002;
          const fy = 0.022 + Math.cos(phase * 0.95) * 0.003;
          turbRef.current.setAttribute(
            "baseFrequency",
            `${fx.toFixed(4)} ${fy.toFixed(4)}`
          );
          dispRef.current.setAttribute("scale", scale.toFixed(2));
          contentRef.current.style.filter = `url(#${filterId})`;
        } else {
          dispRef.current.setAttribute("scale", "0");
          contentRef.current.style.filter = "";
        }
      }

      if (ripples.length > 0) {
        rafId = requestAnimationFrame(drawFrame);
      } else {
        rafId = null;
        lastTime = 0;
        ctx.clearRect(0, 0, width, height);
        if (contentRef?.current) {
          contentRef.current.style.filter = "";
        }
      }
    };

    const spawnRipple = (
      x: number,
      y: number,
      opts: {
        maxRadius: number;
        baseAlpha: number;
        lineWidth: number;
        initialSpeed: number;
        waveCount: number;
      }
    ) => {
      if (ripples.length >= maxRipples) {
        ripples.shift();
      }
      ripples.push({
        x,
        y,
        radius: 8,
        maxRadius: opts.maxRadius,
        baseAlpha: opts.baseAlpha,
        lineWidth: opts.lineWidth,
        initialSpeed: opts.initialSpeed,
        waveCount: opts.waveCount,
        seed: Math.random() * Math.PI * 2,
      });

      if (rafId === null) {
        lastTime = 0;
        rafId = requestAnimationFrame(drawFrame);
      }
    };

    const toLocalCoords = (clientX: number, clientY: number) => {
      const rect = canvas.getBoundingClientRect();
      return {
        x: clientX - rect.left,
        y: clientY - rect.top,
      };
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      if (prefersReducedMotion || lowPerfDevice) return;

      const now = performance.now();
      if (now - lastMoveTime < MOVE_THROTTLE_MS) return;

      const { x, y } = toLocalCoords(e.clientX, e.clientY);
      const dist = Math.hypot(x - lastMoveX, y - lastMoveY);
      if (dist < MIN_MOVE_DIST) return;

      lastMoveTime = now;
      lastMoveX = x;
      lastMoveY = y;

      spawnRipple(x, y, {
        maxRadius: 210 + Math.random() * 55,
        baseAlpha: 0.56,
        lineWidth: 2.2,
        initialSpeed: 108,
        waveCount: 4,
      });
    };

    const onPointerDown = (e: PointerEvent) => {
      const { x, y } = toLocalCoords(e.clientX, e.clientY);
      spawnRipple(x, y, {
        maxRadius: 340,
        baseAlpha: 0.78,
        lineWidth: 2.8,
        initialSpeed: 136,
        waveCount: 5,
      });
    };

    resize();

    if (!prefersReducedMotion && width > 40 && height > 40) {
      spawnRipple(width * 0.72, height * 0.48, {
        maxRadius: 280,
        baseAlpha: 0.56,
        lineWidth: 2.4,
        initialSpeed: 112,
        waveCount: 4,
      });
    }

    const ro = new ResizeObserver(resize);
    ro.observe(parent);
    window.addEventListener("resize", resize);
    parent.addEventListener("pointermove", onPointerMove, { passive: true });
    parent.addEventListener("pointerdown", onPointerDown, { passive: true });

    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      ro.disconnect();
      window.removeEventListener("resize", resize);
      parent.removeEventListener("pointermove", onPointerMove);
      parent.removeEventListener("pointerdown", onPointerDown);
    };
  }, [contentRef, filterId]);

  return (
    <>
      <svg
        className="pointer-events-none fixed -left-[9999px] size-px opacity-0"
        aria-hidden="true"
      >
        <defs>
          <filter
            id={filterId}
            x="-5%"
            y="-5%"
            width="110%"
            height="110%"
            colorInterpolationFilters="sRGB"
          >
            <feTurbulence
              ref={turbRef}
              type="fractalNoise"
              baseFrequency="0.011 0.022"
              numOctaves="2"
              seed="9"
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
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 z-20 size-full ${className}`}
      />
    </>
  );
}
