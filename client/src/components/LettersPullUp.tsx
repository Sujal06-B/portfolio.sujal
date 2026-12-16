import { useRef } from "react";
import { motion, useInView } from "motion/react";
import { cn } from "@/lib/utils";

interface LettersPullUpProps {
  text: string;
  className?: string;
  delay?: number;
  stagger?: number;
  immediate?: boolean;
}

const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function LettersPullUp({
  text,
  className = "",
  delay = 0.1,
  stagger = 0.045,
  immediate = false,
}: LettersPullUpProps) {
  const containerRef = useRef<HTMLSpanElement>(null);
  const isInView = useInView(containerRef, { once: true, amount: 0.1 });
  const shouldAnimate = immediate || isInView;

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
                  className="inline-block overflow-hidden px-[0.02em] py-[0.12em]"
                >
                  <motion.span
                    aria-hidden="true"
                    className="inline-block cursor-default will-change-transform"
                    initial={{ y: "110%", opacity: 0 }}
                    animate={
                      shouldAnimate
                        ? { y: "0%", opacity: 1 }
                        : { y: "110%", opacity: 0 }
                    }
                    whileHover={{
                      y: -6,
                      transition: { type: "spring", stiffness: 420, damping: 18 },
                    }}
                    transition={{
                      duration: 0.55,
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
