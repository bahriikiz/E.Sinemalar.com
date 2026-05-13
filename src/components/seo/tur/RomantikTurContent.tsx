import { Link } from 'react-router-dom';
import { SeoCard, SeoFaq } from '@/components/seo/SeoPrimitives';

export function RomantikTurContent() {
  return (
    <>
      <SeoCard>
        <h2 className="text-xl font-black tracking-tight text-white md:text-2xl">Romantik: yakınlık, çatışma ve tempo</h2>
        <p className="mt-4 text-sm leading-relaxed text-zinc-400 md:text-[15px]">
          Romantik filmleri ve dizileri, ilişki dinamiğini merkeze alır; fakat bu dinamik komediyle iç içe geçebilir veya
          dramın ağırlığını taşıyabilir. Aynı tür etiketi altında “hafif yaz” ile “duygusal yoğun” örnekler yan yana
          durabilir. Bu yüzden poster ve özet, tonun ne kadar “parlak” veya “dengeli” olduğunu sezdirir. Dizi formatında
          romantik çizgi sezonlar boyunca dalgalanır; film formatında ise aynı çizgi daha sıkı bir finalle paketlenir.
        </p>
        <p className="mt-4 text-sm leading-relaxed text-zinc-400 md:text-[15px]">
          Listeler için{' '}
          <Link to="/filmler?tur=10749" className="text-amber-200/90 hover:text-red-300 hover:underline">
            romantik filmler
          </Link>{' '}
          ve{' '}
          <Link to="/diziler?tur=10749" className="text-amber-200/90 hover:text-red-300 hover:underline">
            romantik diziler
          </Link>{' '}
          bağlantılarıyla süzgeçli keşfe geçebilirsiniz.
        </p>
      </SeoCard>

      <div className="grid gap-6 md:grid-cols-2 md:gap-7">
        <SeoCard className="md:p-7">
          <h3 className="text-base font-bold text-white md:text-lg">Kimler için?</h3>
          <p className="mt-3 text-sm leading-relaxed text-zinc-400">
            Yakınlık hikâyelerini sevenler, ilişki çatışmalarını merak edenler ve tempolu aksiyondan sonra denge arayanlar
            için uygundur. Romantik tür, her zaman “hafif” değildir; kimi örnekler ciddi temalar taşır.
          </p>
        </SeoCard>
        <SeoCard className="md:p-7">
          <h3 className="text-base font-bold text-white md:text-lg">Seçim kriterleri</h3>
          <p className="mt-3 text-sm leading-relaxed text-zinc-400">
            Puan ve yıl, liste gürültüsünü azaltır. Oyuncu kimyası sizin için belirleyiciyse detay sayfası kadro bölümüne
            bakmak faydalıdır.
          </p>
        </SeoCard>
      </div>

      <SeoCard>
        <h2 className="text-xl font-black tracking-tight text-white md:text-2xl">Romantik komedi ile dram romantizmi</h2>
        <p className="mt-4 text-sm leading-relaxed text-zinc-400 md:text-[15px]">
          İki uç arasındaki fark, mizahın ağırlığı ve çatışmanın ciddiyetiyle ölçülür. Tür etiketi yanıltıcı olduğunda
          özet metni ve fragman bağlantıları tonu netleştirir.
        </p>
      </SeoCard>

      <div>
        <h2 className="mb-4 text-xl font-black tracking-tight text-white md:text-2xl">Sıkça sorulan sorular</h2>
        <SeoFaq
          items={[
            {
              q: 'Romantik diziler uzun soluklu mudur?',
              a: 'Sezon sayısı yapıma göre değişir. Kartlardaki sezon ipuçları zaman bütçenizi tartmanıza yardım eder.',
            },
            {
              q: 'Romantik ile dram aynı mıdır?',
              a: 'Hayır. Dram ağırlığı farklı olabilir; özet metinleri bu ayrımı destekler.',
            },
            {
              q: 'Listeler neden değişir?',
              a: 'Popülerlik ve güncellemeler sıralamayı etkiler.',
            },
          ]}
        />
      </div>
    </>
  );
}
