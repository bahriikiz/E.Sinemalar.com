'use client';

import { memo, useMemo, type CSSProperties } from 'react';
import type { Movie, TVShow } from '@/types/tmdb';
import type { MovieCardKind } from './MovieCard';
import MovieCard from './MovieCard';

type Props = {
  title: string;
  items: (Movie | TVShow)[];
  kind: MovieCardKind;
};

function durationForCount(n: number): string {
  if (n <= 0) return '40s';
  const sec = Math.min(110, Math.max(28, n * 4.2));
  return `${sec}s`;
}

function InfiniteContentRowInner({ title, items, kind }: Props) {
  const list = useMemo(() => items.filter(Boolean), [items]);

  const doubled = useMemo(() => {
    if (list.length === 0) return [];
    return [...list, ...list];
  }, [list]);

  const duration = useMemo(() => durationForCount(list.length), [list.length]);

  if (list.length === 0) return null;

  return (
    <section className="w-full py-5 sm:py-6" aria-label={title}>
      <h2 className="mb-3 px-4 text-lg font-bold tracking-tight text-white sm:mb-4 sm:px-6 sm:text-xl md:text-2xl lg:px-8">
        {title}
      </h2>
      <div className="hide-scrollbar w-full overflow-x-hidden overflow-y-visible">
        <div
          className="home-marquee-track px-4 sm:px-6 lg:px-8"
          style={
            {
              '--marquee-duration': duration,
            } as CSSProperties
          }
        >
          {doubled.map((item, idx) => (
            <MovieCard key={`${item.id}-${idx}`} item={item} kind={kind} />
          ))}
        </div>
      </div>
    </section>
  );
}

const InfiniteContentRow = memo(InfiniteContentRowInner);
export default InfiniteContentRow;
