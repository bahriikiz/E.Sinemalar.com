import { Link } from 'react-router-dom';
import SiteHelmet from '@/components/seo/SiteHelmet';
import { SeoCard, SeoSurface } from '@/components/seo/SeoPrimitives';

export default function HakkimizdaPage() {
  return (
    <>
      <SiteHelmet
        title="Hakkımızda | E-Sinema"
        description="E-Sinema’nın film ve dizi keşfini nasıl düşündüğü, hangi ilkelerle hareket ettiği ve hangi sınırları koruduğu hakkında sakin bir özet."
        path="/hakkimizda"
        ogTitle="Hakkımızda | E-Sinema"
      />
      <div className="min-w-0 bg-[#050505] pb-16 pt-10 sm:pt-12">
        <div className="mx-auto max-w-[min(100%,760px)] px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-black tracking-tight text-white sm:text-4xl">Hakkımızda</h1>
          <p className="mt-4 text-sm leading-relaxed text-zinc-400 sm:text-base">
            E-Sinema; poster, özet, tür ve puan gibi sinyalleri aynı masada toplayarak film ve dizi seçimini sakinleştirmeyi
            hedefleyen bir keşif rehberidir. Amacımız, başlıklar arasında panikle gezinmek yerine; önce çerçeveyi daraltıp
            sonra detayda derinleşmenize yardım etmektir.
          </p>
        </div>

        <div className="mt-10">
          <SeoSurface>
            <div className="space-y-6">
              <SeoCard>
                <h2 className="text-lg font-bold text-white md:text-xl">Yaklaşım</h2>
                <p className="mt-3 text-sm leading-relaxed text-zinc-400 md:text-[15px]">
                  Vitrin ve listeler TMDB verisiyle beslenir; bu veri topluluk güncellemeleriyle zaman içinde değişebilir.
                  Bu yüzden sonuçları “kesin envanter” değil, “güncel bir kesit” olarak düşünmek doğru olur. Platform, yayın
                  veya oynatma sunmaz; tercih ettiğiniz mecralarda içeriğin bulunup bulunmadığını doğrulamanız gerekir.
                </p>
              </SeoCard>
              <SeoCard>
                <h2 className="text-lg font-bold text-white md:text-xl">Okuma deneyimi</h2>
                <p className="mt-3 text-sm leading-relaxed text-zinc-400 md:text-[15px]">
                  Uzun metinleri kartlara bölmek, mobilde okunabilirliği korumak ve taşmayı engellemek için bilinçli bir
                  tercihtir. Aynı zamanda farklı sayfalarda farklı düşünce tonları korunur; kopyala-yapıştır bloklardan
                  kaçınılır.
                </p>
              </SeoCard>
              <SeoCard>
                <h2 className="text-lg font-bold text-white md:text-xl">Devam etmek</h2>
                <p className="mt-3 text-sm leading-relaxed text-zinc-400 md:text-[15px]">
                  Keşfe dönmek için{' '}
                  <Link to="/filmler" className="font-semibold text-amber-200/90 hover:text-red-300 hover:underline">
                    film rehberi
                  </Link>{' '}
                  veya{' '}
                  <Link to="/diziler" className="font-semibold text-amber-200/90 hover:text-red-300 hover:underline">
                    dizi rehberi
                  </Link>{' '}
                  sayfalarını kullanabilirsiniz.
                </p>
              </SeoCard>
            </div>
          </SeoSurface>
        </div>
      </div>
    </>
  );
}
