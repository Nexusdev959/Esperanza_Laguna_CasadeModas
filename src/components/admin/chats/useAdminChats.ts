"use client";

import { useEffect, useRef, useState } from "react";
import useSWR from "swr";
import { isAxiosError } from "axios";
import { api, fetcher } from "@/lib/api";
import { getSocket } from "@/lib/socket";
import { useNotification } from "@/components/ui/notification-provider";
import {
  apiError,
  chatUrl,
  displayName,
  hasPhone,
  STATUS_FILTERS,
  windowOpen,
  type Chat,
  type ChatDetail,
} from "./chatUtils";

export function useAdminChats() {
  const { showNotification } = useNotification();
  const [filter, setFilter] = useState<(typeof STATUS_FILTERS)[number]["key"]>("OPEN");
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<string | null>(null);
  const [text, setText] = useState("");
  const [template, setTemplate] = useState("");
  const [notesDraft, setNotesDraft] = useState<string | null>(null);
  const [sending, setSending] = useState(false);
  const [sendError, setSendError] = useState<string | null>(null);
  const bottomRef = useRef<HTMLDivElement>(null);

  const chats = useSWR<Chat[]>(`/whatsapp/chats?status=${filter}`, fetcher, { refreshInterval: 30_000 });
  const detail = useSWR<ChatDetail>(selected ? chatUrl(selected) : null, fetcher, {
    refreshInterval: 30_000,
    onError: (e) => console.error("[Chats] No se pudo cargar el chat", selected, e),
  });
  const templates = useSWR<{ name: string; label: string }[]>("/whatsapp/templates", fetcher);
  const profile = useSWR<{ name?: string }>("/auth/profile", fetcher);
  const contact = detail.data?.contact;
  const { mutate: refreshChats } = chats;
  const { mutate: refreshDetail } = detail;

  useEffect(() => {
    const socket = getSocket();
    socket.emit("join_whatsapp_room");
    const onMessage = ({ phone }: { phone: string }) => {
      refreshChats();
      if (phone === selected) refreshDetail();
    };
    socket.on("whatsapp_message", onMessage);
    return () => { socket.off("whatsapp_message", onMessage); };
  }, [selected, refreshChats, refreshDetail]);

  useEffect(() => { bottomRef.current?.scrollIntoView({ block: "end" }); }, [detail.data?.messages.length]);

  const patch = async (data: Partial<{ status: Chat["status"]; botPaused: boolean; notes: string }>) => {
    try {
      await api.patch(chatUrl(selected!), data);
      detail.mutate();
      chats.mutate();
    } catch (e) {
      showNotification(apiError(e, "No se pudo actualizar el chat"), "error");
    }
  };

  const send = async () => {
    if (!selected || sending) return;
    const open = windowOpen(contact);
    if (open ? !text.trim() : !template) return;
    setSending(true);
    setSendError(null);
    try {
      if (open) await api.post(chatUrl(selected, "/messages"), { text: text.trim() });
      else await api.post(chatUrl(selected, "/template"), { name: template });
      setText("");
      setTemplate("");
      detail.mutate();
      chats.mutate();
    } catch (e) {
      console.error("[Chats] Envío fallido", e);
      const msg = apiError(e, "No se pudo enviar el mensaje");
      setSendError(msg);
      showNotification(msg, "error");
      if (isAxiosError(e) && e.response?.status === 409) detail.mutate();
    } finally {
      setSending(false);
    }
  };

  const quickReply = (tpl: string) => {
    const firstName = (contact?.user?.name || contact?.name || "").split(" ")[0];
    const order = detail.data?.orders[0];
    const filled = tpl
      .replace("{nombre}", firstName)
      .replace("{asesora}", profile.data?.name?.split(" ")[0] || "tu asesora")
      .replace("{pedido}", order ? order.id.slice(0, 8).toUpperCase() : "")
      .replace(/\s+([,.])/g, "$1")
      .replace("Hola ,", "Hola,");
    setText(filled);
  };

  const notesToOrder = async (orderId: string) => {
    try {
      if (notesDraft !== null && notesDraft !== (contact?.notes ?? "")) {
        await api.patch(chatUrl(selected!), { notes: notesDraft });
        setNotesDraft(null);
      }
      await api.post(chatUrl(selected!, `/orders/${orderId}/notes`));
      showNotification(`Notas agregadas al pedido #${orderId.slice(0, 8).toUpperCase()}`, "success");
      detail.mutate();
    } catch (e) {
      showNotification(apiError(e, "No se pudieron agregar las notas al pedido"), "error");
    }
  };

  const list = (chats.data ?? []).filter((c) => {
    const q = query.trim().toLowerCase();
    const digits = q.replace(/\D/g, "");
    return !q || displayName(c).toLowerCase().includes(q) || (!!digits && hasPhone(c) && c.phone.includes(digits)) || (!!c.username && c.username.toLowerCase().includes(q));
  });

  return {
    filter, setFilter, query, setQuery, selected, setSelected,
    text, setText, template, setTemplate, notesDraft, setNotesDraft,
    sending, sendError, setSendError, bottomRef, chats, detail, templates,
    contact, list, patch, send, quickReply, notesToOrder, showNotification,
  };
}
