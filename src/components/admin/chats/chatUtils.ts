import { isAxiosError } from "axios";

export type Message = {
  id: string;
  direction: "IN" | "OUT";
  author?: string | null;
  type: string;
  body?: string | null;
  mediaUrl?: string | null;
  status?: "sent" | "delivered" | "read" | "failed" | null;
  createdAt: string;
};

export type Chat = {
  phone: string;
  bsuid?: string | null;
  username?: string | null;
  name?: string | null;
  status: "OPEN" | "PENDING" | "CLOSED";
  unread: number;
  botPausedUntil?: string | null;
  lastInboundAt?: string | null;
  notes?: string | null;
  interactionId?: string | null;
  interactionStartedAt?: string | null;
  user?: { id: string; name: string; email: string } | null;
  lastMessage?: Message | null;
};

export type ChatOrder = {
  id: string;
  status: string;
  totalAmount: number;
  paidAmount: number;
  createdAt: string;
  staffNotes?: string | null;
};

export type ChatDetail = {
  contact: Chat;
  messages: Message[];
  orders: ChatOrder[];
};

export const STATUS_FILTERS = [
  { key: "OPEN", label: "Abiertos" },
  { key: "PENDING", label: "En espera" },
  { key: "CLOSED", label: "Cerrados" },
] as const;

export const ORDER_STATUS: Record<string, string> = {
  PENDING_ADVANCE: "Pendiente de abono",
  IN_PREPARATION: "En preparación",
  IN_CONFECTION: "En confección",
  QUALITY_CONTROL: "Control de calidad",
  PENDING_FINAL_PAY: "Pendiente de pago final",
  READY_TO_SHIP: "Listo para envío",
  SHIPPED: "Enviado",
  DELIVERED: "Entregado",
  CANCELLED: "Cancelado",
};

export const QUICK_REPLIES = [
  { label: "Saludo", text: "Hola {nombre}, soy {asesora} de Casa de Modas Esperanza Laguna. ¿En qué te puedo ayudar?" },
  { label: "Un momento", text: "Dame un momento, por favor: estoy revisando tu solicitud." },
  { label: "Datos de envío", text: "Para coordinar la entrega, compárteme por favor tu nombre completo, dirección, ciudad y un teléfono de contacto." },
  { label: "Comprobante", text: "Cuando realices el pago, envíame por aquí la foto o el PDF del comprobante para validarlo." },
  { label: "Pedido registrado", text: "Tu pedido #{pedido} quedó registrado. Te avisaré por aquí cualquier novedad." },
  { label: "Cierre", text: "¿Hay algo más en lo que te pueda ayudar? Si no, que tengas un excelente día 💛" },
];

const DAY = 24 * 3600_000;

export const windowOpen = (c?: Chat | null) =>
  !!c?.lastInboundAt && Date.now() - new Date(c.lastInboundAt).getTime() < DAY;

export const botPaused = (c?: Chat | null) =>
  !!c?.botPausedUntil && new Date(c.botPausedUntil).getTime() > Date.now();

export const hasPhone = (c: Chat) => /^\d{8,15}$/.test(c.phone);

export const displayName = (c: Chat) =>
  c.user?.name || c.name || (c.username && `@${c.username}`) || (hasPhone(c) ? `+${c.phone}` : "Usuario de WhatsApp");

export const contactLine = (c: Chat) =>
  hasPhone(c)
    ? `+${c.phone}`
    : [c.username && `@${c.username}`, "Sin número (usuario de WhatsApp)"].filter(Boolean).join(" · ");

export const chatUrl = (key: string, rest = "") => `/whatsapp/chats/${encodeURIComponent(key)}${rest}`;

export const formatChatTime = (iso: string) => {
  const d = new Date(iso);
  return Date.now() - d.getTime() < DAY
    ? d.toLocaleTimeString("es-CO", { hour: "2-digit", minute: "2-digit" })
    : d.toLocaleDateString("es-CO", { day: "2-digit", month: "short" });
};

export const apiError = (e: unknown, fallback: string): string =>
  (isAxiosError(e) && e.response?.data?.error) || fallback;

export const messagePreview = (m?: Message | null) => {
  if (!m) return "";
  if (m.body) return m.body;
  if (m.type === "image") return "Imagen";
  if (m.type === "document") return "Documento";
  if (m.type === "order") return "Pedido del catálogo";
  return "Mensaje";
};
