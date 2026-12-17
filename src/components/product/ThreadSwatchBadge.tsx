'use client';

interface ThreadSwatchBadgeProps {
  name: string;
  hex: string;
}

export function ThreadSwatchBadge({ name, hex }: ThreadSwatchBadgeProps) {
  return (
    <div className="inline-flex items-center gap-2.5 rounded-full bg-black/30 border border-white/10 px-3 py-1.5">
      <span
        aria-hidden="true"
        className="relative w-6 h-6 rounded-full shrink-0 border border-white/30 shadow-inner"
        style={{
          background: `radial-gradient(circle at 30% 28%, rgba(255,255,255,0.45), transparent 55%), repeating-linear-gradient(45deg, ${hex}, ${hex} 2px, rgba(0,0,0,0.18) 2px, rgba(0,0,0,0.18) 4px)`,
        }}
      />
      <div className="flex flex-col leading-none">
        <span className="text-[9px] uppercase tracking-widest text-[#B08D57] font-semibold">
          Hilo Satinado
        </span>
        <span className="text-xs font-medium text-stone-100 mt-0.5">{name}</span>
      </div>
    </div>
  );
}
