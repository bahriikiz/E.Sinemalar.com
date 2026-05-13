"use client";

import { Link } from 'react-router-dom';
import { getTmdbImage } from '@/lib/tmdb-image.js';
import { Star } from 'lucide-react';

interface MediaCardProps {
  media: Movie | TVShow;
  type?: 'movie' | 'tv';
}

export default function MediaCard({ media, type }: MediaCardProps) {
  const isMovie = 'title' in media || type === 'movie';
  const title = 'title' in media ? media.title : media.name;
  const date = 'release_date' in media ? media.release_date : media.first_air_date;
  const mediaType = 'title' in media ? 'movie' : 'tv';
  
  const href = `/${mediaType === 'movie' ? 'film' : 'dizi'}/${media.id}`;

  return (
    <Link to={href} className="group relative block w-full aspect-[2/3] rounded-md overflow-hidden bg-gray-900 transition-transform duration-300 hover:scale-105 hover:z-10 focus:outline-none focus:ring-2 focus:ring-netflix-red">
      <img
        src={getTmdbImage(media.poster_path)}
        alt={title}
        className="absolute inset-0 h-full w-full object-cover transition-opacity duration-300 group-hover:opacity-60"
        loading="lazy"
        decoding="async"
      />
      
      {/* Overlay info that appears on hover */}
      <div className="absolute inset-0 flex flex-col justify-end p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-gradient-to-t from-black/90 via-black/40 to-transparent">
        <h3 className="text-white font-bold text-sm md:text-base line-clamp-2 mb-1">{title}</h3>
        
        <div className="flex items-center justify-between text-xs text-gray-300">
          <div className="flex items-center gap-1 text-yellow-500 font-medium">
            <Star className="w-3 h-3 fill-current" />
            <span>{media.vote_average ? media.vote_average.toFixed(1) : 'NR'}</span>
          </div>
          <span>
            {date ? new Date(date).getFullYear() : 'Bilinmiyor'}
          </span>
        </div>
      </div>
    </Link>
  );
}