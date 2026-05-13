import { Link } from 'react-router-dom';
import type { TVShowDetails } from '@/types/tmdb';
import { SeoCard, SeoFaq, SeoSurface } from '@/components/seo/SeoPrimitives';

type Props = { show: TVShowDetails };

export default function TvGuideSeo({ show }: Props) {
  const year = show.first_air_date ? new Date(show.first_air_date).getFullYear() : '—';
  const genres = show.genres.map((g) => g.name).join(' · ') || 'Tür bilgisi';
  const creator = show.credits?.crew?.find((c) => c.known_for_department === 'Creator');
  const castTop = show.credits?.cast?.slice(0, 6).map((a) => a.name) ?? [];
  const castLine = castTop.length ? castTop.join(', ') : 'Oyuncu listesi detayda genişler.';
  const recCount = show.recommendations?.results?.length ?? 0;
  const flavor = show.id % 3;

  const intro =
    flavor === 0
      ? `${show.name}, ${year} civarında başlayan seyriyle dizi vitrininde kendine yer bulur; türler (${genres}) tonu kabaca çizer.`
      : flavor === 1
        ? `${show.name} için sezon sayısı (${show.number_of_seasons}) ve bölüm hacmi (${show.number_of_episodes}), izleme planınızı tartmakta belirleyici olabilir.`
        : `${show.name} özetle birlikte okunduğunda, ${genres} etiketleri aynı hikâyenin farklı yüzlerini işaret eder.`;

  return (
    <SeoSurface aria-label="Dizi rehberi metni">
      <div className="space-y-8 md:space-y-10">
        <SeoCard>
          <h2 className="text-xl font-black tracking-tight text-white md:text-2xl">Dizi konusu ve sezon mimarisi</h2>
          <p className="mt-4 text-sm leading-relaxed text-zinc-400 md:text-[15px]">{intro}</p>
          <p className="mt-4 text-sm leading-relaxed text-zinc-400 md:text-[15px]">
            {show.overview
              ? show.overview
              : 'Bu kayıt için özet metni şimdilik sınırlı olabilir; sezon ve kadro bilgileri bağlamı tamamlar.'}
          </p>
          <p className="mt-4 text-sm leading-relaxed text-zinc-400 md:text-[15px]">
            Dizi seçiminde süre bütçesi kritiktir: {show.number_of_seasons} sezon ve {show.number_of_episodes} bölüm, aynı
            merak çizgisini uzun soluklu taşımanızı gerektirir. Bu yüzden özet metnini yalnızca “ne anlatıyor?” sorusu
            için değil, “ne kadar süre taşır?” sorusu için de okumak faydalıdır.
          </p>
        </SeoCard>

        <div className="grid gap-6 md:grid-cols-2 md:gap-7">
          <SeoCard className="md:p-7">
            <h3 className="text-base font-bold text-white md:text-lg">Oyuncular ve yaratıcı iz</h3>
            <p className="mt-3 text-sm leading-relaxed text-zinc-400">
              Öne çıkan isimler: {castLine}. {creator ? `Yaratıcı hattında ${creator.name} görünür.` : 'Yaratıcı bilgisi kayıtta farklı şekillerde yer alabilir.'}{' '}
              Karakter yayılımı sezonlar boyunca değişebilir; bu da diziyi filmden ayıran başlıca farktır.
            </p>
          </SeoCard>
          <SeoCard className="md:p-7">
            <h3 className="text-base font-bold text-white md:text-lg">Tür ve atmosfer</h3>
            <p className="mt-3 text-sm leading-relaxed text-zinc-400">
              Türler: {genres}. Dizilerde tür etiketi bazen sezonlar ilerledikçe kayar: başlangıçta komedi ağırlıklı bir
              ton, ilerleyen bölümlerde dram ağırlığı taşıyabilir. Bu kaymayı özet metni ve fragman bağlantısı ile birlikte
              okumak doğru olur.
            </p>
          </SeoCard>
        </div>

        <SeoCard>
          <h2 className="text-xl font-black tracking-tight text-white md:text-2xl">Kimler için uygun olabilir?</h2>
          <p className="mt-4 text-sm leading-relaxed text-zinc-400 md:text-[15px]">
            {show.status === 'Ended'
              ? 'Dizi tamamlandıysa, maraton izleme planı yapmak daha kolaydır; finalin tonu özetten tam çıkmayabilir.'
              : 'Dizi devam ediyorsa, her hafta yeni bölüm bekleyişi zaman bütçenizi şekillendirir.'}{' '}
            Puan {show.vote_average?.toFixed(1) ?? '—'} / 10 çevresinde toplanmış geri bildirim, örneklem genişledikçe
            daha stabil hale gelir; erken sezonlarda dalgalanmalar normaldir.
          </p>
        </SeoCard>

        <SeoCard>
          <h2 className="text-xl font-black tracking-tight text-white md:text-2xl">Benzer diziler ve keşif köprüleri</h2>
          <p className="mt-4 text-sm leading-relaxed text-zinc-400 md:text-[15px]">
            {recCount > 0
              ? `Benzer diziler bölümünde ${recCount} öneri listelenir; aynı merak çizgisinde kısa bir yan yürüyüş için uygundur.`
              : 'Benzer diziler listesi şu an sınırlı olabilir; tür rehberlerine geçmek çeşitlilik sağlar.'}{' '}
            <Link to="/diziler" className="font-semibold text-amber-200/90 hover:text-red-300 hover:underline">
              Dizi listeleri
            </Link>{' '}
            üzerinden sıralama ve yıl filtreleriyle listenizi daraltabilir; film dünyasına merakınız varsa{' '}
            <Link to="/filmler" className="font-semibold text-amber-200/90 hover:text-red-300 hover:underline">
              film keşfi
            </Link>{' '}
            sayfasına geçebilirsiniz.
          </p>
        </SeoCard>

        <div>
          <h2 className="mb-4 text-xl font-black tracking-tight text-white md:text-2xl">Sıkça sorulan sorular</h2>
          <SeoFaq
            items={[
              {
                q: `${show.name} sezon bilgisi güncel midir?`,
                a: 'TMDB kayıtları topluluk güncellemeleriyle değişebilir. Sezon ve bölüm sayıları o anki kesite aittir.',
              },
              {
                q: 'Dizi detay sayfası yayın sunuyor mu?',
                a: 'Hayır. E-Sinema yalnızca keşif ve bilgilendirme sunar.',
              },
              {
                q: 'Fragman bağlantısı neden görünmeyebilir?',
                a: 'Resmi fragman kaydı bulunmayabilir veya bölgesel kısıtlar etkileyebilir.',
              },
              {
                q: 'Benzer diziler nasıl seçilir?',
                a: 'TMDB öneri uç noktasından gelen liste; yakın tematik çizgileri hedefler.',
              },
            ]}
          />
        </div>

        <SeoCard>
          <h2 className="text-xl font-black tracking-tight text-white md:text-2xl">Kapanış</h2>
          <p className="mt-4 text-sm leading-relaxed text-zinc-400 md:text-[15px]">
            {show.name} için rehber okuması, sezon ritmini ve karakter yayılımını düşünmenize yardım eder. İyi bir dizi
            seçimi çoğu zaman zaman bütçenizi dürüstçe tartmakla başlar; bu sayfa o tartının aracını sade tutmayı hedefler.
          </p>
        </SeoCard>
      </div>
    </SeoSurface>
  );
}
