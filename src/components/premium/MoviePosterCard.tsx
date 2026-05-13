'use client';

import { Link } from 'react-router-dom';
import { memo } from 'react';
import { Star } from 'lucide-react';
import type { Movie, TVShow } from '@/types/tmdb';
import {
  benzerHref,
  detailHref,
  fragmanHref,
  getRowItemTitle,
  getRowItemYear,
  posterSrc,
  qualityBadgeLabel,
} from './movie-row-utils';

export type RowKind = 'movie' | 'tv';

type Props = {
  item: Movie | TVShow;
  kind: RowKind;
  priority?: boolean;
};

function MoviePosterCardInner({ item, kind, priority = false }: Props) {
  const title = getRowItemTitle(item, kind);
  const year = getRowItemYear(item, kind);
  const href = detailHref(item, kind);
  const poster = posterSrc(item);
  const rating =
    typeof item.vote_average === 'number' && item.vote_average > 0
      ? item.vote_average.toFixed(1)
      : '—';
  const typeLabel = kind === 'movie' ? 'Film' : 'Dizi';
  const qLabel = qualityBadgeLabel(item.id);

  return (
    <div className="group/card relative w-[148px] shrink-0 sm:w-[168px] md:w-[188px] lg:w-[200px]">
      <Link
        to={href}
        className="absolute inset-0 z-0 rounded-[18px]"
        aria-label={`${title} — detay sayfası`}
      >
        <span className="sr-only">{title}</span>
      </Link>

      <div className="pointer-events-none relative z-10 overflow-hidden rounded-[18px] border border-white/[0.08] bg-zinc-950/90 shadow-[0_12px_40px_-12px_rgba(0,0,0,0.85)] ring-1 ring-black/40 transition duration-300 ease-out will-change-transform group-hover/card:-translate-y-1 group-hover/card:scale-[1.02] group-hover/card:border-amber-400/25 group-hover/card:shadow-[0_20px_50px_-10px_rgba(0,0,0,0.9),0_0_28px_-6px_rgba(229,9,20,0.22)]">
        <div className="relative aspect-[2/3] w-full">
          <img
            src={poster}
            alt=""
            className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover/card:scale-105"
            loading={priority ? 'eager' : 'lazy'}
            decoding="async"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/25 to-black/50 opacity-90 transition group-hover/card:opacity-95" />

          <div className="absolute left-2 top-2 z-[1] flex items-center gap-1 rounded-md bg-black/65 px-2 py-0.5 text-[10px] font-bold text-amber-300 backdrop-blur-md sm:text-xs">
            <Star className="h-3 w-3 fill-current" aria-hidden />
            {rating}
          </div>

          <div className="absolute right-2 top-2 z-[1] rounded-md border border-white/10 bg-black/55 px-2 py-0.5 text-[9px] font-semibold uppercase tracking-wide text-gray-200 backdrop-blur-md sm:text-[10px]">
            {typeLabel}
          </div>

          <div className="absolute bottom-0 left-0 right-0 z-[1] p-2.5 pt-10 sm:p-3">
            <h3 className="line-clamp-2 text-[11px] font-bold leading-snug text-white drop-shadow sm:text-xs md:text-sm">
              {title}
            </h3>
            <div className="mt-1 flex items-center justify-between gap-2">
              <span className="text-[10px] font-medium text-gray-300 sm:text-xs">
                {year}
              </span>
              <span className="rounded border border-white/10 bg-white/5 px-1.5 py-0.5 text-[9px] font-semibold text-gray-200">
                {qLabel}
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="pointer-events-none absolute inset-0 z-20 flex flex-col items-center justify-center gap-2 rounded-[18px] bg-black/75 p-3 opacity-0 transition duration-300 group-hover/card:pointer-events-auto group-hover/card:opacity-100">
        <span className="text-center text-[10px] font-semibold uppercase tracking-widest text-amber-200/90">
          Sinema rehberi
        </span>
        <Link
          to={href}
          className="pointer-events-auto w-full max-w-[150px] rounded-lg bg-netflix-red py-2 text-center text-[11px] font-bold text-white shadow-lg shadow-netflix-red/30 transition hover:bg-red-700"
        >
          Detayları İncele
        </Link>
        <Link
          to={fragmanHref(item, kind)}
          className="pointer-events-auto w-full max-w-[150px] rounded-lg border border-white/20 bg-white/10 py-2 text-center text-[11px] font-semibold text-white backdrop-blur-sm transition hover:bg-white/15"
        >
          Fragmanı Gör
        </Link>
        <Link
          to={benzerHref(item, kind)}
          className="pointer-events-auto w-full max-w-[150px] rounded-lg border border-amber-500/35 bg-amber-500/10 py-2 text-center text-[11px] font-semibold text-amber-100 transition hover:bg-amber-500/20"
        >
          Benzer İçerikler
        </Link>
      </div>
    </div>
  );
}

const MoviePosterCard = memo(MoviePosterCardInner);
export default MoviePosterCard;
