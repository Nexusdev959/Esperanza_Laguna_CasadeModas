"use client";

import { MessageCircle } from "lucide-react";

const DELIVERY_LABELS: Record<string, string> = {
  NATIONAL_SHIPPING: "Envío nacional (transportadora)",
  MEDELLIN_DELIVERY: "Domicilio en Medellín (costo aparte)",
  STORE_PICKUP: "Recoge en tienda con el código",
};

export function OrderClientSection({
  order,
  onAskReviewWhatsApp,
}: {
  order: any;
  onAskReviewWhatsApp: () => void;
}) {
  const canAskReview = order.status === "SHIPPED" || order.status === "DELIVERED";

  return (
    <div>
      <h3 className="text-xs font-bold uppercase tracking-widest text-[var(--muted)] mb-3">Datos del Cliente</h3>
      <div className="bg-[var(--background)] p-4 rounded-xl border border-[var(--border-color)] space-y-2">
        <p className="text-sm text-[var(--foreground)]">
          <span className="font-semibold">Nombre:</span> {order.user?.name || order.contactName || "Cliente sin cuenta"}
          {!order.userId && <span className="ml-2 text-xs text-amber-600 dark:text-amber-400">(sin cuenta)</span>}
        </p>
        <p className="text-sm text-[var(--foreground)]">
          <span className="font-semibold">Teléfono:</span> {order.contactPhone || order.user?.phone || "No registrado"}
        </p>
        {(order.contactEmail || order.user?.email) && (
          <p className="text-sm text-[var(--foreground)]">
            <span className="font-semibold">Correo:</span> {order.contactEmail || order.user?.email}
          </p>
        )}
        <p className="text-sm text-[var(--foreground)]">
          <span className="font-semibold">Entrega:</span> {DELIVERY_LABELS[order.deliveryMethod] || "No indicada"}
        </p>
        {order.freeShipping && (
          <p className="text-sm font-semibold text-emerald-600">
            Flete a cargo de la tienda: enviar por tierra (10+ uniformes)
          </p>
        )}
        {order.shippingAddress && (
          <p className="text-sm text-[var(--foreground)]">
            <span className="font-semibold">Dirección:</span> {order.shippingAddress}
          </p>
        )}
        <p className="text-sm text-[var(--foreground)]">
          <span className="font-semibold">Club:</span> {order.clubName || order.user?.club || "Sin club"}
        </p>
        <p className="text-sm text-[var(--foreground)]">
          <span className="font-semibold">Fecha:</span> {new Date(order.createdAt).toLocaleDateString()}
        </p>
        <p className="text-sm text-[var(--foreground)]">
          <span className="font-semibold">Estado Actual:</span> {order.status}
        </p>
        {canAskReview && (
          <button
            type="button"
            onClick={onAskReviewWhatsApp}
            className="mt-2 inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border border-[#25D366]/50 text-xs font-medium text-[var(--foreground)] hover:bg-[#25D366]/10 transition-colors"
          >
            <MessageCircle className="w-3.5 h-3.5 text-[#25D366]" /> Pedir reseña por WhatsApp
          </button>
        )}
      </div>
    </div>
  );
}
