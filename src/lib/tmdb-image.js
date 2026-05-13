export function getTmdbImage(path, size = "w500") {
  if (!path) {
    return "/images/placeholder-poster.svg";
  }

  return `https://image.tmdb.org/t/p/${size}${path}`;
}

export function getTmdbBackdrop(path, size = "w1280") {
  if (!path) {
    return "/images/placeholder-backdrop.svg";
  }

  return `https://image.tmdb.org/t/p/${size}${path}`;
}
