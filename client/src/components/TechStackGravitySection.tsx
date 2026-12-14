import { useCallback, useMemo, useRef, useState } from "react";
import { ShoppingBasket, X } from "lucide-react";
import useScreenSize from "@/src/hooks/use-screen-size";
import Gravity, {
  MatterBody,
} from "@/src/components/fancy/physics/cursor-attractor-and-gravity";
import { FollowText } from "@/src/components/FollowText";
import type { Lang } from "@/src/data/site-data";

interface TechItem {
  id: string;
  name: string;
  category: string;
  icon: string;
  tier: "core" | "mid" | "aux";
}

const TECH_STACK_ITEMS: TechItem[] = [
  {
    id: "aws",
    name: "AWS",
    category: "Cloud Infrastructure",
    icon: `${import.meta.env.BASE_URL}images/site/stack-aws.svg`,
    tier: "core",
  },
  {
    id: "kubernetes",
    name: "Kubernetes",
    category: "Container Orchestration",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/kubernetes/kubernetes-plain.svg",
    tier: "core",
  },
  {
    id: "docker",
    name: "Docker",
    category: "Containers",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/docker/docker-original.svg",
    tier: "core",
  },
  {
    id: "terraform",
    name: "Terraform",
    category: "Infrastructure as Code",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/terraform/terraform-original.svg",
    tier: "core",
  },
  {
    id: "githubactions",
    name: "GitHub Actions",
    category: "CI/CD Automation",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/githubactions/githubactions-original.svg",
    tier: "core",
  },
  {
    id: "linux",
    name: "Linux",
    category: "Systems & OS",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/linux/linux-original.svg",
    tier: "core",
  },
  {
    id: "react",
    name: "React",
    category: "Frontend UI",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg",
    tier: "core",
  },
  {
    id: "typescript",
    name: "TypeScript",
    category: "Type-Safe JS",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/typescript/typescript-original.svg",
    tier: "core",
  },
  {
    id: "python",
    name: "Python",
    category: "Automation & AI",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg",
    tier: "core",
  },
  {
    id: "nodejs",
    name: "Node.js",
    category: "Backend Runtime",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg",
    tier: "core",
  },
  {
    id: "nextjs",
    name: "Next.js",
    category: "Full-Stack React",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nextjs/nextjs-original.svg",
    tier: "mid",
  },
  {
    id: "tailwindcss",
    name: "Tailwind CSS",
    category: "Styling System",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg",
    tier: "mid",
  },
  {
    id: "mongodb",
    name: "MongoDB",
    category: "NoSQL Database",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mongodb/mongodb-original.svg",
    tier: "mid",
  },
  {
    id: "postgresql",
    name: "PostgreSQL",
    category: "Relational Database",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postgresql/postgresql-original.svg",
    tier: "mid",
  },
  {
    id: "nginx",
    name: "Nginx",
    category: "Reverse Proxy",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nginx/nginx-original.svg",
    tier: "mid",
  },
  {
    id: "git",
    name: "Git",
    category: "Version Control",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/git/git-original.svg",
    tier: "mid",
  },
  {
    id: "jenkins",
    name: "Jenkins",
    category: "CI/CD Pipelines",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/jenkins/jenkins-original.svg",
    tier: "mid",
  },
  {
    id: "prometheus",
    name: "Prometheus",
    category: "Monitoring",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/prometheus/prometheus-original.svg",
    tier: "mid",
  },
  {
    id: "grafana",
    name: "Grafana",
    category: "Observability",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/grafana/grafana-original.svg",
    tier: "mid",
  },
  {
    id: "pytorch",
    name: "PyTorch",
    category: "Deep Learning",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/pytorch/pytorch-original.svg",
    tier: "mid",
  },
  {
    id: "fastapi",
    name: "FastAPI",
    category: "Python APIs",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/fastapi/fastapi-original.svg",
    tier: "aux",
  },
  {
    id: "express",
    name: "Express",
    category: "REST APIs",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/express/express-original.svg",
    tier: "aux",
  },
  {
    id: "redis",
    name: "Redis",
    category: "In-Memory Cache",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/redis/redis-original.svg",
    tier: "aux",
  },
  {
    id: "bash",
    name: "Bash",
    category: "Shell Scripting",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/bash/bash-original.svg",
    tier: "aux",
  },
  {
    id: "javascript",
    name: "JavaScript",
    category: "Web Language",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg",
    tier: "aux",
  },
  {
    id: "vitejs",
    name: "Vite",
    category: "Build Tooling",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vitejs/vitejs-original.svg",
    tier: "aux",
  },
  {
    id: "postman",
    name: "Postman",
    category: "API Testing",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postman/postman-original.svg",
    tier: "aux",
  },
  {
    id: "ansible",
    name: "Ansible",
    category: "Config Management",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/ansible/ansible-original.svg",
    tier: "aux",
  },
];

// Deterministic pseudo-random helper so initial coordinates stay stable across renders
function seededValue(seed: number): number {
  const x = Math.sin(seed * 9301 + 49297) * 233280;
  return x - Math.floor(x);
}

interface TechStackGravitySectionProps {
  lang: Lang;
}

export function TechStackGravitySection({ lang }: TechStackGravitySectionProps) {
  const screenSize = useScreenSize();
  const [activeTech, setActiveTech] = useState<TechItem | null>(null);
  const [basketIds, setBasketIds] = useState<string[]>([]);
  const [basketPulse, setBasketPulse] = useState(false);
  const pulseTimerRef = useRef<number | null>(null);

  const orbCount = useMemo(() => {
    if (screenSize.lessThan("sm")) return 20;
    if (screenSize.lessThan("md")) return 24;
    if (screenSize.lessThan("lg")) return 28;
    return 28;
  }, [screenSize]);

  const minSize = screenSize.lessThan("sm") ? 38 : 42;
  const maxSize = screenSize.lessThan("sm") ? 52 : screenSize.lessThan("md") ? 56 : 62;

  const orbs = useMemo(() => {
    return Array.from({ length: orbCount }, (_, i) => {
      const tech = TECH_STACK_ITEMS[i % TECH_STACK_ITEMS.length];
      const tierBias =
        tech.tier === "core" ? 0.85 : tech.tier === "mid" ? 0.55 : 0.25;
      const rand = seededValue(i + 1);
      const size = Math.round(
        minSize + (maxSize - minSize) * (0.45 * tierBias + 0.55 * rand)
      );
      const xPct = Math.round(10 + seededValue(i * 3 + 7) * 44);
      const yPct = Math.round(14 + seededValue(i * 5 + 11) * 62);

      return {
        key: `${tech.id}-${i}`,
        tech,
        size,
        x: `${xPct}%`,
        y: `${yPct}%`,
      };
    });
  }, [orbCount, minSize, maxSize]);

  const isMobile = screenSize.lessThan("md");
  const basketCoords = useMemo(
    () => ({
      x: isMobile ? "50%" : "44%",
      y: isMobile ? "68%" : "50%",
      radius: isMobile ? 52 : 62,
    }),
    [isMobile]
  );

  const handleBasketCapture = useCallback((techId: string) => {
    setBasketIds((prev) => {
      if (prev.includes(techId)) return prev;
      setBasketPulse(true);
      if (pulseTimerRef.current !== null) {
        window.clearTimeout(pulseTimerRef.current);
      }
      pulseTimerRef.current = window.setTimeout(() => {
        setBasketPulse(false);
        pulseTimerRef.current = null;
      }, 360);
      return [...prev, techId];
    });
  }, []);

  const basketItems = useMemo(
    () =>
      basketIds
        .map((id) => TECH_STACK_ITEMS.find((t) => t.id === id))
        .filter((t): t is TechItem => Boolean(t)),
    [basketIds]
  );

  return (
    <section
      id="skills"
      aria-label="Technical Skills"
      className="mx-auto w-full max-w-[1380px] px-5 pt-6 pb-12 sm:px-10 lg:px-14"
    >
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-[20px] font-semibold tracking-[-0.02em] sm:text-[22px]">
          <FollowText text={lang === "ja" ? "技術スキル" : "Technical Skills"} />
        </h2>
        <span className="text-[12.5px] font-medium text-[#64748B] dark:text-slate-400">
          {lang === "ja"
            ? "ホバーで反発 · ドラッグで操作"
            : "Interactive Tech Stack · Hover to repel & drag"}
        </span>
      </div>

      <div className="relative flex h-[480px] w-full flex-col justify-start overflow-hidden rounded-[28px] border border-black/8 bg-gradient-to-br from-[#F4F8FF] via-white to-[#EAF2FF] shadow-[0_14px_40px_-24px_rgba(37,115,226,0.28)] sm:h-[520px] md:justify-center md:items-end dark:border-white/10 dark:from-[#121824] dark:via-[#0E1015] dark:to-[#131C2E]">
        {/* Subtle ambient radial glow behind the attractor */}
        <div
          aria-hidden
          className="pointer-events-none absolute top-1/2 left-1/2 size-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#347BE5]/10 blur-3xl md:left-[32%] dark:bg-[#347BE5]/18"
        />

        {/* Center Skill Basket Target */}
        <div
          aria-hidden
          style={{
            left: basketCoords.x,
            top: basketCoords.y,
            width: `${basketCoords.radius * 2}px`,
            height: `${basketCoords.radius * 2}px`,
          }}
          className={`pointer-events-none absolute z-10 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-dashed transition-all duration-300 flex flex-col items-center justify-center gap-1 ${
            basketPulse
              ? "scale-110 border-[#2573E2] bg-[#2573E2]/14 shadow-[0_0_32px_rgba(37,115,226,0.35)] dark:border-[#60A5FA] dark:bg-[#60A5FA]/18"
              : "border-[#2573E2]/35 bg-white/55 shadow-[0_8px_28px_-12px_rgba(37,115,226,0.28)] backdrop-blur-[2px] dark:border-[#60A5FA]/35 dark:bg-[#141B29]/65"
          }`}
        >
          <ShoppingBasket className="size-5 text-[#2573E2] dark:text-[#60A5FA]" />
          <span className="text-[10.5px] font-bold tracking-wider text-[#2573E2] uppercase dark:text-[#60A5FA]">
            Basket ({basketItems.length})
          </span>
        </div>

        {/* Editorial heading (protected by static physics collider so orbs bounce off it) */}
        <div className="pointer-events-none relative z-20 flex h-full flex-col justify-between px-6 py-6 text-center md:max-w-[380px] md:items-end md:px-0 md:py-8 md:pr-12 md:text-right lg:max-w-[420px] lg:pr-16">
          <div className="md:my-auto">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#2573E2]/20 bg-white/85 px-3 py-1 text-[11.5px] font-semibold tracking-[0.06em] text-[#2573E2] uppercase backdrop-blur-sm dark:border-[#60A5FA]/25 dark:bg-[#171E2C]/85 dark:text-[#60A5FA]">
              {lang === "ja" ? "技術スタック" : "Tech Stack"}
            </span>

            <h3 className="mt-3 text-[26px] leading-[1.15] font-semibold tracking-[-0.025em] text-[#111111] sm:text-[32px] dark:text-white">
              {lang === "ja" ? "技術スタック" : "built with my"}{" "}
              <span
                className="text-[32px] font-bold text-[#2573E2] sm:text-[38px] dark:text-[#60A5FA]"
                style={{ fontFamily: "var(--font-script)" }}
              >
                {lang === "ja" ? "コア技術" : "tech stack"}
              </span>
            </h3>

            <p className="mt-2.5 text-[14px] leading-[1.55] text-[#4B5563] dark:text-slate-300">
              {lang === "ja"
                ? "カーソルを動かしたりアイコンをドラッグして、クラウド・DevOps・フルスタック技術をご覧ください。"
                : "Move your cursor or drag any orb into the center basket to collect the cloud, DevOps & full-stack tools."}
            </p>

            {/* Live hovered tech indicator */}
            <div className="mt-4 flex min-h-[30px] items-center justify-center md:justify-end">
              {activeTech ? (
                <span className="inline-flex items-center gap-2 rounded-full border border-[#2573E2]/25 bg-white/95 px-3.5 py-1 text-[12.5px] font-medium text-[#111111] shadow-xs dark:border-[#60A5FA]/30 dark:bg-[#1A2232] dark:text-white">
                  <span className="size-2 rounded-full bg-[#2573E2] dark:bg-[#60A5FA]" />
                  <span>{activeTech.name}</span>
                  <span className="text-[#64748B] dark:text-slate-400">
                    - {activeTech.category}
                  </span>
                </span>
              ) : (
                <span className="text-[12px] text-[#64748B] dark:text-slate-400">
                  {lang === "ja"
                    ? "ホバーまたはドラッグで操作"
                    : "Hover to repel · Drag to toss"}
                </span>
              )}
            </div>
          </div>

          {/* Bottom-Right Basket Skills Display */}
          <div className="pointer-events-auto mt-3 w-full rounded-2xl border border-black/8 bg-white/85 p-3 text-left backdrop-blur-md md:text-right dark:border-white/10 dark:bg-[#141A26]/85">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-bold tracking-wider text-[#2573E2] uppercase dark:text-[#60A5FA]">
                <ShoppingBasket className="size-3.5" />
                <span>Selected Skills ({basketItems.length})</span>
              </span>
              {basketItems.length > 0 && (
                <button
                  type="button"
                  onClick={() => setBasketIds([])}
                  className="cursor-pointer text-[11px] font-semibold text-[#64748B] transition-colors hover:text-[#111111] dark:text-slate-400 dark:hover:text-white"
                >
                  Clear
                </button>
              )}
            </div>

            {basketItems.length === 0 ? (
              <p className="mt-1.5 text-[12px] text-[#64748B] dark:text-slate-400">
                Repel or drag skill balls into the center basket to add them here.
              </p>
            ) : (
              <div className="mt-2 flex max-h-[84px] flex-wrap gap-1.5 overflow-y-auto md:justify-end">
                {basketItems.map((item) => (
                  <span
                    key={item.id}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#2573E2]/20 bg-white px-2.5 py-1 text-[11.5px] font-medium text-[#111111] shadow-2xs dark:border-[#60A5FA]/25 dark:bg-[#1C2434] dark:text-white"
                  >
                    <img
                      src={item.icon}
                      alt=""
                      className="size-3.5 object-contain"
                    />
                    <span>{item.name}</span>
                    <button
                      type="button"
                      aria-label={`Remove ${item.name}`}
                      onClick={() =>
                        setBasketIds((prev) =>
                          prev.filter((id) => id !== item.id)
                        )
                      }
                      className="cursor-pointer text-[#64748B] hover:text-[#111111] dark:text-slate-400 dark:hover:text-white"
                    >
                      <X className="size-3" />
                    </button>
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Matter.js Cursor Attractor & Gravity Field */}
        <Gravity
          attractorPoint={{
            x: isMobile ? "50%" : "24%",
            y: isMobile ? "66%" : "50%",
          }}
          obstacleBox={
            isMobile
              ? { x: "50%", y: "22%", width: "92%", height: "42%" }
              : { x: "80%", y: "50%", width: "38%", height: "86%" }
          }
          basketZone={basketCoords}
          onBasketCapture={handleBasketCapture}
          attractorStrength={0.00045}
          cursorStrength={-0.0042}
          cursorFieldRadius={screenSize.lessThan("sm") ? 120 : 195}
          className="absolute inset-0 z-10 h-full w-full"
        >
          {orbs.map((orb) => (
            <MatterBody
              key={orb.key}
              bodyId={orb.tech.id}
              matterBodyOptions={{
                friction: 0.08,
                restitution: 0.55,
                frictionAir: 0.024,
              }}
              bodyType="circle"
              x={orb.x}
              y={orb.y}
            >
              <div
                onPointerEnter={() => setActiveTech(orb.tech)}
                onPointerLeave={() =>
                  setActiveTech((prev) =>
                    prev?.id === orb.tech.id ? null : prev
                  )
                }
                title={`${orb.tech.name} (${orb.tech.category})`}
                className="group grid place-items-center rounded-full border border-black/8 bg-white/95 shadow-[0_8px_20px_-8px_rgba(12,24,48,0.22)] transition-shadow duration-150 hover:border-[#2573E2]/45 hover:shadow-[0_10px_24px_-6px_rgba(37,115,226,0.35)] dark:border-white/15 dark:bg-[#1B2333]/95 dark:shadow-[0_8px_22px_-8px_rgba(0,0,0,0.65)]"
                style={{
                  width: `${orb.size}px`,
                  height: `${orb.size}px`,
                  padding: `${Math.round(orb.size * 0.2)}px`,
                }}
              >
                <img
                  src={orb.tech.icon}
                  alt={orb.tech.name}
                  draggable={false}
                  loading="lazy"
                  className="pointer-events-none size-full object-contain select-none"
                />
              </div>
            </MatterBody>
          ))}
        </Gravity>
      </div>
    </section>
  );
}
