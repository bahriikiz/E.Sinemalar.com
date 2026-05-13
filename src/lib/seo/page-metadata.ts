import type { Metadata } from 'next';
import { getSiteUrl } from '@/lib/site';

const DEFAULT_OG = '/opengraph-image';

type BuildArgs = {
  title: string;
  description: string;
  path: string;
  /** Tam başlık; verilmezse `${title} | E-Sinema` */
  htmlTitle?: string;
  ogTitle?: string;
  ogDescription?: string;
  ogImagePath?: string;
  robots?: Metadata['robots'];
  twitterCard?: 'summary' | 'summary_large_image';
};

export function buildPageMetadata({
  title,
  description,
  path,
  htmlTitle,
  ogTitle,
  ogDescription,
  ogImagePath = DEFAULT_OG,
  robots = { index: true, follow: true },
  twitterCard = 'summary_large_image',
}: BuildArgs): Metadata {
  const site = getSiteUrl();
  const canonicalPath = path.startsWith('/') ? path : `/${path}`;
  const canonical = `${site}${canonicalPath === '//' ? '/' : canonicalPath}`;
  const ogAbs = ogImagePath.startsWith('http') ? ogImagePath : `${site}${ogImagePath.startsWith('/') ? ogImagePath : `/${ogImagePath}`}`;

  return {
    title: htmlTitle ?? title,
    description,
    alternates: { canonical },
    robots,
    openGraph: {
      type: 'website',
      locale: 'tr_TR',
      siteName: 'E-Sinema',
      url: canonical,
      title: ogTitle ?? title,
      description: ogDescription ?? description,
      images: [{ url: ogAbs, width: 1200, height: 630, alt: ogTitle ?? title }],
    },
    twitter: {
      card: twitterCard,
      title: ogTitle ?? title,
      description: ogDescription ?? description,
      images: [ogAbs],
    },
  };
}
