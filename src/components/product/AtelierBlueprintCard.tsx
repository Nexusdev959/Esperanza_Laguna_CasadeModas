'use client';

import { useRef, ReactNode, MouseEvent } from 'react';

interface AtelierBlueprintCardProps {
  children: ReactNode;
  className?: string;
  textileBg?: boolean;
  delayMs?: number;
}

export function AtelierBlueprintCard({
  children,
  className = '',
  textileBg = false,
  delayMs = 0,
}: AtelierBlueprintCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
    el.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      style={{
        animation: `atelierFadeUp 520ms cubic-bezier(0.16, 1, 0.3, 1) ${delayMs}ms both`,
      }}
      className={`group relative overflow-hidden rounded-2xl bg-white/[0.03] border border-white/[0.08] p-3.5 backdrop-blur-md shadow-lg transition-colors duration-300 hover:border-[#B08D57]/40 ${className}`}
    >
      {textileBg && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-25"
          style={{
            backgroundImage:
              'radial-gradient(circle at 1px 1px, rgba(176,141,87,0.22) 1px, transparent 0)',
            backgroundSize: '12px 12px',
          }}
        />
      )}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background:
            'radial-gradient(300px circle at var(--mouse-x, 50%) var(--mouse-y, 50%), rgba(176, 141, 87, 0.14), transparent 70%)',
        }}
      />

      <div className="relative z-10 h-full flex flex-col">{children}</div>
    </div>
  );
}
