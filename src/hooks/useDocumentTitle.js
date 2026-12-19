import { useEffect } from 'react';
import { SEO_DEFAULTS, applyPageMetadata } from '../utils/seo';
import { profile } from '../data/profile';

/**
 * Updates document metadata for the active route during client-side navigation.
 * @param {{
 *   title?: string,
 *   description?: string,
 *   path?: string,
 *   noIndex?: boolean,
 *   jsonLd?: Record<string, unknown> | null,
 * }} metadata
 */
export function usePageMetadata(metadata) {
  const title = metadata?.title ?? SEO_DEFAULTS.title;
  const description = metadata?.description ?? SEO_DEFAULTS.description;
  const path = metadata?.path ?? '/';
  const noIndex = Boolean(metadata?.noIndex);
  const jsonLd = metadata?.jsonLd ?? null;

  useEffect(() => {
    applyPageMetadata({ title, description, path, noIndex, jsonLd });
  }, [title, description, path, noIndex, jsonLd]);
}

/**
 * Backward-compatible helper to update document title only.
 * @param {string} title
 */
export function useDocumentTitle(title) {
  usePageMetadata({
    title: title ? `${title} | ${profile.ownerName}` : SEO_DEFAULTS.title,
  });
}
