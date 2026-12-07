/**
 * Resolve a public-folder asset path against Vite's configured base URL.
 *
 * On GitHub Pages project sites the app is served from a subpath
 * (e.g. /henry-portfolio/), so root-relative paths like "/images/x.png" break.
 * Always build public asset URLs with this helper instead of hardcoding "/...".
 *
 *   asset('images/portrait.webp') -> '/henry-portfolio/images/portrait.webp'
 *
 * For imported assets (import x from './x.png') Vite rewrites the URL for you —
 * use this helper only for files living in /public.
 */
export function asset(path: string): string {
  const base = import.meta.env.BASE_URL; // always ends with '/'
  const clean = path.replace(/^\/+/, '');
  return `${base}${clean}`;
}
