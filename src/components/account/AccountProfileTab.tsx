"use client";

import { api } from "@/lib/api";

export function AccountProfileTab({
  user,
  setUser,
  showNotification,
}: {
  user: any;
  setUser: (u: any) => void;
  showNotification: (msg: string, type: "success" | "error") => void;
}) {
  return (
    <div className="animate-fade-in-up">
      <h2 className="text-2xl font-sans font-semibold tracking-tight mb-6 text-[var(--foreground)]">Personalización del Perfil</h2>
      <div className="bg-[var(--surface)] border border-[var(--border-color)] rounded-2xl p-6 shadow-sm">
        <form
          className="space-y-6"
          onSubmit={async (e) => {
            e.preventDefault();
            const fd = new FormData(e.currentTarget);
            try {
              const res = await api.put("/auth/profile", { name: fd.get("name"), phone: fd.get("phone"), club: fd.get("club") });
              setUser(res.data);
              showNotification("Perfil actualizado correctamente", "success");
            } catch (error: any) {
              showNotification(error.response?.data?.error || "Error al actualizar el perfil", "error");
            }
          }}
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-xs font-medium text-[var(--foreground)]">Nombre Completo</label>
              <input name="name" type="text" defaultValue={user?.name || ""} className="w-full px-4 py-3 bg-[var(--background)] border border-[var(--border-color)] rounded-xl text-sm focus:border-primary focus:ring-1 focus:ring-primary outline-none" />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-medium text-[var(--foreground)]">Correo Electrónico</label>
              <input type="email" defaultValue={user?.email || ""} disabled className="w-full px-4 py-3 bg-[var(--background)] border border-[var(--border-color)] rounded-xl text-sm opacity-60 cursor-not-allowed" />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-medium text-[var(--foreground)]">Teléfono Móvil</label>
              <input name="phone" type="tel" defaultValue={user?.phone || ""} placeholder="+57 300 000 0000" className="w-full px-4 py-3 bg-[var(--background)] border border-[var(--border-color)] rounded-xl text-sm focus:border-primary focus:ring-1 focus:ring-primary outline-none" />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-medium text-[var(--foreground)]">Club al que perteneces</label>
              <input name="club" type="text" required minLength={2} maxLength={120} defaultValue={user?.club || ""} placeholder="Ej. Conquistadores Orión" className="w-full px-4 py-3 bg-[var(--background)] border border-[var(--border-color)] rounded-xl text-sm focus:border-primary focus:ring-1 focus:ring-primary outline-none" />
            </div>
          </div>
          <div className="pt-6 border-t border-[var(--border-color)] flex justify-end">
            <button type="submit" className="px-6 py-3 bg-primary text-white rounded-xl text-sm font-medium hover:bg-primary/90 transition-colors">Guardar Cambios</button>
          </div>
        </form>
      </div>
    </div>
  );
}
