export type Payment = { status: string; amountInCents: number; updatedAt: string };

export type Order = {
  id: string;
  status: string;
  totalAmount: string | number;
  createdAt: string;
  userId?: string | null;
  contactName?: string | null;
  contactPhone?: string | null;
  user?: { name?: string; club?: string } | null;
  payments?: Payment[];
  items?: { quantity: number; isGift?: boolean; product?: { category?: string } }[];
};

export type Product = { stock: number; isCraftable: boolean; isPublished?: boolean };

const IN_WORKSHOP = ["IN_PREPARATION", "IN_CONFECTION", "QUALITY_CONTROL"];
export const LOW_STOCK = 3;

export const STATUS_LABEL: Record<string, string> = {
  PENDING_ADVANCE: "Esperando abono",
  IN_PREPARATION: "En preparación",
  IN_CONFECTION: "En confección",
  QUALITY_CONTROL: "Control de calidad",
  PENDING_FINAL_PAY: "Saldo pendiente",
  READY_TO_SHIP: "Listo para envío",
  SHIPPED: "Enviado",
  DELIVERED: "Entregado",
  CANCELLED: "Cancelado",
};

const dayKey = (d: Date | string) => new Date(d).toLocaleDateString("en-CA");
export const cop = (n: number) =>
  n.toLocaleString("es-CO", { style: "currency", currency: "COP", maximumFractionDigits: 0 });

/** Todo sale de los pedidos y pagos reales: sin datos, el panel muestra ceros y gráficas vacías. */
export function dashboardStats(orders: Order[], products: Product[], now = new Date()) {
  const salesByDay = new Map<string, number>();
  for (const o of orders) {
    for (const p of o.payments ?? []) {
      if (p.status !== "APPROVED") continue;
      const k = dayKey(p.updatedAt);
      salesByDay.set(k, (salesByDay.get(k) ?? 0) + p.amountInCents / 100);
    }
  }
  const salesData = Array.from({ length: 7 }, (_, i) => {
    const d = new Date(now);
    d.setDate(d.getDate() - (6 - i));
    const name = d.toLocaleDateString("es-CO", { weekday: "short" }).replace(".", "");
    return { name: name.charAt(0).toUpperCase() + name.slice(1), ventas: salesByDay.get(dayKey(d)) ?? 0 };
  });
  const today = salesData[6].ventas;
  const yesterday = salesData[5].ventas;
  const change = yesterday > 0 ? Math.round(((today - yesterday) / yesterday) * 100) : null;

  const units = new Map<string, number>();
  for (const o of orders) {
    if (o.status === "CANCELLED") continue;
    for (const it of o.items ?? []) {
      if (it.isGift) continue;
      const c = it.product?.category || "Sin categoría";
      units.set(c, (units.get(c) ?? 0) + it.quantity);
    }
  }
  const totalUnits = [...units.values()].reduce((a, b) => a + b, 0);
  const categoryData = [...units.entries()]
    .map(([name, n]) => ({ name, valor: Math.round((n / totalUnits) * 100) }))
    .sort((a, b) => b.valor - a.valor)
    .slice(0, 5);

  const weekAgo = now.getTime() - 7 * 24 * 60 * 60 * 1000;
  const firstOrder = new Map<string, number>();
  for (const o of orders) {
    const who = o.userId || o.contactPhone;
    if (!who) continue;
    const t = new Date(o.createdAt).getTime();
    firstOrder.set(who, Math.min(firstOrder.get(who) ?? t, t));
  }

  return {
    today,
    change,
    salesData,
    categoryData,
    inWorkshop: orders.filter((o) => IN_WORKSHOP.includes(o.status)).length,
    newClients: [...firstOrder.values()].filter((t) => t >= weekAgo).length,
    lowStock: products.filter((p) => !p.isCraftable && p.isPublished !== false && p.stock <= LOW_STOCK).length,
    recent: orders.slice(0, 5),
  };
}
