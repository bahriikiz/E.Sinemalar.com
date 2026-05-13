import { getSiteUrl } from '@/lib/site';

type Path = '/filmler' | '/diziler';

export default function BrowseJsonLd({ pathname }: { pathname: Path }) {
  const SITE = getSiteUrl();
  const url = `${SITE}${pathname}`;
  const title = pathname === '/filmler' ? 'Popüler Filmler ve Sinema Önerileri' : 'Popüler Diziler ve Dizi Keşif Rehberi';
  const graph = [
    {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: title,
      url,
      inLanguage: 'tr-TR',
      isPartOf: {
        '@type': 'WebSite',
        name: 'E-Sinema',
        url: SITE,
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Ana Sayfa',
          item: `${SITE}/`,
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: title,
          item: url,
        },
      ],
    },
  ];

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(graph) }}
    />
  );
}
