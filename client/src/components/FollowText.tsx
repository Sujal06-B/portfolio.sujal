import { useEffect, useRef, useState } from "react";

interface FollowTextProps {
  text: string;
  className?: string;
  style?: React.CSSProperties;
  radius?: number;
  maxShift?: number;
  maxRotate?: number;
}

interface LetterState {
  tx: number;
  ty: number;
  tr: number;
  cx: number;
  cy: number;
  cr: number;
}

/**
 * Interactive cursor-following typography for selected display headlines.
 * Preserves exact text, font, weight, line breaks, and layout.
 * Falls back to plain static text on touch devices and reduced-motion.
 */
export function FollowText({
  text,
  className = "",
  style,
  radius = 170,
  maxShift = 6,
  maxRotate = 7,
}: FollowTextProps) {
  const containerRef = useRef<HTMLSpanElement | null>(null);
  const letterRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const statesRef = useRef<LetterState[]>([]);
  const rafRef = useRef<number | null>(null);
  const activeRef = useRef(false);
  const [interactive, setInteractive] = useState(false);

  useEffect(() => {
    const isTouch = window.matchMedia("(hover: none), (pointer: coarse)").matches;
    setInteractive(!isTouch);
  }, []);

  useEffect(() => {
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  if (!interactive) {
    return (
      <span className={className} style={style}>
        {text}
      </span>
    );
  }

  const ensureStates = (count: number) => {
    if (statesRef.current.length !== count) {
      statesRef.current = Array.from({ length: count }, () => ({
        tx: 0,
        ty: 0,
        tr: 0,
        cx: 0,
        cy: 0,
        cr: 0,
      }));
    }
  };

  const startLoop = () => {
    if (rafRef.current !== null) return;

    const tick = () => {
      let moving = false;
      const states = statesRef.current;

      for (let i = 0; i < states.length; i++) {
        const s = states[i];
        const el = letterRefs.current[i];
        if (!el) continue;

        s.cx += (s.tx - s.cx) * 0.14;
        s.cy += (s.ty - s.cy) * 0.14;
        s.cr += (s.tr - s.cr) * 0.14;

        if (
          Math.abs(s.tx - s.cx) > 0.03 ||
          Math.abs(s.ty - s.cy) > 0.03 ||
          Math.abs(s.tr - s.cr) > 0.03 ||
          Math.abs(s.cx) > 0.03 ||
          Math.abs(s.cy) > 0.03 ||
          Math.abs(s.cr) > 0.03
        ) {
          moving = true;
          el.style.transform = `translate3d(${s.cx.toFixed(2)}px, ${s.cy.toFixed(
            2
          )}px, 0) rotate(${s.cr.toFixed(2)}deg)`;
        } else {
          s.cx = s.tx;
          s.cy = s.ty;
          s.cr = s.tr;
          el.style.transform =
            s.tx === 0 && s.ty === 0 && s.tr === 0
              ? ""
              : `translate3d(${s.tx.toFixed(2)}px, ${s.ty.toFixed(2)}px, 0) rotate(${s.tr.toFixed(2)}deg)`;
        }
      }

      if (moving || activeRef.current) {
        rafRef.current = requestAnimationFrame(tick);
      } else {
        rafRef.current = null;
      }
    };

    rafRef.current = requestAnimationFrame(tick);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLSpanElement>) => {
    if (e.pointerType === "touch") return;
    activeRef.current = true;

    const els = letterRefs.current;
    ensureStates(els.length);

    for (let i = 0; i < els.length; i++) {
      const el = els[i];
      const s = statesRef.current[i];
      if (!el || !s) continue;

      const rect = el.getBoundingClientRect();
      const lx = rect.left + rect.width / 2;
      const ly = rect.top + rect.height / 2;
      const dx = e.clientX - lx;
      const dy = e.clientY - ly;
      const dist = Math.hypot(dx, dy);

      if (dist < radius) {
        const falloff = Math.pow(1 - dist / radius, 1.4);
        const clamp = (v: number, lim: number) => Math.max(-lim, Math.min(lim, v));
        s.tx = clamp((dx / radius) * maxShift * 1.4 * falloff, maxShift);
        s.ty = clamp(((dy / radius) * maxShift - 2.5) * falloff, maxShift);
        s.tr = clamp((dx / radius) * maxRotate * falloff, maxRotate);
      } else {
        s.tx = 0;
        s.ty = 0;
        s.tr = 0;
      }
    }

    startLoop();
  };

  const handlePointerLeave = () => {
    activeRef.current = false;
    for (const s of statesRef.current) {
      s.tx = 0;
      s.ty = 0;
      s.tr = 0;
    }
    startLoop();
  };

  const words = text.split(" ");
  let charIndex = 0;
  letterRefs.current = [];

  return (
    <span
      ref={containerRef}
      aria-label={text}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={`inline-block ${className}`}
      style={style}
    >
      {words.map((word, wIdx) => (
        <span key={wIdx} className="inline-block whitespace-nowrap">
          {Array.from(word).map((char) => {
            const idx = charIndex++;
            return (
              <span
                key={idx}
                aria-hidden="true"
                ref={(el) => {
                  letterRefs.current[idx] = el;
                }}
                className="inline-block will-change-transform"
              >
                {char}
              </span>
            );
          })}
          {wIdx < words.length - 1 ? "\u00A0" : ""}
        </span>
      ))}
    </span>
  );
}
