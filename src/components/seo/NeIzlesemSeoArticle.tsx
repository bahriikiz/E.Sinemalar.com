import { Link } from 'react-router-dom';
import { SeoCard, SeoFaq, SeoSurface } from '@/components/seo/SeoPrimitives';

export default function NeIzlesemSeoArticle() {
  return (
    <SeoSurface aria-label="Bugün ne izlesem rehberi">
      <div className="space-y-8 md:space-y-10">
        <SeoCard>
          <h2 className="text-xl font-black tracking-tight text-white md:text-2xl">
            Bugün ne seçsem sorusunu sakinleştirmek
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-zinc-400 md:text-[15px]">
            &quot;Bugün ne izlesem?&quot; sorusu çoğu zaman yorgunluktan doğar: zihin doludur, seçenek çoktur, karar
            eşiği yükselir. E-Sinema’nın bu alanı, birkaç soruyla tercihlerinizi netleştirip TMDB keşif verisiyle uyumlu
            bir liste sunar; amaç sizi tek bir yapıma kilitlemek değil, merakınızı canlı tutarak karar eşiğini
            düşürmektir. Film önerisi ve dizi önerisi aynı masada durduğunda, tempoyu yan yana tartabilirsiniz: bölüm
            sonu merakı mı, yoksa tek nefeste biten bir anlatı mı? Bu sorunun cevabı kişiseldir; platform yalnızca
            kartların üzerinde yıl, puan ve özet ipuçları bırakır.
          </p>
          <p className="mt-4 text-sm leading-relaxed text-zinc-400 md:text-[15px]">
            Ruh haline göre öneriler düşünülürken üç eksen işe yarar: tempo, ton ve süre. Tempo yüksek bir aksiyon,
            dikkatinizi toplar; yumuşak bir dram ise düşünceyi genişletir. Ton, mizahın sertliği veya gerilimin
            kaynağıyla ilgilidir; süre ise dizi sezonlarının getirdiği zaman maliyetini hatırlatır. Bu üçlüyü birlikte
            okumak, listenin size &quot;uygun olup olmadığını&quot; tartmanızı kolaylaştırır. Sonuçlar tamamen rastgele
            değildir; seçtiğiniz tür, dönem ve puan eşiği keşif sorgusuna yansır. Beğenmediğiniz öğeler için aynı
            filtrelerle farklı sayfa numarasıyla yeniden deneyebilirsiniz.
          </p>
        </SeoCard>

        <SeoCard>
          <h2 className="text-xl font-black tracking-tight text-white md:text-2xl">Bu sayfada ne bulabilirsiniz?</h2>
          <ul className="mt-4 grid gap-3 text-sm leading-relaxed text-zinc-400 md:grid-cols-2 md:text-[15px]">
            <li className="rounded-xl border border-white/[0.06] bg-black/30 px-4 py-3">
              <span className="font-semibold text-zinc-200">Filtreli öneri listesi:</span> film veya dizi tercihi, tür,
              dönem, puan ve ruh haline göre TMDB keşif sonuçlarından oluşturulmuş bir ızgara gösterilir; poster ve özet
              birlikte durur.
            </li>
            <li className="rounded-xl border border-white/[0.06] bg-black/30 px-4 py-3">
              <span className="font-semibold text-zinc-200">Detay köprüsü:</span> beğendiğiniz kartı detay sayfasında
              derinlemesine okuyabilir; oyuncular ve benzer yapımlar bölümüne geçebilirsiniz.
            </li>
            <li className="rounded-xl border border-white/[0.06] bg-black/30 px-4 py-3 md:col-span-2">
              <span className="font-semibold text-zinc-200">Daha fazla öneri:</span> aynı seçimlerle farklı sayfa
              numarasından yeni sonuçlar getirilir; bu da keşfi çeşitlendirirken filtrelerinizi korur.
            </li>
          </ul>
        </SeoCard>

        <div className="grid gap-6 md:grid-cols-3 md:gap-7">
          <SeoCard className="md:p-7">
            <h3 className="text-base font-bold text-white md:text-lg">Zaman bütçesi</h3>
            <p className="mt-3 text-sm leading-relaxed text-zinc-400">
              Bir bölüm mü, iki bölüm mü, yoksa tek film mi? Bu soru, akşamın gerçek uzunluğunu belirler. Dizi kartı
              açıldığında sezon sayısı düşüncenizi şekillendirir; film kartında süre detay sayfasında netleşir. Zaman
              bütçenizi dürüstçe tartmak, hayal kırıklığını azaltır.
            </p>
          </SeoCard>
          <SeoCard className="md:p-7">
            <h3 className="text-base font-bold text-white md:text-lg">Tür tercihi</h3>
            <p className="mt-3 text-sm leading-relaxed text-zinc-400">
              Aynı gün içinde tür değiştirmek normaldir: öğlen komedi, gece dram isteyebilirsiniz. Tür rehberlerinde
              atmosferi ayrı anlatan sayfalar, seçiminizi destekler. Örneğin{' '}
              <Link to="/tur/komedi" className="text-amber-200/90 hover:text-red-300 hover:underline">
                komedi
              </Link>{' '}
              veya{' '}
              <Link to="/tur/dram" className="text-amber-200/90 hover:text-red-300 hover:underline">
                dram
              </Link>{' '}
              başlıklarına göz atmak, kartın tonunu daha iyi okumanıza yardım eder.
            </p>
          </SeoCard>
          <SeoCard className="md:p-7">
            <h3 className="text-base font-bold text-white md:text-lg">Daha sistematik keşif</h3>
            <p className="mt-3 text-sm leading-relaxed text-zinc-400">
              Soru adımlarıyla daraltılmış listeler kararınızı yapılandırır. Bu yüzden{' '}
              <Link to="/filmler" className="text-amber-200/90 hover:text-red-300 hover:underline">
                filmler
              </Link>{' '}
              ve{' '}
              <Link to="/diziler" className="text-amber-200/90 hover:text-red-300 hover:underline">
                diziler
              </Link>{' '}
              sayfalarına geçmek, aynı akşamın ikinci aşamasında işe yarar. Ana sayfa vitrini ise haftanın genel
              gündemini hatırlatır.
            </p>
          </SeoCard>
        </div>

        <SeoCard>
          <h2 className="text-xl font-black tracking-tight text-white md:text-2xl">Öneri alışkanlığı: acele etmeden</h2>
          <p className="mt-4 text-sm leading-relaxed text-zinc-400 md:text-[15px]">
            İyi bir öneri süreci, çoğu zaman yavaşlar. Kartı açar, özetini okur, tonunu tartar, gerekiyorsa detaya
            geçersiniz. Bu adımların her biri, seçiminizi başkasının listesinden çekip kendi merakınıza taşır. E-Sinema,
            bu yavaşlamayı desteklemek için metinleri sade tutar; bağlantılarla derinleşme alanı bırakır. İlk öneri
            ızgarası, bu yavaşlamanın öncesinde küçük bir kıvılcım görevi görür: ilgi uyandırır, zorlamaz.
          </p>
          <p className="mt-4 text-sm leading-relaxed text-zinc-400 md:text-[15px]">
            Bazen en iyi seçim, hiçbir şey seçmemektir: kartlar arasında gezinmek, zihninizi dinlendirir ve ertesi güne
            daha taze bir merak bırakır. Bu da verimli bir keşif davranışıdır; çünkü sinema ve dizi dünyası sabırla daha
            iyi okunur.
          </p>
        </SeoCard>

        <SeoCard>
          <h2 className="text-xl font-black tracking-tight text-white md:text-2xl">Blog ve uzun okuma</h2>
          <p className="mt-4 text-sm leading-relaxed text-zinc-400 md:text-[15px]">
            Filtrelenmiş öneriler hızlı bir başlangıç sunar; uzun okuma isteyenler için{' '}
            <Link to="/blog" className="font-semibold text-amber-200/90 hover:text-red-300 hover:underline">
              blog
            </Link>{' '}
            alanı sinema kültürü ve sezon analizleri üzerine derinleşmeyi hedefler. İki alan birbirinin yerine geçmez;
            birlikte düşünüldüğünde hem oyun hem disiplin dengelenir.
          </p>
        </SeoCard>

        <div>
          <h2 className="mb-4 text-xl font-black tracking-tight text-white md:text-2xl">Sıkça sorulan sorular</h2>
          <SeoFaq
            items={[
              {
                q: 'Öneri listesi her zaman kaliteli midir?',
                a: 'TMDB keşif verisi ve oy sayısı eşikleri kaliteyi yükseltir; buna rağmen kişisel zevkinizle çakışabilir. Bu normaldir ve aynı filtrelerle farklı sayfa veya daha geniş seçimlerle devam edebilirsiniz.',
              },
              {
                q: 'Bu alan bir yayın servisi midir?',
                a: 'Hayır. Kartlar bilgi sunar; oynatıcı veya canlı yayın içermez. Tercih ettiğiniz mecralarda içeriğin bulunup bulunmadığını kendiniz doğrulamanız gerekir.',
              },
              {
                q: 'Neden bazen özet kısa görünür?',
                a: 'TMDB kayıtlarında özet eksik olabilir veya çeviri durumu değişebilir. Bu durumda detay sayfasında daha fazla bağlam bulunabilir.',
              },
              {
                q: 'Film ve dizi kartları nasıl ayrılır?',
                a: 'Kart üzerinde tür etiketi ve başlık formatı film ile dizi için ayrışır; detay bağlantısı doğru sayfaya gider.',
              },
              {
                q: 'Öneriyi paylaşabilir miyim?',
                a: 'Detay sayfasının bağlantısını paylaşmak daha doğrudur; çünkü sabit bir yapıma işaret eder. Rehber sonuçları ise sorgu parametreleriyle paylaşılabilir; böylece aynı filtre setini başkasıyla da karşılaştırabilirsiniz.',
              },
            ]}
          />
        </div>

        <SeoCard>
          <h2 className="text-xl font-black tracking-tight text-white md:text-2xl">Kapanış</h2>
          <p className="mt-4 text-sm leading-relaxed text-zinc-400 md:text-[15px]">
            Bugün ne seçeceğiniz, yalnızca bir başlık meselesi değildir; aynı zamanda tempoyu, süreyi ve tonu bir arada
            düşünme meselesidir. E-Sinema’nın öneri alanı, bu düşünceyi hafifletmek için tasarlanmıştır: kartlar oyun
            sunar, detaylar disiplin sunar, listeler yapı sunar. İyi bir akşam çoğu zaman doğru ritimle başlar; doğru
            ritim ise doğru sorularla bulunur.
          </p>
        </SeoCard>
      </div>
    </SeoSurface>
  );
}
