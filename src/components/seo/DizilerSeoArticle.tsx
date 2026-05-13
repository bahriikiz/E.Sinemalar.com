import { Link } from 'react-router-dom';
import { SeoCard, SeoFaq, SeoSurface } from '@/components/seo/SeoPrimitives';

export default function DizilerSeoArticle() {
  return (
    <SeoSurface aria-label="Popüler diziler ve dizi keşif rehberi">
      <div className="space-y-8 md:space-y-10">
        <SeoCard>
          <h2 className="text-xl font-black tracking-tight text-white md:text-2xl">
            Dizi keşfi: sezon ritmi, popülerlik ve okuma düzeni
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-zinc-400 md:text-[15px]">
            Diziler, bölüm sonu merakı ve sezon mimarisiyle sinemadan ayrışır. Bu yüzden &quot;popüler diziler&quot;
            listesini okurken yalnızca başlığa değil, ilk yayın yılına ve sezon sayısına da bakmak gerekir. E-Sinema’nın
            diziler sayfası, TMDB’nin dizi keşif uç noktalarıyla çalışır; tür süzgeci film etiketleriyle uyumlu bir dil
            kullanırken arka planda dizi kimliklerine eşlenir. Puan süzgeci topluluk geri bildirimini belirginleştirir;
            sıralama menüsü ise yeni sezonlar ve eski diziler gibi farklı zaman okumaları sunar. Arama kutusu iki
            karakterden sonra anlam kazanır; debounce ile gereksiz istekler kesilir.
          </p>
          <p className="mt-4 text-sm leading-relaxed text-zinc-400 md:text-[15px]">
            Haftalık diziler düşüncesi, gündemin dizi tarafını yakalamak isteyenler içindir. Yeni sezonlar sıralaması,
            güncel yayın akışını takip edenlere hitap eder; eski diziler ekseni ise klasik tel dizileri ve erken dönem
            örneklerini yeniden değerlendirmek isteyenlere açılır. Bu iki uç arasında gezinmek, dizi dünyasının
            kronolojisini daha adil okumanızı sağlar. Kartlarda gösterilen özetler kısaltılmıştır; detay sayfasında
            metin genişler, fragman bağlantıları ve benzer diziler bölümüyle karar derinleşir.
          </p>
        </SeoCard>

        <SeoCard>
          <h2 className="text-xl font-black tracking-tight text-white md:text-2xl">Bu sayfada ne bulabilirsiniz?</h2>
          <ul className="mt-4 grid gap-3 text-sm leading-relaxed text-zinc-400 md:grid-cols-2 md:text-[15px]">
            <li className="rounded-xl border border-white/[0.06] bg-black/30 px-4 py-3">
              <span className="font-semibold text-zinc-200">Sezon ve yıl ipuçları:</span> ilk yayın yılı ve sezon sayısı,
              yapımın nefes ritmini anlamanıza yardım eder.
            </li>
            <li className="rounded-xl border border-white/[0.06] bg-black/30 px-4 py-3">
              <span className="font-semibold text-zinc-200">Tür ve puan:</span> dram ile bilim kurgu arasındaki ton
              farkını kabaca çizer; puan ise topluluk geri bildiriminin yoğunlaştığı noktayı gösterir.
            </li>
            <li className="rounded-xl border border-white/[0.06] bg-black/30 px-4 py-3 md:col-span-2">
              <span className="font-semibold text-zinc-200">Daha fazla göster akışı:</span> sayfalar kontrollü biçimde
              genişler; sonsuz kaydırma yerine bilinçli yükleme tercih edilir.
            </li>
          </ul>
        </SeoCard>

        <div className="grid gap-6 md:grid-cols-3 md:gap-7">
          <SeoCard className="md:p-7">
            <h3 className="text-base font-bold text-white md:text-lg">Türlere göre diziler</h3>
            <p className="mt-3 text-sm leading-relaxed text-zinc-400">
              Romantik, komedi, korku ve aksiyon gibi etiketler, dizi dilinde farklı tempolar taşır. Romantik alt türler
              kimi zaman dram ile iç içe geçer; korku ile gerilim arasında ise tehdidin gösterim biçimi ayrışır. Tür
              rehberlerinde atmosferi ayrıca anlatan sayfalar için{' '}
              <Link to="/tur/romantik" className="text-amber-200/90 hover:text-red-300 hover:underline">
                romantik
              </Link>{' '}
              veya{' '}
              <Link to="/tur/bilim-kurgu" className="text-amber-200/90 hover:text-red-300 hover:underline">
                bilim kurgu
              </Link>{' '}
              başlıklarına geçebilirsiniz.
            </p>
          </SeoCard>
          <SeoCard className="md:p-7">
            <h3 className="text-base font-bold text-white md:text-lg">Dizi önerileri nasıl şekillenir?</h3>
            <p className="mt-3 text-sm leading-relaxed text-zinc-400">
              Öneri dediğimiz şey burada algoritmik bir ikna değil; seçtiğiniz ölçütlere göre şekillenen bir listedir.
              Popülerlik, görünürlüğü büyütür; puan ise tutarlılık sinyali taşır. İkisini birlikte okumak, hem gündeme
              yakın olmak hem de sakin seçim yapmak arasında köprü kurar. Küçük örneklemli yapımlarda puan dalgalanabilir;
              bu yüzden özet metnine bakmak ikinci bir pusula görevi görür.
            </p>
          </SeoCard>
          <SeoCard className="md:p-7">
            <h3 className="text-base font-bold text-white md:text-lg">Film vitrininden farkı</h3>
            <p className="mt-3 text-sm leading-relaxed text-zinc-400">
              Film tarafında tek oturuşluk ön plandayken dizide bölüm ritmi ön plana çıkar. Bu fark, kartların üzerindeki
              metinlerde hissedilir: sezon sayısı ve bölüm sayısı, izlemenin zaman maliyetini hatırlatır. Detay sayfasında
              benzer diziler, aynı merak çizgisinde yan yürüyüş yapmanızı sağlar.
            </p>
          </SeoCard>
        </div>

        <SeoCard>
          <h2 className="text-xl font-black tracking-tight text-white md:text-2xl">Sezon takibi ve okuma disiplini</h2>
          <p className="mt-4 text-sm leading-relaxed text-zinc-400 md:text-[15px]">
            Bir diziye başlamadan önce sezon sayısı, zaman bütçenizle çarpışır. Kısa sezonlu mini diziler, yoğun haftalarda
            daha uygundur; uzun soluklu yapımlar ise merakı yayılmış bir sürece yayar. Bu yüzden diziler sayfasında yıl ve
            sıralama seçenekleri birlikte düşünülmelidir. Yeni sezonlar sıralaması, güncel yayın takvimine yakın durmak
            isteyenler içindir; eski diziler ise nostaljik bir okuma için uygundur. Arama kutusu, özgün başlıklarda
            yazım varyasyonlarıyla başa çıkmak için sadeleştirilmiş terimlerle tekrar denenebilir.
          </p>
          <p className="mt-4 text-sm leading-relaxed text-zinc-400 md:text-[15px]">
            Liste boş dönerse, puan süzgecini kaldırmak veya yıl alanını genişletmek ilk adımdır. İkinci adım, tür seçimini
            değiştirmek veya sıralamayı popülerlikten puana taşımaktır. Üçüncü adım ise arama terimini kısaltıp yalnızca
            ana başlığı denemektir. Bu küçük hareketler, dizi keşfinde sık karşılaşılan tıkanmaları çözer.
          </p>
        </SeoCard>

        <SeoCard>
          <h2 className="text-xl font-black tracking-tight text-white md:text-2xl">Film rehberi ve öneri alanıyla birlikte düşünmek</h2>
          <p className="mt-4 text-sm leading-relaxed text-zinc-400 md:text-[15px]">
            Aynı akşam hem film hem dizi düşünmek zihinsel olarak farklı yük taşır. Bu yüzden{' '}
            <Link to="/filmler" className="font-semibold text-amber-200/90 hover:text-red-300 hover:underline">
              film listeleri
            </Link>{' '}
            ile dizileri yan yana okumak, tempoyu dengelemenize yardım eder. Ana sayfadaki haftalık vitrin, iki dünyanın
            gündemini aynı ekranda gösterir. Daha oyunlu bir seçim için{' '}
            <Link to="/ne-izlesem" className="font-semibold text-amber-200/90 hover:text-red-300 hover:underline">
              öneri sayfası
            </Link>{' '}
            tür çeşitliliğini karışık vitrinde dener.
          </p>
        </SeoCard>

        <div>
          <h2 className="mb-4 text-xl font-black tracking-tight text-white md:text-2xl">Sıkça sorulan sorular</h2>
          <SeoFaq
            items={[
              {
                q: 'Dizi türleri film etiketleriyle aynı mı?',
                a: 'Arayüzde aynı Türkçe adlar görünür; arka planda TMDB’nin dizi kimliklerine eşleme yapılır. Böylece hem öğrenme kolaylaşır hem de boş sonuç riski azalır.',
              },
              {
                q: 'Sezon bilgisi her zaman güncel midir?',
                a: 'TMDB kayıtları topluluk güncellemeleriyle değişebilir. Kartlarda gördüğünüz sezon ve bölüm sayıları, o anki kesite aittir.',
              },
              {
                q: 'Fragman bağlantıları nerede?',
                a: 'Detay sayfasında, YouTube üzerinden açılan resmi fragman bağlantıları bulunur. Site oynatıcı sunmaz.',
              },
              {
                q: 'Neden sonsuz kaydırma yok?',
                a: 'Kontrollü yükleme, hem performans hem de hangi dilimde olduğunuzu hissetmek için tercih edilir. Daha fazla göster düğmesi ile liste genişler.',
              },
              {
                q: 'Diziler sayfası yayın hizmeti midir?',
                a: 'Hayır. Amaç keşif ve bilgilendirme sunmaktır. Hangi platformda bulunacağınızı kendi tercihlerinizle doğrulamanız gerekir.',
              },
            ]}
          />
        </div>

        <SeoCard>
          <h2 className="text-xl font-black tracking-tight text-white md:text-2xl">Kısa bir kapanış</h2>
          <p className="mt-4 text-sm leading-relaxed text-zinc-400 md:text-[15px]">
            Popüler diziler vitrini, gündemin dizi tarafını hissettirir; filtreler ise o hissin içinde nefes almanızı
            sağlar. E-Sinema’nın diziler sayfası, sezon ritmini görünür kılar; özet metinleri ve puanları aynı düzlemde
            tutarak seçiminizi gerekçelendirmenize alan açar. İyi bir dizi seçimi, çoğu zaman zaman bütçenizi dürüstçe
            tartmakla başlar; bu sayfa o tartının aracını sade tutmayı hedefler.
          </p>
        </SeoCard>
      </div>
    </SeoSurface>
  );
}
