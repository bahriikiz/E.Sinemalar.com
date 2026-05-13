/** Film ve dizi filtre arayüzünde aynı Türkçe etiketler; dizi API’si için id `movieGenreIdToTvGenreId` ile dönüştürülür. */
export const MOVIE_GENRE_FILTERS = [
  { id: '', label: 'Tüm kategoriler' },
  { id: '28', label: 'Aksiyon' },
  { id: '35', label: 'Komedi' },
  { id: '18', label: 'Dram' },
  { id: '27', label: 'Korku' },
  { id: '878', label: 'Bilim Kurgu' },
  { id: '10749', label: 'Romantik' },
  { id: '16', label: 'Animasyon' },
  { id: '12', label: 'Macera' },
  { id: '80', label: 'Suç' },
  { id: '10751', label: 'Aile' },
  { id: '53', label: 'Gerilim' },
  { id: '14', label: 'Fantastik' },
] as const;

export const RATING_FILTERS = [
  { value: '', label: 'Tüm puanlar' },
  { value: '7', label: '7+ puan' },
  { value: '8', label: '8+ puan' },
  { value: '9', label: '9+ puan' },
] as const;

export const MOVIE_SORT_OPTIONS = [
  { value: 'popularity.desc', label: 'Popülerliğe göre' },
  { value: 'vote_average.desc', label: 'En yüksek puan' },
  { value: 'primary_release_date.desc', label: 'Yeni çıkanlar' },
  { value: 'primary_release_date.asc', label: 'Eski filmler' },
] as const;

export const TV_SORT_OPTIONS = [
  { value: 'popularity.desc', label: 'Popülerliğe göre' },
  { value: 'vote_average.desc', label: 'En yüksek puan' },
  { value: 'first_air_date.desc', label: 'Yeni sezonlar' },
  { value: 'first_air_date.asc', label: 'Eski diziler' },
] as const;

export const BROWSE_QS = {
  genre: 'tur',
  rating: 'puan',
  year: 'yil',
  sort: 'sirala',
  search: 'arama',
} as const;
