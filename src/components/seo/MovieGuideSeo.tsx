import { Link } from 'react-router-dom';
import type { MovieDetails } from '@/types/tmdb';
import { SeoCard, SeoFaq, SeoSurface } from '@/components/seo/SeoPrimitives';

type Props = { movie: MovieDetails };

export default function MovieGuideSeo({ movie }: Props) {
  const year = movie.release_date ? new Date(movie.release_date).getFullYear() : '—';
  const genres = movie.genres.map((g) => g.name).join(' · ') || 'Tür bilgisi';
  const director = movie.credits?.crew?.find((c) => c.known_for_department === 'Directing');
  const castTop = movie.credits?.cast?.slice(0, 6).map((a) => a.name) ?? [];
  const castLine = castTop.length ? castTop.join(', ') : 'Oyuncu listesi detayda genişler.';
  const recCount = movie.recommendations?.results?.length ?? 0;
  const flavor = movie.id % 3;

  const intro =
    flavor === 0
      ? `${movie.title}, ${year} yılına damgasını vuran yapımlardan biri olarak vitrinde yer bulabilir; tür dağılımı (${genres}) ise atmosferin ilk ipuçlarını verir.`
      : flavor === 1
        ? `${movie.title} için yıl (${year}) ve tür etiketleri (${genres}), öykünün hangi duygusal düzlemde ilerlediğini sezdirir; özet metni bu çerçeveyi genişletir.`
        : `${year} çizgisinde konumlanan ${movie.title}, ${genres} etiketleriyle birlikte okunduğunda tempoyu ve tonu daha isabetli tartmanızı sağlar.`;

  return (
    <SeoSurface aria-label="Film rehberi metni">
      <div className="space-y-8 md:space-y-10">
        <SeoCard>
          <h2 className="text-xl font-black tracking-tight text-white md:text-2xl">Film konusu ve anlatı düzlemi</h2>
          <p className="mt-4 text-sm leading-relaxed text-zinc-400 md:text-[15px]">{intro}</p>
          <p className="mt-4 text-sm leading-relaxed text-zinc-400 md:text-[15px]">
            {movie.overview
              ? movie.overview
              : 'Bu kayıt için özet metni şimdilik sınırlı olabilir; detay bağlamı oyuncu ve ekip listesiyle tamamlanır.'}
          </p>
          <p className="mt-4 text-sm leading-relaxed text-zinc-400 md:text-[15px]">
            Özet metinler, izleme kararının yalnızca bir parçasıdır. E-Sinema’da amaç, metni tek başına değil; türler,
            süre ve puanla birlikte okumanızdır. {movie.runtime ? `Süre ${movie.runtime} dakika olarak görünür; bu da tempoyu tartmak için ek bir eksendir.` : ''}
          </p>
        </SeoCard>

        <div className="grid gap-6 md:grid-cols-2 md:gap-7">
          <SeoCard className="md:p-7">
            <h3 className="text-base font-bold text-white md:text-lg">Oyuncular ve kadro</h3>
            <p className="mt-3 text-sm leading-relaxed text-zinc-400">
              Öne çıkan isimler: {castLine}. {director ? `Yönetmen koltuğunda ${director.name} görünür.` : 'Yönetmen bilgisi kayıtta farklı şekillerde yer alabilir.'}{' '}
              Kadro, karakter motivasyonlarını ve sahneler arası geçişleri anlamanıza yardım eder.
            </p>
          </SeoCard>
          <SeoCard className="md:p-7">
            <h3 className="text-base font-bold text-white md:text-lg">Tür ve atmosfer</h3>
            <p className="mt-3 text-sm leading-relaxed text-zinc-400">
              Türler: {genres}. Tür etiketleri kabaca ton çizer; asıl ayrımı kamera dili ve ses tasarımı belirler. Fragman
              bağlantısı varsa, tonu görsel olarak doğrulamak daha kolaydır.
            </p>
          </SeoCard>
        </div>

        <SeoCard>
          <h2 className="text-xl font-black tracking-tight text-white md:text-2xl">Öne çıkan detaylar</h2>
          <p className="mt-4 text-sm leading-relaxed text-zinc-400 md:text-[15px]">
            Puan {movie.vote_average?.toFixed(1) ?? '—'} / 10 çevresinde toplanmış izleyici geri bildirimi, yapımın görünürlük
            ve örneklem dengesine bağlı olarak dalgalanabilir. Oy sayısı düşükken puanın ani sıçramaları normaldir; bu
            yüzden tek başına yargı değildir. {movie.tagline ? `Filmin sloganı (“${movie.tagline}”) ise tonu kısa bir cümleyle hatırlatır.` : ''}
          </p>
          <p className="mt-4 text-sm leading-relaxed text-zinc-400 md:text-[15px]">
            {recCount > 0
              ? `Benzer filmler bölümünde ${recCount} öneri listelenir; bu liste, aynı merak çizgisinde yan yürüyüş yapmanız için uygundur.`
              : 'Benzer filmler listesi şu an sınırlı olabilir; vitrinde başka tür satırlarına geçmek genişleme sağlar.'}
          </p>
        </SeoCard>

        <SeoCard>
          <h2 className="text-xl font-black tracking-tight text-white md:text-2xl">Benzer yapımlar ve iç bağlantılar</h2>
          <p className="mt-4 text-sm leading-relaxed text-zinc-400 md:text-[15px]">
            Aynı gece içinde farklı tempolar denemek için{' '}
            <Link to="/filmler" className="font-semibold text-amber-200/90 hover:text-red-300 hover:underline">
              film rehberi
            </Link>{' '}
            listelerine dönebilir; dizi dünyasına merakınız varsa{' '}
            <Link to="/diziler" className="font-semibold text-amber-200/90 hover:text-red-300 hover:underline">
              dizi keşfi
            </Link>{' '}
            sayfası ayrı bir ritim sunar. Tür odaklı okuma için{' '}
            <Link to="/tur/dram" className="font-semibold text-amber-200/90 hover:text-red-300 hover:underline">
              dram
            </Link>{' '}
            veya{' '}
            <Link to="/tur/aksiyon" className="font-semibold text-amber-200/90 hover:text-red-300 hover:underline">
              aksiyon
            </Link>{' '}
            rehberlerine göz atabilirsiniz.
          </p>
        </SeoCard>

        <div>
          <h2 className="mb-4 text-xl font-black tracking-tight text-white md:text-2xl">Sıkça sorulan sorular</h2>
          <SeoFaq
            items={[
              {
                q: `${movie.title} hakkında bilgiler güncel midir?`,
                a: 'TMDB topluluğu kayıtları zamanla güncelleyebilir. Poster, özet ve puan değişebilir; bu normaldir.',
              },
              {
                q: 'Bu sayfa yayın veya oynatma sunuyor mu?',
                a: 'Hayır. E-Sinema yalnızca keşif ve bilgilendirme sunar; tercih ettiğiniz mecralarda içeriğin bulunup bulunmadığını doğrulamanız gerekir.',
              },
              {
                q: 'Fragman bağlantısı neden görünmeyebilir?',
                a: 'Resmi fragman kaydı TMDB’de bulunmayabilir veya bölgesel kısıtlar etkileyebilir.',
              },
              {
                q: 'Benzer filmler nasıl seçilir?',
                a: 'TMDB öneri uç noktasından gelen liste; merak çizgisine yakın yapımları göstermeyi hedefler.',
              },
            ]}
          />
        </div>

        <SeoCard>
          <h2 className="text-xl font-black tracking-tight text-white md:text-2xl">Kapanış</h2>
          <p className="mt-4 text-sm leading-relaxed text-zinc-400 md:text-[15px]">
            {movie.title} için rehber okuması, özet ve kadro üzerinden kararınızı gerekçelendirmenize yardım eder. İyi bir
            seçim çoğu zaman doğru tempoyu bulmakla başlar; doğru tempo ise doğru sorularla ortaya çıkar. E-Sinema, bu
            soruları sakin bir düzende sormanızı hedefler.
          </p>
        </SeoCard>
      </div>
    </SeoSurface>
  );
}
