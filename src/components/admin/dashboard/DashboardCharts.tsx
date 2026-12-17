"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from "recharts";
import { cop } from "./dashboardStats";

const CustomTooltip = ({ active, payload, label }: any) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-white/95 dark:bg-[#0b1210]/95 backdrop-blur-md border border-black/5 dark:border-[#2ec4a6]/20 px-3.5 py-2 rounded-xl shadow-xl">
      <p className="text-[11px] font-sans font-medium text-black/50 dark:text-white/50 tracking-wider uppercase mb-0.5">{label}</p>
      <p className="text-sm font-sans font-semibold text-primary dark:text-[#2ec4a6] tabular-nums">
        {payload[0].dataKey === "ventas" ? cop(payload[0].value) : `${payload[0].value}%`}
      </p>
    </div>
  );
};

export function DashboardCharts({
  salesData,
  categoryData,
}: {
  salesData: { name: string; ventas: number }[];
  categoryData: { name: string; valor: number }[];
}) {
  const leader = categoryData[0];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div className="bg-white dark:bg-[#111a17]/90 p-4 sm:p-6 rounded-2xl border border-black/5 dark:border-white/[0.06] shadow-sm lg:col-span-2">
        <div className="flex items-center justify-between mb-4 sm:mb-6">
          <div>
            <h3 className="font-sans font-semibold text-base text-[var(--foreground)] tracking-tight">Rendimiento de Ventas</h3>
            <p className="text-xs text-[var(--muted)] mt-0.5">Últimos 7 días de facturación</p>
          </div>
          <Link href="/admin/payments" className="text-xs text-primary dark:text-[#2ec4a6] hover:text-primary/80 dark:hover:text-[#52e5c7] flex items-center gap-1 transition-colors font-medium">
            Ver pagos <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="h-[280px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={salesData} margin={{ top: 10, right: 10, bottom: 0, left: -20 }}>
              <defs>
                <linearGradient id="salesGradientLight" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#1B4332" stopOpacity={0.15} />
                  <stop offset="95%" stopColor="#1B4332" stopOpacity={0.0} />
                </linearGradient>
                <linearGradient id="salesGradientDark" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#2ec4a6" stopOpacity={0.28} />
                  <stop offset="95%" stopColor="#2ec4a6" stopOpacity={0.0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="currentColor" className="text-black/5 dark:text-white/5" vertical={false} />
              <XAxis dataKey="name" stroke="currentColor" className="text-[var(--muted)]" fontSize={11} tickLine={false} axisLine={false} dy={10} />
              <YAxis stroke="currentColor" className="text-[var(--muted)]" fontSize={11} tickLine={false} axisLine={false} width={70} tickFormatter={(val) => (val >= 1000 ? `$${Math.round(val / 1000)}k` : `$${val}`)} />
              <Tooltip content={<CustomTooltip />} />
              <Area type="monotone" dataKey="ventas" stroke="var(--primary)" strokeWidth={2} className="dark:stroke-[#2ec4a6] fill-[url(#salesGradientLight)] dark:fill-[url(#salesGradientDark)]" activeDot={{ r: 5, strokeWidth: 2, className: "fill-primary stroke-white dark:fill-[#2ec4a6] dark:stroke-[#070a09]" }} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="bg-white dark:bg-[#111a17]/90 p-4 sm:p-6 rounded-2xl border border-black/5 dark:border-white/[0.06] shadow-sm flex flex-col justify-between mt-6 lg:mt-0">
        <div>
          <div className="flex items-center justify-between mb-1">
            <h3 className="font-sans font-semibold text-base text-[var(--foreground)] tracking-tight">Por Categoría</h3>
          </div>
          <p className="text-xs text-[var(--muted)] mb-4 sm:mb-6">Distribución porcentual</p>

          <div className="h-[230px] w-full">
            {categoryData.length === 0 ? (
              <p className="h-full flex items-center justify-center text-xs text-[var(--muted)]">Aún no hay productos vendidos.</p>
            ) : (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={categoryData} margin={{ top: 10, right: 10, bottom: 0, left: -20 }}>
                  <defs>
                    <linearGradient id="barGold" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#e2c275" />
                      <stop offset="100%" stopColor="#b89246" />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="currentColor" className="text-black/5 dark:text-white/5" vertical={false} />
                  <XAxis dataKey="name" stroke="currentColor" className="text-[var(--muted)]" fontSize={11} tickLine={false} axisLine={false} dy={10} />
                  <YAxis stroke="currentColor" className="text-[var(--muted)]" fontSize={11} tickLine={false} axisLine={false} tickFormatter={(val) => `${val}%`} />
                  <Tooltip content={<CustomTooltip />} cursor={{ fill: "currentColor", className: "text-black/5 dark:text-white/5" }} />
                  <Bar dataKey="valor" fill="url(#barGold)" radius={[6, 6, 0, 0]} maxBarSize={36} />
                </BarChart>
              </ResponsiveContainer>
            )}
          </div>
        </div>

        {leader && (
          <div className="pt-4 border-t border-black/5 dark:border-white/[0.05] flex justify-between text-xs text-[var(--muted)]">
            <span>Categoría líder: <strong className="text-[var(--foreground)] font-medium">{leader.name} ({leader.valor}%)</strong></span>
          </div>
        )}
      </div>
    </div>
  );
}
