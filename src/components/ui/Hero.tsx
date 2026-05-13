"use client";

import { Link } from 'react-router-dom';
import { Play, Info } from 'lucide-react';
import { Movie, TVShow } from '@/types/tmdb';
import { getTmdbImage as getImageUrl } from '@/lib/tmdb-image.js';

interface HeroProps {
  media: Movie | TVShow;
  type?: 'movie' | 'tv';
}

export default function Hero({ media, type }: HeroProps) {
  if (!media) return null;

  const isMovie = 'title' in media || type === 'movie';
  const title = 'title' in media ? media.title : media.name;
  const overview = media.overview;
  const mediaType = 'title' in media ? 'movie' : 'tv';
  const href = `/${mediaType === 'movie' ? 'film' : 'dizi'}/${media.id}`;
  
  const backdropUrl = getImageUrl(media.backdrop_path, 'w1280');

  return (
    <div className="relative w-full h-[70vh] md:h-[85vh] min-h-[500px] mb-8 bg-netflix-dark">
      {/* Background Image with Fallback */}
      <div className="absolute inset-0 w-full h-full">
        {media.backdrop_path ? (
          <img
            src={backdropUrl}
            alt={title}
            className="h-full w-full object-cover"
            fetchPriority="high"
            decoding="async"
          />
        ) : (
          <div className="w-full h-full bg-gray-800" />
        )}
      </div>

      {/* Gradients for Netflix-like fade effect */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-t from-netflix-dark via-netflix-dark/20 to-transparent" />

      {/* Content */}
      <div className="absolute inset-0 flex flex-col justify-end px-4 sm:px-6 lg:px-8 pb-24 md:pb-32 max-w-7xl mx-auto w-full">
        <div className="max-w-2xl">
          {/* Title Logo / Text */}
          <h1 className="text-3xl sm:text-5xl md:text-6xl font-extrabold text-white mb-4 drop-shadow-lg">
            {title}
          </h1>

          {/* Overview */}
          <p className="text-gray-200 text-sm sm:text-base md:text-lg mb-8 line-clamp-3 md:line-clamp-4 drop-shadow-md max-w-xl">
            {overview || "Açıklama bulunmuyor."}
          </p>

          {/* Actions */}
          <div className="flex flex-wrap gap-3 sm:gap-4">
            <Link
              to={href}
              className="flex items-center gap-2 px-6 py-2.5 bg-white text-black rounded-md font-semibold hover:bg-white/80 transition-colors focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-black"
            >
              <Play className="w-5 h-5 fill-current" />
              Detayları İncele
            </Link>
            
            <Link
              to={href}
              className="flex items-center gap-2 px-6 py-2.5 bg-gray-500/50 text-white rounded-md font-semibold hover:bg-gray-500/70 transition-colors backdrop-blur-sm focus:outline-none focus:ring-2 focus:ring-gray-400 focus:ring-offset-2 focus:ring-offset-black"
            >
              <Info className="w-5 h-5" />
              Daha Fazla Bilgi
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}