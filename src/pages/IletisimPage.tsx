import { Link } from 'react-router-dom';
import SiteHelmet from '@/components/seo/SiteHelmet';
import { SeoCard, SeoSurface } from '@/components/seo/SeoPrimitives';

export default function IletisimPage() {
  return (
    <>
      <SiteHelmet
        title="İletişim | E-Sinema"
        description="Öneri, düzeltme ve iş birliği talepleri için iletişim kanalları ve beklenti çerçevesi."
        path="/iletisim"
        ogTitle="İletişim | E-Sinema"
      />
      <div className="min-w-0 bg-[#050505] pb-16 pt-10 sm:pt-12">
        <div className="mx-auto max-w-[min(100%,760px)] px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-black tracking-tight text-white sm:text-4xl">İletişim</h1>
          <p className="mt-4 text-sm leading-relaxed text-zinc-400 sm:text-base">
            E-Sinema’ya dair önerilerinizi, hata bildirimlerinizi veya iş birliği tekliflerinizi paylaşmak için aşağıdaki
            çerçeveyi kullanabilirsiniz. Yanıt süreleri yoğunluğa göre değişebilir.
          </p>
        </div>
        <div className="mt-10">
          <SeoSurface>
            <div className="space-y-6">
              <SeoCard>
                <h2 className="text-lg font-bold text-white md:text-xl">Beklenti</h2>
                <p className="mt-3 text-sm leading-relaxed text-zinc-400 md:text-[15px]">
                  İletişimde mümkün olduğunca sayfa adresi, ekran görüntüsü ve kısa açıklama paylaşmanız çözümü hızlandırır.
                  Telif ihlali bildirimlerinde resmi bilgilerin eksiksiz olması gerekir.
                </p>
              </SeoCard>
              <SeoCard>
                <h2 className="text-lg font-bold text-white md:text-xl">E-posta</h2>
                <p className="mt-3 text-sm leading-relaxed text-zinc-400 md:text-[15px]">
                  İletişim e-postası altyapısı yayına alındığında bu alan güncellenecektir. Şimdilik hukuki metinler için{' '}
                  <Link to="/gizlilik-politikasi" className="font-semibold text-amber-200/90 hover:text-red-300 hover:underline">
                    gizlilik politikası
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
