import { useState, type FormEvent } from "react";
import { Check, Copy, Download, Mail, Phone, Send } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { MaskedHeading } from "@/components/MaskedHeading";
import { PROFILE, type Lang } from "@/data/site-data";

interface ContactPageProps {
  lang: Lang;
  initialMessage?: string;
}

export function ContactPage({ lang, initialMessage = "" }: ContactPageProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState(initialMessage);
  const [copied, setCopied] = useState(false);
  const [sent, setSent] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio Inquiry from ${name || "Recruiter"}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    setSent(true);
  };

  return (
    <div className="w-full bg-white text-[#111111] dark:bg-[#0E1015] dark:text-white">
      <section className="mx-auto w-full max-w-[1060px] px-5 pt-32 pb-24 sm:px-10">
        <p className="text-[13px] font-semibold tracking-[0.08em] text-[#2573E2] uppercase dark:text-[#60A5FA]">
          {lang === "hi" ? "संपर्क करें" : "Get in touch"}
        </p>
        <MaskedHeading
          text={lang === "hi" ? "आइए मिलकर काम करें" : "Let's engineer something reliable"}
          className="mt-2 text-[clamp(2.2rem,5vw,3.8rem)] leading-[1.06] font-semibold tracking-[-0.035em]"
        />
        <p className="mt-3 max-w-[600px] text-[16.5px] leading-relaxed text-[#525252] dark:text-slate-400">
          Open to full-time DevOps Engineer, Cloud Engineer, SRE, and Full-Stack (MERN / Python) roles across {PROFILE.workModes}.
        </p>

        <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-[0.95fr_1.05fr]">
          {/* Direct Contact Cards */}
          <div className="space-y-4">
            <div className="rounded-[22px] border border-black/8 bg-[#F8FAFC] p-6 dark:border-white/10 dark:bg-[#141821]">
              <h2 className="text-[18px] font-semibold">Direct Channels</h2>
              <div className="mt-4 space-y-3">
                <div className="flex items-center justify-between gap-3 rounded-xl border border-black/8 bg-white p-3.5 dark:border-white/10 dark:bg-[#0E1015]">
                  <a href={`mailto:${PROFILE.email}`} className="flex items-center gap-3 text-[14.5px] font-medium hover:text-[#2573E2]">
                    <Mail className="size-4.5 text-[#2573E2] dark:text-[#60A5FA]" />
                    <span>{PROFILE.email}</span>
                  </a>
                  <button
                    type="button"
                    onClick={copyEmail}
                    className="inline-flex cursor-pointer items-center gap-1 rounded-lg bg-[#F4F6FA] px-2.5 py-1 text-[12px] font-semibold dark:bg-[#1B2230]"
                  >
                    {copied ? <Check className="size-3.5 text-[#22C55E]" /> : <Copy className="size-3.5" />}
                    <span>{copied ? "Copied" : "Copy"}</span>
                  </button>
                </div>

                <a
                  href={PROFILE.phoneHref}
                  className="flex items-center gap-3 rounded-xl border border-black/8 bg-white p-3.5 text-[14.5px] font-medium hover:border-[#2573E2] dark:border-white/10 dark:bg-[#0E1015]"
                >
                  <Phone className="size-4.5 text-[#2573E2] dark:text-[#60A5FA]" />
                  <span>{PROFILE.phone}</span>
                </a>

                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 rounded-xl border border-black/8 bg-white p-3.5 text-[14.5px] font-medium hover:border-[#2573E2] dark:border-white/10 dark:bg-[#0E1015]"
                >
                  <FaLinkedin className="size-4.5 text-[#2573E2] dark:text-[#60A5FA]" />
                  <span>linkedin.com/in/sujalbolke/</span>
                </a>

                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 rounded-xl border border-black/8 bg-white p-3.5 text-[14.5px] font-medium hover:border-[#2573E2] dark:border-white/10 dark:bg-[#0E1015]"
                >
                  <FaGithub className="size-4.5 text-[#2573E2] dark:text-[#60A5FA]" />
                  <span>github.com/Sujal06-B</span>
                </a>
              </div>

              <a
                href={PROFILE.resumeUrl}
                download="Sujal_Bolke_Resume.pdf"
                className="mt-5 flex w-full items-center justify-center gap-2 rounded-full bg-[#111111] px-5 py-3 text-[14.5px] font-semibold text-white hover:bg-[#2573E2] dark:bg-white dark:text-[#111111]"
              >
                <Download className="size-4" />
                <span>Download Resume (PDF)</span>
              </a>
            </div>
          </div>

          {/* Quick Message Form */}
          <form
            onSubmit={handleSubmit}
            className="rounded-[22px] border border-black/8 bg-[#F8FAFC] p-6 dark:border-white/10 dark:bg-[#141821]"
          >
            <h2 className="text-[18px] font-semibold">Send a Message</h2>
            <div className="mt-4 space-y-4">
              <div>
                <label htmlFor="contact-name" className="block text-[13px] font-semibold">
                  Your Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Hiring Manager / Recruiter"
                  className="mt-1.5 w-full rounded-xl border border-black/10 bg-white px-4 py-2.5 text-[14.5px] outline-none focus:border-[#2573E2] dark:border-white/15 dark:bg-[#0E1015]"
                />
              </div>

              <div>
                <label htmlFor="contact-email" className="block text-[13px] font-semibold">
                  Your Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@company.com"
                  className="mt-1.5 w-full rounded-xl border border-black/10 bg-white px-4 py-2.5 text-[14.5px] outline-none focus:border-[#2573E2] dark:border-white/15 dark:bg-[#0E1015]"
                />
              </div>

              <div>
                <label htmlFor="contact-msg" className="block text-[13px] font-semibold">
                  Message / Role Details
                </label>
                <textarea
                  id="contact-msg"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Let's discuss a DevOps / Cloud / Full-Stack opportunity..."
                  className="mt-1.5 w-full rounded-xl border border-black/10 bg-white px-4 py-2.5 text-[14.5px] outline-none focus:border-[#2573E2] dark:border-white/15 dark:bg-[#0E1015]"
                />
              </div>

              <button
                type="submit"
                className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#2573E2] px-6 py-3 text-[14.5px] font-semibold text-white hover:bg-[#1D4ED8]"
              >
                <Send className="size-4" />
                <span>{sent ? "Opening Mail Client..." : "Send Message"}</span>
              </button>
            </div>
          </form>
        </div>
      </section>
    </div>
  );
}
