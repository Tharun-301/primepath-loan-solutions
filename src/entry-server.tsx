/**
 * Build-time only: renders each route to static HTML (see scripts/prerender.mjs).
 * This file is never shipped to the browser.
 */
import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router';
import App from './App';
import { ssrPageMeta } from './hooks/usePageMeta';

export { PUBLIC_ROUTES, SITE_URL, canonicalUrl } from './data/seo';

export function render(url: string) {
  ssrPageMeta.title = undefined;
  ssrPageMeta.description = undefined;
  const html = renderToString(
    <StrictMode>
      <StaticRouter location={url}>
        <App />
      </StaticRouter>
    </StrictMode>,
  );
  return { html, title: ssrPageMeta.title, description: ssrPageMeta.description };
}
