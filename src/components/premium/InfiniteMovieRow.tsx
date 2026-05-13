'use client';

import { memo, useMemo, type CSSProperties } from 'react';
import type { Movie, TVShow } from '@/types/tmdb';
import MoviePosterCard, { type RowKind } from './MoviePosterCard';

type Props = {
  title: string;
  items: (Movie | TVShow)[];
  kind: RowKind;
  sectionId?: string;
};

function durationForCount(n: number): string {
  if (n <= 0) return '42s';
  const sec = Math.min(120, Math.max(26, n * 3.8));
  return `${sec}s`;
}

function InfiniteMovieRowInner({ title, items, kind, sectionId }: Props) {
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
      className="w-full scroll-mt-28 py-5 sm:py-6"
      aria-label={title}
    >
      <h2 className="mb-3 bg-gradient-to-r from-white to-zinc-400 bg-clip-text px-4 text-lg font-extrabold tracking-tight text-transparent sm:mb-4 sm:px-6 sm:text-xl md:text-2xl lg:px-8">
        {title}
      </h2>
      <div className="hide-scrollbar w-full overflow-x-hidden overflow-y-visible">
        <div
          className="home-marquee-track gap-4 px-4 sm:gap-5 sm:px-6 lg:px-8"
          style={
            {
              '--marquee-duration': duration,
            } as CSSProperties
          }
        >
          {doubled.map((item, idx) => (
            <MoviePosterCard
              key={`${item.id}-${idx}`}
              item={item}
              kind={kind}
              priority={idx < 4}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

const InfiniteMovieRow = memo(InfiniteMovieRowInner);
export default InfiniteMovieRow;
