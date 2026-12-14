import { useEffect, useRef, useState } from "react";
import { computePupilOffset, type PupilOffset } from "@/lib/site-utils";

interface FloatingEyesProps {
  onStartProject: () => void;
  side?: "right" | "left";
}

const MESSAGES = [
  "Open to DevOps, Cloud & SRE roles!",
  "MERN Developer -> DevOps Engineer.",
  "Click to connect or say hi!",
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
            className="cursor-pointer rounded-full bg-[#2573E2] px-2.5 py-0.5 text-[11.5px] font-semibold text-white hover:bg-[#3B82F6]"
          >
            Contact
          </button>
        </div>
      )}

      <button
        ref={widgetRef}
        type="button"
        onClick={handleClick}
        aria-label="Interactive eyes — click for status"
        className="flex h-11 cursor-pointer items-center gap-1.5 rounded-full border border-black/10 bg-white/95 px-2.5 shadow-[0_10px_28px_-8px_rgba(12,20,38,0.35)] backdrop-blur-md transition-transform hover:scale-105 dark:border-white/15 dark:bg-[#151C28]/95"
      >
        {[0, 1].map((eye) => (
          <span
            key={eye}
            className="relative grid size-6 place-items-center overflow-hidden rounded-full border border-black/15 bg-white"
          >
            <span
              className="size-3 rounded-full bg-[#111111] transition-transform duration-75"
              style={{
                transform: `translate(${offset.x}px, ${offset.y}px) scaleY(${blinking ? 0.12 : 1})`,
              }}
            />
          </span>
        ))}
      </button>
    </div>
  );
}
