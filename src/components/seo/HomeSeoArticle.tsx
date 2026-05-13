import { Link } from 'react-router-dom';
import { SeoCard, SeoFaq, SeoSurface } from '@/components/seo/SeoPrimitives';

export default function HomeSeoArticle() {
  return (
    <SeoSurface aria-label="E-Sinema keşif rehberi hakkında">
      <div className="space-y-8 md:space-y-10">
        <SeoCard>
          <h2 className="text-xl font-black tracking-tight text-white md:text-2xl">
            Sinema rehberine dair kısa bir çerçeve
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-zinc-400 md:text-[15px]">
            E-Sinema, film ve dizi dünyasında yön arayanlar için düzenlenmiş bir keşif alanıdır. Burada amaç, sizi belirli bir
            platforma kilitlemek değil; haftanın vitrinini, tür etiketlerini, puan dağılımını ve özet metinleri aynı
            masanın üzerinde toplayarak kararınızı sakinleştirmektir. Ana sayfadaki öne çıkanlar bölümü, gündemin
            yoğunlaştığı yapımları kartlar halinde sunar; alt kısımdaki satırlar ise filmler ve diziler için ayrı ayrı
            haftalık popülerlik kesitlerini taşır. &quot;Ne İzlesem?&quot; alanı ise karışık trendlerden seçilmiş, posteri
            bulunan kayıtlarla daha oyunlu bir gezinti sunar. Bu yapı, içerik tüketimini hızlandırmak yerine okumayı ve
            karşılaştırmayı öne çıkarır.
          </p>
          <p className="mt-4 text-sm leading-relaxed text-zinc-400 md:text-[15px]">
            Rehber yaklaşımı şu soruya dayanır: &quot;Şu an hangi tonda bir hikâyeye yakınım?&quot; Kimi zaman bu sorunun
            cevabı yönetmenin adıyla, kimi zaman mekânın serinliğiyle, kimi zaman da sezonun ritmiyle gelir. E-Sinema,
            TMDB topluluğunun güncellediği metinsel özetleri ve görsel öğeleri bir arada gösterir; böylece yalnızca başlığa
            değil, atmosfere dair ipuçlarına da bakabilirsiniz. Platform, yayın veya oynatma sunmaz; hangi yapımın
            hangi ayrıntılarıyla ilgilendiğinizi belirlemenize yardımcı olur. Bu sınır, hem telif düzeni hem de
            kullanıcı beklentisi açısından şeffaftır.
          </p>
        </SeoCard>

        <SeoCard>
          <h2 className="text-xl font-black tracking-tight text-white md:text-2xl">Bu sayfada ne bulabilirsiniz?</h2>
          <ul className="mt-4 grid gap-3 text-sm leading-relaxed text-zinc-400 md:grid-cols-2 md:text-[15px]">
            <li className="rounded-xl border border-white/[0.06] bg-black/30 px-4 py-3">
              <span className="font-semibold text-zinc-200">Haftanın vitrin kartları:</span> gündemin üzerinde
              dolaşırken seçtiğiniz yapımın görsel bağlamını ve kısa özetini yan yana görürsünüz.
            </li>
            <li className="rounded-xl border border-white/[0.06] bg-black/30 px-4 py-3">
              <span className="font-semibold text-zinc-200">Film ve dizi satırları:</span> haftalık popülerlik
              eğilimlerini ayrı ayrı izlemenize olanak tanır; böylece iki dünyanın nabzını karşılaştırabilirsiniz.
            </li>
            <li className="rounded-xl border border-white/[0.06] bg-black/30 px-4 py-3 md:col-span-2">
              <span className="font-semibold text-zinc-200">Ne İzlesem vitrin şeridi:</span> tür ve puan rozetleriyle
              desteklenmiş kartlar üzerinden hızlı geçiş yapabilir; detay sayfasına geçerek metni derinleştirebilirsiniz.
            </li>
          </ul>
        </SeoCard>

        <div className="grid gap-6 md:grid-cols-3 md:gap-7">
          <SeoCard className="md:p-7">
            <h3 className="text-base font-bold text-white md:text-lg">Türler ve etiketler</h3>
            <p className="mt-3 text-sm leading-relaxed text-zinc-400">
              Tür etiketleri, bir yapımın duygusal tonunu kabaca çizer. Aksiyon ile gerilim arasındaki fark bazen tempoyla,
              bazen kamera mesafesiyle ortaya çıkar; dram ile romantik komedi ise karakter motivasyonlarının ağırlığında
              ayrışır. E-Sinema’da tür bilgisi, kartların üzerinde okunabilir biçimde durur; detay sayfalarında ise daha
              geniş bir bağlam sunulur. Bu sayede hem hızlı tarama hem de yavaş inceleme mümkün olur.
            </p>
          </SeoCard>
          <SeoCard className="md:p-7">
            <h3 className="text-base font-bold text-white md:text-lg">Puan ve popülerlik</h3>
            <p className="mt-3 text-sm leading-relaxed text-zinc-400">
              Puan, izleyici geri bildiriminin yoğunlaştığı bir ölçektir; popülerlik ise görünürlüğün genişliğini
              işaretler. İkisini birlikte okumak, hem &quot;tutarlı mı?&quot; hem de &quot;gündemde mi?&quot; sorularına
              aynı anda yaklaşmanızı sağlar. Küçük örneklemli yapımlarda puan dalgalanabilir; festival kökenli işler
              bazen geniş kitle listelerinde daha geç görünür. Bu yüzden vitrinde birkaç farklı sıra ve satır bulunması
              bilinçli bir tercihtir.
            </p>
          </SeoCard>
          <SeoCard className="md:p-7">
            <h3 className="text-base font-bold text-white md:text-lg">Yıl ve zaman duygusu</h3>
            <p className="mt-3 text-sm leading-relaxed text-zinc-400">
              Belirli bir yıla odaklanmak, dönemin sinema dilini anlamak için pratik bir yoldur. Yeni yapımlar listesi,
              güncel üretim koşullarını takip edenlere hitap eder; geçmişe dönük keşifler ise klasiklere ve az bilinen
              bağımsız örneklere açılan bir koridor sunar. Ana sayfa vitrini haftalık trendle beslendiğinden, takvim
              hissiniz gündeme yakın kalır; filmler ve diziler sayfalarında ise yıl ve sıralama seçenekleriyle kendi
              eksentinizi çizebilirsiniz.
            </p>
          </SeoCard>
        </div>

        <SeoCard>
          <h2 className="text-xl font-black tracking-tight text-white md:text-2xl">Keşif akışını nasıl kurabilirsiniz?</h2>
          <p className="mt-4 text-sm leading-relaxed text-zinc-400 md:text-[15px]">
            İlk adım genelde merak nesnesini netleştirmektir: bir yönetmen izi mi arıyorsunuz, belirli bir mekânın
            atmosferi mi, yoksa sezonluk bir dizi mimarisi mi? E-Sinema’da bu sorulara yanıt ararken kartları yan yana
            koyabilir, özetleri karşılaştırabilir ve detay sayfasında oyuncu listesi ile tür dağılımını inceleyebilirsiniz.
            Film ve dizi ayrımı, iki farklı üretim biçiminin ritim farkını görmenize yardım eder: bölüm sonu merakı ile
            sinema salonunun tek nefeste biten kurgusu aynı terazide tartılmaz; amaç ikisini de adil biçimde okumaktır.
          </p>
          <p className="mt-4 text-sm leading-relaxed text-zinc-400 md:text-[15px]">
            İkinci adım, seçenekleri daraltmak için ölçütleri sıraya dizmektir. Önce tür, sonra puan, sonra yıl gibi bir
            sıra sakin bir akşam için işe yarar; tersine, önce yılı belirleyip sonra dram ağırlıklı yapımlara bakmak,
            belirli bir dönemin kültür endeksini çıkarmanıza yardım eder. &quot;Ne İzlesem?&quot; bölümü, bu disiplinli
            sıralamalardan önce oyunlu bir mola sunar; rastgele değil, trend içinden seçilmiş kartlarla kısa bir gezinti
            yapmanızı sağlar. Bu gezinti, ana listelerinize geri döndüğünüzde zihninizin daha az dolu olmasına yardım eder.
          </p>
          <p className="mt-4 text-sm leading-relaxed text-zinc-400 md:text-[15px]">
            Üçüncü adım, kararı yazılı metne dayamaktır: fragman bağlantıları, özet paragrafları ve benzer yapımlar
            bölümü, aynı yapım etrafında farklı açılardan okuma yapmanızı sağlar. E-Sinema bu metinleri sadeleştirerek
            sunar; abartılı vaatler yerine, gördüğünüz veriyi yorumlayabileceğiniz bir düzlem bırakır. Sonuç olarak
            platform, seçiminizi hızlandırmak yerine gerekçelendirmenize alan açar.
          </p>
          <p className="mt-4 text-sm leading-relaxed text-zinc-400 md:text-[15px]">
            Dördüncü adım ise kendi sınırlarınızı hatırlamaktır: bir akşamda üç yapımı üst üste incelemek ile tek bir
            yapıyı yavaşça okumak farklı zihinsel yükler taşır. Rehber, bu yükü fark etmenize yardım eder; kartların
            üzerindeki tür ve yıl ipuçları, hangi yapımın şimdilik bekletilebileceğini sezgisel olarak ayırmanızı
            kolaylaştırır. Böylece hem merakınız hem de zamanınız aynı masada dengelenir.
          </p>
        </SeoCard>

        <SeoCard>
          <h2 className="text-xl font-black tracking-tight text-white md:text-2xl">Veri okumak: küçük ayrıntılar, büyük farklar</h2>
          <p className="mt-4 text-sm leading-relaxed text-zinc-400 md:text-[15px]">
            Bir yapımın posterindeki ışık dağılımı, renk paleti ve tipografi seçimi çoğu zaman tür sinyali taşır; kırmızı
            tonların baskınlığı gerilimle ilişkilendirilirken pastel yüzeyler romantik komediye yaklaşır. Bu okuma
            biçimi kesin değildir; fakat vitrinde hızlı tarama yaparken gözünüzün önünde duran görsel ipuçları, metne
            girmeden önce zihinsel bir çerçeve çizer. E-Sinema, bu çerçevenin abartılmaması için metinleri kısaltır;
            detay sayfasında ise daha geniş paragraflar ve oyuncu listesiyle derinleşme alanı bırakır.
          </p>
          <p className="mt-4 text-sm leading-relaxed text-zinc-400 md:text-[15px]">
            Puanın yanında oy sayısını düşünmek de önemlidir: çok yüksek ama az oy alan bir değer, dar bir izleyici
            kitlesinin coşkusunu yansıtabilir; geniş kitleye ulaşan orta-yüksek puan ise farklı bir güvenilirlik türü
            taşır. Popülerlik sıralaması, görünürlüğün genişliğini gösterir; fakat her görünür yapım herkes için uygun
            değildir. Bu yüzden ana sayfa vitrininde çeşitli türlerden örnekler yan yana getirilmeye çalışılır; tek bir
            tona kilitlenmemek için bilinçli bir çeşitlilik tercih edilir.
          </p>
          <p className="mt-4 text-sm leading-relaxed text-zinc-400 md:text-[15px]">
            Son olarak, verinin bölgesel farklılıklar gösterebileceğini unutmamak gerekir: başlık çevirileri, poster
            kalitesi ve özetlerin dili zaman içinde güncellenebilir. E-Sinema bu değişimi kullanıcıya panikletmeden
            yansıtmayı hedefler; hata durumlarında sayfanın ayakta kalması ve kısa bir uyarıyla yetinmesi, keşif
            akışınızın kesintiye uğramamasına yardım eder.
          </p>
        </SeoCard>

        <SeoCard>
          <h2 className="text-xl font-black tracking-tight text-white md:text-2xl">İçerikler arasında doğal geçişler</h2>
          <p className="mt-4 text-sm leading-relaxed text-zinc-400 md:text-[15px]">
            Haftanın popüler filmleri satırından sonra, aynı haftanın dizi kesitine bakmak, iki dünyanın gündem
            farklarını yan yana koyar. Ardından{' '}
            <Link to="/ne-izlesem" className="font-semibold text-amber-200/90 underline-offset-4 hover:text-red-300 hover:underline">
              Ne İzlesem?
            </Link>{' '}
            alanına geçmek, tür çeşitliliğini karışık bir vitrinde denemek için uygundur. Daha sistematik bir tarama
            istiyorsanız{' '}
            <Link to="/filmler" className="font-semibold text-amber-200/90 underline-offset-4 hover:text-red-300 hover:underline">
              film rehberi
            </Link>{' '}
            ve{' '}
            <Link to="/diziler" className="font-semibold text-amber-200/90 underline-offset-4 hover:text-red-300 hover:underline">
              dizi rehberi
            </Link>{' '}
            sayfalarında filtreleri kullanarak listenizi daraltabilirsiniz. Tür odaklı okuma için{' '}
            <Link to="/tur/aksiyon" className="font-semibold text-amber-200/90 underline-offset-4 hover:text-red-300 hover:underline">
              aksiyon
            </Link>
            ,{' '}
            <Link to="/tur/komedi" className="font-semibold text-amber-200/90 underline-offset-4 hover:text-red-300 hover:underline">
              komedi
            </Link>{' '}
            ve{' '}
            <Link to="/tur/dram" className="font-semibold text-amber-200/90 underline-offset-4 hover:text-red-300 hover:underline">
              dram
            </Link>{' '}
            gibi tür sayfaları da kısa rehber metinleriyle desteklenir.
          </p>
        </SeoCard>

        <div>
          <h2 className="mb-4 text-xl font-black tracking-tight text-white md:text-2xl">Sıkça sorulan sorular</h2>
          <SeoFaq
            items={[
              {
                q: 'E-Sinema bir yayın platformu mu?',
                a: 'Hayır. Site, film ve dizi keşfi için bilgi ve yönlendirme sunar; oynatıcı veya canlı yayın içermez. Tercih ettiğiniz mecralarda hangi yapımın bulunabileceğini kendiniz doğrulamanız gerekir.',
              },
              {
                q: 'Veriler ne sıklıkla değişir?',
                a: 'TMDB topluluğunun güncellemeleriyle posterler, özetler ve puanlar zaman içinde değişebilir. Bu nedenle kartlarda gördüğünüz değerleri tarihli bir kesit olarak düşünmek doğru olur.',
              },
              {
                q: 'Öne çıkanlar nasıl seçiliyor?',
                a: 'Haftalık trend listelerinden, görseli veya konusu bulunan film ve dizi kayıtları önceliklendirilir. Amaç gürültüyü azaltıp okunabilir bir vitrin bırakmaktır.',
              },
              {
                q: 'Mobilde kullanım farkı var mı?',
                a: 'Kartlar dokunmatik kaydırma ile uyumludur; metin blokları dar ekranda daha kısa satır aralığıyla düzenlenir. Amaç aynıdır: sakin ve okunaklı keşif.',
              },
              {
                q: 'Blog bölümü ne işe yarayacak?',
                a: 'Sinema kültürü, sezon analizleri ve dizi mimarisi üzerine derinleşen yazılar için ayrılmış bir alandır; ana vitrinle birlikte düşünüldüğünde uzun soluklu okuma sunar.',
              },
            ]}
          />
        </div>

        <SeoCard>
          <h2 className="text-xl font-black tracking-tight text-white md:text-2xl">Kapanış notu</h2>
          <p className="mt-4 text-sm leading-relaxed text-zinc-400 md:text-[15px]">
            E-Sinema’nın ana sayfası, hızlı tarama ile derinlemesine okuma arasında bir köprü kurar. Vitrin sizi gündeme
            taşır; film ve dizi satırları aynı haftanın iki yüzünü gösterir; &quot;Ne İzlesem?&quot; bölümü ise tür
            çeşitliliğini oyunlu biçimde hatırlatır. Bu üçlü, seçiminizi bir anda kilitlemeden, parça parça
            şekillendirmenize yardım eder. İyi bir keşif, çoğu zaman doğru soruları sormakla başlar; doğru soruları
            sormak içinse doğru düzen gerekir. E-Sinema, o düzeni sade tutmayı hedefler.
          </p>
        </SeoCard>
      </div>
    </SeoSurface>
  );
}
