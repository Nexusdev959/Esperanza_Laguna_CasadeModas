"use client";

import { ClipboardPlus, Copy, Fingerprint, User } from "lucide-react";
import { formatCOP } from "@/lib/price";
import { botPaused, hasPhone, ORDER_STATUS, type Chat, type ChatOrder } from "./chatUtils";

interface ChatClientPanelProps {
  contact: Chat;
  orders: ChatOrder[];
  notesDraft: string | null;
  onNotesDraftChange: (v: string | null) => void;
  onSaveNotes: (notes: string) => Promise<void>;
  onNotesToOrder: (orderId: string) => void;
  onNotify: (msg: string, type: "success" | "error") => void;
}

export function ChatClientPanel({
  contact,
  orders,
  notesDraft,
  onNotesDraftChange,
  onSaveNotes,
  onNotesToOrder,
  onNotify,
}: ChatClientPanelProps) {
  return (
    <div className="hidden xl:flex bg-[var(--surface)] rounded-2xl border border-[var(--border-color)] shadow-sm flex-col overflow-y-auto p-5 space-y-6">
      <div>
        <h3 className="text-xs font-bold uppercase tracking-wider text-[var(--muted)] mb-2 flex items-center gap-1.5">
          <Fingerprint className="w-3.5 h-3.5" /> Interacción
        </h3>
        {contact.interactionId ? (
          <div className="text-sm space-y-0.5">
            <div className="flex items-center gap-2">
              <code className="font-mono font-semibold text-[var(--foreground)]">{contact.interactionId}</code>
              <button
                type="button"
                onClick={() =>
                  navigator.clipboard.writeText(contact.interactionId!).then(
                    () => onNotify("ID de interacción copiado", "success"),
                    () => onNotify("No se pudo copiar", "error"),
                  )
                }
                aria-label="Copiar ID de interacción"
                className="p-1 rounded text-[var(--muted)] hover:text-primary"
              >
                <Copy className="w-3.5 h-3.5" />
              </button>
            </div>
            {contact.interactionStartedAt && (
              <p className="text-xs text-[var(--muted)]">
                Inició {new Date(contact.interactionStartedAt).toLocaleString("es-CO", { dateStyle: "short", timeStyle: "short" })}
              </p>
            )}
            <p className="text-xs text-[var(--muted)]">{botPaused(contact) ? "Atención manual (asesora)" : "Atiende el bot"}</p>
          </div>
        ) : (
          <p className="text-sm text-[var(--muted)]">Se asigna con el próximo mensaje del cliente.</p>
        )}
      </div>

      <div>
        <h3 className="text-xs font-bold uppercase tracking-wider text-[var(--muted)] mb-2 flex items-center gap-1.5">
          <User className="w-3.5 h-3.5" /> Cliente
        </h3>
        {contact.user ? (
          <div className="text-sm">
            <p className="font-medium text-[var(--foreground)]">{contact.user.name}</p>
            <p className="text-[var(--muted)] break-all">{contact.user.email}</p>
          </div>
        ) : (
          <p className="text-sm text-[var(--muted)]">
            {hasPhone(contact)
              ? "Este número no está vinculado a ninguna cuenta."
              : "Llegó sin número de teléfono (usa nombre de usuario de WhatsApp): no se puede vincular a una cuenta."}
          </p>
        )}
      </div>

      <div>
        <h3 className="text-xs font-bold uppercase tracking-wider text-[var(--muted)] mb-2">Pedidos</h3>
        {orders.length === 0 ? (
          <p className="text-sm text-[var(--muted)]">Sin pedidos.</p>
        ) : (
          <ul className="space-y-2">
            {orders.map((o) => (
              <li key={o.id} className="p-3 rounded-xl border border-[var(--border-color)] text-xs space-y-1">
                <div className="flex justify-between">
                  <span className="font-bold text-[var(--foreground)]">#{o.id.slice(0, 8).toUpperCase()}</span>
                  <span className="text-[var(--muted)]">{new Date(o.createdAt).toLocaleDateString("es-CO")}</span>
                </div>
                <p className="text-[var(--muted)]">{ORDER_STATUS[o.status] ?? o.status}</p>
                <p className="text-[var(--foreground)]">{formatCOP(Number(o.paidAmount))} de {formatCOP(Number(o.totalAmount))}</p>
                {o.staffNotes && <p className="text-[var(--muted)] italic">Tiene notas internas</p>}
                {(notesDraft ?? contact.notes ?? "").trim() && (
                  <button
                    type="button"
                    onClick={() => onNotesToOrder(o.id)}
                    className="mt-1 flex items-center gap-1 text-primary hover:underline"
                  >
                    <ClipboardPlus className="w-3.5 h-3.5" /> Pasar notas a este pedido
                  </button>
                )}
              </li>
            ))}
          </ul>
        )}
      </div>

      <div>
        <h3 className="text-xs font-bold uppercase tracking-wider text-[var(--muted)] mb-2">Notas internas</h3>
        <textarea
          value={notesDraft ?? contact.notes ?? ""}
          onChange={(e) => onNotesDraftChange(e.target.value)}
          onBlur={() => {
            if (notesDraft !== null && notesDraft !== (contact.notes ?? "")) {
              onSaveNotes(notesDraft).then(() => onNotesDraftChange(null));
            }
          }}
          placeholder="Solo las ve el equipo..."
          aria-label="Notas internas"
          className="w-full h-28 p-3 bg-[var(--background)] border border-[var(--border-color)] rounded-xl text-sm focus:border-primary focus:ring-1 focus:ring-primary outline-none resize-none"
        />
        <p className="mt-1 text-[11px] text-[var(--muted)]">
          Si el cliente hace un pedido por el catálogo de WhatsApp, estas notas pasan solas a ese pedido con el ID de la interacción.
        </p>
      </div>
    </div>
  );
}
