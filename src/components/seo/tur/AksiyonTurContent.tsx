import { Link } from 'react-router-dom';
import { SeoCard, SeoFaq } from '@/components/seo/SeoPrimitives';

export function AksiyonTurContent() {
  return (
    <>
      <SeoCard>
        <h2 className="text-xl font-black tracking-tight text-white md:text-2xl">Aksiyonun temposu ve sahne ekonomisi</h2>
        <p className="mt-4 text-sm leading-relaxed text-zinc-400 md:text-[15px]">
          Aksiyon filmleri ve dizileri, çoğu zaman kurgu temposunu yükselterek izleyiciyi hareket düzlemine taşır. Patlama
          ve kovalamaca sahneleri yalnızca gösteri değildir; kamera hızı, kesme ritmi ve ses tasarımı birlikte çalışır.
          Bu yüzden aynı tür etiketi altında toplanan yapımlar bile birbirinden farklı nefes alışları sunabilir: biri
          sıkı bir gerilimle desteklenirken diğeri mizahi ara sahnelerle nefes açar. E-Sinema’da aksiyon başlığı, TMDB
          tür kimlikleriyle eşlenen bir süzgeç olarak çalışır; listeleri daraltırken özet metnine bakmak, tonun sert
          mi yumuşak mı olduğunu anlamanıza yardım eder.
        </p>
        <p className="mt-4 text-sm leading-relaxed text-zinc-400 md:text-[15px]">
          Dizi tarafında aksiyon, bölüm sonu merakıyla birleştiğinde farklı bir yük taşır: her hafta tempoyu korumak
          zordur; bu yüzden sezon ortalarında ritim değişimleri görülür. Film tarafında ise üç perdelik yapı, patlamayı
          farklı bir çerçeveye koyar. İkisini birlikte okumak, aynı akşamda neye tahammül ettiğinizi tartmanızı sağlar.
          Listeler için{' '}
          <Link to="/filmler?tur=28" className="text-amber-200/90 hover:text-red-300 hover:underline">
            aksiyon filmleri
          </Link>{' '}
          ve{' '}
          <Link to="/diziler?tur=28" className="text-amber-200/90 hover:text-red-300 hover:underline">
            aksiyon dizileri
          </Link>{' '}
          bağlantılarını kullanabilirsiniz.
        </p>
      </SeoCard>

      <div className="grid gap-6 md:grid-cols-2 md:gap-7">
        <SeoCard className="md:p-7">
          <h3 className="text-base font-bold text-white md:text-lg">Kimler için?</h3>
          <p className="mt-3 text-sm leading-relaxed text-zinc-400">
            Dikkatini toplamak isteyenler, tempolu bir akşam arayanlar ve kısa sürede olay örgüsü ilerletmek isteyenler
            için uygundur. Aksiyon, duygusal yoğunluğu her zaman yüzeyde tutmaz; bazen sakin bir girişle başlayıp ani
            sıçrayışlarla devam eder. Bu yüzden poster ve özet birlikte okunmalıdır.
          </p>
        </SeoCard>
        <SeoCard className="md:p-7">
          <h3 className="text-base font-bold text-white md:text-lg">Seçim kriterleri</h3>
          <p className="mt-3 text-sm leading-relaxed text-zinc-400">
            Puan ve yıl, gürültüyü azaltır; fakat yönetmen veya oyuncu ismi sizin için belirleyiciyse arama kutusu daha
            doğrudan yol sunar. Haftalık vitrinde aksiyonun nabzını hissetmek için{' '}
            <Link to="/" className="text-amber-200/90 hover:text-red-300 hover:underline">
              ana sayfa
            </Link>{' '}
            öne çıkanlar bölümüne bakabilirsiniz.
          </p>
        </SeoCard>
      </div>

      <SeoCard>
        <h2 className="text-xl font-black tracking-tight text-white md:text-2xl">Atmosfer ve mekân</h2>
        <p className="mt-4 text-sm leading-relaxed text-zinc-400 md:text-[15px]">
          Aksiyon yapımlarında mekân çoğu zaman stüdyo setleri, şehir silueti veya kapalı alanlarda çatışmayı
          yoğunlaştırır. Mekân seçimi, kamera hareketinin özgürlüğünü belirler: dar koridorlar yakın planları zorunlu
          kılarken geniş çöl yüzeyleri hava çekimlerini davet eder. Bu teknik farklar, aynı tür etiketi altında bile
          farklı izlenimler yaratır. Rehber okuması, bu farkları fragman ve özet üzerinden tahmin etmenize yardım eder.
        </p>
        <p className="mt-4 text-sm leading-relaxed text-zinc-400 md:text-[15px]">
          Dizilerde mekân tekrarı, bölümler ilerledikçe alışkanlık yaratır; bu alışkanlık tempoyu düşürür veya artırır.
          Filmde ise mekân değişimi daha seyrek ve bilinçli olabilir. Bu ayrım, aksiyonu tek bir kalıp gibi okumamanız
          için önemlidir.
        </p>
      </SeoCard>

      <div>
        <h2 className="mb-4 text-xl font-black tracking-tight text-white md:text-2xl">Sıkça sorulan sorular</h2>
        <SeoFaq
          items={[
            {
              q: 'Aksiyon ile macera aynı mıdır?',
              a: 'Hayır. Macera keşif ve yolculuk tonunu taşırken aksiyon çatışma ve hız eksenini öne alır. TMDB etiketleri bazen kesişir; özet metni ayrımı netleştirir.',
            },
            {
              q: 'Neden listeler zamanla değişir?',
              a: 'Popülerlik ve puan güncellemeleri kartların sırasını etkiler. Bu sayfa bir kesit sunar, kesin envanter değildir.',
            },
            {
              q: 'Daha sakin bir akşam için ne önerilir?',
              a: 'Aynı gün içinde dram veya romantik rehberlerine geçmek tempoyu dengeleyebilir.',
            },
          ]}
        />
      </div>
    </>
  );
}
