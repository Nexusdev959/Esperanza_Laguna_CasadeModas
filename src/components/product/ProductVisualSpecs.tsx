'use client';

import {
  BadgeCheck,
  CheckCircle2,
  Clock,
  Frame,
  Layers,
  Palette,
  Ruler,
  ShieldCheck,
} from 'lucide-react';
import { parseProductSpecs, RibbonSpecItem, SpecIconType } from '@/lib/utils/parseProductSpecs';

const ICONS: Record<SpecIconType, typeof Ruler> = {
  pack: Layers,
  delivery: Clock,
  ruler: Ruler,
  palette: Palette,
  frame: Frame,
  shield: ShieldCheck,
  badge: BadgeCheck,
  check: CheckCircle2,
};

function SpecItem({ item }: { item: RibbonSpecItem }) {
  const Icon = ICONS[item.iconType];
  const haloColor = item.accent === 'gold' ? 'bg-[#B08D57]/15' : 'bg-emerald-400/15';
  const iconColor = item.accent === 'gold' ? 'text-[#D4AF37]' : 'text-emerald-400';

  return (
    <div className="group relative flex flex-col items-center text-center">
      {item.tooltip && item.tooltip !== item.value && (
        <div
          role="tooltip"
          className="pointer-events-none invisible opacity-0 group-hover:visible group-hover:opacity-100 transition-all duration-200 absolute bottom-full mb-2 left-1/2 -translate-x-1/2 z-50 w-52 bg-[#0A1F18]/95 backdrop-blur-md border border-[#B08D57]/30 px-3 py-1.5 rounded-lg shadow-xl text-[11px] leading-snug text-stone-200"
        >
          {item.tooltip}
        </div>
      )}

      <div className="relative w-9 h-9 flex items-center justify-center">
        <span
          aria-hidden="true"
          className={`absolute inset-0.5 rounded-full blur-md transition-all duration-500 group-hover:scale-125 opacity-75 ${haloColor}`}
        />
        {item.swatchColor ? (
          <span
            aria-hidden="true"
            className="relative w-7 h-7 rounded-full border border-white/30 shadow-md transition-transform duration-300 group-hover:scale-110"
            style={{
              background: `radial-gradient(circle at 30% 28%, rgba(255,255,255,0.48), transparent 55%), repeating-linear-gradient(45deg, ${item.swatchColor}, ${item.swatchColor} 2px, rgba(0,0,0,0.2) 2px, rgba(0,0,0,0.2) 4px)`,
            }}
          />
        ) : (
          <Icon
            className={`relative w-5 h-5 transition-transform duration-300 group-hover:scale-110 ${iconColor}`}
            strokeWidth={1.6}
            aria-hidden="true"
          />
        )}
      </div>

      <span className="mt-1.5 text-sm font-medium text-stone-100 tracking-tight">
        {item.value}
      </span>
      <span className="mt-0.5 text-[9px] uppercase tracking-[0.18em] text-[#B08D57]/85">
        {item.label}
      </span>
    </div>
  );
}

export function ProductVisualSpecs({ description }: { description: string }) {
  const { specs, narrative } = parseProductSpecs(description);

  if (narrative) {
    return (
      <p className="text-sm text-[var(--muted)] leading-relaxed whitespace-pre-line">
        {narrative}
      </p>
    );
  }

  if (specs.length === 0) return null;

  const row1 = specs.slice(0, 4);
  const row2 = specs.slice(4);

  return (
    <section aria-label="Ficha Técnica de Confección" className="w-full py-3">
      <div className="h-px w-full bg-gradient-to-r from-transparent via-[#B08D57]/30 to-transparent mb-4" />

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-x-3 gap-y-5">
        {row1.map((item, idx) => (
          <SpecItem key={`${item.label}-${idx}`} item={item} />
        ))}
      </div>

      {row2.length > 0 && (
        <>
          <div className="h-px w-full bg-gradient-to-r from-transparent via-[#B08D57]/30 to-transparent my-4" />
          <div
            className={`grid grid-cols-2 gap-x-3 gap-y-5 ${
              row2.length <= 3 ? 'sm:grid-cols-3' : 'sm:grid-cols-4'
            }`}
          >
            {row2.map((item, idx) => (
              <SpecItem key={`${item.label}-${idx + 4}`} item={item} />
            ))}
          </div>
        </>
      )}

      <div className="h-px w-full bg-gradient-to-r from-transparent via-[#B08D57]/30 to-transparent mt-4" />
    </section>
  );
}
