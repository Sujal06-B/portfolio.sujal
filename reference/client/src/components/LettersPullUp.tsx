import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

interface LettersPullUpProps {
  text: string;
  className?: string;
  delay?: number;
  stagger?: number;
  immediate?: boolean;
}

const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];

/**
 * Expert LettersPullUp:
 * - Splits into words first so lines wrap cleanly without breaking mid-word.
 * - Clips each letter inside an overflow-hidden span for a crisp masked pull-up.
 * - Supports immediate mount animation for above-the-fold heroes or InView for lower sections.
 */
export function LettersPullUp({
  text,
  className = "",
  delay = 0,
  stagger = 0.026,
  immediate = false,
}: LettersPullUpProps) {
  const containerRef = useRef<HTMLSpanElement>(null);
  const isInView = useInView(containerRef, { once: true, amount: 0.1 });
  const reduce = useReducedMotion();
  const shouldAnimate = immediate || isInView;

  if (reduce) {
    return <span className={cn("inline-block", className)}>{text}</span>;
  }

  const words = text.split(" ");
  let globalIndex = 0;

  return (
    <span
      ref={containerRef}
      aria-label={text}
      className={cn("inline-flex flex-wrap items-baseline", className)}
    >
      {words.map((word, wordIdx) => {
        const chars = Array.from(word);
        return (
          <span
            key={`${word}-${wordIdx}`}
            className="inline-flex whitespace-nowrap"
          >
            {chars.map((char, charIdx) => {
              const i = globalIndex++;
              return (
                <span
                  key={`${char}-${charIdx}`}
                  className="inline-block overflow-hidden py-[0.04em]"
                >
                  <motion.span
                    aria-hidden="true"
                    className="inline-block will-change-transform"
                    initial={{ y: "105%", opacity: 0 }}
                    animate={
                      shouldAnimate
                        ? { y: "0%", opacity: 1 }
                        : { y: "105%", opacity: 0 }
                    }
                    transition={{
                      duration: 0.52,
                      delay: delay + i * stagger,
                      ease: EASE_OUT,
                    }}
                  >
                    {char}
                  </motion.span>
                </span>
              );
            })}
            {wordIdx < words.length - 1 && (
              <span aria-hidden="true" className="inline-block">
                &nbsp;
              </span>
            )}
          </span>
        );
      })}
    </span>
  );
}
