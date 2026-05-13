import { memo } from 'react';

type Props = {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
};

function SectionHeaderInner({ eyebrow, title, subtitle, align = 'left' }: Props) {
  const alignCls = align === 'center' ? 'text-center' : 'text-left';

  return (
    <header className={`mb-5 min-w-0 sm:mb-7 md:mb-8 ${alignCls}`}>
      {eyebrow && (
        <p className="mb-1.5 text-[10px] font-semibold uppercase tracking-[0.28em] text-amber-200/75 sm:mb-2 sm:text-[11px] md:text-xs">
          {eyebrow}
        </p>
      )}
      <h2 className="bg-gradient-to-r from-white via-zinc-100 to-zinc-500 bg-clip-text text-xl font-black leading-tight tracking-tight text-transparent sm:text-2xl md:text-3xl md:leading-snug lg:text-[2.1rem]">
        {title}
      </h2>
      {subtitle && (
        <p className="mx-auto mt-2 max-w-2xl text-xs leading-relaxed text-zinc-500 sm:mt-3 sm:text-sm md:text-base">
          {subtitle}
        </p>
      )}
    </header>
  );
}

const SectionHeader = memo(SectionHeaderInner);
export default SectionHeader;
