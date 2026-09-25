import React from "react";
import { Link } from "react-router-dom";
import { Tag, CTABanner } from "../components/UI";
import SEO from "../components/SEO";
import { ROLES } from "../data/careers.js";

const CARD_TONES = ["card--orange", "card--sky", "card--yellow", "card--mint"];

export default function Careers() {
  return (
    <div className="overflow-x-hidden">
      <SEO
        title="Careers"
        description="Explore open roles at Sociesto and apply to join our strategy, design, and development team."
        path="/careers"
      />
      <section data-reveal className="reveal-up container-page pt-10 text-center">
        <Tag>We're Hiring</Tag>
        <h1 className="font-georgia mt-5 text-4xl font-bold leading-tight text-ink sm:text-5xl">
          Build Your Career <span className="text-brand">With Us.</span>
        </h1>
        <p className="mx-auto mt-5 max-w-2xl text-ink/70">
          We're always looking for curious, driven people across strategy, design, and development.
          Explore our open roles below and apply directly online.
        </p>
      </section>

      <section data-reveal className="reveal-up container-page mt-14 pb-16">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {ROLES.map((role, i) => (
            <div key={role.slug} data-reveal className={`reveal-up card ${CARD_TONES[i % CARD_TONES.length]} overflow-hidden p-6`}>
              <span className="rounded-full bg-brand/10 px-3 py-1 text-[11px] font-bold uppercase tracking-wide text-brand">
                {role.department}
              </span>
              <h3 className="font-georgia mt-3 text-xl font-bold text-ink">{role.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink/70">{role.summary}</p>
              <div className="mt-4 flex flex-wrap gap-2 text-xs font-semibold text-ink/60">
                <span className="rounded-full bg-white/70 px-3 py-1">{role.location}</span>
                <span className="rounded-full bg-white/70 px-3 py-1">{role.type}</span>
                <span className="rounded-full bg-white/70 px-3 py-1">{role.experience}</span>
              </div>
              <Link to={`/careers/${role.slug}`} className="btn-primary mt-5 w-full">
                View Role &amp; Details
              </Link>
            </div>
          ))}
        </div>

        {ROLES.length === 0 && (
          <p className="text-center text-ink/70">There are no open roles right now — check back soon.</p>
        )}
      </section>

      <CTABanner
        eyebrow="Don't See A Fit?"
        title="We're Always Open"
        highlight="To Meeting New People."
        description="If you don't see a role that matches your skills but think you'd be a great fit for Sociesto, reach out anyway — we'd love to hear from you."
        ctaLabel="Get In Touch"
        ctaTo="/contact"
      />
    </div>
  );
}
