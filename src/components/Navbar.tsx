import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { SITE_CONFIG } from "../data/config";

const NAV_LINKS = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Services", to: "/services" },
  { label: "Blogs", to: "/blogs" },
  { label: "Team", to: "/team" },
  { label: "Careers", to: "/careers" },
  { label: "Contact", to: "/contact" },
];

export default function Navbar() {
  const location = useLocation();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-black/[0.06] shadow-[0_4px_18px_rgba(92,49,18,0.05)]" style={{ backgroundColor: 'rgba(217,154,108,0.35)' }}>
      <div className="container-page flex items-center justify-between py-3.5">
        <Link
          to="/"
          className="inline-flex items-center gap-3 rounded-full border border-black/[0.06] bg-white px-3 py-2 shadow-sm"
        >
          <span className="font-georgia text-2xl font-bold tracking-wide text-ink whitespace-nowrap">
            Socie<span className="text-brand">sto</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-2 rounded-full border border-black/[0.06] bg-white p-1.5 lg:flex">
          {NAV_LINKS.map((item) => {
            const isActive =
              item.to === "/"
                ? location.pathname === "/"
                : location.pathname.startsWith(item.to);
            return (
              <Link
                key={item.to}
                to={item.to}
                className={`nav-pill font-body text-[13px] font-bold uppercase tracking-[0.2em] transition-all ${
                  isActive ? "nav-pill--active" : "text-ink/75 hover:text-brand"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={SITE_CONFIG.portfolioUrl}
            target={SITE_CONFIG.portfolioUrl !== "#" ? "_blank" : undefined}
            rel={SITE_CONFIG.portfolioUrl !== "#" ? "noopener noreferrer" : undefined}
            className="btn-primary !py-3 !px-6"
          >
            Portfolio
          </a>
        </div>

        <button
          className="flex h-11 w-11 items-center justify-center rounded-full border border-black/[0.06] bg-white lg:hidden"
          aria-label="Toggle menu"
          onClick={() => setOpen((v) => !v)}
        >
          <span className="flex flex-col gap-[5px]">
            <span className={`block h-[2px] w-6 bg-ink transition-transform ${open ? "translate-y-[7px] rotate-45" : ""}`} />
            <span className={`block h-[2px] w-6 bg-ink transition-opacity ${open ? "opacity-0" : ""}`} />
            <span className={`block h-[2px] w-6 bg-ink transition-transform ${open ? "-translate-y-[7px] -rotate-45" : ""}`} />
          </span>
        </button>
      </div>

      {open && (
        <nav className="mobile-menu lg:hidden">
          {NAV_LINKS.map((item) => {
            const isActive =
              item.to === "/"
                ? location.pathname === "/"
                : location.pathname.startsWith(item.to);
            return (
              <Link
                key={item.to}
                to={item.to}
                className={`font-body py-2.5 text-base font-semibold uppercase tracking-[0.18em] border-b border-black/5 ${
                  isActive ? "text-brand" : "text-ink"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
          <a
            href={SITE_CONFIG.portfolioUrl}
            target={SITE_CONFIG.portfolioUrl !== "#" ? "_blank" : undefined}
            rel={SITE_CONFIG.portfolioUrl !== "#" ? "noopener noreferrer" : undefined}
            className="btn-primary mt-4 w-full"
          >
            Portfolio
          </a>
        </nav>
      )}
    </header>
  );
}
