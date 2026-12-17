"use client";

import type { RefObject } from "react";
import { ArrowLeft, Bot, BotOff, MessagesSquare } from "lucide-react";
import { isAxiosError } from "axios";
import type { SWRResponse } from "swr";
import { apiError, botPaused, contactLine, displayName, STATUS_FILTERS, type Chat, type ChatDetail } from "./chatUtils";
import { ChatMessageBubble } from "./ChatMessageBubble";
import { ChatMessageComposer } from "./ChatMessageComposer";

interface ChatConversationPanelProps {
  selected: string | null;
  contact?: Chat;
  detail: SWRResponse<ChatDetail>;
  templates?: { name: string; label: string }[];
  text: string;
  template: string;
  sending: boolean;
  sendError: string | null;
  bottomRef: RefObject<HTMLDivElement | null>;
  onBack: () => void;
  onPatch: (data: Partial<{ status: Chat["status"]; botPaused: boolean; notes: string }>) => void;
  onTextChange: (v: string) => void;
  onTemplateChange: (v: string) => void;
  onQuickReply: (tpl: string) => void;
  onSend: () => void;
}

export function ChatConversationPanel(props: ChatConversationPanelProps) {
  const { selected, contact, detail, bottomRef, onBack, onPatch } = props;

  return (
    <div className={`${selected ? "flex" : "hidden lg:flex"} bg-[var(--surface)] rounded-2xl border border-[var(--border-color)] shadow-sm flex-col overflow-hidden min-h-0`}>
      {!selected ? (
        <div className="flex flex-col items-center justify-center h-full text-[var(--muted)] space-y-4">
          <MessagesSquare className="w-16 h-16 opacity-20" />
          <p>Selecciona un chat para ver la conversación.</p>
        </div>
      ) : !contact ? (
        <div className="flex items-center justify-center h-full text-sm text-[var(--muted)]">
          {detail.error ? (
            <div className="text-center space-y-2 px-6">
              <p className="text-[var(--foreground)]">
                No se pudo abrir este chat: {apiError(detail.error, isAxiosError(detail.error) && !detail.error.response ? "no hay conexión con el servidor" : "error desconocido")}.
              </p>
              <button onClick={() => detail.mutate()} className="text-primary underline text-xs">Reintentar</button>
            </div>
          ) : "Cargando conversación..."}
        </div>
      ) : (
        <>
          <div className="p-4 border-b border-[var(--border-color)] flex flex-wrap items-center gap-3">
            <button onClick={onBack} className="lg:hidden p-1 -ml-1 text-[var(--muted)]" aria-label="Volver a la lista">
              <ArrowLeft className="w-5 h-5" />
            </button>
            <div className="min-w-[10rem] flex-1">
              <h2 className="font-semibold text-[var(--foreground)] truncate">{displayName(contact)}</h2>
              <p className="text-xs text-[var(--muted)]">{contactLine(contact)}</p>
            </div>
            {botPaused(contact) ? (
              <>
                <span className="flex items-center gap-1.5 text-xs font-medium text-amber-600"><BotOff className="w-3.5 h-3.5" /> Atención humana</span>
                <button onClick={() => onPatch({ botPaused: false })} className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border border-primary/40 text-primary hover:bg-primary/10 transition-colors">
                  <Bot className="w-3.5 h-3.5" /> Devolver al bot
                </button>
              </>
            ) : (
              <button onClick={() => onPatch({ botPaused: true })} title="El bot deja de responder mientras atiendes (también se pausa al enviar un mensaje)" className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border border-[var(--border-color)] text-[var(--muted)] hover:text-[var(--foreground)] transition-colors">
                <Bot className="w-3.5 h-3.5" /> Bot activo · Pausar
              </button>
            )}
            <select value={contact.status} onChange={(e) => onPatch({ status: e.target.value as Chat["status"] })} aria-label="Estado del chat" className="px-3 py-1.5 bg-[var(--background)] border border-[var(--border-color)] rounded-lg text-xs outline-none">
              {STATUS_FILTERS.map((f) => <option key={f.key} value={f.key}>{f.label}</option>)}
            </select>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-2 bg-[var(--background)]">
            {detail.data!.messages.map((m) => <ChatMessageBubble key={m.id} m={m} />)}
            <div ref={bottomRef} />
          </div>

          <ChatMessageComposer
            contact={contact}
            orders={detail.data!.orders}
            text={props.text}
            template={props.template}
            templates={props.templates}
            sending={props.sending}
            sendError={props.sendError}
            onTextChange={props.onTextChange}
            onTemplateChange={props.onTemplateChange}
            onQuickReply={props.onQuickReply}
            onSend={props.onSend}
          />
        </>
      )}
    </div>
  );
}
