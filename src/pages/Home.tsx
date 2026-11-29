import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Tag, StatBadge } from "../components/UI";
import SEO from "../components/SEO";
import heroWoman from "../assets/homepage/Frame 7.webp";
import {
  ORBIT_ICONS,
  SOLUTIONS,
  GROWTH_STEPS,
  TESTIMONIALS,
  PROCESS_STEPS,
  INDUSTRIES,
  HOME_FAQS,
} from "../data/home.js";

export default function Home() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  return (
    <div className="overflow-x-hidden home-page">
      <SEO
        title="Sociesto — Build Digital Legacies"
        description="Sociesto helps brands grow through smart digital strategy, creative campaigns, and data-driven marketing."
        path="/"
      />
      <section className="container-page relative pt-6 md:pt-8">
        <div aria-hidden="true" className="hero-halo" />
        <div data-reveal className="reveal-up hero-stage relative z-[1] min-h-[450px] overflow-hidden rounded-[44px] border-[3px] border-[#1e82aa]/35 px-6 py-6 sm:px-10 lg:px-14 lg:py-8">
          <div className="absolute inset-0 hero-mesh" />
          <div className="hero-spotlight" />
          <div className="hero-blob hero-blob--left" />
          <div className="hero-blob hero-blob--right" />

          <div className="absolute left-[52%] top-[13%] hidden text-2xl font-black text-brand md:block">+</div>

          <div className="floating-chip floating-chip--one">Live Growth</div>
          <div className="floating-chip floating-chip--two">Creative Strategy</div>

          <div className="relative z-20 grid min-h-[372px] grid-cols-1 items-center gap-8 lg:grid-cols-[0.92fr_1.08fr] lg:gap-4">
            <div className="max-w-[30rem]">
              <Tag>GROWTH IN MOTION</Tag>
              <h1 className="font-georgia mt-4 text-4xl font-bold leading-[1.04] text-ink sm:text-5xl lg:text-[2.75rem]">
                <span className="font-body text-brand">Sharper</span> Strategies<br />
                <span className="font-body text-brand">Proven</span> Results<br />
                <span className="font-body text-brand">Stronger</span> Brands
              </h1>
              <p className="mt-5 max-w-[29rem] text-sm leading-snug text-ink sm:text-base">
                Every strategy starts with understanding - your brand, your audience, your vision. From first impression to lasting connection, we help you grow with clarity and confidence.
              </p>
              <Link to="/contact" className="btn-primary mt-7 inline-flex px-6 py-3 text-xs animate-pulse-glow">
                BOOK CONSULTATION
              </Link>
            </div>
          </div>

          <div className="pointer-events-none relative z-10 mx-auto mt-2 h-[300px] w-full max-w-[520px] sm:h-[360px] sm:max-w-[580px] lg:absolute lg:inset-x-auto lg:right-0 lg:top-0 lg:-bottom-[3px] lg:mx-0 lg:mt-0 lg:h-auto lg:w-[52%] lg:max-w-[620px]">
            <div className="absolute bottom-0 right-[18%] z-0 h-16 w-44 rounded-[999px] bg-white/40 blur-[2px] lg:right-[20%]" />

            <img
              src={heroWoman}
              alt="Marketing strategist promoting a brand"
              decoding="async"
              className="absolute inset-x-0 -bottom-[3px] z-20 mx-auto h-auto max-h-full w-auto object-contain object-bottom drop-shadow-[0_22px_38px_rgba(124,66,26,0.28)] lg:inset-x-auto lg:right-[6%] lg:mx-0"
            />

            <div className="absolute inset-0 z-10">
              {ORBIT_ICONS.map((icon, i) => (
                <img
                  key={i}
                  src={icon.src}
                  alt=""
                  aria-hidden="true"
                  className={`absolute ${icon.position} object-contain drop-shadow-[0_8px_16px_rgba(124,66,26,0.18)] animate-float-slow`}
                  style={{ width: icon.size, height: icon.size, animationDelay: `${i * 0.4}s` }}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Solutions */}
      <section data-reveal className="reveal-up container-page py-16">
        <Tag>HOW WE WORK</Tag>
        <h2 className="font-georgia mt-4 text-3xl font-bold text-ink sm:text-4xl">
          Digital Solutions That Drive <span className="text-brand">Growth.</span>
        </h2>
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SOLUTIONS.map((s) => (
            <div key={s.title} data-reveal className={`reveal-up card section-card ${s.tone} group p-7`}>
              <div className="card-icon h-14 w-14 rounded-2xl text-3xl transition-transform duration-200 group-hover:scale-105">
                {s.icon}
              </div>
              <h3 className="font-georgia mt-5 text-xl font-bold text-brand">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink/70">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Process */}
      <section data-reveal className="reveal-up bg-[#f2dcc0] border-y border-black/5 py-16 relative overflow-hidden">
        <div className="container-page text-center">
          <Tag>OUR PROCESS</Tag>
          <h2 className="font-georgia mt-4 text-3xl font-bold text-ink sm:text-4xl">
            How We Turn Strategy Into <span className="text-brand">Results.</span>
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-ink/70">
            A simple, honest process - built on real conversations, not assumptions, so every project moves with clarity.
          </p>
          <div className="mt-10 grid grid-cols-1 gap-6 text-left sm:grid-cols-2 lg:grid-cols-4">
            {PROCESS_STEPS.map((p) => (
              <div key={p.step} data-reveal className={`reveal-up card section-card ${p.tone} p-6`}>
                <span className="font-georgia text-4xl font-bold text-brand">{p.step}</span>
                <h3 className="font-georgia mt-3 text-lg font-bold text-ink">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink/70">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team / Support */}
      <section data-reveal className="reveal-up mt-8 rounded-[36px] bg-[linear-gradient(135deg,rgba(255,243,226,0.98),rgba(240,247,255,0.95))] py-16 shadow-[0_16px_40px_rgba(110,57,23,0.08)]">
        <div className="container-page grid grid-cols-1 items-start gap-10 lg:grid-cols-2">
          <div>
            <Tag>OUR SUPPORT</Tag>
            <h2 className="font-georgia mt-4 text-3xl font-bold text-ink sm:text-4xl">
              A Team That's Invested in Your <span className="text-brand">Success.</span>
            </h2>
            <p className="mt-4 font-semibold text-ink">
              Real People. Real Conversations. Real Support - Every Step of the Way.
            </p>
            <ul className="mt-5 space-y-3">
              {[
                "Custom strategies, not templates",
                "Transparent, honest reporting",
                "A dedicated point of contact, always",
                "Quick to respond, quicker to care.",
              ].map((item) => (
                <li key={item} className="flex items-center gap-3 text-sm text-ink/80">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand text-xs text-white">✓</span>
                  {item}
                </li>
              ))}
            </ul>
            <p className="mt-5 text-sm text-ink/70">
              We don't believe in one-size-fits-all. Every strategy is personalized, every decision is fact-based, and your vision always comes first.
            </p>
            <Link to="/contact" className="btn-primary mt-6 inline-flex">
              BOOK CONSULTATION
            </Link>
          </div>
          <div className="space-y-5">
            {GROWTH_STEPS.map((g) => (
              <div key={g.title} data-reveal className={`reveal-up card section-card ${g.tone} flex items-start gap-4 p-6`}>
                <span className="card-icon flex h-12 w-12 shrink-0 rounded-xl text-2xl">{g.icon}</span>
                <div>
                  <h4 className="font-georgia text-lg font-bold text-ink">{g.title}</h4>
                  <p className="mt-1 text-sm leading-relaxed text-ink/70">{g.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section data-reveal className="reveal-up container-page py-16">
        <Tag>IN THEIR WORDS</Tag>
        <h2 className="font-georgia mt-4 text-3xl font-bold text-ink sm:text-4xl">
          Don't Just Take Our <span className="text-brand">Word For It.</span>
        </h2>
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {TESTIMONIALS.map((t) => (
            <div key={t.name} data-reveal className={`reveal-up card section-card ${t.tone} p-7`}>
              <div className="flex items-center justify-between">
                <span className="text-2xl tracking-[0.06em] text-brand sm:text-[1.75rem]">{"★".repeat(t.stars)}{"☆".repeat(5 - t.stars)}</span>
                <span className="font-georgia text-6xl leading-none text-brand/90 sm:text-7xl">"</span>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-ink/75">{t.quote}</p>
              <div className="mt-6 flex items-center gap-3">
                <img
                  src={`https://picsum.photos/seed/${t.name.replace(/\s/g, "")}/80/80`}
                  alt={t.name}
                  className="h-10 w-10 rounded-full object-cover"
                />
                <div>
                  <p className="font-georgia text-sm font-bold text-ink">{t.name}</p>
                  <p className="text-xs text-ink/60">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="trust-stats mt-10 rounded-[28px] border border-brand/15 bg-white/45 p-3 sm:p-4">
          <p className="mb-3 px-2 text-xs font-black uppercase tracking-[0.22em] text-brand/75">The Numbers Behind the Trust.</p>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            <StatBadge value="[ 40+ ]" label="Projects Delivered" />
            <StatBadge value="[ 95% ]" label="Client Satisfaction" />
            <StatBadge value="[ 3+ ]" label="Years Active" />
            <StatBadge value="[ 9 ]" label="Team Members" />
          </div>
        </div>
      </section>

      {/* Industries */}
      <section data-reveal className="reveal-up container-page py-16">
        <div className="rounded-[36px] border border-brand/10 bg-white/70 p-7 shadow-[0_16px_40px_rgba(110,57,23,0.08)] backdrop-blur-sm sm:p-10">
          <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
            <div className="text-left">
              <Tag>WHO WE WORK WITH</Tag>
              <h2 className="font-georgia mt-4 text-3xl font-bold text-ink sm:text-4xl">
                Different Industries. One Focus - <span className="text-brand">Your Growth.</span>
              </h2>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-ink/70">
                Every industry moves differently. We take the time to understand yours - then build a strategy shaped around your audience, not a generic template.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                {INDUSTRIES.map((industry) => (
                  <span
                    key={industry.name}
                    className="rounded-full border border-brand/20 bg-white/90 px-4 py-2 text-sm font-semibold text-ink/80 shadow-sm"
                  >
                    {industry.name}
                  </span>
                ))}
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {INDUSTRIES.map((industry) => (
                <div key={industry.name} className={`card section-card ${industry.tone} p-5`}>
                  <div className={`card-accent ${industry.accent}`} />
                  <h3 className="font-georgia text-lg font-bold text-ink">{industry.name}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink/70">{industry.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section data-reveal className="reveal-up bg-[#f2dcc0] border-y border-black/5 py-16">
        <div className="container-page">
          <div className="text-center">
            <Tag>FAQ</Tag>
            <h2 className="font-georgia mt-4 text-3xl font-bold text-ink sm:text-4xl">
              Got Questions? <span className="text-brand">We've Got Clarity.</span>
            </h2>
          </div>
          <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2">
            {HOME_FAQS.map((f, i) => (
              <div key={f.q} data-reveal className={`reveal-up card section-card ${i % 2 === 0 ? "card--orange" : "card--sky"} overflow-hidden`}>
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="flex w-full items-center justify-between px-6 py-4 text-left"
                >
                  <span className="font-semibold text-ink">{f.q}</span>
                  <span className="text-xl text-brand">{openFaq === i ? "−" : "+"}</span>
                </button>
                {openFaq === i && (
                  <p className="px-6 pb-5 text-sm leading-relaxed text-ink/70">{f.a}</p>
                )}
              </div>
            ))}
          </div>
          <div className="mt-8 text-center">
            <Link to="/contact" className="btn-outline">Didn't Find Your Answer? Ask Us Directly.</Link>
          </div>
        </div>
      </section>

      {/* Big statement */}
      <section className="overflow-hidden py-6">
        <p className="home-statement select-none whitespace-nowrap text-center font-georgia text-[14vw] font-bold leading-none text-brand/10 sm:text-[8vw]">
          WE BUILD DIGITAL LEGACIES.
        </p>
      </section>
    </div>
  );
}