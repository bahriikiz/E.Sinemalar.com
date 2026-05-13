import { Link } from 'react-router-dom';
import SiteHelmet from '@/components/seo/SiteHelmet';
import { SeoCard, SeoSurface } from '@/components/seo/SeoPrimitives';

export default function KullanimPage() {
  return (
    <>
      <SiteHelmet
        title="Kullanım Şartları | E-Sinema"
        description="E-Sinema’yı kullanırken geçerli olan sınırlar: keşif rehberi konumu, içerik kaynağı ve kullanıcı sorumlulukları."
        path="/kullanim-sartlari"
        ogTitle="Kullanım Şartları | E-Sinema"
      />
      <div className="min-w-0 bg-[#050505] pb-16 pt-10 sm:pt-12">
        <div className="mx-auto max-w-[min(100%,760px)] px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-black tracking-tight text-white sm:text-4xl">Kullanım Şartları</h1>
          <p className="mt-4 text-sm leading-relaxed text-zinc-400 sm:text-base">
            E-Sinema bir film ve dizi keşif rehberidir. Site üzerinden içerik yayını veya oynatması sunulmaz; bağlantılar
            bilgilendirme amaçlıdır.
          </p>
        </div>
        <div className="mt-10">
          <SeoSurface>
            <div className="space-y-6">
              <SeoCard>
                <h2 className="text-lg font-bold text-white md:text-xl">İçerik kaynağı</h2>
                <p className="mt-3 text-sm leading-relaxed text-zinc-400 md:text-[15px]">
                  Gösterilen başlıklar, özetler ve görseller TMDB veri tabanından gelir. Verinin doğruluğu ve güncelliği
                  TMDB topluluğunun çalışmasına bağlıdır; E-Sinema bu veriyi olduğu gibi sunar.
                </p>
              </SeoCard>
              <SeoCard>
                <h2 className="text-lg font-bold text-white md:text-xl">Kullanıcı sorumluluğu</h2>
                <p className="mt-3 text-sm leading-relaxed text-zinc-400 md:text-[15px]">
                  Dış bağlantılara geçtiğinizde o sitelerin şartları geçerlidir. Telif ve erişim konularında nihai karar
                  size aittir.
                </p>
              </SeoCard>
              <SeoCard>
                <h2 className="text-lg font-bold text-white md:text-xl">İletişim</h2>
                <p className="mt-3 text-sm leading-relaxed text-zinc-400 md:text-[15px]">
                  Şikayet ve düzeltme talepleri için{' '}
                  <Link to="/iletisim" className="font-semibold text-amber-200/90 hover:text-red-300 hover:underline">
                    iletişim
                  </Link>{' '}
                  sayfasını kullanın.
                </p>
              </SeoCard>
            </div>
          </SeoSurface>
        </div>
      </div>
    </>
  );
}
