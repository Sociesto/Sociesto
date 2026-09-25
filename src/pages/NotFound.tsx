import React from "react";
import { Link } from "react-router-dom";
import { Tag } from "../components/UI";
import SEO from "../components/SEO";
import { SITE_CONFIG } from "../data/config";

type HelpfulLink = { label: string; desc: string; to?: string; href?: string };

export default function NotFound() {
  const HELPFUL_LINKS: HelpfulLink[] = [
    { label: "Services", to: "/services", desc: "See what we can build for your brand." },
    { label: "Portfolio", href: SITE_CONFIG.portfolioUrl, desc: "Browse recent work and case studies." },
    { label: "Blogs", to: "/blogs", desc: "Read our latest marketing insights." },
    { label: "Contact", to: "/contact", desc: "Get in touch to start a project." },
  ];

  return (
    <div className="container-page flex flex-col items-center py-24 text-center">
      <SEO
        title="Page Not Found"
        description="The page you're looking for doesn't exist or may have moved."
        path="/404"
        noIndex
      />
      <Tag>404</Tag>
      <h1 className="font-georgia mt-6 text-4xl font-bold text-ink sm:text-5xl">
        This page took a <span className="text-brand">wrong turn.</span>
      </h1>
      <p className="mt-4 max-w-lg text-ink/70">
        The page you're looking for doesn't exist or may have moved. Let's get you back on track.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-4">
        <Link to="/" className="btn-primary">Back to Home</Link>
        <Link to="/contact" className="btn-outline">Contact Us</Link>
      </div>

      <div className="mt-14 grid w-full max-w-2xl grid-cols-1 gap-4 text-left sm:grid-cols-2">
        {HELPFUL_LINKS.map((link) =>
          link.href ? (
            <a
              key={link.label}
              href={link.href}
              target={link.href !== "#" ? "_blank" : undefined}
              rel={link.href !== "#" ? "noopener noreferrer" : undefined}
              className="card card--orange p-5 transition-transform hover:-translate-y-1"
            >
              <p className="font-georgia text-lg font-bold text-ink">{link.label}</p>
              <p className="mt-1 text-sm text-ink/70">{link.desc}</p>
            </a>
          ) : (
            <Link
              key={link.to}
              to={link.to as string}
              className="card card--orange p-5 transition-transform hover:-translate-y-1"
            >
              <p className="font-georgia text-lg font-bold text-ink">{link.label}</p>
              <p className="mt-1 text-sm text-ink/70">{link.desc}</p>
            </Link>
          )
        )}
      </div>
    </div>
  );
}
