import SiteHelmet from '@/components/seo/SiteHelmet';
import BrowseCatalogClient from '@/components/browse/BrowseCatalogClient';
import DizilerSeoArticle from '@/components/seo/DizilerSeoArticle';
import BrowseJsonLd from '@/components/seo/BrowseJsonLd';

export default function DizilerPage() {
  return (
    <>
      <SiteHelmet
        title="Popüler Diziler ve Dizi Keşif Rehberi | E-Sinema"
        description="Tür, puan, yıl ve sıralama ile dizi listelerini şekillendirin; detayda özet ve benzer yapımlarla kararınızı derinleştirin."
        path="/diziler"
        ogTitle="Popüler Diziler ve Dizi Keşif Rehberi | E-Sinema"
      />
      <BrowseJsonLd pathname="/diziler" />
      <BrowseCatalogClient
        mode="tv"
        heroTitle="Popüler Diziler ve Dizi Keşif Rehberi"
        heroDescription="Tür, puan, yıl ve sıralama ile dizi listelerini şekillendirin; detayda özet ve benzer yapımlarla kararınızı derinleştirin."
      />
      <DizilerSeoArticle />
    </>
  );
}
