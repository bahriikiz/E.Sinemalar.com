/**
 * Build öncesi TMDB verilerini çeker, public/data altına JSON yazar.
 * Token: .env.local veya .env içinde VITE_TMDB_ACCESS_TOKEN
 * Hata durumunda açıklayıcı log + boş/stub dosya; process 0 ile çıkar (vite build devam eder).
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const DATA_DIR = path.join(ROOT, 'public', 'data');
const MOVIE_DETAIL_DIR = path.join(DATA_DIR, 'movie-details');
const TV_DETAIL_DIR = path.join(DATA_DIR, 'tv-details');

const TMDB_BASE = 'https://api.themoviedb.org/3';
const LANG = 'tr-TR';
const REGION = 'TR';
const EMPTY_PAGE = { page: 1, results: [], total_pages: 0, total_results: 0 };
const MAX_DISCOVER_PAGES = 25;
const MAX_DETAIL_MOVIES = 400;
const MAX_DETAIL_TVS = 400;
const DETAIL_WORKERS = 5;
const DETAIL_SLEEP_MS = 75;

function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

function loadAccessToken() {
  for (const name of ['.env.local', '.env']) {
    const p = path.join(ROOT, name);
    if (!fs.existsSync(p)) continue;
    const text = fs.readFileSync(p, 'utf8');
    for (const line of text.split(/\r?\n/)) {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith('#')) continue;
      const m = trimmed.match(/^VITE_TMDB_ACCESS_TOKEN\s*=\s*(.+)$/);
      if (m) return m[1].trim().replace(/^["']|["']$/g, '');
    }
  }
  return '';
}

function ensureDir(dir) {
  fs.mkdirSync(dir, { recursive: true });
}

function writeJson(absPath, data) {
  ensureDir(path.dirname(absPath));
  fs.writeFileSync(absPath, JSON.stringify(data), 'utf8');
}

function writeStubs() {
  ensureDir(DATA_DIR);
  ensureDir(MOVIE_DETAIL_DIR);
  ensureDir(TV_DETAIL_DIR);
  const stubs = [
    ['trending-all-week.json', EMPTY_PAGE],
    ['trending-movie-week.json', EMPTY_PAGE],
    ['trending-tv-week.json', EMPTY_PAGE],
    ['movie-popular.json', EMPTY_PAGE],
    ['tv-popular.json', EMPTY_PAGE],
    ['movie-genres.json', { genres: [] }],
    ['tv-genres.json', { genres: [] }],
    ['discover-movies.json', { ...EMPTY_PAGE, total_pages: 1, total_results: 0 }],
    ['discover-tv.json', { ...EMPTY_PAGE, total_pages: 1, total_results: 0 }],
  ];
  for (const [name, body] of stubs) {
    writeJson(path.join(DATA_DIR, name), body);
  }
  console.warn('[fetch-tmdb-data] Stub JSON dosyaları yazıldı (token yok veya hata).');
}

async function tmdbFetch(token, endpoint, params = {}) {
  const url = new URL(`${TMDB_BASE}${endpoint.startsWith('/') ? endpoint : `/${endpoint}`}`);
  url.searchParams.set('language', LANG);
  url.searchParams.set('region', REGION);
  for (const [k, v] of Object.entries(params)) {
    if (v !== undefined && v !== null && v !== '') url.searchParams.set(k, String(v));
  }
  const res = await fetch(url.toString(), {
    method: 'GET',
    headers: {
      Authorization: `Bearer ${token}`,
      accept: 'application/json',
    },
  });
  if (!res.ok) {
    const t = await res.text();
    throw new Error(`${res.status} ${t.slice(0, 200)}`);
  }
  return res.json();
}

async function safeWriteJson(relPath, fn, token) {
  const out = path.join(DATA_DIR, relPath);
  try {
    const data = await fn(token);
    writeJson(out, data);
    console.log(`[fetch-tmdb-data] OK ${relPath}`);
    return data;
  } catch (e) {
    console.error(`[fetch-tmdb-data] HATA ${relPath}:`, e instanceof Error ? e.message : e);
    const fallback =
      relPath.includes('genre') ? { genres: [] } : { ...EMPTY_PAGE, total_pages: 1, total_results: 0 };
    writeJson(out, fallback);
    return fallback;
  }
}

async function fetchDiscoverMerged(token, endpoint, label) {
  const all = [];
  let totalPages = 1;
  for (let page = 1; page <= MAX_DISCOVER_PAGES; page++) {
    try {
      const data = await tmdbFetch(token, endpoint, {
        page: String(page),
        sort_by: 'popularity.desc',
        include_adult: 'false',
      });
      const batch = data.results || [];
      all.push(...batch);
      totalPages = Number(data.total_pages) || 1;
      if (page >= totalPages || batch.length === 0) break;
      await sleep(80);
    } catch (e) {
      console.error(`[fetch-tmdb-data] discover ${label} sayfa ${page}:`, e instanceof Error ? e.message : e);
      break;
    }
  }
  const dedup = [];
  const seen = new Set();
  for (const row of all) {
    const id = row?.id;
    if (id == null || seen.has(id)) continue;
    seen.add(id);
    dedup.push(row);
  }
  return {
    page: 1,
    results: dedup,
    total_pages: 1,
    total_results: dedup.length,
  };
}

function collectIdsFromResults(results, movieSet, tvSet) {
  if (!Array.isArray(results)) return;
  for (const r of results) {
    if (!r || typeof r.id !== 'number') continue;
    const mt = r.media_type;
    if (mt === 'person') continue;
    if (mt === 'movie') {
      movieSet.add(r.id);
      continue;
    }
    if (mt === 'tv') {
      tvSet.add(r.id);
      continue;
    }
    if (r.title != null && String(r.title).length > 0) movieSet.add(r.id);
    else if (r.name != null && String(r.name).length > 0) tvSet.add(r.id);
  }
}

async function main() {
  ensureDir(DATA_DIR);
  ensureDir(MOVIE_DETAIL_DIR);
  ensureDir(TV_DETAIL_DIR);

  const token = loadAccessToken();
  if (!token) {
    console.warn(
      '[fetch-tmdb-data] VITE_TMDB_ACCESS_TOKEN bulunamadı (.env.local / .env). Stub dosyalar yazılıyor; canlıda önce token ile fetch çalıştırın.'
    );
    writeStubs();
    process.exit(0);
  }

  await safeWriteJson('trending-all-week.json', (t) => tmdbFetch(t, '/trending/all/week', { page: '1' }), token);
  await safeWriteJson('trending-movie-week.json', (t) => tmdbFetch(t, '/trending/movie/week', { page: '1' }), token);
  await safeWriteJson('trending-tv-week.json', (t) => tmdbFetch(t, '/trending/tv/week', { page: '1' }), token);
  await safeWriteJson('movie-popular.json', (t) => tmdbFetch(t, '/movie/popular', { page: '1' }), token);
  await safeWriteJson('tv-popular.json', (t) => tmdbFetch(t, '/tv/popular', { page: '1' }), token);
  await safeWriteJson('movie-genres.json', (t) => tmdbFetch(t, '/genre/movie/list', {}), token);
  await safeWriteJson('tv-genres.json', (t) => tmdbFetch(t, '/genre/tv/list', {}), token);

  const dm = await safeWriteJson('discover-movies.json', (t) => fetchDiscoverMerged(t, '/discover/movie', 'movie'), token);
  await sleep(120);
  const dt = await safeWriteJson('discover-tv.json', (t) => fetchDiscoverMerged(t, '/discover/tv', 'tv'), token);

  const movieIds = new Set();
  const tvIds = new Set();

  collectIdsFromResults(dm?.results || [], movieIds, tvIds);
  collectIdsFromResults(dt?.results || [], movieIds, tvIds);

  const readList = (name) => {
    try {
      const p = path.join(DATA_DIR, name);
      if (!fs.existsSync(p)) return [];
      const j = JSON.parse(fs.readFileSync(p, 'utf8'));
      return j.results || [];
    } catch {
      return [];
    }
  };

  for (const name of [
    'trending-all-week.json',
    'trending-movie-week.json',
    'trending-tv-week.json',
    'movie-popular.json',
    'tv-popular.json',
  ]) {
    const rows = readList(name);
    collectIdsFromResults(rows, movieIds, tvIds);
  }

  const movieList = [...movieIds].slice(0, MAX_DETAIL_MOVIES);
  const tvList = [...tvIds].slice(0, MAX_DETAIL_TVS);

  console.log(
    `[fetch-tmdb-data] Detay çekiliyor: ${movieList.length} film, ${tvList.length} dizi (${DETAIL_WORKERS} paralel işçi)`
  );

  async function fetchDetailsForType(ids, type) {
    const dir = type === 'movie' ? MOVIE_DETAIL_DIR : TV_DETAIL_DIR;
    const ep = type === 'movie' ? 'movie' : 'tv';
    const chunks = Array.from({ length: DETAIL_WORKERS }, () => []);
    ids.forEach((id, i) => chunks[i % DETAIL_WORKERS].push(id));
    const runChunk = async (chunk) => {
      let ok = 0;
      let fail = 0;
      for (const id of chunk) {
        try {
          const data = await tmdbFetch(token, `/${ep}/${id}`, {
            append_to_response: 'credits,videos,images,recommendations,similar,watch/providers',
            include_image_language: 'tr,en,null',
          });
          writeJson(path.join(dir, `${id}.json`), data);
          ok++;
        } catch (e) {
          fail++;
          console.warn(`[fetch-tmdb-data] ${ep} detay ${id}:`, e instanceof Error ? e.message : e);
        }
        await sleep(DETAIL_SLEEP_MS);
      }
      return { ok, fail };
    };
    const parts = await Promise.all(chunks.map(runChunk));
    return parts.reduce((a, p) => ({ ok: a.ok + p.ok, fail: a.fail + p.fail }), { ok: 0, fail: 0 });
  }

  const { ok: movieOk, fail: movieFail } = await fetchDetailsForType(movieList, 'movie');
  const { ok: tvOk, fail: tvFail } = await fetchDetailsForType(tvList, 'tv');

  console.log(
    `[fetch-tmdb-data] Bitti. discover-movies: ${dm?.results?.length ?? 0} kayıt, discover-tv: ${dt?.results?.length ?? 0} kayıt. Detay: film ${movieOk} ok / ${movieFail} hata, dizi ${tvOk} ok / ${tvFail} hata.`
  );
  process.exit(0);
}

main().catch((e) => {
  console.error('[fetch-tmdb-data] Beklenmeyen hata:', e);
  writeStubs();
  process.exit(0);
});
