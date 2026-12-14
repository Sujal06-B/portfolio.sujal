import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import {
  PiBrainDuotone,
  PiBriefcaseDuotone,
  PiGraduationCapDuotone,
  PiRocketLaunchDuotone,
  PiTrophyDuotone,
} from "react-icons/pi";

interface JourneyStage {
  id: string;
  label: string;
  year: string;
  title: string;
  accent: "blue" | "amber";
  icon: typeof PiBriefcaseDuotone;
  points: string[];
}

const JOURNEY_STAGES: JourneyStage[] = [
  {
    id: "learn",
    label: "Foundations",
    year: "2023",
    title: "B.Sc. Computer Science Foundations",
    accent: "blue",
    icon: PiGraduationCapDuotone,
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
    icon: PiBriefcaseDuotone,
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
    icon: PiTrophyDuotone,
    points: [
      "1st Place (Gold) — State-Level Web Design Championship, Technoparv-2025 (60+ teams)",
      "1st Place — State-Level Web Design & Technical PPT, Tech-Fusion 2025",
      "2nd Place — Elite Coders State Competition (C & C++), SGM College, Mahagaon",
      "Shipped Custom Responsive Hospitality Web App (95+ Lighthouse mobile score)",
    ],
  },
  {
    id: "research",
    label: "Research",
    year: "2025 – 2026",
    title: "Rice Guard AI Published in JSRI",
    accent: "amber",
    icon: PiBrainDuotone,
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
    icon: PiRocketLaunchDuotone,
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
  const reduce = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 75%", "end 55%"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 28,
    mass: 0.35,
  });

  const pathLength = useTransform(smoothProgress, [0, 1], [0, 1]);
  const glowOpacity = useTransform(smoothProgress, [0, 0.15, 1], [0.25, 0.78, 1]);

  return (
    <div ref={containerRef} className="relative mt-6 overflow-x-clip py-4">
      {/* Winding SVG road down the center (desktop) */}
      <div
        aria-hidden
        className="pointer-events-none absolute top-0 bottom-0 left-[26px] z-0 w-12 -translate-x-1/2 md:left-1/2 md:w-[76px]"
      >
        <svg
          viewBox="0 0 80 1000"
          preserveAspectRatio="none"
          fill="none"
          className="h-full w-full overflow-hidden"
        >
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
          <motion.path
            d="M40 8
               C 40 90, 14 140, 14 220
               C 14 300, 66 340, 66 420
               C 66 500, 14 540, 14 620
               C 14 700, 66 740, 66 820
               C 66 900, 40 940, 40 992"
            className="stroke-[#2573E2] dark:stroke-[#60A5FA]"
            strokeWidth="12"
            strokeLinecap="round"
            style={
              reduce
                ? { opacity: 0.78 }
                : {
                    pathLength,
                    opacity: glowOpacity,
                  }
            }
          />
          <path
            d="M40 8
               C 40 90, 14 140, 14 220
               C 14 300, 66 340, 66 420
               C 66 500, 14 540, 14 620
               C 14 700, 66 740, 66 820
               C 66 900, 40 940, 40 992"
            className="stroke-white/90 dark:stroke-[#0E1015]"
            strokeWidth="2"
            strokeDasharray="5 9"
            strokeLinecap="round"
          />
        </svg>
      </div>

      {/* Alternating milestone nodes */}
      <div className="relative z-10 flex flex-col gap-10 py-2 md:gap-14">
        {JOURNEY_STAGES.map((stage, index) => {
          const Icon = stage.icon;
          const isLeft = index % 2 === 0;
          const isWarm = stage.accent === "amber";

          return (
            <motion.article
              key={stage.id}
              initial={
                reduce ? false : { opacity: 0, y: 36, filter: "blur(6px)" }
              }
              whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              viewport={{ once: true, amount: 0.3, margin: "0px 0px -6% 0px" }}
              transition={{ duration: 0.65, delay: 0.04, ease: EASE_OUT }}
              className="grid grid-cols-[52px_1fr] items-start gap-4 md:grid-cols-[1fr_64px_1fr] md:gap-6"
            >
              {/* Orb */}
              <div className="col-start-1 flex flex-col items-center md:col-start-2">
                <motion.div
                  initial={reduce ? false : { scale: 0.65, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: true, amount: 0.5 }}
                  transition={{
                    type: "spring",
                    stiffness: 320,
                    damping: 22,
                    delay: 0.08,
                  }}
                  className={`grid size-[50px] place-items-center rounded-full border-2 bg-white shadow-[0_10px_28px_-8px_rgba(37,115,226,0.45)] md:size-[54px] dark:bg-[#141821] ${
                    isWarm
                      ? "border-[#E59866] text-[#D97706] dark:border-[#F59E0B] dark:text-[#FBBF24]"
                      : "border-[#2573E2] text-[#2573E2] dark:border-[#60A5FA] dark:text-[#60A5FA]"
                  }`}
                >
                  <Icon size={24} />
                </motion.div>
              </div>

              {/* Card Body */}
              <div
                className={`col-start-2 rounded-[22px] border border-black/8 bg-white p-5 shadow-[0_12px_32px_-20px_rgba(12,20,38,0.22)] transition-colors hover:border-[#2573E2]/35 sm:p-6 dark:border-white/10 dark:bg-[#141821] dark:hover:border-[#60A5FA]/40 ${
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

                <ul className="mt-3 space-y-1.5 text-[14px] leading-relaxed text-[#4B5563] dark:text-slate-300">
                  {stage.points.map((pt, i) => (
                    <motion.li
                      key={pt}
                      initial={
                        reduce
                          ? false
                          : { opacity: 0, x: isLeft ? -10 : 10 }
                      }
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, amount: 0.4 }}
                      transition={{
                        duration: 0.4,
                        delay: 0.1 + i * 0.05,
                        ease: EASE_OUT,
                      }}
                    >
                      • {pt}
                    </motion.li>
                  ))}
                </ul>
              </div>
            </motion.article>
          );
        })}
      </div>
    </div>
  );
}
