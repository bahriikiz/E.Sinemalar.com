import { Link } from 'react-router-dom';
import SiteHelmet from '@/components/seo/SiteHelmet';
import BlogSeoArticle from '@/components/seo/BlogSeoArticle';
import JsonLdScript from '@/components/seo/JsonLdScript';
import { absoluteUrl, getSiteUrl } from '@/lib/site';

export default function BlogPage() {
  const site = getSiteUrl();
  const url = absoluteUrl('/blog');
  const graph = [
    {
      '@context': 'https://schema.org',
      '@type': 'Blog',
      name: 'E-Sinema Blog',
      url,
      inLanguage: 'tr-TR',
      publisher: { '@type': 'Organization', name: 'E-Sinema', url: site },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Ana Sayfa', item: `${site}/` },
        { '@type': 'ListItem', position: 2, name: 'Blog', item: url },
      ],
    },
  ];

  return (
    <>
      <SiteHelmet
        title="Sinema ve Dizi Rehberi Blogu | E-Sinema"
        description="Sinema kültürü, dizi mimarisi, sezon analizleri ve içerik keşfi üzerine uzun soluklu okumalar."
        path="/blog"
        ogTitle="Sinema ve Dizi Rehberi Blogu | E-Sinema"
      />
      <JsonLdScript data={graph} />
      <div className="min-w-0 bg-[#050505] pb-8 pt-10 sm:pt-12">
        <div className="mx-auto max-w-[min(100%,1120px)] px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-black tracking-tight text-white sm:text-4xl md:text-5xl">
            Sinema ve Dizi Rehberi Blogu
          </h1>
          <p className="mt-4 max-w-3xl text-sm leading-relaxed text-zinc-400 sm:text-base">
            Bu alan; sinema blogu geleneğiyle, dizi rehberi disiplinini birleştirerek uzun okumalar sunmayı hedefler.
            Yazılar eklendikçe liste genişleyecektir. Şimdilik keşif için{' '}
            <Link to="/" className="font-semibold text-amber-200/90 hover:text-red-300 hover:underline">
              ana sayfa
            </Link>{' '}
            ve{' '}
            <Link to="/ne-izlesem" className="font-semibold text-amber-200/90 hover:text-red-300 hover:underline">
              öneri alanı
            </Link>{' '}
            kullanılabilir.
          </p>
        </div>
        <BlogSeoArticle />
      </div>
    </>
  );
}
