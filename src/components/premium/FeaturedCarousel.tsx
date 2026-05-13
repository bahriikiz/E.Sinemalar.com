'use client';

import { memo, useCallback, useRef } from 'react';
import type { HeroSlideData } from '@/types/home';
import FeaturedMovieCard from './FeaturedMovieCard';

const SLOT_OFFSETS_NARROW = [-1, 0, 1] as const;
const SLOT_OFFSETS_WIDE = [-2, -1, 0, 1, 2] as const;

function mod(n: number, m: number): number {
  return ((n % m) + m) % m;
}

type Props = {
  slides: HeroSlideData[];
  index: number;
  onSelect: (i: number) => void;
  wide: boolean;
};

function FeaturedCarouselInner({ slides, index, onSelect, wide }: Props) {
  const n = slides.length;
  const slotOffsets = wide ? SLOT_OFFSETS_WIDE : SLOT_OFFSETS_NARROW;
  const touchRef = useRef({ x: 0, active: false });

  const onTouchStart = useCallback(
    (e: React.TouchEvent) => {
      if (n <= 1) return;
      touchRef.current = { x: e.touches[0].clientX, active: true };
    },
    [n]
  );

  const onTouchEnd = useCallback(
    (e: React.TouchEvent) => {
      if (!touchRef.current.active || n <= 1) return;
      const dx = e.changedTouches[0].clientX - touchRef.current.x;
      touchRef.current.active = false;
      if (dx < -42) onSelect(mod(index + 1, n));
      else if (dx > 42) onSelect(mod(index - 1, n));
    },
    [n, index, onSelect]
  );

  const onTouchCancel = useCallback(() => {
    touchRef.current.active = false;
  }, []);

  if (n === 0) return null;

  return (
    <div
      className="mx-auto w-full min-w-0 max-w-[min(100%,1200px)] overflow-x-clip px-0 sm:px-2 md:px-3"
      style={{ perspective: '1200px' }}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
      onTouchCancel={onTouchCancel}
    >
      <div
        className="flex min-w-0 touch-pan-y items-end justify-center gap-1.5 sm:gap-3 md:gap-6 lg:gap-8"
        style={{ transformStyle: 'preserve-3d' }}
      >
        {slotOffsets.map((offset) => {
          const si = mod(index + offset, n);
          const slide = slides[si];
          const dist = Math.abs(offset);
          const hideOuter = slotOffsets.length === 5 && dist === 2;

          const rotateY = offset * -5;
          const translateZ = (2 - dist) * 8;
          const isCenter = offset === 0;

          return (
            <div
              key={`${slide.id}-${offset}-${wide}`}
              className={hideOuter ? 'hidden min-[1100px]:flex' : 'flex'}
              style={{
                transform: `rotateY(${rotateY}deg) translateZ(${translateZ}px)`,
                transformStyle: 'preserve-3d',
                transition:
                  'transform 0.95s cubic-bezier(0.22, 1, 0.36, 1), filter 0.95s ease, opacity 0.95s ease',
                filter: isCenter ? 'brightness(1)' : 'brightness(0.52)',
              }}
            >
              <FeaturedMovieCard
                slide={slide}
                isActive={isCenter}
                ringDistance={dist}
                hoverMode="detail-only"
              />
            </div>
          );
        })}
      </div>
    </div>
  );
}

const FeaturedCarousel = memo(FeaturedCarouselInner);
export default FeaturedCarousel;
