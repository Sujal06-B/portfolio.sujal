import { useEffect, useRef, useState } from "react";
import {
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";

const ABOUT_METRICS = [
  { value: "45%", label: "Faster CI/CD Release Cycles" },
  { value: "100%", label: "Docker Dev-to-Prod Parity" },
  { value: "<75MB", label: "Distroless Image Footprint" },
  { value: "90%", label: "Published JSRI AI Accuracy" },
];

const TARGET_ROLES = [
  "DevOps Engineer",
  "Cloud / SRE",
  "Full-Stack MERN",
  "Python / Django",
];

function AnimatedMetric({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const reduce = useReducedMotion();
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    const match = value.match(/^([^0-9]*)(\d+)(.*)$/);
    if (!inView || reduce || !match) {
      setDisplay(value);
      return;
    }

    const prefix = match[1];
    const target = parseInt(match[2], 10);
    const suffix = match[3];
    const duration = 900;
    const start = performance.now();
    let raf = 0;

    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      const current = Math.round(target * eased);
      setDisplay(`${prefix}${current}${suffix}`);
      if (t < 1) {
        raf = requestAnimationFrame(tick);
      }
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, reduce, value]);

  return <span ref={ref}>{display}</span>;
}

function ScrubWord({
  word,
  progress,
  range,
}: {
  word: string;
  progress: MotionValue<number>;
  range: [number, number];
}) {
  const opacity = useTransform(progress, range, [0.24, 1]);
  return (
    <motion.span style={{ opacity }} className="inline-block">
      {word}
    </motion.span>
  );
}

export function ScrollScrubBio({ text }: { text: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 85%", "end 52%"],
  });

  const words = text.split(" ");

  if (reduce) {
    return (
      <p className="mt-3 text-[23px] leading-[1.42] font-normal tracking-[-0.02em] text-[#111111] sm:text-[29px] dark:text-white">
        {text}
      </p>
    );
  }

  return (
    <p
      ref={ref}
      className="mt-3 flex flex-wrap gap-x-[0.26em] text-[23px] leading-[1.42] font-normal tracking-[-0.02em] text-[#111111] sm:text-[29px] dark:text-white"
    >
      {words.map((word, idx) => {
        const start = idx / words.length;
        const end = start + 1 / words.length;
        return (
          <ScrubWord
            key={`${idx}-${word}`}
            word={word}
            progress={scrollYProgress}
            range={[start, end]}
          />
        );
      })}
    </p>
  );
}

export function AboutMetricsLedger() {
  return (
    <div className="mt-7 space-y-5">
      {/* Target Role Pills */}
      <div className="flex flex-wrap items-center gap-2">
        <span className="mr-1 text-[11.5px] font-bold tracking-[0.08em] text-[#64748B] uppercase dark:text-slate-400">
          Open to:
        </span>
        {TARGET_ROLES.map((role) => (
          <span
            key={role}
            className="rounded-full border border-black/10 bg-[#F4F6FA] px-3 py-1 text-[12px] font-semibold text-[#111111] dark:border-white/12 dark:bg-[#141821] dark:text-slate-200"
          >
            {role}
          </span>
        ))}
      </div>

      {/* 4-Cell Animated Metrics Ledger */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {ABOUT_METRICS.map((item) => (
          <div
            key={item.label}
            className="rounded-2xl border border-black/8 bg-[#F8FAFC] px-4 py-3.5 dark:border-white/10 dark:bg-[#141821]"
          >
            <div className="text-[22px] font-bold tracking-tight text-[#1E6DDB] sm:text-[24px] dark:text-[#60A5FA]">
              <AnimatedMetric value={item.value} />
            </div>
            <div className="mt-0.5 text-[12px] leading-snug text-[#525252] dark:text-slate-400">
              {item.label}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
