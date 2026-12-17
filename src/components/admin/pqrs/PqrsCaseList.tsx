"use client";

import { Search } from "lucide-react";
import { PQRS_STATUS_STYLES, PQRS_TYPE_LABELS } from "./pqrsHelpers";

export function PqrsStatusBadge({ status }: { status: string }) {
  const cfg = PQRS_STATUS_STYLES[status] || PQRS_STATUS_STYLES.OPEN;
  return (
    <span className={`px-2.5 py-1 border rounded-full text-xs font-medium ${cfg.className}`}>
      {cfg.label}
    </span>
  );
}

interface PqrsCaseListProps {
  cases: any[];
  selectedId?: string;
  filter: string;
  isLoading: boolean;
  onFilterChange: (f: string) => void;
  onSelect: (c: any) => void;
}

export function PqrsCaseList({ cases, selectedId, filter, isLoading, onFilterChange, onSelect }: PqrsCaseListProps) {
  return (
    <div className="lg:col-span-1 bg-[var(--surface)] rounded-2xl border border-[var(--border-color)] shadow-sm flex flex-col overflow-hidden">
      <div className="p-4 border-b border-[var(--border-color)] space-y-4">
        <div className="relative">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[var(--muted)]" />
          <input
            type="text"
            placeholder="Buscar por número de caso..."
            className="w-full pl-9 pr-4 py-2 bg-[var(--background)] border border-[var(--border-color)] rounded-xl text-sm focus:border-primary focus:ring-1 focus:ring-primary outline-none"
          />
        </div>
        <div className="flex gap-2">
          <button onClick={() => onFilterChange("ALL")} className={`flex-1 py-1.5 text-xs font-medium rounded-lg transition-colors ${filter === "ALL" ? "bg-[var(--foreground)] text-[var(--background)]" : "bg-[var(--background)] text-[var(--muted)] border border-[var(--border-color)] hover:text-[var(--foreground)]"}`}>Todos</button>
          <button onClick={() => onFilterChange("OPEN")} className={`flex-1 py-1.5 text-xs font-medium rounded-lg transition-colors ${filter === "OPEN" ? "bg-amber-500 text-white" : "bg-[var(--background)] text-[var(--muted)] border border-[var(--border-color)] hover:text-[var(--foreground)]"}`}>Pendientes</button>
          <button onClick={() => onFilterChange("RESOLVED")} className={`flex-1 py-1.5 text-xs font-medium rounded-lg transition-colors ${filter === "RESOLVED" ? "bg-emerald-500 text-white" : "bg-[var(--background)] text-[var(--muted)] border border-[var(--border-color)] hover:text-[var(--foreground)]"}`}>Resueltos</button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-2 space-y-2">
        {isLoading ? (
          <div className="p-8 text-center text-[var(--muted)] text-sm">Cargando buzón...</div>
        ) : cases.length === 0 ? (
          <div className="p-8 text-center text-[var(--muted)] text-sm">No hay casos en esta categoría.</div>
        ) : (
          cases.map((pqrs) => (
            <button
              key={pqrs.id}
              onClick={() => onSelect(pqrs)}
              className={`w-full text-left p-4 rounded-xl border transition-all ${selectedId === pqrs.id ? "border-primary bg-primary/5 shadow-sm" : "border-[var(--border-color)] hover:border-[var(--foreground)]/30 hover:bg-[var(--background)]"}`}
            >
              <div className="flex justify-between items-start mb-2">
                <span className="text-xs font-bold text-[var(--muted)]">#{pqrs.caseNumber}</span>
                <PqrsStatusBadge status={pqrs.status} />
              </div>
              <h4 className="font-medium text-sm text-[var(--foreground)] mb-1 truncate">
                {PQRS_TYPE_LABELS[pqrs.type] || pqrs.type}
              </h4>
              <p className="text-xs text-[var(--muted)] line-clamp-2 leading-relaxed">{pqrs.description}</p>
              <div className="mt-3 flex items-center justify-between text-[10px] text-[var(--muted)]">
                <span>{new Date(pqrs.createdAt).toLocaleDateString()}</span>
                {pqrs.user?.name && <span>{pqrs.user.name}</span>}
              </div>
            </button>
          ))
        )}
      </div>
    </div>
  );
}
