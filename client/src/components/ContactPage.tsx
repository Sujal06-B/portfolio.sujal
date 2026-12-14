import { useEffect, useState } from "react";
import { ArrowRight, CheckCircle2, Globe, Linkedin } from "lucide-react";
import type { Lang } from "@/src/data/site-data";

interface ContactPageProps {
  lang: Lang;
  initialMessage?: string;
}

const PROJECT_TYPES = [
  "DevOps / SRE Role",
  "Cloud & Terraform IaC",
  "CI/CD Pipeline Automation",
  "Kubernetes & Docker",
  "Full-Stack MERN App",
  "Python / Django & AI",
  "Just saying hi 👋",
];

const SOURCES = [
  "Google",
  "LinkedIn",
  "Instagram",
  "YouTube",
  "A friend or colleague",
  "Other",
];

export function ContactPage({ lang, initialMessage = "" }: ContactPageProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState(initialMessage);
  const [selectedTypes, setSelectedTypes] = useState<string[]>([]);
  const [source, setSource] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (initialMessage) {
      setMessage(initialMessage);
      setSubmitted(false);
    }
  }, [initialMessage]);

  const toggleType = (label: string) => {
    setSelectedTypes((prev) =>
      prev.includes(label) ? prev.filter((t) => t !== label) : [...prev, label]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen w-full bg-white text-[#111111] dark:bg-[#0E1015] dark:text-white">
      <section className="mx-auto w-full max-w-[1180px] px-5 pt-32 pb-24 sm:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[0.88fr_1.12fr] lg:gap-16">
          {/* Left Column: Info + What happens next */}
          <div>
            <p className="text-[13px] font-semibold tracking-[0.08em] text-[#2573E2] uppercase dark:text-[#60A5FA]">
              {lang === "ja" ? "お問い合わせ" : "Contact"}
            </p>
            <h1 className="mt-2 text-[clamp(2.4rem,5vw,3.6rem)] leading-[1.06] font-semibold tracking-[-0.035em]">
              {lang === "ja" ? "採用・プロジェクトのご相談" : "Let's build and ship reliably."}
            </h1>
            <p className="mt-4 text-[16px] leading-relaxed text-[#525252] dark:text-slate-400">
              {lang === "ja"
                ? "マハラシュトラ州コラプールを拠点に、ベンガルール・プネー・ムンバイ・ハイデラバードおよびリモートでの業務に対応しています。"
                : "Based in Kolhapur, MH, India - open to DevOps, Cloud, SRE, and Full-Stack opportunities in Bengaluru, Pune, Mumbai, Hyderabad, or Remote."}
            </p>

            <div className="mt-6 flex flex-wrap gap-3 text-[14px] font-medium text-[#374151] dark:text-slate-300">
              <span className="inline-flex items-center gap-2 rounded-full border border-black/10 px-3.5 py-1.5 dark:border-white/12">
                <Globe className="size-4 text-[#2573E2]" />
                <span>+91 7410109645 · bolkesujal@gmail.com</span>
              </span>
              <a
                href="https://linkedin.com/in/sujalbolke"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-black/10 px-3.5 py-1.5 transition-colors hover:border-[#2573E2] hover:text-[#2573E2] dark:border-white/12"
              >
                <Linkedin className="size-4 text-[#2573E2]" />
                <span>Sujal N. Bolke on LinkedIn</span>
              </a>
            </div>

            <div className="mt-10 rounded-[22px] border border-black/8 bg-[#F8FAFC] p-6 dark:border-white/10 dark:bg-[#141821]">
              <h2 className="text-[16px] font-semibold">What happens next</h2>
              <ol className="mt-5 space-y-4">
                {[
                  "I reply within 24 hours via email or phone.",
                  "We align on role requirements, cloud architecture, or full-stack scope.",
                  "Ready to contribute immediately across CI/CD, AWS, Kubernetes, and MERN/Python.",
                ].map((text, idx) => (
                  <li key={idx} className="flex items-start gap-3.5 text-[14.5px] leading-relaxed">
                    <span className="grid size-6 shrink-0 place-items-center rounded-full bg-[#347BE5] text-[12px] font-bold text-white">
                      {idx + 1}
                    </span>
                    <span className="text-[#374151] dark:text-slate-300">{text}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          {/* Right Column: Interactive Form */}
          <div className="rounded-[26px] border border-black/8 bg-white p-6 shadow-[0_18px_45px_-25px_rgba(12,24,48,0.2)] sm:p-9 dark:border-white/10 dark:bg-[#141821]">
            {submitted ? (
              <div className="flex flex-col items-center py-12 text-center">
                <div className="grid size-14 place-items-center rounded-full bg-emerald-500/15 text-emerald-600 dark:text-emerald-400">
                  <CheckCircle2 className="size-8" />
                </div>
                <h2 className="mt-5 text-[24px] font-semibold">Message received!</h2>
                <p className="mt-2 max-w-[380px] text-[15px] leading-relaxed text-[#525252] dark:text-slate-400">
                  Thanks, <strong>{name}</strong>. I usually reply within 1–2 days to{" "}
                  <strong>{email}</strong>.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setName("");
                    setEmail("");
                    setMessage("");
                    setSelectedTypes([]);
                  }}
                  className="mt-7 cursor-pointer rounded-full border border-black/15 px-5 py-2.5 text-[14px] font-medium hover:bg-black/5 dark:border-white/15 dark:hover:bg-white/10"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-[13.5px] font-semibold text-[#111111] dark:text-slate-200"
                    >
                      Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name"
                      className="mt-1.5 w-full rounded-xl border border-black/12 bg-white px-4 py-3 text-[15px] outline-none transition-colors focus:border-[#2573E2] dark:border-white/12 dark:bg-[#0E1015]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-[13.5px] font-semibold text-[#111111] dark:text-slate-200"
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@company.com"
                      className="mt-1.5 w-full rounded-xl border border-black/12 bg-white px-4 py-3 text-[15px] outline-none transition-colors focus:border-[#2573E2] dark:border-white/12 dark:bg-[#0E1015]"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-[13.5px] font-semibold text-[#111111] dark:text-slate-200"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell me a little about your business and what you'd like to build..."
                    className="mt-1.5 w-full rounded-xl border border-black/12 bg-white px-4 py-3 text-[15px] leading-relaxed outline-none transition-colors focus:border-[#2573E2] dark:border-white/12 dark:bg-[#0E1015]"
                  />
                </div>

                <div>
                  <span className="block text-[13.5px] font-semibold text-[#111111] dark:text-slate-200">
                    Or pick what you need
                  </span>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {PROJECT_TYPES.map((type) => {
                      const active = selectedTypes.includes(type);
                      return (
                        <button
                          key={type}
                          type="button"
                          onClick={() => toggleType(type)}
                          aria-pressed={active}
                          className={`cursor-pointer rounded-xl border px-3.5 py-2 text-[13px] font-medium transition-colors ${
                            active
                              ? "border-[#2573E2] bg-[#2573E2] text-white"
                              : "border-black/10 bg-[#F8FAFC] text-[#374151] hover:border-[#2573E2] dark:border-white/10 dark:bg-[#0E1015] dark:text-slate-300"
                          }`}
                        >
                          {type}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-source"
                    className="block text-[13.5px] font-semibold text-[#111111] dark:text-slate-200"
                  >
                    How did you find me?
                  </label>
                  <select
                    id="contact-source"
                    value={source}
                    onChange={(e) => setSource(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-black/12 bg-white px-4 py-3 text-[14.5px] outline-none focus:border-[#2573E2] dark:border-white/12 dark:bg-[#0E1015]"
                  >
                    <option value="">Choose one (optional)</option>
                    {SOURCES.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </div>

                <button
                  type="submit"
                  className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#111111] px-6 py-3.5 text-[15px] font-semibold text-white transition-colors hover:bg-[#2573E2] dark:bg-white dark:text-[#111111] dark:hover:bg-[#60A5FA]"
                >
                  <span>Send Message</span>
                  <ArrowRight className="size-4" />
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
