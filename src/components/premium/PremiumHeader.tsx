'use client';

import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';

const links = [
  { label: 'Ana Sayfa', href: '/' },
  { label: 'Filmler', href: '/filmler' },
  { label: 'Diziler', href: '/diziler' },
  { label: 'Ne İzlesem?', href: '/ne-izlesem' },
  { label: 'Blog', href: '/blog' },
];

export default function PremiumHeader() {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const [elevated, setElevated] = useState(false);

  useEffect(() => {
    const onScroll = () => setElevated(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  return (
    <header
      className={`fixed top-0 z-[100] w-full min-w-0 transition-shadow duration-300 ${
        elevated ? 'shadow-[0_12px_40px_-20px_rgba(0,0,0,0.9)]' : ''
      }`}
    >
      <div
        className={`border-b border-white/[0.07] bg-black/60 backdrop-blur-xl backdrop-saturate-150 ${
          elevated ? 'lg:bg-black/65' : ''
        }`}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center gap-2 px-3 sm:px-5 lg:px-8">
          <div className="flex w-[44px] shrink-0 justify-start lg:hidden">
            <button
              type="button"
              className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/12 text-zinc-100 transition active:scale-[0.97] hover:bg-white/10"
              aria-expanded={open}
              aria-controls="mobile-nav-drawer"
              onClick={() => setOpen((o) => !o)}
            >
              {open ? <X className="h-6 w-6" strokeWidth={2} /> : <Menu className="h-6 w-6" strokeWidth={2} />}
              <span className="sr-only">Menüyü {open ? 'kapat' : 'aç'}</span>
            </button>
          </div>

          <div className="flex min-w-0 flex-1 items-center justify-center gap-8 lg:flex-initial lg:justify-start lg:gap-10">
            <Link
              to="/"
              className="shrink-0 text-lg font-black tracking-[0.1em] text-white drop-shadow-sm sm:text-xl lg:text-2xl"
            >
              <span className="text-netflix-red">E</span>
              <span className="text-white">-SİNEMA</span>
            </Link>

            <nav className="hidden items-center gap-6 lg:flex" aria-label="Ana menü">
              {links.map((l) => (
                <Link
                  key={l.href}
                  to={l.href}
                  className={`text-sm font-semibold tracking-wide transition ${
                    pathname === l.href
                      ? 'text-white'
                      : 'text-zinc-400 hover:text-amber-100/90'
                  }`}
                >
                  {l.label}
                </Link>
              ))}
            </nav>
          </div>

          <div className="w-[44px] shrink-0 lg:hidden" aria-hidden />
        </div>

        <div
          className="h-px w-full bg-gradient-to-r from-transparent via-netflix-red to-transparent opacity-90"
          aria-hidden
        />
      </div>

      {open && (
        <>
          <button
            type="button"
            className="fixed inset-0 z-[110] bg-black/70 backdrop-blur-[2px] transition-opacity lg:hidden"
            aria-label="Menüyü kapat"
            onClick={() => setOpen(false)}
          />
          <div
            id="mobile-nav-drawer"
            className="fixed left-0 top-16 z-[120] flex h-[calc(100dvh-4rem)] w-[min(100%,320px)] max-w-[92vw] flex-col border-r border-white/[0.08] bg-[#0a0a0a]/97 py-4 shadow-[16px_0_48px_-12px_rgba(0,0,0,0.85)] backdrop-blur-xl transition-transform duration-300 ease-out supports-[backdrop-filter]:bg-[#0a0a0a]/92 lg:hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Mobil menü"
          >
            <nav className="flex flex-1 flex-col gap-1 overflow-y-auto px-3 pb-6" aria-label="Mobil menü bağlantıları">
              {links.map((l) => (
                <Link
                  key={l.href}
                  to={l.href}
                  className={`min-h-[48px] rounded-xl px-4 py-3 text-base font-semibold leading-snug transition active:bg-white/10 ${
                    pathname === l.href ? 'bg-white/10 text-white' : 'text-zinc-200 hover:bg-white/[0.06]'
                  }`}
                >
                  {l.label}
                </Link>
              ))}
            </nav>
          </div>
        </>
      )}
    </header>
  );
}
