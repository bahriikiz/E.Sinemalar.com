import { Link } from 'react-router-dom';
import { SeoCard, SeoFaq } from '@/components/seo/SeoPrimitives';

export function BilimKurguTurContent() {
  return (
    <>
      <SeoCard>
        <h2 className="text-xl font-black tracking-tight text-white md:text-2xl">Bilim kurgu: kural setleri ve dünya inşası</h2>
        <p className="mt-4 text-sm leading-relaxed text-zinc-400 md:text-[15px]">
          Bilim kurgu filmleri ve dizileri, izleyiciyi alternatif bir kural setine davet eder. Bu kural seti bazen
          teknoloji odaklıdır, bazen biyoloji veya uzay teması taşır; bazen de toplumsal bir deneyi mekânsal metafora
          çevirir. Aynı tür etiketi altında toplanan yapımlar, “sert bilim” ile “yumuşak spekülasyon” arasında geniş bir
          yelpaze sunar. Bu yüzden özet metni, dünyanın nasıl kurulduğunu anlamak için kritik bir pusuladır. Dizi
          formatında dünya inşası sezonlar boyunca genişler; film formatında ise aynı kurallar daha sıkı bir çerçevede
          test edilir.
        </p>
        <p className="mt-4 text-sm leading-relaxed text-zinc-400 md:text-[15px]">
          Listeler için{' '}
          <Link to="/filmler?tur=878" className="text-amber-200/90 hover:text-red-300 hover:underline">
            bilim kurgu filmleri
          </Link>{' '}
          ve{' '}
          <Link to="/diziler?tur=878" className="text-amber-200/90 hover:text-red-300 hover:underline">
            bilim kurgu dizileri
          </Link>{' '}
          bağlantılarıyla süzgeçli keşfe geçebilirsiniz.
        </p>
      </SeoCard>

      <div className="grid gap-6 md:grid-cols-2 md:gap-7">
        <SeoCard className="md:p-7">
          <h3 className="text-base font-bold text-white md:text-lg">Kimler için?</h3>
          <p className="mt-3 text-sm leading-relaxed text-zinc-400">
            Fikir meraklıları, dünya kurulumunu takip etmek isteyenler ve dramdan sonra farklı bir düşünce düzlemi arayanlar
            için uygundur. Bilim kurgu her zaman “soğuk” değildir; kimi örnekler duygusal bir çekirdek taşır.
          </p>
        </SeoCard>
        <SeoCard className="md:p-7">
          <h3 className="text-base font-bold text-white md:text-lg">Seçim kriterleri</h3>
          <p className="mt-3 text-sm leading-relaxed text-zinc-400">
            Yıl ve puan, liste gürültüsünü azaltır. Yönetmen veya yazar ismi sizin için belirleyiciyse arama kutusu daha
            doğrudan yol sunar.
          </p>
        </SeoCard>
      </div>

      <SeoCard>
        <h2 className="text-xl font-black tracking-tight text-white md:text-2xl">Bilim kurgu ve fantastiğin komşuluğu</h2>
        <p className="mt-4 text-sm leading-relaxed text-zinc-400 md:text-[15px]">
          Fantastik öğeler bazen bilim kurguyla kesişir; fakat kural setinin dayanağı farklıdır. Tür etiketleri
          yanıltıcı olduğunda özet ve fragman bağlantıları ayrımı netleştirir.
        </p>
      </SeoCard>

      <div>
        <h2 className="mb-4 text-xl font-black tracking-tight text-white md:text-2xl">Sıkça sorulan sorular</h2>
        <SeoFaq
          items={[
            {
              q: 'Bilim kurgu dizileri karmaşık mıdır?',
              a: 'Bazı diziler kural setini sezonlar boyunca genişletir; bu da takip isteğini artırır. Süre bütçenizi düşünerek seçim yapın.',
            },
            {
              q: 'Teknik terimler çok mu?',
              a: 'Yapıma göre değişir. Özet metni, tonun “sert” veya “yumuşak” olduğuna dair ipucu verir.',
            },
            {
              q: 'Listeler neden değişir?',
              a: 'Popülerlik ve güncellemeler sıralamayı etkiler; bu sayfa güncel bir kesittir.',
            },
          ]}
        />
      </div>
    </>
  );
}
