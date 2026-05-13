import { Link } from 'react-router-dom';
import SiteHelmet from '@/components/seo/SiteHelmet';
import { SeoCard, SeoSurface } from '@/components/seo/SeoPrimitives';

export default function GizlilikPage() {
  return (
    <>
      <SiteHelmet
        title="Gizlilik Politikası | E-Sinema"
        description="E-Sinema’da kişisel verilerin işlenmesi, çerezler ve üçüncü taraf hizmetlerle ilgili sınırların özeti."
        path="/gizlilik-politikasi"
        ogTitle="Gizlilik Politikası | E-Sinema"
      />
      <div className="min-w-0 bg-[#050505] pb-16 pt-10 sm:pt-12">
        <div className="mx-auto max-w-[min(100%,760px)] px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-black tracking-tight text-white sm:text-4xl">Gizlilik Politikası</h1>
          <p className="mt-4 text-sm leading-relaxed text-zinc-400 sm:text-base">
            Bu metin, E-Sinema’nın gizlilik yaklaşımını genel hatlarıyla açıklar. Ayrıntılı hukuki danışmanlık yerine geçmez;
            belirli durumlarda ek bilgi talep edebilirsiniz.
          </p>
        </div>
        <div className="mt-10">
          <SeoSurface>
            <div className="space-y-6">
              <SeoCard>
                <h2 className="text-lg font-bold text-white md:text-xl">Toplanan veriler</h2>
                <p className="mt-3 text-sm leading-relaxed text-zinc-400 md:text-[15px]">
                  Site işleyişi için tarayıcı tarafında teknik günlükler oluşabilir. İletişim formu veya e-posta yoluyla
                  paylaştığınız bilgiler yalnızca talebinizi yanıtlamak amacıyla değerlendirilir; üçüncü taraflara satış
                  amaçlı aktarılmaz.
                </p>
              </SeoCard>
              <SeoCard>
                <h2 className="text-lg font-bold text-white md:text-xl">Çerezler</h2>
                <p className="mt-3 text-sm leading-relaxed text-zinc-400 md:text-[15px]">
                  Oturum ve güvenlik için gerekli çerezler dışında, analitik çerezleri mümkün olduğunca sınırlı tutmayı
                  hedefleriz. Tarayıcı ayarlarınızdan çerez tercihlerinizi yönetebilirsiniz.
                </p>
              </SeoCard>
              <SeoCard>
                <h2 className="text-lg font-bold text-white md:text-xl">Haklarınız</h2>
                <p className="mt-3 text-sm leading-relaxed text-zinc-400 md:text-[15px]">
                  Verinizin düzeltilmesini veya silinmesini talep etmek için{' '}
                  <Link to="/iletisim" className="font-semibold text-amber-200/90 hover:text-red-300 hover:underline">
                    iletişim
                  </Link>{' '}
                  sayfasını kullanabilirsiniz.
                </p>
              </SeoCard>
            </div>
          </SeoSurface>
        </div>
      </div>
    </>
  );
}
