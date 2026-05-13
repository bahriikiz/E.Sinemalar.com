import { Link } from 'react-router-dom';
import { SeoCard, SeoFaq } from '@/components/seo/SeoPrimitives';

export function KorkuTurContent() {
  return (
    <>
      <SeoCard>
        <h2 className="text-xl font-black tracking-tight text-white md:text-2xl">Korku: tehdidin kaynağı ve bekleyiş</h2>
        <p className="mt-4 text-sm leading-relaxed text-zinc-400 md:text-[15px]">
          Korku filmleri ve dizileri, tehdidin nereden geleceğini merkeze alır. Doğaüstü unsurlar, psikolojik gerilim
          veya toplumsal korku motifleri aynı tür etiketi altında yan yana durabilir. Bu yüzden “korku” seçildiğinde
          yalnızca puana değil, özetin ima ettiği tehdit türüne de bakmak gerekir. Dizi formatında korku, bölüm sonlarında
          merakı sürdürmek zorundadır; film formatında ise daha sıkı bir finalle aynı etkiyi paketlemek gerekir.
        </p>
        <p className="mt-4 text-sm leading-relaxed text-zinc-400 md:text-[15px]">
          Listeler için{' '}
          <Link to="/filmler?tur=27" className="text-amber-200/90 hover:text-red-300 hover:underline">
            korku filmleri
          </Link>{' '}
          ve{' '}
          <Link to="/diziler?tur=27" className="text-amber-200/90 hover:text-red-300 hover:underline">
            korku dizileri
          </Link>{' '}
          bağlantılarıyla süzgeçli keşfe geçebilirsiniz.
        </p>
      </SeoCard>

      <div className="grid gap-6 md:grid-cols-2 md:gap-7">
        <SeoCard className="md:p-7">
          <h3 className="text-base font-bold text-white md:text-lg">Kimler için?</h3>
          <p className="mt-3 text-sm leading-relaxed text-zinc-400">
            Merak uyandıran belirsizliği sevenler, karanlık atmosferde düşünmek isteyenler ve tempolu bir akşamdan önce
            gerilim isteyenler için uygundur. Korku her zaman şiddet içermez; kimi örnekler örtük tehdit taşır.
          </p>
        </SeoCard>
        <SeoCard className="md:p-7">
          <h3 className="text-base font-bold text-white md:text-lg">Seçim kriterleri</h3>
          <p className="mt-3 text-sm leading-relaxed text-zinc-400">
            Yaş sınırı ve içerik uyarıları TMDB kayıtlarında değişebilir; detay sayfasında ek bağlam bulunabilir. Puan
            ve yıl, liste gürültüsünü azaltır.
          </p>
        </SeoCard>
      </div>

      <SeoCard>
        <h2 className="text-xl font-black tracking-tight text-white md:text-2xl">Korku ve gerilim kardeşliği</h2>
        <p className="mt-4 text-sm leading-relaxed text-zinc-400 md:text-[15px]">
          Gerilim bazen korkuyla iç içe geçer; fakat tehdidin gösterimi ve bekleyiş düzeni farklıdır. Tür etiketi
          yanıltıcı olduğunda fragman ve özet, tonu anlamanıza yardım eder.
        </p>
      </SeoCard>

      <div>
        <h2 className="mb-4 text-xl font-black tracking-tight text-white md:text-2xl">Sıkça sorulan sorular</h2>
        <SeoFaq
          items={[
            {
              q: 'Korku dizileri çocuklar için uygun mudur?',
              a: 'Yapıma göre değişir. E-Sinema yaş sınırı doğrulamaz; aile içi seçimde ek kaynaklara başvurmanız önerilir.',
            },
            {
              q: 'Neden bazı yapımlar listede görünmez?',
              a: 'Bölgesel görünürlük veya veri güncelliği etkileyebilir. Filtreleri gevşetmek sonuçları genişletebilir.',
            },
            {
              q: 'Korku ile fantastik aynı mıdır?',
              a: 'Hayır. Fantastik öğeler farklı bir tür ailesiyle ilişkilidir; özet metinleri ayrımı destekler.',
            },
          ]}
        />
      </div>
    </>
  );
}
