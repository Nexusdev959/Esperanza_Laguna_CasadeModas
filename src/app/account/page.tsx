"use client";

import { useEffect, useState } from "react";
import { CreditCard, Mailbox, MapPin, Package, User } from "lucide-react";
import { PanelSidebar } from "@/components/panel/panel-sidebar";
import { PanelHeader } from "@/components/panel/panel-header";
import { PanelUserProvider, usePanelUser } from "@/components/panel/panel-user";
import { useNotification } from "@/components/ui/notification-provider";
import { api } from "@/lib/api";
import { AccountProfileTab } from "@/components/account/AccountProfileTab";
import { AccountOrdersTab } from "@/components/account/AccountOrdersTab";
import { AccountPaymentsTab } from "@/components/account/AccountPaymentsTab";
import { AccountPqrsTab } from "@/components/account/AccountPqrsTab";
import { AccountAddressesTab } from "@/components/account/AccountAddressesTab";

const ORDER_STATUS_MAP: Record<string, string> = {
  PENDING_ADVANCE: "Pago Inicial Pendiente",
  IN_PREPARATION: "En Preparación",
  IN_CONFECTION: "En Confección",
  QUALITY_CONTROL: "Control de Calidad",
  PENDING_FINAL_PAY: "Pago Final Pendiente",
  READY_TO_SHIP: "Listo para Envío",
  SHIPPED: "Enviado",
  DELIVERED: "Entregado",
  CANCELLED: "Cancelado",
};

const getOrderStatusLabel = (status: string) => ORDER_STATUS_MAP[status] || status;

export default function AccountPage() {
  return (
    <PanelUserProvider>
      <AccountPanel />
    </PanelUserProvider>
  );
}

function AccountPanel() {
  const [activeTab, setActiveTab] = useState("historial");
  const { user, setUser } = usePanelUser();
  const [orders, setOrders] = useState<any[]>([]);
  const [addresses, setAddresses] = useState<any[]>([]);
  const [pqrsCases, setPqrsCases] = useState<any[]>([]);
  const [showAddressForm, setShowAddressForm] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [uploadingOrder, setUploadingOrder] = useState<string | null>(null);
  const { showNotification, confirm } = useNotification();

  useEffect(() => {
    Promise.all([api.get("/orders/me"), api.get("/auth/addresses"), api.get("/pqrs/my")])
      .then(([ordersRes, addrRes, pqrsRes]) => {
        setOrders(ordersRes.data);
        setAddresses(addrRes.data);
        setPqrsCases(pqrsRes.data);
      })
      .catch(() => showNotification("No pudimos cargar toda tu información. Intenta recargar.", "error"))
      .finally(() => setIsLoading(false));
  }, [showNotification]);

  const links = [
    { id: "historial", icon: Package, label: "Historial de Compras" },
    { id: "pagos", icon: CreditCard, label: "Mis Pagos" },
    { id: "pqrs", icon: Mailbox, label: "Mis Casos PQRS" },
    { id: "perfil", icon: User, label: "Perfil" },
    { id: "direcciones", icon: MapPin, label: "Mis Direcciones" },
  ];

  return (
    <div className="flex h-screen bg-[var(--background)] overflow-hidden">
      <PanelSidebar links={links.map((l) => ({ key: l.id, icon: l.icon, label: l.label, onClick: () => setActiveTab(l.id), active: activeTab === l.id }))} />
      <main className="flex-1 overflow-y-auto bg-[var(--background)]">
        <PanelHeader title="Mi Cuenta" />
        {isLoading ? (
          <div className="flex justify-center py-24"><div className="animate-spin rounded-full h-10 w-10 border-b-2 border-[#2ec4a6]" /></div>
        ) : (
          <div className="p-6">
            {!user.club && activeTab !== "perfil" && (
              <div role="status" className="mb-6 p-4 rounded-2xl border border-amber-500/30 bg-amber-500/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <p className="text-sm text-[var(--foreground)]">Cuéntanos a qué club perteneces para atender mejor tus pedidos.</p>
                <button onClick={() => setActiveTab("perfil")} className="px-4 py-2 bg-primary text-white rounded-xl text-sm font-medium hover:bg-primary/90 transition-colors shrink-0">Completar perfil</button>
              </div>
            )}
            {activeTab === "perfil" && <AccountProfileTab user={user} setUser={setUser} showNotification={showNotification} />}
            {activeTab === "historial" && <AccountOrdersTab orders={orders} getOrderStatusLabel={getOrderStatusLabel} uploadingOrder={uploadingOrder} setUploadingOrder={setUploadingOrder} showNotification={showNotification} />}
            {activeTab === "pagos" && <AccountPaymentsTab orders={orders} getOrderStatusLabel={getOrderStatusLabel} />}
            {activeTab === "pqrs" && <AccountPqrsTab pqrsCases={pqrsCases} />}
            {activeTab === "direcciones" && <AccountAddressesTab addresses={addresses} setAddresses={setAddresses} showAddressForm={showAddressForm} setShowAddressForm={setShowAddressForm} showNotification={showNotification} confirm={confirm} />}
          </div>
        )}
      </main>
    </div>
  );
}
