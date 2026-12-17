"use client";

import { AlertCircle, Check, CheckCheck, FileText } from "lucide-react";
import { formatChatTime, messagePreview, type Message } from "./chatUtils";

export function ChatMessageBubble({ m }: { m: Message }) {
  return (
    <div className={`flex ${m.direction === "OUT" ? "justify-end" : "justify-start"}`}>
      <div
        className={`max-w-[80%] rounded-2xl px-3 py-2 text-sm shadow-sm ${
          m.direction === "OUT"
            ? m.author === "BOT"
              ? "bg-[var(--surface)] border border-primary/30"
              : "bg-primary text-white"
            : "bg-[var(--surface)] border border-[var(--border-color)]"
        }`}
      >
        {m.direction === "OUT" && m.author && (
          <p className={`text-[10px] font-semibold mb-0.5 ${m.author === "BOT" ? "text-primary" : "text-white/80"}`}>
            {m.author === "BOT" ? "Bot" : m.author}
          </p>
        )}
        {m.type === "image" && m.mediaUrl && (
          <a href={m.mediaUrl} target="_blank" rel="noopener noreferrer">
            <img src={m.mediaUrl} alt="Imagen enviada por WhatsApp" className="rounded-lg max-h-64 mb-1" />
          </a>
        )}
        {m.type === "document" && m.mediaUrl && (
          <a href={m.mediaUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 underline mb-1">
            <FileText className="w-4 h-4" /> Ver documento
          </a>
        )}
        {(m.body || !m.mediaUrl) && <p className="whitespace-pre-line break-words">{m.body || messagePreview(m)}</p>}
        <div className={`flex items-center justify-end gap-1 mt-0.5 text-[10px] ${m.direction === "OUT" && m.author !== "BOT" ? "text-white/70" : "text-[var(--muted)]"}`}>
          {formatChatTime(m.createdAt)}
          {m.direction === "OUT" &&
            (m.status === "failed" ? (
              <AlertCircle className="w-3 h-3 text-red-500" aria-label="No entregado" />
            ) : m.status === "read" ? (
              <CheckCheck className="w-3 h-3" aria-label="Leído" />
            ) : m.status === "delivered" ? (
              <CheckCheck className="w-3 h-3 opacity-60" aria-label="Entregado" />
            ) : (
              <Check className="w-3 h-3 opacity-60" aria-label="Enviado" />
            ))}
        </div>
      </div>
    </div>
  );
}
