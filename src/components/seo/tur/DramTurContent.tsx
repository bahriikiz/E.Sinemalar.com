import { Link } from 'react-router-dom';
import { SeoCard, SeoFaq } from '@/components/seo/SeoPrimitives';

export function DramTurContent() {
  return (
    <>
      <SeoCard>
        <h2 className="text-xl font-black tracking-tight text-white md:text-2xl">Dramın duygusal ağırlığı ve karakter derinliği</h2>
        <p className="mt-4 text-sm leading-relaxed text-zinc-400 md:text-[15px]">
          Dram filmleri ve dizileri, olay örgüsünden çok karakter motivasyonlarıyla ilerler. Bu yüzden aynı dram
          etiketi altında toplanan yapımlar, birbirinden farklı “ağırlık” taşıyabilir: aile dramı, toplumsal dram veya
          kişisel dönüşüm hikâyesi aynı rafta durabilir. E-Sinema’da dram süzgeci, TMDB tür kimlikleriyle eşlenir; özet
          metni ve yıl bilgisi, öykünün hangi düzlemde olduğunu sezdirir. Dizi dramı, bölümler ilerledikçe karakter
          yayılımını genişletir; film dramı ise daha sıkı bir odakla aynı derinliği kısaltılmış süreye sıkıştırır.
        </p>
        <p className="mt-4 text-sm leading-relaxed text-zinc-400 md:text-[15px]">
          Listeler için{' '}
          <Link to="/filmler?tur=18" className="text-amber-200/90 hover:text-red-300 hover:underline">
            dram filmleri
          </Link>{' '}
          ve{' '}
          <Link to="/diziler?tur=18" className="text-amber-200/90 hover:text-red-300 hover:underline">
            dram dizileri
          </Link>{' '}
          bağlantılarıyla doğrudan keşfe geçebilirsiniz. Haftalık vitrinde dramın nabzını hissetmek için ana sayfadaki
          satırlar da kullanılabilir.
        </p>
      </SeoCard>

      <div className="grid gap-6 md:grid-cols-2 md:gap-7">
        <SeoCard className="md:p-7">
          <h3 className="text-base font-bold text-white md:text-lg">Kimler için?</h3>
          <p className="mt-3 text-sm leading-relaxed text-zinc-400">
            Düşünmek isteyenler, karakterlerin iç dünyasına yakın durmak isteyenler ve tempolu aksiyondan sonra nefes
            almak isteyenler için uygundur. Dram, her zaman “ağır” değildir; kimi örnekler hafif bir iyimserlik taşır.
          </p>
        </SeoCard>
        <SeoCard className="md:p-7">
          <h3 className="text-base font-bold text-white md:text-lg">Seçim kriterleri</h3>
          <p className="mt-3 text-sm leading-relaxed text-zinc-400">
            Puan ve yıl, liste gürültüsünü azaltır. Oyuncu kadrosu sizin için belirleyiciyse detay sayfası üzerinden
            isimleri incelemek doğru yoldur.{' '}
            <Link to="/filmler" className="text-amber-200/90 hover:text-red-300 hover:underline">
              Film rehberi
            </Link>{' '}
            arama kutusu başlık üzerinden hedefe gider.
          </p>
        </SeoCard>
      </div>

      <SeoCard>
        <h2 className="text-xl font-black tracking-tight text-white md:text-2xl">Dram ve gerilimin ayrımı</h2>
        <p className="mt-4 text-sm leading-relaxed text-zinc-400 md:text-[15px]">
          Gerilim dram ile iç içe geçebilir; fakat tehdidin gösterimi ve bekleyiş düzeni farklıdır. Tür etiketi
          yanıltıcı olduğunda özet metni ve fragman bağlantıları ayrımı netleştirir. Rehber okuması, bu belirsizlikte
          sabırlı kalmayı önerir.
        </p>
      </SeoCard>

      <div>
        <h2 className="mb-4 text-xl font-black tracking-tight text-white md:text-2xl">Sıkça sorulan sorular</h2>
        <SeoFaq
          items={[
            {
              q: 'Dram dizileri yavaş mıdır?',
              a: 'Bölüm temposu yapıya göre değişir. Bazı diziler hızlı olay örgüsüyle dramı taşır; bazıları iç monologlara yer açar.',
            },
            {
              q: 'Aile dramı ile toplumsal dram aynı mıdır?',
              a: 'Hayır. Odak farklıdır; özet ve tür alt detayları bu farkı hissettirir.',
            },
            {
              q: 'Listeler neden değişir?',
              a: 'TMDB güncellemeleri ve popülerlik dalgalanmaları sıralamayı etkiler.',
            },
          ]}
        />
      </div>
    </>
  );
}
