import type { Movie, TVShow } from '@/types/tmdb';
import { posterW500 } from '@/lib/media-url';

function isMovieItem(item: Movie | TVShow, kind: 'movie' | 'tv'): item is Movie {
  return kind === 'movie';
}

export function getRowItemTitle(item: Movie | TVShow, kind: 'movie' | 'tv'): string {
  return isMovieItem(item, kind) ? item.title : item.name;
}

export function getRowItemYear(item: Movie | TVShow, kind: 'movie' | 'tv'): string {
  const raw = isMovieItem(item, kind) ? item.release_date : item.first_air_date;
  if (!raw) return '—';
  const y = new Date(raw).getFullYear();
  return Number.isFinite(y) ? String(y) : '—';
}

export function qualityBadgeLabel(id: number): '4K UHD' | 'Full HD' {
  return id % 2 === 0 ? '4K UHD' : 'Full HD';
}

export function detailHref(item: Movie | TVShow, kind: 'movie' | 'tv'): string {
  return kind === 'movie' ? `/film/${item.id}` : `/dizi/${item.id}`;
}

export function fragmanHref(item: Movie | TVShow, kind: 'movie' | 'tv'): string {
  const base = detailHref(item, kind);
  return `${base}#fragman`;
}

export function benzerHref(item: Movie | TVShow, kind: 'movie' | 'tv'): string {
  const base = detailHref(item, kind);
  return `${base}#benzer`;
}

export function posterSrc(item: Movie | TVShow): string {
  return posterW500(item.poster_path);
}

export function detailHrefByKind(id: number, kind: 'movie' | 'tv'): string {
  return kind === 'movie' ? `/film/${id}` : `/dizi/${id}`;
}

export function fragmanHrefByKind(id: number, kind: 'movie' | 'tv'): string {
  return `${detailHrefByKind(id, kind)}#fragman`;
}

export function benzerHrefByKind(id: number, kind: 'movie' | 'tv'): string {
  return `${detailHrefByKind(id, kind)}#benzer`;
}
