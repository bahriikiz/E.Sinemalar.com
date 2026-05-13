import type { ReactNode } from 'react';

export function SeoSurface({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <section
      className={`border-t border-white/[0.06] bg-[#030303] px-4 py-14 sm:px-6 md:py-20 lg:px-8 ${className ?? ''}`}
    >
      <div className="mx-auto max-w-[min(100%,1120px)] min-w-0">{children}</div>
    </section>
  );
}

export function SeoCard({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <article
      className={`rounded-2xl border border-white/[0.07] bg-zinc-950/45 p-6 shadow-[0_16px_48px_-28px_rgba(0,0,0,0.88)] ring-1 ring-white/[0.03] md:p-8 ${className ?? ''}`}
    >
      {children}
    </article>
  );
}

export function SeoFaq({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="space-y-3">
      {items.map((item, i) => (
        <details
          key={i}
          className="group rounded-2xl border border-white/[0.08] bg-zinc-950/40 open:border-red-500/25 open:shadow-[0_0_0_1px_rgba(229,9,20,0.12)]"
        >
          <summary className="cursor-pointer list-none px-5 py-4 text-sm font-semibold text-white outline-none [&::-webkit-details-marker]:hidden">
            <span className="block pr-8">{item.q}</span>
          </summary>
          <div className="border-t border-white/[0.06] px-5 pb-5 pt-4 text-sm leading-relaxed text-zinc-400">
            {item.a}
          </div>
        </details>
      ))}
    </div>
  );
}
