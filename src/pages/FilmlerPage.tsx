import SiteHelmet from '@/components/seo/SiteHelmet';
import BrowseCatalogClient from '@/components/browse/BrowseCatalogClient';
import FilmlerSeoArticle from '@/components/seo/FilmlerSeoArticle';
import BrowseJsonLd from '@/components/seo/BrowseJsonLd';

export default function FilmlerPage() {
  return (
    <>
      <SiteHelmet
        title="Popüler Filmler ve Sinema Önerileri | E-Sinema"
        description="Tür, puan, yıl ve sıralama ile film listelerini şekillendirin; detayda özet ve benzer yapımlarla kararınızı derinleştirin."
        path="/filmler"
        ogTitle="Popüler Filmler ve Sinema Önerileri | E-Sinema"
      />
      <BrowseJsonLd pathname="/filmler" />
      <BrowseCatalogClient
        mode="movie"
        heroTitle="Popüler Filmler ve Sinema Önerileri"
        heroDescription="Tür, puan, yıl ve sıralama ile film listelerini şekillendirin; detayda özet ve benzer yapımlarla kararınızı derinleştirin."
      />
      <FilmlerSeoArticle />
    </>
  );
}
