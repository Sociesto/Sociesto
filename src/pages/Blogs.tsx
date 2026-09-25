import React, { useState } from "react";
import { Tag } from "../components/UI";
import { Link } from "react-router-dom";
import Content from "../content.js";
import SEO from "../components/SEO";
import { getAllPosts } from "../lib/blogStore";

const CATEGORIES = ["All", "Digital Marketing", "Social Media", "SEO", "Web Dev", "Business Growth"];

const CARD_TONES = ["card--orange", "card--sky", "card--yellow", "card--mint"];


export default function Blogs() {
  const [active, setActive] = useState("All");
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [newsletterStatus, setNewsletterStatus] = useState<"idle" | "sending" | "success">("idle");
  const allPosts = getAllPosts();
  const filtered = active === "All" ? allPosts : allPosts.filter((p) => p.cat === active);

  const handleNewsletterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail) return;
    setNewsletterStatus("sending");
    // Minimal client-side simulation of subscribe flow. Replace with
    // real API call when available.
    await new Promise((res) => setTimeout(res, 650));
    setNewsletterStatus("success");
    setNewsletterEmail("");
    window.setTimeout(() => setNewsletterStatus("idle"), 3500);
  };

  return (
    <div className="overflow-x-hidden">
      <SEO
        title="Blog & Insights"
        description="Expert insights, digital marketing trends, and growth strategies from the Sociesto team."
        path="/blogs"
      />
      {/* Hero */}
      <section data-reveal className="reveal-up container-page pt-10">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2">
          <div>
            <Tag>Our Blogs</Tag>
            <h1 className="font-georgia mt-5 text-4xl font-bold leading-tight text-ink sm:text-5xl">
              Insights That Drive <span className="text-brand">Growth</span>
            </h1>
            <p className="mt-5 max-w-lg text-ink/70">
              Stay ahead with expert insights, digital marketing trends,
              branding strategies, and practical business tips designed to
              help your brand grow smarter and faster.
            </p>
            <a href="#featured" className="btn-primary mt-7 inline-flex">
              Explore Articles
            </a>
          </div>
          <img
            src="https://picsum.photos/seed/sociesto-blogs/600/560"
            alt="Reading insights"
            className="mx-auto w-full max-w-sm rounded-[28px] object-cover shadow-xl"
          />
        </div>
      </section>

      {/* Featured */}
      <section id="featured" className="bg-[#f2dcc0] border-y border-black/5 mt-16 py-16">
        <div className="container-page">
          <div className="text-center">
            <Tag>Featured Articles</Tag>
            <h2 className="font-georgia mt-4 text-3xl font-bold text-ink sm:text-4xl">
              <span className="text-brand">Featured</span> Articles
            </h2>
          </div>

          <Link
            to={`/blogs/${Content.slugify(Content.FEATURED.title)}`}
            className="featured-article group mt-10 grid grid-cols-1 gap-6 overflow-hidden rounded-[28px] border border-black/10 bg-white p-6 shadow-xl transition-transform duration-300 hover:-translate-y-1 lg:grid-cols-2 lg:p-8"
          >
            <div className="overflow-hidden rounded-[24px] bg-slate-100">
              <div className="aspect-[4/3] w-full overflow-hidden min-h-[260px] lg:min-h-[280px]">
                <img
                  src={Content.FEATURED.image}
                  alt={Content.FEATURED.title}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
            <div className="flex flex-col justify-center gap-5">
              <div className="flex flex-wrap items-center gap-3">
                <Tag>Featured</Tag>
                <span className="rounded-full bg-brand/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-brand">
                  {Content.FEATURED.cat}
                </span>
              </div>
              <h3 className="font-georgia text-3xl font-bold leading-snug text-ink sm:text-4xl">
                {Content.FEATURED.title}
              </h3>
              <p className="text-sm leading-relaxed text-ink/70">
                {Content.FEATURED.excerpt}
              </p>
              <div className="mt-4 flex flex-wrap gap-3 text-xs font-semibold text-brand">
                <span className="rounded-full bg-brand/10 px-3 py-1">{Content.FEATURED.read}</span>
                <span className="rounded-full bg-brand/10 px-3 py-1">{Content.FEATURED.date}</span>
              </div>
              <span className="mt-5 inline-flex self-start font-georgia font-bold text-ink transition-colors group-hover:text-brand">
                Read More →
              </span>
            </div>
          </Link>

          {/* Filters */}
          <div className="mt-12 flex flex-wrap justify-center gap-3">
            {CATEGORIES.map((c) => (
              <button
                key={c}
                onClick={() => setActive(c)}
                className={`rounded-full border px-4 py-2 text-sm font-semibold transition-colors ${
                  active === c
                    ? "border-brand bg-brand text-white"
                    : "border-ink/15 bg-white text-ink/70 hover:border-brand hover:text-brand"
                }`}
              >
                {c}
              </button>
            ))}
          </div>

          {/* Grid */}
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((p: any, i: number) => (
              <Link
                key={p.title}
                to={`/blogs/${Content.slugify(p.title)}`}
                className={`card ${CARD_TONES[i % CARD_TONES.length]} cursor-pointer overflow-hidden fade-in-pop`}
              >
                <img
                  src={`https://picsum.photos/seed/${p.title.slice(0, 12).replace(/\s/g, "")}/400/240`}
                  alt={p.title}
                  loading="lazy"
                  decoding="async"
                  className="h-40 w-full object-cover"
                />
                <div className="p-5">
                  <span className="inline-block rounded-full bg-brand/10 px-3 py-1 text-[11px] font-bold text-brand">{p.cat}</span>
                  <h3 className="font-georgia mt-3 text-lg font-bold leading-snug text-ink">{p.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink/70">{p.excerpt}</p>
                  <div className="mt-4 flex gap-3 text-xs font-semibold text-ink/50">
                    <span>{p.read}</span>
                    <span>{p.date}</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section data-reveal className="reveal-up container-page py-14">
        <div className="flex flex-col items-center gap-5 rounded-[28px] bg-gradient-to-r from-brand to-orange-500 p-8 text-center sm:flex-row sm:justify-between sm:text-left">
          <div>
            <h3 className="font-georgia text-xl font-bold text-white">Never Miss an Insight</h3>
            <p className="mt-1 text-sm text-white/85">Get the latest marketing trends, growth strategies, and industry updates delivered directly to your inbox.</p>
          </div>
          {newsletterStatus === "success" ? (
            <div className="w-full max-w-sm rounded-full bg-white/15 px-5 py-3 text-center text-sm font-semibold text-white">
              ✓ Subscribed — check your inbox
            </div>
          ) : (
            <form onSubmit={handleNewsletterSubmit} className="flex w-full max-w-sm gap-2">
              <input
                type="email"
                required
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                placeholder="Enter your email"
                className="w-full rounded-full px-4 py-3 text-sm"
                aria-label="Email address"
              />
              <button type="submit" disabled={newsletterStatus === "sending"} className="btn-white whitespace-nowrap disabled:opacity-60">
                {newsletterStatus === "sending" ? "Subscribing..." : "Subscribe"}
              </button>
            </form>
          )}
        </div>
      </section>

      {/* Popular reads */}
      <section data-reveal className="reveal-up container-page pb-16">
        <h3 className="font-georgia text-xl font-bold text-ink">Popular Reads</h3>
        <div className="mt-5 flex flex-wrap gap-3">
          {Content.POPULAR.map((p) => (
            <Link key={p} to={`/blogs/${Content.slugify(p)}`} className="flex items-center gap-2 rounded-full border border-ink/10 bg-white px-4 py-2.5 text-sm text-ink/75 shadow-sm transition hover:-translate-y-1 hover:border-brand hover:text-brand">
              📄 {p}
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
