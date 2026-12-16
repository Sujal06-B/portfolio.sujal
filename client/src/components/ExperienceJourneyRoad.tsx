import { useRef, useState } from "react";
import {
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import {
  Brain,
  Briefcase,
  GraduationCap,
  Rocket,
  Trophy,
} from "lucide-react";

interface JourneyStage {
  id: string;
  label: string;
  year: string;
  title: string;
  accent: "blue" | "amber";
  icon: typeof Briefcase;
  points: string[];
}

const JOURNEY_STAGES: JourneyStage[] = [
  {
    id: "learn",
    label: "Foundations",
    year: "2023",
    title: "B.Sc. Computer Science Foundations",
    accent: "blue",
    icon: GraduationCap,
    points: [
      "Started B.Sc. in Computer Science at Ajara Mahavidyalaya, Shivaji University",
      "Mastered Linux Internals, OS, Computer Networks, DBMS, and DSA",
      "Earned SARTHI Government Diploma in Skill Development & IT",
      "Built strong programming base in Python, JavaScript, Java, C, and C++",
    ],
  },
  {
    id: "ship",
    label: "Industry",
    year: "2024 – Present",
    title: "Software & DevOps Intern @ ORELSE",
    accent: "blue",
    icon: Briefcase,
    points: [
      "Automated GitHub Actions CI/CD for orelse.ai & ova.ngo (-45% release cycle)",
      "Containerized MERN apps with multi-stage Dockerfiles & Compose (100% parity)",
      "Managed AWS EC2 Linux VMs, Nginx reverse proxies, Certbot SSL, & Bash cron",
      "Enforced trunk-based Git workflows and zero-downtime deployments",
    ],
  },
  {
    id: "compete",
    label: "Recognition",
    year: "2025",
    title: "State-Level Design & Coding Honors",
    accent: "amber",
    icon: Trophy,
    points: [
      "1st Place (Gold) - State-Level Web Design Championship, Technoparv-2025 (60+ teams)",
      "1st Place - State-Level Web Design & Technical PPT, Tech-Fusion 2025",
      "2nd Place - Elite Coders State Competition (C & C++), SGM College, Mahagaon",
      "Shipped Custom Responsive Hospitality Web App (95+ Lighthouse mobile score)",
    ],
  },
  {
    id: "research",
    label: "Research",
    year: "2025 – 2026",
    title: "Rice Guard AI Published in JSRI",
    accent: "amber",
    icon: Brain,
    points: [
      "Built hybrid deep learning ensemble (90% accuracy across 3,798 field images)",
      "Packaged into Docker container serving Django REST API (<200ms latency)",
      "Published peer-reviewed paper in JSRI Vol. 12(3), March 2026",
      "Presented at National Conference on AI in Life Sciences (Feb 2026)",
    ],
  },
  {
    id: "devops",
    label: "Cloud & SRE",
    year: "2026",
    title: "DevOps, Kubernetes & AWS IaC",
    accent: "blue",
    icon: Rocket,
    points: [
      "Completed DevOps Zero to Hero Bootcamp (Train With Shubham / Josh Batch)",
      "Built End-to-End GitOps CI/CD Pipeline on Kubernetes + AWS ECR + Trivy",
      "Provisioned 3-Tier AWS VPC Stack with Terraform & Ansible",
      "Open to DevOps, Cloud SRE, and Full-Stack engineering roles",
    ],
  },
];

const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function ExperienceJourneyRoad() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeStageIdx, setActiveStageIdx] = useState(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 78%", "end 52%"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 24,
    mass: 0.3,
  });

  const pathLength = useTransform(smoothProgress, [0, 1], [0, 1]);
  const glowOpacity = useTransform(smoothProgress, [0, 0.12, 1], [0.35, 0.9, 1]);
  const progressScaleX = useTransform(smoothProgress, [0, 1], [0.08, 1]);

  useMotionValueEvent(smoothProgress, "change", (latest) => {
    const idx = Math.min(
      JOURNEY_STAGES.length - 1,
      Math.max(0, Math.floor(latest * JOURNEY_STAGES.length))
    );
    setActiveStageIdx(idx);
  });

  const activeStage = JOURNEY_STAGES[activeStageIdx];

  return (
    <div ref={containerRef} className="relative mt-6 overflow-x-clip py-2">
      {/* Scroll-Linked Stage Progress HUD */}
      <div className="mb-8 rounded-2xl border border-black/8 bg-[#F8FAFC]/90 p-3.5 backdrop-blur-md dark:border-white/10 dark:bg-[#141821]/90">
        <div className="flex flex-wrap items-center justify-between gap-2 text-[12px]">
          <div className="flex items-center gap-2">
            <span className="relative flex size-2.5">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-[#2573E2] opacity-75 dark:bg-[#60A5FA]" />
              <span className="relative inline-flex size-2.5 rounded-full bg-[#2573E2] dark:bg-[#60A5FA]" />
            </span>
            <span className="font-bold tracking-wider text-[#2573E2] uppercase dark:text-[#60A5FA]">
              Stage 0{activeStageIdx + 1} / 0{JOURNEY_STAGES.length} · {activeStage.label}
            </span>
          </div>
          <span className="font-semibold text-[#525252] dark:text-slate-300">
            {activeStage.year} - {activeStage.title}
          </span>
        </div>

        <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-black/8 dark:bg-white/10">
          <motion.div
            className="h-full origin-left rounded-full bg-gradient-to-r from-[#2573E2] via-[#60A5FA] to-[#F59E0B]"
            style={{ scaleX: progressScaleX }}
          />
        </div>
      </div>

      {/* Winding SVG road down the center (desktop) */}
      <div className="relative">
        <div
          aria-hidden
          className="pointer-events-none absolute top-0 bottom-0 left-[26px] z-0 w-12 -translate-x-1/2 md:left-1/2 md:w-[82px]"
        >
          <svg
            viewBox="0 0 80 1000"
            preserveAspectRatio="none"
            fill="none"
            className="h-full w-full overflow-visible"
          >
            <defs>
              <linearGradient id="journeyRoadGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#2573E2" />
                <stop offset="50%" stopColor="#60A5FA" />
                <stop offset="100%" stopColor="#F59E0B" />
              </linearGradient>
            </defs>

            {/* Background Track */}
            <path
              d="M40 8
                 C 40 90, 14 140, 14 220
                 C 14 300, 66 340, 66 420
                 C 66 500, 14 540, 14 620
                 C 14 700, 66 740, 66 820
                 C 66 900, 40 940, 40 992"
              className="stroke-black/10 dark:stroke-white/10"
              strokeWidth="12"
              strokeLinecap="round"
            />

            {/* Scroll-Drawn Glowing Gradient Road */}
            <motion.path
              d="M40 8
                 C 40 90, 14 140, 14 220
                 C 14 300, 66 340, 66 420
                 C 66 500, 14 540, 14 620
                 C 14 700, 66 740, 66 820
                 C 66 900, 40 940, 40 992"
              stroke="url(#journeyRoadGrad)"
              strokeWidth="12"
              strokeLinecap="round"
              style={{
                pathLength,
                opacity: glowOpacity,
              }}
            />

            {/* Animated Flowing Center Lane Dashes */}
            <motion.path
              d="M40 8
                 C 40 90, 14 140, 14 220
                 C 14 300, 66 340, 66 420
                 C 66 500, 14 540, 14 620
                 C 14 700, 66 740, 66 820
                 C 66 900, 40 940, 40 992"
              className="stroke-white/90 dark:stroke-[#0E1015]"
              strokeWidth="2.2"
              strokeDasharray="6 10"
              strokeLinecap="round"
              animate={{ strokeDashoffset: [0, -32] }}
              transition={{ duration: 1.4, repeat: Infinity, ease: "linear" }}
            />
          </svg>
        </div>

        {/* Alternating milestone nodes */}
        <div className="relative z-10 flex flex-col gap-10 py-2 md:gap-14">
          {JOURNEY_STAGES.map((stage, index) => {
            const Icon = stage.icon;
            const isLeft = index % 2 === 0;
            const isWarm = stage.accent === "amber";
            const isActive = index === activeStageIdx;

            return (
              <motion.article
                key={stage.id}
                initial={{
                  opacity: 0,
                  x: isLeft ? -28 : 28,
                  y: 24,
                  scale: 0.96,
                }}
                whileInView={{
                  opacity: 1,
                  x: 0,
                  y: 0,
                  scale: 1,
                }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.65, delay: 0.05, ease: EASE_OUT }}
                className="grid grid-cols-[52px_1fr] items-start gap-4 md:grid-cols-[1fr_64px_1fr] md:gap-6"
              >
                {/* Center / Left Orb */}
                <div className="col-start-1 flex flex-col items-center md:col-start-2">
                  <motion.div
                    initial={{ scale: 0.5, rotate: -12, opacity: 0 }}
                    whileInView={{ scale: 1, rotate: 0, opacity: 1 }}
                    whileHover={{ scale: 1.12, rotate: 6 }}
                    viewport={{ once: true, amount: 0.4 }}
                    transition={{
                      type: "spring",
                      stiffness: 340,
                      damping: 20,
                      delay: 0.08,
                    }}
                    className={`relative grid size-[50px] place-items-center rounded-full border-2 bg-white shadow-[0_12px_30px_-8px_rgba(37,115,226,0.5)] md:size-[56px] dark:bg-[#141821] ${
                      isWarm
                        ? "border-[#E59866] text-[#D97706] dark:border-[#F59E0B] dark:text-[#FBBF24]"
                        : "border-[#2573E2] text-[#2573E2] dark:border-[#60A5FA] dark:text-[#60A5FA]"
                    } ${
                      isActive
                        ? "ring-4 ring-[#2573E2]/20 dark:ring-[#60A5FA]/25"
                        : ""
                    }`}
                  >
                    <Icon className="size-5 md:size-6" />
                  </motion.div>
                </div>

                {/* Card Body */}
                <motion.div
                  whileHover={{ y: -4, scale: 1.01 }}
                  transition={{ type: "spring", stiffness: 320, damping: 24 }}
                  className={`col-start-2 rounded-[22px] border bg-white p-5 shadow-[0_14px_36px_-22px_rgba(12,20,38,0.24)] transition-colors sm:p-6 dark:bg-[#141821] ${
                    isActive
                      ? "border-[#2573E2]/45 shadow-[0_18px_40px_-20px_rgba(37,115,226,0.32)] dark:border-[#60A5FA]/45"
                      : "border-black/8 hover:border-[#2573E2]/35 dark:border-white/10 dark:hover:border-[#60A5FA]/40"
                  } ${
                    isLeft
                      ? "md:col-start-1 md:row-start-1 md:text-right"
                      : "md:col-start-3 md:row-start-1 md:text-left"
                  }`}
                >
                  <div
                    className={`flex flex-wrap items-center gap-2.5 ${
                      isLeft ? "md:justify-end" : "md:justify-start"
                    }`}
                  >
                    <span
                      className={`rounded-full px-3 py-0.5 text-[11.5px] font-bold tracking-wider uppercase ${
                        isWarm
                          ? "bg-[#F59E0B]/12 text-[#B45309] dark:bg-[#F59E0B]/15 dark:text-[#FBBF24]"
                          : "bg-[#2573E2]/12 text-[#2573E2] dark:bg-[#60A5FA]/15 dark:text-[#60A5FA]"
                      }`}
                    >
                      {stage.label}
                    </span>
                    <span className="text-[12.5px] font-semibold text-[#64748B] dark:text-slate-400">
                      {stage.year}
                    </span>
                  </div>

                  <h3 className="mt-2.5 text-[18px] font-semibold tracking-tight text-[#111111] dark:text-white">
                    {stage.title}
                  </h3>

                  <ul className="mt-3 space-y-2 text-[14px] leading-relaxed text-[#4B5563] dark:text-slate-300">
                    {stage.points.map((pt, i) => (
                      <motion.li
                        key={pt}
                        initial={{ opacity: 0, x: isLeft ? -14 : 14 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, amount: 0.3 }}
                        transition={{
                          duration: 0.42,
                          delay: 0.12 + i * 0.06,
                          ease: EASE_OUT,
                        }}
                      >
                        • {pt}
                      </motion.li>
                    ))}
                  </ul>
                </motion.div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </div>
  );
}
