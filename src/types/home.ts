export type HeroSlideData = {
  id: number;
  kind: 'movie' | 'tv';
  title: string;
  overview: string;
  vote_average: number;
  backdrop_path: string | null;
  poster_path: string | null;
  year: string;
  /** Ne İzlesem vb. için TMDB tür kimlikleri */
  genre_ids?: number[];
};
