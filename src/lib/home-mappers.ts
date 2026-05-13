import type { HeroSlideData } from '@/types/home';
import type { Movie, TVShow, TrendingAllApiEntry, TrendingPersonStub } from '@/types/tmdb';

function isPerson(entry: TrendingAllApiEntry): entry is TrendingPersonStub {
  return 'media_type' in entry && entry.media_type === 'person';
}

function formatYear(raw: string | undefined): string {
  if (!raw) return '—';
  const y = new Date(raw).getFullYear();
  return Number.isFinite(y) ? String(y) : '—';
}

/**
 * Haftalık trend (all): backdrop veya posteri olan film/dizi vitrin slaytları.
 */
export function heroSlidesFromTrendingAll(
  results: TrendingAllApiEntry[],
  max = 16
): HeroSlideData[] {
  const slides: HeroSlideData[] = [];

  for (const entry of results) {
    if (slides.length >= max) break;
    if (isPerson(entry)) continue;

    const mt = 'media_type' in entry ? entry.media_type : undefined;

    if (mt === 'movie' || (!mt && 'title' in entry && (entry as Movie).title)) {
      const m = entry as Movie;
      if (!m.backdrop_path && !m.poster_path) continue;
      slides.push({
        id: m.id,
        kind: 'movie',
        title: m.title,
        overview: m.overview ?? '',
        vote_average: m.vote_average,
        backdrop_path: m.backdrop_path,
        poster_path: m.poster_path,
        year: formatYear(m.release_date),
      });
      continue;
    }

    if (mt === 'tv' || (!mt && !('title' in entry) && 'name' in entry)) {
      const tv = entry as TVShow;
      if (!tv.backdrop_path && !tv.poster_path) continue;
      slides.push({
        id: tv.id,
        kind: 'tv',
        title: tv.name,
        overview: tv.overview ?? '',
        vote_average: tv.vote_average,
        backdrop_path: tv.backdrop_path,
        poster_path: tv.poster_path,
        year: formatYear(tv.first_air_date),
      });
    }
  }

  return slides;
}
