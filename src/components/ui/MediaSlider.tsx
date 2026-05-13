"use client";

import { useRef, useCallback } from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Movie, TVShow } from '@/types/tmdb';
import MediaCard from './MediaCard';

interface MediaSliderProps {
  title: string;
  items: (Movie | TVShow)[];
  type?: 'movie' | 'tv';
}

export default function MediaSlider({ title, items, type }: MediaSliderProps) {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: 'start',
    slidesToScroll: 2,
    breakpoints: {
      '(min-width: 768px)': { slidesToScroll: 3 },
      '(min-width: 1024px)': { slidesToScroll: 4 },
      '(min-width: 1280px)': { slidesToScroll: 5 },
    }
  });

  const scrollPrev = useCallback(() => {
    if (emblaApi) emblaApi.scrollPrev();
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    if (emblaApi) emblaApi.scrollNext();
  }, [emblaApi]);

  if (!items || items.length === 0) return null;

  return (
    <div className="relative py-6 group/slider">
      <h2 className="text-xl md:text-2xl font-bold text-white mb-4 px-4 sm:px-6 lg:px-8">
        {title}
      </h2>
      
      <div className="relative">
        <div className="overflow-hidden px-4 sm:px-6 lg:px-8" ref={emblaRef}>
          <div className="flex gap-4 touch-pan-y">
            {items.map((item) => (
              <div 
                key={item.id} 
                className="flex-none w-[140px] sm:w-[160px] md:w-[180px] lg:w-[200px]"
              >
                <MediaCard media={item} type={type} />
              </div>
            ))}
          </div>
        </div>

        {/* Navigation Buttons */}
        <button
          onClick={scrollPrev}
          className="absolute left-0 top-0 bottom-0 w-12 bg-black/50 opacity-0 group-hover/slider:opacity-100 transition-opacity flex items-center justify-center hover:bg-black/70 z-20 focus:outline-none hidden md:flex"
          aria-label="Önceki"
        >
          <ChevronLeft className="w-8 h-8 text-white" />
        </button>

        <button
          onClick={scrollNext}
          className="absolute right-0 top-0 bottom-0 w-12 bg-black/50 opacity-0 group-hover/slider:opacity-100 transition-opacity flex items-center justify-center hover:bg-black/70 z-20 focus:outline-none hidden md:flex"
          aria-label="Sonraki"
        >
          <ChevronRight className="w-8 h-8 text-white" />
        </button>
      </div>
    </div>
  );
}