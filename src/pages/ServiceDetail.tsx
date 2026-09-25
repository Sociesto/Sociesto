import React, { useState } from "react";
import { useParams, Link } from "react-router-dom";
import Content from "../content.js";
import SEO from "../components/SEO";
import { Tag, CTABanner } from "../components/UI";

const PROCESS = [
  { step: "01", title: "Discovery Call", desc: "We learn about your goals, audience, and current challenges before proposing anything.", tone: "card--orange" },
  { step: "02", title: "Strategy & Proposal", desc: "You get a tailored plan with clear deliverables, timelines, and pricing — no guesswork.", tone: "card--sky" },
  { step: "03", title: "Design & Build", desc: "Our team designs, develops, and tests every deliverable against a high bar for quality.", tone: "card--yellow" },
  { step: "04", title: "Launch & Grow", desc: "We launch, monitor performance closely, and optimize continuously post-launch.", tone: "card--mint" },
];

const SERVICE_FAQS = [
  { q: "How long does this typically take?", a: "Most engagements run 4–8 weeks for the initial strategy and delivery phase, with ongoing work continuing month to month where relevant." },
  { q: "Can this be combined with other services?", a: "Yes — most clients bundle two or three services into a single retainer for better continuity, consistent brand voice, and better value." },
  { q: "What do you need from us to get started?", a: "A short brief on your goals, audience, and current channels is enough to kick off a discovery call and scope the work." },
];

export default function ServiceDetail() {
  const { slug } = useParams<{ slug: string }>();
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  if (!slug) return <div className="container-page py-12">Invalid service.</div>;

  const service = Content.SERVICES.find((s) => Content.slugify(s.title) === slug);
  if (!service) return (
    <div className="container-page py-16">
      <SEO
        title="Service Not Found"
        description="The service you requested doesn't exist or has been moved."
        path={`/services/${slug}`}
        noIndex
      />
      <h2 className="font-georgia text-2xl font-bold text-ink">Service not found</h2>
      <p className="mt-3 text-ink/70">The service you requested doesn't exist or has been moved.</p>
      <Link to="/services" className="btn-outline mt-6 inline-flex">Back to Services</Link>
    </div>
  );

  const relatedServices = Content.SERVICES.filter((s) => s.title !== service.title);

  return (
    <div className="overflow-x-hidden">
      <SEO
        title={service.title}
        description={service.details || service.desc}
        path={`/services/${Content.slugify(service.title)}`}
        image={service.image}
      />

      <div className="container-page py-16">
        <div className="space-y-10">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <Link to="/services" className="text-sm font-semibold text-brand">← Back to services</Link>
            <span className="section-tag">Service Details</span>
          </div>

          <div className="grid gap-10 lg:grid-cols-[1fr_0.95fr] lg:items-start">
            <div className="space-y-6">
              <Tag>Service</Tag>
              <h1 className="font-georgia text-4xl font-bold text-ink sm:text-5xl">{service.title}</h1>
              <p className="max-w-2xl text-ink/70">{service.desc}</p>

              <div className="rounded-[28px] border border-black/10 bg-white/95 p-8 shadow-xl">
                <div className="grid gap-6 lg:grid-cols-2">
                  <div>
                    <h2 className="font-georgia text-lg font-bold text-ink">Why it matters</h2>
                    <p className="mt-3 text-ink/75">{service.details}</p>
                  </div>
                  <div>
                    <h2 className="font-georgia text-lg font-bold text-ink">What you'll get</h2>
                    <ul className="mt-4 space-y-3 text-ink/75">
                      {service.items.map((item: string) => (
                        <li key={item} className="flex items-start gap-3">
                          <span className="mt-1 inline-flex h-2.5 w-2.5 shrink-0 rounded-full bg-brand" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              {service.highlights && (
                <div className="rounded-[28px] border border-brand/15 bg-brand/5 p-8">
                  <h2 className="font-georgia text-lg font-bold text-ink">What makes it different</h2>
                  <ul className="mt-4 space-y-3">
                    {service.highlights.map((h: string) => (
                      <li key={h} className="flex items-start gap-3 text-sm text-ink/80">
                        <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand text-xs text-white">✓</span>
                        {h}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            <aside className="space-y-6">
              {service.image && (
                <div className="overflow-hidden rounded-[28px] shadow-xl">
                  <div className="aspect-[4/3] w-full overflow-hidden bg-slate-100">
                    <img src={service.image} alt={service.title} loading="lazy" decoding="async" className="h-full w-full object-cover" />
                  </div>
                </div>
              )}
              <div className="rounded-[28px] border border-black/10 bg-white/95 p-6 shadow-sm">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand">Need help with this service?</p>
                <p className="mt-3 text-ink/75">We tailor each engagement around your business and audience, so every deliverable feels on-brand and conversion-ready.</p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <Link to="/contact" className="btn-primary inline-flex">
                    Get started
                  </Link>
                  <Link to="/services" className="btn-outline inline-flex">
                    Back
                  </Link>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </div>

      {/* Process */}
      <section data-reveal className="reveal-up bg-[#f2dcc0] border-y border-black/5 py-16 text-center">
        <div className="container-page">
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
        </div>
      </section>

      {/* Related services */}
      <section data-reveal className="reveal-up container-page py-16">
        <Tag>Explore More</Tag>
        <h2 className="font-georgia mt-4 text-3xl font-bold text-ink sm:text-4xl">
          Other <span className="text-brand">Services.</span>
        </h2>
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-3">
          {relatedServices.map((s) => (
            <Link
              key={s.title}
              to={`/services/${Content.slugify(s.title)}`}
              data-reveal
              className={`reveal-up card ${s.tone} group p-6 transition-transform hover:-translate-y-1`}
            >
              <div className={`card-icon h-12 w-12 rounded-xl text-2xl flex items-center justify-center ${s.color} text-white`}>{s.icon}</div>
              <h3 className="font-georgia mt-4 text-lg font-bold text-ink">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink/70">{s.desc}</p>
              <span className="mt-4 inline-flex text-sm font-semibold text-brand">Learn more →</span>
            </Link>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section data-reveal className="reveal-up bg-[#f2dcc0] border-y border-black/5 py-16">
        <div className="container-page">
          <div className="text-center">
            <Tag>FAQ</Tag>
            <h2 className="font-georgia mt-4 text-3xl font-bold text-ink sm:text-4xl">
              Common <span className="text-brand">Questions.</span>
            </h2>
          </div>
          <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-3">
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
        </div>
      </section>

      <CTABanner
        eyebrow="Ready When You Are"
        title="Let's Talk About"
        highlight={service.title + "."}
        description="Tell us about your goals and we'll put together a plan tailored to your brand, budget, and timeline."
      />
    </div>
  );
}
