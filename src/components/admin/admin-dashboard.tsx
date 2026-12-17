"use client";

import useSWR from "swr";
import { fetcher } from "@/lib/api";
import { dashboardStats, type Order, type Product } from "./dashboard/dashboardStats";
import { DashboardKpiCards } from "./dashboard/DashboardKpiCards";
import { DashboardCharts } from "./dashboard/DashboardCharts";
import { DashboardRecentOrders } from "./dashboard/DashboardRecentOrders";

export { dashboardStats };

export function AdminDashboard() {
  const orders = useSWR<Order[]>("/orders", fetcher, { refreshInterval: 60_000 });
  const products = useSWR<Product[]>("/products", fetcher, { refreshInterval: 300_000 });
  const s = dashboardStats(orders.data ?? [], products.data ?? []);

  return (
    <div className="space-y-7 animate-in fade-in duration-500 font-sans pb-10">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-black/5 dark:border-white/[0.05] pb-5">
        <div>
          <h1 className="text-2xl font-sans font-semibold tracking-tight sm:text-3xl text-[var(--foreground)] tracking-tight">
            Resumen de Tienda
          </h1>
          <p className="text-xs sm:text-sm text-[var(--muted)] font-normal mt-1">
            Monitorea ventas en taller, estado de pedidos e inventario artesanal.
          </p>
        </div>

        <div className="flex items-center gap-2 self-start sm:self-auto px-3 py-1.5 rounded-full bg-emerald-50 dark:bg-[#111a17] border border-emerald-200 dark:border-[#2ec4a6]/20 text-[11px] text-emerald-700 dark:text-[#2ec4a6] font-medium tracking-wide">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 dark:bg-[#2ec4a6] animate-pulse" />
          {orders.error ? "No se pudieron cargar los datos" : "Se actualiza cada minuto"}
        </div>
      </div>

      <DashboardKpiCards
        today={s.today}
        change={s.change}
        inWorkshop={s.inWorkshop}
        newClients={s.newClients}
        lowStock={s.lowStock}
      />

      <DashboardCharts salesData={s.salesData} categoryData={s.categoryData} />

      <DashboardRecentOrders recent={s.recent} />
    </div>
  );
}
