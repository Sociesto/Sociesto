import React from "react";
import { Link } from "react-router-dom";

export function Tag({ children }: { children: React.ReactNode }) {
  return <span className="section-tag">{children}</span>;
}

export function StatBadge({ value, label }: { value: string; label: string }) {
  return (
    <div className="trust-stat flex items-center gap-4 rounded-3xl border border-brand/20 bg-[linear-gradient(135deg,rgba(255,255,255,0.98),rgba(255,239,220,0.94))] px-5 py-4 shadow-[0_12px_28px_rgba(110,57,23,0.1)] transition-[transform,box-shadow] duration-300 ease-out will-change-transform hover:-translate-y-2 hover:shadow-[0_18px_34px_rgba(232,84,39,0.18)]">
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brand/12 text-brand">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 12c2.7 0 4.9-2.2 4.9-4.9S14.7 2.2 12 2.2 7.1 4.4 7.1 7.1 9.3 12 12 12Zm0 2.5c-3.3 0-9.8 1.6-9.8 4.9v2.4h19.6v-2.4c0-3.3-6.5-4.9-9.8-4.9Z" />
        </svg>
      </span>
      <div>
        <p className="font-georgia text-2xl font-bold leading-tight text-brand">{value}</p>
        <p className="text-sm font-bold leading-tight text-ink/75">{label}</p>
      </div>
    </div>
  );
}

export function CTABanner({
  eyebrow,
  title,
  highlight,
  description,
  ctaLabel = "Contact Us",
  ctaTo = "/contact",
}: {
  eyebrow: string;
  title: string;
  highlight: string;
  description: string;
  ctaLabel?: string;
  ctaTo?: string;
}) {
  return (
    <section data-reveal className="reveal-up container-page py-14">
      <div className="cta-banner grid grid-cols-1 items-center gap-8 overflow-hidden rounded-[32px] bg-[linear-gradient(135deg,#de6334,#f2b54d)] p-8 sm:p-12 lg:grid-cols-2 shadow-[0_18px_45px_rgba(232,84,39,0.22)]">
        <div>
          <span className="inline-block rounded-full bg-white/20 px-4 py-1.5 text-xs font-bold uppercase tracking-wide text-white">
            {eyebrow}
          </span>
          <h2 className="font-georgia mt-4 text-3xl font-bold leading-tight text-white sm:text-4xl">
            {title} <span className="text-amber-50">{highlight}</span>
          </h2>
        </div>
        <div>
          <p className="cta-description text-white">{description}</p>
          <Link to={ctaTo} className="btn-white mt-6 inline-flex">
            {ctaLabel}
          </Link>
        </div>
      </div>
    </section>
  );
}
