/**
 * Public address of the website. Used for canonical links, Open Graph URLs and the sitemap.
 * If the site moves (for example to a custom domain), change it here and rebuild.
 */
export const SITE_URL = 'https://primepath-loan-solutions.pages.dev';

/** Routes that are prerendered to static HTML and listed in the sitemap. */
export const PUBLIC_ROUTES = [
  '/',
  '/personal-loans',
  '/home-loans',
  '/emi-calculator',
  '/eligibility-documents',
  '/apply',
  '/about',
  '/contact',
  '/faq',
  '/privacy-policy',
  '/terms',
  '/disclaimer',
] as const;

export function canonicalUrl(pathname: string): string {
  const clean = pathname.replace(/\/+$/, '');
  return clean ? `${SITE_URL}${clean}` : `${SITE_URL}/`;
}
