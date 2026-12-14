export const DECK_ENTER_SHARE = 0.72;

export const host = (url: string): string =>
  url.replace(/^https?:\/\//, "").replace(/\/$/, "");

export const clamp01 = (v: number): number => Math.min(1, Math.max(0, v));

export const easeOut = (t: number): number => 1 - (1 - t) ** 3;

/** How far card `j` has arrived (0 below the window, 1 landed) at deck progress `v`. */
export function arrived(j: number, v: number, count: number): number {
  if (j <= 0) return 1;
  const span = Math.max(1, count - 1);
  return easeOut(clamp01((v * span - (j - 1)) / DECK_ENTER_SHARE));
}

/** Smooth count of cards currently stacked above card `i`, capped at 3 visible layers. */
export function computeAboveCount(i: number, v: number, count: number): number {
  let n = 0;
  for (let j = i + 1; j < count; j++) {
    n += arrived(j, v, count);
  }
  return Math.min(3, n);
}

export interface CardMetrics {
  ySvh: number;
  rotateX: number;
  scale: number;
  blurPx: number;
  dimOpacity: number;
  stillYSvh: number;
}

/** Computes all 3D stacking card transform metrics for card `i` at scroll progress `v`. */
export function computeCardMetrics(
  i: number,
  v: number,
  count: number
): CardMetrics {
  const a = arrived(i, v, count);
  const above = computeAboveCount(i, v, count);
  return {
    ySvh: (1 - a) * 108 - above * 5,
    rotateX: -(1 - a) * 30 + above * 5,
    scale: 0.9 + 0.1 * a - above * 0.05,
    blurPx: Number(((1 - a) ** 2 * 12 + above * 1.1).toFixed(2)),
    dimOpacity: above * 0.15,
    stillYSvh: a >= 0.5 ? 0 : 110,
  };
}
