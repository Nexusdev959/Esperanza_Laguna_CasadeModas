"use client";

import { useState } from "react";
import useSWR from "swr";
import { Ruler, Sparkles, RefreshCw, Users, Scissors, ExternalLink, Search, Clock } from "lucide-react";
import { api, fetcher } from "@/lib/api";

type FilterTab = "all" | "embroidery" | "clubs" | "orders";

const CONFECTION_STATES = ["Por Cortar", "En Confección", "En Bordado", "Lista para Entrega"];
const EMBROIDERY_STATES = ["pendiente", "en_proceso", "listo"];

export default function AdminTallerPage() {
  const [filter, setFilter] = useState<FilterTab>("all");
  const [search, setSearch] = useState("");
  const { data, isLoading, mutate } = useSWR("/measurements/projects", fetcher);

  const clubs: any[] = data?.clubs ?? [];
  const sheets: any[] = data?.sheets ?? [];
  const measurements: any[] = data?.measurements ?? [];

  const clubMap = new Map(clubs.map((c) => [c.id, c]));
  const measuresBySheet = measurements.reduce<Record<string, any[]>>((acc, m) => {
    (acc[m.sheetId] ||= []).push(m);
    return acc;
  }, {});

  const q = search.trim().toLowerCase();
  const filteredSheets = sheets.filter((s) => {
    if (filter === "embroidery" && !s.requiereBordado) return false;
    if (filter === "clubs" && !s.clubId) return false;
    if (filter === "orders" && !s.orderId) return false;
    if (!q) return true;
    const club = s.clubId ? clubMap.get(s.clubId) : null;
    return (
      (s.orderCode ?? "").toLowerCase().includes(q) ||
      (s.clientName ?? "").toLowerCase().includes(q) ||
      (s.garmentType ?? "").toLowerCase().includes(q) ||
      (club?.nombreClub ?? "").toLowerCase().includes(q)
    );
  });

  const updateSheet = async (sheetId: string, patch: { estadoConfeccion?: string; estadoBordado?: string }) => {
    await api.patch(`/measurements/sheets/${sheetId}`, patch);
    await mutate();
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-serif font-bold text-[var(--foreground)]">Trazabilidad: Taller, Medidas y Bordados</h1>
          <p className="text-xs text-[var(--muted)]">Identificador único compartido entre la Web y la app Medidas</p>
        </div>
        <button
          onClick={() => mutate()}
          className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-primary text-white text-xs font-semibold hover:opacity-90 transition"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${isLoading ? "animate-spin" : ""}`} />
          Actualizar
        </button>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {[
          { label: "Proyectos / Clubes", value: clubs.length, icon: Users },
          { label: "Fichas Activas", value: sheets.length, icon: Scissors },
          { label: "Bordados Pendientes", value: sheets.filter((s) => s.requiereBordado && s.estadoBordado !== "listo").length, icon: Sparkles },
          { label: "Medidas Registradas", value: measurements.length, icon: Ruler },
        ].map((stat) => (
          <div key={stat.label} className="p-4 rounded-2xl bg-[var(--surface)] border border-[var(--border-color)] flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
              <stat.icon className="w-4 h-4" />
            </div>
            <div>
              <p className="text-lg font-bold text-[var(--foreground)]">{stat.value}</p>
              <p className="text-[11px] text-[var(--muted)]">{stat.label}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {[
            { id: "all" as const, label: `Todas (${sheets.length})` },
            { id: "orders" as const, label: `Pedidos Web (${sheets.filter((s) => s.orderId).length})` },
            { id: "embroidery" as const, label: `Bordados (${sheets.filter((s) => s.requiereBordado).length})` },
            { id: "clubs" as const, label: `Clubes (${sheets.filter((s) => s.clubId).length})` },
          ].map((t) => (
            <button
              key={t.id}
              onClick={() => setFilter(t.id)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-medium border transition ${
                filter === t.id
                  ? "bg-primary text-white border-primary"
                  : "bg-[var(--surface)] border-[var(--border-color)] text-[var(--muted)] hover:text-[var(--foreground)]"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="w-3.5 h-3.5 text-[var(--muted)] absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Buscar #ID, cliente o club..."
            className="w-full pl-8 pr-3 py-1.5 rounded-xl bg-[var(--surface)] border border-[var(--border-color)] text-xs outline-none focus:border-primary"
          />
        </div>
      </div>

      {filteredSheets.length === 0 ? (
        <div className="p-8 rounded-2xl bg-[var(--surface)] border border-[var(--border-color)] text-center text-sm text-[var(--muted)]">
          {isLoading ? "Cargando trazabilidad del taller..." : "No hay fichas que coincidan con el filtro."}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3.5">
          {filteredSheets.map((s) => {
            const club = s.clubId ? clubMap.get(s.clubId) : null;
            const recs = measuresBySheet[s.id] ?? [];
            return (
              <div key={s.id} className="p-4 rounded-2xl bg-[var(--surface)] border border-[var(--border-color)] space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="px-2 py-0.5 rounded-md bg-amber-500/15 text-amber-500 text-[11px] font-mono font-bold">
                        {s.orderCode}
                      </span>
                      <span className="text-[10px] text-[var(--muted)]">
                        {s.order ? `Pedido Web · ${s.order.status}` : "Ficha de Taller"}
                      </span>
                    </div>
                    <p className="text-sm font-bold text-[var(--foreground)] truncate mt-1">{s.clientName}</p>
                    <p className="text-xs text-[var(--muted)] truncate">
                      {s.garmentType}{s.rh ? ` · RH ${s.rh}` : ""}{club ? ` · ${club.nombreClub}` : ""}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2 text-[11px]">
                  <div>
                    <label className="block text-[10px] text-[var(--muted)] mb-1">Estado Confección</label>
                    <select
                      value={s.estadoConfeccion}
                      onChange={(e) => updateSheet(s.id, { estadoConfeccion: e.target.value })}
                      className="w-full px-2 py-1 rounded-lg bg-[var(--background)] border border-[var(--border-color)] text-[var(--foreground)] outline-none"
                    >
                      {CONFECTION_STATES.map((st) => (
                        <option key={st} value={st}>{st}</option>
                      ))}
                    </select>
                  </div>
                  {s.requiereBordado && (
                    <div>
                      <label className="block text-[10px] text-[var(--muted)] mb-1">Estado Bordado</label>
                      <select
                        value={s.estadoBordado}
                        onChange={(e) => updateSheet(s.id, { estadoBordado: e.target.value })}
                        className="w-full px-2 py-1 rounded-lg bg-[var(--background)] border border-[var(--border-color)] text-[var(--foreground)] outline-none"
                      >
                        {EMBROIDERY_STATES.map((st) => (
                          <option key={st} value={st}>{st}</option>
                        ))}
                      </select>
                    </div>
                  )}
                </div>

                {s.requiereBordado && (s.detalleBordado || s.embroideryPhotoUrl) && (
                  <div className="p-2.5 rounded-xl bg-[var(--background)] border border-[var(--border-color)] space-y-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-semibold text-amber-500 flex items-center gap-1">
                        <Sparkles className="w-3 h-3" /> Detalle Bordado
                      </span>
                      {s.embroideryPhotoUrl && (
                        <a href={s.embroideryPhotoUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-[10px] text-primary hover:underline">
                          Evidencia <ExternalLink className="w-2.5 h-2.5" />
                        </a>
                      )}
                    </div>
                    {s.detalleBordado && <p className="text-[11px] text-[var(--muted)]">{s.detalleBordado}</p>}
                  </div>
                )}

                {recs.length > 0 && (
                  <div className="space-y-1.5 pt-1 border-t border-[var(--border-color)]">
                    <div className="flex items-center justify-between text-[10px] text-[var(--muted)]">
                      <span>Medidas ({recs.length})</span>
                      <span className="inline-flex items-center gap-1">
                        <Clock className="w-2.5 h-2.5" /> {new Date(s.updatedAt).toLocaleDateString("es-CO")}
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {recs.map((m: any) => (
                        <span key={m.id} className="px-2 py-0.5 rounded-md bg-[var(--background)] border border-[var(--border-color)] text-[10px] text-[var(--foreground)]">
                          {m.bodyZone}: <b>{m.value}{m.unit}</b>
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
