import { filterMoviesDiscover, filterTvDiscover } from '@/lib/client-discover';
import { getDiscoverMoviesList, getDiscoverTvList } from '@/lib/tmdb-queries';

/** Film türü (with_genres) → dizi türü */
const MOVIE_GENRE_TO_TV: Record<string, string> = {
  '28': '10759',
  '35': '35',
  '18': '18',
  '27': '9648',
  '878': '10765',
  '10749': '10749',
  '16': '16',
  '80': '80',
  '12': '10759',
  '10751': '10751',
  '53': '9648',
  '14': '10765',
};

const ALLOWED_MOVIE_SORT = new Set([
  'popularity.desc',
  'vote_average.desc',
  'primary_release_date.desc',
  'primary_release_date.asc',
]);
const ALLOWED_TV_SORT = new Set([
  'popularity.desc',
  'vote_average.desc',
  'first_air_date.desc',
  'first_air_date.asc',
]);

function movieGenreToTv(movieGenre: string) {
  return MOVIE_GENRE_TO_TV[movieGenre] || movieGenre;
}

function eraMovieDates(era: string) {
  if (era === 'new') return { 'primary_release_date.gte': '2020-01-01' };
  if (era === 'recent') return { 'primary_release_date.gte': '2015-01-01' };
  if (era === 'classic') return { 'primary_release_date.lte': '2010-12-31' };
  return {};
}

function eraTvDates(era: string) {
  if (era === 'new') return { 'first_air_date.gte': '2020-01-01' };
  if (era === 'recent') return { 'first_air_date.gte': '2015-01-01' };
  if (era === 'classic') return { 'first_air_date.lte': '2010-12-31' };
  return {};
}

function moodExtras(mood: string, era: string, rating: string) {
  const m = mood && mood !== '' ? mood : 'any';
  const voteCountGte =
    (
      {
        exciting: 200,
        light: 80,
        emotional: 60,
        mysterious: 120,
        family: 40,
        dark: 150,
        any: 60,
      } as Record<string, number>
    )[m] ?? 60;

  let sortMovie = 'popularity.desc';
  let sortTv = 'popularity.desc';

  if (era === 'new') {
    sortMovie = 'primary_release_date.desc';
    sortTv = 'first_air_date.desc';
  } else if (rating === '8' || rating === '9') {
    sortMovie = 'vote_average.desc';
    sortTv = 'vote_average.desc';
  } else if (mood === 'emotional' || mood === 'mysterious' || mood === 'dark') {
    sortMovie = 'vote_average.desc';
    sortTv = 'vote_average.desc';
  }

  if (!ALLOWED_MOVIE_SORT.has(sortMovie)) sortMovie = 'popularity.desc';
  if (!ALLOWED_TV_SORT.has(sortTv)) sortTv = 'popularity.desc';

  return { voteCountGte, sortMovie, sortTv };
}

function buildMovieParams({
  genre,
  era,
  rating,
  mood,
  page,
  relax,
}: {
  genre: string;
  era: string;
  rating: string;
  mood: string;
  page: number;
  relax: { step0: boolean; step1: boolean; step2: boolean; step3: boolean };
}) {
  const r: Record<string, string> = {};
  if (!relax.step2 && genre) r.with_genres = String(genre);
  if (!relax.step1 && (rating === '7' || rating === '8' || rating === '9')) {
    r['vote_average.gte'] = rating;
  }
  if (!relax.step3) Object.assign(r, eraMovieDates(era));

  const { voteCountGte, sortMovie } = moodExtras(mood, era, rating);
  if (!relax.step0) r['vote_count.gte'] = String(voteCountGte);

  r.page = String(page);
  r.sort_by = sortMovie;
  r.include_adult = 'false';
  return r;
}

function buildTvParams({
  genre,
  era,
  rating,
  mood,
  page,
  relax,
}: {
  genre: string;
  era: string;
  rating: string;
  mood: string;
  page: number;
  relax: { step0: boolean; step1: boolean; step2: boolean; step3: boolean };
}) {
  const tvGenre = genre ? movieGenreToTv(genre) : '';
  const r: Record<string, string> = {};
  if (!relax.step2 && tvGenre) r.with_genres = String(tvGenre);
  if (!relax.step1 && (rating === '7' || rating === '8' || rating === '9')) {
    r['vote_average.gte'] = rating;
  }
  if (!relax.step3) Object.assign(r, eraTvDates(era));

  const { voteCountGte, sortTv } = moodExtras(mood, era, rating);
  if (!relax.step0) r['vote_count.gte'] = String(voteCountGte);

  r.page = String(page);
  r.sort_by = sortTv;
  r.include_adult = 'false';
  return r;
}

function normalizeMovie(m: {
  id: number;
  title: string;
  overview?: string;
  poster_path: string | null;
  backdrop_path: string | null;
  vote_average: number;
  release_date?: string;
}) {
  const y = m.release_date ? String(new Date(m.release_date).getFullYear()) : '—';
  return {
    id: m.id,
    media_type: 'movie' as const,
    title: m.title,
    overview: m.overview || '',
    poster_path: m.poster_path,
    backdrop_path: m.backdrop_path,
    vote_average: m.vote_average,
    release_year: y,
  };
}

function normalizeTv(t: {
  id: number;
  name: string;
  overview?: string;
  poster_path: string | null;
  backdrop_path: string | null;
  vote_average: number;
  first_air_date?: string;
}) {
  const y = t.first_air_date ? String(new Date(t.first_air_date).getFullYear()) : '—';
  return {
    id: t.id,
    media_type: 'tv' as const,
    title: t.name,
    overview: t.overview || '',
    poster_path: t.poster_path,
    backdrop_path: t.backdrop_path,
    vote_average: t.vote_average,
    release_year: y,
  };
}

function filterQuality(
  results: { poster_path?: string | null; vote_average?: number; vote_count?: number }[],
  minVotes: number
) {
  return results.filter(
    (x) =>
      x.poster_path &&
      typeof x.vote_average === 'number' &&
      x.vote_average > 0 &&
      (x.vote_count ?? 0) >= minVotes
  );
}

async function discoverMovies(params: Record<string, string>) {
  const all = await getDiscoverMoviesList();
  const page = Math.max(1, Number(params.page) || 1);
  const { page: _p, ...rest } = params;
  const filtered = filterMoviesDiscover(all, rest);
  const per = 20;
  return filtered.slice((page - 1) * per, page * per);
}

async function discoverTv(params: Record<string, string>) {
  const all = await getDiscoverTvList();
  const page = Math.max(1, Number(params.page) || 1);
  const { page: _p, ...rest } = params;
  const filtered = filterTvDiscover(all, rest);
  const per = 20;
  return filtered.slice((page - 1) * per, page * per);
}

export type RecommendNormalized = ReturnType<typeof normalizeMovie> | ReturnType<typeof normalizeTv>;

function mergeAlternate(movies: unknown[], tvs: unknown[], limit: number): RecommendNormalized[] {
  const out: RecommendNormalized[] = [];
  const seen = new Set<string>();
  let i = 0;
  let j = 0;
  while (out.length < limit && (i < movies.length || j < tvs.length)) {
    if (i < movies.length) {
      const m = movies[i++] as Parameters<typeof normalizeMovie>[0];
      const k = `movie-${m.id}`;
      if (!seen.has(k)) {
        seen.add(k);
        out.push(normalizeMovie(m));
      }
    }
    if (out.length >= limit) break;
    if (j < tvs.length) {
      const t = tvs[j++] as Parameters<typeof normalizeTv>[0];
      const k = `tv-${t.id}`;
      if (!seen.has(k)) {
        seen.add(k);
        out.push(normalizeTv(t));
      }
    }
  }
  return out;
}

export async function fetchRecommend(opts: {
  type: string;
  genre: string;
  era: string;
  rating: string;
  mood: string;
  page: number;
}): Promise<{ results: RecommendNormalized[]; page: number; relaxed: number; message: string | null }> {
  const type = (opts.type || 'movie').toLowerCase();
  const { genre, era, rating, mood, page } = opts;

  const relaxLevels = [
    { step0: false, step1: false, step2: false, step3: false },
    { step0: true, step1: false, step2: false, step3: false },
    { step0: true, step1: true, step2: false, step3: false },
    { step0: true, step1: true, step2: true, step3: false },
    { step0: true, step1: true, step2: true, step3: true },
  ];

  async function tryFetchMovie(relax: (typeof relaxLevels)[0]) {
    const params = buildMovieParams({ genre, era, rating, mood, page, relax });
    const raw = await discoverMovies(params);
    return filterQuality(raw as Parameters<typeof filterQuality>[0], 25);
  }

  async function tryFetchTv(relax: (typeof relaxLevels)[0]) {
    const params = buildTvParams({ genre, era, rating, mood, page, relax });
    const raw = await discoverTv(params);
    return filterQuality(raw as Parameters<typeof filterQuality>[0], 25);
  }

  let relaxed = 0;
  let items: RecommendNormalized[] = [];
  let message: string | null = null;

  if (type === 'movie') {
    for (let r = 0; r < relaxLevels.length; r++) {
      const relax = relaxLevels[r];
      const raw = await tryFetchMovie(relax);
      if (raw.length > 0) {
        relaxed = r;
        items = raw.slice(0, 20).map((x) => normalizeMovie(x as Parameters<typeof normalizeMovie>[0]));
        break;
      }
    }
  } else if (type === 'tv') {
    for (let r = 0; r < relaxLevels.length; r++) {
      const relax = relaxLevels[r];
      const raw = await tryFetchTv(relax);
      if (raw.length > 0) {
        relaxed = r;
        items = raw.slice(0, 20).map((x) => normalizeTv(x as Parameters<typeof normalizeTv>[0]));
        break;
      }
    }
  } else {
    for (let r = 0; r < relaxLevels.length; r++) {
      const relax = relaxLevels[r];
      const [mv, tv] = await Promise.all([tryFetchMovie(relax), tryFetchTv(relax)]);
      items = mergeAlternate(mv, tv, 18);
      if (items.length > 0) {
        relaxed = r;
        break;
      }
    }
  }

  if (items.length === 0) {
    message = 'Seçimlerine yakın sonuç bulunamadı, filtreleri biraz genişletebilirsin.';
  } else if (items.length < 6) {
    message = 'Az sonuç bulundu. Daha çok öneri için tür veya puan seçimini gevşetmeyi deneyebilirsin.';
  }

  return { results: items, page, relaxed, message };
}
