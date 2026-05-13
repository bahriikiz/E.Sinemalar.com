'use client';

import { Link } from 'react-router-dom';
import { memo, useCallback } from 'react';
import { Clapperboard, Sparkles } from 'lucide-react';

function scrollToSection(id: string) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function FloatingActionButtonsInner() {
  const onPopular = useCallback(() => scrollToSection('row-haftanin-filmler'), []);

  return (
    <div
      className="pointer-events-none fixed bottom-5 right-4 z-[90] flex max-w-[calc(100vw-2rem)] flex-col items-end gap-3 sm:bottom-8 sm:right-6"
      aria-label="Hızlı erişim"
    >
      <button
        type="button"
        onClick={onPopular}
        className="pointer-events-auto flex items-center gap-2 rounded-2xl border border-red-500/30 bg-gradient-to-br from-netflix-red to-red-800 px-4 py-3 text-left text-xs font-bold text-white shadow-[0_12px_40px_-8px_rgba(229,9,20,0.55)] transition hover:brightness-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-300 focus-visible:ring-offset-2 focus-visible:ring-offset-[#080808] sm:text-sm"
      >
        <Clapperboard className="h-5 w-5 shrink-0 opacity-90" aria-hidden />
        <span className="max-w-[10.5rem] leading-tight sm:max-w-[12rem]">
          Haftanın Popülerleri
        </span>
      </button>

      <Link
        href="/ne-izlesem"
        className="pointer-events-auto flex items-center gap-2 rounded-2xl border border-amber-400/35 bg-gradient-to-br from-amber-600/90 to-netflix-red px-4 py-3 text-left text-xs font-bold text-white shadow-[0_12px_40px_-8px_rgba(0,0,0,0.65)] transition hover:brightness-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-200 focus-visible:ring-offset-2 focus-visible:ring-offset-[#080808] sm:text-sm"
      >
        <Sparkles className="h-5 w-5 shrink-0 opacity-90" aria-hidden />
        <span className="max-w-[10.5rem] leading-tight sm:max-w-[12rem]">Ne İzlesem?</span>
      </Link>
    </div>
  );
}

const FloatingActionButtons = memo(FloatingActionButtonsInner);
export default FloatingActionButtons;
