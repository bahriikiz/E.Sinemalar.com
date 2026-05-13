import { Suspense } from 'react';
import SiteHelmet from '@/components/seo/SiteHelmet';
import NeIzlesemWizard from '@/components/ne-izlesem/NeIzlesemWizard';
import NeIzlesemSeoArticle from '@/components/seo/NeIzlesemSeoArticle';
import JsonLdScript from '@/components/seo/JsonLdScript';
import { absoluteUrl, getSiteUrl } from '@/lib/site';

export default function NeIzlesemPage() {
  const site = getSiteUrl();
  const url = absoluteUrl('/ne-izlesem');
  const graph = [
    {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: 'Bugün Ne İzlesem?',
      url,
      inLanguage: 'tr-TR',
      isPartOf: { '@type': 'WebSite', name: 'E-Sinema', url: site },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Ana Sayfa', item: `${site}/` },
        { '@type': 'ListItem', position: 2, name: 'Ne İzlesem', item: url },
      ],
    },
  ];

  return (
    <>
      <SiteHelmet
        title="Bugün Ne İzlesem? | E-Sinema"
        description="Film mi dizi mi, tür, dönem, puan ve ruh haline göre TMDB keşif verisiyle filtrelenmiş öneriler."
        path="/ne-izlesem"
        ogTitle="Bugün Ne İzlesem? | E-Sinema"
      />
      <JsonLdScript data={graph} />
      <div className="min-w-0 bg-[#050505]">
        <div className="mx-auto max-w-[min(100%,1120px)] px-4 pb-4 pt-10 text-center sm:px-6 sm:pt-12 lg:px-8">
          <h1 className="text-3xl font-black tracking-tight text-white sm:text-4xl md:text-5xl">Bugün Ne İzlesem?</h1>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-zinc-400 sm:text-base">
            Birkaç kısa soruya cevap ver, ruh haline ve tercihine uygun film ya da dizi önerilerini keşfet.
          </p>
        </div>
        <Suspense
          fallback={
            <div className="min-h-[40vh] bg-[#050505] px-4 pb-16 pt-6 text-center text-sm text-zinc-500 sm:px-6">
              Rehber yükleniyor…
            </div>
          }
        >
          <NeIzlesemWizard />
        </Suspense>
        <NeIzlesemSeoArticle />
      </div>
    </>
  );
}
