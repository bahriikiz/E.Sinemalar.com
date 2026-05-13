/**
 * Filmler sayfasındaki `tur` (film tür id) değerini TMDB discover/tv `with_genres` id’sine çevirir.
 * Arayüzde aynı etiketler kullanılır; TV tür kimlikleri farklıdır.
 */
export function movieGenreIdToTvGenreId(movieGenreId: string): string {
  if (!movieGenreId) return '';
  const map: Record<string, string> = {
    '28': '10759',
    '35': '35',
    '18': '18',
    '27': '9648',
    '878': '10765',
    '10749': '10751',
    '16': '16',
    '12': '10759',
    '80': '80',
    '10751': '10751',
    '53': '9648',
    '14': '10765',
  };
  return map[movieGenreId] ?? '';
}
