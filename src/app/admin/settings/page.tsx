"use client";

import { Save, Building, Bell, CreditCard, Globe, MessageCircle } from "lucide-react";
import { useState, useEffect } from "react";
import { isAxiosError } from "axios";
import { api } from "@/lib/api";
import { useNotification } from "@/components/ui/notification-provider";
import { SettingsGeneralTab } from "@/components/admin/settings/SettingsGeneralTab";
import { SettingsNotificationsTab, SettingsPaymentsTab, SettingsRegionTab } from "@/components/admin/settings/SettingsExtraTabs";
import { SettingsWhatsappTab } from "@/components/admin/settings/SettingsWhatsappTab";

const INITIAL_SETTINGS = {
  storeName: "", supportEmail: "", nit: "", phone: "", address: "", bannerMessage: "",
  currency: "COP", region: "CO", taxRate: 0, wompiPublicKey: "",
  emailNotifications: true, orderNotifications: true,
  madeToOrderMonthlyLimit: "" as string | number, bankTransferInfo: "", associationsText: "",
  businessHours: "", mapsLink: "", repairPrices: "", appointmentInfo: "", advisorWhatsapp: "",
};

const TABS = [
  { key: "general", label: "Información General", icon: Building },
  { key: "region", label: "Moneda y Región", icon: Globe },
  { key: "payments", label: "Pagos e Impuestos", icon: CreditCard },
  { key: "notifications", label: "Notificaciones del Sistema", icon: Bell },
  { key: "whatsapp", label: "Asistente de WhatsApp", icon: MessageCircle },
] as const;

export default function AdminSettings() {
  const [activeTab, setActiveTab] = useState("general");
  const [settings, setSettings] = useState(INITIAL_SETTINGS);
  const [madeToOrderUsed, setMadeToOrderUsed] = useState(0);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const { showNotification } = useNotification();

  useEffect(() => {
    api.get("/settings").then((res) => {
      setSettings({
        storeName: res.data.storeName || "",
        supportEmail: res.data.supportEmail || "",
        nit: res.data.nit || "",
        phone: res.data.phone || "",
        address: res.data.address || "",
        bannerMessage: res.data.bannerMessage || "",
        currency: res.data.currency || "COP",
        region: res.data.region || "CO",
        taxRate: res.data.taxRate || 0,
        wompiPublicKey: res.data.wompiPublicKey || "",
        emailNotifications: res.data.emailNotifications ?? true,
        orderNotifications: res.data.orderNotifications ?? true,
        madeToOrderMonthlyLimit: res.data.madeToOrderMonthlyLimit ?? "",
        bankTransferInfo: res.data.bankTransferInfo || "",
        associationsText: (res.data.associations || []).join("\n"),
        businessHours: res.data.businessHours || "",
        mapsLink: res.data.mapsLink || "",
        repairPrices: res.data.repairPrices || "",
        appointmentInfo: res.data.appointmentInfo || "",
        advisorWhatsapp: res.data.advisorWhatsapp || "",
      });
      setMadeToOrderUsed(res.data.madeToOrderUsed ?? 0);
      setLoading(false);
    }).catch((err) => {
      console.error(err);
      setLoading(false);
    });
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) =>
    setSettings((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  const handleUpdate = (patch: Record<string, any>) =>
    setSettings((prev) => ({ ...prev, ...patch }));

  const handleSave = async () => {
    setSaving(true);
    try {
      const { associationsText, ...rest } = settings;
      await api.put("/settings", { ...rest, associations: associationsText.split("\n").map((a) => a.trim()).filter(Boolean) });
      showNotification("Configuración guardada correctamente", "success");
    } catch (err) {
      console.error(err);
      showNotification((isAxiosError(err) && err.response?.data?.error) || "Error al guardar la configuración", "error");
    }
    setSaving(false);
  };

  if (loading) return <div className="p-10 text-[var(--muted)]">Cargando configuración...</div>;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-sans font-semibold tracking-tight text-[var(--foreground)]">Configuración de la Tienda</h1>
          <p className="text-sm text-[var(--muted)]">Ajusta los parámetros generales del sistema.</p>
        </div>
        <button disabled={saving} onClick={handleSave} className="flex items-center gap-2 px-6 py-2 bg-primary text-white rounded-xl text-sm font-medium hover:bg-primary/90 transition-colors">
          <Save className="w-4 h-4" /> {saving ? "Guardando..." : "Guardar Cambios"}
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1 space-y-2">
          {TABS.map(({ key, label, icon: Icon }) => (
            <button key={key} onClick={() => setActiveTab(key)} className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors text-left ${activeTab === key ? "bg-primary/10 text-primary" : "text-[var(--muted)] hover:bg-[var(--surface)] hover:text-[var(--foreground)]"}`}>
              <Icon className="w-4 h-4" /> {label}
            </button>
          ))}
        </div>

        <div className="lg:col-span-2">
          {activeTab === "general" && <SettingsGeneralTab settings={settings} madeToOrderUsed={madeToOrderUsed} onChange={handleChange} onUpdate={handleUpdate} />}
          {activeTab === "region" && <SettingsRegionTab settings={settings} onChange={handleChange} onUpdate={handleUpdate} />}
          {activeTab === "payments" && <SettingsPaymentsTab settings={settings} onChange={handleChange} onUpdate={handleUpdate} />}
          {activeTab === "whatsapp" && <SettingsWhatsappTab settings={settings} onChange={handleChange} onUpdate={handleUpdate} onGoToGeneral={() => setActiveTab("general")} />}
          {activeTab === "notifications" && <SettingsNotificationsTab settings={settings} onUpdate={handleUpdate} />}
        </div>
      </div>
    </div>
  );
}
