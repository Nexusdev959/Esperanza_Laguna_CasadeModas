"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, PackageOpen } from "lucide-react";
import { api } from "@/lib/api";
import { useNotification } from "@/components/ui/notification-provider";
import { OrderClientSection } from "./orders/OrderClientSection";
import { OrderItemsSection } from "./orders/OrderItemsSection";
import { OrderLogisticsSection } from "./orders/OrderLogisticsSection";
import { OrderFinanceSection } from "./orders/OrderFinanceSection";
import { buildReviewWhatsAppLines, buildShippingWhatsAppLines } from "./orders/orderWhatsApp";

export function OrderDetailsModal({
  isOpen,
  onClose,
  order,
  onOrderUpdate,
}: {
  isOpen: boolean;
  onClose: () => void;
  order: any;
  onOrderUpdate?: () => void;
}) {
  const [updating, setUpdating] = useState(false);
  const [selectedStatus, setSelectedStatus] = useState(order?.status || "");
  const [trackingNumber, setTrackingNumber] = useState(order?.trackingNumber || "");
  const [shippingCarrier, setShippingCarrier] = useState(order?.shippingCarrier || "");
  const { showNotification } = useNotification();

  if (!isOpen || !order) return null;

  const openWhatsApp = (lines: string[]) => {
    const phone = (order.contactPhone || order.user?.phone)?.replace(/\D/g, "") || "";
    if (!phone) {
      showNotification("El cliente no tiene teléfono registrado", "error");
      return;
    }
    const target = phone.length === 10 ? `57${phone}` : phone;
    window.open(`https://wa.me/${target}?text=${encodeURIComponent(lines.join("\n"))}`, "_blank");
  };

  const handleUpdateStatus = async () => {
    try {
      setUpdating(true);
      const payload: any = { status: selectedStatus };
      if (selectedStatus === "SHIPPED") {
        payload.trackingNumber = trackingNumber;
        payload.shippingCarrier = shippingCarrier;
      }
      await api.put(`/orders/${order.id}/status`, payload);
      showNotification("Estado actualizado correctamente", "success");
      onOrderUpdate?.();
      onClose();
    } catch (error: any) {
      console.error(error);
      showNotification(error.response?.data?.error || "Error al actualizar", "error");
    } finally {
      setUpdating(false);
    }
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="bg-[var(--surface)] border border-[var(--border-color)] rounded-2xl w-full max-w-4xl shadow-2xl flex flex-col max-h-[90vh]"
        >
          <div className="flex justify-between items-center p-6 border-b border-[var(--border-color)] bg-[var(--background)]/50 shrink-0">
            <div>
              <h2 className="text-2xl font-sans font-semibold tracking-tight text-[var(--foreground)] flex items-center gap-2">
                <PackageOpen className="w-5 h-5 text-primary" /> Detalle de Pedido {order.id}
              </h2>
              <p className="text-sm text-[var(--muted)]">Información financiera y logística de la orden.</p>
            </div>
            <button onClick={onClose} className="text-[var(--muted)] hover:text-[var(--foreground)] transition-colors p-2 rounded-full hover:bg-black/5">
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="overflow-y-auto p-6 custom-scrollbar flex-1">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="space-y-6">
                <OrderClientSection
                  order={order}
                  onAskReviewWhatsApp={() => openWhatsApp(buildReviewWhatsAppLines(order, window.location.origin))}
                />
                <OrderItemsSection order={order} />
                <OrderLogisticsSection
                  order={order}
                  selectedStatus={selectedStatus}
                  trackingNumber={trackingNumber}
                  shippingCarrier={shippingCarrier}
                  updating={updating}
                  onStatusChange={setSelectedStatus}
                  onTrackingChange={setTrackingNumber}
                  onCarrierChange={setShippingCarrier}
                  onSendShippingWhatsApp={() =>
                    openWhatsApp(buildShippingWhatsAppLines(order, shippingCarrier, trackingNumber, window.location.origin))
                  }
                  onUpdateStatus={handleUpdateStatus}
                />
              </div>
              <OrderFinanceSection order={order} />
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
