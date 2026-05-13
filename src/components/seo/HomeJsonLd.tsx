import JsonLdScript from '@/components/seo/JsonLdScript';
import { getSiteUrl } from '@/lib/site';

export default function HomeJsonLd() {
  const site = getSiteUrl();
  const graph = [
    {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      name: 'E-Sinema',
      url: site,
      inLanguage: 'tr-TR',
      description:
        'Film ve dizi keşfi için vitrin, filtreli listeler ve öneri alanı sunan sinema rehberi platformu.',
      potentialAction: {
        '@type': 'SearchAction',
        target: `${site}/filmler?arama={search_term_string}`,
        'query-input': 'required name=search_term_string',
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      name: 'E-Sinema',
      url: site,
    },
  ];
  return <JsonLdScript data={graph} />;
}
