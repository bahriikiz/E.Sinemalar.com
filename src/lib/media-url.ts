/** TMDB görsel URL'leri (Next/Image remotePatterns ile uyumlu) */
export function posterW500(path: string | null | undefined): string {
  if (!path) return '/images/placeholder-poster.svg';
  return `https://image.tmdb.org/t/p/w500${path}`;
}

export function backdropOriginal(path: string | null | undefined): string {
  if (!path) return '';
  return `https://image.tmdb.org/t/p/original${path}`;
}

/** Hero arka planı: önce orijinal backdrop, yoksa poster (bulanık katmanda kullanılır) */
export function heroAmbientImageUrl(slide: {
  backdrop_path: string | null;
  poster_path: string | null;
}): string | null {
  if (slide.backdrop_path) return backdropOriginal(slide.backdrop_path);
  if (slide.poster_path) return posterW500(slide.poster_path);
  return null;
}
