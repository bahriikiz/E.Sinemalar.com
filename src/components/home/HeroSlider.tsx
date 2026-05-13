'use client';

import { Link } from 'react-router-dom';
import { memo, useCallback, useEffect, useMemo, useState } from 'react';
import { Play, Info, Star } from 'lucide-react';
import { backdropOriginal, posterW500 } from '@/lib/media-url';
import type { HeroSlideData } from '@/types/home';

export type { HeroSlideData } from '@/types/home';

const DEFAULT_OVERVIEW =
  'Bu yapım için henüz Türkçe özet eklenmemiş. Detaylar ve fragman için içeriği inceleyebilirsiniz.';

const ROTATE_MS = 6000;
const FADE_MS = 1000;

function HeroSliderComponent({ slides }: { slides: HeroSlideData[] }) {
  const valid = useMemo(
    () => slides.filter((s) => s.title && (s.backdrop_path || s.poster_path)),
    [slides]
  );

  const [index, setIndex] = useState(0);

  const len = valid.length;

  const goNext = useCallback(() => {
    if (len <= 1) return;
    setIndex((i) => (i + 1) % len);
  }, [len]);

  useEffect(() => {
    if (len <= 1) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mq.matches) return;
    const t = window.setInterval(goNext, ROTATE_MS);
    return () => window.clearInterval(t);
  }, [len, goNext]);

  useEffect(() => {
    if (index >= len) setIndex(0);
  }, [index, len]);

  if (len === 0) {
    return (
      <div className="relative w-full min-h-[52vh] sm:min-h-[58vh] md:min-h-[72vh] lg:h-[85vh] bg-netflix-dark flex items-end pb-28 md:pb-36">
        <div className="absolute inset-0 bg-gradient-to-t from-netflix-dark via-netflix-dark/80 to-black/90" />
        <p className="relative z-10 px-4 text-gray-400 max-w-7xl mx-auto w-full">
          Şu an hero için uygun içerik bulunamadı.
        </p>
      </div>
    );
  }

  const active = valid[index];

  return (
    <section
      className="relative w-full min-h-[52vh] sm:min-h-[58vh] md:min-h-[72vh] lg:h-[85vh] max-h-[100svh] mb-6 md:mb-8 bg-black overflow-hidden"
      aria-roledescription="carousel"
      aria-label="Haftanın öne çıkan içerikleri"
    >
      <div className="absolute inset-0">
        {valid.map((slide, i) => {
          const url = slide.backdrop_path
            ? backdropOriginal(slide.backdrop_path)
            : posterW500(slide.poster_path);
          const isActive = i === index;
          return (
            <div
              key={slide.id}
              className="absolute inset-0 transition-opacity ease-in-out"
              style={{
                opacity: isActive ? 1 : 0,
                transitionDuration: `${FADE_MS}ms`,
                zIndex: isActive ? 1 : 0,
                pointerEvents: isActive ? 'auto' : 'none',
              }}
              aria-hidden={!isActive}
            >
              <img
                src={url}
                alt={slide.title}
                className="absolute inset-0 h-full w-full object-cover object-center"
                loading={i === 0 ? 'eager' : 'lazy'}
                decoding="async"
              />
            </div>
          );
        })}
      </div>

      {/* Okunabilirlik: koyu sinematik overlay */}
      <div className="absolute inset-0 z-[2] bg-gradient-to-r from-black/90 via-black/55 to-black/25" />
      <div className="absolute inset-0 z-[2] bg-gradient-to-t from-netflix-dark via-netflix-dark/35 to-black/70" />
      <div className="absolute inset-0 z-[2] bg-gradient-to-b from-black/50 via-transparent to-transparent" />

      <div className="relative z-[3] flex h-full min-h-[inherit] flex-col justify-end px-4 pb-28 pt-24 sm:px-6 sm:pb-32 md:px-8 md:pb-36 max-w-7xl mx-auto w-full">
        <div key={active.id} className="max-w-2xl [animation:heroTextIn_0.45s_ease-out_both]">
          <h1 className="text-3xl font-extrabold tracking-tight text-white drop-shadow-lg sm:text-4xl md:text-5xl lg:text-6xl mb-3 md:mb-4">
            {active.title}
          </h1>

          <div className="mb-4 flex flex-wrap items-center gap-3 text-sm text-gray-200 md:text-base">
            <span className="inline-flex items-center gap-1.5 rounded-md bg-white/10 px-2.5 py-1 font-semibold text-yellow-400 backdrop-blur-sm">
              <Star className="h-4 w-4 fill-current" aria-hidden />
              {typeof active.vote_average === 'number'
                ? active.vote_average.toFixed(1)
                : '—'}
              <span className="text-xs font-normal text-gray-300">/ 10</span>
            </span>
          </div>

          <p className="mb-6 line-clamp-3 max-w-xl text-sm leading-relaxed text-gray-100 drop-shadow-md sm:text-base md:line-clamp-4 md:text-lg">
            {(active.overview && active.overview.trim()) || DEFAULT_OVERVIEW}
          </p>

          <div className="flex flex-wrap gap-3 sm:gap-4">
            <Link
              to={active.kind === 'movie' ? `/film/${active.id}` : `/dizi/${active.id}`}
              className="inline-flex items-center gap-2 rounded-md bg-netflix-red px-6 py-2.5 text-sm font-bold text-white shadow-lg shadow-netflix-red/25 transition hover:bg-red-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-netflix-red focus-visible:ring-offset-2 focus-visible:ring-offset-black sm:text-base"
            >
              <Play className="h-5 w-5 shrink-0 fill-current" aria-hidden />
              Detayları İncele
            </Link>
            <Link
              to={active.kind === 'movie' ? `/film/${active.id}` : `/dizi/${active.id}`}
              className="inline-flex items-center gap-2 rounded-md border border-white/25 bg-black/35 px-6 py-2.5 text-sm font-semibold text-white backdrop-blur-md transition hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/60 focus-visible:ring-offset-2 focus-visible:ring-offset-black sm:text-base"
            >
              <Info className="h-5 w-5 shrink-0" aria-hidden />
              Daha Fazla Bilgi
            </Link>
          </div>
        </div>
      </div>

      {len > 1 && (
        <div
          className="absolute bottom-6 left-1/2 z-[4] flex -translate-x-1/2 gap-1.5 sm:bottom-8"
          role="tablist"
          aria-label="Slayt göstergeleri"
        >
          {valid.map((s, i) => (
            <button
              key={s.id}
              type="button"
              role="tab"
              aria-selected={i === index}
              aria-label={`${i + 1} / ${len}`}
              onClick={() => setIndex(i)}
              className={`h-1.5 rounded-full transition-all ${
                i === index
                  ? 'w-8 bg-netflix-red'
                  : 'w-2 bg-white/35 hover:bg-white/55'
              }`}
            />
          ))}
        </div>
      )}
    </section>
  );
}

const HeroSlider = memo(HeroSliderComponent);
export default HeroSlider;
