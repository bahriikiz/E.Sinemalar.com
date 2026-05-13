import { useEffect, useMemo, useState } from 'react';
import { useParams } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { Star, Tv, Calendar, PlaySquare } from 'lucide-react';
import MediaSlider from '@/components/ui/MediaSlider';
import TvGuideSeo from '@/components/seo/TvGuideSeo';
import JsonLdScript from '@/components/seo/JsonLdScript';
import { getTVShowDetails } from '@/lib/tmdb-queries';
import { getTmdbImage as getImageUrl } from '@/lib/tmdb-image.js';
import { absoluteUrl, getSiteUrl } from '@/lib/site';
import type { TVShowDetails } from '@/types/tmdb';

export default function TvDetailPage() {
  const { id = '' } = useParams();
  const [show, setShow] = useState<TVShowDetails | null>(null);
  const [err, setErr] = useState<string | null>(null);

  useEffect(() => {
    if (!id) return;
    let alive = true;
    (async () => {
      try {
        const s = await getTVShowDetails(id);
        if (alive) setShow(s);
      } catch (e) {
        if (alive) setErr(e instanceof Error ? e.message : 'Yüklenemedi');
      }
    })();
    return () => {
      alive = false;
    };
  }, [id]);

  const meta = useMemo(() => {
    if (!show) return null;
    const raw = show.overview?.trim() ?? '';
    const desc =
      raw.length > 155 ? `${raw.slice(0, 155).trim()}…` : raw.length > 0 ? raw : `${show.name} için özet ve rehber.`;
    const title = `${show.name} — konusu, oyuncuları ve dizi rehberi | E-Sinema`;
    return { title, desc, ogImage: getImageUrl(show.backdrop_path, 'w1280') };
  }, [show]);

  if (err) {
    return <div className="px-4 py-24 text-center text-sm text-red-300">{err}</div>;
  }

  if (!show || !meta) {
    return <div className="py-24 text-center text-sm text-zinc-500">Yükleniyor…</div>;
  }

  const recommendations = show.recommendations?.results ?? [];
  const backdropUrl = getImageUrl(show.backdrop_path, 'w1280');
  const posterUrl = getImageUrl(show.poster_path, 'w500');
  const creator = show.credits?.crew?.find((c) => c.known_for_department === 'Creator');
  const cast = show.credits?.cast?.slice(0, 10) ?? [];
  const trailer = show.videos?.results?.find((v) => v.type === 'Trailer' && v.site === 'YouTube');
  const site = getSiteUrl();
  const pageUrl = absoluteUrl(`/dizi/${id}`);

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'TVSeries',
      name: show.name,
      url: pageUrl,
      image: posterUrl,
      description: show.overview,
      datePublished: show.first_air_date,
      creator: creator ? { '@type': 'Person', name: creator.name } : undefined,
      aggregateRating: {
        '@type': 'AggregateRating',
        ratingValue: show.vote_average,
        bestRating: 10,
        worstRating: 1,
        ratingCount: show.vote_count,
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Ana Sayfa', item: `${site}/` },
        { '@type': 'ListItem', position: 2, name: 'Diziler', item: `${site}/diziler` },
        { '@type': 'ListItem', position: 3, name: show.name, item: pageUrl },
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: [
        {
          '@type': 'Question',
          name: `${show.name} sezon bilgisi güncel midir?`,
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'TMDB kayıtları topluluk güncellemeleriyle değişebilir; sezon ve bölüm sayıları o anki kesite aittir.',
          },
        },
        {
          '@type': 'Question',
          name: 'Bu sayfa yayın veya oynatma sunuyor mu?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Hayır. E-Sinema yalnızca keşif ve bilgilendirme sunar.',
          },
        },
      ],
    },
  ];

  const yearStart = show.first_air_date ? new Date(show.first_air_date).getFullYear() : '—';

  return (
    <div className="min-h-screen bg-netflix-dark pb-20">
      <Helmet>
        <title>{meta.title}</title>
        <meta name="description" content={meta.desc} />
        <link rel="canonical" href={pageUrl} />
        <meta property="og:title" content={show.name} />
        <meta property="og:description" content={meta.desc} />
        <meta property="og:url" content={pageUrl} />
        <meta property="og:image" content={meta.ogImage} />
        <meta property="og:type" content="website" />
      </Helmet>
      <JsonLdScript data={jsonLd} />
      <div className="relative min-h-[500px] h-[60vh] w-full md:h-[80vh]">
        <div className="absolute inset-0">
          <img src={backdropUrl} alt="" className="h-full w-full object-cover" fetchPriority="high" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-netflix-dark via-netflix-dark/80 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-netflix-dark via-transparent to-transparent" />

        <div className="absolute inset-0 mx-auto flex max-w-7xl items-center px-4 pt-20 sm:px-6 lg:px-8">
          <div className="flex w-full flex-col items-center gap-8 md:flex-row md:items-end">
            <div className="hidden w-64 shrink-0 overflow-hidden rounded-lg border border-gray-800 shadow-2xl md:block lg:w-80">
              <img src={posterUrl} alt={show.name} className="h-auto w-full" width={500} height={750} />
            </div>

            <div className="flex-1 text-white">
              <h1 className="mb-4 max-w-4xl text-2xl font-bold leading-tight md:text-4xl lg:text-5xl">
                {show.name} Konusu, Oyuncuları ve Dizi Rehberi
              </h1>

              {show.tagline && <p className="mb-4 text-xl italic text-gray-300">{show.tagline}</p>}

              <div className="mb-6 flex flex-wrap items-center gap-4 text-sm font-medium text-gray-300 md:text-base">
                <span className="flex items-center gap-1 text-yellow-500">
                  <Star className="h-5 w-5 fill-current" />
                  {show.vote_average.toFixed(1)}
                </span>
                <span className="flex items-center gap-1">
                  <Tv className="h-5 w-5" />
                  {show.number_of_seasons} Sezon ({show.number_of_episodes} Bölüm)
                </span>
                <span className="flex items-center gap-1">
                  <Calendar className="h-5 w-5" />
                  {yearStart} - {show.status === 'Ended' ? 'Bitti' : 'Devam Ediyor'}
                </span>
              </div>

              <div className="mb-6 flex flex-wrap gap-2">
                {show.genres?.map((genre) => (
                  <span key={genre.id} className="rounded-full bg-gray-800 px-3 py-1 text-xs font-medium">
                    {genre.name}
                  </span>
                ))}
              </div>

              <p className="mb-8 max-w-3xl text-lg text-gray-200 line-clamp-4 md:line-clamp-none">{show.overview}</p>

              {trailer && (
                <div id="fragman" className="scroll-mt-28">
                  <a
                    href={`https://www.youtube.com/watch?v=${trailer.key}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-md bg-netflix-red px-6 py-3 font-bold text-white transition-colors hover:bg-red-700"
                  >
                    <PlaySquare className="h-5 w-5" />
                    Fragmana git (YouTube)
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto mt-12 max-w-7xl space-y-16 px-4 sm:px-6 lg:px-8">
        {cast.length > 0 && (
          <div>
            <h2 className="mb-6 text-2xl font-bold text-white">Oyuncular</h2>
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
              {cast.map((actor) => (
                <div key={actor.id} className="overflow-hidden rounded-lg border border-gray-800 bg-gray-900">
                  <div className="relative aspect-[2/3] w-full">
                    <img
                      src={getImageUrl(actor.profile_path, 'w500')}
                      alt={actor.name}
                      className="absolute inset-0 h-full w-full object-cover"
                      loading="lazy"
                    />
                  </div>
                  <div className="p-3">
                    <h3 className="line-clamp-1 text-sm font-medium text-white">{actor.name}</h3>
                    <p className="line-clamp-1 text-xs text-gray-400">{actor.character}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {recommendations.length > 0 && (
          <div id="benzer" className="scroll-mt-28">
            <MediaSlider title="Benzer Diziler" items={recommendations} type="tv" />
          </div>
        )}

        <TvGuideSeo show={show} />
      </div>
    </div>
  );
}
