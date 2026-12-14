export interface IstTimeParts {
  formatted: string;
}

/** Formats any Date into India Standard Time (Asia/Kolkata) 12-hour clock parts. */
export function formatIstTime(date: Date): IstTimeParts {
  try {
    const formatted = new Intl.DateTimeFormat("en-IN", {
      timeZone: "Asia/Kolkata",
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    }).format(date);
    return { formatted };
  } catch {
    return { formatted: "IST" };
  }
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
