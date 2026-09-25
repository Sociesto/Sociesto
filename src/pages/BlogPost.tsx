import React from "react";
import { useParams, Link } from "react-router-dom";
import Content from "../content.js";
import SEO from "../components/SEO";
import { Tag, CTABanner } from "../components/UI";
import { getPostBySlug } from "../lib/blogStore";

export default function BlogPost() {
  const { slug } = useParams<{ slug: string }>();
  if (!slug) return <div className="container-page py-12">Invalid post.</div>;

  const found = getPostBySlug(slug);
  if (!found) return (
    <div className="container-page py-16">
      <SEO
        title="Article Not Found"
        description="The article you were looking for doesn't exist or has been moved."
        path={`/blogs/${slug}`}
        noIndex
      />
      <h2 className="font-georgia text-2xl font-bold text-ink">Article not found</h2>
      <p className="mt-3 text-ink/70">The article you were looking for doesn't exist or has been moved.</p>
      <Link to="/blogs" className="btn-outline mt-6 inline-flex">Back to Articles</Link>
    </div>
  );

  const { title, ...entry } = found as any;

  // Up to 3 other posts, preferring the same category, for cross-linking.
  const otherPosts = Content.POSTS.filter((p) => p.title !== title);
  const relatedPosts = [
    ...otherPosts.filter((p) => p.cat === entry?.tag),
    ...otherPosts.filter((p) => p.cat !== entry?.tag),
  ].slice(0, 3);

  return (
    <div className="overflow-x-hidden">
      <SEO
        title={title}
        description={entry?.description || entry?.excerpt}
        path={`/blogs/${Content.slugify(title)}`}
        image={entry?.image}
      />

      <div className="container-page py-16">
        <div className="space-y-6">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <Link to="/blogs" className="text-sm font-semibold text-brand">← Back to articles</Link>
            <div className="flex items-center gap-3">
              <span className="section-tag">{entry?.tag || "Article"}</span>
            </div>
          </div>

          <div>
            <Tag>Insights</Tag>
            <h1 className="font-georgia mt-4 text-4xl font-bold text-ink sm:text-5xl">{title}</h1>
            <p className="mt-4 max-w-3xl text-ink/70">{entry?.description || entry?.excerpt || "A deep dive into strategies that help brands win more attention, trust, and growth online."}</p>
            <div className="mt-4 flex flex-wrap items-center gap-3 text-xs font-semibold text-brand">
              <span className="rounded-full bg-brand/10 px-3 py-1">By the Sociesto Team</span>
              {entry?.read && <span className="rounded-full bg-brand/10 px-3 py-1">{entry.read}</span>}
              {entry?.date && <span className="rounded-full bg-brand/10 px-3 py-1">{entry.date}</span>}
            </div>
          </div>
        </div>

        <div className="mt-10 overflow-hidden rounded-[28px] bg-slate-100 shadow-xl">
          <div className="aspect-[16/9] w-full overflow-hidden">
            <img
              src={entry?.image || `https://picsum.photos/seed/${encodeURIComponent(slug)}/1000/640`}
              alt={title}
              className="h-full w-full object-cover"
            />
          </div>
        </div>

        <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_0.95fr] lg:items-start">
          <article className="prose max-w-none text-ink/80">
            <h2 className="mt-0 font-georgia text-2xl font-bold text-ink">Overview</h2>
            <p>{entry?.content}</p>
            <div className="mt-10 rounded-[20px] border border-black/10 bg-white/95 p-6 shadow-sm">
              <p className="text-sm text-ink/70">Enjoyed this article? <Link to="/contact" className="text-brand font-semibold">Contact us</Link> to talk about how these ideas apply to your brand.</p>
            </div>
          </article>

          <aside className="space-y-6">
            <div className="rounded-[16px] border border-ink/10 bg-white p-5 shadow-sm">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-ink/60">About this article</p>
              <p className="mt-3 text-sm text-ink/75">{entry?.description || entry?.excerpt}</p>
              <div className="mt-5">
                <p className="text-xs font-semibold text-ink/60">Tags</p>
                <div className="mt-2 flex flex-wrap gap-2">
                  <span className="rounded-full bg-brand/10 px-3 py-1 text-xs font-semibold text-brand">{entry?.tag}</span>
                </div>
              </div>
            </div>
            <div className="rounded-[16px] border border-ink/10 bg-[rgba(255,255,255,0.92)] p-5 shadow-sm">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-ink/60">Need help with content?</p>
              <p className="mt-3 text-sm text-ink/75">Our content strategy team can help turn ideas into a consistent editorial plan that moves your audience.</p>
              <Link to="/contact" className="btn-outline mt-5 inline-flex">
                Talk to us
              </Link>
            </div>
          </aside>
        </div>
      </div>

      {/* Related articles */}
      {relatedPosts.length > 0 && (
        <section data-reveal className="reveal-up bg-[#f2dcc0] border-y border-black/5 py-16">
          <div className="container-page">
            <Tag>Keep Reading</Tag>
            <h2 className="font-georgia mt-4 text-3xl font-bold text-ink sm:text-4xl">
              Related <span className="text-brand">Articles.</span>
            </h2>
            <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-3">
              {relatedPosts.map((p) => (
                <Link
                  key={p.title}
                  to={`/blogs/${Content.slugify(p.title)}`}
                  data-reveal
                  className="reveal-up card card--sky group overflow-hidden transition-transform hover:-translate-y-1"
                >
                  <div className="p-6">
                    <span className="rounded-full bg-brand/10 px-3 py-1 text-xs font-semibold text-brand">{p.cat}</span>
                    <h3 className="font-georgia mt-3 text-lg font-bold text-ink">{p.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink/70">{p.excerpt}</p>
                    <span className="mt-4 inline-flex text-sm font-semibold text-brand">Read article →</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <CTABanner
        eyebrow="Let's Build Something Great"
        title="Have A Project"
        highlight="In Mind?"
        description="Whether it's strategy, design, or execution — let's talk about how these ideas apply to your brand."
      />
    </div>
  );
}
