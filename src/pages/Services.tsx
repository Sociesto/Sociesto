import React, { useState } from "react";
import { Tag, StatBadge, CTABanner } from "../components/UI";
import { Link } from "react-router-dom";
import Content from "../content.js";
import SEO from "../components/SEO";


const PROCESS = [
  { step: "01", title: "Discovery Call", desc: "We learn about your goals, audience, and current challenges before proposing anything.", tone: "card--orange" },
  { step: "02", title: "Strategy & Proposal", desc: "You get a tailored plan with clear deliverables, timelines, and pricing — no guesswork.", tone: "card--sky" },
  { step: "03", title: "Design & Build", desc: "Our team designs, develops, and tests every deliverable against a high bar for quality.", tone: "card--yellow" },
  { step: "04", title: "Launch & Grow", desc: "We launch, monitor performance closely, and optimize continuously post-launch.", tone: "card--mint" },
];

const INDUSTRIES = [
  "E-commerce", "SaaS & Tech", "Hospitality", "Healthcare",
  "Real Estate", "Fashion & Beauty", "Education", "Professional Services",
];

const SERVICE_FAQS = [
  { q: "How do you decide which services I need?", a: "We start with a discovery call to understand your goals, then recommend only the services that will actually move the needle for your stage of growth." },
  { q: "Can I combine multiple services into one package?", a: "Yes — most clients bundle two or three services (like web design and digital marketing) into a single retainer for better continuity and value." },
  { q: "Do you offer month-to-month retainers?", a: "We offer both fixed-scope project packages and ongoing month-to-month retainers, depending on what fits your goals." },
  { q: "What's included in the discovery phase?", a: "A brand and audience audit, a review of your current channels, and a clear roadmap of recommended next steps — all before any commitment." },
];

export default function Services() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const SERVICES = Content.SERVICES || [];
  return (
    <div className="overflow-x-hidden">
      <SEO
        title="Our Services"
        description="Brand identity, web design & development, digital marketing, and motion & video — explore Sociesto's result-driven digital services."
        path="/services"
      />
      {/* Hero */}
      <section data-reveal className="reveal-up container-page pt-10">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2">
          <div>
            <Tag>Our Services</Tag>
            <h1 className="font-georgia mt-5 text-4xl font-bold leading-tight text-ink sm:text-5xl">
              Digital Solutions That Drive Real <span className="text-brand">Results.</span>
            </h1>
            <p className="mt-5 max-w-lg text-ink/70">
              From strategic planning to seamless execution, we offer
              result-driven digital marketing services that help brands grow,
              engage, and convert.
            </p>
            <Link to="/contact" className="btn-primary mt-7 inline-flex">Explore Services</Link>
          </div>
          <div className="relative mx-auto w-full max-w-md">
            <img
              src="https://picsum.photos/seed/sociesto-services/650/550"
              alt="Marketing consultant"
              className="w-full rounded-[28px] object-cover shadow-xl"
            />
            <span className="absolute -left-4 top-6 flex h-11 w-11 items-center justify-center rounded-xl bg-white text-xl shadow-lg">📊</span>
            <span className="absolute -right-4 bottom-8 flex h-11 w-11 items-center justify-center rounded-xl bg-white text-xl shadow-lg">🎯</span>
          </div>
        </div>
      </section>

      {/* Services grid */}
      <section data-reveal className="reveal-up bg-[#f2dcc0] border-y border-black/5 mt-16 py-16">
        <div className="container-page text-center">
          <Tag>What We Offer</Tag>
          <h2 className="font-georgia mt-4 text-3xl font-bold text-ink sm:text-4xl">
            Our <span className="text-brand">Services</span>
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-ink/70">
            Let's build strategies that drive engagement, increase conversions,
            and accelerate growth.
          </p>

          <div className="mt-10 grid grid-cols-1 gap-6 text-left sm:grid-cols-2">
            {SERVICES.map((s) => (
              <div key={s.title} data-reveal className={`reveal-up card ${s.tone} flex flex-col p-7`}>
                <div className={`card-icon h-14 w-14 rounded-2xl text-3xl flex items-center justify-center ${s.color} text-white`}>{s.icon}</div>
                <h3 className="font-georgia mt-5 text-xl font-bold text-ink">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink/70">{s.desc}</p>
                <p className="mt-4 text-xs font-bold uppercase tracking-wide text-ink/50">Included Services</p>
                <ul className="mt-2 space-y-1.5">
                  {(s.items || []).map((item) => (
                    <li key={item} className="flex items-center gap-2 text-sm text-ink/75">
                      <span className={`h-1.5 w-1.5 rounded-full bg-gradient-to-br ${s.color}`} />
                      {item}
                    </li>
                  ))}
                </ul>
                <Link to={`/services/${Content.slugify(s.title)}`} className="btn-outline mt-6 !py-2.5 self-start">
                  Learn More
                </Link>
              </div>
            ))}
          </div>

          <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-4">
            <StatBadge value="120+" label="Projects Delivered" />
            <StatBadge value="98%" label="Client Satisfaction" />
            <StatBadge value="8+" label="Years Active" />
            <StatBadge value="35+" label="Team Members" />
          </div>
        </div>
      </section>

      {/* Process */}
      <section data-reveal className="reveal-up container-page py-16 text-center">
        <Tag>How We Work</Tag>
        <h2 className="font-georgia mt-4 text-3xl font-bold text-ink sm:text-4xl">
          Our <span className="text-brand">Process</span>
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-sm text-ink/70">
          A clear, collaborative process from first call to launch — and beyond.
        </p>
        <div className="mt-10 grid grid-cols-1 gap-6 text-left sm:grid-cols-2 lg:grid-cols-4">
          {PROCESS.map((p) => (
            <div key={p.step} data-reveal className={`reveal-up card ${p.tone} p-6`}>
              <span className="font-georgia text-4xl font-bold text-brand">{p.step}</span>
              <h3 className="font-georgia mt-3 text-lg font-bold text-ink">{p.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink/70">{p.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Industries */}
      <section data-reveal className="reveal-up bg-[#f2dcc0] border-y border-black/5 py-16 text-center">
        <div className="container-page">
          <Tag>Who We Work With</Tag>
          <h2 className="font-georgia mt-4 text-3xl font-bold text-ink sm:text-4xl">
            Industries We <span className="text-brand">Serve.</span>
          </h2>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            {INDUSTRIES.map((ind) => (
              <span
                key={ind}
                className="rounded-full border border-brand/25 bg-white px-5 py-2.5 text-sm font-semibold text-ink/75 shadow-sm transition hover:-translate-y-1 hover:border-brand hover:text-brand"
              >
                {ind}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section data-reveal className="reveal-up container-page py-16">
        <div className="text-center">
          <Tag>FAQ</Tag>
          <h2 className="font-georgia mt-4 text-3xl font-bold text-ink sm:text-4xl">
            Common <span className="text-brand">Questions.</span>
          </h2>
        </div>
        <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2">
          {SERVICE_FAQS.map((f, i) => (
            <div key={f.q} data-reveal className={`reveal-up card ${i % 2 === 0 ? "card--orange" : "card--sky"} overflow-hidden`}>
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
      </section>

      <CTABanner
        eyebrow="Let's Build Something Great"
        title="Ready To Turn Clicks Into"
        highlight="Customers?"
        description="Whether you're launching a new business, refreshing your brand, or scaling your digital marketing efforts, we're here to help you achieve meaningful growth."
      />
    </div>
  );
}
