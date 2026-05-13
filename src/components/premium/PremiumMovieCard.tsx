'use client';

import { Link } from 'react-router-dom';
import { memo } from 'react';
import { Star } from 'lucide-react';
import type { Movie, TVShow } from '@/types/tmdb';
import type { HeroSlideData } from '@/types/home';
import {
  detailHref,
  detailHrefByKind,
  getRowItemTitle,
  getRowItemYear,
  posterSrc,
  qualityBadgeLabel,
} from './movie-row-utils';
import { posterW500 } from '@/lib/media-url';

export type RowKind = 'movie' | 'tv';

type Props = {
  priority?: boolean;
  heroSlide?: HeroSlideData;
  item?: Movie | TVShow;
  kind?: RowKind;
  /** Daha dar vitrin satırı (mobil yatay scroll) */
  compact?: boolean;
};

function PremiumMovieCardInner({
  priority = false,
  heroSlide,
  item,
  kind = 'movie',
  compact = false,
}: Props) {
  if (!heroSlide && !item) return null;

  const fromHero = Boolean(heroSlide);

  const title = fromHero
    ? heroSlide!.title
    : getRowItemTitle(item!, kind);
  const year = fromHero ? heroSlide!.year : getRowItemYear(item!, kind);
  const href = fromHero
    ? detailHrefByKind(heroSlide!.id, heroSlide!.kind)
    : detailHref(item!, kind);
  const poster = fromHero ? posterW500(heroSlide!.poster_path) : posterSrc(item!);
  const rating =
    fromHero
      ? typeof heroSlide!.vote_average === 'number' && heroSlide!.vote_average > 0
        ? heroSlide!.vote_average.toFixed(1)
        : '—'
      : typeof item!.vote_average === 'number' && item!.vote_average > 0
        ? item!.vote_average.toFixed(1)
        : '—';
  const typeLabel = fromHero
    ? heroSlide!.kind === 'movie'
      ? 'Film'
      : 'Dizi'
    : kind === 'movie'
      ? 'Film'
      : 'Dizi';
  const qLabel = qualityBadgeLabel(fromHero ? heroSlide!.id : item!.id);

  const widthCls = compact
    ? 'w-[148px] min-[390px]:w-[154px] min-[430px]:w-[158px] sm:w-[164px]'
    : 'w-[184px] sm:w-[200px] md:w-[216px] lg:w-[228px]';

  return (
    <div className={`group/pmc relative shrink-0 ${widthCls}`}>
      <Link
        to={href}
        className="absolute inset-0 z-0 rounded-[18px] md:rounded-[20px]"
        aria-label={`${title} — detay`}
      >
        <span className="sr-only">{title}</span>
      </Link>

      <div
        className={`pointer-events-none relative z-10 overflow-hidden rounded-[18px] border border-white/[0.11] bg-zinc-950/50 ring-1 ring-black/50 backdrop-blur-md max-md:shadow-[0_14px_36px_-16px_rgba(0,0,0,0.88)] max-md:backdrop-blur-sm md:rounded-[20px] md:shadow-[0_18px_48px_-18px_rgba(0,0,0,0.9)] md:transition-[transform,box-shadow,border-color] md:duration-[620ms] md:ease-[cubic-bezier(0.22,1,0.36,1)] md:group-hover/pmc:-translate-y-2 md:group-hover/pmc:scale-[1.045] md:group-hover/pmc:border-red-500/25 md:group-hover/pmc:shadow-[0_28px_64px_-16px_rgba(0,0,0,0.92),0_0_0_1px_rgba(252,211,77,0.18),0_0_40px_-12px_rgba(229,9,20,0.2)] max-md:active:scale-[0.99]`}
      >
        <div className="premium-card-shine rounded-[18px] md:rounded-[20px]" aria-hidden />

        <div className="relative aspect-[2/3] w-full">
          <img
            src={poster}
            alt=""
            className="absolute inset-0 h-full w-full object-cover transition duration-[720ms] ease-[cubic-bezier(0.22,1,0.36,1)] md:group-hover/pmc:scale-[1.08]"
            loading={priority ? 'eager' : 'lazy'}
            decoding="async"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/38 to-black/58 transition-opacity duration-500 md:group-hover/pmc:from-black/95 md:group-hover/pmc:via-black/45" />

          <div className="absolute left-2 top-2 z-[3] flex items-center gap-1 rounded-md border border-white/10 bg-black/62 px-1.5 py-0.5 text-[10px] font-bold text-amber-200 backdrop-blur-md sm:left-2.5 sm:top-2.5 sm:px-2 sm:py-1 sm:text-[11px] md:text-xs">
            <Star className="h-3 w-3 shrink-0 fill-current sm:h-3.5 sm:w-3.5" aria-hidden />
            {rating}
          </div>

          <div className="absolute right-2 top-2 z-[3] rounded-md border border-white/14 bg-black/55 px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wide text-zinc-100 backdrop-blur-md sm:px-2 sm:py-1 sm:text-[10px]">
            {typeLabel}
          </div>

          <div className="absolute bottom-0 left-0 right-0 z-[3] p-2.5 pt-11 sm:p-3 sm:pt-12">
            <h3 className="line-clamp-2 text-[11px] font-bold leading-snug text-zinc-100 drop-shadow transition-colors duration-500 sm:text-xs md:group-hover/pmc:text-white md:text-sm">
              {title}
            </h3>
            <div className="mt-1.5 flex items-center justify-between gap-1.5">
              <span className="text-[10px] font-medium tabular-nums text-zinc-400 sm:text-[11px] md:group-hover/pmc:text-zinc-200 md:text-xs">
                {year}
              </span>
              <span className="max-w-[52%] truncate rounded-md border border-amber-400/28 bg-amber-500/14 px-1 py-0.5 text-[9px] font-semibold text-amber-100 sm:px-1.5 sm:text-[10px]">
                {qLabel}
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="pointer-events-none absolute inset-0 z-20 hidden items-center justify-center rounded-[18px] bg-black/68 p-4 opacity-0 transition duration-500 ease-out md:flex md:rounded-[20px] md:group-hover/pmc:pointer-events-auto md:group-hover/pmc:opacity-100">
        <Link
          to={href}
          className="pointer-events-auto w-full max-w-[190px] rounded-xl bg-netflix-red py-2.5 text-center text-xs font-bold text-white shadow-lg shadow-netflix-red/35 transition hover:bg-red-700"
        >
          Detayları İncele
        </Link>
      </div>
    </div>
  );
}

const PremiumMovieCard = memo(PremiumMovieCardInner);
export default PremiumMovieCard;
