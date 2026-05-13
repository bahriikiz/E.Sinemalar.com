import { Helmet } from 'react-helmet-async';
import { absoluteUrl } from '@/lib/site';

type Props = {
  title: string;
  description: string;
  path: string;
  ogTitle?: string;
};

export default function SiteHelmet({ title, description, path, ogTitle }: Props) {
  const canonical = absoluteUrl(path);
  const ogT = ogTitle ?? title;
  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={canonical} />
      <meta property="og:title" content={ogT} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={canonical} />
      <meta property="og:type" content="website" />
      <meta name="twitter:card" content="summary_large_image" />
    </Helmet>
  );
}
