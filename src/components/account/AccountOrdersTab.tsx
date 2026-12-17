"use client";

import Image from "next/image";
import { Package } from "lucide-react";
import { api } from "@/lib/api";
import { cldImage } from "@/lib/cloudinary";
import { addLinesToCart } from "@/lib/reorder";
import { itemDetails } from "@/store/cart";

const FALLBACK = "https://images.unsplash.com/photo-1539533113208-f6df8cc8b543?w=200&q=80";

export function AccountOrdersTab({
  orders,
  getOrderStatusLabel,
  uploadingOrder,
  setUploadingOrder,
  showNotification,
}: {
  orders: any[];
  getOrderStatusLabel: (s: string) => string;
  uploadingOrder: string | null;
  setUploadingOrder: (id: string | null) => void;
  showNotification: (msg: string, type: "success" | "error") => void;
}) {
  return (
    <div className="animate-fade-in-up">
      <h2 className="text-2xl font-sans font-semibold tracking-tight mb-6 text-[var(--foreground)]">Historial de Compras</h2>
      <div className="space-y-6">
        {orders.length === 0 ? (
          <div className="bg-[var(--surface)] border border-[var(--border-color)] rounded-2xl p-6 shadow-sm text-center">
            <p className="text-[var(--muted)] text-sm mb-4">No tienes compras registradas aún.</p>
            <button onClick={() => (window.location.href = "/catalogo")} className="px-6 py-2 bg-primary text-white rounded-xl text-sm font-medium hover:bg-primary/90 transition-colors">Explorar Productos</button>
          </div>
        ) : (
          orders.map((order) => (
            <div key={order.id} className="bg-[var(--surface)] border border-[var(--border-color)] rounded-2xl p-6 shadow-sm space-y-4">
              <div className="flex justify-between items-start border-b border-[var(--border-color)] pb-4">
                <div>
                  <p className="text-sm text-[var(--muted)] mb-1">Pedido #{order.id.slice(0, 8).toUpperCase()}</p>
                  <p className="font-medium text-[var(--foreground)]">{new Date(order.createdAt).toLocaleDateString("es-CO", { day: "numeric", month: "long", year: "numeric" })}</p>
                </div>
                <div className="text-right">
                  <p className="font-medium text-[var(--foreground)] mb-1">{(parseFloat(order.totalAmount || "0")).toLocaleString("es-CO", { style: "currency", currency: "COP" })}</p>
                  <span className="px-3 py-1 bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-500 text-xs rounded-full border border-yellow-200 dark:border-yellow-900 font-medium uppercase tracking-wide">{getOrderStatusLabel(order.status)}</span>
                </div>
              </div>

              {(order.trackingNumber || order.shippingCarrier) && (
                <div className="bg-blue-500/10 border border-blue-500/20 p-4 rounded-xl flex items-start gap-3 mt-2">
                  <Package className="w-5 h-5 text-blue-500 shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-semibold text-blue-700 dark:text-blue-400">Información de Envío</p>
                    {order.shippingCarrier && <p className="text-xs text-blue-600 dark:text-blue-300 mt-1"><strong>Agencia/Transportadora:</strong> {order.shippingCarrier}</p>}
                    {order.trackingNumber && <p className="text-xs text-blue-600 dark:text-blue-300"><strong>Guía/Indicaciones:</strong> {order.trackingNumber}</p>}
                  </div>
                </div>
              )}

              {order.items?.map((item: any) => (
                <div key={item.id} className="flex items-center space-x-4 pt-2">
                  <div className="w-16 h-20 bg-[var(--background)] rounded-lg overflow-hidden border border-[var(--border-color)]">
                    <Image src={cldImage(item.product?.images?.[0] || FALLBACK, 200) || FALLBACK} alt={`${item.product?.name || "Producto"} — Esperanza Laguna Medellín`} width={64} height={80} sizes="64px" className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <h4 className="text-sm font-medium text-[var(--foreground)]">{item.product?.name || "Producto Desconocido"}</h4>
                    {itemDetails(item) && <p className="text-xs text-[var(--muted)]">{itemDetails(item)}</p>}
                    <p className="text-sm text-[var(--muted)]">Precio: {(parseFloat(item.price || "0")).toLocaleString("es-CO", { style: "currency", currency: "COP" })}</p>
                    <p className="text-sm text-[var(--muted)]">Cant: {item.quantity}</p>
                  </div>
                </div>
              ))}

              <div className="pt-4 border-t border-[var(--border-color)] flex flex-wrap gap-2 justify-end">
                <button
                  onClick={async () => {
                    const { added, skipped } = await addLinesToCart(order.items.filter((i: any) => !i.isGift));
                    showNotification(added ? (skipped ? `Agregamos ${added} producto(s); ${skipped} ya no disponible(s).` : "Pedido copiado al carrito.") : "Los productos ya no están disponibles.", added ? "success" : "error");
                  }}
                  className="text-sm border border-primary/30 text-primary px-4 py-2 rounded-xl hover:bg-primary/10 transition-colors font-medium"
                >
                  Volver a pedir
                </button>
                <button onClick={() => (window.location.href = `/track-order?ref=${order.id}`)} className="text-sm border border-[var(--border-color)] px-4 py-2 rounded-xl text-[var(--foreground)] hover:bg-[var(--background)] transition-colors font-medium">Rastrear Pedido</button>
                {(order.status === "PENDING_ADVANCE" || order.status === "PENDING_FINAL_PAY") && (
                  <>
                    <button onClick={() => (window.location.href = `/checkout/${order.id}`)} className="text-sm px-4 py-2 bg-amber-600 text-white hover:bg-amber-700 rounded-xl transition-colors font-medium shadow-sm">Pagar con Wompi</button>
                    <label className={`text-sm px-4 py-2 border border-primary/30 text-primary rounded-xl font-medium cursor-pointer transition-colors ${uploadingOrder === order.id ? "opacity-70 pointer-events-none" : "hover:bg-primary/10"}`}>
                      {uploadingOrder === order.id ? "Subiendo..." : "Subir Comprobante"}
                      <input type="file" className="hidden" accept="image/*,.pdf" onChange={async (e) => {
                        if (!e.target.files?.[0]) return;
                        setUploadingOrder(order.id);
                        const fd = new FormData();
                        fd.append("proof", e.target.files[0]); fd.append("orderId", order.id);
                        try {
                          await api.post("/payments/wompi/proof", fd, { headers: { "Content-Type": "multipart/form-data" } });
                          showNotification("Comprobante enviado. Validación en 24 a 72 horas.", "success");
                        } catch { showNotification("Error al enviar el comprobante.", "error"); }
                        finally { setUploadingOrder(null); }
                      }} />
                    </label>
                  </>
                )}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
