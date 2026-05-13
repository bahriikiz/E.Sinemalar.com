import { Link } from 'react-router-dom';
import { SeoCard, SeoFaq, SeoSurface } from '@/components/seo/SeoPrimitives';

export default function BlogSeoArticle() {
  return (
    <SeoSurface aria-label="Sinema ve dizi rehberi blogu">
      <div className="space-y-8 md:space-y-10">
        <SeoCard>
          <h2 className="text-xl font-black tracking-tight text-white md:text-2xl">
            Sinema blogu: uzun soluklu okuma için bir alan
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-zinc-400 md:text-[15px]">
            Blog bölümü, vitrinin hızına karşılık gelen yavaş bir okuma zemini sunar. Burada amaç, film kültürüne dair
            notları, sezon analizlerini ve dizi mimarisi üzerine gözlemleri bir araya getirmektir. Sinema rehberi
            yaklaşımı, yalnızca &quot;ne var?&quot; sorusunu değil, &quot;neden böyle anlatılmış?&quot; sorusunu da
            taşır. Bu yüzden yazılar uzun soluklu düşünmeyi destekleyecek biçimde parçalanır; tek parça bloklar yerine
            bölümler ve kartlar kullanılır. İzleme önerileri dediğimiz şey, burada baskı değil; okuma sonrası zihinde
            şekillenen bir çerçeve olarak konumlanır.
          </p>
          <p className="mt-4 text-sm leading-relaxed text-zinc-400 md:text-[15px]">
            Dizi rehberi yazıları, bölüm ritmi ve karakter yayılımı gibi konulara odaklanabilir. Film tarafında ise
            yönetmen izi, mekân kullanımı ve ses tasarımı gibi başlıklar öne çıkar. İçerik keşfi ifadesi, okuyucunun
            kendi merakını genişletmesi anlamına gelir: bir yazıdan diğerine geçerken vitrinde gördüğünüz başlıklar
            zihninizde yeniden konumlanır. Böylece blog, ana siteyle yarışan bir hız alanı değil, tamamlayıcı bir derinlik
            katmanı olur.
          </p>
        </SeoCard>

        <SeoCard>
          <h2 className="text-xl font-black tracking-tight text-white md:text-2xl">Bu sayfada ne bulabilirsiniz?</h2>
          <ul className="mt-4 grid gap-3 text-sm leading-relaxed text-zinc-400 md:grid-cols-2 md:text-[15px]">
            <li className="rounded-xl border border-white/[0.06] bg-black/30 px-4 py-3">
              <span className="font-semibold text-zinc-200">Yayın takvimi (yakında):</span> sezon açılışları ve festival
              notları için ayrılmış alanlar hazırlanmaktadır.
            </li>
            <li className="rounded-xl border border-white/[0.06] bg-black/30 px-4 py-3">
              <span className="font-semibold text-zinc-200">Okuma düzeni:</span> uzun metinler kartlara bölünür; mobilde
              satır aralığı ve font boyutu rahat tutulur.
            </li>
            <li className="rounded-xl border border-white/[0.06] bg-black/30 px-4 py-3 md:col-span-2">
              <span className="font-semibold text-zinc-200">Keşifle köprü:</span> yazılar, vitrinde gördüğünüz başlıkları
              yeniden çerçevelemenize yardım eder; doğrudan liste sunmak yerine düşünce sunar.
            </li>
          </ul>
        </SeoCard>

        <div className="grid gap-6 md:grid-cols-3 md:gap-7">
          <SeoCard className="md:p-7">
            <h3 className="text-base font-bold text-white md:text-lg">Film kültürü</h3>
            <p className="mt-3 text-sm leading-relaxed text-zinc-400">
              Film kültürü yalnızca klasiklerle sınırlı değildir; güncel yapımların dağıtım biçimleri, poster dili ve
              festival dolaşımı da bu kültürün parçasıdır. Blog yazıları, bu geniş alanda seçilen kesitleri açıklar.
            </p>
          </SeoCard>
          <SeoCard className="md:p-7">
            <h3 className="text-base font-bold text-white md:text-lg">Dizi mimarisi</h3>
            <p className="mt-3 text-sm leading-relaxed text-zinc-400">
              Sezon finali, karakter arkı ve tempo değişimleri diziyi filmden ayıran başlıklardır. Bu başlıklar etrafında
              yazılan analizler, vitrinde hızlıca kaçırdığınız ayrıntıları geri getirir.
            </p>
          </SeoCard>
          <SeoCard className="md:p-7">
            <h3 className="text-base font-bold text-white md:text-lg">İçerik keşfi</h3>
            <p className="mt-3 text-sm leading-relaxed text-zinc-400">
              Blog okumak, vitrinde gördüğünüz bir başlığı &quot;neden şimdi?&quot; sorusuna bağlamanızı sağlar.{' '}
              <Link to="/filmler" className="text-amber-200/90 hover:text-red-300 hover:underline">
                Film listeleri
              </Link>{' '}
              ve{' '}
              <Link to="/diziler" className="text-amber-200/90 hover:text-red-300 hover:underline">
                dizi listeleri
              </Link>{' '}
              ile birlikte düşünüldüğünde hem hız hem derinlik dengelenir.
            </p>
          </SeoCard>
        </div>

        <SeoCard>
          <h2 className="text-xl font-black tracking-tight text-white md:text-2xl">Yazı tonu ve güvenilirlik</h2>
          <p className="mt-4 text-sm leading-relaxed text-zinc-400 md:text-[15px]">
            Yazılar iddialı vaatlerle değil, gözlemlenebilir ayrıntılarla ilerler. Eleştiri dili ile rehber dili arasında
            ince bir çizgi vardır: eleştiri yargı taşır, rehber ise okuyucuya seçenek bırakır. E-Sinema blogu ikinci
            tarafa yakın durmayı hedefler. Bu çerçeve, okuyucunun kendi zevkini koruyarak metinle konuşmasına alan açar.
          </p>
          <p className="mt-4 text-sm leading-relaxed text-zinc-400 md:text-[15px]">
            Kaynak gösterme ve spoiler disiplini yazılarda açık biçimde ele alınacaktır. Henüz yayınlanmamış içerikler
            için bu sayfa bir çerçeve sunar; güncel yazılar eklendikçe vitrin genişler. Şimdilik keşif için{' '}
            <Link to="/" className="font-semibold text-amber-200/90 hover:text-red-300 hover:underline">
              ana sayfa
            </Link>{' '}
            ve{' '}
            <Link to="/ne-izlesem" className="font-semibold text-amber-200/90 hover:text-red-300 hover:underline">
              öneri alanı
            </Link>{' '}
            kullanılabilir.
          </p>
        </SeoCard>

        <div>
          <h2 className="mb-4 text-xl font-black tracking-tight text-white md:text-2xl">Sıkça sorulan sorular</h2>
          <SeoFaq
            items={[
              {
                q: 'Blog yazıları ne sıklıkla güncellenecek?',
                a: 'Takvim netleştikçe düzenli yayın hedeflenir. Şimdilik altyapı ve okuma düzeni hazırlanmaktadır.',
              },
              {
                q: 'Yazılarda spoiler olacak mı?',
                a: 'Dizi ve film analizlerinde spoiler uyarıları kullanılacak; okuma akışı bölünecek.',
              },
              {
                q: 'Blog vitrinle çelişir mi?',
                a: 'Hayır. Vitrin hızlı tarama sunar; blog aynı başlıklar üzerine yavaş ve derin okuma sunar.',
              },
              {
                q: 'Yazar kadrosu kimlerden oluşacak?',
                a: 'Sinema kültürü ve dizi mimarisi üzerine not düşen editoryal bir çizgi hedeflenir; ayrıntılar yakında paylaşılacaktır.',
              },
              {
                q: 'İletişim için ne yapmalıyım?',
                a: 'Öneri ve düzeltmeler için iletişim sayfası kullanılabilir.',
              },
            ]}
          />
        </div>

        <SeoCard>
          <h2 className="text-xl font-black tracking-tight text-white md:text-2xl">Kapanış</h2>
          <p className="mt-4 text-sm leading-relaxed text-zinc-400 md:text-[15px]">
            Sinema ve dizi rehberi blogu, E-Sinema’nın hızlı vitrinine karşılık gelen sakin bir okuma alanıdır. Film
            kültürü ve dizi analizi bir arada düşünüldüğünde, hem salon hem ev pratiği aynı masada buluşur. Bu buluşma,
            seçiminizi zenginleştirir; çünkü iyi bir seçim çoğu zaman yalnızca liste değil, düşünceyle de beslenir.
          </p>
        </SeoCard>
      </div>
    </SeoSurface>
  );
}
