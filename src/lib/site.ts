/**
 * Kanonik site adresi. VITE_SITE_URL yoksa tarayıcıda origin kullanılır.
 */
export function getSiteUrl(): string {
  const raw = import.meta.env.VITE_SITE_URL || '';
  if (raw) return String(raw).replace(/\/+$/, '');
  if (typeof window !== 'undefined' && window.location?.origin) {
    return window.location.origin;
  }
  return 'https://e.sinemalr.com';
}

export function absoluteUrl(path: string): string {
  const base = getSiteUrl();
  if (!path || path === '/') return base;
  return `${base}${path.startsWith('/') ? path : `/${path}`}`;
}
