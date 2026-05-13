import { Link } from 'react-router-dom';
import SiteHelmet from '@/components/seo/SiteHelmet';
import { SeoCard, SeoSurface } from '@/components/seo/SeoPrimitives';

export default function TmdbBilgiPage() {
  return (
    <>
      <SiteHelmet
        title="TMDB Bilgilendirmesi | E-Sinema"
        description="The Movie Database (TMDB) verisinin E-Sinema’da nasıl kullanıldığı ve marka ilişkisinin sınırları."
        path="/tmdb-bilgilendirme"
        ogTitle="TMDB Bilgilendirmesi | E-Sinema"
      />
      <div className="min-w-0 bg-[#050505] pb-16 pt-10 sm:pt-12">
        <div className="mx-auto max-w-[min(100%,760px)] px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-black tracking-tight text-white sm:text-4xl">TMDB Bilgilendirmesi</h1>
          <p className="mt-4 text-sm leading-relaxed text-zinc-400 sm:text-base">
            Bu ürün TMDB API kullanır ancak TMDB tarafından onaylanmamış veya sertifikalandırılmamıştır. E-Sinema, TMDB ile
            resmi bir ortak yayın ilişkisi iddia etmez; veriyi keşif amaçlı kullanır.
          </p>
        </div>
        <div className="mt-10">
          <SeoSurface>
            <div className="space-y-6">
              <SeoCard>
                <h2 className="text-lg font-bold text-white md:text-xl">Veri kullanımı</h2>
                <p className="mt-3 text-sm leading-relaxed text-zinc-400 md:text-[15px]">
                  Başlıklar, özetler, görseller ve puanlar gibi alanlar TMDB API üzerinden alınır. Bu veriler topluluk
                  tarafından güncellenebilir; bölgesel farklılıklar görülebilir.
                </p>
              </SeoCard>
              <SeoCard>
                <h2 className="text-lg font-bold text-white md:text-xl">Marka</h2>
                <p className="mt-3 text-sm leading-relaxed text-zinc-400 md:text-[15px]">
                  TMDB logosu ve markası TMDB’nin kullanım kurallarına tabidir. E-Sinema vitrininde veri kaynağına dair
                  şeffaf bir bilgilendirme sunulur.
                </p>
              </SeoCard>
              <SeoCard>
                <h2 className="text-lg font-bold text-white md:text-xl">Devam</h2>
                <p className="mt-3 text-sm leading-relaxed text-zinc-400 md:text-[15px]">
                  Site şartları için{' '}
                  <Link to="/kullanim-sartlari" className="font-semibold text-amber-200/90 hover:text-red-300 hover:underline">
                    kullanım şartları
                  </Link>{' '}
                  sayfasına bakabilirsiniz.
                </p>
              </SeoCard>
            </div>
          </SeoSurface>
        </div>
      </div>
    </>
  );
}
