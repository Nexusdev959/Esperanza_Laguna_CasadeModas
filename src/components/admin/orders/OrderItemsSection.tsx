"use client";

const INSIGNIA_LABELS: Record<string, string> = {
  COMPLETAS: "Banda y camisa",
  SOLO_BANDA: "Solo banda",
  SOLO_CAMISA: "Solo camisa",
  NINGUNA: "Sin insignias",
};

function WorkshopBadges({ sheet }: { sheet: any }) {
  return (
    <div className="flex flex-wrap gap-1.5 mt-1">
      <span className="px-1.5 py-0.5 rounded bg-[var(--surface)] border border-[var(--border-color)] text-[10px] text-[var(--muted)]">
        Taller: {sheet.estadoConfeccion}
      </span>
      {sheet.requiereBordado && (
        <span className={`px-1.5 py-0.5 rounded text-[10px] font-medium ${sheet.estadoBordado === "listo" ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-400" : "bg-amber-500/15 text-amber-700 dark:text-amber-400"}`}>
          Bordado: {sheet.estadoBordado}
        </span>
      )}
      {sheet.embroideryPhotoUrl && (
        <a href={sheet.embroideryPhotoUrl} target="_blank" rel="noopener noreferrer" className="px-1.5 py-0.5 rounded bg-primary/10 text-primary text-[10px] font-medium hover:underline">
          Ver foto bordado
        </a>
      )}
    </div>
  );
}

export function OrderItemsSection({ order }: { order: any }) {
  return (
    <div>
      <h3 className="text-xs font-bold uppercase tracking-widest text-[var(--muted)] mb-3">Artículos</h3>
      {(order.clubName || order.leadBusinessDays) && (
        <div className="mb-3 flex flex-wrap gap-2 text-xs">
          {order.clubName && <span className="px-2.5 py-1 rounded-full bg-primary/10 text-primary font-medium">Lote · {order.clubName}</span>}
          {order.leadBusinessDays && <span className="px-2.5 py-1 rounded-full bg-[var(--background)] border border-[var(--border-color)] text-[var(--muted)]">Confección ~{order.leadBusinessDays} días hábiles desde el anticipo</span>}
        </div>
      )}
      <div className="space-y-2">
        {order.items?.map((item: any) => {
          const itemSheet = order.workshopSheets?.find((s: any) => s.orderItemId === item.id && s.memberIndex == null);
          return (
            <div key={item.id} className="bg-[var(--background)] p-3 rounded-xl border border-[var(--border-color)]">
              <div className="flex justify-between items-start gap-3">
                <div className="flex flex-col gap-0.5 min-w-0">
                  <span className="text-sm font-medium text-[var(--foreground)]">
                    {item.product?.name || "Producto"}
                    {item.isGift && <span className="ml-2 px-1.5 py-0.5 rounded bg-emerald-500/15 text-emerald-700 dark:text-emerald-400 text-xs">Regalo por cantidad</span>}
                  </span>
                  {item.option && <span className="text-xs text-[var(--muted)]">{item.product?.optionLabel || "Opción"}: <span className="text-[var(--foreground)] font-medium">{item.option}</span></span>}
                  {item.size && <span className="text-xs text-[var(--muted)]">Talla: <span className="text-[var(--foreground)]">{item.size}</span></span>}
                  {item.insignias && <span className="text-xs text-[var(--muted)]">Insignias: <span className={`font-medium ${item.insignias === "COMPLETAS" ? "text-[var(--foreground)]" : "text-amber-600 dark:text-amber-400"}`}>{INSIGNIA_LABELS[item.insignias] ?? item.insignias}</span></span>}
                  {item.personalization && <span className="text-xs text-[var(--muted)]">Nombre: <span className="text-[var(--foreground)] font-medium">{item.personalization}</span></span>}
                  {item.union && <span className="text-xs text-[var(--muted)]">Unión: <span className="text-[var(--foreground)]">{item.union}{item.association ? ` · ${item.association}` : ""}</span></span>}
                  {item.details && <span className="text-xs text-[var(--muted)]">Detalles: <span className="text-[var(--foreground)] whitespace-pre-line">{item.details}</span></span>}
                </div>
                <span className="text-sm font-bold bg-[var(--surface)] border border-[var(--border-color)] px-3 py-1 rounded-md shrink-0">x{item.quantity}</span>
              </div>

              {Array.isArray(item.members) && item.members.length > 0 && (
                <table className="mt-3 w-full text-xs">
                  <thead>
                    <tr className="text-left text-[var(--muted)]">
                      <th className="font-medium py-1 w-6">#</th>
                      <th className="font-medium py-1">Integrante</th>
                      <th className="font-medium py-1 w-12">RH</th>
                      <th className="font-medium py-1 w-14">Talla</th>
                    </tr>
                  </thead>
                  <tbody>
                    {item.members.map((m: any, n: number) => {
                      const sheet = order.workshopSheets?.find((s: any) => s.orderItemId === item.id && s.memberIndex === n);
                      const latestMeasure = item.measurements?.find((r: any) => r.memberIndex === n && r.source === "INTERNA") ?? item.measurements?.find((r: any) => r.memberIndex === n);
                      const measureEntries = latestMeasure?.values ? Object.entries(latestMeasure.values as Record<string, number>) : [];
                      return (
                        <tr key={n} className="border-t border-[var(--border-color)] text-[var(--foreground)]">
                          <td className="py-1.5 text-[var(--muted)] align-top">{n + 1}</td>
                          <td className="py-1.5">
                            <div className="font-medium">{m.name}</div>
                            {sheet && <WorkshopBadges sheet={sheet} />}
                            {measureEntries.length > 0 && (
                              <div className="mt-1 text-[11px] text-[var(--muted)]">
                                Medidas ({latestMeasure.source === "INTERNA" ? "App/Taller" : "Cliente"}):{" "}
                                <span className="text-[var(--foreground)]">{measureEntries.map(([k, v]) => `${k}: ${v} cm`).join(" · ")}</span>
                              </div>
                            )}
                          </td>
                          <td className="py-1.5 align-top">{m.rh}</td>
                          <td className="py-1.5 align-top">{m.size || "—"}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              )}

              {(!Array.isArray(item.members) || item.members.length === 0) && itemSheet && (
                <div className="mt-2 pt-2 border-t border-[var(--border-color)] flex flex-wrap items-center gap-2 text-[11px]">
                  <WorkshopBadges sheet={itemSheet} />
                  {Array.isArray(itemSheet.measurements) && itemSheet.measurements.length > 0 && (
                    <span className="text-[var(--muted)]">
                      Medidas (App): <span className="text-[var(--foreground)]">{itemSheet.measurements.map((m: any) => `${m.bodyZone}: ${m.value}${m.unit}`).join(" · ")}</span>
                    </span>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {order.notes && (
        <div className="mt-3 p-3 rounded-xl border border-amber-500/30 bg-amber-500/10">
          <p className="text-xs font-bold uppercase tracking-widest text-amber-700 dark:text-amber-400 mb-1">Detalles del cliente</p>
          <p className="text-sm text-[var(--foreground)] whitespace-pre-line">{order.notes}</p>
        </div>
      )}
      {order.staffNotes && (
        <div className="mt-3 p-3 rounded-xl border border-primary/30 bg-primary/5">
          <p className="text-xs font-bold uppercase tracking-widest text-primary mb-1">Notas internas del equipo</p>
          <p className="text-sm text-[var(--foreground)] whitespace-pre-line">{order.staffNotes}</p>
        </div>
      )}
    </div>
  );
}
