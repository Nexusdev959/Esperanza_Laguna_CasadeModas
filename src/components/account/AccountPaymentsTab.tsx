"use client";

import { CreditCard } from "lucide-react";

export function AccountPaymentsTab({
  orders,
  getOrderStatusLabel,
}: {
  orders: any[];
  getOrderStatusLabel: (s: string) => string;
}) {
  const allPayments = orders
    .flatMap((o) => (o.payments || []).map((p: any) => ({ ...p, order: o })))
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

  return (
    <div className="animate-fade-in-up">
      <h2 className="text-2xl font-sans font-semibold tracking-tight mb-6 text-[var(--foreground)]">Mis Pagos</h2>
      <div className="space-y-6">
        {allPayments.length === 0 ? (
          <div className="bg-[var(--surface)] border border-[var(--border-color)] rounded-2xl p-6 shadow-sm text-center">
            <CreditCard className="w-10 h-10 mx-auto text-[var(--muted)] mb-3" />
            <p className="text-[var(--muted)] text-sm mb-4">No tienes pagos registrados aún.</p>
          </div>
        ) : (
          allPayments.map((payment: any) => (
            <div key={payment.id} className="bg-[var(--surface)] border border-[var(--border-color)] rounded-2xl p-6 shadow-sm flex flex-col md:flex-row justify-between gap-4 items-start md:items-center">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="font-medium text-[var(--foreground)]">{((Number(payment.amountInCents) || 0) / 100).toLocaleString("es-CO", { style: "currency", currency: "COP" })}</h3>
                  <span className={`px-2 py-0.5 rounded text-xs font-medium border ${payment.status === "APPROVED" ? "bg-emerald-500/10 text-emerald-600 border-emerald-500/20" : payment.status === "PENDING" ? "bg-amber-500/10 text-amber-600 border-amber-500/20" : "bg-red-500/10 text-red-600 border-red-500/20"}`}>
                    {payment.status === "APPROVED" ? "Aprobado" : payment.status === "PENDING" ? "En Revisión" : "Rechazado"}
                  </span>
                </div>
                <p className="text-sm text-[var(--muted)]">Ref: {payment.reference} • {payment.paymentMethod || "Wompi"}</p>
                <p className="text-xs text-[var(--muted)] mt-1">{new Date(payment.createdAt).toLocaleString("es-CO", { dateStyle: "medium", timeStyle: "short" })}</p>
              </div>
              <div className="bg-[var(--background)] p-3 rounded-xl border border-[var(--border-color)] text-sm min-w-[200px]">
                <p className="text-xs font-bold text-[var(--muted)] uppercase mb-1">Relacionado a:</p>
                <p className="font-medium text-[var(--foreground)]">Pedido #{payment.order.id.slice(0, 8).toUpperCase()}</p>
                <p className="text-xs text-primary mt-0.5">Estado actual: {getOrderStatusLabel(payment.order.status)}</p>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
