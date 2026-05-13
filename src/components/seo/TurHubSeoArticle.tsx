import { SeoSurface } from '@/components/seo/SeoPrimitives';
import type { TurSlug } from '@/lib/tur-hub';
import { AksiyonTurContent } from '@/components/seo/tur/AksiyonTurContent';
import { KomediTurContent } from '@/components/seo/tur/KomediTurContent';
import { DramTurContent } from '@/components/seo/tur/DramTurContent';
import { KorkuTurContent } from '@/components/seo/tur/KorkuTurContent';
import { BilimKurguTurContent } from '@/components/seo/tur/BilimKurguTurContent';
import { RomantikTurContent } from '@/components/seo/tur/RomantikTurContent';

export default function TurHubSeoArticle({ slug }: { slug: TurSlug }) {
  return (
    <SeoSurface aria-label={`${slug} tür rehberi`}>
      <div className="space-y-8 md:space-y-10">
        {slug === 'aksiyon' && <AksiyonTurContent />}
        {slug === 'komedi' && <KomediTurContent />}
        {slug === 'dram' && <DramTurContent />}
        {slug === 'korku' && <KorkuTurContent />}
        {slug === 'bilim-kurgu' && <BilimKurguTurContent />}
        {slug === 'romantik' && <RomantikTurContent />}
      </div>
    </SeoSurface>
  );
}
