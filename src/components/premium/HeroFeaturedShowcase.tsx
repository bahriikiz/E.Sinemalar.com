'use client';

import { Link } from 'react-router-dom';
import { memo, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { HeroSlideData } from '@/types/home';
import { heroAmbientImageUrl } from '@/lib/media-url';
import FeaturedCarousel from './FeaturedCarousel';

const ROTATE_MS = 7800;
const BG_FADE_MS = 1600;

function mod(n: number, m: number): number {
  return ((n % m) + m) % m;
}

function HeroFeaturedShowcaseInner({ slides }: { slides: HeroSlideData[] }) {
  const list = useMemo(
    () => slides.filter((s) => s.title && (s.backdrop_path || s.poster_path)),
    [slides]
  );

  const [index, setIndex] = useState(0);
  const [wide, setWide] = useState(false);
  const rotateTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1100px)');
    const apply = () => setWide(mq.matches);
    apply();
    mq.addEventListener('change', apply);
    return () => mq.removeEventListener('change', apply);
  }, []);

  const n = list.length;

  const goNext = useCallback(() => {
    if (n <= 1) return;
    setIndex((i) => mod(i + 1, n));
  }, [n]);

  const clearRotate = useCallback(() => {
    if (rotateTimerRef.current) {
      window.clearInterval(rotateTimerRef.current);
      rotateTimerRef.current = null;
    }
  }, []);

  const startRotate = useCallback(() => {
    clearRotate();
    if (n <= 1) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mq.matches) return;
    if (typeof document !== 'undefined' && document.visibilityState === 'hidden') return;
    rotateTimerRef.current = window.setInterval(goNext, ROTATE_MS);
  }, [n, goNext, clearRotate]);

  useEffect(() => {
    startRotate();
    const onVis = () => {
      if (document.visibilityState === 'hidden') clearRotate();
      else startRotate();
    };
    document.addEventListener('visibilitychange', onVis);
    return () => {
      document.removeEventListener('visibilitychange', onVis);
      clearRotate();
    };
  }, [startRotate, clearRotate]);

  useEffect(() => {
    if (index >= n) setIndex(0);
  }, [index, n]);

  const hasCarousel = n > 0;

  return (
    <div className="relative min-w-0 overflow-x-clip">
      <section
        className="relative min-h-0 overflow-hidden pb-5 pt-[4.5rem] max-md:pb-4 max-md:pt-20 sm:pt-22 md:min-h-[min(88vh,1020px)] md:pb-14 md:pt-28 lg:min-h-[min(90vh,1040px)] lg:pb-20 lg:pt-32"
        aria-label="Haftanın sinema vitrini"
      >
        <div className="absolute inset-0 overflow-hidden">
          {hasCarousel ? (
            list.map((slide, i) => {
              const src = heroAmbientImageUrl(slide);
              const on = i === index;
              return (
                <div
                  key={slide.id}
                  className="absolute inset-0 transition-opacity ease-in-out"
                  style={{
                    opacity: on ? 1 : 0,
                    transitionDuration: `${BG_FADE_MS}ms`,
                    zIndex: on ? 1 : 0,
                  }}
                  aria-hidden={!on}
                >
                  {src ? (
                    <>
                      <img
                        src={src}
                        alt=""
                        className="absolute inset-0 h-full w-full scale-105 object-cover brightness-[0.52] saturate-[1.02] max-md:blur-md md:scale-[1.14] md:blur-[42px] md:brightness-[0.45] md:saturate-[1.05]"
                        loading={i === 0 ? 'eager' : 'lazy'}
                        decoding="async"
                      />
                      <div className="absolute inset-0 bg-black/80 max-md:bg-black/82 md:bg-black/78" />
                      <div className="absolute inset-0 bg-gradient-to-r from-black via-black/90 to-black/45 max-md:via-black/92 md:via-black/88" />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#070707]/88 to-black/72 max-md:via-[#070707]/92 md:via-[#070707]/85" />
                      <div className="absolute inset-0 bg-gradient-to-b from-black/78 via-transparent to-transparent max-md:from-black/82" />
                      <div className="absolute inset-0 hidden bg-[radial-gradient(ellipse_90%_70%_at_70%_45%,rgba(229,9,20,0.09),transparent_55%)] md:block" />
                    </>
                  ) : (
                    <div className="absolute inset-0 bg-[radial-gradient(ellipse_120%_80%_at_50%_20%,rgba(229,9,20,0.12),transparent_50%),radial-gradient(ellipse_80%_60%_at_80%_60%,rgba(180,83,9,0.08),transparent_45%),linear-gradient(180deg,#030303_0%,#0a0a0a_45%,#050505_100%)]" />
                  )}
                </div>
              );
            })
          ) : (
            <div
              className="absolute inset-0 bg-[radial-gradient(ellipse_120%_80%_at_50%_15%,rgba(229,9,20,0.14),transparent_52%),radial-gradient(ellipse_90%_70%_at_10%_80%,rgba(245,158,11,0.06),transparent_50%),linear-gradient(180deg,#020202_0%,#0c0c0c_50%,#050505_100%)]"
              aria-hidden
            />
          )}
        </div>

        <div className="hero-content relative z-10 mx-auto flex w-full min-w-0 max-w-[min(100%,1480px)] flex-col gap-5 px-4 max-md:gap-4 sm:gap-8 sm:px-5 md:min-h-[min(88vh,1020px)] md:gap-14 md:px-6 lg:flex-row lg:items-center lg:justify-between lg:gap-10 lg:px-8 xl:gap-14">
          {hasCarousel && (
            <div
              id="featured-carousel"
              className="hero-carousel order-1 w-full min-w-0 flex-shrink-0 scroll-mt-28 max-md:-mt-1 lg:order-2 lg:mt-0 lg:w-[min(52vw,560px)] lg:max-w-[580px] xl:w-[min(48vw,600px)]"
            >
              <div className="mb-3 text-center max-md:mb-2 lg:text-left">
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-zinc-500 sm:text-[11px]">
                  Öne çıkanlar
                </p>
                <p className="mt-0.5 line-clamp-2 text-[11px] leading-snug text-zinc-400 max-md:hidden sm:text-xs md:text-sm">
                  Merkezdeki kart şu an odaktaki öneridir — yan kartlara dokunun veya kaydırarak gezinin.
                </p>
              </div>
              <FeaturedCarousel slides={list} index={index} onSelect={setIndex} wide={wide} />
            </div>
          )}

          <div
            className={
              hasCarousel
                ? 'max-md:contents lg:order-1 lg:flex lg:min-w-0 lg:max-w-[min(100%,560px)] lg:flex-1 lg:flex-col lg:justify-center lg:gap-6 lg:pr-4 xl:max-w-[620px]'
                : 'flex min-w-0 flex-1 flex-col justify-center lg:max-w-[min(100%,560px)]'
            }
          >
            <div
              className={
                hasCarousel
                  ? 'hero-text order-2 min-w-0 lg:order-none'
                  : 'hero-text min-w-0'
              }
            >
              <p className="hero-marketing-eyebrow mb-2 text-[11px] font-semibold leading-snug tracking-wide text-red-400/95 max-md:mb-1.5 sm:mb-3 sm:text-xs">
                Haftanın Sinema Vitrini
              </p>

              <h1 className="hero-marketing-title mb-3 max-md:line-clamp-2 break-words text-[clamp(1.35rem,5vw+0.25rem,2rem)] font-black leading-[1.08] tracking-tight text-white max-md:mb-2 sm:mb-4 sm:text-4xl md:mb-6 md:line-clamp-none md:text-[3.25rem] md:leading-[1.05] lg:text-[3.5rem] xl:text-[3.75rem]">
                <span className="bg-gradient-to-r from-white via-zinc-100 to-zinc-400 bg-clip-text text-transparent">
                  Film ve Dizi Dünyasını Keşfet
                </span>
              </h1>

              <p className="hero-marketing-sub mb-5 max-w-xl text-[13px] leading-snug text-zinc-300 max-md:mb-4 max-md:line-clamp-3 sm:text-[15px] sm:leading-relaxed md:mb-10 md:line-clamp-none md:text-lg md:leading-relaxed">
                Haftanın öne çıkan filmleri, popüler dizileri ve sinema gündemindeki içerikleri E-Sinema’da keşfet.
                Ruh haline göre seçim yap, detayları incele ve sinema dünyasında kaybol.
              </p>

              {!hasCarousel && (
                <p className="mb-6 text-sm text-zinc-500">
                  Şu an vitrin için içerik yüklenemedi. Biraz sonra yeniden deneyin.
                </p>
              )}
            </div>

            <div
              className={
                hasCarousel
                  ? 'hero-actions order-3 min-w-0 lg:order-none'
                  : 'hero-actions min-w-0'
              }
            >
              <div className="hero-marketing-cta flex w-full min-w-0 flex-col gap-2 max-md:gap-2 sm:flex-row sm:flex-wrap sm:gap-4">
                <Link
                  to="#featured-carousel"
                  className="hero-cta-primary inline-flex min-h-[40px] w-full min-w-0 items-center justify-center rounded-xl bg-netflix-red px-4 py-2.5 text-center text-xs font-bold text-white shadow-[0_12px_32px_-12px_rgba(229,9,20,0.45)] max-md:min-h-[40px] sm:min-h-[44px] sm:w-auto sm:px-7 sm:py-3 sm:text-sm sm:shadow-[0_18px_44px_-14px_rgba(229,9,20,0.5)] md:text-base"
                >
                  Öne Çıkanları İncele
                </Link>
                <Link
                  to="/ne-izlesem"
                  className="hero-cta-secondary inline-flex min-h-[40px] w-full min-w-0 items-center justify-center rounded-xl border border-white/18 bg-white/[0.06] px-4 py-2.5 text-center text-xs font-semibold text-white backdrop-blur-md max-md:min-h-[40px] sm:min-h-[44px] sm:w-auto sm:px-7 sm:py-3 sm:text-sm md:text-base"
                >
                  Bugün Ne İzlesem?
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

const HeroFeaturedShowcase = memo(HeroFeaturedShowcaseInner);
export default HeroFeaturedShowcase;
