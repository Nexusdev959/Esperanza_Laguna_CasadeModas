"use client";

import Image from "next/image";
import { ShieldCheck } from "lucide-react";
import { cldImage } from "@/lib/cloudinary";

const FALLBACK = "https://images.unsplash.com/photo-1539533113208-f6df8cc8b543?w=100&q=80";

export function CheckoutOrderSummary({
  order,
  storeAddress,
  totalAmount,
  alreadyPaid,
  remaining,
}: {
  order: any;
  storeAddress: string;
  totalAmount: number;
  alreadyPaid: number;
  remaining: number;
}) {
  return (
    <div className="space-y-6">
      <div className="bg-[var(--surface)] border border-[var(--border-color)] rounded-3xl p-8 shadow-sm">
        <h2 className="text-2xl font-serif text-[var(--foreground)] mb-6">Resumen del Pedido</h2>
        <div className="space-y-4 mb-6 pb-6 border-b border-[var(--border-color)]">
          {order.items?.map((item: any) => (
            <div key={item.id} className="flex justify-between items-center">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 bg-[var(--background)] rounded-lg overflow-hidden border border-[var(--border-color)]">
                  <Image src={cldImage(item.product?.images?.[0] || FALLBACK, 200) || FALLBACK} width={64} height={64} sizes="64px" className="w-full h-full object-cover" alt={`${item.product?.name || "Producto"} en Medellín - Esperanza Laguna`} />
                </div>
                <div>
                  <p className="font-medium text-[var(--foreground)] text-sm">
                    {item.product?.name || "Producto"}
                    {item.isGift && <span className="ml-2 text-xs font-semibold text-emerald-600">Regalo</span>}
                  </p>
                  <p className="text-[var(--muted)] text-xs">Cant: {item.quantity}</p>
                </div>
              </div>
              <p className="font-medium text-[var(--foreground)] text-sm">
                {item.isGift ? "Gratis" : (item.price * item.quantity).toLocaleString("es-CO", { style: "currency", currency: "COP" })}
              </p>
            </div>
          ))}
        </div>

        <div className="space-y-3 text-sm">
          {Number(order.discountAmount) > 0 && (
            <div className="flex justify-between text-emerald-600">
              <span>Cupón {order.couponCode} (ya descontado)</span>
              <span>- {Number(order.discountAmount).toLocaleString("es-CO", { style: "currency", currency: "COP" })}</span>
            </div>
          )}
          <div className="flex justify-between text-[var(--muted)]"><span>Subtotal de productos</span><span>{totalAmount.toLocaleString("es-CO", { style: "currency", currency: "COP" })}</span></div>
          <div className="flex justify-between text-[var(--muted)]"><span>Abonos anteriores</span><span className="text-emerald-500">- {alreadyPaid.toLocaleString("es-CO", { style: "currency", currency: "COP" })}</span></div>
          <div className="flex justify-between text-[var(--foreground)] font-bold pt-3 border-t border-[var(--border-color)] text-lg">
            <span>Saldo Pendiente</span><span>{remaining.toLocaleString("es-CO", { style: "currency", currency: "COP" })}</span>
          </div>
        </div>
      </div>

      <div className="bg-[var(--surface)] border border-[var(--border-color)] rounded-2xl p-6 space-y-3">
        <div className="flex items-center justify-between gap-4">
          <span className="text-sm text-[var(--muted)]">Código del pedido</span>
          <span className="font-mono text-lg font-bold tracking-widest text-[var(--foreground)]">{order.id.slice(0, 8).toUpperCase()}</span>
        </div>
        {order.deliveryMethod === "STORE_PICKUP" && (
          <p className="text-sm text-[var(--foreground)]"><span className="font-semibold">Recoges en tienda</span>{storeAddress && <> en <span className="font-medium">{storeAddress}</span></>}. Presenta este código cuando te avisemos.</p>
        )}
        {order.deliveryMethod === "MEDELLIN_DELIVERY" && (
          <p className="text-sm text-[var(--muted)]">Domicilio en Medellín: corre por tu cuenta. Lo cobra la plataforma de domicilios al momento de la entrega.</p>
        )}
        {order.deliveryMethod === "NATIONAL_SHIPPING" && (
          <p className="text-sm text-[var(--muted)]">{order.freeShipping ? <><span className="font-semibold text-emerald-600">Envío gratis por tierra:</span> con 10 o más uniformes el flete lo asume la tienda.</> : "Envío por transportadora: corre por tu cuenta; te enviaremos la guía cuando despachemos."}</p>
        )}
        {order.leadBusinessDays && <p className="text-sm text-[var(--foreground)]"><span className="font-semibold">Confección:</span> ~{order.leadBusinessDays} días hábiles desde el pago del anticipo.</p>}
        {order.status === "PENDING_ADVANCE" && order.items?.some((i: any) => i.isUniform) && (
          <p className="text-sm text-amber-700 dark:text-amber-400">
            Paga el anticipo antes del <strong>{new Date(new Date(order.createdAt).getTime() + 48 * 3600_000).toLocaleString("es-CO", { dateStyle: "medium", timeStyle: "short", timeZone: "America/Bogota" })}</strong> para asegurar tu cupo.
          </p>
        )}
        <p className="text-xs text-[var(--muted)]">Guárdalo: con él puedes consultar tu pedido en Rastrear.</p>
      </div>

      <div className="bg-black/5 dark:bg-white/5 border border-[var(--border-color)] rounded-2xl p-6 flex items-start gap-4">
        <ShieldCheck className="w-8 h-8 text-emerald-500 shrink-0" />
        <div>
          <h4 className="font-medium text-[var(--foreground)] mb-1">Pago 100% Seguro</h4>
          <p className="text-xs text-[var(--muted)] leading-relaxed">Tus datos de pago están encriptados y procesados de manera segura a través de Wompi (Bancolombia).</p>
        </div>
      </div>
    </div>
  );
}
