"use client";

import { Users } from "lucide-react";
import { CartItem, ClubMember, INSIGNIA_LABELS, RH_OPTIONS } from "@/store/cart";

export function CartClubMembersForm(props: {
  items: CartItem[];
  isLot: boolean;
  clubName: string;
  setClubName: (v: string) => void;
  completeRows: number;
  totalRows: number;
  updateMember: (itemId: string, index: number, patch: Partial<ClubMember>) => void;
}) {
  const { items, isLot, clubName, setClubName, completeRows, totalRows, updateMember } = props;

  return (
    <section aria-labelledby="club-list-title" className="space-y-3 p-4 rounded-2xl border border-primary/30 bg-primary/5">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-start gap-2">
          <Users className="w-4 h-4 mt-0.5 text-primary shrink-0" />
          <div>
            <h3 id="club-list-title" className="text-sm font-semibold text-[var(--foreground)]">{isLot ? "Lista del club" : "¿Quién usará cada uniforme?"}</h3>
            <p className="text-xs text-[var(--muted)]">{isLot ? "Pedido por lote: anota quién usará cada uniforme." : "El nombre y el RH van bordados en las insignias."}</p>
          </div>
        </div>
        <span className={`shrink-0 text-[11px] font-medium px-2 py-0.5 rounded-full ${completeRows === totalRows ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-400" : "bg-[var(--background)] text-[var(--muted)] border border-[var(--border-color)]"}`}>
          {completeRows}/{totalRows}
        </span>
      </div>

      {isLot && (
        <input
          type="text"
          value={clubName}
          onChange={(e) => setClubName(e.target.value)}
          maxLength={120}
          placeholder="Nombre del club"
          aria-label="Nombre del club"
          className="w-full p-2 bg-[var(--background)] border border-[var(--border-color)] rounded-xl text-sm outline-none text-[var(--foreground)] focus:border-primary transition-colors"
        />
      )}

      {items.filter((i) => i.isUniform).map((item) => (
        <div key={item.id} className="space-y-1.5">
          <p className="text-xs font-medium text-[var(--foreground)]">
            {item.name.trim()}
            <span className="font-normal text-[var(--muted)]">
              {item.size ? ` · Talla ${item.size}` : ""}
              {item.insignias && item.insignias !== "COMPLETAS" ? ` · ${INSIGNIA_LABELS[item.insignias]}` : ""}
            </span>
          </p>
          {(item.members ?? []).map((m, n) => {
            const needsSize = !item.size && (item.sizes?.length ?? 0) > 0;
            return (
              <div key={n} className={`grid gap-1.5 items-center ${needsSize ? "grid-cols-[1.25rem_1fr_4.5rem_4.5rem]" : "grid-cols-[1.25rem_1fr_4.5rem]"}`}>
                <span className="text-[11px] text-[var(--muted)] text-right">{n + 1}</span>
                <input type="text" value={m.name} onChange={(e) => updateMember(item.id, n, { name: e.target.value })} maxLength={80} placeholder="Nombre completo" aria-label={`Nombre del integrante ${n + 1} de ${item.name}`} className="min-w-0 p-1.5 bg-[var(--background)] border border-[var(--border-color)] rounded-lg text-xs outline-none text-[var(--foreground)] focus:border-primary" />
                <select value={m.rh} onChange={(e) => updateMember(item.id, n, { rh: e.target.value })} aria-label={`RH del integrante ${n + 1}`} className="p-1.5 bg-[var(--background)] border border-[var(--border-color)] rounded-lg text-xs outline-none text-[var(--foreground)] focus:border-primary">
                  <option value="">RH</option>
                  {RH_OPTIONS.map((rh) => <option key={rh} value={rh}>{rh}</option>)}
                </select>
                {needsSize && (
                  <select value={m.size ?? ""} onChange={(e) => updateMember(item.id, n, { size: e.target.value })} aria-label={`Talla del integrante ${n + 1}`} className="p-1.5 bg-[var(--background)] border border-[var(--border-color)] rounded-lg text-xs outline-none text-[var(--foreground)] focus:border-primary">
                    <option value="">Talla</option>
                    {item.sizes!.map((sz) => <option key={sz} value={sz}>{sz}</option>)}
                  </select>
                )}
              </div>
            );
          })}
        </div>
      ))}
    </section>
  );
}
