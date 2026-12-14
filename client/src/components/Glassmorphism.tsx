import { cn } from "@/src/lib/utils";
import { motion, type Variants } from "motion/react";
import type React from "react";
import { useId, useState } from "react";

export interface GlassmorphismProps {
  children: React.ReactNode;
  className?: string;
  contentClassName?: string;
  draggable?: boolean;
  expandable?: boolean;
  interactive?: boolean;
  width?: string;
  height?: string;
  expandedWidth?: string;
  expandedHeight?: string;
  blurIntensity?: "sm" | "md" | "lg" | "xl";
  shadowIntensity?: "none" | "xs" | "sm" | "md" | "lg" | "xl" | "2xl";
  borderRadius?: string;
  glowIntensity?: "none" | "xs" | "sm" | "md" | "lg" | "xl" | "2xl";
  displacementScale?: number;
  tintClassName?: string;
  onPointerMove?: React.PointerEventHandler<HTMLDivElement>;
  onPointerLeave?: React.PointerEventHandler<HTMLDivElement>;
}

const BLUR_CLASSES = {
  sm: "backdrop-blur-[6px]",
  md: "backdrop-blur-[10px]",
  lg: "backdrop-blur-[14px]",
  xl: "backdrop-blur-[18px]",
};

const SHADOW_STYLES = {
  none: "inset 0 0 0 0 rgba(255, 255, 255, 0)",
  xs: "inset 0 1px 1px 0 rgba(255, 255, 255, 0.45), inset 0 -1px 1px 0 rgba(255, 255, 255, 0.22)",
  sm: "inset 0 1.5px 2px 0 rgba(255, 255, 255, 0.58), inset 0 -1.5px 2px 0 rgba(186, 230, 253, 0.3)",
  md: "inset 0 1.5px 2.5px 0 rgba(255, 255, 255, 0.72), inset 0 -1.5px 3px 0 rgba(186, 230, 253, 0.35)",
  lg: "inset 0 2px 3px 0 rgba(255, 255, 255, 0.78), inset 0 -2px 4px 0 rgba(186, 230, 253, 0.4)",
  xl: "inset 0 2px 4px 0 rgba(255, 255, 255, 0.84), inset 0 -2px 5px 0 rgba(186, 230, 253, 0.45)",
  "2xl":
    "inset 0 3px 6px 0 rgba(255, 255, 255, 0.9), inset 0 -3px 6px 0 rgba(186, 230, 253, 0.5)",
};

const GLOW_STYLES = {
  none: "0 4px 10px rgba(12, 24, 48, 0.08)",
  xs: "0 8px 20px -6px rgba(12, 24, 48, 0.16), 0 0 12px rgba(255, 255, 255, 0.08)",
  sm: "0 14px 32px -10px rgba(12, 24, 48, 0.22), 0 0 20px rgba(255, 255, 255, 0.12)",
  md: "0 18px 40px -12px rgba(12, 24, 48, 0.26), 0 0 28px rgba(255, 255, 255, 0.16)",
  lg: "0 22px 48px -12px rgba(12, 24, 48, 0.3), 0 0 36px rgba(255, 255, 255, 0.2)",
  xl: "0 26px 56px -14px rgba(12, 24, 48, 0.34), 0 0 44px rgba(255, 255, 255, 0.24)",
  "2xl":
    "0 30px 64px -14px rgba(12, 24, 48, 0.38), 0 0 56px rgba(255, 255, 255, 0.28)",
};

export const Glassmorphism = ({
  children,
  className = "",
  contentClassName = "",
  draggable = true,
  expandable = false,
  interactive = false,
  width,
  height,
  expandedWidth,
  expandedHeight,
  blurIntensity = "xl",
  borderRadius = "32px",
  glowIntensity = "sm",
  shadowIntensity = "md",
  displacementScale = 24,
  tintClassName = "",
  onPointerMove,
  onPointerLeave,
}: GlassmorphismProps) => {
  const rawId = useId();
  const filterId = `liquid-glass-${rawId.replace(/[^a-zA-Z0-9_-]/g, "")}`;
  const [isExpanded, setIsExpanded] = useState(false);

  const toggleExpansion = () => setIsExpanded((expanded) => !expanded);

  const handleToggleExpansion = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!expandable) return;
    if (
      e.target instanceof Element &&
      e.target.closest("a, button, input, select, textarea")
    ) {
      return;
    }
    toggleExpansion();
  };

  const containerVariants: Variants | undefined = expandable
    ? {
        collapsed: {
          width: width || "auto",
          height: height || "auto",
          transition: { duration: 0.4, ease: [0.5, 1.5, 0.5, 1] },
        },
        expanded: {
          width: expandedWidth || "auto",
          height: expandedHeight || "auto",
          transition: { duration: 0.4, ease: [0.5, 1.5, 0.5, 1] },
        },
      }
    : undefined;

  const useMotion = draggable || expandable || interactive;

  const sharedClass = cn(
    "relative overflow-hidden",
    draggable && "cursor-grab active:cursor-grabbing",
    expandable && "cursor-pointer",
    className
  );

  const sharedStyle: React.CSSProperties = {
    borderRadius,
    ...(width && !expandable && { width }),
    ...(height && !expandable && { height }),
  };

  const innerLayers = (
    <>
      {/* Bend Layer: refracts ONLY the backdrop behind the glass (no border/fill here so edges stay razor-smooth) */}
      <div
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute inset-0 z-0 backdrop-saturate-180",
          BLUR_CLASSES[blurIntensity]
        )}
        style={{
          borderRadius,
          backdropFilter: `url(#${filterId})`,
        }}
      />

      {/* Tint & Border Layer: crisp translucent glass body + border */}
      {tintClassName && (
        <div
          aria-hidden="true"
          className={cn("pointer-events-none absolute inset-0 z-[5]", tintClassName)}
          style={{ borderRadius }}
        />
      )}

      {/* Face Layer: outer ambient shadow & depth */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10"
        style={{
          borderRadius,
          boxShadow: GLOW_STYLES[glowIntensity],
        }}
      />

      {/* Edge Layer: crisp specular top/bottom glass rim + subtle top sheen */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-20"
        style={{
          borderRadius,
          boxShadow: SHADOW_STYLES[shadowIntensity],
          background:
            "linear-gradient(180deg, rgba(255,255,255,0.22) 0%, rgba(255,255,255,0.03) 38%, rgba(255,255,255,0) 100%)",
        }}
      />

      {expandable && (
        <button
          type="button"
          aria-label="Toggle card details"
          aria-expanded={isExpanded}
          onClick={toggleExpansion}
          className="pointer-events-none absolute inset-0 z-40 rounded-[inherit] focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-foreground"
        />
      )}

      {/* Crisp foreground content above all optical layers */}
      <div className={cn("relative z-30", contentClassName)}>{children}</div>
    </>
  );

  return (
    <>
      {/* Hidden SVG Optical Refraction Filter (applied to backdrop only) */}
      <svg
        aria-hidden="true"
        width="0"
        height="0"
        className="pointer-events-none fixed top-0 left-0 size-0 overflow-hidden"
      >
        <defs>
          <filter
            id={filterId}
            x="0%"
            y="0%"
            width="100%"
            height="100%"
            colorInterpolationFilters="sRGB"
          >
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.004 0.009"
              numOctaves="1"
              seed="2"
              result="turbulence"
            />
            <feDisplacementMap
              in="SourceGraphic"
              in2="turbulence"
              scale={displacementScale}
              xChannelSelector="R"
              yChannelSelector="G"
              result="refracted"
            />
            <feGaussianBlur in="refracted" stdDeviation="1.2" result="softGlass" />
            <feColorMatrix in="softGlass" type="saturate" values="1.45" />
          </filter>
        </defs>
      </svg>

      {useMotion ? (
        <motion.div
          className={sharedClass}
          style={sharedStyle}
          variants={containerVariants}
          animate={
            expandable ? (isExpanded ? "expanded" : "collapsed") : undefined
          }
          onClick={expandable ? handleToggleExpansion : undefined}
          onPointerMove={onPointerMove}
          onPointerLeave={onPointerLeave}
          drag={draggable}
          dragConstraints={
            draggable ? { left: 0, right: 0, top: 0, bottom: 0 } : undefined
          }
          dragElastic={draggable ? 0.22 : undefined}
          dragTransition={
            draggable
              ? { bounceStiffness: 320, bounceDamping: 14, power: 0.3 }
              : undefined
          }
          whileDrag={draggable ? { scale: 1.02 } : undefined}
          whileHover={{ scale: 1.015 }}
          whileTap={{ scale: 0.98 }}
        >
          {innerLayers}
        </motion.div>
      ) : (
        <div
          className={sharedClass}
          style={sharedStyle}
          onPointerMove={onPointerMove}
          onPointerLeave={onPointerLeave}
        >
          {innerLayers}
        </div>
      )}
    </>
  );
};

export interface GlassButtonProps {
  children: React.ReactNode;
  variant?: "light" | "dark";
  borderRadius?: string;
  className?: string;
  onClick?: React.MouseEventHandler<HTMLButtonElement>;
  href?: string;
  download?: string;
  type?: "button" | "submit" | "reset";
  ariaLabel?: string;
}

export const GlassButton = ({
  children,
  variant = "light",
  borderRadius = "9999px",
  className = "",
  onClick,
  href,
  download,
  type = "button",
  ariaLabel,
}: GlassButtonProps) => {
  const isDark = variant === "dark";
  const tint = isDark
    ? "bg-[#0B1320]/72 border border-white/30"
    : "bg-white/22 border border-white/65 dark:bg-slate-900/35 dark:border-white/25";

  return (
    <Glassmorphism
      draggable={false}
      interactive
      blurIntensity="md"
      shadowIntensity="sm"
      glowIntensity="sm"
      displacementScale={16}
      borderRadius={borderRadius}
      tintClassName={tint}
      className="inline-block"
      contentClassName="flex items-center justify-center"
    >
      {href ? (
        <a
          href={href}
          download={download}
          aria-label={ariaLabel}
          className={cn(
            "inline-flex cursor-pointer items-center justify-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2573E2]",
            className
          )}
        >
          {children}
        </a>
      ) : (
        <button
          type={type}
          onClick={onClick}
          aria-label={ariaLabel}
          className={cn(
            "inline-flex cursor-pointer items-center justify-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2573E2]",
            className
          )}
        >
          {children}
        </button>
      )}
    </Glassmorphism>
  );
};
