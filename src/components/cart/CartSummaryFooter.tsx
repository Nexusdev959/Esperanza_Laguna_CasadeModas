"use client";

import { Clock, Tag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { addBusinessDays } from "@/store/cart";
import { formatCOP } from "@/lib/price";

export function CartSummaryFooter(props: {
  couponInput: string;
  setCouponInput: (v: string) => void;
  coupon: string;
  setCoupon: (v: string) => void;
  preview: any;
  subtotal: number;
  total: number;
  deliveryMethod: string;
  freeShipping: boolean;
  leadDays: number | null;
  isLot: boolean;
  loading: boolean;
  onCheckout: () => void;
  onQuote: () => void;
}) {
  const { couponInput, setCouponInput, coupon, setCoupon, preview, subtotal, total, deliveryMethod, freeShipping, leadDays, isLot, loading, onCheckout, onQuote } = props;

  return (
    <div className="p-6 border-t border-[var(--border-color)] bg-[var(--background)]/80 backdrop-blur-md shrink-0">
      <div className="space-y-3 mb-6">
        <form className="flex gap-2" onSubmit={(e) => { e.preventDefault(); setCoupon(couponInput.trim().toUpperCase()); }}>
          <label className="relative flex-1">
            <span className="sr-only">Código de descuento</span>
            <Tag className="w-4 h-4 absolute left-2.5 top-1/2 -translate-y-1/2 text-[var(--muted)]" />
            <input value={couponInput} onChange={(e) => setCouponInput(e.target.value)} maxLength={30} placeholder="Código de descuento" className="w-full pl-8 pr-2 py-2 bg-[var(--background)] border border-[var(--border-color)] rounded-xl text-sm uppercase outline-none text-[var(--foreground)] focus:border-primary" />
          </label>
          {coupon ? (
            <button type="button" onClick={() => { setCoupon(""); setCouponInput(""); }} className="px-3 text-xs rounded-xl border border-[var(--border-color)] text-[var(--muted)] hover:text-[var(--foreground)]">Quitar</button>
          ) : (
            <button type="submit" disabled={!couponInput.trim()} className="px-3 text-xs font-medium rounded-xl border border-primary text-primary disabled:opacity-40">Aplicar</button>
          )}
        </form>
        {coupon && preview?.couponError && <p className="text-xs text-red-500" role="alert">{preview.couponError}</p>}
        <div className="flex justify-between text-sm text-[var(--muted)]"><span>Subtotal</span><span>{formatCOP(preview?.subtotal ?? subtotal)}</span></div>
        {!!preview?.discount && (
          <div className="flex justify-between text-sm text-emerald-700 dark:text-emerald-400"><span>Cupón {preview.couponCode}</span><span>-{formatCOP(preview.discount)}</span></div>
        )}
        <div className="flex justify-between text-sm text-[var(--muted)]">
          <span>Envío</span>
          <span>{deliveryMethod === "STORE_PICKUP" ? "Sin costo" : freeShipping ? "Gratis por tierra" : "No incluido"}</span>
        </div>
        {leadDays && (
          <div className="flex items-start gap-2 text-xs text-[var(--muted)]">
            <Clock className="w-3.5 h-3.5 mt-0.5 shrink-0" />
            <span>
              Confección {isLot ? "en lote" : "por unidad"}: ~{leadDays} días hábiles desde el anticipo (aprox.{" "}
              {addBusinessDays(new Date(), leadDays).toLocaleDateString("es-CO", { day: "numeric", month: "short" })}, sin contar festivos).
            </span>
          </div>
        )}
        <div className="border-t border-[var(--border-color)] pt-3 flex justify-between items-center">
          <span className="font-medium text-[var(--foreground)]">Total</span>
          <span className="text-xl font-bold text-[var(--foreground)]">{formatCOP(total)}</span>
        </div>
      </div>

      <div className="flex flex-col gap-3">
        <Button disabled={loading} onClick={onCheckout} variant="primary" className="w-full py-4 text-sm font-medium rounded-xl shadow-lg shadow-primary/20 flex items-center justify-center gap-2">
          {loading ? "Procesando..." : "Comprar Ahora"}
        </Button>
        <Button disabled={loading} onClick={onQuote} variant="outline" className="w-full py-3 text-sm font-medium rounded-xl flex items-center justify-center gap-2 bg-transparent border-[var(--border-color)] hover:bg-[var(--foreground)]/5 transition-colors">
          Generar Cotización Oficial
        </Button>
      </div>
    </div>
  );
}
