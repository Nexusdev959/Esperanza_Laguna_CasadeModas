"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Truck, Wallet, Scissors, ClipboardCheck, CreditCard, PackageCheck, CheckCircle2, XCircle, MessageCircle } from "lucide-react";

const STATUS_OPTIONS = [
  { id: "PENDING_ADVANCE", label: "Pago Inicial", icon: Wallet, colorClass: "text-amber-500", activeClass: "border-amber-500 bg-amber-500/10 ring-2 ring-amber-500/20" },
  { id: "IN_CONFECTION", label: "Confección", icon: Scissors, colorClass: "text-purple-500", activeClass: "border-purple-500 bg-purple-500/10 ring-2 ring-purple-500/20" },
  { id: "QUALITY_CONTROL", label: "Calidad", icon: ClipboardCheck, colorClass: "text-blue-500", activeClass: "border-blue-500 bg-blue-500/10 ring-2 ring-blue-500/20" },
  { id: "PENDING_FINAL_PAY", label: "Pago Final", icon: CreditCard, colorClass: "text-orange-500", activeClass: "border-orange-500 bg-orange-500/10 ring-2 ring-orange-500/20" },
  { id: "READY_TO_SHIP", label: "Empacado", icon: PackageCheck, colorClass: "text-teal-500", activeClass: "border-teal-500 bg-teal-500/10 ring-2 ring-teal-500/20" },
  { id: "SHIPPED", label: "Enviado", icon: Truck, colorClass: "text-indigo-500", activeClass: "border-indigo-500 bg-indigo-500/10 ring-2 ring-indigo-500/20" },
  { id: "DELIVERED", label: "Entregado", icon: CheckCircle2, colorClass: "text-green-500", activeClass: "border-green-500 bg-green-500/10 ring-2 ring-green-500/20" },
  { id: "CANCELLED", label: "Cancelado", icon: XCircle, colorClass: "text-red-500", activeClass: "border-red-500 bg-red-500/10 ring-2 ring-red-500/20" },
];

interface OrderLogisticsSectionProps {
  order: any;
  selectedStatus: string;
  trackingNumber: string;
  shippingCarrier: string;
  updating: boolean;
  onStatusChange: (s: string) => void;
  onTrackingChange: (v: string) => void;
  onCarrierChange: (v: string) => void;
  onSendShippingWhatsApp: () => void;
  onUpdateStatus: () => void;
}

export function OrderLogisticsSection({
  order,
  selectedStatus,
  trackingNumber,
  shippingCarrier,
  updating,
  onStatusChange,
  onTrackingChange,
  onCarrierChange,
  onSendShippingWhatsApp,
  onUpdateStatus,
}: OrderLogisticsSectionProps) {
  const unchanged =
    selectedStatus === order.status &&
    trackingNumber === (order.trackingNumber || "") &&
    shippingCarrier === (order.shippingCarrier || "");

  return (
    <div className="bg-[var(--background)] p-4 rounded-xl border border-[var(--border-color)]">
      <h3 className="text-xs font-bold uppercase tracking-widest text-[var(--muted)] mb-4 flex items-center gap-2">
        <Truck className="w-4 h-4" /> Gestión Logística
      </h3>

      <div className="space-y-4">
        <div>
          <label className="block text-xs text-[var(--muted)] mb-3">Selecciona el Estado del Pedido</label>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {STATUS_OPTIONS.map((statusOp) => {
              const Icon = statusOp.icon;
              const isSelected = selectedStatus === statusOp.id;
              return (
                <button
                  key={statusOp.id}
                  onClick={() => onStatusChange(statusOp.id)}
                  className={`flex flex-col items-center justify-center p-3 rounded-xl border transition-all duration-200 ${
                    isSelected
                      ? statusOp.activeClass
                      : "border-[var(--border-color)] bg-[var(--surface)] hover:bg-[var(--background)] hover:border-[var(--muted)]"
                  }`}
                >
                  <Icon className={`w-5 h-5 mb-1.5 ${isSelected ? statusOp.colorClass : "text-[var(--muted)]"}`} />
                  <span className={`text-[10px] font-medium text-center leading-tight ${isSelected ? "text-[var(--foreground)]" : "text-[var(--muted)]"}`}>
                    {statusOp.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <AnimatePresence>
          {selectedStatus === "SHIPPED" && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="space-y-3 overflow-hidden"
            >
              <div>
                <label className="block text-xs text-[var(--muted)] mb-1">Agencia de Transportes o Buses</label>
                <input
                  type="text"
                  value={shippingCarrier}
                  onChange={(e) => onCarrierChange(e.target.value)}
                  placeholder="Ej: Inter Rapidísimo, Flota Macarena"
                  className="w-full px-3 py-2 bg-[var(--surface)] border border-[var(--border-color)] rounded-lg text-sm focus:border-primary outline-none"
                />
              </div>
              <div>
                <label className="block text-xs text-[var(--muted)] mb-1">Número de Guía o Datos del Conductor (Nombre, Celular, Placa)</label>
                <textarea
                  value={trackingNumber}
                  onChange={(e) => onTrackingChange(e.target.value)}
                  placeholder="Ej: Guía 12345 o Conductor Juan Perez, Cel: 3001234567, Placa XYZ-123"
                  rows={2}
                  className="w-full px-3 py-2 bg-[var(--surface)] border border-[var(--border-color)] rounded-lg text-sm focus:border-primary outline-none resize-none"
                />
              </div>
              <button
                onClick={onSendShippingWhatsApp}
                disabled={!shippingCarrier || !trackingNumber}
                className="w-full mt-2 flex items-center justify-center gap-2 py-2 bg-green-500/10 text-green-600 dark:text-green-400 border border-green-500/20 text-sm font-medium rounded-lg hover:bg-green-500/20 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <MessageCircle className="w-4 h-4" /> Notificar Envío por WhatsApp
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        <button
          onClick={onUpdateStatus}
          disabled={updating || unchanged}
          className="w-full py-2 bg-primary text-white text-sm font-medium rounded-lg hover:bg-primary/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed mt-2"
        >
          {updating ? "Guardando..." : "Guardar y Actualizar Estado"}
        </button>
      </div>
    </div>
  );
}
