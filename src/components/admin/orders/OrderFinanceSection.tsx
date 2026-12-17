"use client";

import { PaymentActions } from "@/components/payments/payment-actions";

const formatCurrency = (val: number) =>
  val.toLocaleString("es-CO", { style: "currency", currency: "COP", maximumFractionDigits: 0 });

export function OrderFinanceSection({ order }: { order: any }) {
  const total = Number(order.totalAmount);
  const paid = Number(order.paidAmount);

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-xs font-bold uppercase tracking-widest text-[var(--muted)] mb-3">Resumen Financiero</h3>
        <div className="bg-[var(--background)] p-4 rounded-xl border border-[var(--border-color)] space-y-2">
          <div className="flex justify-between">
            <p className="text-sm text-[var(--muted)]">
              Total de la Orden
              {Number(order.discountAmount) > 0 && (
                <span className="block text-xs text-emerald-600">
                  Cupón {order.couponCode}: -{formatCurrency(Number(order.discountAmount))}
                </span>
              )}
            </p>
            <p className="text-sm font-bold text-[var(--foreground)]">{formatCurrency(total)}</p>
          </div>
          <div className="flex justify-between">
            <p className="text-sm text-[var(--muted)]">Abonado hasta ahora</p>
            <p className="text-sm font-bold text-green-500">{formatCurrency(paid)}</p>
          </div>
          <div className="pt-2 mt-2 border-t border-[var(--border-color)] flex justify-between">
            <p className="text-sm font-semibold text-[var(--foreground)]">Saldo Pendiente</p>
            <p className="text-sm font-bold text-primary">{formatCurrency(total - paid)}</p>
          </div>
        </div>
      </div>

      <PaymentActions
        orderId={order.id}
        clientName={order.contactName || order.user?.name || "Cliente"}
        clientEmail={order.contactEmail || order.user?.email}
        clientPhone={order.contactPhone || order.user?.phone}
        totalAmount={total}
        paidAmount={paid}
        deliveryMethod={order.deliveryMethod}
      />

      {order.payments && order.payments.length > 0 && (
        <div>
          <h3 className="text-xs font-bold uppercase tracking-widest text-[var(--muted)] mb-3">Historial de Pagos</h3>
          <div className="bg-[var(--background)] p-4 rounded-xl border border-[var(--border-color)] space-y-2 max-h-40 overflow-y-auto custom-scrollbar">
            {order.payments.map((p: any) => (
              <div key={p.id} className="flex justify-between items-center text-sm border-b border-[var(--border-color)] pb-2 last:border-0 last:pb-0">
                <div>
                  <span className="font-medium text-[var(--foreground)]">
                    {((p.amountInCents || 0) / 100).toLocaleString("es-CO", { style: "currency", currency: "COP" })}
                  </span>
                  <div className="text-[var(--muted)] text-xs mt-0.5">
                    {new Date(p.createdAt).toLocaleString("es-CO")} - {p.paymentMethod || "Wompi"}
                  </div>
                  <div className="text-[var(--muted)] text-[10px] uppercase">{p.reference}</div>
                </div>
                <span className={`px-2 py-1 rounded text-[10px] font-bold ${p.status === "APPROVED" ? "bg-emerald-500/10 text-emerald-600" : p.status === "PENDING" ? "bg-amber-500/10 text-amber-600" : "bg-red-500/10 text-red-600"}`}>
                  {p.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
