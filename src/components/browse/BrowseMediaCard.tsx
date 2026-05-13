'use client';

import { Link } from 'react-router-dom';
import { memo } from 'react';
import { Star } from 'lucide-react';
import type { Movie, TVShow } from '@/types/tmdb';
import { posterW500 } from '@/lib/media-url';

type Props = {
  item: Movie | TVShow;
  mode: 'movie' | 'tv';
  genreLabel: (ids: number[]) => string;
};

function BrowseMediaCardInner({ item, mode, genreLabel }: Props) {
  const isMovie = mode === 'movie';
  const title = isMovie ? (item as Movie).title : (item as TVShow).name;
  const date = isMovie ? (item as Movie).release_date : (item as TVShow).first_air_date;
  const year = date ? String(new Date(date).getFullYear()) : '—';
  const href = isMovie ? `/film/${item.id}` : `/dizi/${item.id}`;
  const poster = posterW500(item.poster_path);
  const rating =
    typeof item.vote_average === 'number' && item.vote_average > 0
      ? item.vote_average.toFixed(1)
      : '—';
  const genres = genreLabel(item.genre_ids ?? []);

  return (
    <article className="group/browse relative flex min-w-0 flex-col">
      <div className="relative overflow-hidden rounded-2xl border border-white/[0.08] bg-zinc-900/40 shadow-[0_16px_40px_-20px_rgba(0,0,0,0.85)] ring-1 ring-black/40 backdrop-blur-md transition duration-300 ease-out md:hover:-translate-y-1 md:hover:border-red-500/25 md:hover:shadow-[0_22px_48px_-18px_rgba(0,0,0,0.9),0_0_32px_-12px_rgba(229,9,20,0.15)] max-md:active:scale-[0.99]">
        <Link to={href} className="relative block aspect-[2/3] w-full overflow-hidden">
          <img
            src={poster}
            alt=""
            className="absolute inset-0 h-full w-full object-cover transition duration-500 ease-out md:group-hover/browse:scale-[1.05]"
            loading="lazy"
            decoding="async"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black via-black/45 to-black/55" />
          <div className="pointer-events-none absolute left-2 top-2 rounded-md border border-white/10 bg-black/65 px-2 py-0.5 text-[11px] font-bold text-amber-200">
            <span className="inline-flex items-center gap-1">
              <Star className="h-3 w-3 fill-current" aria-hidden />
              {rating}
            </span>
          </div>
          <div className="pointer-events-none absolute right-2 top-2 rounded-md border border-white/12 bg-black/60 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-white/90">
            {isMovie ? 'Film' : 'Dizi'}
          </div>
          <div className="pointer-events-none absolute bottom-0 left-0 right-0 p-3 pt-10">
            <h2 className="line-clamp-2 text-sm font-bold leading-snug text-white drop-shadow md:text-base">
              {title}
            </h2>
            <p className="mt-1 line-clamp-1 text-[11px] text-zinc-400 md:text-xs">{genres}</p>
          </div>
        </Link>
        <div className="border-t border-white/[0.06] bg-black/35 p-3">
          <div className="mb-2 flex items-center justify-between gap-2 text-[11px] text-zinc-400">
            <span className="tabular-nums">{year}</span>
            <span className="truncate text-right text-zinc-500">TMDB</span>
          </div>
          <Link
            to={href}
            className="flex min-h-[40px] w-full items-center justify-center rounded-xl bg-netflix-red py-2 text-center text-xs font-bold text-white transition hover:bg-red-700 md:min-h-[44px] md:text-sm"
          >
            Detayları İncele
          </Link>
        </div>
      </div>
    </article>
  );
}

const BrowseMediaCard = memo(BrowseMediaCardInner);
export default BrowseMediaCard;
