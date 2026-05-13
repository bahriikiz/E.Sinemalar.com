'use client';

import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import type { ReactNode } from 'react';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, Loader2, RotateCcw, Sparkles } from 'lucide-react';
import { fetchRecommend } from '@/lib/recommend';
import { posterW500 } from '@/lib/media-url';
import { detailHrefByKind } from '@/components/premium/movie-row-utils';

type Media = 'movie' | 'tv' | 'all';
type Era = 'new' | 'recent' | 'classic' | 'any';
type Rating = 'any' | '7' | '8' | '9';
type Mood = 'exciting' | 'light' | 'emotional' | 'mysterious' | 'family' | 'dark' | 'any';

type Answers = {
  media: Media | '';
  genre: string;
  era: Era | '';
  rating: Rating | '';
  mood: Mood | '';
};

type NormalizedItem = {
  id: number;
  media_type: 'movie' | 'tv';
  title: string;
  overview: string;
  poster_path: string | null;
  backdrop_path: string | null;
  vote_average: number;
  release_year: string;
};

const Q1 = [
  { value: 'movie' as const, label: 'Film' },
  { value: 'tv' as const, label: 'Dizi' },
  { value: 'all' as const, label: 'Fark etmez' },
];

const Q2 = [
  { id: '28', label: 'Aksiyon' },
  { id: '35', label: 'Komedi' },
  { id: '18', label: 'Dram' },
  { id: '27', label: 'Korku' },
  { id: '878', label: 'Bilim Kurgu' },
  { id: '10749', label: 'Romantik' },
  { id: '16', label: 'Animasyon' },
  { id: '80', label: 'Suç' },
  { id: '12', label: 'Macera' },
  { id: '10751', label: 'Aile' },
  { id: '53', label: 'Gerilim' },
  { id: '14', label: 'Fantastik' },
];

const Q3 = [
  { value: 'new' as const, label: 'Yeni yapımlar' },
  { value: 'recent' as const, label: 'Son yılların popülerleri' },
  { value: 'classic' as const, label: 'Klasikler' },
  { value: 'any' as const, label: 'Fark etmez' },
];

const Q4 = [
  { value: 'any' as const, label: 'Fark etmez' },
  { value: '7' as const, label: '7+ puan' },
  { value: '8' as const, label: '8+ puan' },
  { value: '9' as const, label: '9+ puan' },
];

const Q5 = [
  { value: 'exciting' as const, label: 'Heyecanlı bir şey' },
  { value: 'light' as const, label: 'Hafif ve eğlenceli' },
  { value: 'emotional' as const, label: 'Duygusal' },
  { value: 'mysterious' as const, label: 'Gizemli' },
  { value: 'family' as const, label: 'Ailece uygun' },
  { value: 'dark' as const, label: 'Karanlık ve gerilimli' },
  { value: 'any' as const, label: 'Fark etmez' },
];

function readAnswers(sp: URLSearchParams): Partial<Answers> {
  const typeParam = (sp.get('type') || sp.get('media') || '').toLowerCase();
  const media: Media | '' =
    typeParam === 'movie' || typeParam === 'tv' || typeParam === 'all' ? (typeParam as Media) : '';
  return {
    media,
    genre: sp.get('genre') || '',
    era: (sp.get('era') as Era) || '',
    rating: (sp.get('rating') as Rating) || '',
    mood: (sp.get('mood') as Mood) || '',
  };
}

export default function NeIzlesemWizard() {
  const navigate = useNavigate();
  const sp = useSearchParams();
  const [step, setStep] = useState(1);
  const [a, setA] = useState<Answers>({ media: '', genre: '', era: '', rating: '', mood: '' });
  const [results, setResults] = useState<NormalizedItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [emptyMsg, setEmptyMsg] = useState<string | null>(null);
  const [page, setPage] = useState(1);

  const syncUrl = useCallback(
    (next: Partial<Answers> & { page?: number }, mode: 'replace' | 'push' = 'replace') => {
      const p = new URLSearchParams();
      const merged = { ...a, ...next };
      if (merged.media) p.set('type', merged.media);
      if (merged.genre) p.set('genre', merged.genre);
      if (merged.era) p.set('era', merged.era);
      if (merged.rating) p.set('rating', merged.rating);
      if (merged.mood) p.set('mood', merged.mood);
      const pg = next.page ?? 1;
      if (pg > 1) p.set('page', String(pg));
      const qs = p.toString();
      const url = qs ? `/ne-izlesem?${qs}` : '/ne-izlesem';
      if (mode === 'push') navigate(url);
      else navigate(url, { replace: true });
    },
    [a, navigate]
  );

  const fetchResults = useCallback(
    async (answers: Answers, nextPage: number) => {
      if (!answers.media || !answers.genre || !answers.era || !answers.rating || !answers.mood) return;
      setLoading(true);
      setEmptyMsg(null);
      try {
        const { results: list, message } = await fetchRecommend({
          type: answers.media,
          genre: answers.genre,
          era: answers.era,
          rating: answers.rating,
          mood: answers.mood,
          page: nextPage,
        });
        setResults(list as NormalizedItem[]);
        setEmptyMsg(list.length === 0 ? message : null);
      } catch {
        setResults([]);
        setEmptyMsg('Öneriler yüklenirken bir sorun oluştu. Biraz sonra tekrar deneyin.');
      } finally {
        setLoading(false);
      }
    },
    []
  );

  const searchKey = useMemo(() => sp.toString(), [sp]);

  useEffect(() => {
    const from = readAnswers(sp);
    if (!(from.media && from.genre && from.era && from.rating && from.mood)) return;
    const full = from as Answers;
    setA(full);
    setStep(6);
    const pg = Math.max(1, parseInt(sp.get('page') || '1', 10) || 1);
    setPage(pg);
    void fetchResults(full, pg);
  }, [searchKey, fetchResults, sp]);

  const progress = useMemo(() => (step <= 5 ? (step / 5) * 100 : 100), [step]);

  const canNext = useMemo(() => {
    if (step === 1) return Boolean(a.media);
    if (step === 2) return Boolean(a.genre);
    if (step === 3) return Boolean(a.era);
    if (step === 4) return Boolean(a.rating);
    if (step === 5) return Boolean(a.mood);
    return false;
  }, [step, a]);

  const onContinue = () => {
    if (!canNext) return;
    if (step < 5) {
      setStep((s) => s + 1);
      return;
    }
    if (step === 5) {
      setStep(6);
      setPage(1);
      syncUrl({ ...a, page: 1 });
      void fetchResults(a as Answers, 1);
    }
  };

  const onBack = () => {
    if (step <= 1) return;
    if (step === 6) {
      setStep(5);
      setResults([]);
      navigate('/ne-izlesem', { replace: true });
      return;
    }
    setStep((s) => s - 1);
  };

  const onReset = () => {
    setStep(1);
    setA({ media: '', genre: '', era: '', rating: '', mood: '' });
    setResults([]);
    setEmptyMsg(null);
    setPage(1);
    navigate('/ne-izlesem', { replace: true });
  };

  const onMore = () => {
    if (!a.media || !a.genre || !a.era || !a.rating || !a.mood) return;
    const np = page + 1;
    setPage(np);
    syncUrl({ ...a, page: np });
    void fetchResults(a as Answers, np);
  };

  const pick = (key: keyof Answers, value: string) => {
    setA((prev) => ({ ...prev, [key]: value }));
  };

  return (
    <div className="min-w-0 px-4 pb-16 pt-6 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-[min(100%,920px)]">
        {step <= 5 && (
          <div className="mb-8">
            <div className="h-1.5 overflow-hidden rounded-full bg-white/[0.08]">
              <div
                className="h-full rounded-full bg-gradient-to-r from-netflix-red to-amber-500 transition-[width] duration-500 ease-out"
                style={{ width: `${progress}%` }}
              />
            </div>
            <p className="mt-2 text-center text-xs text-zinc-500">Adım {Math.min(step, 5)} / 5</p>
          </div>
        )}

        {step === 1 && (
          <QuestionCard title="Bugün ne arıyorsun?" subtitle="Film, dizi veya ikisini birden keşfet.">
            <div className="grid gap-3 sm:grid-cols-3">
              {Q1.map((o) => (
                <OptionTile
                  key={o.value}
                  selected={a.media === o.value}
                  onClick={() => pick('media', o.value)}
                  label={o.label}
                />
              ))}
            </div>
          </QuestionCard>
        )}

        {step === 2 && (
          <QuestionCard title="Hangi tür daha yakın?" subtitle="Listeler TMDB tür etiketleriyle eşlenir.">
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {Q2.map((o) => (
                <OptionTile
                  key={o.id}
                  selected={a.genre === o.id}
                  onClick={() => pick('genre', o.id)}
                  label={o.label}
                />
              ))}
            </div>
          </QuestionCard>
        )}

        {step === 3 && (
          <QuestionCard title="Nasıl bir içerik olsun?" subtitle="Yayın dönemine göre daraltırız.">
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {Q3.map((o) => (
                <OptionTile
                  key={o.value}
                  selected={a.era === o.value}
                  onClick={() => pick('era', o.value)}
                  label={o.label}
                />
              ))}
            </div>
          </QuestionCard>
        )}

        {step === 4 && (
          <QuestionCard title="Puan tercihin?" subtitle="Topluluk puanı için alt eşik.">
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {Q4.map((o) => (
                <OptionTile
                  key={o.value}
                  selected={a.rating === o.value}
                  onClick={() => pick('rating', o.value)}
                  label={o.label}
                />
              ))}
            </div>
          </QuestionCard>
        )}

        {step === 5 && (
          <QuestionCard title="Ruh halin nasıl?" subtitle="Sıralama ve kalite eşiğini ince ayarlarız.">
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {Q5.map((o) => (
                <OptionTile
                  key={o.value}
                  selected={a.mood === o.value}
                  onClick={() => pick('mood', o.value)}
                  label={o.label}
                />
              ))}
            </div>
          </QuestionCard>
        )}

        {step <= 5 && (
          <div className="mt-8 flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={onBack}
              disabled={step === 1}
              className="inline-flex min-h-[48px] items-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-white/[0.08] disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden />
              Geri
            </button>
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={onReset}
                className="inline-flex min-h-[48px] items-center gap-2 rounded-xl border border-zinc-600/60 px-5 py-2.5 text-sm font-semibold text-zinc-300 transition hover:border-zinc-500 hover:text-white"
              >
                <RotateCcw className="h-4 w-4" aria-hidden />
                Filtreleri Sıfırla
              </button>
              {step < 5 ? (
                <button
                  type="button"
                  onClick={onContinue}
                  disabled={!canNext}
                  className="inline-flex min-h-[48px] items-center gap-2 rounded-xl bg-netflix-red px-6 py-2.5 text-sm font-bold text-white shadow-lg shadow-netflix-red/30 transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  Devam Et
                  <ArrowRight className="h-4 w-4" aria-hidden />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={onContinue}
                  disabled={!canNext}
                  className="inline-flex min-h-[48px] items-center gap-2 rounded-xl bg-gradient-to-r from-netflix-red to-red-800 px-6 py-2.5 text-sm font-bold text-white shadow-lg shadow-netflix-red/35 transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <Sparkles className="h-4 w-4" aria-hidden />
                  Önerileri Göster
                </button>
              )}
            </div>
          </div>
        )}

        {step === 6 && (
          <div className="mt-4">
            <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
              <div>
                <h2 className="text-xl font-black text-white sm:text-2xl">Senin için öneriler</h2>
                <p className="mt-1 text-sm text-zinc-500">Seçimlerine göre TMDB keşif verisiyle oluşturuldu.</p>
              </div>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={onBack}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-white/12 bg-white/[0.04] px-4 py-2 text-sm font-semibold text-white hover:bg-white/[0.08]"
                >
                  <ArrowLeft className="h-4 w-4" />
                  Sorulara dön
                </button>
                <button
                  type="button"
                  onClick={onReset}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-zinc-600/50 px-4 py-2 text-sm font-semibold text-zinc-300 hover:text-white"
                >
                  <RotateCcw className="h-4 w-4" />
                  Sıfırla
                </button>
              </div>
            </div>

            {loading && (
              <div className="flex min-h-[200px] flex-col items-center justify-center gap-3 rounded-2xl border border-white/[0.08] bg-zinc-950/40 py-16">
                <Loader2 className="h-10 w-10 animate-spin text-red-400" aria-hidden />
                <p className="text-sm text-zinc-400">Öneriler hazırlanıyor…</p>
              </div>
            )}

            {!loading && emptyMsg && (
              <div className="rounded-2xl border border-amber-500/25 bg-amber-500/10 px-5 py-6 text-center text-sm text-amber-100">
                {emptyMsg}
              </div>
            )}

            {!loading && results.length > 0 && (
              <>
                <div className="grid grid-cols-2 justify-items-center gap-x-3 gap-y-8 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                  {results.map((item, idx) => (
                    <ResultCard key={`${item.media_type}-${item.id}`} item={item} priority={idx < 4} />
                  ))}
                </div>
                <div className="mt-10 flex justify-center">
                  <button
                    type="button"
                    onClick={onMore}
                    disabled={loading}
                    className="inline-flex min-h-[48px] items-center justify-center rounded-2xl border border-red-500/35 bg-red-500/10 px-6 py-3 text-sm font-bold text-red-100 transition hover:bg-red-500/20 disabled:opacity-50"
                  >
                    Seçimlerime Uygun Farklı Öneriler
                  </button>
                </div>
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

function QuestionCard({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle?: string;
  children: ReactNode;
}) {
  return (
    <div className="rounded-2xl border border-white/[0.08] bg-zinc-950/50 p-5 shadow-[0_20px_60px_-40px_rgba(0,0,0,0.9)] ring-1 ring-white/[0.04] sm:p-7">
      <h2 className="text-xl font-black tracking-tight text-white sm:text-2xl">{title}</h2>
      {subtitle && <p className="mt-2 text-sm text-zinc-400">{subtitle}</p>}
      <div className="mt-6">{children}</div>
    </div>
  );
}

function OptionTile({
  label,
  selected,
  onClick,
}: {
  label: string;
  selected: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`min-h-[52px] rounded-xl border px-4 py-3 text-left text-sm font-semibold transition sm:min-h-[56px] sm:text-base ${
        selected
          ? 'border-red-500/50 bg-red-500/15 text-white shadow-[0_0_24px_-8px_rgba(229,9,20,0.35)]'
          : 'border-white/10 bg-black/30 text-zinc-200 hover:border-white/20 hover:bg-white/[0.06]'
      }`}
    >
      {label}
    </button>
  );
}

function ResultCard({ item, priority }: { item: NormalizedItem; priority: boolean }) {
  const href = detailHrefByKind(item.id, item.media_type);
  const poster = posterW500(item.poster_path);
  const typeLabel = item.media_type === 'movie' ? 'Film' : 'Dizi';
  const rating = item.vote_average > 0 ? item.vote_average.toFixed(1) : '—';

  return (
    <article className="group/nir w-full max-w-[228px]">
      <div className="relative overflow-hidden rounded-[18px] border border-white/[0.11] bg-zinc-950/50 shadow-[0_18px_48px_-18px_rgba(0,0,0,0.9)] ring-1 ring-black/50 transition md:rounded-[20px] md:hover:-translate-y-2 md:hover:border-red-500/25 md:hover:shadow-[0_28px_64px_-16px_rgba(0,0,0,0.92),0_0_40px_-12px_rgba(229,9,20,0.2)]">
        <Link to={href} className="block text-left">
          <div className="relative aspect-[2/3] w-full">
            <img
              src={poster}
              alt=""
              className="absolute inset-0 h-full w-full object-cover transition duration-700 ease-out md:group-hover/nir:scale-[1.06]"
              loading={priority ? 'eager' : 'lazy'}
              decoding="async"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black via-black/40 to-black/55" />
            <div className="absolute left-2 top-2 z-[2] rounded-md border border-white/10 bg-black/65 px-2 py-0.5 text-[10px] font-bold text-amber-200">
              ★ {rating}
            </div>
            <div className="absolute right-2 top-2 z-[2] rounded-md border border-white/12 bg-black/60 px-2 py-0.5 text-[9px] font-bold uppercase tracking-wide text-white">
              {typeLabel}
            </div>
            <div className="absolute bottom-0 left-0 right-0 z-[2] p-3">
              <h3 className="line-clamp-2 text-xs font-bold text-white drop-shadow sm:text-sm">{item.title}</h3>
              <p className="mt-1 text-[10px] text-zinc-400">{item.release_year}</p>
            </div>
          </div>
          <div className="border-t border-white/[0.06] bg-black/45 p-3">
            <p className="line-clamp-3 text-[11px] leading-relaxed text-zinc-400">
              {item.overview || 'Özet kısa olabilir.'}
            </p>
            <span className="mt-3 flex min-h-[40px] w-full items-center justify-center rounded-xl bg-netflix-red text-center text-xs font-bold text-white shadow-md shadow-netflix-red/25">
              Detayları İncele
            </span>
          </div>
        </Link>
      </div>
    </article>
  );
}
