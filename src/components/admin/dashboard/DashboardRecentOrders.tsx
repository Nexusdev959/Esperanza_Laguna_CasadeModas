"use client";

import Link from "next/link";
import { ChevronRight, Inbox } from "lucide-react";
import { cop, STATUS_LABEL, type Order } from "./dashboardStats";

export function DashboardRecentOrders({ recent }: { recent: Order[] }) {
  return (
    <div className="bg-white dark:bg-[#111a17]/90 border border-black/5 dark:border-white/[0.06] rounded-2xl shadow-sm overflow-hidden mt-6">
      <div className="px-4 sm:px-6 py-3 sm:py-4 border-b border-black/5 dark:border-white/[0.05] flex justify-between items-center bg-black/[0.02] dark:bg-white/[0.01]">
        <div>
          <h3 className="font-sans font-semibold text-base text-[var(--foreground)] tracking-tight">Últimos Pedidos</h3>
          <p className="text-xs text-[var(--muted)] mt-0.5">Transacciones recientes en tienda</p>
        </div>
        <Link href="/admin/orders" className="text-[10px] sm:text-xs text-primary dark:text-[#2ec4a6] hover:text-primary/80 dark:hover:text-[#52e5c7] font-medium inline-flex items-center gap-1 transition-colors">
          Ver todo <ChevronRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-xs text-left min-w-[500px]">
          <thead className="bg-gray-50 dark:bg-[#0b1210]/60 text-[var(--muted)] uppercase tracking-wider font-medium border-b border-black/5 dark:border-white/[0.04]">
            <tr>
              <th className="px-4 sm:px-6 py-2.5 sm:py-3.5">ID Pedido</th>
              <th className="px-4 sm:px-6 py-2.5 sm:py-3.5">Cliente</th>
              <th className="px-4 sm:px-6 py-2.5 sm:py-3.5">Fecha</th>
              <th className="px-4 sm:px-6 py-2.5 sm:py-3.5 text-right">Total</th>
              <th className="px-4 sm:px-6 py-2.5 sm:py-3.5 text-center">Estado</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-black/5 dark:divide-white/[0.04] text-[var(--foreground)]">
            {recent.map((o) => (
              <tr key={o.id}>
                <td className="px-4 sm:px-6 py-3 font-medium">{o.id.slice(0, 8).toUpperCase()}</td>
                <td className="px-4 sm:px-6 py-3">{o.user?.name || o.contactName || "Cliente sin cuenta"}</td>
                <td className="px-4 sm:px-6 py-3 text-[var(--muted)]">{new Date(o.createdAt).toLocaleDateString("es-CO")}</td>
                <td className="px-4 sm:px-6 py-3 text-right tabular-nums">{cop(Number(o.totalAmount))}</td>
                <td className="px-4 sm:px-6 py-3 text-center text-[var(--muted)]">{STATUS_LABEL[o.status] || o.status}</td>
              </tr>
            ))}
            {recent.length === 0 && (
              <tr>
                <td colSpan={5} className="px-4 sm:px-6 py-8 sm:py-12 text-center">
                  <div className="flex flex-col items-center justify-center gap-2.5">
                    <div className="w-10 h-10 rounded-full bg-black/5 dark:bg-white/[0.02] border border-black/10 dark:border-white/[0.06] flex items-center justify-center text-[var(--muted)]">
                      <Inbox className="w-5 h-5" />
                    </div>
                    <p className="text-xs text-[var(--muted)] font-normal">No hay pedidos recientes para mostrar.</p>
                  </div>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
