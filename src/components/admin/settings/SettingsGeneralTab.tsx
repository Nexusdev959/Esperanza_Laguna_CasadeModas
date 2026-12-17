"use client";

export function SettingsGeneralTab({
  settings,
  madeToOrderUsed,
  onChange,
  onUpdate,
}: {
  settings: any;
  madeToOrderUsed: number;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onUpdate: (patch: Record<string, any>) => void;
}) {
  return (
    <div className="bg-[var(--surface)] border border-[var(--border-color)] rounded-2xl shadow-sm p-6 space-y-6 animate-fade-in-up">
      <h2 className="text-lg font-medium text-[var(--foreground)] mb-4 border-b border-[var(--border-color)] pb-2">
        Detalles de la Organización
      </h2>

      <div className="space-y-4">
        <div className="space-y-2">
          <label className="text-xs font-medium text-[var(--foreground)]">Nombre de la Tienda</label>
          <input type="text" name="storeName" value={settings.storeName} onChange={onChange} className="w-full px-4 py-2 bg-[var(--background)] border border-[var(--border-color)] rounded-xl text-sm focus:border-primary focus:ring-1 focus:ring-primary outline-none" />
        </div>
        <div className="space-y-2">
          <label htmlFor="nit" className="text-xs font-medium text-[var(--foreground)]">NIT</label>
          <input id="nit" type="text" name="nit" value={settings.nit} onChange={onChange} placeholder="Ej. 33283538-4" className="w-full px-4 py-2 bg-[var(--background)] border border-[var(--border-color)] rounded-xl text-sm focus:border-primary focus:ring-1 focus:ring-primary outline-none" />
          <p className="text-xs text-[var(--muted)]">Aparece en cotizaciones, recibos y respuestas de PQRS.</p>
        </div>
        <div className="space-y-2">
          <label className="text-xs font-medium text-[var(--foreground)]">Correo de Contacto (Soporte)</label>
          <p className="text-xs text-[var(--muted)]">Aparece en cotizaciones, recibos y respuestas de PQRS.</p>
          <input type="email" name="supportEmail" value={settings.supportEmail} onChange={onChange} className="w-full px-4 py-2 bg-[var(--background)] border border-[var(--border-color)] rounded-xl text-sm focus:border-primary focus:ring-1 focus:ring-primary outline-none" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <label className="text-xs font-medium text-[var(--foreground)]">Teléfono Principal</label>
            <input type="tel" name="phone" value={settings.phone} onChange={onChange} className="w-full px-4 py-2 bg-[var(--background)] border border-[var(--border-color)] rounded-xl text-sm focus:border-primary focus:ring-1 focus:ring-primary outline-none" />
          </div>
          <div className="space-y-2">
            <label className="text-xs font-medium text-[var(--foreground)]">Dirección Física (Opcional)</label>
            <input type="text" name="address" value={settings.address} onChange={onChange} placeholder="Ej. Calle Central #123" className="w-full px-4 py-2 bg-[var(--background)] border border-[var(--border-color)] rounded-xl text-sm focus:border-primary focus:ring-1 focus:ring-primary outline-none" />
          </div>
        </div>
      </div>

      <div className="pt-4 space-y-4">
        <h2 className="text-lg font-medium text-[var(--foreground)] mb-4 border-b border-[var(--border-color)] pb-2">
          Políticas de la Tienda
        </h2>
        <div className="space-y-2">
          <label className="text-xs font-medium text-[var(--foreground)]">Mensaje de Banner Principal</label>
          <input type="text" name="bannerMessage" value={settings.bannerMessage} onChange={onChange} placeholder="Ej. Envíos gratis..." className="w-full px-4 py-2 bg-[var(--background)] border border-[var(--border-color)] rounded-xl text-sm focus:border-primary focus:ring-1 focus:ring-primary outline-none" />
          <p className="text-xs text-[var(--muted)]">Este mensaje aparecerá en la parte superior de la página principal si está activo.</p>
        </div>
        <div className="space-y-2">
          <label htmlFor="madeToOrderMonthlyLimit" className="text-xs font-medium text-[var(--foreground)]">Cupo mensual de uniformes completos</label>
          <input id="madeToOrderMonthlyLimit" type="number" min="0" name="madeToOrderMonthlyLimit" value={settings.madeToOrderMonthlyLimit} onChange={onChange} placeholder="Vacío = sin límite" className="w-full px-4 py-2 bg-[var(--background)] border border-[var(--border-color)] rounded-xl text-sm focus:border-primary focus:ring-1 focus:ring-primary outline-none" />
          <p className="text-xs text-[var(--muted)]">
            Este mes van <span className="font-semibold text-[var(--foreground)]">{madeToOrderUsed}</span> uniformes en el taller. Insignias y parches no cuentan.
            Al marcar un pedido como Entregado o Cancelado, sus unidades vuelven al cupo. Un pedido sin anticipo solo reserva cupo por 48 horas. El día 1 de cada mes se reinicia.
          </p>
        </div>
        <div className="space-y-2">
          <label htmlFor="associations" className="text-xs font-medium text-[var(--foreground)]">Sugerencias de asociaciones y misiones</label>
          <textarea id="associations" rows={5} value={settings.associationsText} onChange={(e) => onUpdate({ associationsText: e.target.value })} placeholder={"Una por línea, por ejemplo:\nAsociación Noroccidental\nAsociación del Caribe"} className="w-full px-4 py-2 bg-[var(--background)] border border-[var(--border-color)] rounded-xl text-sm focus:border-primary focus:ring-1 focus:ring-primary outline-none resize-none" />
          <p className="text-xs text-[var(--muted)]">
            El cliente escribe su asociación o misión; estas aparecen como sugerencias mientras escribe para evitar errores. Puede escribir una que no esté en la lista.
          </p>
        </div>
      </div>
    </div>
  );
}
