export interface Movie {
  id: number;
  title: string;
  original_title: string;
  overview: string;
  poster_path: string | null;
  backdrop_path: string | null;
  release_date: string;
  vote_average: number;
  vote_count: number;
  genre_ids: number[];
  adult: boolean;
  video: boolean;
  popularity: number;
}

export interface TVShow {
  id: number;
  name: string;
  original_name: string;
  overview: string;
  poster_path: string | null;
  backdrop_path: string | null;
  first_air_date: string;
  vote_average: number;
  vote_count: number;
  genre_ids: number[];
  popularity: number;
}

/** /trending/all — film veya dizi satırı */
export type TrendingAllRowItem =
  | (Movie & { media_type?: 'movie' })
  | (TVShow & { media_type?: 'tv' });

/** TMDB /trending/all tek satır (person dahil) */
export interface TrendingPersonStub {
  id: number;
  name: string;
  media_type: 'person';
  popularity: number;
  profile_path: string | null;
}

export type TrendingAllApiEntry = TrendingAllRowItem | TrendingPersonStub;

export interface Genre {
  id: number;
  name: string;
}

export interface Actor {
  id: number;
  name: string;
  original_name: string;
  profile_path: string | null;
  character?: string;
  known_for_department?: string;
}

export interface Video {
  id: string;
  iso_639_1: string;
  iso_3166_1: string;
  name: string;
  key: string;
  site: string;
  size: number;
  type: string;
  official: boolean;
  published_at: string;
}

export interface PaginatedResponse<T> {
  page: number;
  results: T[];
  total_pages: number;
  total_results: number;
}

export interface MovieDetails extends Movie {
  genres: Genre[];
  runtime: number;
  status: string;
  tagline: string;
  credits: {
    cast: Actor[];
    crew: Actor[];
  };
  videos: {
    results: Video[];
  };
  recommendations?: PaginatedResponse<Movie>;
}

export interface TVShowDetails extends TVShow {
  genres: Genre[];
  episode_run_time: number[];
  status: string;
  tagline: string;
  number_of_episodes: number;
  number_of_seasons: number;
  credits: {
    cast: Actor[];
    crew: Actor[];
  };
  videos: {
    results: Video[];
  };
  recommendations?: PaginatedResponse<TVShow>;
}

export interface PersonDetails extends Actor {
  biography: string;
  birthday: string | null;
  deathday: string | null;
  place_of_birth: string | null;
  movie_credits: {
    cast: Movie[];
  };
  tv_credits: {
    cast: TVShow[];
  };
}