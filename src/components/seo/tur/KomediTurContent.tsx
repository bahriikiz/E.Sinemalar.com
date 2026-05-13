import { Link } from 'react-router-dom';
import { SeoCard, SeoFaq } from '@/components/seo/SeoPrimitives';

export function KomediTurContent() {
  return (
    <>
      <SeoCard>
        <h2 className="text-xl font-black tracking-tight text-white md:text-2xl">Komedi: mizahın ritmi ve ton ayarı</h2>
        <p className="mt-4 text-sm leading-relaxed text-zinc-400 md:text-[15px]">
          Komedi filmleri ve dizileri, güldürmeyi merkeze alır; fakat mizahın sıcaklığı yapıdan yapıya değişir. Absürt
          komedi, mantık kurallarını gevşetirken romantik komedi duygusal yakınlık üzerinden ilerler; kara mizahta ise
          ton daha keskindir. Bu yüzden aynı tür etiketi altında toplanan içerikler, izleyicide farklı yorgunluk
          seviyeleri bırakabilir. E-Sinema’da komedi süzgeci, TMDB kimlikleriyle eşlenir; özet metni ve poster, tonun
          yumuşak mı sert mi olduğunu sezdirir.
        </p>
        <p className="mt-4 text-sm leading-relaxed text-zinc-400 md:text-[15px]">
          Dizi komedisi, bölüm süresiyle espriyi paketlemek zorundadır; film komedisi ise daha geniş bir nefesle aynı
          espriyi derinleştirebilir. Bu fark, seçim yaparken süre bütçenizi etkiler. Listeler için{' '}
          <Link to="/filmler?tur=35" className="text-amber-200/90 hover:text-red-300 hover:underline">
            komedi filmleri
          </Link>{' '}
          ve{' '}
          <Link to="/diziler?tur=35" className="text-amber-200/90 hover:text-red-300 hover:underline">
            komedi dizileri
          </Link>{' '}
          bağlantılarıyla doğrudan keşfe geçebilirsiniz.
        </p>
      </SeoCard>

      <div className="grid gap-6 md:grid-cols-2 md:gap-7">
        <SeoCard className="md:p-7">
          <h3 className="text-base font-bold text-white md:text-lg">Kimler için?</h3>
          <p className="mt-3 text-sm leading-relaxed text-zinc-400">
            Günün yükünü hafifletmek isteyenler, sosyal izleme ortamlarında gülme ihtiyacı duyanlar ve tempolu dramdan
            sonra denge arayanlar için uygundur. Komedi, her zaman “kolay” değildir; kimi örnekler yoğun söylem
            taşıyabilir.
          </p>
        </SeoCard>
        <SeoCard className="md:p-7">
          <h3 className="text-base font-bold text-white md:text-lg">Seçim kriterleri</h3>
          <p className="mt-3 text-sm leading-relaxed text-zinc-400">
            Puan, topluluğun mizah algısıyla örtüşmeyebilir. Bu yüzden özet ve fragman bağlantıları, tonu anlamak için
            ikinci bir pusula görevi görür. Haftalık vitrinde çeşitlilik için{' '}
            <Link to="/ne-izlesem" className="text-amber-200/90 hover:text-red-300 hover:underline">
              öneri alanı
            </Link>{' '}
            da kullanılabilir.
          </p>
        </SeoCard>
      </div>

      <SeoCard>
        <h2 className="text-xl font-black tracking-tight text-white md:text-2xl">Komedi ve dramın sınırı</h2>
        <p className="mt-4 text-sm leading-relaxed text-zinc-400 md:text-[15px]">
          Birçok yapım dram ile komediyi iç içe taşır. Bu kesişimde tür etiketi yanıltıcı olabilir; asıl belirleyici,
          öykünün duygusal ağırlığının nerede durduğudur. Rehber okuması, bu ağırlığı özetten tahmin etmenize yardım
          eder. Böylece “komedi” etiketi altında beklenmedik ciddi sahnelerle karşılaştığınızda şaşkınlık yerine hazırlık
          duyabilirsiniz.
        </p>
      </SeoCard>

      <div>
        <h2 className="mb-4 text-xl font-black tracking-tight text-white md:text-2xl">Sıkça sorulan sorular</h2>
        <SeoFaq
          items={[
            {
              q: 'Komedi dizileri her zaman kısa mıdır?',
              a: 'Hayır. Bölüm süresi ve sezon uzunluğu yapıma göre değişir. Süre bütçenizi kartlardaki sezon ipuçlarıyla tartın.',
            },
            {
              q: 'Aile komedisi ile romantik komedi aynı mıdır?',
              a: 'Hayır. Hedef kitle ve ton farklılıkları gösterilir; özet metinleri bu ayrımı destekler.',
            },
            {
              q: 'Listeler neden değişir?',
              a: 'Popülerlik ve güncellemeler sıralamayı etkiler. Bu sayfa güncel bir kesit sunar.',
            },
          ]}
        />
      </div>
    </>
  );
}
