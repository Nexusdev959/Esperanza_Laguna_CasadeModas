"use client";

import { MessagesSquare } from "lucide-react";
import { useAdminChats } from "@/components/admin/chats/useAdminChats";
import { ChatListPanel } from "@/components/admin/chats/ChatListPanel";
import { ChatConversationPanel } from "@/components/admin/chats/ChatConversationPanel";
import { ChatClientPanel } from "@/components/admin/chats/ChatClientPanel";

export default function AdminChatsPage() {
  const c = useAdminChats();

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-700 h-[calc(100vh-2rem)] flex flex-col">
      <div className="shrink-0">
        <h1 className="text-2xl font-sans font-semibold tracking-tight text-[var(--foreground)] flex items-center gap-2">
          <MessagesSquare className="w-6 h-6 text-primary" /> Chats de WhatsApp
        </h1>
        <p className="text-sm text-[var(--muted)]">Atiende a los clientes y revisa sus pedidos en un solo lugar.</p>
      </div>

      <div className="flex-1 grid grid-cols-1 lg:grid-cols-[320px_1fr] xl:grid-cols-[320px_1fr_300px] gap-6 min-h-0">
        <ChatListPanel
          selected={c.selected}
          query={c.query}
          filter={c.filter}
          chats={c.chats}
          list={c.list}
          onQueryChange={c.setQuery}
          onFilterChange={c.setFilter}
          onSelect={(phone) => {
            c.setSelected(phone);
            c.setNotesDraft(null);
            c.setSendError(null);
          }}
        />

        <ChatConversationPanel
          selected={c.selected}
          contact={c.contact}
          detail={c.detail}
          templates={c.templates.data}
          text={c.text}
          template={c.template}
          sending={c.sending}
          sendError={c.sendError}
          bottomRef={c.bottomRef}
          onBack={() => c.setSelected(null)}
          onPatch={c.patch}
          onTextChange={c.setText}
          onTemplateChange={c.setTemplate}
          onQuickReply={c.quickReply}
          onSend={c.send}
        />

        {c.contact && (
          <ChatClientPanel
            contact={c.contact}
            orders={c.detail.data!.orders}
            notesDraft={c.notesDraft}
            onNotesDraftChange={c.setNotesDraft}
            onSaveNotes={(notes) => c.patch({ notes })}
            onNotesToOrder={c.notesToOrder}
            onNotify={c.showNotification}
          />
        )}
      </div>
    </div>
  );
}
