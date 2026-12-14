import { useEffect, useRef } from "react";

interface InteractiveWaterCanvasProps {
  topColor: string;
  midColor: string;
  bottomColor: string;
  midStop?: number;
  causticStrength?: number;
  className?: string;
}

const SCALE = 3;
const DAMPING = 0.984;

function hexToRgb(hex: string): [number, number, number] {
  const clean = hex.replace("#", "");
  const num = parseInt(clean, 16);
  return [(num >> 16) & 255, (num >> 8) & 255, num & 255];
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

/**
 * Lightweight 60fps 2D height-map water-ripple & specular caustics canvas.
 * Non-blocking (`pointer-events: none`) - attaches listeners to its parent container.
 */
export function InteractiveWaterCanvas({
  topColor,
  midColor,
  bottomColor,
  midStop = 0.58,
  causticStrength = 0.65,
  className = "",
}: InteractiveWaterCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const parent = canvas.parentElement;
    if (!parent) return;

    const ctx = canvas.getContext("2d", { willReadFrequently: false });
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let width = 0;
    let height = 0;
    let current = new Float32Array(0);
    let previous = new Float32Array(0);
    let baseData = new Uint8ClampedArray(0);
    let imageData: ImageData | null = null;

    const topRgb = hexToRgb(topColor);
    const midRgb = hexToRgb(midColor);
    const botRgb = hexToRgb(bottomColor);

    const buildBaseGradient = () => {
      if (width <= 0 || height <= 0) return;
      imageData = ctx.createImageData(width, height);
      baseData = new Uint8ClampedArray(width * height * 4);

      for (let y = 0; y < height; y++) {
        const t = height > 1 ? y / (height - 1) : 0;
        let r: number;
        let g: number;
        let b: number;

        if (t <= midStop) {
          const localT = midStop > 0 ? t / midStop : 0;
          r = lerp(topRgb[0], midRgb[0], localT);
          g = lerp(topRgb[1], midRgb[1], localT);
          b = lerp(topRgb[2], midRgb[2], localT);
        } else {
          const localT = 1 - midStop > 0 ? (t - midStop) / (1 - midStop) : 1;
          r = lerp(midRgb[0], botRgb[0], localT);
          g = lerp(midRgb[1], botRgb[1], localT);
          b = lerp(midRgb[2], botRgb[2], localT);
        }

        const rowOffset = y * width * 4;
        for (let x = 0; x < width; x++) {
          const idx = rowOffset + x * 4;
          baseData[idx] = r;
          baseData[idx + 1] = g;
          baseData[idx + 2] = b;
          baseData[idx + 3] = 255;
        }
      }

      imageData.data.set(baseData);
      ctx.putImageData(imageData, 0, 0);
    };

    const resize = () => {
      const rect = parent.getBoundingClientRect();
      const nextW = Math.max(4, Math.floor(rect.width / SCALE));
      const nextH = Math.max(4, Math.floor(rect.height / SCALE));
      if (nextW === width && nextH === height) return;

      width = nextW;
      height = nextH;
      canvas.width = width;
      canvas.height = height;
      current = new Float32Array(width * height);
      previous = new Float32Array(width * height);
      buildBaseGradient();
    };

    const disturb = (cx: number, cy: number, radius: number, strength: number) => {
      if (width <= 2 || height <= 2) return;
      const rSq = radius * radius;
      const minX = Math.max(1, Math.floor(cx - radius));
      const maxX = Math.min(width - 2, Math.ceil(cx + radius));
      const minY = Math.max(1, Math.floor(cy - radius));
      const maxY = Math.min(height - 2, Math.ceil(cy + radius));

      for (let y = minY; y <= maxY; y++) {
        const dy = y - cy;
        const row = y * width;
        for (let x = minX; x <= maxX; x++) {
          const dx = x - cx;
          const distSq = dx * dx + dy * dy;
          if (distSq < rSq) {
            const falloff = 1 - Math.sqrt(distSq) / radius;
            previous[row + x] += strength * falloff;
          }
        }
      }
    };

    resize();

    if (prefersReducedMotion) {
      const ro = new ResizeObserver(resize);
      ro.observe(parent);
      return () => ro.disconnect();
    }

    let rafId = 0;
    const render = () => {
      if (width > 2 && height > 2 && imageData) {
        for (let y = 1; y < height - 1; y++) {
          const row = y * width;
          for (let x = 1; x < width - 1; x++) {
            const i = row + x;
            const val =
              ((previous[i - 1] +
                previous[i + 1] +
                previous[i - width] +
                previous[i + width]) *
                0.5 -
                current[i]) *
              DAMPING;
            current[i] = val;
          }
        }

        const out = imageData.data;
        out.set(baseData);

        for (let y = 1; y < height - 1; y++) {
          const row = y * width;
          for (let x = 1; x < width - 1; x++) {
            const i = row + x;
            const dx = current[i - 1] - current[i + 1];
            const dy = current[i - width] - current[i + width];
            const shimmer = (dx + dy) * causticStrength;

            if (shimmer > 0.2) {
              const p = i * 4;
              out[p] = baseData[p] + shimmer * 0.9;
              out[p + 1] = baseData[p + 1] + shimmer * 0.98;
              out[p + 2] = baseData[p + 2] + shimmer * 1.1;
            } else if (shimmer < -0.2) {
              const p = i * 4;
              out[p] = baseData[p] + shimmer * 1.15;
              out[p + 1] = baseData[p + 1] + shimmer * 0.85;
              out[p + 2] = baseData[p + 2] + shimmer * 0.35;
            }
          }
        }

        ctx.putImageData(imageData, 0, 0);

        const temp = previous;
        previous = current;
        current = temp;
      }

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);

    let lastMove = 0;
    const toGridCoords = (clientX: number, clientY: number) => {
      const rect = canvas.getBoundingClientRect();
      return {
        x: (clientX - rect.left) / SCALE,
        y: (clientY - rect.top) / SCALE,
      };
    };

    const onPointerMove = (e: PointerEvent) => {
      const now = performance.now();
      if (now - lastMove < 16) return;
      lastMove = now;
      const { x, y } = toGridCoords(e.clientX, e.clientY);
      disturb(x, y, 6, 520);
    };

    const onPointerDown = (e: PointerEvent) => {
      const { x, y } = toGridCoords(e.clientX, e.clientY);
      disturb(x, y, 14, 1400);
    };

    parent.addEventListener("pointermove", onPointerMove, { passive: true });
    parent.addEventListener("pointerdown", onPointerDown, { passive: true });

    const dropInterval = window.setInterval(() => {
      if (width > 12 && height > 12) {
        const rx = 8 + Math.random() * (width - 16);
        const ry = 8 + Math.random() * (height - 16);
        disturb(rx, ry, 8, 600);
      }
    }, 2400);

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(parent);
    window.addEventListener("resize", resize);

    return () => {
      cancelAnimationFrame(rafId);
      window.clearInterval(dropInterval);
      resizeObserver.disconnect();
      window.removeEventListener("resize", resize);
      parent.removeEventListener("pointermove", onPointerMove);
      parent.removeEventListener("pointerdown", onPointerDown);
    };
  }, [topColor, midColor, bottomColor, midStop, causticStrength]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 z-0 size-full ${className}`}
    />
  );
}
