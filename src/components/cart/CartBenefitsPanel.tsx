"use client";

import { Clock, Gift, TrendingDown, Truck } from "lucide-react";
import { formatCOP } from "@/lib/price";

export function CartBenefitsPanel(props: {
  uniforms: number;
  freeShippingMin: number;
  missingForFreeShipping: number;
  deliveryMethod: string;
  hints?: any[];
  gifts?: any[];
  capacity?: { limit: number | null; remaining: number | null };
}) {
  const { uniforms, freeShippingMin, missingForFreeShipping, deliveryMethod, hints, gifts, capacity } = props;
  if (!gifts?.length && !hints?.length && uniforms === 0) return null;

  return (
    <section aria-label="Beneficios de tu pedido" className="space-y-3 p-4 rounded-2xl border border-[#d4af37]/40 bg-[#d4af37]/5">
      {uniforms > 0 && (
        <div>
          <p className="flex items-center gap-2 text-sm font-medium text-[var(--foreground)]">
            <Truck className="w-4 h-4 text-[#b8912b] shrink-0" />
            {missingForFreeShipping === 0
              ? "¡Tu envío nacional por tierra es gratis!"
              : `Te faltan ${missingForFreeShipping} uniforme${missingForFreeShipping === 1 ? "" : "s"} para envío gratis`}
          </p>
          <div
            className="mt-2 h-1.5 rounded-full bg-[var(--border-color)] overflow-hidden"
            role="progressbar"
            aria-label="Avance hacia el envío gratis"
            aria-valuemin={0}
            aria-valuemax={freeShippingMin}
            aria-valuenow={Math.min(uniforms, freeShippingMin)}
          >
            <div className="h-full rounded-full bg-gradient-to-r from-[#d4af37] to-[#1c785f] transition-all duration-700" style={{ width: `${Math.min(100, (uniforms / freeShippingMin) * 100)}%` }} />
          </div>
          {missingForFreeShipping === 0 && deliveryMethod !== "NATIONAL_SHIPPING" && (
            <p className="mt-1 text-xs text-[var(--muted)]">Aplica cuando eliges envío fuera de Medellín.</p>
          )}
        </div>
      )}
      {hints?.map((h) => (
        <p key={`${h.productId}-${h.type}`} className="flex items-start gap-2 text-xs text-[var(--foreground)]">
          {h.type === "PRICE" ? <TrendingDown className="w-4 h-4 text-[#1c785f] shrink-0" /> : <Gift className="w-4 h-4 text-[#b8912b] shrink-0" />}
          <span>Agrega {h.missing} más de <strong>{h.name.trim()}</strong> {h.type === "PRICE" ? `y pagas ${formatCOP(h.price)} c/u` : `y te regalamos ${h.giftName.trim()}`}.</span>
        </p>
      ))}
      {gifts?.map((g) => (
        <p key={g.productId} className="flex items-center gap-2 text-xs font-medium text-emerald-700 dark:text-emerald-400">
          <Gift className="w-4 h-4 shrink-0" /> Incluye de regalo: {g.quantity} × {g.name.trim()}
        </p>
      ))}
      {capacity?.limit != null && capacity.remaining != null && (
        <p className="flex items-center gap-2 text-xs text-[var(--muted)]">
          <Clock className="w-4 h-4 shrink-0" />
          {capacity.remaining === 0 ? "El cupo de confección de este mes está completo." : `Quedan ${capacity.remaining} cupos de confección este mes.`}
        </p>
      )}
    </section>
  );
}
