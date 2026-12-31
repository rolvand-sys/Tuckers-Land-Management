import { Trees } from 'lucide-react';

interface BrandMarkProps {
  size?: 'sm' | 'md' | 'lg';
  variant?: 'dark' | 'light';
}

export function BrandMark({ size = 'md', variant = 'dark' }: BrandMarkProps) {
  const dimensions =
    size === 'sm'
      ? 'w-11 h-11 rounded-md'
      : size === 'lg'
        ? 'w-16 h-16 rounded-lg'
        : 'w-12 h-12 sm:w-14 sm:h-14 rounded-lg';

  const bg =
    variant === 'light'
      ? 'bg-white border-[#D5DFD9] text-[#263F39]'
      : 'bg-[#263F39] border-[#6BC28F]/55 text-white';

  return (
    <span
      className={`inline-flex flex-col items-center justify-center ${dimensions} ${bg} border-2 shadow-sm shrink-0 select-none relative overflow-hidden`}
      aria-hidden="true"
    >
      <Trees
        className={
          size === 'sm'
            ? 'w-3.5 h-3.5 text-[#2E724C]'
            : size === 'lg'
              ? 'w-5 h-5 text-[#2E724C]'
              : 'w-4 h-4 text-[#2E724C]'
        }
      />
      <span
        className={`font-display font-extrabold leading-none tracking-tight ${
          variant === 'light' ? 'text-[#263F39]' : 'text-[#A7D7BA]'
        } ${size === 'sm' ? 'text-[10px]' : size === 'lg' ? 'text-base' : 'text-xs'}`}
      >
        TLM
      </span>
    </span>
  );
}
