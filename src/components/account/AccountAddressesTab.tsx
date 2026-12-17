"use client";

import { MapPin } from "lucide-react";
import { api } from "@/lib/api";

export function AccountAddressesTab(props: {
  addresses: any[];
  setAddresses: (a: any[]) => void;
  showAddressForm: boolean;
  setShowAddressForm: (v: boolean) => void;
  showNotification: (msg: string, type: "success" | "error") => void;
  confirm: (opts: { title: string; confirmText: string; danger?: boolean }) => Promise<boolean>;
}) {
  const { addresses, setAddresses, showAddressForm, setShowAddressForm, showNotification, confirm } = props;

  return (
    <div className="animate-fade-in-up">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-sans font-semibold tracking-tight text-[var(--foreground)]">Mis Direcciones</h2>
        <button onClick={() => setShowAddressForm(!showAddressForm)} className="px-4 py-2 bg-primary text-white rounded-xl text-sm font-medium hover:bg-primary/90 transition-colors">
          {showAddressForm ? "Cancelar" : "Agregar Dirección"}
        </button>
      </div>

      {showAddressForm && (
        <form
          className="bg-[var(--surface)] border border-[var(--border-color)] rounded-2xl p-6 shadow-sm mb-6 space-y-4"
          onSubmit={async (e) => {
            e.preventDefault();
            const fd = new FormData(e.currentTarget);
            try {
              const res = await api.post("/auth/addresses", {
                name: fd.get("name"), street: fd.get("street"), city: fd.get("city"),
                state: fd.get("state"), zip: fd.get("zip"), isDefault: fd.get("isDefault") === "on",
              });
              setAddresses([res.data, ...addresses]);
              setShowAddressForm(false);
              showNotification("Dirección agregada correctamente", "success");
            } catch { showNotification("Error al agregar dirección", "error"); }
          }}
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div><label className="text-xs font-medium text-[var(--foreground)]">Nombre (Ej: Casa)</label><input name="name" required className="w-full mt-1 px-4 py-2 bg-[var(--background)] border border-[var(--border-color)] rounded-xl text-sm outline-none" /></div>
            <div><label className="text-xs font-medium text-[var(--foreground)]">Dirección (Calle, Carrera)</label><input name="street" required className="w-full mt-1 px-4 py-2 bg-[var(--background)] border border-[var(--border-color)] rounded-xl text-sm outline-none" /></div>
            <div><label className="text-xs font-medium text-[var(--foreground)]">Ciudad</label><input name="city" required className="w-full mt-1 px-4 py-2 bg-[var(--background)] border border-[var(--border-color)] rounded-xl text-sm outline-none" /></div>
            <div><label className="text-xs font-medium text-[var(--foreground)]">Departamento / Estado</label><input name="state" required className="w-full mt-1 px-4 py-2 bg-[var(--background)] border border-[var(--border-color)] rounded-xl text-sm outline-none" /></div>
            <div><label className="text-xs font-medium text-[var(--foreground)]">Código Postal (Opcional)</label><input name="zip" className="w-full mt-1 px-4 py-2 bg-[var(--background)] border border-[var(--border-color)] rounded-xl text-sm outline-none" /></div>
            <div className="flex items-center space-x-2 pt-6">
              <input type="checkbox" name="isDefault" id="isDefault" className="rounded" />
              <label htmlFor="isDefault" className="text-sm text-[var(--foreground)]">Establecer como principal</label>
            </div>
          </div>
          <div className="flex justify-end mt-4"><button type="submit" className="px-6 py-2 bg-primary text-white rounded-xl text-sm font-medium">Guardar Dirección</button></div>
        </form>
      )}

      {addresses.length === 0 && !showAddressForm ? (
        <div className="bg-[var(--surface)] border border-[var(--border-color)] rounded-2xl p-6 shadow-sm text-center">
          <MapPin className="w-10 h-10 mx-auto text-[var(--muted)] mb-3" />
          <p className="text-[var(--muted)] text-sm mb-4">Aún no tienes direcciones guardadas.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {addresses.map((addr) => (
            <div key={addr.id} className="bg-[var(--surface)] border border-[var(--border-color)] rounded-2xl p-5 shadow-sm relative">
              {addr.isDefault && <span className="absolute top-4 right-4 bg-primary/10 text-primary text-xs px-2 py-1 rounded">Principal</span>}
              <h3 className="font-medium text-[var(--foreground)] mb-1">{addr.name}</h3>
              <p className="text-sm text-[var(--muted)]">{addr.street}</p>
              <p className="text-sm text-[var(--muted)]">{addr.city}, {addr.state} {addr.zip}</p>
              <button
                onClick={async () => {
                  if (await confirm({ title: "¿Eliminar esta dirección?", confirmText: "Eliminar", danger: true })) {
                    try {
                      await api.delete(`/auth/addresses/${addr.id}`);
                      setAddresses(addresses.filter((a) => a.id !== addr.id));
                      showNotification("Dirección eliminada correctamente", "success");
                    } catch { showNotification("Error al eliminar la dirección", "error"); }
                  }
                }}
                className="mt-4 text-xs text-red-500 hover:underline"
              >
                Eliminar
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
