import { profile } from '../data/profile';

export const DEFAULT_SITE_URL = 'https://example.com';

export const SEO_DEFAULTS = Object.freeze({
  title: `${profile.ownerName} | ${profile.title}`,
  description:
    'Explore the portfolio of Sangara Narayanan S, a Java Full Stack Developer passionate about backend engineering, web development and building practical software solutions.',
});

/**
 * Resolves the configured canonical origin without a trailing slash.
 * Falls back to the documented placeholder domain when VITE_SITE_URL is unset.
 * @returns {string}
 */
export function getSiteUrl() {
  const configured = import.meta?.env?.VITE_SITE_URL;
  if (
    typeof configured === 'string' &&
    configured.trim().length > 0 &&
    configured.trim() !== DEFAULT_SITE_URL
  ) {
    return configured.trim().replace(/\/+$/, '');
  }

  if (
    typeof window !== 'undefined' &&
    window.location?.protocol === 'https:' &&
    window.location?.origin
  ) {
    return window.location.origin.replace(/\/+$/, '');
  }

  return DEFAULT_SITE_URL;
}

/**
 * Builds a canonical URL for the given path.
 * @param {string} path
 * @returns {string}
 */
export function buildCanonicalUrl(path = '/') {
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  return `${getSiteUrl()}${normalizedPath}`;
}

/**
 * Builds verified JSON-LD structured data for a project detail page.
 * Omits any unverified fields such as missing stacks, repositories, or live URLs.
 * @param {import('../data/projects').ProjectItem} project
 * @returns {Record<string, unknown>}
 */
export function buildProjectJsonLd(project) {
  const canonicalUrl = buildCanonicalUrl(`/projects/${project.slug}`);
  const isSoftware = project.technologies && project.technologies.length > 0;

  const schema = {
    '@context': 'https://schema.org',
    '@type': isSoftware ? 'SoftwareApplication' : 'CreativeWork',
    name: project.title,
    description: project.description,
    url: project.liveUrl || canonicalUrl,
    author: {
      '@type': 'Person',
      name: profile.ownerName,
    },
  };

  if (isSoftware) {
    schema.applicationCategory = 'WebApplication';
    schema.operatingSystem = 'Web';
    schema.keywords = project.technologies.join(', ');
  }

  if (project.recognition) {
    schema.award = project.recognition;
  }

  return schema;
}

function upsertMetaTag(attribute, name, content) {
  if (typeof document === 'undefined' || !content) {
    return;
  }

  let element = document.head.querySelector(`meta[${attribute}="${name}"]`);
  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attribute, name);
    document.head.appendChild(element);
  }
  element.setAttribute('content', content);
}

function upsertCanonicalLink(href) {
  if (typeof document === 'undefined') {
    return;
  }

  let link = document.head.querySelector('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', href);
}

function upsertRouteJsonLd(data) {
  if (typeof document === 'undefined') {
    return;
  }

  const existing = document.getElementById('route-jsonld');
  if (!data) {
    if (existing) {
      existing.remove();
    }
    return;
  }

  const script = existing || document.createElement('script');
  script.id = 'route-jsonld';
  script.type = 'application/ld+json';
  // Escape '<' to prevent closing script tag injection in serialized JSON-LD.
  script.textContent = JSON.stringify(data).replace(/</g, '\\u003c');
  if (!existing) {
    document.head.appendChild(script);
  }
}

/**
 * Synchronizes document title, meta description, canonical URL, Open Graph, Twitter, and JSON-LD.
 * @param {{
 *   title?: string,
 *   description?: string,
 *   path?: string,
 *   noIndex?: boolean,
 *   jsonLd?: Record<string, unknown> | null,
 * }} options
 */
export function applyPageMetadata({
  title = SEO_DEFAULTS.title,
  description = SEO_DEFAULTS.description,
  path = '/',
  noIndex = false,
  jsonLd = null,
} = {}) {
  if (typeof document === 'undefined') {
    return;
  }

  const canonicalUrl = buildCanonicalUrl(path);
  document.title = title;

  upsertMetaTag('name', 'description', description);
  upsertMetaTag('name', 'robots', noIndex ? 'noindex, nofollow' : 'index, follow');
  upsertCanonicalLink(canonicalUrl);

  upsertMetaTag('property', 'og:title', title);
  upsertMetaTag('property', 'og:description', description);
  upsertMetaTag('property', 'og:url', canonicalUrl);
  upsertMetaTag('property', 'og:type', 'website');

  upsertMetaTag('name', 'twitter:card', 'summary');
  upsertMetaTag('name', 'twitter:title', title);
  upsertMetaTag('name', 'twitter:description', description);

  upsertRouteJsonLd(jsonLd);
}
