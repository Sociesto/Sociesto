import React, { useState } from "react";
import { Tag, CTABanner } from "../components/UI";
import SEO from "../components/SEO";
import { SITE_CONFIG } from "../data/config";

const FAQS = [
  { q: "How long does a project usually take?", a: "Most engagements run 4–8 weeks for the initial strategy and launch, with ongoing work continuing month to month." },
  { q: "Which industries do you work with?", a: "We work across e-commerce, SaaS, hospitality, healthcare, and professional services, among others." },
  { q: "What information do you need to get started?", a: "A short brief on your goals, current channels, and target audience is enough to kick off a discovery call." },
  { q: "Do you offer fixed-price packages?", a: "Yes — we offer both fixed-scope packages and flexible retainers depending on what fits your goals." },
  { q: "Do you offer ongoing support?", a: "Absolutely. Most of our clients work with us on a continuous, month-to-month basis." },
  { q: "How soon can we start?", a: "We can typically kick off within one to two weeks of signing on, depending on current capacity." },
];

const FAQ_TONES = ["card--orange", "card--sky"];

const FIELDS = [
  { name: "fullName", label: "Full Name", type: "text" },
  { name: "company", label: "Company / Brand", type: "text" },
  { name: "email", label: "Email Address", type: "email" },
  { name: "phone", label: "Phone Number", type: "tel" },
];

const SOCIALS = [
  { label: "Instagram", short: "IG", href: "https://www.instagram.com/sociesto_/" },
  { label: "LinkedIn", short: "in", href: "https://www.linkedin.com/company/sociesto/home/?viewAsMember=true" },
  // { label: "Facebook", short: "FB", href: "https://facebook.com/sociesto" },
];

const TESTIMONIALS = [
  { quote: "Sociesto helped us triple our traffic in three months — brilliant strategy and execution.", name: "Priya Sharma, Founder, BloomCo" },
  { quote: "A creative team that delivers measurable results. Highly recommended.", name: "Rahul Verma, CEO, UrbanEats" },
  { quote: "Professional, timely, and impactful. Their campaigns moved the needle for us.", name: "Sana Khan, Marketing Lead, HealthPlus" },
];

export default function Contact() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Set<string>>(new Set());

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const invalid = new Set<string>();
    Array.from(form.elements).forEach((el) => {
      if ((el instanceof HTMLInputElement || el instanceof HTMLTextAreaElement) && el.required && !el.value.trim()) {
        invalid.add(el.name);
      }
    });
    if (invalid.size) {
      setErrors(invalid);
      return;
    }
    setErrors(new Set());
    const data = new FormData(form);

    const fullName = String(data.get("fullName") || "").trim();
    const company = String(data.get("company") || "").trim();
    const email = String(data.get("email") || "").trim();
    const phone = String(data.get("phone") || "").trim();
    const service = String(data.get("service") || "").trim();
    const brand = String(data.get("brand") || "").trim();

    const text = `Hello Sociesto,\n\nI would like to get in touch.\n\nName: ${fullName}\nCompany / Brand: ${company}\nEmail: ${email}\nPhone: ${phone}\nService Interested In: ${service}\nMessage / Details: ${brand}`;

    const whatsappUrl = `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(text)}`;

    try { form.reset(); } catch {}
    setSubmitted(true);

    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  };

  const fieldClass = (name: string) =>
    `mt-1.5 w-full rounded-xl border px-4 py-2.5 text-sm transition-all duration-300 focus:border-brand focus:shadow-[0_0_0_3px_rgba(232,84,39,0.12)] ${
      errors.has(name) ? "border-red-400" : "border-brand/30"
    }`;

  return (
    <div className="overflow-x-hidden">
      <SEO
        title="Contact Us"
        description="Get in touch with Sociesto to talk strategy, request a proposal, or start your next digital marketing project."
        path="/contact"
      />
      {/* Hero + form */}
      <section data-reveal className="reveal-up container-page pt-10">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
          <div>
            <Tag>Get In Touch</Tag>
            <h1 className="font-georgia mt-5 text-4xl font-bold leading-tight text-ink sm:text-5xl">
              Let's Build Something <span className="text-brand">Amazing Together.</span>
            </h1>
            <p className="mt-5 max-w-md text-ink/70">
              Have a project in mind or just want to say hello? We'd love to
              hear from you. Whether you're looking to launch a new brand,
              improve your digital presence, or scale your business, our
              team is ready to help.
            </p>
            <div className="mt-8 space-y-5">
              {[
                { label: "Email", value: SITE_CONFIG.contactEmail },
                { label: "Phone", value: SITE_CONFIG.contactPhone },
                { label: "Location", value: SITE_CONFIG.contactAddress },
                { label: "Office Hours", value: "Mon – Sat, 10am – 7pm IST" },
              ].map((row) => (
                <div key={row.label} className="flex items-start gap-3">
                  <span className="mt-1 h-2.5 w-2.5 shrink-0 rounded-full bg-brand" />
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wide text-brand">{row.label}</p>
                    <p className="text-sm text-ink/80">{row.value}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-8 rounded-2xl bg-brand/5 border border-brand/20 p-5">
              <p className="font-georgia font-bold text-ink">Response Time</p>
              <p className="mt-1 text-sm text-ink/70">We typically reply within <strong>24 hours</strong> on business days.</p>
            </div>
            <div className="mt-8">
              <p className="text-xs font-bold uppercase tracking-wide text-brand">Follow Us</p>
              <div className="mt-3 flex gap-3">
                {SOCIALS.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={s.label}
                    className="flex h-10 w-10 items-center justify-center rounded-full bg-brand text-xs font-bold text-white transition-transform hover:-translate-y-1"
                  >
                    {s.short}
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="card contact-form-card flex h-full flex-col p-6 sm:p-8 transition-all duration-300">
            <h2 className="font-georgia text-2xl font-bold text-ink">Contact Us</h2>
            <p className="mt-1 text-sm italic text-ink/60">
              Whether you have a brief in hand or just an idea on a napkin — submit the form to connect via WhatsApp.
            </p>
            {submitted ? (
              <div className="mt-8 flex flex-1 flex-col items-center justify-center rounded-2xl bg-peach/60 border border-brand/25 p-6 text-center">
                <p className="font-georgia text-lg font-bold text-brandDark">Opening WhatsApp...</p>
                <p className="mt-1 text-sm text-brandDark/80">If WhatsApp did not open automatically, please click below.</p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="btn-outline mt-5"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form
                noValidate
                onSubmit={handleSubmit}
                className="mt-6 grid flex-1 grid-cols-1 gap-4 sm:grid-cols-2"
              >
                {FIELDS.map((f) => (
                  <div key={f.name}>
                    <label className="text-sm font-semibold text-ink">{f.label} *</label>
                    <input required name={f.name} type={f.type} className={fieldClass(f.name)} />
                    {errors.has(f.name) && (
                      <p className="mt-1 text-xs text-red-500">Please fill out this field.</p>
                    )}
                  </div>
                ))}
                <div className="sm:col-span-2">
                  <label className="text-sm font-semibold text-ink">Service Interested In *</label>
                  <input required name="service" type="text" className={fieldClass("service")} />
                  {errors.has("service") && (
                    <p className="mt-1 text-xs text-red-500">Please fill out this field.</p>
                  )}
                </div>
                <div className="flex flex-col sm:col-span-2">
                  <label className="text-sm font-semibold text-ink">Tell Us About Your Brand *</label>
                  <textarea required name="brand" className={`${fieldClass("brand")} flex-1 min-h-[100px]`} />
                  {errors.has("brand") && (
                    <p className="mt-1 text-xs text-red-500">Please fill out this field.</p>
                  )}
                </div>
                <button type="submit" className="btn-primary sm:col-span-2 mt-2">
                  Submit &amp; Open WhatsApp
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section data-reveal className="reveal-up bg-[#f2dcc0] border-y border-black/5 mt-16 py-16">
        <div className="container-page">
          <div className="text-center">
            <Tag>FAQ</Tag>
            <h2 className="font-georgia mt-4 text-3xl font-bold text-ink sm:text-4xl">
              Frequently Asked <span className="text-brand">Questions</span>
            </h2>
          </div>
          <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2">
            {FAQS.map((f, i) => (
              <div key={f.q} data-reveal className={`reveal-up card ${FAQ_TONES[i % FAQ_TONES.length]} overflow-hidden`}>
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

      {/* Map */}
      <section data-reveal className="reveal-up container-page py-16">
        <div className="relative h-72 w-full overflow-hidden rounded-[28px] bg-stone-200 sm:h-96">
          <iframe title="Map showing our office in New Delhi" src="https://www.openstreetmap.org/export/embed.html?bbox=77.20%2C28.54%2C77.29%2C28.60&layer=mapnik" className="absolute inset-0 h-full w-full border-0" loading="lazy" />
          <div className="absolute bottom-6 left-6 rounded-2xl bg-white p-5 shadow-lg max-w-xs">
            <p className="font-georgia font-bold text-brand">Our Office</p>
            <p className="mt-1 text-sm text-ink/75">New Delhi, India<br />South Extension II</p>
            <p className="mt-2 text-sm text-ink/75">+91 12345 67890</p>
            <a
              href="https://www.openstreetmap.org/?mlat=28.5672&mlon=77.2433#map=15/28.5672/77.2433"
              target="_blank"
              rel="noreferrer"
              className="mt-3 inline-block text-xs font-bold uppercase tracking-wide text-brand hover:underline"
            >
              Get Directions →
            </a>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section data-reveal className="reveal-up bg-[#f2dcc0] border-y border-black/5 py-16">
        <div className="container-page">
          <div className="text-center">
            <Tag>Testimonials</Tag>
            <h2 className="font-georgia mt-4 text-3xl font-bold text-ink sm:text-4xl">
              What our <span className="text-brand">clients</span> say
            </h2>
          </div>
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {TESTIMONIALS.map((t, i) => (
              <div key={i} className="card p-6">
                <p className="text-sm text-ink/70">“{t.quote}”</p>
                <p className="mt-4 text-xs font-bold text-ink/80">— {t.name}</p>
              </div>
            ))}
          </div>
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
