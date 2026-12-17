"use client";

import { BotOff, Search } from "lucide-react";
import type { SWRResponse } from "swr";
import { botPaused, displayName, formatChatTime, messagePreview, STATUS_FILTERS, type Chat } from "./chatUtils";

interface ChatListPanelProps {
  selected: string | null;
  query: string;
  filter: (typeof STATUS_FILTERS)[number]["key"];
  chats: SWRResponse<Chat[]>;
  list: Chat[];
  onQueryChange: (q: string) => void;
  onFilterChange: (f: (typeof STATUS_FILTERS)[number]["key"]) => void;
  onSelect: (phone: string) => void;
}

export function ChatListPanel({
  selected,
  query,
  filter,
  chats,
  list,
  onQueryChange,
  onFilterChange,
  onSelect,
}: ChatListPanelProps) {
  return (
    <div className={`${selected ? "hidden lg:flex" : "flex"} bg-[var(--surface)] rounded-2xl border border-[var(--border-color)] shadow-sm flex-col overflow-hidden`}>
      <div className="p-4 border-b border-[var(--border-color)] space-y-3">
        <div className="relative">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[var(--muted)]" />
          <input
            value={query}
            onChange={(e) => onQueryChange(e.target.value)}
            placeholder="Buscar por nombre o teléfono..."
            aria-label="Buscar chats"
            className="w-full pl-9 pr-4 py-2 bg-[var(--background)] border border-[var(--border-color)] rounded-xl text-sm focus:border-primary focus:ring-1 focus:ring-primary outline-none"
          />
        </div>
        <div className="flex gap-2">
          {STATUS_FILTERS.map((f) => (
            <button
              key={f.key}
              onClick={() => onFilterChange(f.key)}
              className={`flex-1 py-1.5 text-xs font-medium rounded-lg transition-colors ${filter === f.key ? "bg-[var(--foreground)] text-[var(--background)]" : "bg-[var(--background)] text-[var(--muted)] border border-[var(--border-color)] hover:text-[var(--foreground)]"}`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-2 space-y-1">
        {chats.error ? (
          <div className="p-8 text-center text-[var(--muted)] text-sm">No se pudieron cargar los chats.</div>
        ) : !chats.data ? (
          <div className="p-8 text-center text-[var(--muted)] text-sm">Cargando chats...</div>
        ) : list.length === 0 ? (
          <div className="p-8 text-center text-[var(--muted)] text-sm">No hay chats en esta categoría.</div>
        ) : (
          list.map((c) => (
            <button
              key={c.phone}
              onClick={() => onSelect(c.phone)}
              className={`w-full text-left p-3 rounded-xl border transition-all ${selected === c.phone ? "border-primary bg-primary/5" : "border-transparent hover:bg-[var(--background)]"}`}
            >
              <div className="flex justify-between items-center gap-2">
                <span className="font-medium text-sm text-[var(--foreground)] truncate">{displayName(c)}</span>
                {c.lastMessage && <span className="text-[10px] text-[var(--muted)] shrink-0">{formatChatTime(c.lastMessage.createdAt)}</span>}
              </div>
              <div className="flex justify-between items-center gap-2 mt-1">
                <p className="text-xs text-[var(--muted)] truncate">
                  {c.lastMessage?.direction === "OUT" && (c.lastMessage.author === "BOT" ? "Bot: " : "Tú: ")}
                  {messagePreview(c.lastMessage)}
                </p>
                <div className="flex items-center gap-1 shrink-0">
                  {botPaused(c) && <BotOff className="w-3.5 h-3.5 text-amber-600" aria-label="Bot en pausa" />}
                  {c.unread > 0 && (
                    <span className="min-w-5 h-5 px-1.5 rounded-full bg-primary text-white text-[10px] font-bold flex items-center justify-center">{c.unread}</span>
                  )}
                </div>
              </div>
            </button>
          ))
        )}
      </div>
    </div>
  );
}
