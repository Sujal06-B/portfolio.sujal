import { motion, useReducedMotion } from "framer-motion";

interface MaskedHeadingProps {
  text: string;
  className?: string;
}

const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function MaskedHeading({ text, className = "" }: MaskedHeadingProps) {
  const reduce = useReducedMotion();
  const words = text.split(" ");

  if (reduce) {
    return <h1 className={className}>{text}</h1>;
  }

  return (
    <h1 className={className}>
      {words.map((word, idx) => (
        <span key={`${idx}-${word}`}>
          <span className="inline-block overflow-hidden align-bottom">
            <motion.span
              className="inline-block"
              initial={{ y: "105%", opacity: 0 }}
              animate={{ y: "0%", opacity: 1 }}
              transition={{
                duration: 0.55,
                delay: idx * 0.045,
                ease: EASE_OUT,
              }}
            >
              {word}
            </motion.span>
          </span>
          {idx < words.length - 1 ? " " : null}
        </span>
      ))}
    </h1>
  );
}
