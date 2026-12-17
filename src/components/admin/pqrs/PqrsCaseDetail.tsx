"use client";

import { CheckCircle, FileText, Image as ImageIcon, Mailbox, Send } from "lucide-react";
import { PQRS_TYPE_LABELS } from "./pqrsHelpers";
import { PqrsStatusBadge } from "./PqrsCaseList";

interface PqrsCaseDetailProps {
  selectedCase: any;
  replyText: string;
  isSubmitting: boolean;
  onReplyTextChange: (v: string) => void;
  onReply: () => void;
  onResend: () => void;
}

export function PqrsCaseDetail({ selectedCase, replyText, isSubmitting, onReplyTextChange, onReply, onResend }: PqrsCaseDetailProps) {
  if (!selectedCase) {
    return (
      <div className="lg:col-span-2 bg-[var(--surface)] rounded-2xl border border-[var(--border-color)] shadow-sm flex flex-col overflow-hidden">
        <div className="flex flex-col items-center justify-center h-full text-[var(--muted)] space-y-4">
          <Mailbox className="w-16 h-16 opacity-20" />
          <p>Selecciona un caso del buzón para ver los detalles.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="lg:col-span-2 bg-[var(--surface)] rounded-2xl border border-[var(--border-color)] shadow-sm flex flex-col overflow-hidden">
      <div className="flex flex-col h-full">
        <div className="p-6 border-b border-[var(--border-color)] flex justify-between items-start">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <h2 className="text-2xl font-sans font-semibold tracking-tight text-[var(--foreground)]">Caso #{selectedCase.caseNumber}</h2>
              <PqrsStatusBadge status={selectedCase.status} />
            </div>
            <div className="flex items-center gap-4 text-sm text-[var(--muted)]">
              <span><strong>Tipo:</strong> {PQRS_TYPE_LABELS[selectedCase.type] || selectedCase.type}</span>
              <span><strong>Fecha:</strong> {new Date(selectedCase.createdAt).toLocaleString()}</span>
            </div>
            {selectedCase.user && (
              <div className="mt-2 text-sm text-[var(--muted)]">
                <strong>Cliente:</strong> {selectedCase.user.name} ({selectedCase.user.email})
              </div>
            )}
            {!selectedCase.user && selectedCase.contactEmail && (
              <div className="mt-2 text-sm text-[var(--muted)]">
                <strong>Invitado:</strong> {selectedCase.contactName || "Sin nombre"} ({selectedCase.contactEmail})
              </div>
            )}
            {selectedCase.order && (
              <div className="mt-1 text-sm text-[var(--muted)]">
                <strong>Pedido Relacionado:</strong> #{selectedCase.order.id.slice(0, 8).toUpperCase()}
              </div>
            )}
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-8">
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-[var(--muted)] mb-3">Descripción del Cliente</h3>
            <div className="bg-[var(--background)] p-4 rounded-xl border border-[var(--border-color)] text-sm text-[var(--foreground)] leading-relaxed whitespace-pre-line">
              {selectedCase.description}
            </div>
          </div>

          {selectedCase.attachments?.length > 0 && (
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-[var(--muted)] mb-3 flex items-center gap-2">
                <ImageIcon className="w-4 h-4" /> Evidencias Adjuntas
              </h3>
              <div className="flex gap-4 overflow-x-auto pb-2">
                {selectedCase.attachments.map((url: string, idx: number) => (
                  <a key={idx} href={url} target="_blank" rel="noopener noreferrer" className="shrink-0 w-32 h-32 rounded-xl overflow-hidden border border-[var(--border-color)] hover:border-primary transition-colors">
                    <img src={url} alt={`Evidencia ${idx + 1}`} className="w-full h-full object-cover" />
                  </a>
                ))}
              </div>
            </div>
          )}

          {selectedCase.status === "RESOLVED" || selectedCase.status === "CLOSED" ? (
            <div className="bg-emerald-500/5 border border-emerald-500/20 p-6 rounded-2xl space-y-4">
              <div className="flex items-center gap-2 text-emerald-600">
                <CheckCircle className="w-5 h-5" />
                <h3 className="font-semibold">Caso Resuelto</h3>
              </div>
              <div className="text-sm text-[var(--foreground)] leading-relaxed whitespace-pre-line">{selectedCase.replyText}</div>
              {selectedCase.replyPdfUrl && (
                <div className="pt-4 mt-4 border-t border-emerald-500/10">
                  <a href={selectedCase.replyPdfUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-500 text-white rounded-lg text-sm font-medium hover:bg-emerald-600 transition-colors">
                    <FileText className="w-4 h-4" /> Ver PDF de Respuesta Oficial
                  </a>
                </div>
              )}
              {selectedCase.replyText && (
                <button onClick={onResend} disabled={isSubmitting} className="inline-flex items-center gap-2 px-4 py-2 border border-emerald-500/40 text-emerald-600 rounded-lg text-sm font-medium hover:bg-emerald-500/10 transition-colors disabled:opacity-50">
                  <Send className="w-4 h-4" /> Reenviar al cliente por correo
                </button>
              )}
            </div>
          ) : (
            <div className="space-y-4">
              <h3 className="text-xs font-bold uppercase tracking-wider text-[var(--muted)] mb-2">Dar Tratamiento al Caso</h3>
              <p className="text-xs text-[var(--muted)] mb-4">
                Escribe la respuesta oficial. Al enviar, el sistema generará automáticamente un PDF con el membrete de la empresa y se lo enviará al cliente por correo electrónico.
              </p>
              <textarea
                value={replyText}
                onChange={(e) => onReplyTextChange(e.target.value)}
                placeholder="Escribe aquí la resolución del caso..."
                className="w-full h-40 p-4 bg-[var(--background)] border border-[var(--border-color)] rounded-xl text-sm focus:border-primary focus:ring-1 focus:ring-primary outline-none resize-none"
              />
              <div className="flex justify-end">
                <button onClick={onReply} disabled={isSubmitting} className="flex items-center gap-2 px-6 py-3 bg-primary text-white rounded-xl text-sm font-medium hover:bg-primary/90 transition-transform active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none">
                  {isSubmitting ? <>Procesando y generando PDF...</> : <><Send className="w-4 h-4" /> Responder y Generar PDF</>}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
