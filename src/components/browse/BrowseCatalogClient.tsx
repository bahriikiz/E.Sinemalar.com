import { useCallback, useEffect, useMemo, useState } from 'react';
import { useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import type { Movie, TVShow, PaginatedResponse } from '@/types/tmdb';
import {
  BROWSE_QS,
  MOVIE_GENRE_FILTERS,
  MOVIE_SORT_OPTIONS,
  RATING_FILTERS,
  TV_SORT_OPTIONS,
} from '@/lib/browse-constants';
import { movieGenreIdToTvGenreId } from '@/lib/browse-tv-genre-map';
import {
  discoverMovies,
  discoverTv,
  getMovieGenres,
  getTvGenres,
  searchMovies,
  searchTv,
} from '@/lib/tmdb-queries';
import BrowseMediaCard from './BrowseMediaCard';

type Mode = 'movie' | 'tv';
type Row = Movie | TVShow;

type Props = {
  mode: Mode;
  heroTitle: string;
  heroDescription: string;
};

const DEF_SORT = 'popularity.desc';

export default function BrowseCatalogClient({ mode, heroTitle, heroDescription }: Props) {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const [sp] = useSearchParams();

  const cfg = useMemo(() => {
    if (mode === 'movie') {
      return {
        sortOptions: MOVIE_SORT_OPTIONS,
        yearApiKey: 'primary_release_year' as const,
      };
    }
    return {
      sortOptions: TV_SORT_OPTIONS,
      yearApiKey: 'first_air_date_year' as const,
    };
  }, [mode]);

  const readSort = useCallback(
    (raw: string | null) => (raw && cfg.sortOptions.some((o) => o.value === raw) ? raw : DEF_SORT),
    [cfg.sortOptions]
  );

  const [tur, setTur] = useState(() => sp.get(BROWSE_QS.genre) ?? '');
  const [puan, setPuan] = useState(() => sp.get(BROWSE_QS.rating) ?? '');
  const [yil, setYil] = useState(() => sp.get(BROWSE_QS.year) ?? '');
  const [sirala, setSirala] = useState(() => readSort(sp.get(BROWSE_QS.sort)));
  const [aramaDraft, setAramaDraft] = useState(() => sp.get(BROWSE_QS.search) ?? '');
  const [arama, setArama] = useState(() => {
    const a = sp.get(BROWSE_QS.search) ?? '';
    return a.trim().length >= 2 ? a.trim() : '';
  });

  const [results, setResults] = useState<Row[]>([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [genreById, setGenreById] = useState<Record<number, string>>({});

  const qsKey = sp.toString();
  useEffect(() => {
    const nextTur = sp.get(BROWSE_QS.genre) ?? '';
    const nextPuan = sp.get(BROWSE_QS.rating) ?? '';
    const nextYil = sp.get(BROWSE_QS.year) ?? '';
    const nextSirala = readSort(sp.get(BROWSE_QS.sort));
    const nextSearch = sp.get(BROWSE_QS.search) ?? '';
    setTur(nextTur);
    setPuan(nextPuan);
    setYil(nextYil);
    setSirala(nextSirala);
    setAramaDraft(nextSearch);
    setArama(nextSearch.trim().length >= 2 ? nextSearch.trim() : '');
  }, [qsKey, sp, readSort]);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const json = mode === 'movie' ? await getMovieGenres() : await getTvGenres();
        if (cancelled) return;
        const map: Record<number, string> = {};
        for (const g of json.genres) {
          map[g.id] = g.name;
        }
        setGenreById(map);
      } catch {
        /* sessiz */
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [mode]);

  const genreLabel = useCallback(
    (ids: number[]) => {
      const parts = ids
        .slice(0, 3)
        .map((id) => genreById[id])
        .filter(Boolean);
      return parts.length ? parts.join(' · ') : 'Tür bilgisi yok';
    },
    [genreById]
  );

  const pushUrl = useCallback(
    (opts: { tur: string; puan: string; yil: string; sirala: string; aramaCommitted: string }) => {
      const params = new URLSearchParams();
      if (opts.tur) params.set(BROWSE_QS.genre, opts.tur);
      if (opts.puan) params.set(BROWSE_QS.rating, opts.puan);
      if (opts.yil) params.set(BROWSE_QS.year, opts.yil);
      if (opts.sirala && opts.sirala !== DEF_SORT) params.set(BROWSE_QS.sort, opts.sirala);
      const a = opts.aramaCommitted.trim();
      if (a.length >= 2) params.set(BROWSE_QS.search, a);
      const q = params.toString();
      navigate({ pathname, search: q ? `?${q}` : '' }, { replace: true });
    },
    [navigate, pathname]
  );

  useEffect(() => {
    const h = window.setTimeout(() => {
      const v = aramaDraft.trim();
      const next = v.length >= 2 ? v : '';
      setArama(next);
      pushUrl({ tur, puan, yil, sirala, aramaCommitted: next });
    }, 380);
    return () => window.clearTimeout(h);
  }, [aramaDraft, tur, puan, yil, sirala, pushUrl]);

  const fetchList = useCallback(
    async (targetPage: number, append: boolean) => {
      const useSearch = arama.trim().length >= 2;
      try {
        if (append) setLoadingMore(true);
        else setLoading(true);
        setError(null);

        let data: PaginatedResponse<Row>;

        if (useSearch) {
          data =
            mode === 'movie'
              ? await searchMovies(arama.trim(), String(targetPage))
              : await searchTv(arama.trim(), String(targetPage));
        } else {
          const params: Record<string, string> = {
            page: String(targetPage),
            sort_by: sirala || DEF_SORT,
            include_adult: 'false',
          };
          const gid = mode === 'tv' ? movieGenreIdToTvGenreId(tur) : tur;
          if (gid) params.with_genres = gid;
          if (puan) params['vote_average.gte'] = puan;
          if (yil) params[cfg.yearApiKey] = yil;
          data = mode === 'movie' ? await discoverMovies(params) : await discoverTv(params);
        }

        setTotalPages(Math.max(1, data.total_pages));
        setPage(data.page);
        setResults((prev) => (append ? [...prev, ...data.results] : data.results));
      } catch (e) {
        setError(e instanceof Error ? e.message : 'Bir hata oluştu');
        if (!append) setResults([]);
      } finally {
        setLoading(false);
        setLoadingMore(false);
      }
    },
    [arama, cfg.yearApiKey, mode, puan, sirala, tur, yil]
  );

  useEffect(() => {
    setPage(1);
    void fetchList(1, false);
  }, [tur, puan, yil, sirala, arama, fetchList]);

  const onNonSearchFilter = (patch: Partial<{ tur: string; puan: string; yil: string; sirala: string }>) => {
    const nextTur = patch.tur ?? tur;
    const nextPuan = patch.puan ?? puan;
    const nextYil = patch.yil ?? yil;
    const nextSirala = patch.sirala ?? sirala;
    if (patch.tur !== undefined) setTur(patch.tur);
    if (patch.puan !== undefined) setPuan(patch.puan);
    if (patch.yil !== undefined) setYil(patch.yil);
    if (patch.sirala !== undefined) setSirala(patch.sirala);
    const searchCommitted = aramaDraft.trim().length >= 2 ? aramaDraft.trim() : arama.trim();
    pushUrl({
      tur: nextTur,
      puan: nextPuan,
      yil: nextYil,
      sirala: nextSirala,
      aramaCommitted: searchCommitted.length >= 2 ? searchCommitted : '',
    });
  };

  const maxYear = new Date().getFullYear() + 1;

  return (
    <div className="min-w-0 overflow-x-clip bg-[#050505] pb-16 pt-6 sm:pb-20 sm:pt-8 md:pt-10">
      <section className="relative overflow-hidden border-b border-white/[0.06]">
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-red-950/25 via-[#070707] to-[#050505]" />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_90%_60%_at_20%_0%,rgba(229,9,20,0.12),transparent_55%)]" />
        <div className="relative z-10 mx-auto max-w-[min(100%,1320px)] px-4 pb-10 pt-4 sm:px-6 sm:pb-12 md:px-8">
          <h1 className="text-3xl font-black tracking-tight text-white sm:text-4xl md:text-5xl">{heroTitle}</h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-zinc-400 sm:text-base">{heroDescription}</p>
        </div>
      </section>

      <div className="relative z-10 mx-auto mt-6 max-w-[min(100%,1320px)] px-4 sm:mt-8 sm:px-6 md:px-8">
        <div className="rounded-2xl border border-white/[0.08] bg-zinc-950/45 p-4 shadow-[0_20px_60px_-30px_rgba(0,0,0,0.85)] ring-1 ring-white/[0.04] backdrop-blur-xl sm:p-5 md:p-6">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-6 lg:gap-4">
            <label className="flex min-w-0 flex-col gap-1.5 sm:col-span-2 lg:col-span-2">
              <span className="text-[11px] font-semibold uppercase tracking-wide text-zinc-500">Arama</span>
              <input
                type="search"
                value={aramaDraft}
                onChange={(e) => setAramaDraft(e.target.value)}
                placeholder="En az 2 karakter…"
                className="min-h-[44px] w-full min-w-0 rounded-xl border border-white/10 bg-black/40 px-3 text-sm text-white outline-none placeholder:text-zinc-600 focus:border-red-500/40"
                autoComplete="off"
              />
            </label>

            <label className="flex min-w-0 flex-col gap-1.5 lg:col-span-1">
              <span className="text-[11px] font-semibold uppercase tracking-wide text-zinc-500">Kategori</span>
              <select
                value={tur}
                onChange={(e) => onNonSearchFilter({ tur: e.target.value })}
                className="min-h-[44px] w-full min-w-0 rounded-xl border border-white/10 bg-black/40 px-2 text-sm text-white outline-none focus:border-red-500/40"
              >
                {MOVIE_GENRE_FILTERS.map((g) => (
                  <option key={`${g.label}-${g.id}`} value={g.id}>
                    {g.label}
                  </option>
                ))}
              </select>
            </label>

            <label className="flex min-w-0 flex-col gap-1.5 lg:col-span-1">
              <span className="text-[11px] font-semibold uppercase tracking-wide text-zinc-500">Puan</span>
              <select
                value={puan}
                onChange={(e) => onNonSearchFilter({ puan: e.target.value })}
                className="min-h-[44px] w-full min-w-0 rounded-xl border border-white/10 bg-black/40 px-2 text-sm text-white outline-none focus:border-red-500/40"
              >
                {RATING_FILTERS.map((r) => (
                  <option key={r.label} value={r.value}>
                    {r.label}
                  </option>
                ))}
              </select>
            </label>

            <label className="flex min-w-0 flex-col gap-1.5 lg:col-span-1">
              <span className="text-[11px] font-semibold uppercase tracking-wide text-zinc-500">
                {mode === 'movie' ? 'Yayın yılı' : 'İlk yayın yılı'}
              </span>
              <input
                type="number"
                inputMode="numeric"
                min={1900}
                max={maxYear}
                placeholder="Tümü"
                value={yil}
                onChange={(e) => onNonSearchFilter({ yil: e.target.value })}
                className="min-h-[44px] w-full min-w-0 rounded-xl border border-white/10 bg-black/40 px-3 text-sm text-white outline-none focus:border-red-500/40"
              />
            </label>

            <label className="flex min-w-0 flex-col gap-1.5 sm:col-span-2 lg:col-span-1">
              <span className="text-[11px] font-semibold uppercase tracking-wide text-zinc-500">Sıralama</span>
              <select
                value={sirala}
                onChange={(e) => onNonSearchFilter({ sirala: e.target.value })}
                className="min-h-[44px] w-full min-w-0 rounded-xl border border-white/10 bg-black/40 px-2 text-sm text-white outline-none focus:border-red-500/40"
              >
                {cfg.sortOptions.map((o) => (
                  <option key={o.value} value={o.value}>
                    {o.label}
                  </option>
                ))}
              </select>
            </label>
          </div>
        </div>

        {error && (
          <div
            className="mt-6 rounded-xl border border-red-500/30 bg-red-950/30 px-4 py-3 text-sm text-red-100"
            role="alert"
          >
            {error}
          </div>
        )}

        <div className="mt-8 min-h-[200px]">
          {loading ? (
            <p className="text-center text-sm text-zinc-500">Yükleniyor…</p>
          ) : results.length === 0 ? (
            <p className="text-center text-sm text-zinc-500">Sonuç bulunamadı. Filtreleri veya aramayı değiştirin.</p>
          ) : (
            <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 md:grid-cols-4 md:gap-5 lg:grid-cols-5 xl:grid-cols-6 xl:gap-6">
              {results.map((item) => (
                <li key={`${mode}-${item.id}`} className="min-w-0">
                  <BrowseMediaCard item={item} mode={mode} genreLabel={genreLabel} />
                </li>
              ))}
            </ul>
          )}
        </div>

        {!loading && page < totalPages && results.length > 0 && (
          <div className="mt-10 flex justify-center">
            <button
              type="button"
              disabled={loadingMore}
              onClick={() => void fetchList(page + 1, true)}
              className="min-h-[48px] min-w-[200px] rounded-2xl border border-white/12 bg-white/[0.06] px-8 text-sm font-semibold text-white transition hover:border-red-500/35 hover:bg-white/[0.1] disabled:opacity-50"
            >
              {loadingMore ? 'Yükleniyor…' : 'Daha Fazla Göster'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
