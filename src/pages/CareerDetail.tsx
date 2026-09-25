import React from "react";
import { useParams, Link } from "react-router-dom";
import { Tag, CTABanner } from "../components/UI";
import SEO from "../components/SEO";
import { getRoleBySlug } from "../data/careers.js";
import { SITE_CONFIG } from "../data/config";

export default function CareerDetail() {
  const { slug } = useParams<{ slug: string }>();
  const role = slug ? getRoleBySlug(slug) : null;

  if (!role) {
    return (
      <div className="container-page py-16">
        <SEO title="Role Not Found" description="This role doesn't exist or is no longer open." path={`/careers/${slug}`} noIndex />
        <h2 className="font-georgia text-2xl font-bold text-ink">Role not found</h2>
        <p className="mt-3 text-ink/70">This role doesn't exist or is no longer open.</p>
        <Link to="/careers" className="btn-outline mt-6 inline-flex">Back to Open Roles</Link>
      </div>
    );
  }

  return (
    <div className="overflow-x-hidden">
      <SEO
        title={role.title}
        description={role.summary}
        path={`/careers/${role.slug}`}
      />

      <section data-reveal className="reveal-up container-page pt-10">
        <Link to="/careers" className="text-sm font-semibold text-brand">← Back to Open Roles</Link>
        <div className="mt-4 flex flex-wrap items-center gap-3">
          <Tag>{role.department}</Tag>
          <span className="rounded-full bg-brand/10 px-3 py-1 text-xs font-semibold text-brand">{role.type}</span>
        </div>
        <h1 className="font-georgia mt-4 text-4xl font-bold leading-tight text-ink sm:text-5xl">{role.title}</h1>
        <div className="mt-4 flex flex-wrap gap-3 text-sm font-semibold text-ink/60">
          <span>📍 {role.location}</span>
          <span>🕓 {role.experience}</span>
        </div>
      </section>

      <section data-reveal className="reveal-up container-page mt-10 grid grid-cols-1 gap-10 pb-16 lg:grid-cols-[1.2fr_0.8fr] lg:items-start">
        <div>
          <div className="card p-6 sm:p-8">
            <h2 className="font-georgia text-xl font-bold text-ink">About This Role</h2>
            <p className="mt-3 text-sm leading-relaxed text-ink/70">{role.description}</p>

            <h3 className="font-georgia mt-6 text-lg font-bold text-ink">Responsibilities</h3>
            <ul className="mt-3 space-y-2">
              {role.responsibilities.map((r: string) => (
                <li key={r} className="flex items-start gap-2 text-sm text-ink/70">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />
                  {r}
                </li>
              ))}
            </ul>

            <h3 className="font-georgia mt-6 text-lg font-bold text-ink">What We're Looking For</h3>
            <ul className="mt-3 space-y-2">
              {role.requirements.map((r: string) => (
                <li key={r} className="flex items-start gap-2 text-sm text-ink/70">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />
                  {r}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="card contact-form-card p-6 sm:p-8 flex flex-col justify-between">
          <div>
            <h2 className="font-georgia text-2xl font-bold text-ink">Ready to Apply?</h2>
            <p className="mt-2 text-sm leading-relaxed text-ink/70">
              Click the button below to complete our application form on Google Forms. Our hiring team will review your submission and reach out if there's a match.
            </p>
          </div>
          <div className="mt-8">
            <a
              href={SITE_CONFIG.careersApplyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary w-full text-center"
            >
              Apply Now (Google Form) ↗
            </a>
            <p className="mt-3 text-center text-xs text-ink/50">
              Opens in a new tab
            </p>
          </div>
        </div>
      </section>

      <CTABanner
        eyebrow="Not The Right Fit?"
        title="See All"
        highlight="Open Roles."
        description="Take a look at the rest of our openings across strategy, design, and development."
        ctaLabel="View Open Roles"
        ctaTo="/careers"
      />
    </div>
  );
}
