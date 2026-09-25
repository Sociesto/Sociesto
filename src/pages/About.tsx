import React from "react";
import { Tag, StatBadge, CTABanner } from "../components/UI";
import { Link } from "react-router-dom";
import SEO from "../components/SEO";
import { VALUES, MILESTONES, APPROACH, TEAM_PREVIEW } from "../data/about.js";

export default function About() {
  return (
    <div className="overflow-x-hidden">
      <SEO
        title="About Us"
        description="Sociesto is a digital strategy and marketing team helping brands grow with creative campaigns, thoughtful design, and data-driven execution since 2018."
        path="/about"
      />
      <section data-reveal className="reveal-up container-page pt-10">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2">
          <div>
            <Tag>About</Tag>
            <h1 className="font-georgia mt-5 text-4xl font-bold leading-tight text-ink sm:text-5xl">
              We Help Brands <span className="text-brand">Grow</span> <span className="underline decoration-amber decoration-4">Smarter.</span>
            </h1>
            <p className="mt-5 max-w-lg text-ink/70">
              At Sociesto, we combine creative marketing, strategic thinking,
              and data-driven execution to help businesses build stronger
              digital brands and achieve measurable growth.
            </p>
            <div className="mt-7 flex flex-wrap gap-4">
              <Link to="/contact" className="btn-primary">Let's Grow Together</Link>
              <Link to="/services" className="btn-outline">Our Services</Link>
            </div>
          </div>
          <div className="relative mx-auto w-full max-w-md">
            <img
              src="https://picsum.photos/seed/sociesto-about/700/500"
              alt="Team collaborating"
              className="w-full rounded-[28px] object-cover shadow-xl"
            />
            <span className="floating-badge floating-badge--left">📈</span>
            <span className="floating-badge floating-badge--right">🎯</span>
          </div>
        </div>

        <div className="mt-14 grid grid-cols-2 gap-4 sm:grid-cols-4">
          <StatBadge value="120+" label="Projects Delivered" />
          <StatBadge value="98%" label="Client Satisfaction" />
          <StatBadge value="8+" label="Years Active" />
          <StatBadge value="35+" label="Team Members" />
        </div>
      </section>

      {/* How it started */}
      <section data-reveal className="reveal-up bg-[#f2dcc0] border-y border-black/5 py-16 mt-16">
        <div className="container-page grid grid-cols-1 items-center gap-10 lg:grid-cols-2">
          <img
            src="https://picsum.photos/seed/sociesto-story/700/500"
            alt="Founding team at work"
            className="w-full rounded-[28px] object-cover shadow-lg"
          />
          <div>
            <Tag>Our Story</Tag>
            <h2 className="font-georgia mt-4 text-3xl font-bold text-ink sm:text-4xl">
              How It <span className="text-brand">Started</span>
            </h2>
            <div className="mt-4 space-y-3 text-sm leading-relaxed text-ink/75">
              <p>Sociesto was founded with a vision to help businesses navigate the digital landscape with confidence.</p>
              <p>We noticed that many brands struggled with visibility, engagement, and sustainable growth despite having great products and services.</p>
              <p>That's where we stepped in.</p>
              <p>By combining strategy, creativity, and performance-focused execution, we help businesses turn their online presence into real business results.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Approach */}
      <section data-reveal className="reveal-up container-page py-16 text-center">
        <Tag>Our Approach</Tag>
        <h2 className="font-georgia mt-4 text-3xl font-bold text-ink sm:text-4xl">
          How We <span className="text-brand">Work</span> With You
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-sm text-ink/70">
          A simple set of principles that shape every project, from first call to final launch.
        </p>
        <div className="mt-10 grid grid-cols-1 gap-6 text-left sm:grid-cols-3">
          {APPROACH.map((a, i) => (
            <div key={a.title} data-reveal className={`reveal-up card ${a.tone} p-7`}>
              <span className="font-georgia text-3xl font-bold text-brand">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="font-georgia mt-3 text-lg font-bold text-ink">{a.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink/70">{a.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Milestones */}
      <section data-reveal className="reveal-up bg-[#f2dcc0] border-y border-black/5 py-16">
        <div className="container-page">
          <div className="text-center">
            <Tag>Our Journey</Tag>
            <h2 className="font-georgia mt-4 text-3xl font-bold text-ink sm:text-4xl">
              Milestones Along The <span className="text-brand">Way.</span>
            </h2>
          </div>
          <div className="relative mt-12">
            <div className="absolute left-4 top-0 h-full w-0.5 bg-brand/25 sm:left-1/2" aria-hidden="true" />
            <div className="space-y-8">
              {MILESTONES.map((m, i) => (
                <div
                  key={m.year}
                  data-reveal
                  className={`reveal-up relative flex flex-col gap-3 pl-12 sm:w-1/2 sm:pl-0 sm:pr-10 ${
                    i % 2 === 0 ? "sm:ml-0 sm:text-right" : "sm:ml-auto sm:pl-10 sm:pr-0 sm:text-left"
                  }`}
                >
                  <span className={`absolute left-2.5 top-1.5 h-3.5 w-3.5 rounded-full border-4 border-cream bg-brand sm:left-auto ${i % 2 === 0 ? "sm:-right-[7px]" : "sm:-left-[7px]"}`} aria-hidden="true" />
                  <div className="card p-5">
                    <span className="font-georgia text-sm font-bold text-brand">{m.year}</span>
                    <h3 className="font-georgia mt-1 text-lg font-bold text-ink">{m.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-ink/70">{m.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section data-reveal className="reveal-up container-page py-16 text-center">
        <Tag>Our Values</Tag>
        <h2 className="font-georgia mt-4 text-3xl font-bold text-ink sm:text-4xl">
          <span className="text-brand">Values</span> That Drive Everything We Do
        </h2>
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {VALUES.map((v) => (
            <div key={v.title} data-reveal className={`reveal-up card ${v.tone} p-7 text-left`}>
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-brand/10 text-3xl">
                {v.icon}
              </div>
              <h3 className="font-georgia mt-5 text-lg font-bold text-ink">{v.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink/70">{v.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Team preview */}
      <section data-reveal className="reveal-up container-page pb-16">
        <div className="flex flex-col items-center gap-6 rounded-[28px] border border-brand/20 bg-brand/5 p-8 text-center sm:flex-row sm:justify-between sm:text-left">
          <div className="flex items-center gap-4">
            <div className="flex -space-x-3">
              {TEAM_PREVIEW.map((name) => (
                <img
                  key={name}
                  src={`https://picsum.photos/seed/${name.replace(/\s/g, "")}/80/80`}
                  alt={name}
                  className="h-11 w-11 rounded-full border-2 border-cream object-cover shadow-sm"
                />
              ))}
            </div>
            <div>
              <p className="font-georgia text-lg font-bold text-ink">Meet The People Behind The Work</p>
              <p className="mt-0.5 text-sm text-ink/70">Strategists, designers, and developers driven by real results.</p>
            </div>
          </div>
          <Link to="/team" className="btn-primary whitespace-nowrap">Meet The Team</Link>
        </div>
      </section>

      <CTABanner
        eyebrow="Let's Build Something Great"
        title="Ready To"
        highlight="Grow Your Brand?"
        description="Let's build strategies that create real impact and measurable growth."
      />
    </div>
  );
}
