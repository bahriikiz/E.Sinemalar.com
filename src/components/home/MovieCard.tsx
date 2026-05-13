'use client';

import { memo, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Star } from 'lucide-react';
import type { Movie, TVShow } from '@/types/tmdb';
import { posterW500 } from '@/lib/media-url';

export type MovieCardKind = 'movie' | 'tv';

export type MovieCardItem = Movie | TVShow;

type Props = {
  item: MovieCardItem;
  kind: MovieCardKind;
};

function getYear(item: MovieCardItem, kind: MovieCardKind): string {
  const raw =
    kind === 'movie'
      ? (item as Movie).release_date
      : (item as TVShow).first_air_date;
  if (!raw) return '—';
  const y = new Date(raw).getFullYear();
  return Number.isFinite(y) ? String(y) : '—';
}

function MovieCardInner({ item, kind }: Props) {
  const title = kind === 'movie' ? (item as Movie).title : (item as TVShow).name;
  const href = kind === 'movie' ? `/film/${item.id}` : `/dizi/${item.id}`;
  const poster = posterW500(item.poster_path);
  const year = getYear(item, kind);
  const rating =
    typeof item.vote_average === 'number' && item.vote_average > 0
      ? item.vote_average.toFixed(1)
      : '—';

  return (
    <Link
      to={href}
      className="group relative block w-[132px] shrink-0 overflow-hidden rounded-md bg-zinc-900 shadow-lg ring-1 ring-white/5 transition duration-300 sm:w-[148px] md:w-[168px] lg:w-[184px] hover:z-10 hover:scale-[1.045] hover:shadow-2xl hover:shadow-black/60 focus:outline-none focus-visible:ring-2 focus-visible:ring-netflix-red focus-visible:ring-offset-2 focus-visible:ring-offset-netflix-dark"
    >
      <div className="relative aspect-[2/3] w-full overflow-hidden bg-zinc-950">
        <img
          src={poster}
          alt={title}
          className="absolute inset-0 h-full w-full object-cover transition duration-300 group-hover:scale-105"
          loading="lazy"
          decoding="async"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-black/35 opacity-80 transition duration-300 group-hover:opacity-95" />
        <div className="absolute inset-x-0 bottom-0 z-[1] p-2.5 pt-8 sm:p-3">
          <h3 className="line-clamp-2 text-xs font-bold leading-snug text-white drop-shadow sm:text-sm">
            {title}
          </h3>
          <div className="mt-1.5 flex items-center justify-between gap-2 text-[10px] font-medium text-gray-200 sm:text-xs">
            <span className="inline-flex items-center gap-0.5 text-amber-400">
              <Star className="h-3 w-3 fill-current sm:h-3.5 sm:w-3.5" aria-hidden />
              {rating}
            </span>
            <span className="tabular-nums text-gray-300">{year}</span>
          </div>
        </div>
      </div>
    </Link>
  );
}

const MovieCard = memo(MovieCardInner);
export default MovieCard;
