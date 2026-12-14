import { useEffect, useRef, useState } from "react";
import { Languages, Menu, Moon, Sun, X } from "lucide-react";
import { Glassmorphism } from "@/src/components/Glassmorphism";
import { UI_COPY, type Lang, type RoutePath } from "@/src/data/site-data";
import { formatIstTime } from "@/src/lib/site-utils";

interface NavbarProps {
  route: RoutePath;
  onNavigate: (route: RoutePath, opts?: { hash?: string; prefill?: string }) => void;
  lang: Lang;
  onToggleLang: () => void;
  dark: boolean;
  onToggleDark: (event: React.MouseEvent<HTMLButtonElement>) => void;
}

export function Navbar({
  route,
  onNavigate,
  lang,
  onToggleLang,
  dark,
  onToggleDark,
}: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [ist, setIst] = useState(() => formatIstTime(new Date()));
  const pillRef = useRef<HTMLDivElement | null>(null);

  const handlePillPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "touch") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = pillRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    el.style.setProperty("--lg-x", `${x.toFixed(1)}%`);
    el.style.setProperty("--lg-y", `${y.toFixed(1)}%`);
    el.style.setProperty("--lg-o", "1");
  };

  const handlePillPointerLeave = () => {
    const el = pillRef.current;
    if (!el) return;
    el.style.setProperty("--lg-o", "0");
  };

  useEffect(() => {
    const tick = () => setIst(formatIstTime(new Date()));
    tick();
    const id = window.setInterval(tick, 10000);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const copy = UI_COPY[lang].nav;
  const onHeroTop = route === "/";

  const navItems: { label: string; target: RoutePath; hash?: string }[] = [
    { label: copy.myWork, target: "/work" },
    { label: copy.myHobbies, target: "/", hash: "hobbies" },
    { label: copy.contact, target: "/contact" },
    { label: copy.about, target: "/about" },
    { label: copy.blog, target: "/blog" },
  ];

  const handleLinkClick = (target: RoutePath, hash?: string) => {
    setMenuOpen(false);
    onNavigate(target, { hash });
  };

  return (
    <>
      {/* Live IST Clock - top-left */}
      <div
        aria-label={`India Standard Time ${ist.formatted}`}
        className={`absolute top-5 left-5 z-40 hidden select-none flex-col leading-none sm:flex ${
          onHeroTop ? "text-white drop-shadow-[0_1px_2px_rgba(12,34,78,0.35)]" : "text-[#111111] dark:text-white"
        }`}
      >
        <div className="flex items-center gap-1.5 text-[10px] font-semibold tracking-[0.1em] uppercase opacity-90">
          <span>IST</span>
          <span
            aria-hidden
            className="inline-block size-2 rounded-full bg-[#22C55E] shadow-[0_0_8px_rgba(34,197,94,0.85)]"
          />
        </div>
        <div className="mt-0.5 text-[15px] font-bold tracking-tight tabular-nums">
          {ist.formatted}
        </div>
      </div>

      {/* Floating Liquid Glass Pill Navbar - top-center */}
      <nav
        aria-label="Primary navigation"
        className="fixed top-4 left-1/2 z-50 w-[min(calc(100%-24px),550px)] -translate-x-1/2"
      >
        <Glassmorphism
          draggable
          blurIntensity="xl"
          shadowIntensity="md"
          glowIntensity="sm"
          displacementScale={24}
          borderRadius={menuOpen ? "26px" : "9999px"}
          tintClassName="bg-white/14 border border-white/60 dark:bg-[#0C121E]/28 dark:border-white/22"
          className="transition-[border-radius] duration-300 ease-out"
          onPointerMove={handlePillPointerMove}
          onPointerLeave={handlePillPointerLeave}
        >
          <div ref={pillRef} className="relative">
            {/* Restrained cursor-following specular sheen */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-0 transition-opacity duration-300"
              style={{
                opacity: "var(--lg-o, 0)",
                background:
                  "radial-gradient(240px circle at var(--lg-x, 50%) var(--lg-y, 50%), rgba(255,255,255,0.34), transparent 70%)",
              }}
            />
          <div className="flex h-[58px] items-center justify-between px-3.5 sm:px-4">
            <button
              type="button"
              onClick={() => handleLinkClick("/")}
              className="flex cursor-pointer items-center gap-2.5 rounded-full py-1 pr-2 text-left transition-opacity hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2573E2]"
              aria-label="Sujal N. Bolke Home"
            >
              <img
                src={`${import.meta.env.BASE_URL}images/site/sujal-avatar.jpg`}
                alt=""
                className="size-8 rounded-full object-cover object-top"
              />
              <span className="text-[13px] font-bold tracking-[0.04em] text-[#111111] uppercase sm:text-[14px] dark:text-white">
                SUJAL N. BOLKE
              </span>
            </button>

            <div className="flex items-center gap-1 sm:gap-1.5">
              <button
                type="button"
                onClick={onToggleLang}
                aria-label={lang === "en" ? "Translate to Japanese" : "Switch to English"}
                title={lang === "en" ? "日本語に切替" : "Switch to English"}
                className="grid size-9 cursor-pointer place-items-center rounded-full text-[#111111] transition-colors hover:bg-black/8 focus-visible:outline-2 focus-visible:outline-[#2573E2] dark:text-white dark:hover:bg-white/12"
              >
                <Languages className="size-[18px]" strokeWidth={2} />
              </button>

              <button
                type="button"
                onClick={(e) => onToggleDark(e)}
                aria-label={dark ? "Switch to light mode" : "Toggle dark mode"}
                title={dark ? "Light mode" : "Dark mode"}
                className="grid size-9 cursor-pointer place-items-center rounded-full text-[#111111] transition-colors duration-500 hover:bg-black/8 focus-visible:outline-2 focus-visible:outline-[#2573E2] dark:text-white dark:hover:bg-white/12"
              >
                <span
                  className={`grid place-items-center transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    dark ? "rotate-180" : "rotate-0"
                  }`}
                >
                  {dark ? (
                    <Sun className="size-[18px]" strokeWidth={2} />
                  ) : (
                    <Moon className="size-[18px] fill-current" strokeWidth={1.8} />
                  )}
                </span>
              </button>

              <button
                type="button"
                onClick={() => setMenuOpen((o) => !o)}
                aria-expanded={menuOpen}
                aria-label={menuOpen ? "Close menu" : "Open menu"}
                className="grid size-9 cursor-pointer place-items-center rounded-full text-[#111111] transition-colors hover:bg-black/8 focus-visible:outline-2 focus-visible:outline-[#2573E2] dark:text-white dark:hover:bg-white/12"
              >
                {menuOpen ? (
                  <X className="size-[19px]" strokeWidth={2.2} />
                ) : (
                  <Menu className="size-[19px]" strokeWidth={2.2} />
                )}
              </button>
            </div>
          </div>

          {/* Expandable dropdown inside the glass pill */}
          <div
            className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
              menuOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
            }`}
          >
            <div className="overflow-hidden">
              <ul className="border-t border-black/10 px-4 py-3 sm:px-5 dark:border-white/10">
                {navItems.map((item) => {
                  const isActive = !item.hash && route === item.target;
                  return (
                    <li key={item.label}>
                      <button
                        type="button"
                        onClick={() => handleLinkClick(item.target, item.hash)}
                        className={`flex w-full cursor-pointer items-center justify-between rounded-xl px-3 py-2.5 text-left text-[15px] font-medium transition-colors ${
                          isActive
                            ? "bg-[#2573E2]/12 text-[#2573E2] dark:bg-[#60A5FA]/15 dark:text-[#60A5FA]"
                            : "text-[#111111] hover:bg-black/6 dark:text-white/90 dark:hover:bg-white/8"
                        }`}
                      >
                        <span>{item.label}</span>
                        {isActive && (
                          <span className="size-1.5 rounded-full bg-[#2573E2] dark:bg-[#60A5FA]" />
                        )}
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
          </div>
        </Glassmorphism>
      </nav>
    </>
  );
}
