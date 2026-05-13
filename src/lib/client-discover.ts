import type { Movie, TVShow, PaginatedResponse } from '@/types/tmdb';

function yearFromDate(d: string | undefined): number | null {
  if (!d || d.length < 4) return null;
  const y = Number(d.slice(0, 4));
  return Number.isFinite(y) ? y : null;
}

function sortMovies(list: Movie[], sortBy: string): void {
  const cmp = (a: Movie, b: Movie) => {
    switch (sortBy) {
      case 'vote_average.desc':
        return (b.vote_average ?? 0) - (a.vote_average ?? 0) || (b.vote_count ?? 0) - (a.vote_count ?? 0);
      case 'primary_release_date.desc': {
        const da = a.release_date || '';
        const db = b.release_date || '';
        return db.localeCompare(da);
      }
      case 'primary_release_date.asc': {
        const da = a.release_date || '';
        const db = b.release_date || '';
        return da.localeCompare(db);
      }
      case 'popularity.desc':
      default:
        return (b.popularity ?? 0) - (a.popularity ?? 0);
    }
  };
  list.sort(cmp);
}

function sortTv(list: TVShow[], sortBy: string): void {
  const cmp = (a: TVShow, b: TVShow) => {
    switch (sortBy) {
      case 'vote_average.desc':
        return (b.vote_average ?? 0) - (a.vote_average ?? 0) || (b.vote_count ?? 0) - (a.vote_count ?? 0);
      case 'first_air_date.desc': {
        const da = a.first_air_date || '';
        const db = b.first_air_date || '';
        return db.localeCompare(da);
      }
      case 'first_air_date.asc': {
        const da = a.first_air_date || '';
        const db = b.first_air_date || '';
        return da.localeCompare(db);
      }
      case 'popularity.desc':
      default:
        return (b.popularity ?? 0) - (a.popularity ?? 0);
    }
  };
  list.sort(cmp);
}

export function filterMoviesDiscover(all: Movie[], params: Record<string, string>): Movie[] {
  let xs = [...all];
  const gid = params.with_genres;
  if (gid) {
    const g = Number(gid);
    xs = xs.filter((m) => (m.genre_ids || []).includes(g));
  }
  const vg = params['vote_average.gte'];
  if (vg) {
    const v = Number(vg);
    xs = xs.filter((m) => (m.vote_average ?? 0) >= v);
  }
  const vc = params['vote_count.gte'];
  if (vc) {
    const v = Number(vc);
    xs = xs.filter((m) => (m.vote_count ?? 0) >= v);
  }
  const py = params.primary_release_year;
  if (py) {
    const y = Number(py);
    xs = xs.filter((m) => yearFromDate(m.release_date) === y);
  }
  const gte = params['primary_release_date.gte'];
  if (gte) xs = xs.filter((m) => (m.release_date || '') >= gte);
  const lte = params['primary_release_date.lte'];
  if (lte) xs = xs.filter((m) => (m.release_date || '') <= lte);

  sortMovies(xs, params.sort_by || 'popularity.desc');
  return xs;
}

export function filterTvDiscover(all: TVShow[], params: Record<string, string>): TVShow[] {
  let xs = [...all];
  const gid = params.with_genres;
  if (gid) {
    const g = Number(gid);
    xs = xs.filter((m) => (m.genre_ids || []).includes(g));
  }
  const vg = params['vote_average.gte'];
  if (vg) {
    const v = Number(vg);
    xs = xs.filter((m) => (m.vote_average ?? 0) >= v);
  }
  const vc = params['vote_count.gte'];
  if (vc) {
    const v = Number(vc);
    xs = xs.filter((m) => (m.vote_count ?? 0) >= v);
  }
  const fy = params.first_air_date_year;
  if (fy) {
    const y = Number(fy);
    xs = xs.filter((m) => yearFromDate(m.first_air_date) === y);
  }
  const gte = params['first_air_date.gte'];
  if (gte) xs = xs.filter((m) => (m.first_air_date || '') >= gte);
  const lte = params['first_air_date.lte'];
  if (lte) xs = xs.filter((m) => (m.first_air_date || '') <= lte);

  sortTv(xs, params.sort_by || 'popularity.desc');
  return xs;
}

export function paginate<T>(results: T[], page: number, perPage = 20): PaginatedResponse<T> {
  const p = Math.max(1, Math.floor(page) || 1);
  const slice = results.slice((p - 1) * perPage, p * perPage);
  return {
    page: p,
    results: slice,
    total_pages: Math.max(1, Math.ceil(results.length / perPage)),
    total_results: results.length,
  };
}

export function searchMoviesClient(all: Movie[], query: string, page: number): PaginatedResponse<Movie> {
  const q = query.trim().toLowerCase();
  const matched = all.filter((m) => {
    const t = (m.title || '').toLowerCase();
    const o = (m.original_title || '').toLowerCase();
    return t.includes(q) || o.includes(q);
  });
  sortMovies(matched, 'popularity.desc');
  return paginate(matched, page);
}

export function searchTvClient(all: TVShow[], query: string, page: number): PaginatedResponse<TVShow> {
  const q = query.trim().toLowerCase();
  const matched = all.filter((m) => {
    const t = (m.name || '').toLowerCase();
    const o = (m.original_name || '').toLowerCase();
    return t.includes(q) || o.includes(q);
  });
  sortTv(matched, 'popularity.desc');
  return paginate(matched, page);
}
