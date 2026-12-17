"use client";

import { AlertCircle, Send, Zap } from "lucide-react";
import { botPaused, QUICK_REPLIES, windowOpen, type Chat, type ChatOrder } from "./chatUtils";

interface ChatMessageComposerProps {
  contact: Chat;
  orders: ChatOrder[];
  text: string;
  template: string;
  templates?: { name: string; label: string }[];
  sending: boolean;
  sendError: string | null;
  onTextChange: (v: string) => void;
  onTemplateChange: (v: string) => void;
  onQuickReply: (tpl: string) => void;
  onSend: () => void;
}

export function ChatMessageComposer({
  contact,
  orders,
  text,
  template,
  templates,
  sending,
  sendError,
  onTextChange,
  onTemplateChange,
  onQuickReply,
  onSend,
}: ChatMessageComposerProps) {
  return (
    <div className="p-3 border-t border-[var(--border-color)]">
      {sendError && (
        <p role="alert" className="mb-2 flex items-start gap-1.5 text-xs text-red-600">
          <AlertCircle className="w-3.5 h-3.5 shrink-0 mt-0.5" /> {sendError}
        </p>
      )}

      {windowOpen(contact) && botPaused(contact) && (
        <div className="mb-2 flex flex-wrap gap-1.5" aria-label="Respuestas rápidas">
          <span className="flex items-center gap-1 text-[11px] text-[var(--muted)] mr-1">
            <Zap className="w-3 h-3" /> Respuestas rápidas:
          </span>
          {QUICK_REPLIES.filter((q) => !q.text.includes("{pedido}") || orders.length > 0).map((q) => (
            <button
              key={q.label}
              type="button"
              onClick={() => onQuickReply(q.text)}
              title={q.text}
              className="px-2.5 py-1 rounded-full text-[11px] border border-[var(--border-color)] text-[var(--foreground)] hover:border-primary hover:text-primary transition-colors"
            >
              {q.label}
            </button>
          ))}
        </div>
      )}

      {windowOpen(contact) ? (
        <div className="flex gap-2 items-end">
          <textarea
            value={text}
            onChange={(e) => onTextChange(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                onSend();
              }
            }}
            placeholder="Escribe una respuesta... (Shift+Enter para nueva línea)"
            aria-label="Mensaje"
            rows={1}
            className="flex-1 max-h-32 p-3 bg-[var(--background)] border border-[var(--border-color)] rounded-xl text-sm focus:border-primary focus:ring-1 focus:ring-primary outline-none resize-none"
          />
          <button
            onClick={onSend}
            disabled={sending || !text.trim()}
            aria-label="Enviar"
            className="p-3 bg-primary text-white rounded-xl hover:bg-primary/90 disabled:opacity-50"
          >
            <Send className="w-4 h-4" />
          </button>
        </div>
      ) : (
        <div className="space-y-2">
          <p role="status" className="text-xs text-amber-700 bg-amber-500/10 border border-amber-500/30 rounded-lg p-2">
            Pasaron más de 24 h desde el último mensaje del cliente: WhatsApp no permite texto libre, solo plantillas aprobadas. Cuando el cliente vuelva a escribir podrás responderle normalmente.
          </p>
          {templates?.length ? (
            <div className="flex gap-2">
              <select
                value={template}
                onChange={(e) => onTemplateChange(e.target.value)}
                aria-label="Plantilla"
                className="flex-1 px-3 py-2 bg-[var(--background)] border border-[var(--border-color)] rounded-xl text-sm outline-none"
              >
                <option value="">Elige una plantilla...</option>
                {templates.map((t) => (
                  <option key={t.name} value={t.name}>{t.label}</option>
                ))}
              </select>
              <button
                onClick={onSend}
                disabled={sending || !template}
                className="px-4 py-2 bg-primary text-white rounded-xl text-sm font-medium disabled:opacity-50"
              >
                Enviar
              </button>
            </div>
          ) : (
            <p className="text-xs text-amber-600">Aún no hay plantillas configuradas.</p>
          )}
        </div>
      )}
    </div>
  );
}
