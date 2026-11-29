import React from "react";
import { Link } from "react-router-dom";
import { Tag, CTABanner } from "../components/UI";
import SEO from "../components/SEO";
import { FOUNDER, CULTURE_VALUES, TEAM_MEMBERS } from "../data/team.js";

const toSlug = (name) =>
  name
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

export default function Team() {
  return (
    <div className="overflow-x-hidden">
      <SEO
        title="Our Team"
        description="Meet the strategists, designers, and developers behind Sociesto — the people driving every brand's growth."
        path="/team"
      />
      {/* Founder hero */}
      <section data-reveal className="reveal-up container-page pt-10 relative overflow-visible team-hero-section">
        <Tag>Our Founder</Tag>
        <div className="mt-5 grid grid-cols-1 items-stretch gap-10 lg:grid-cols-2 relative z-10">
          <div className="flex items-stretch justify-center lg:justify-start">
            <div className="relative w-full max-w-[460px]">
              <div className="absolute -left-6 -top-6 h-44 w-44 rounded-full bg-gradient-to-br from-brand/20 to-pink-50 blur-[28px]" aria-hidden="true" />
 
              <div className="relative aspect-square w-full overflow-hidden rounded-[32px] border-4 border-white/90 bg-white shadow-xl">
                <img
                  src={FOUNDER.image || "/team/founder.jpg"}
                  alt={`Founder — ${FOUNDER.name}`}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover object-top"
                />
                <div className="absolute bottom-6 left-6 right-6">
                  <span className="inline-flex items-center rounded-full bg-brand px-3 py-2 text-sm font-bold uppercase text-white shadow-sm">{FOUNDER.name}</span>
                </div>
              </div>
            </div>
          </div>
          <div className="lg:pl-8 flex flex-col justify-center">
            <h1 className="font-georgia text-3xl font-bold leading-tight text-ink sm:text-4xl">
              Meet <span className="text-brand">{FOUNDER.name}</span>
            </h1>
            <p className="mt-4 max-w-prose text-ink/75">
              {FOUNDER.bio}
            </p>

            <div className="mt-5 flex flex-wrap gap-3">
              <Link to="/contact" className="btn-primary">Work with {FOUNDER.name.split(" ")[0]}</Link>
              <a href={FOUNDER.linkedin} target="_blank" rel="noreferrer" className="btn-outline">Connect on LinkedIn</a>
            </div>

            <div className="mt-6 grid grid-cols-3 gap-4 max-w-xs">
              {FOUNDER.stats.map((st) => (
                <div key={st.label}>
                  <p className="font-georgia text-2xl font-bold text-brand">{st.value}</p>
                  <p className="text-xs font-semibold text-ink/70">{st.label}</p>
                </div>
              ))}
            </div>

            <blockquote className="mt-6 rounded-lg border-l-2 border-brand/40 bg-white/60 p-4 italic text-ink/70">
              "{FOUNDER.quote}"
            </blockquote>
          </div>
        </div>
      </section>

      {/* Culture / values */}
      <section data-reveal className="reveal-up mt-24 py-4">
        <div className="container-page">
          <div className="text-center">
            <Tag>Our Culture</Tag>
            <h2 className="font-georgia mt-4 text-3xl font-bold text-ink sm:text-4xl">
              What Drives Us <span className="text-brand">Every Day.</span>
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-sm text-ink/70">
              The values that shape how we work together and with every brand we partner with.
            </p>
          </div>
          <div className="mt-10 grid grid-cols-1 gap-6 text-left sm:grid-cols-2 lg:grid-cols-4">
            {CULTURE_VALUES.map((v) => (
              <div key={v.title} data-reveal className={`reveal-up card ${v.tone} overflow-hidden p-6`}>
                <p className="font-georgia text-lg font-bold text-ink">{v.title}</p>
                <p className="mt-2 text-sm leading-relaxed text-ink/70">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team grid */}
      <section data-reveal className="reveal-up bg-[#f2dcc0] border-y border-black/5 mt-16 py-16 text-center">
        <div className="container-page">
          <Tag>Our Team</Tag>
          <h2 className="font-georgia mt-4 text-3xl font-bold text-ink sm:text-4xl">
            Meet The People Behind <span className="text-brand">Sociesto.</span>
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-ink/70">
            Every member of our team brings unique expertise, fresh
            perspectives, and a shared passion for helping brands succeed.
          </p>

          <div className="mt-10 grid grid-cols-1 gap-6 text-left sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
            {TEAM_MEMBERS.map((m) => (
              <div key={m.name} data-reveal className={`reveal-up card ${m.tone} overflow-hidden`}>
                <div className="aspect-square w-full overflow-hidden bg-white/60">
                  <img
                    src={m.image || `/team/${toSlug(m.name)}.jpg`}
                    alt={m.name}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover object-top"
                  />
                </div>
                <div className="p-5">
                  <p className="font-georgia text-lg font-bold text-ink">{m.name}</p>
                  <p className={`text-xs font-bold uppercase tracking-wide text-white inline-block max-w-full mt-1 px-2 py-0.5 rounded-full ${m.color}`}>
                    {m.role}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-ink/70">{m.desc}</p>
                  <a
                    href={m.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-outline mt-4 w-full !py-2 text-xs"
                  >
                    Work With {m.name.split(" ")[0]}
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Careers strip */}
      <section data-reveal className="reveal-up container-page mt-16">
        <div className="flex flex-col items-center gap-5 rounded-[28px] border border-brand/20 bg-brand/5 p-8 text-center sm:flex-row sm:justify-between sm:text-left">
          <div>
            <p className="text-xs font-bold uppercase tracking-wide text-brand">We're Hiring</p>
            <h3 className="font-georgia mt-1 text-xl font-bold text-ink">Want To Join The Team?</h3>
            <p className="mt-1 text-sm text-ink/70">We're always looking for curious, driven people across strategy, design, and development.</p>
          </div>
          <Link to="/careers" className="btn-primary whitespace-nowrap">View Open Roles</Link>
        </div>
      </section>

      <CTABanner
        eyebrow="Let's Build Something Great"
        title="Great People."
        highlight="Better Results."
        description="Let's collaborate and build something remarkable together. Whether you're launching a new brand, scaling your business, or transforming your digital presence, our team is ready to help."
      />
    </div>
  );
}