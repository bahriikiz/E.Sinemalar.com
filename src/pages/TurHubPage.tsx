import { Link, Navigate, useParams } from 'react-router-dom';
import SiteHelmet from '@/components/seo/SiteHelmet';
import TurHubSeoArticle from '@/components/seo/TurHubSeoArticle';
import JsonLdScript from '@/components/seo/JsonLdScript';
import { TUR_DEF, TUR_SLUGS, isTurSlug, type TurSlug } from '@/lib/tur-hub';
import { absoluteUrl, getSiteUrl } from '@/lib/site';

function turJsonLd(slug: TurSlug) {
  const site = getSiteUrl();
  const url = absoluteUrl(`/tur/${slug}`);
  const def = TUR_DEF[slug];
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: def.h1,
      url,
      inLanguage: 'tr-TR',
      isPartOf: { '@type': 'WebSite', name: 'E-Sinema', url: site },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Ana Sayfa', item: `${site}/` },
        { '@type': 'ListItem', position: 2, name: def.h1, item: url },
      ],
    },
  ];
}

export default function TurHubPage() {
  const { slug = '' } = useParams();
  if (!isTurSlug(slug)) return <Navigate to="/" replace />;
  const def = TUR_DEF[slug];

  return (
    <>
      <SiteHelmet title={def.title} description={def.description} path={`/tur/${slug}`} ogTitle={`${def.h1} | E-Sinema`} />
      <JsonLdScript data={turJsonLd(slug)} />
      <div className="min-w-0 bg-[#050505] pb-8 pt-10 sm:pb-12 sm:pt-12">
        <div className="mx-auto max-w-[min(100%,1120px)] px-4 sm:px-6 lg:px-8">
          <nav className="text-xs text-zinc-500" aria-label="Gezinti">
            <ol className="flex flex-wrap items-center gap-2">
              <li>
                <Link to="/" className="hover:text-red-300">
                  Ana Sayfa
                </Link>
              </li>
              <li aria-hidden>/</li>
              <li className="text-zinc-300">{def.h1}</li>
            </ol>
          </nav>

          <h1 className="mt-6 text-3xl font-black tracking-tight text-white sm:text-4xl md:text-5xl">{def.h1}</h1>
          <p className="mt-4 max-w-3xl text-sm leading-relaxed text-zinc-400 sm:text-base">{def.description}</p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              to={`/filmler?tur=${def.genreId}`}
              className="inline-flex min-h-[44px] items-center justify-center rounded-xl bg-netflix-red px-5 py-2.5 text-sm font-bold text-white transition hover:bg-red-700"
            >
              Film listesine git
            </Link>
            <Link
              to={`/diziler?tur=${def.genreId}`}
              className="inline-flex min-h-[44px] items-center justify-center rounded-xl border border-white/15 bg-white/[0.04] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-white/[0.08]"
            >
              Dizi listesine git
            </Link>
          </div>
        </div>

        <div className="mt-10">
          <TurHubSeoArticle slug={slug} />
        </div>
      </div>
    </>
  );
}