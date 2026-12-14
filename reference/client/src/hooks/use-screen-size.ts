import { useEffect, useState } from "react";

type Breakpoint = "sm" | "md" | "lg" | "xl" | "2xl";

const BREAKPOINTS: Record<Breakpoint, number> = {
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280,
  "2xl": 1536,
};

export interface ScreenSize {
  width: number;
  height: number;
  lessThan: (bp: Breakpoint) => boolean;
  greaterThan: (bp: Breakpoint) => boolean;
  equals: (bp: Breakpoint) => boolean;
}

export default function useScreenSize(): ScreenSize {
  const [size, setSize] = useState<{ width: number; height: number }>(() => {
    if (typeof window === "undefined") {
      return { width: 1280, height: 800 };
    }
    return { width: window.innerWidth, height: window.innerHeight };
  });

  useEffect(() => {
    const onResize = () => {
      setSize({ width: window.innerWidth, height: window.innerHeight });
    };
    onResize();
    window.addEventListener("resize", onResize, { passive: true });
    return () => window.removeEventListener("resize", onResize);
  }, []);

  return {
    width: size.width,
    height: size.height,
    lessThan: (bp) => size.width < BREAKPOINTS[bp],
    greaterThan: (bp) => size.width >= BREAKPOINTS[bp],
    equals: (bp) => {
      const keys = Object.keys(BREAKPOINTS) as Breakpoint[];
      const idx = keys.indexOf(bp);
      const min = BREAKPOINTS[bp];
      const max = idx < keys.length - 1 ? BREAKPOINTS[keys[idx + 1]] : Infinity;
      return size.width >= min && size.width < max;
    },
  };
}
