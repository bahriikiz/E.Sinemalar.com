import { useEffect, useState } from 'react';
import SiteHelmet from '@/components/seo/SiteHelmet';
import HeroFeaturedShowcase from '@/components/premium/HeroFeaturedShowcase';
import PremiumContentRow from '@/components/premium/PremiumContentRow';
import HomeSeoArticle from '@/components/seo/HomeSeoArticle';
import HomeJsonLd from '@/components/seo/HomeJsonLd';
import { getTrendingAll, getTrendingMovies, getTrendingTVShows } from '@/lib/tmdb-queries';
import { heroSlidesFromTrendingAll } from '@/lib/home-mappers';
import type { HeroSlideData } from '@/types/home';
import type { Movie, TVShow } from '@/types/tmdb';

export default function HomePage() {
  const [heroSlides, setHeroSlides] = useState<HeroSlideData[]>([]);
  const [trendingMovies, setTrendingMovies] = useState<Movie[]>([]);
  const [trendingTVShows, setTrendingTVShows] = useState<TVShow[]>([]);
  const [err, setErr] = useState<string | null>(null);

  useEffect(() => {
    let alive = true;
    (async () => {
      try {
        const [trendingAllRes, trendingMoviesRes, trendingTVShowsRes] = await Promise.all([
          getTrendingAll('week'),
          getTrendingMovies('week'),
          getTrendingTVShows('week'),
        ]);
        if (!alive) return;
        const trendingAllResults = trendingAllRes.results ?? [];
        setHeroSlides(heroSlidesFromTrendingAll(trendingAllResults, 20));
        setTrendingMovies(trendingMoviesRes.results ?? []);
        setTrendingTVShows(trendingTVShowsRes.results ?? []);
      } catch (e) {
        if (!alive) return;
        setErr(e instanceof Error ? e.message : 'Veri yüklenemedi');
      }
    })();
    return () => {
      alive = false;
    };
  }, []);

  return (
    <>
      <SiteHelmet
        title="Film ve Dizi Dünyasını Keşfet | E-Sinema"
        description="Haftanın öne çıkanları ve popüler film ve dizi satırları. Yayın veya oynatma sunulmaz; rehberlik sunulur."
        path="/"
        ogTitle="Film ve Dizi Dünyasını Keşfet | E-Sinema"
      />
      <HomeJsonLd />
      <div className="-mt-[4.5rem] min-w-0 pt-[4.5rem]">
        {err ? (
          <div className="px-4 py-24 text-center text-sm text-red-300">{err}</div>
        ) : (
          <HeroFeaturedShowcase slides={heroSlides} />
        )}
      </div>

      <div className="relative z-10 min-w-0 pb-16 sm:pb-20 md:pb-24">
        <PremiumContentRow
          sectionId="row-haftanin-filmler"
          title="Haftanın Popüler Filmleri"
          subtitle="TMDB haftalık trend — film"
          items={trendingMovies}
          kind="movie"
        />

        <PremiumContentRow
          sectionId="row-haftanin-diziler"
          title="Haftanın Popüler Dizileri"
          subtitle="TMDB haftalık trend — dizi"
          items={trendingTVShows}
          kind="tv"
        />
      </div>

      <HomeSeoArticle />
    </>
  );
}
