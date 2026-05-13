import { loadPublicJson } from '@/lib/load-json';
import {
  filterMoviesDiscover,
  filterTvDiscover,
  paginate,
  searchMoviesClient,
  searchTvClient,
} from '@/lib/client-discover';
import type {
  Movie,
  TVShow,
  PaginatedResponse,
  MovieDetails,
  TVShowDetails,
  TrendingAllApiEntry,
} from '@/types/tmdb';

function asMovie(row: unknown): Movie | null {
  if (!row || typeof row !== 'object') return null;
  const r = row as Movie & { media_type?: string };
  if (r.media_type === 'tv') return null;
  if (typeof r.id !== 'number' || !r.title) return null;
  return r as Movie;
}

function asTv(row: unknown): TVShow | null {
  if (!row || typeof row !== 'object') return null;
  const r = row as TVShow & { media_type?: string };
  if (r.media_type === 'movie') return null;
  if (typeof r.id !== 'number' || !r.name) return null;
  return r as TVShow;
}

let discoverMoviesCache: Movie[] | null = null;
let discoverTvCache: TVShow[] | null = null;
let movieSearchPool: Movie[] | null = null;
let tvSearchPool: TVShow[] | null = null;

export async function getDiscoverMoviesList(): Promise<Movie[]> {
  if (discoverMoviesCache) return discoverMoviesCache;
  const j = await loadPublicJson<PaginatedResponse<Movie>>('/data/discover-movies.json');
  discoverMoviesCache = j.results ?? [];
  return discoverMoviesCache;
}

export async function getDiscoverTvList(): Promise<TVShow[]> {
  if (discoverTvCache) return discoverTvCache;
  const j = await loadPublicJson<PaginatedResponse<TVShow>>('/data/discover-tv.json');
  discoverTvCache = j.results ?? [];
  return discoverTvCache;
}

async function getMovieSearchPool(): Promise<Movie[]> {
  if (movieSearchPool) return movieSearchPool;
  const [dm, mp, ta] = await Promise.all([
    loadPublicJson<PaginatedResponse<Movie>>('/data/discover-movies.json'),
    loadPublicJson<PaginatedResponse<Movie>>('/data/movie-popular.json'),
    loadPublicJson<PaginatedResponse<TrendingAllApiEntry>>('/data/trending-all-week.json'),
  ]);
  const map = new Map<number, Movie>();
  const add = (m: Movie | null) => {
    if (m?.id) map.set(m.id, m);
  };
  for (const x of dm.results || []) add(asMovie(x));
  for (const x of mp.results || []) add(asMovie(x));
  for (const x of ta.results || []) add(asMovie(x));
  movieSearchPool = [...map.values()];
  return movieSearchPool;
}

async function getTvSearchPool(): Promise<TVShow[]> {
  if (tvSearchPool) return tvSearchPool;
  const [dt, tp, ta] = await Promise.all([
    loadPublicJson<PaginatedResponse<TVShow>>('/data/discover-tv.json'),
    loadPublicJson<PaginatedResponse<TVShow>>('/data/tv-popular.json'),
    loadPublicJson<PaginatedResponse<TrendingAllApiEntry>>('/data/trending-all-week.json'),
  ]);
  const map = new Map<number, TVShow>();
  const add = (t: TVShow | null) => {
    if (t?.id) map.set(t.id, t);
  };
  for (const x of dt.results || []) add(asTv(x));
  for (const x of tp.results || []) add(asTv(x));
  for (const x of ta.results || []) add(asTv(x));
  tvSearchPool = [...map.values()];
  return tvSearchPool;
}

export async function getTrendingAll(_timeWindow: 'day' | 'week' = 'week') {
  return loadPublicJson<PaginatedResponse<TrendingAllApiEntry>>('/data/trending-all-week.json');
}

export async function getTrendingMovies(_timeWindow: 'day' | 'week' = 'week') {
  return loadPublicJson<PaginatedResponse<Movie>>('/data/trending-movie-week.json');
}

export async function getTrendingTVShows(_timeWindow: 'day' | 'week' = 'week') {
  return loadPublicJson<PaginatedResponse<TVShow>>('/data/trending-tv-week.json');
}

export async function getMovieDetails(id: string) {
  const r = await fetch(`/data/movie-details/${encodeURIComponent(id)}.json`, { cache: 'no-store' });
  if (!r.ok) {
    throw new Error(r.status === 404 ? 'İçerik bulunamadı' : `Detay yüklenemedi (${r.status})`);
  }
  return r.json() as Promise<MovieDetails>;
}

export async function getTVShowDetails(id: string) {
  const r = await fetch(`/data/tv-details/${encodeURIComponent(id)}.json`, { cache: 'no-store' });
  if (!r.ok) {
    throw new Error(r.status === 404 ? 'İçerik bulunamadı' : `Detay yüklenemedi (${r.status})`);
  }
  return r.json() as Promise<TVShowDetails>;
}

export async function discoverMovies(params: Record<string, string>) {
  const all = await getDiscoverMoviesList();
  const page = Math.max(1, Number(params.page) || 1);
  const { page: _p, ...rest } = params;
  const filtered = filterMoviesDiscover(all, rest);
  return paginate(filtered, page);
}

export async function discoverTv(params: Record<string, string>) {
  const all = await getDiscoverTvList();
  const page = Math.max(1, Number(params.page) || 1);
  const { page: _p, ...rest } = params;
  const filtered = filterTvDiscover(all, rest);
  return paginate(filtered, page);
}

export async function searchMovies(query: string, page: string) {
  const pool = await getMovieSearchPool();
  return searchMoviesClient(pool, query, Math.max(1, Number(page) || 1));
}

export async function searchTv(query: string, page: string) {
  const pool = await getTvSearchPool();
  return searchTvClient(pool, query, Math.max(1, Number(page) || 1));
}

export async function getMovieGenres() {
  return loadPublicJson<{ genres: { id: number; name: string }[] }>('/data/movie-genres.json');
}

export async function getTvGenres() {
  return loadPublicJson<{ genres: { id: number; name: string }[] }>('/data/tv-genres.json');
}
