"use client";

export function SettingsRegionTab({
  settings,
  onChange,
  onUpdate,
}: {
  settings: any;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onUpdate: (patch: Record<string, any>) => void;
}) {
  return (
    <div className="bg-[var(--surface)] border border-[var(--border-color)] rounded-2xl shadow-sm p-6 space-y-6 animate-fade-in-up">
      <h2 className="text-lg font-medium text-[var(--foreground)] mb-4 border-b border-[var(--border-color)] pb-2">Moneda y Región</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <label className="text-xs font-medium text-[var(--foreground)]">Moneda Principal</label>
          <select name="currency" value={settings.currency} onChange={(e) => onUpdate({ currency: e.target.value })} className="w-full px-4 py-2 bg-[var(--background)] border border-[var(--border-color)] rounded-xl text-sm focus:border-primary focus:ring-1 focus:ring-primary outline-none">
            <option value="COP">Peso Colombiano (COP)</option>
            <option value="USD">Dólar Estadounidense (USD)</option>
          </select>
        </div>
        <div className="space-y-2">
          <label className="text-xs font-medium text-[var(--foreground)]">Región / País</label>
          <input type="text" name="region" value={settings.region} onChange={onChange} className="w-full px-4 py-2 bg-[var(--background)] border border-[var(--border-color)] rounded-xl text-sm focus:border-primary focus:ring-1 focus:ring-primary outline-none" />
        </div>
      </div>
    </div>
  );
}

export function SettingsPaymentsTab({
  settings,
  onChange,
  onUpdate,
}: {
  settings: any;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onUpdate: (patch: Record<string, any>) => void;
}) {
  return (
    <div className="bg-[var(--surface)] border border-[var(--border-color)] rounded-2xl shadow-sm p-6 space-y-6 animate-fade-in-up">
      <h2 className="text-lg font-medium text-[var(--foreground)] mb-4 border-b border-[var(--border-color)] pb-2">Pagos e Impuestos</h2>
      <div className="space-y-4">
        <div className="space-y-2">
          <label className="text-xs font-medium text-[var(--foreground)]">Impuesto Predeterminado (%)</label>
          <input type="number" name="taxRate" value={settings.taxRate} onChange={onChange} placeholder="Ej. 19" className="w-full px-4 py-2 bg-[var(--background)] border border-[var(--border-color)] rounded-xl text-sm focus:border-primary focus:ring-1 focus:ring-primary outline-none" />
        </div>
        <div className="space-y-2">
          <label className="text-xs font-medium text-[var(--foreground)]">Clave Pública Wompi</label>
          <input type="text" name="wompiPublicKey" value={settings.wompiPublicKey} readOnly className="w-full px-4 py-2 bg-[var(--background)] border border-[var(--border-color)] rounded-xl text-sm text-[var(--muted)] cursor-not-allowed outline-none" />
          <p className="text-xs text-[var(--muted)]">Por seguridad, la configuración de pagos solo se cambia en el servidor, no desde este panel.</p>
        </div>
        <div className="space-y-2">
          <label htmlFor="bankTransferInfo" className="text-xs font-medium text-[var(--foreground)]">Datos para pago por transferencia</label>
          <textarea id="bankTransferInfo" rows={4} maxLength={500} value={settings.bankTransferInfo} onChange={(e) => onUpdate({ bankTransferInfo: e.target.value })} placeholder={"Bancolombia Ahorros 000-000000-00\nTitular: Esperanza Laguna\nNequi: 300 000 0000"} className="w-full px-4 py-2 bg-[var(--background)] border border-[var(--border-color)] rounded-xl text-sm focus:border-primary focus:ring-1 focus:ring-primary outline-none resize-none" />
          <p className="text-xs text-[var(--muted)]">
            Es lo que ve el cliente al pagar por transferencia. Si lo dejas vacío, solo se ofrece el pago por Wompi. Revísalo con cuidado: un número equivocado manda el dinero a otra cuenta.
          </p>
        </div>
      </div>
    </div>
  );
}

export function SettingsNotificationsTab({
  settings,
  onUpdate,
}: {
  settings: any;
  onUpdate: (patch: Record<string, any>) => void;
}) {
  return (
    <div className="bg-[var(--surface)] border border-[var(--border-color)] rounded-2xl shadow-sm p-6 space-y-6 animate-fade-in-up">
      <h2 className="text-lg font-medium text-[var(--foreground)] mb-4 border-b border-[var(--border-color)] pb-2">Notificaciones del Sistema</h2>
      <div className="space-y-4">
        <label className="flex items-center gap-3 cursor-pointer">
          <input type="checkbox" checked={settings.emailNotifications} onChange={(e) => onUpdate({ emailNotifications: e.target.checked })} className="w-4 h-4 text-primary focus:ring-primary border-[var(--border-color)] rounded" />
          <div>
            <p className="text-sm font-medium text-[var(--foreground)]">Notificaciones por Correo</p>
            <p className="text-xs text-[var(--muted)]">Enviar correos a los clientes cuando realizan un pedido o envían un PQRS.</p>
          </div>
        </label>
        <label className="flex items-center gap-3 cursor-pointer">
          <input type="checkbox" checked={settings.orderNotifications} onChange={(e) => onUpdate({ orderNotifications: e.target.checked })} className="w-4 h-4 text-primary focus:ring-primary border-[var(--border-color)] rounded" />
          <div>
            <p className="text-sm font-medium text-[var(--foreground)]">Alertas de Nuevo Pedido</p>
            <p className="text-xs text-[var(--muted)]">Recibir un correo en la cuenta de soporte cuando ingrese un nuevo pedido.</p>
          </div>
        </label>
      </div>
    </div>
  );
}
