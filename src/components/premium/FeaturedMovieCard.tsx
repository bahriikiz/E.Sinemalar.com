'use client';

import { Link } from 'react-router-dom';
import { memo } from 'react';
import { Star } from 'lucide-react';
import type { HeroSlideData } from '@/types/home';
import { posterW500 } from '@/lib/media-url';
import {
  benzerHrefByKind,
  detailHrefByKind,
  fragmanHrefByKind,
  qualityBadgeLabel,
} from './movie-row-utils';

type HoverMode = 'all' | 'detail-only';

type Props = {
  slide: HeroSlideData;
  isActive: boolean;
  ringDistance: number;
  hoverMode?: HoverMode;
};

function FeaturedMovieCardInner({
  slide,
  isActive,
  ringDistance,
  hoverMode = 'all',
}: Props) {
  const href = detailHrefByKind(slide.id, slide.kind);
  const poster = posterW500(slide.poster_path);
  const qLabel = qualityBadgeLabel(slide.id);
  const typeLabel = slide.kind === 'movie' ? 'Film' : 'Dizi';
  const rating =
    typeof slide.vote_average === 'number' && slide.vote_average > 0
      ? slide.vote_average.toFixed(1)
      : '—';

  const isStrip = hoverMode === 'detail-only';

  const scale = isStrip
    ? ringDistance === 0
      ? 'scale-100 sm:scale-[1.06] md:scale-[1.12] lg:scale-[1.16]'
      : ringDistance === 1
        ? 'scale-[0.84] sm:scale-[0.86] md:scale-[0.88]'
        : 'scale-[0.76] sm:scale-[0.78] md:scale-[0.8]'
    : ringDistance === 0
      ? 'scale-100 md:scale-[1.1]'
      : ringDistance === 1
        ? 'scale-[0.92] md:scale-95'
        : 'scale-[0.86] md:scale-[0.88]';

  const opacity = isStrip
    ? 'opacity-100'
    : ringDistance === 0
      ? 'opacity-100'
      : ringDistance === 1
        ? 'opacity-90'
        : 'opacity-[0.72]';

  const activeGlow = isActive
    ? 'max-md:shadow-[0_0_0_1.5px_rgba(252,211,77,0.28),0_0_0_2px_rgba(229,9,20,0.42),0_14px_36px_-14px_rgba(0,0,0,0.88)] md:shadow-[0_0_0_2px_rgba(252,211,77,0.42),0_0_0_3px_rgba(229,9,20,0.55),0_0_56px_-2px_rgba(229,9,20,0.42),0_0_72px_-14px_rgba(245,158,11,0.3),0_36px_72px_-22px_rgba(0,0,0,0.95)]'
    : 'shadow-[0_18px_44px_-20px_rgba(0,0,0,0.88)] md:shadow-[0_22px_56px_-22px_rgba(0,0,0,0.88)] md:group-hover/feat:shadow-[0_28px_60px_-18px_rgba(0,0,0,0.92),0_0_36px_-10px_rgba(229,9,20,0.22)]';

  return (
    <div
      className={`relative flex w-[36vw] max-w-[186px] flex-col items-center justify-end sm:max-w-[200px] md:w-[252px] md:max-w-none lg:w-[272px] ${scale} ${opacity} transition-all duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)]`}
    >
      {isActive && (
        <div
          className="pointer-events-none absolute left-1/2 top-[40%] -z-10 hidden aspect-[2/3] w-[115%] max-w-[320px] -translate-x-1/2 -translate-y-1/2 rounded-[36px] bg-[radial-gradient(ellipse_at_center,rgba(229,9,20,0.32)_0%,rgba(180,83,9,0.14)_40%,transparent_70%)] opacity-90 blur-2xl md:block md:w-[115%]"
          aria-hidden
        />
      )}

      <div className="group/feat relative w-full max-w-[min(92vw,272px)] transition-transform duration-[520ms] ease-[cubic-bezier(0.22,1,0.36,1)] md:max-w-none md:group-hover/feat:-translate-y-2 md:group-hover/feat:scale-[1.02]">
        <div
          className={`relative overflow-hidden rounded-[18px] border bg-zinc-950/55 ring-1 ring-black/55 backdrop-blur-md max-md:backdrop-blur-sm md:rounded-[20px] ${activeGlow} ${
            isActive
              ? 'border-2 border-red-500/35 max-md:border-red-500/30 md:border-red-500/40 md:group-hover/feat:border-amber-300/35'
              : 'border border-white/[0.12] md:group-hover/feat:border-red-500/30'
          } transition-[box-shadow,border-color,transform] duration-[720ms] ease-out`}
        >
          <div className="premium-card-shine rounded-[18px] md:rounded-[20px]" aria-hidden />

          <div className="relative aspect-[2/3] w-full">
            <Link
              to={href}
              className="absolute inset-0 z-[5]"
              aria-label={`${slide.title} — öne çıkanlar`}
            >
              <span className="sr-only">{slide.title}</span>
            </Link>

            <img
              src={poster}
              alt=""
              className="absolute inset-0 h-full w-full object-cover transition duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] md:group-hover/feat:scale-[1.07]"
              loading={isActive ? 'eager' : 'lazy'}
              fetchPriority={isActive ? 'high' : 'auto'}
              decoding="async"
            />
            <div className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-t from-black via-black/45 to-black/55" />

            <div className="pointer-events-none absolute left-2 top-2 z-[3] flex items-center gap-1 rounded-md border border-white/10 bg-black/65 px-1.5 py-0.5 text-[11px] font-bold text-amber-200 backdrop-blur-md sm:left-2.5 sm:top-2.5 sm:rounded-lg sm:px-2 sm:py-1 sm:text-xs md:text-sm">
              <Star className="h-3 w-3 fill-current sm:h-3.5 sm:w-3.5 md:h-4 md:w-4" aria-hidden />
              {rating}
            </div>
            <div className="pointer-events-none absolute right-2 top-2 z-[3] rounded-md border border-white/15 bg-black/55 px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wide text-white/95 backdrop-blur-md sm:right-2.5 sm:top-2.5 sm:px-2 sm:py-1 sm:text-[10px] md:text-[11px]">
              {typeLabel}
            </div>

            <div className="pointer-events-none absolute bottom-0 left-0 right-0 z-[3] p-2.5 pt-10 sm:p-3 sm:pt-12 md:p-4 md:pt-14">
              <h3 className="line-clamp-2 text-[13px] font-extrabold leading-tight text-white drop-shadow-md transition-colors duration-500 sm:text-sm md:text-base md:group-hover/feat:text-white lg:text-lg">
                {slide.title}
              </h3>
              <div className="mt-1.5 flex items-center justify-between gap-2 sm:mt-2">
                <span className="text-[11px] font-medium tabular-nums text-zinc-300 sm:text-xs md:text-sm">
                  {slide.year}
                </span>
                <span className="rounded-md border border-amber-400/35 bg-amber-500/18 px-1.5 py-0.5 text-[9px] font-bold text-amber-100 sm:text-[10px] md:text-xs">
                  {qLabel}
                </span>
              </div>
            </div>

            <div className="pointer-events-none absolute inset-0 z-[25] hidden flex-col items-center justify-center gap-2 rounded-[18px] bg-black/75 p-4 opacity-0 transition duration-500 ease-out group-hover/feat:pointer-events-auto group-hover/feat:opacity-100 md:flex md:rounded-[20px]">
              <Link
                to={href}
                className="pointer-events-auto w-full max-w-[220px] rounded-xl bg-netflix-red py-3 text-center text-xs font-bold text-white shadow-lg shadow-netflix-red/40 transition hover:bg-red-700 md:text-sm"
              >
                Detayları İncele
              </Link>
              {!isStrip && (
                <>
                  <Link
                    to={fragmanHrefByKind(slide.id, slide.kind)}
                    className="pointer-events-auto w-full max-w-[220px] rounded-xl border border-white/22 bg-white/12 py-2.5 text-center text-xs font-semibold text-white backdrop-blur-sm transition hover:bg-white/18 md:text-sm"
                  >
                    Fragmanı Gör
                  </Link>
                  <Link
                    to={benzerHrefByKind(slide.id, slide.kind)}
                    className="pointer-events-auto w-full max-w-[220px] rounded-xl border border-amber-400/40 bg-amber-500/18 py-2.5 text-center text-xs font-semibold text-amber-100 transition hover:bg-amber-500/28 md:text-sm"
                  >
                    Benzer İçerikler
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>

        {isActive && isStrip && (
          <Link
            to={href}
            className="relative z-30 mt-2.5 flex min-h-[44px] w-full max-w-[min(92vw,220px)] items-center justify-center rounded-xl bg-netflix-red text-sm font-bold text-white shadow-md shadow-netflix-red/30 transition active:scale-[0.99] hover:bg-red-700 md:hidden"
          >
            Detayları İncele
          </Link>
        )}
      </div>
    </div>
  );
}

const FeaturedMovieCard = memo(FeaturedMovieCardInner);
export default FeaturedMovieCard;
