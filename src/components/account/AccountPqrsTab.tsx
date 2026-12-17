"use client";

import { CheckCircle, FileText, Mailbox } from "lucide-react";

const STATUS_BADGES: Record<string, { label: string; cls: string }> = {
  OPEN: { label: "Abierto", cls: "bg-amber-500/10 text-amber-600 border-amber-500/20" },
  IN_PROGRESS: { label: "En Progreso", cls: "bg-blue-500/10 text-blue-600 border-blue-500/20" },
  RESOLVED: { label: "Resuelto", cls: "bg-emerald-500/10 text-emerald-600 border-emerald-500/20" },
  CLOSED: { label: "Cerrado", cls: "bg-gray-500/10 text-gray-600 border-gray-500/20" },
};

const TYPE_LABELS: Record<string, string> = {
  PETITION: "Petición",
  COMPLAINT: "Queja",
  CLAIM: "Reclamo",
  SUGGESTION: "Sugerencia",
};

export function AccountPqrsTab({ pqrsCases }: { pqrsCases: any[] }) {
  return (
    <div className="animate-fade-in-up">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-sans font-semibold tracking-tight text-[var(--foreground)]">Mis Casos y Reclamos</h2>
        <button onClick={() => (window.location.href = "/contact")} className="px-4 py-2 bg-[var(--surface)] border border-[var(--border-color)] text-[var(--foreground)] rounded-xl text-sm font-medium hover:bg-[var(--background)] transition-colors">Crear Nuevo Caso</button>
      </div>

      <div className="space-y-6">
        {pqrsCases.length === 0 ? (
          <div className="bg-[var(--surface)] border border-[var(--border-color)] rounded-2xl p-6 shadow-sm text-center">
            <Mailbox className="w-10 h-10 mx-auto text-[var(--muted)] mb-3" />
            <p className="text-[var(--muted)] text-sm mb-4">No tienes casos reportados.</p>
          </div>
        ) : (
          pqrsCases.map((pqrs) => {
            const badge = STATUS_BADGES[pqrs.status] || STATUS_BADGES.OPEN;
            return (
              <div key={pqrs.id} className="bg-[var(--surface)] border border-[var(--border-color)] rounded-2xl overflow-hidden shadow-sm">
                <div className="p-6 border-b border-[var(--border-color)] flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                  <div>
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="font-medium text-[var(--foreground)]">Caso #{pqrs.caseNumber}</h3>
                      <span className={`px-2.5 py-1 border rounded-full text-xs font-medium ${badge.cls}`}>{badge.label}</span>
                    </div>
                    <div className="flex items-center gap-4 text-xs text-[var(--muted)]">
                      <span><strong>Tipo:</strong> {TYPE_LABELS[pqrs.type] || pqrs.type}</span>
                      <span><strong>Fecha:</strong> {new Date(pqrs.createdAt).toLocaleDateString()}</span>
                      {pqrs.orderId && <span><strong>Pedido:</strong> #{pqrs.orderId.slice(0, 8).toUpperCase()}</span>}
                    </div>
                  </div>
                </div>
                <div className="p-6 space-y-4">
                  <div className="bg-[var(--background)] p-4 rounded-xl text-sm text-[var(--foreground)] leading-relaxed">
                    <span className="block text-xs font-bold uppercase tracking-wider text-[var(--muted)] mb-2">Tu Reporte:</span>
                    {pqrs.description}
                  </div>
                  {(pqrs.status === "RESOLVED" || pqrs.status === "CLOSED") && pqrs.replyText && (
                    <div className="bg-emerald-500/5 border border-emerald-500/20 p-4 rounded-xl mt-4">
                      <div className="flex items-center gap-2 text-emerald-600 mb-2">
                        <CheckCircle className="w-4 h-4" />
                        <span className="text-xs font-bold uppercase tracking-wider">Respuesta Oficial</span>
                      </div>
                      <p className="text-sm text-[var(--foreground)] leading-relaxed">{pqrs.replyText}</p>
                      {pqrs.replyPdfUrl && (
                        <div className="mt-4 pt-4 border-t border-emerald-500/10">
                          <a href={pqrs.replyPdfUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-500 text-white rounded-lg text-sm font-medium hover:bg-emerald-600 transition-colors">
                            <FileText className="w-4 h-4" /> Descargar PDF de Resolución
                          </a>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
