import { useCallback, useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { AboutPage } from "@/src/components/AboutPage";
import { BlogPage } from "@/src/components/BlogPage";
import { ContactPage } from "@/src/components/ContactPage";
import { DetailModal, type ActiveModal } from "@/src/components/DetailModal";
import { FloatingEyes } from "@/src/components/FloatingEyes";
import { Footer } from "@/src/components/Footer";
import { HomePage } from "@/src/components/HomePage";
import { Navbar } from "@/src/components/Navbar";
import { WorkPage } from "@/src/components/WorkPage";
import type { Lang, RoutePath } from "@/src/data/site-data";

const VALID_ROUTES = new Set<RoutePath>([
  "/",
  "/work",
  "/about",
  "/contact",
  "/blog",
  "/privacy",
]);

const BASE_PREFIX = (import.meta.env.BASE_URL || "/").replace(/\/$/, "");

function stripBase(pathname: string): RoutePath {
  const clean =
    BASE_PREFIX && pathname.startsWith(BASE_PREFIX)
      ? pathname.slice(BASE_PREFIX.length) || "/"
      : pathname;
  return VALID_ROUTES.has(clean as RoutePath) ? (clean as RoutePath) : "/";
}

function readInitialRoute(): RoutePath {
  try {
    const redirected = sessionStorage.getItem("spa_redirect");
    if (redirected) {
      sessionStorage.removeItem("spa_redirect");
      return stripBase(redirected);
    }
  } catch {
    // ignore storage errors
  }
  return stripBase(window.location.pathname);
}

export default function App() {
  const [route, setRoute] = useState<RoutePath>(readInitialRoute);
  const [lang, setLang] = useState<Lang>("en");
  const [dark, setDark] = useState(false);
  const [contactPrefill, setContactPrefill] = useState("");
  const [modal, setModal] = useState<ActiveModal>(null);
  const themeTimerRef = useRef<number | null>(null);

  const toggleDark = useCallback(
    (event?: React.MouseEvent<HTMLButtonElement>) => {
      const nextDark = !dark;
      const root = document.documentElement;
      const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      const docWithVt = document as Document & {
        startViewTransition?: (cb: () => void) => {
          ready: Promise<void>;
        };
      };

      if (!prefersReducedMotion && typeof docWithVt.startViewTransition === "function") {
        const rect = event?.currentTarget?.getBoundingClientRect();
        const x = rect ? rect.left + rect.width / 2 : window.innerWidth / 2;
        const y = rect ? rect.top + rect.height / 2 : 44;
        const endRadius = Math.hypot(
          Math.max(x, window.innerWidth - x),
          Math.max(y, window.innerHeight - y)
        );

        const transition = docWithVt.startViewTransition(() => {
          flushSync(() => {
            root.classList.toggle("dark", nextDark);
            setDark(nextDark);
          });
        });

        transition.ready.then(() => {
          root.animate(
            {
              clipPath: [
                `circle(0px at ${x}px ${y}px)`,
                `circle(${endRadius}px at ${x}px ${y}px)`,
              ],
            },
            {
              duration: 1150,
              easing: "cubic-bezier(0.22, 1, 0.36, 1)",
              pseudoElement: "::view-transition-new(root)",
            }
          );
        });
        return;
      }

      // Fallback for browsers without View Transitions API
      root.classList.add("theme-transitioning");
      if (themeTimerRef.current !== null) {
        window.clearTimeout(themeTimerRef.current);
      }
      themeTimerRef.current = window.setTimeout(() => {
        root.classList.remove("theme-transitioning");
        themeTimerRef.current = null;
      }, 950);
      setDark(nextDark);
    },
    [dark]
  );

  // Sync dark mode class on <html>
  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);

  // Sync html lang attribute
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  // Support browser back/forward navigation
  useEffect(() => {
    const onPop = () => {
      setRoute(readInitialRoute());
    };
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  const navigate = useCallback(
    (next: RoutePath, opts?: { hash?: string; prefill?: string }) => {
      if (opts?.prefill !== undefined) {
        setContactPrefill(opts.prefill);
      }
      const targetUrl = `${BASE_PREFIX}${next === "/" ? "/" : next}`;
      if (window.location.pathname !== targetUrl) {
        window.history.pushState({}, "", targetUrl);
      }
      setRoute(next);

      if (opts?.hash) {
        window.setTimeout(() => {
          const el = document.getElementById(opts.hash!);
          if (el) el.scrollIntoView({ behavior: "smooth" });
        }, 60);
      } else {
        window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
      }
    },
    []
  );

  return (
    <div className="min-h-screen w-full bg-white text-[#111111] dark:bg-[#0E1015] dark:text-white">
      <Navbar
        route={route}
        onNavigate={navigate}
        lang={lang}
        onToggleLang={() => setLang((l) => (l === "en" ? "ja" : "en"))}
        dark={dark}
        onToggleDark={toggleDark}
      />

      <main>
        {route === "/" && (
          <HomePage
            lang={lang}
            dark={dark}
            onNavigate={navigate}
            onSelectProject={(item) => setModal({ kind: "project", item })}
            onSelectApp={(item) => setModal({ kind: "app", item })}
            onSelectService={(item) => setModal({ kind: "service", item })}
            onSelectHobby={(item) => setModal({ kind: "hobby", item })}
          />
        )}

        {route === "/work" && (
          <WorkPage
            lang={lang}
            dark={dark}
            onSelectProject={(item) => setModal({ kind: "project", item })}
            onSelectApp={(item) => setModal({ kind: "app", item })}
          />
        )}

        {route === "/about" && (
          <AboutPage
            lang={lang}
            onContact={() => navigate("/contact")}
            onSelectApp={(item) => setModal({ kind: "app", item })}
          />
        )}

        {route === "/contact" && (
          <ContactPage lang={lang} initialMessage={contactPrefill} />
        )}

        {route === "/blog" && (
          <BlogPage
            lang={lang}
            onSelectPost={(item) => setModal({ kind: "post", item })}
          />
        )}

        {route === "/privacy" && (
          <section className="mx-auto w-full max-w-[820px] px-5 pt-32 pb-24 sm:px-10">
            <h1 className="text-[36px] font-semibold tracking-tight">Privacy Policy</h1>
            <p className="mt-4 text-[15.5px] leading-relaxed text-[#4B5563] dark:text-slate-300">
              This portfolio website respects your privacy. No invasive ad trackers or third-party
              data brokers are used. Information submitted through the contact form is used solely
              to reply to your project inquiry.
            </p>
          </section>
        )}
      </main>

      <Footer lang={lang} dark={dark} onNavigate={navigate} hideCta={route === "/contact"} />

      <FloatingEyes
        onStartProject={() => navigate("/contact")}
        side={route === "/work" ? "left" : "right"}
      />

      <DetailModal
        modal={modal}
        onClose={() => setModal(null)}
        onContactWithMessage={(prefill) => navigate("/contact", { prefill })}
      />
    </div>
  );
}
