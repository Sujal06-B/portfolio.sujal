import { useEffect, useRef, useState } from "react";
import { computePupilOffset, type PupilOffset } from "@/src/lib/site-utils";

interface FloatingEyesProps {
  onStartProject: () => void;
  side?: "right" | "left";
}

const MESSAGES = [
  "Hey! Looking for a DevOps / Full-Stack engineer?",
  "Based in Kolhapur, open to India & Remote.",
  "Scroll down or click to connect!",
];

export function FloatingEyes({ onStartProject, side = "right" }: FloatingEyesProps) {
  const widgetRef = useRef<HTMLButtonElement | null>(null);
  const [offset, setOffset] = useState<PupilOffset>({ x: 0, y: 0 });
  const [blinking, setBlinking] = useState(false);
  const [bubbleIdx, setBubbleIdx] = useState<number | null>(null);

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      const el = widgetRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      setOffset(computePupilOffset(e.clientX, e.clientY, cx, cy, 5.5));
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  useEffect(() => {
    const id = window.setInterval(() => {
      setBlinking(true);
      window.setTimeout(() => setBlinking(false), 160);
    }, 4600);
    return () => window.clearInterval(id);
  }, []);

  const handleClick = () => {
    setBubbleIdx((prev) => (prev === null ? 0 : (prev + 1) % MESSAGES.length));
  };

  return (
    <div
      className={`fixed bottom-3.5 z-50 flex flex-col gap-2 ${
        side === "left" ? "left-3.5 items-start" : "right-3.5 items-end"
      }`}
    >
      {bubbleIdx !== null && (
        <div
          role="status"
          className="flex items-center gap-2.5 rounded-2xl bg-[#111111] px-3.5 py-2 text-[13px] font-medium text-white shadow-xl dark:border dark:border-white/15 dark:bg-[#1B2230]"
        >
          <span>{MESSAGES[bubbleIdx]}</span>
          <button
            type="button"
            onClick={() => {
              setBubbleIdx(null);
              onStartProject();
            }}
            className="cursor-pointer rounded-lg bg-[#2573E2] px-2 py-0.5 text-[12px] font-semibold text-white hover:bg-[#1D63C9]"
          >
            Contact
          </button>
          <button
            type="button"
            onClick={() => setBubbleIdx(null)}
            aria-label="Dismiss message"
            className="cursor-pointer text-white/60 hover:text-white"
          >
            ×
          </button>
        </div>
      )}

      <button
        ref={widgetRef}
        type="button"
        onClick={handleClick}
        aria-label="Interactive eyes mascot"
        className="group flex size-[62px] cursor-pointer items-center justify-center gap-[4px] rounded-[18px] bg-[#090B10] shadow-[0_14px_30px_-8px_rgba(0,0,0,0.45)] transition-transform duration-200 hover:scale-105 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2573E2] sm:size-[68px] dark:border dark:border-white/15"
      >
        {[0, 1].map((eye) => (
          <span
            key={eye}
            className="relative grid size-[24px] place-items-center overflow-hidden rounded-full bg-white transition-transform duration-100 sm:size-[26px]"
            style={{ transform: blinking ? "scaleY(0.12)" : "scaleY(1)" }}
          >
            <span
              className="block size-[11px] rounded-full bg-[#090B10] transition-transform duration-75"
              style={{
                transform: `translate(${offset.x}px, ${offset.y}px)`,
              }}
            />
          </span>
        ))}
      </button>
    </div>
  );
}
