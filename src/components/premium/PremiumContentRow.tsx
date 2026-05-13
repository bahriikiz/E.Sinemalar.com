'use client';

import { memo, useMemo, type CSSProperties } from 'react';
import type { Movie, TVShow } from '@/types/tmdb';
import type { RowKind } from './PremiumMovieCard';
import PremiumMovieCard from './PremiumMovieCard';
import SectionHeader from './SectionHeader';

type Props = {
  title: string;
  subtitle?: string;
  items: (Movie | TVShow)[];
  kind: RowKind;
  sectionId?: string;
};

function durationForCount(n: number): string {
  if (n <= 0) return '88s';
  const sec = Math.min(185, Math.max(62, n * 13));
  return `${sec}s`;
}

function PremiumContentRowInner({ title, subtitle, items, kind, sectionId }: Props) {
  const list = useMemo(() => items.filter(Boolean), [items]);

  const doubled = useMemo(() => {
    if (list.length === 0) return [];
    return [...list, ...list];
  }, [list]);

  const duration = useMemo(() => durationForCount(list.length), [list.length]);

  if (list.length === 0) return null;

  return (
    <section
      id={sectionId}
      className="group/premium-row scroll-mt-28 overflow-x-clip px-3 py-8 sm:px-5 sm:py-10 md:px-6 md:py-12 lg:px-8"
      aria-label={title}
    >
      <div className="mx-auto max-w-[min(100%,1280px)] min-w-0">
        <SectionHeader title={title} subtitle={subtitle} />
      </div>

      {/* Mobil & tablet: dokunmatik yatay kaydırma — taşma yok, marquee yok */}
      <div className="hide-scrollbar -mx-3 mt-2 w-[calc(100%+1.5rem)] min-w-0 overflow-x-auto overflow-y-visible overscroll-x-contain scroll-smooth px-3 pb-2 pt-1 sm:-mx-5 sm:w-[calc(100%+2.5rem)] sm:px-5 lg:hidden">
        <div
          className="flex w-max snap-x snap-mandatory gap-4 py-1 min-[390px]:gap-5 min-[430px]:gap-6"
          style={{ WebkitOverflowScrolling: 'touch' } as CSSProperties}
        >
          {list.map((item, i) => (
            <article key={item.id} className="snap-start shrink-0">
              <PremiumMovieCard item={item} kind={kind} priority={i < 4} compact />
            </article>
          ))}
        </div>
      </div>

      {/* lg+: yavaş sonsuz marquee */}
      <div className="mx-auto mt-2 hidden min-w-0 max-w-[min(100%,1440px)] overflow-x-hidden overflow-y-visible lg:block">
        <div
          className="premium-marquee-track gap-7 px-4 sm:gap-8 sm:px-6 lg:gap-9 lg:px-8"
          style={
            {
              '--marquee-duration': duration,
            } as CSSProperties
          }
        >
          {doubled.map((item, idx) => (
            <PremiumMovieCard
              key={`${item.id}-${idx}`}
              item={item}
              kind={kind}
              priority={idx < 3}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

const PremiumContentRow = memo(PremiumContentRowInner);
export default PremiumContentRow;
