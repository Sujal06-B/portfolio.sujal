export interface JstTimeParts {
  hours: string;
  minutes: string;
  period: "AM" | "PM";
  formatted: string;
}

/** Formats any Date into Japan Standard Time (Asia/Tokyo) 12-hour clock parts. */
export function formatJstTime(date: Date): JstTimeParts {
  const formatter = new Intl.DateTimeFormat("en-US", {
    timeZone: "Asia/Tokyo",
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  });
  const parts = formatter.formatToParts(date);
  const hours = parts.find((p) => p.type === "hour")?.value ?? "12";
  const minutes = parts.find((p) => p.type === "minute")?.value ?? "00";
  const periodRaw = parts.find((p) => p.type === "dayPeriod")?.value ?? "AM";
  const period: "AM" | "PM" = periodRaw.toUpperCase() === "PM" ? "PM" : "AM";
  return {
    hours,
    minutes,
    period,
    formatted: `${hours}:${minutes} ${period}`,
  };
}

/** Formats any Date into India Standard Time (Asia/Kolkata) 12-hour clock parts. */
export function formatIstTime(date: Date): JstTimeParts {
  const formatter = new Intl.DateTimeFormat("en-US", {
    timeZone: "Asia/Kolkata",
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  });
  const parts = formatter.formatToParts(date);
  const hours = parts.find((p) => p.type === "hour")?.value ?? "12";
  const minutes = parts.find((p) => p.type === "minute")?.value ?? "00";
  const periodRaw = parts.find((p) => p.type === "dayPeriod")?.value ?? "AM";
  const period: "AM" | "PM" = periodRaw.toUpperCase() === "PM" ? "PM" : "AM";
  return {
    hours,
    minutes,
    period,
    formatted: `${hours}:${minutes} ${period}`,
  };
}

export interface PupilOffset {
  x: number;
  y: number;
}

/** Computes constrained pupil offset inside an eye socket given cursor and eye center coordinates. */
export function computePupilOffset(
  cursorX: number,
  cursorY: number,
  eyeCenterX: number,
  eyeCenterY: number,
  maxRadius = 6
): PupilOffset {
  const dx = cursorX - eyeCenterX;
  const dy = cursorY - eyeCenterY;
  const dist = Math.hypot(dx, dy);
  if (dist === 0) return { x: 0, y: 0 };
  const clamped = Math.min(maxRadius, dist / 24);
  return {
    x: Number(((dx / dist) * clamped).toFixed(2)),
    y: Number(((dy / dist) * clamped).toFixed(2)),
  };
}

export type ProjectCategory =
  | "restaurant"
  | "business"
  | "recruitment"
  | "trades"
  | "ecommerce"
  | "app";

export interface CostEstimateInput {
  category: ProjectCategory;
  pages: number;
  bilingual: boolean;
  onlineOrdering: boolean;
  bookingSystem: boolean;
  seoAeoSetup: boolean;
}

export interface CostEstimateResult {
  minUsd: number;
  maxUsd: number;
  weeksMin: number;
  weeksMax: number;
}

const BASE_PRICING: Record<ProjectCategory, { min: number; max: number; weeks: number }> = {
  restaurant: { min: 1800, max: 2800, weeks: 3 },
  business: { min: 1500, max: 2400, weeks: 2 },
  recruitment: { min: 2600, max: 4000, weeks: 4 },
  trades: { min: 1600, max: 2500, weeks: 2 },
  ecommerce: { min: 2800, max: 4500, weeks: 4 },
  app: { min: 4500, max: 7500, weeks: 6 },
};

/** Pure deterministic website/app fixed-quote range estimator for the Toolkit. */
export function estimateProjectCost(input: CostEstimateInput): CostEstimateResult {
  const base = BASE_PRICING[input.category];
  const safePages = Math.max(1, Math.min(30, Math.round(input.pages)));
  const extraPages = Math.max(0, safePages - 4);

  let minUsd = base.min + extraPages * 180;
  let maxUsd = base.max + extraPages * 260;
  let weeksMin = base.weeks;

  if (input.bilingual) {
    minUsd += 650;
    maxUsd += 1100;
    weeksMin += 1;
  }
  if (input.onlineOrdering) {
    minUsd += 1400;
    maxUsd += 2200;
    weeksMin += 2;
  }
  if (input.bookingSystem) {
    minUsd += 550;
    maxUsd += 950;
    weeksMin += 1;
  }
  if (input.seoAeoSetup) {
    minUsd += 400;
    maxUsd += 700;
  }

  return {
    minUsd,
    maxUsd,
    weeksMin,
    weeksMax: weeksMin + 2,
  };
}

export interface FilterablePost {
  id: string;
  title: string;
  excerpt: string;
  category: string;
  tags: string[];
}

/** Filters blog posts by category and free-text query (case-insensitive). */
export function filterBlogPosts<T extends FilterablePost>(
  posts: T[],
  category: string,
  query: string
): T[] {
  const q = query.trim().toLowerCase();
  return posts.filter((post) => {
    const matchesCat = category === "All" || post.category === category;
    if (!matchesCat) return false;
    if (!q) return true;
    return (
      post.title.toLowerCase().includes(q) ||
      post.excerpt.toLowerCase().includes(q) ||
      post.category.toLowerCase().includes(q) ||
      post.tags.some((t) => t.toLowerCase().includes(q))
    );
  });
}
