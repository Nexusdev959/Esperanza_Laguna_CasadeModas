"use client";

import Link from "next/link";
import { TrendingUp, TrendingDown, Package, AlertCircle, Users, DollarSign } from "lucide-react";
import { cop, LOW_STOCK } from "./dashboardStats";

interface DashboardKpiCardsProps {
  today: number;
  change: number | null;
  inWorkshop: number;
  newClients: number;
  lowStock: number;
}

export function DashboardKpiCards({ today, change, inWorkshop, newClients, lowStock }: DashboardKpiCardsProps) {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
      <div className="group relative bg-gradient-to-b from-white to-gray-50/50 dark:from-[#111a17] dark:to-[#0c1311] p-4 sm:p-5 rounded-2xl border border-black/5 dark:border-white/[0.06] hover:border-primary/40 dark:hover:border-[#2ec4a6]/40 transition-all duration-300 shadow-[0_4px_20px_rgba(0,0,0,0.03)] dark:shadow-[0_4px_20px_rgba(0,0,0,0.25)]">
        <div className="flex items-center justify-between mb-3 sm:mb-4">
          <span className="text-[10px] sm:text-xs font-medium text-[var(--muted)] tracking-wide uppercase truncate mr-2">Ventas del Día</span>
          <div className="w-7 h-7 sm:w-9 sm:h-9 shrink-0 rounded-lg sm:rounded-xl bg-primary/10 dark:bg-[#172521] border border-primary/20 dark:border-[#2ec4a6]/20 flex items-center justify-center text-primary dark:text-[#2ec4a6] group-hover:scale-105 transition-transform">
            <DollarSign className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
          </div>
        </div>
        <div className="flex flex-col">
          <span className="text-2xl sm:text-3xl font-sans font-semibold text-[var(--foreground)] tracking-tight tabular-nums">{cop(today)}</span>
          <div className="flex items-center gap-1.5 mt-2 sm:mt-2.5 text-[10px] sm:text-xs text-primary dark:text-[#2ec4a6] font-medium">
            {change === null ? (
              <span className="text-[var(--muted)] font-normal">Sin ventas ayer</span>
            ) : (
              <>
                <div className={`flex items-center px-1.5 py-0.5 rounded-md ${change < 0 ? "bg-red-500/10 text-red-500" : "bg-primary/10 dark:bg-[#2ec4a6]/10"}`}>
                  {change < 0 ? <TrendingDown className="w-2.5 h-2.5 sm:w-3 sm:h-3 mr-1" /> : <TrendingUp className="w-2.5 h-2.5 sm:w-3 sm:h-3 mr-1" />}
                  <span className="tabular-nums">{change > 0 ? "+" : ""}{change}%</span>
                </div>
                <span className="text-[var(--muted)] font-normal hidden sm:inline">vs ayer</span>
              </>
            )}
          </div>
        </div>
      </div>

      <div className="group relative bg-gradient-to-b from-white to-gray-50/50 dark:from-[#111a17] dark:to-[#0c1311] p-4 sm:p-5 rounded-2xl border border-black/5 dark:border-white/[0.06] hover:border-[#d4af37]/40 transition-all duration-300 shadow-[0_4px_20px_rgba(0,0,0,0.03)] dark:shadow-[0_4px_20px_rgba(0,0,0,0.25)]">
        <div className="flex items-center justify-between mb-3 sm:mb-4">
          <span className="text-[10px] sm:text-xs font-medium text-[var(--muted)] tracking-wide uppercase truncate mr-2">Pedidos Taller</span>
          <div className="w-7 h-7 sm:w-9 sm:h-9 shrink-0 rounded-lg sm:rounded-xl bg-amber-50 dark:bg-[#1c1c14] border border-amber-200 dark:border-[#d4af37]/25 flex items-center justify-center text-amber-600 dark:text-[#e2c275] group-hover:scale-105 transition-transform">
            <Package className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
          </div>
        </div>
        <div className="flex flex-col">
          <span className="text-2xl sm:text-3xl font-sans font-semibold text-[var(--foreground)] tracking-tight tabular-nums">{inWorkshop}</span>
          <span className="text-[10px] sm:text-xs text-[var(--muted)] mt-2 sm:mt-2.5 font-normal truncate">En preparación o confección</span>
        </div>
      </div>

      <div className="group relative bg-gradient-to-b from-white to-gray-50/50 dark:from-[#111a17] dark:to-[#0c1311] p-4 sm:p-5 rounded-2xl border border-black/5 dark:border-white/[0.06] hover:border-blue-500/30 dark:hover:border-white/20 transition-all duration-300 shadow-[0_4px_20px_rgba(0,0,0,0.03)] dark:shadow-[0_4px_20px_rgba(0,0,0,0.25)]">
        <div className="flex items-center justify-between mb-3 sm:mb-4">
          <span className="text-[10px] sm:text-xs font-medium text-[var(--muted)] tracking-wide uppercase truncate mr-2">Clientes Nuevos</span>
          <div className="w-7 h-7 sm:w-9 sm:h-9 shrink-0 rounded-lg sm:rounded-xl bg-blue-50 dark:bg-white/[0.04] border border-blue-100 dark:border-white/10 flex items-center justify-center text-blue-500 dark:text-[#c2d1cc] group-hover:scale-105 transition-transform">
            <Users className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
          </div>
        </div>
        <div className="flex flex-col">
          <span className="text-2xl sm:text-3xl font-sans font-semibold text-[var(--foreground)] tracking-tight tabular-nums">{newClients}</span>
          <span className="text-[10px] sm:text-xs text-[var(--muted)] mt-2 sm:mt-2.5 font-normal truncate">Primer pedido esta semana</span>
        </div>
      </div>

      <div className="group relative bg-gradient-to-b from-white to-gray-50/50 dark:from-[#111a17] dark:to-[#0c1311] p-4 sm:p-5 rounded-2xl border border-black/5 dark:border-white/[0.06] hover:border-emerald-500/30 transition-all duration-300 shadow-[0_4px_20px_rgba(0,0,0,0.03)] dark:shadow-[0_4px_20px_rgba(0,0,0,0.25)]">
        <div className="flex items-center justify-between mb-3 sm:mb-4">
          <span className="text-[10px] sm:text-xs font-medium text-[var(--muted)] tracking-wide uppercase truncate mr-2">Alertas Stock</span>
          <div className="w-7 h-7 sm:w-9 sm:h-9 shrink-0 rounded-lg sm:rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-500/20 flex items-center justify-center text-emerald-600 dark:text-emerald-400 group-hover:scale-105 transition-transform">
            <AlertCircle className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
          </div>
        </div>
        <div className="flex flex-col">
          <span className="text-2xl sm:text-3xl font-sans font-semibold text-[var(--foreground)] tracking-tight tabular-nums">{lowStock}</span>
          {lowStock === 0 ? (
            <span className="text-[10px] sm:text-xs text-emerald-600 dark:text-emerald-400/90 mt-2 sm:mt-2.5 font-medium flex items-center gap-1 truncate">
              <span className="w-1.5 h-1.5 shrink-0 rounded-full bg-emerald-500 dark:bg-emerald-400" /> Nivel óptimo
            </span>
          ) : (
            <Link href="/admin/products" className="text-[10px] sm:text-xs text-amber-600 dark:text-amber-400 mt-2 sm:mt-2.5 font-medium flex items-center gap-1 truncate hover:underline">
              <span className="w-1.5 h-1.5 shrink-0 rounded-full bg-amber-500" /> Con {LOW_STOCK} o menos unidades
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
