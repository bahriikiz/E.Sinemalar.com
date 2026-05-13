import { Link } from 'react-router-dom';

const col = {
  title: 'text-xs font-semibold uppercase tracking-[0.18em] text-zinc-500',
  ul: 'mt-4 space-y-2.5',
  link: 'text-sm text-zinc-400 transition hover:text-red-400',
};

export default function Footer() {
  const y = new Date().getFullYear();

  return (
    <footer className="relative mt-16 border-t border-white/[0.06] bg-[#020202] text-zinc-300">
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-red-600/70 to-transparent"
        aria-hidden
      />
      <div className="mx-auto max-w-[min(100%,1240px)] px-4 pb-10 pt-12 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-white/[0.07] bg-zinc-950/35 p-6 shadow-[0_20px_60px_-40px_rgba(0,0,0,0.9)] ring-1 ring-white/[0.03] sm:p-8 md:p-10">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-4">
              <Link to="/" className="inline-block text-xl font-black tracking-[0.12em] text-white">
                <span className="text-netflix-red">E</span>-SİNEMA
              </Link>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-zinc-500">
                E-Sinema, film ve dizi dünyasını keşfetmek isteyenler için hazırlanmış modern bir sinema rehberi
                platformudur.
              </p>
            </div>

            <div className="grid gap-10 sm:grid-cols-2 lg:col-span-8 lg:grid-cols-4">
              <div>
                <h2 className={col.title}>E-Sinema</h2>
                <ul className={col.ul}>
                  <li>
                    <Link to="/hakkimizda" className={col.link}>
                      Hakkımızda
                    </Link>
                  </li>
                  <li>
                    <Link to="/filmler" className={col.link}>
                      Film Rehberi
                    </Link>
                  </li>
                  <li>
                    <Link to="/diziler" className={col.link}>
                      Dizi Rehberi
                    </Link>
                  </li>
                  <li>
                    <Link to="/ne-izlesem" className={col.link}>
                      Ne İzlesem?
                    </Link>
                  </li>
                </ul>
              </div>

              <div>
                <h2 className={col.title}>Keşfet</h2>
                <ul className={col.ul}>
                  <li>
                    <Link to="/filmler" className={col.link}>
                      Popüler Filmler
                    </Link>
                  </li>
                  <li>
                    <Link to="/diziler" className={col.link}>
                      Popüler Diziler
                    </Link>
                  </li>
                  <li>
                    <Link to="/#featured-carousel" className={col.link}>
                      Haftanın Öne Çıkanları
                    </Link>
                  </li>
                  <li>
                    <Link to="/filmler?sirala=primary_release_date.desc" className={col.link}>
                      Yeni İçerikler
                    </Link>
                  </li>
                </ul>
              </div>

              <div>
                <h2 className={col.title}>Türler</h2>
                <ul className={col.ul}>
                  <li>
                    <Link to="/tur/aksiyon" className={col.link}>
                      Aksiyon
                    </Link>
                  </li>
                  <li>
                    <Link to="/tur/komedi" className={col.link}>
                      Komedi
                    </Link>
                  </li>
                  <li>
                    <Link to="/tur/dram" className={col.link}>
                      Dram
                    </Link>
                  </li>
                  <li>
                    <Link to="/tur/korku" className={col.link}>
                      Korku
                    </Link>
                  </li>
                  <li>
                    <Link to="/tur/bilim-kurgu" className={col.link}>
                      Bilim Kurgu
                    </Link>
                  </li>
                  <li>
                    <Link to="/tur/romantik" className={col.link}>
                      Romantik
                    </Link>
                  </li>
                </ul>
              </div>

              <div>
                <h2 className={col.title}>Bilgilendirme</h2>
                <ul className={col.ul}>
                  <li>
                    <Link to="/gizlilik-politikasi" className={col.link}>
                      Gizlilik Politikası
                    </Link>
                  </li>
                  <li>
                    <Link to="/kullanim-sartlari" className={col.link}>
                      Kullanım Şartları
                    </Link>
                  </li>
                  <li>
                    <Link to="/iletisim" className={col.link}>
                      İletişim
                    </Link>
                  </li>
                  <li>
                    <Link to="/tmdb-bilgilendirme" className={col.link}>
                      TMDB Bilgilendirmesi
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="mt-10 border-t border-white/[0.06] pt-8 text-center text-xs leading-relaxed text-zinc-600 sm:text-sm">
            <p>Bu ürün TMDB API kullanır ancak TMDB tarafından onaylanmamış veya sertifikalandırılmamıştır.</p>
            <p className="mt-3 text-zinc-600">
              © {y} E-Sinema. Tüm hakları saklıdır. Site bir keşif rehberidir; yayın veya oynatma sunmaz.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
