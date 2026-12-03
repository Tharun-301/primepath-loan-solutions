import { useEffect } from 'react';
import { useLocation } from 'react-router';
import { canonicalUrl } from '../data/seo';

/**
 * Filled during the build-time prerender (server render), so the static HTML for each route
 * gets the right <title> and description. Not used in the browser.
 */
export const ssrPageMeta: { title?: string; description?: string } = {};

/** Sets the document title, meta description and canonical URL for the current page. */
export function usePageMeta(title: string, description: string) {
  const { pathname } = useLocation();

  if (import.meta.env.SSR) {
    ssrPageMeta.title = title;
    ssrPageMeta.description = description;
  }

  useEffect(() => {
    const url = canonicalUrl(pathname);
    document.title = title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', description);
    document.querySelector('meta[property="og:title"]')?.setAttribute('content', title);
    document.querySelector('meta[property="og:description"]')?.setAttribute('content', description);
    document.querySelector('meta[property="og:url"]')?.setAttribute('content', url);
    document.querySelector('link[rel="canonical"]')?.setAttribute('href', url);
  }, [title, description, pathname]);
}
