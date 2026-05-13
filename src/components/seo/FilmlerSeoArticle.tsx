import { Link } from 'react-router-dom';
import { SeoCard, SeoFaq, SeoSurface } from '@/components/seo/SeoPrimitives';

export default function FilmlerSeoArticle() {
  return (
    <SeoSurface aria-label="Popüler filmler ve sinema önerileri rehberi">
      <div className="space-y-8 md:space-y-10">
        <SeoCard>
          <h2 className="text-xl font-black tracking-tight text-white md:text-2xl">
            Liste üzerinde düşünmek: popüler filmler ve seçim disiplini
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-zinc-400 md:text-[15px]">
            Filmler sayfası, TMDB’nin keşif uç noktalarıyla beslenen bir vitrin sunar. Burada &quot;popüler filmler&quot;
            kavramı yalnızca sıralama numarası değildir; aynı zamanda görünürlük, poster kalitesi ve özet metninin
            birlikte okunmasıdır. Tür süzgeci, dram ile komedi arasındaki duygusal mesafeyi kabaca çizer; puan süzgeci
            ise topluluk geri bildiriminin belirginleştiği noktaları öne çıkarır. Yıl alanı, belirli bir dönemin sinema
            dilini anlamak isteyenlere pratik bir eksen sağlar. Arama kutusu iki karakterden sonra devreye girer; kısa
            bir gecikmeyle gereksiz istekler kesilir. Bu düzen, listeyi panikle tüketmek yerine, adım adım daraltmanızı
            hedefler.
          </p>
          <p className="mt-4 text-sm leading-relaxed text-zinc-400 md:text-[15px]">
            Film önerileri ararken en sık yapılan hata, tek bir ölçüte fazla yük bindirmektir. Puan yüksek olmak,
            herkes için anlamlı olmayabilir; popülerlik yüksek olmak da her zaman size uygun tempoyu getirmez. Bu yüzden
            sayfa, sıralama seçeneklerini bir menü olarak sunar: yeniler, eskiler, yüksek puan ve popülerlik gibi
            eksenler arasında geçiş yapabilirsiniz. Kartların üzerinde yıl ve tür özeti, detay öncesi hızlı bir ön okuma
            sağlar; detay sayfasına geçtiğinizde ise fragman bağlantıları ve benzer yapımlar bölümüyle karar
            derinleşir.
          </p>
        </SeoCard>

        <SeoCard>
          <h2 className="text-xl font-black tracking-tight text-white md:text-2xl">Bu sayfada ne bulabilirsiniz?</h2>
          <ul className="mt-4 grid gap-3 text-sm leading-relaxed text-zinc-400 md:grid-cols-2 md:text-[15px]">
            <li className="rounded-xl border border-white/[0.06] bg-black/30 px-4 py-3">
              <span className="font-semibold text-zinc-200">Filtre paneli:</span> tür, puan, yıl ve sıralama aynı
              kartta toplanır; mobilde tek kolona inerek taşma oluşturmaz.
            </li>
            <li className="rounded-xl border border-white/[0.06] bg-black/30 px-4 py-3">
              <span className="font-semibold text-zinc-200">Arama:</span> başlık üzerinden doğrudan hedefe gidersiniz;
              sonuçlar geldikçe ızgara güncellenir.
            </li>
            <li className="rounded-xl border border-white/[0.06] bg-black/30 px-4 py-3 md:col-span-2">
              <span className="font-semibold text-zinc-200">Detay akışı:</span> her kartta &quot;Detayları İncele&quot;
              çağrısı bulunur; sayfa oynatıcı sunmaz, metin ve bağlam üzerinden yönlendirir.
            </li>
          </ul>
        </SeoCard>

        <div className="grid gap-6 md:grid-cols-3 md:gap-7">
          <SeoCard className="md:p-7">
            <h3 className="text-base font-bold text-white md:text-lg">Türlere göre filmler</h3>
            <p className="mt-3 text-sm leading-relaxed text-zinc-400">
              Aksiyon, komedi, dram, korku, bilim kurgu ve romantik gibi başlıklar, TMDB’nin film tür kimlikleriyle
              eşlenir. Aynı etiket altında toplanan yapımlar her zaman aynı tempoda ilerlemez; bu yüzden özet metnine
              bakmak, tür etiketini tamamlayan ikinci bir pusula görevi görür. Tür sayfalarına geçmek istiyorsanız{' '}
              <Link to="/tur/aksiyon" className="text-amber-200/90 hover:text-red-300 hover:underline">
                aksiyon
              </Link>{' '}
              veya{' '}
              <Link to="/tur/korku" className="text-amber-200/90 hover:text-red-300 hover:underline">
                korku
              </Link>{' '}
              rehberlerinde türün atmosferi ayrıca anlatılır.
            </p>
          </SeoCard>
          <SeoCard className="md:p-7">
            <h3 className="text-base font-bold text-white md:text-lg">Yeni filmler ve kronoloji</h3>
            <p className="mt-3 text-sm leading-relaxed text-zinc-400">
              Yeni çıkanlar sıralaması, güncel dağıtım takvimine yakın durmak isteyenler içindir. Tersine eskiye doğru
              gitmek, klasiklere ve bağımsız üretimlere açılan bir pencere açar. Yıl filtresi bu iki uç arasında ince
              ayar yapmanızı sağlar; çünkü aynı yıl içinde bile farklı üretim ölçekleri ve festival akışları yan yana
              gelebilir.
            </p>
          </SeoCard>
          <SeoCard className="md:p-7">
            <h3 className="text-base font-bold text-white md:text-lg">Sinema rehberi okuması</h3>
            <p className="mt-3 text-sm leading-relaxed text-zinc-400">
              Rehber yaklaşımı, fragman ve özet metnini aynı masa üzerine koymayı içerir. E-Sinema, burada telif sınırına
              saygılı kalır; metinlerin kısaltılmış gösterimleri kartlarda, geniş hali detayda bulunur. Benzer filmler
              bölümü, aynı merak çizgisinde yan yürüyüş yapmanızı sağlar; böylece tek yapıma kilitlenmeden küçük bir küme
              içinde gezebilirsiniz.
            </p>
          </SeoCard>
        </div>

        <SeoCard>
          <h2 className="text-xl font-black tracking-tight text-white md:text-2xl">Ruh haline göre film seçimi</h2>
          <p className="mt-4 text-sm leading-relaxed text-zinc-400 md:text-[15px]">
            Bazen seçim, &quot;bu gece neye tahammülüm var?&quot; sorusuyla başlar. Tempo yüksek bir aksiyon, dikkatinizi
            toplar; yavaş bir dram ise düşünceyi genişletir. Komedi alt türleri, mizahın sertliği veya absürtlük
            düzeyine göre ayrışır; korku ve gerilim ise tehdidin kaynağını farklı yerlere koyar. Bu yüzden filmler
            sayfasında tür ve puanı birlikte okumak, yalnızca tek başına popülerliğe bakmaktan daha güvenilir bir başlangıç
            sunar. Arama kutusu, başlığı net bildiğiniz yapımlarda doğrudan hedefe götürür; belirsiz kaldığınızda ise
            filtreleri gevşetmek listeyi genişletir.
          </p>
          <p className="mt-4 text-sm leading-relaxed text-zinc-400 md:text-[15px]">
            Liste boş dönerse, yıl veya puan süzgecini kaldırmak genellikle ilk adımdır. İkinci adım, arama terimini
            sadeleştirmek veya yönetmen adını ayrı denemektir. Üçüncü adım ise sıralamayı değiştirerek gizli popülerlik
            katmanlarını görmektir: yüksek puanlı ama az bilinen yapımlar bazen popülerlik sıralamasında geride kalır;
              puan eksenine geçmek bu yapımları görünür kılar.
          </p>
        </SeoCard>

        <SeoCard>
          <h2 className="text-xl font-black tracking-tight text-white md:text-2xl">Diziler ve tür rehberleriyle bağlantı</h2>
          <p className="mt-4 text-sm leading-relaxed text-zinc-400 md:text-[15px]">
            Film seçimi bazen dizi alışkanlığınızla çakışır: bölüm sonu merakı ile tek seferde biten bir üç perdelik
            anlatı aynı gece yan yana düşünülmez. Bu yüzden{' '}
            <Link to="/diziler" className="font-semibold text-amber-200/90 hover:text-red-300 hover:underline">
              dizi keşif rehberi
            </Link>{' '}
            sayfasına geçmek, sezonluk tempoyu ayrı değerlendirmenize yardım eder. Ana sayfadaki haftalık vitrin ise iki
            dünyanın gündemini yan yana koyar. &quot;Bugün ne seçsem?&quot; sorusu için{' '}
            <Link to="/ne-izlesem" className="font-semibold text-amber-200/90 hover:text-red-300 hover:underline">
              öneri alanı
            </Link>{' '}
            daha oyunlu bir gezinti sunar.
          </p>
        </SeoCard>

        <div>
          <h2 className="mb-4 text-xl font-black tracking-tight text-white md:text-2xl">Sıkça sorulan sorular</h2>
          <SeoFaq
            items={[
              {
                q: 'Filmler listesi neden zaman zaman değişir?',
                a: 'Liste, TMDB’nin popülerlik ve sıralama uç noktalarından canlı beslenir. Haftalık dalgalanmalar, yeni çıkan yapımlar ve güncellenen puanlar kartların yerini değiştirebilir.',
              },
              {
                q: 'Puan süzgeci neyi garanti eder?',
                a: 'Bir eşik, listenizi daha yüksek ortalamaya sahip yapımlarla sınırlar; ancak kişisel zevkinizi garanti etmez. Özet ve tür bilgisini birlikte okumak daha dengeli bir seçim sağlar.',
              },
              {
                q: 'Arama sonuçları neden boş gelebilir?',
                a: 'Çok kısa terimler veya özgün isimlerde yazım farklılıkları eşleşmeyi zorlaştırabilir. Terimi sadeleştirmek veya yıl süzgecini gevşetmek genişleme sağlar.',
              },
              {
                q: 'Detay sayfasında neler var?',
                a: 'Özet metin, türler, süre, yıl ve fragman bağlantıları gibi bilgiler bulunur. Benzer filmler bölümü, aynı merak çizgisinde yeni örnekler gösterir.',
              },
              {
                q: 'Bu sayfa bir katalog satışı mı yapıyor?',
                a: 'Hayır. Amaç bilgi sunmak ve keşfi kolaylaştırmaktır. Hangi platformda bulunacağınızı kendi tercihlerinizle doğrulamanız gerekir.',
              },
            ]}
          />
        </div>

        <SeoCard>
          <h2 className="text-xl font-black tracking-tight text-white md:text-2xl">Kısa bir kapanış</h2>
          <p className="mt-4 text-sm leading-relaxed text-zinc-400 md:text-[15px]">
            Popüler filmler vitrini, gündemin hızını hissettirir; filtreler ise o hızın içinde nefes almanızı sağlar.
            E-Sinema’nın filmler sayfası, bu iki ihtiyacı aynı düzlemde tutmayı dener: hem geniş yüzey hem de daraltılabilir
            çerçeve. İyi bir seçim çoğu zaman doğru sorularla başlar; doğru soruları sormak için de doğru düzen gerekir.
            Bu sayfa, o düzeni sade ve okunaklı tutmayı hedefler.
          </p>
        </SeoCard>
      </div>
    </SeoSurface>
  );
}
