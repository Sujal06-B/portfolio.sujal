import { useRef, useState } from "react";
import {
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  CheckCircle2,
  ServerCog,
  Terminal,
  Trophy,
} from "lucide-react";
import { FollowText } from "@/src/components/FollowText";
import type { HobbyItem, Lang } from "@/src/data/site-data";

interface HonorsBookProps {
  items: HobbyItem[];
  title: string;
  lang: Lang;
  onSelectHobby: (hobby: HobbyItem) => void;
}

function getHobbyIcon(id: string) {
  switch (id) {
    case "web-design-champ":
      return Trophy;
    case "ai-research":
      return BookOpen;
    case "devops-bootcamp":
      return ServerCog;
    default:
      return Terminal;
  }
}

interface BookPageProps {
  item: HobbyItem;
  index: number;
  total: number;
  lang: Lang;
  progress: MotionValue<number>;
  onSelectHobby: (hobby: HobbyItem) => void;
}

function BookPage({
  item,
  index,
  total,
  lang,
  progress,
  onSelectHobby,
}: BookPageProps) {
  const isLast = index === total - 1;
  const segment = 1 / Math.max(1, total - 1);
  const start = index * segment;
  const end = Math.min(1, start + segment);

  const rotateY = useTransform(
    progress,
    isLast ? [0, 1] : [start, end],
    isLast ? [0, 0] : [0, -180]
  );

  // Page shadow peaks mid-turn (90deg)
  const shadowOpacity = useTransform(
    progress,
    isLast ? [0, 1] : [start, (start + end) / 2, end],
    isLast ? [0, 0] : [0, 0.22, 0]
  );

  // Stack order flips at 90deg so turned pages rest cleanly on the left stack
  const zIndex = useTransform(progress, (v) => {
    if (isLast) return 1;
    const mid = (start + end) / 2;
    return v < mid ? total - index : index + 1;
  });

  const Icon = getHobbyIcon(item.id);

  return (
    <motion.div
      style={{
        rotateY,
        zIndex,
        transformOrigin: "left center",
        transformStyle: "preserve-3d",
      }}
      className="absolute inset-0 will-change-transform"
    >
      {/* Front of Page */}
      <div
        style={{ backfaceVisibility: "hidden" }}
        className="absolute inset-0 flex flex-col justify-between overflow-hidden rounded-r-[22px] border border-black/10 bg-gradient-to-br from-white via-[#F8FAFC] to-[#EEF5FF] p-6 shadow-[0_20px_50px_-20px_rgba(15,35,75,0.22)] sm:p-8 dark:border-white/12 dark:from-[#151B27] dark:via-[#141A26] dark:to-[#182640] dark:shadow-[0_24px_55px_-20px_rgba(0,0,0,0.65)]"
      >
        {/* Spine crease shadow */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-y-0 left-0 w-7 bg-gradient-to-r from-black/8 via-black/3 to-transparent dark:from-black/45 dark:via-black/15"
        />

        {/* Top header */}
        <div className="relative z-10 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="grid size-10 shrink-0 place-items-center rounded-xl border border-[#2573E2]/20 bg-[#EEF5FF] text-[#2573E2] dark:border-[#60A5FA]/25 dark:bg-[#1A2942] dark:text-[#60A5FA]">
              <Icon className="size-5" />
            </span>
            <span className="text-[12px] font-semibold tracking-[0.06em] text-[#2573E2] uppercase dark:text-[#60A5FA]">
              {item.subtitle}
            </span>
          </div>
          <span className="font-mono text-[12px] font-semibold text-[#64748B] dark:text-slate-400">
            0{index + 1} / 0{total}
          </span>
        </div>

        {/* Main page content */}
        <div className="relative z-10 my-auto py-3">
          <h3 className="text-[22px] leading-tight font-bold tracking-[-0.02em] text-[#111111] sm:text-[26px] dark:text-white">
            {lang === "ja" ? item.titleJa : item.title}
          </h3>
          <p className="mt-3 text-[14.5px] leading-[1.68] text-[#374151] sm:text-[15.5px] dark:text-slate-300">
            {item.story}
          </p>

          <ul className="mt-4 space-y-2">
            {item.highlights.map((h) => (
              <li
                key={h}
                className="flex items-start gap-2.5 text-[13.5px] text-[#374151] dark:text-slate-300"
              >
                <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-[#2573E2] dark:text-[#60A5FA]" />
                <span>{h}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Bottom actions */}
        <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 border-t border-black/8 pt-4 dark:border-white/10">
          <button
            type="button"
            onClick={() => onSelectHobby(item)}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#111111] px-4 py-2 text-[13px] font-medium text-white transition-colors hover:bg-[#2573E2] dark:bg-white dark:text-[#111111] dark:hover:bg-[#60A5FA]"
          >
            <span>{lang === "ja" ? "詳細を見る" : "Open details"}</span>
            <ArrowUpRight className="size-3.5" />
          </button>

          <a
            href={item.externalUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[13px] font-semibold text-[#2573E2] underline-offset-4 hover:underline dark:text-[#60A5FA]"
          >
            {item.externalLabel}
          </a>
        </div>

        {/* Mid-turn dynamic paper shadow */}
        <motion.div
          aria-hidden
          style={{ opacity: shadowOpacity }}
          className="pointer-events-none absolute inset-0 bg-black"
        />
      </div>

      {/* Back of Page (visible as page flips past 90deg) */}
      <div
        style={{
          backfaceVisibility: "hidden",
          transform: "rotateY(180deg)",
        }}
        className="absolute inset-0 flex flex-col items-center justify-center rounded-l-[22px] border border-black/10 bg-gradient-to-bl from-[#F8FAFC] to-[#EEF5FF] p-8 text-center dark:border-white/12 dark:from-[#121722] dark:to-[#162338]"
      >
        <div
          aria-hidden
          className="pointer-events-none absolute inset-y-0 right-0 w-7 bg-gradient-to-l from-black/8 via-black/3 to-transparent dark:from-black/45 dark:via-black/15"
        />
        <span className="grid size-14 place-items-center rounded-2xl border border-[#2573E2]/20 bg-white/80 text-[#2573E2] dark:border-[#60A5FA]/20 dark:bg-[#1A2942] dark:text-[#60A5FA]">
          <Icon className="size-6" />
        </span>
        <p className="mt-4 font-mono text-[12px] font-semibold tracking-widest text-[#64748B] uppercase dark:text-slate-400">
          Chapter 0{index + 1}
        </p>
        <p className="mt-1 text-[16px] font-semibold text-[#111111] dark:text-white">
          {lang === "ja" ? item.titleJa : item.title}
        </p>
      </div>
    </motion.div>
  );
}

export function HonorsBook({
  items,
  title,
  lang,
  onSelectHobby,
}: HonorsBookProps) {
  const containerRef = useRef<HTMLElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 150,
    damping: 26,
    mass: 0.45,
  });

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    const idx = Math.min(
      items.length - 1,
      Math.max(0, Math.round(v * (items.length - 1)))
    );
    setActiveIndex(idx);
  });

  const scrollToPage = (targetIdx: number) => {
    const el = containerRef.current;
    if (!el) return;
    const clamped = Math.max(0, Math.min(items.length - 1, targetIdx));
    const rect = el.getBoundingClientRect();
    const top = window.scrollY + rect.top;
    const scrollable = Math.max(1, el.offsetHeight - window.innerHeight);
    const ratio = items.length > 1 ? clamped / (items.length - 1) : 0;
    window.scrollTo({
      top: top + scrollable * ratio,
      behavior: "smooth",
    });
  };

  return (
    <section
      id="hobbies"
      ref={containerRef}
      className="relative mx-auto h-[280vh] w-full max-w-[1380px] px-5 pt-4 pb-16 sm:h-[310vh] sm:px-10 lg:px-14"
    >
      <div className="sticky top-20 flex min-h-[calc(100svh-6rem)] flex-col justify-center py-6">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
          <h2 className="text-[20px] font-semibold tracking-[-0.02em] sm:text-[22px]">
            <FollowText text={title} />
          </h2>
          <span className="text-[13px] font-medium text-[#64748B] dark:text-slate-400">
            {lang === "ja"
              ? "スクロールしてページをめくる"
              : "Scroll to turn pages"}
          </span>
        </div>

        {/* Open 3D Book Spread */}
        <div
          className="relative grid w-full grid-cols-1 gap-4 md:grid-cols-2 md:gap-0"
          style={{ perspective: "1800px" }}
        >
          {/* Left Static Cover / Chapter Index Page */}
          <div className="relative flex min-h-[400px] flex-col justify-between overflow-hidden rounded-[22px] border border-black/10 bg-gradient-to-br from-[#F8FAFC] via-white to-[#EEF5FF] p-6 shadow-[0_20px_50px_-20px_rgba(15,35,75,0.18)] sm:min-h-[450px] sm:p-8 md:rounded-r-none dark:border-white/12 dark:from-[#121722] dark:via-[#141A26] dark:to-[#162338] dark:shadow-[0_24px_55px_-20px_rgba(0,0,0,0.65)]">
            {/* Center book spine shadow */}
            <div
              aria-hidden
              className="pointer-events-none absolute inset-y-0 right-0 hidden w-8 bg-gradient-to-l from-black/10 via-black/4 to-transparent md:block dark:from-black/50 dark:via-black/20"
            />

            <div>
              <p className="text-[12px] font-semibold tracking-[0.08em] text-[#2573E2] uppercase dark:text-[#60A5FA]">
                {lang === "ja" ? "ポートフォリオ記録" : "Milestone Ledger"}
              </p>
              <h3 className="mt-2 text-[24px] leading-tight font-bold tracking-[-0.02em] text-[#111111] sm:text-[28px] dark:text-white">
                <FollowText
                  text={
                    lang === "ja"
                      ? "受賞歴・研究・認定資格"
                      : "Honors, Research & Certifications"
                  }
                />
              </h3>
              <p className="mt-2 text-[14px] leading-relaxed text-[#525252] dark:text-slate-400">
                {lang === "ja"
                  ? "スクロールまたはチャプターを選択して各実績をご覧ください。"
                  : "Scroll down to flip through each chapter, or select a chapter below."}
              </p>
            </div>

            {/* Chapter Index List */}
            <ol className="my-5 space-y-2">
              {items.map((item, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => scrollToPage(idx)}
                      className={`flex w-full cursor-pointer items-center justify-between gap-3 rounded-xl px-3.5 py-2.5 text-left text-[13.5px] transition-all ${
                        isActive
                          ? "bg-[#2573E2] font-semibold text-white shadow-sm dark:bg-[#60A5FA] dark:text-[#0B1320]"
                          : "bg-black/[0.035] font-medium text-[#374151] hover:bg-black/[0.07] dark:bg-white/[0.05] dark:text-slate-300 dark:hover:bg-white/[0.1]"
                      }`}
                    >
                      <span className="truncate">
                        0{idx + 1}. {lang === "ja" ? item.titleJa : item.title}
                      </span>
                      <span
                        className={`shrink-0 text-[11.5px] ${
                          isActive
                            ? "text-white/90 dark:text-[#0B1320]/80"
                            : "text-[#64748B] dark:text-slate-400"
                        }`}
                      >
                        {item.subtitle.split("·")[0].trim()}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ol>

            {/* Manual Page Controls */}
            <div className="flex items-center justify-between border-t border-black/8 pt-4 dark:border-white/10">
              <button
                type="button"
                onClick={() => scrollToPage(activeIndex - 1)}
                disabled={activeIndex === 0}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-black/12 px-3.5 py-1.5 text-[12.5px] font-medium text-[#111111] transition-colors hover:border-[#2573E2] disabled:cursor-not-allowed disabled:opacity-35 dark:border-white/15 dark:text-white"
              >
                <ArrowLeft className="size-3.5" />
                <span>{lang === "ja" ? "前へ" : "Prev"}</span>
              </button>

              <span className="font-mono text-[12px] font-semibold text-[#64748B] dark:text-slate-400">
                0{activeIndex + 1} / 0{items.length}
              </span>

              <button
                type="button"
                onClick={() => scrollToPage(activeIndex + 1)}
                disabled={activeIndex === items.length - 1}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-black/12 px-3.5 py-1.5 text-[12.5px] font-medium text-[#111111] transition-colors hover:border-[#2573E2] disabled:cursor-not-allowed disabled:opacity-35 dark:border-white/15 dark:text-white"
              >
                <span>{lang === "ja" ? "次へ" : "Next"}</span>
                <ArrowRight className="size-3.5" />
              </button>
            </div>
          </div>

          {/* Right 3D Turning Pages Stack */}
          <div
            className="relative min-h-[420px] sm:min-h-[450px]"
            style={{ transformStyle: "preserve-3d" }}
          >
            {items.map((item, idx) => (
              <BookPage
                key={item.id}
                item={item}
                index={idx}
                total={items.length}
                lang={lang}
                progress={smoothProgress}
                onSelectHobby={onSelectHobby}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
