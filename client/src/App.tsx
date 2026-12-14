import { useCallback, useEffect, useState } from "react";
import { CertificationsPage } from "@/components/CertificationsPage";
import { ContactPage } from "@/components/ContactPage";
import { DetailModal, type ActiveModal } from "@/components/DetailModal";
import { ExperiencePage } from "@/components/ExperiencePage";
import { FloatingEyes } from "@/components/FloatingEyes";
import { Footer } from "@/components/Footer";
import { HomePage } from "@/components/HomePage";
import { Navbar } from "@/components/Navbar";
import { OpenSourcePage } from "@/components/OpenSourcePage";
import { ProjectsPage } from "@/components/ProjectsPage";
import { SkillsPage } from "@/components/SkillsPage";
import { BASE_URL, type Lang, type RoutePath } from "@/data/site-data";

const VALID_ROUTES = new Set<RoutePath>([
  "/",
  "/skills",
  "/projects",
  "/certifications",
  "/open-source",
  "/experience",
  "/contact",
  "/privacy",
]);

const BASE_PREFIX = BASE_URL.replace(/\/$/, "");

function stripBase(pathname: string): RoutePath {
  const clean =
    BASE_PREFIX && pathname.startsWith(BASE_PREFIX)
      ? pathname.slice(BASE_PREFIX.length) || "/"
      : pathname;
  return VALID_ROUTES.has(clean as RoutePath) ? (clean as RoutePath) : "/";
}

function readInitialRoute(): RoutePath {
  return stripBase(window.location.pathname);
}

export default function App() {
  const [route, setRoute] = useState<RoutePath>(readInitialRoute);
  const [lang, setLang] = useState<Lang>("en");
  const [dark, setDark] = useState<boolean>(() => {
    try {
      return localStorage.getItem("sb-theme") === "dark";
    } catch {
      return false;
    }
  });
  const [contactPrefill, setContactPrefill] = useState("");
  const [modal, setModal] = useState<ActiveModal>(null);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    try {
      localStorage.setItem("sb-theme", dark ? "dark" : "light");
    } catch {
      // ignore storage errors
    }
  }, [dark]);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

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
    <div className="min-h-screen w-full bg-white text-[#111111] transition-colors duration-300 dark:bg-[#0E1015] dark:text-white">
      <Navbar
        route={route}
        onNavigate={navigate}
        lang={lang}
        onToggleLang={() => setLang((l) => (l === "en" ? "hi" : "en"))}
        dark={dark}
        onToggleDark={() => setDark((d) => !d)}
      />

      <main>
        {route === "/" && (
          <HomePage
            lang={lang}
            dark={dark}
            onNavigate={navigate}
            onSelectProject={(item) => setModal({ kind: "project", item })}
            onSelectTool={(item) => setModal({ kind: "tool", item })}
            onSelectService={(item) => setModal({ kind: "service", item })}
          />
        )}

        {route === "/skills" && <SkillsPage lang={lang} onNavigate={navigate} />}

        {route === "/projects" && (
          <ProjectsPage
            lang={lang}
            dark={dark}
            onSelectProject={(item) => setModal({ kind: "project", item })}
          />
        )}

        {route === "/certifications" && (
          <CertificationsPage
            lang={lang}
            onSelectCert={(item) => setModal({ kind: "cert", item })}
          />
        )}

        {route === "/open-source" && <OpenSourcePage lang={lang} />}

        {route === "/experience" && (
          <ExperiencePage lang={lang} onContact={() => navigate("/contact")} />
        )}

        {route === "/contact" && (
          <ContactPage lang={lang} initialMessage={contactPrefill} />
        )}

        {route === "/privacy" && (
          <section className="mx-auto w-full max-w-[820px] px-5 pt-32 pb-24 sm:px-10">
            <h1 className="text-[36px] font-semibold tracking-tight">Privacy Policy</h1>
            <p className="mt-4 text-[15.5px] leading-relaxed text-[#4B5563] dark:text-slate-300">
              This portfolio website respects your privacy. No invasive ad trackers or third-party
              data brokers are used. Information submitted through the contact form is used solely
              to reply to your inquiry.
            </p>
          </section>
        )}
      </main>

      <Footer lang={lang} onNavigate={navigate} hideCta={route === "/contact"} />

      <FloatingEyes
        onStartProject={() => navigate("/contact")}
        side={route === "/projects" ? "left" : "right"}
      />

      <DetailModal
        modal={modal}
        onClose={() => setModal(null)}
        onContactWithMessage={(prefill) => navigate("/contact", { prefill })}
      />
    </div>
  );
}
