import React, { useState } from "react";
import { Link } from "react-router-dom";
import { SITE_CONFIG } from "../data/config";

const QUICK_LINKS = [
  { label: "Home", to: "/" },
  { label: "About Us", to: "/about" },
  { label: "Services", to: "/services" },
  { label: "Blogs", to: "/blogs" },
  { label: "Careers", to: "/careers" },
  { label: "Contact", to: "/contact" },
];

const SERVICES = [
  { label: "Brand Identity", slug: "brand-identity" },
  { label: "Web Design & Dev", slug: "web-design-dev" },
  { label: "Digital Marketing", slug: "digital-marketing" },
  { label: "Motion & Video", slug: "motion-video" },
];

const SOCIALS = [
  { label: "Instagram", href: "https://instagram.com/sociesto", path: "M12 2c2.7 0 3.06.01 4.12.06 1.06.05 1.79.22 2.43.47.66.26 1.22.6 1.77 1.15.55.55.89 1.11 1.15 1.77.25.64.42 1.37.47 2.43C21.99 8.94 22 9.3 22 12s-.01 3.06-.06 4.12c-.05 1.06-.22 1.79-.47 2.43a4.9 4.9 0 0 1-1.15 1.77 4.9 4.9 0 0 1-1.77 1.15c-.64.25-1.37.42-2.43.47C15.06 21.99 14.7 22 12 22s-3.06-.01-4.12-.06c-1.06-.05-1.79-.22-2.43-.47a4.9 4.9 0 0 1-1.77-1.15 4.9 4.9 0 0 1-1.15-1.77c-.25-.64-.42-1.37-.47-2.43C2.01 15.06 2 14.7 2 12s.01-3.06.06-4.12c.05-1.06.22-1.79.47-2.43.26-.66.6-1.22 1.15-1.77A4.9 4.9 0 0 1 5.45 2.53c.64-.25 1.37-.42 2.43-.47C8.94 2.01 9.3 2 12 2Zm0 1.8c-2.65 0-2.98.01-4.02.06-.87.04-1.34.18-1.65.3-.42.16-.71.35-1.02.66-.31.31-.5.6-.66 1.02-.12.31-.26.78-.3 1.65-.05 1.04-.06 1.37-.06 4.02s.01 2.98.06 4.02c.04.87.18 1.34.3 1.65.16.42.35.71.66 1.02.31.31.6.5 1.02.66.31.12.78.26 1.65.3 1.04.05 1.37.06 4.02.06s2.98-.01 4.02-.06c.87-.04 1.34-.18 1.65-.3.42-.16.71-.35 1.02-.66.31-.31.5-.6.66-1.02.12-.31.26-.78.3-1.65.05-1.04.06-1.37.06-4.02s-.01-2.98-.06-4.02c-.04-.87-.18-1.34-.3-1.65a2.75 2.75 0 0 0-.66-1.02 2.75 2.75 0 0 0-1.02-.66c-.31-.12-.78-.26-1.65-.3-1.04-.05-1.37-.06-4.02-.06Zm0 3.25a4.95 4.95 0 1 1 0 9.9 4.95 4.95 0 0 1 0-9.9Zm0 1.8a3.15 3.15 0 1 0 0 6.3 3.15 3.15 0 0 0 0-6.3Zm5.15-1.98a1.16 1.16 0 1 1-2.31 0 1.16 1.16 0 0 1 2.31 0Z" },
  { label: "LinkedIn", href: "https://linkedin.com/company/sociesto", path: "M6.94 5a1.94 1.94 0 1 1-3.88 0 1.94 1.94 0 0 1 3.88 0ZM3.28 8.5h3.32V21H3.28V8.5Zm6.02 0h3.18v1.71h.05c.44-.84 1.53-1.72 3.15-1.72 3.37 0 4 2.22 4 5.1V21h-3.32v-5.85c0-1.4-.03-3.2-1.95-3.2-1.96 0-2.26 1.53-2.26 3.1V21H9.3V8.5Z" },
  { label: "Facebook", href: "https://facebook.com/sociesto", path: "M13.5 21v-7.6h2.55l.38-2.96h-2.93V8.55c0-.86.24-1.44 1.47-1.44h1.57V4.46A21 21 0 0 0 14.3 4.3c-2.25 0-3.79 1.37-3.79 3.89v2.17H8v2.96h2.51V21h2.99Z" },
];

export default function Footer() {
  const [email, setEmail] = useState<string>("");
  const [status, setStatus] = useState<"idle"|"sending"|"success">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setStatus("sending");

    // Minimal client-side simulation of subscribe flow for now.
    await new Promise((res) => setTimeout(res, 650));
    setStatus("success");
    setEmail("");

    window.setTimeout(() => setStatus("idle"), 3500);
  };

  return (
    <footer className="bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.16),transparent_35%),linear-gradient(135deg,#b43b16,#ea6b2b)] text-white">
      <div className="container-page py-16">
        <div className="grid gap-10 lg:grid-cols-[1.16fr_0.7fr_0.7fr_0.8fr]">
          <div>
            <Link to="/" className="font-georgia text-2xl font-bold text-white">
              Socie<span className="text-amber-100">sto</span>
            </Link>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-white/75">
              Helping brands grow through thoughtful strategy, standout creative, and measurable digital performance.
            </p>
            <div className="mt-6 flex flex-wrap gap-2 text-sm text-white/80">
              <span className="rounded-full bg-white/10 px-3 py-1.5">{SITE_CONFIG.contactEmail}</span>
              <span className="rounded-full bg-white/10 px-3 py-1.5">{SITE_CONFIG.contactPhone}</span>
              <span className="rounded-full bg-white/10 px-3 py-1.5">{SITE_CONFIG.contactAddress}</span>
            </div>
            <div className="mt-6 flex gap-3">
              {SOCIALS.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={s.label}
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white hover:text-brand"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d={s.path} />
                  </svg>
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-georgia text-sm font-bold uppercase tracking-wide text-amber-100">Quick Links</h4>
            <ul className="mt-4 space-y-2 text-sm text-white/80">
              {QUICK_LINKS.map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className="transition-colors hover:text-white">
                    {l.label}
                  </Link>
                </li>
              ))}
              <li>
                <a
                  href={SITE_CONFIG.portfolioUrl}
                  target={SITE_CONFIG.portfolioUrl !== "#" ? "_blank" : undefined}
                  rel={SITE_CONFIG.portfolioUrl !== "#" ? "noopener noreferrer" : undefined}
                  className="transition-colors hover:text-white"
                >
                  Portfolio
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-georgia text-sm font-bold uppercase tracking-wide text-amber-100">Services</h4>
            <ul className="mt-4 space-y-2 text-sm text-white/80">
              {SERVICES.map((s) => (
                <li key={s.slug}>
                  <Link to={`/services/${s.slug}`} className="transition-colors hover:text-white">
                    {s.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-georgia text-base font-bold text-white">
              Stay Ahead <span className="text-amber-100">Of The Curve</span>
            </h4>
            <p className="mt-3 text-sm text-white/80">
              Get thoughtful growth ideas and campaign insights sent your way.
            </p>
            <form onSubmit={handleSubmit} className="mt-5 flex flex-col gap-3 sm:max-w-md" aria-live="polite">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="w-full rounded-full border border-white/25 bg-white/10 px-4 py-3 text-sm text-white placeholder:text-white/70 focus:border-white/50 focus:outline-none"
                aria-label="Email address"
              />
              <div className="flex items-center gap-3">
                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="rounded-full bg-white px-5 py-3 text-sm font-bold text-brand shadow-[0_12px_30px_rgba(255,255,255,0.18)] transition hover:bg-slate-50 disabled:opacity-60"
                >
                  {status === "sending" ? "Subscribing..." : "Subscribe"}
                </button>

                {status === "success" && (
                  <div className="rounded-full bg-white/10 px-4 py-2 text-sm font-semibold text-amber-100 shadow-sm">
                    ✓ Subscribed — check your inbox
                  </div>
                )}
              </div>
            </form>
          </div>
        </div>

        <div className="mt-10 border-t border-white/15 pt-6 text-sm text-white/85 sm:flex sm:items-center sm:justify-between">
          <p>© 2026 Sociesto. All rights reserved.</p>
          <p className="font-medium">Designed with purpose. Built for growth.</p>
        </div>
      </div>
    </footer>
  );
}
