import React from "react";
import { Helmet } from "react-helmet-async";
import { SITE_CONFIG } from "../data/config";

const SITE_URL = SITE_CONFIG.siteUrl;
const DEFAULT_IMAGE = `${SITE_URL}/og-image.jpg`;

interface SEOProps {
  /** Page title, without the " — Sociesto" suffix (added automatically). */
  title: string;
  /** One or two sentence page description, used for meta description + social previews. */
  description: string;
  /** Route path, e.g. "/about". Used to build the canonical URL and og:url. */
  path: string;
  /** Optional page-specific social preview image (absolute URL). Defaults to the site's og-image. */
  image?: string;
  /** Set true for thank-you/utility pages that shouldn't be indexed (e.g. contact success, 404). */
  noIndex?: boolean;
}

export default function SEO({ title, description, path, image = DEFAULT_IMAGE, noIndex = false }: SEOProps) {
  const fullTitle = `${title} — Sociesto`;
  const url = `${SITE_URL}${path}`;

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={url} />
      {noIndex && <meta name="robots" content="noindex, follow" />}

      <meta property="og:type" content="website" />
      <meta property="og:site_name" content="Sociesto" />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={image} />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />
    </Helmet>
  );
}
