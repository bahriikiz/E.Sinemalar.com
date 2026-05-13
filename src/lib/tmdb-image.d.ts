declare module '@/lib/tmdb-image.js' {
  export function getTmdbImage(path: string | null, size?: string): string;
  export function getTmdbBackdrop(path: string | null, size?: string): string;
}
