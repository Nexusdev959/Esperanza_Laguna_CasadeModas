"use client";

export function SettingsWhatsappTab({
  settings,
  onChange,
  onUpdate,
  onGoToGeneral,
}: {
  settings: any;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onUpdate: (patch: Record<string, any>) => void;
  onGoToGeneral: () => void;
}) {
  return (
    <div className="bg-[var(--surface)] border border-[var(--border-color)] rounded-2xl shadow-sm p-6 space-y-6 animate-fade-in-up">
      <div className="border-b border-[var(--border-color)] pb-2">
        <h2 className="text-lg font-medium text-[var(--foreground)]">Asistente de WhatsApp</h2>
        <p className="text-xs text-[var(--muted)] mt-1">
          Lo que el bot responde a los clientes. Los cambios se ven en WhatsApp en menos de un minuto. Si dejas un campo vacío, el bot no muestra esa línea.
        </p>
      </div>
      <div className="space-y-4">
        <div className="space-y-2">
          <label htmlFor="businessHours" className="text-xs font-medium text-[var(--foreground)]">Horario de atención</label>
          <textarea id="businessHours" rows={2} maxLength={300} value={settings.businessHours} onChange={(e) => onUpdate({ businessHours: e.target.value })} placeholder={"Lunes a viernes de 8:00 a. m. a 6:00 p. m.\nSábados de 8:00 a. m. a 1:00 p. m."} className="w-full px-4 py-2 bg-[var(--background)] border border-[var(--border-color)] rounded-xl text-sm focus:border-primary focus:ring-1 focus:ring-primary outline-none resize-none" />
          <p className="text-xs text-[var(--muted)]">Aparece cuando preguntan el horario y cuando piden hablar con una asesora.</p>
        </div>
        <div className="space-y-2">
          <label htmlFor="mapsLink" className="text-xs font-medium text-[var(--foreground)]">Enlace de Google Maps</label>
          <input id="mapsLink" type="url" name="mapsLink" value={settings.mapsLink} onChange={onChange} placeholder="https://maps.app.goo.gl/..." className="w-full px-4 py-2 bg-[var(--background)] border border-[var(--border-color)] rounded-xl text-sm focus:border-primary focus:ring-1 focus:ring-primary outline-none" />
          <p className="text-xs text-[var(--muted)]">
            La dirección se toma de <button type="button" onClick={onGoToGeneral} className="underline hover:text-[var(--foreground)]">Información General</button>{settings.address ? `: ${settings.address}` : " (aún está vacía)"}. Solo se aceptan enlaces que empiecen por https://.
          </p>
        </div>
        <div className="space-y-2">
          <label htmlFor="repairPrices" className="text-xs font-medium text-[var(--foreground)]">Precios de arreglos y confección a medida</label>
          <textarea id="repairPrices" rows={3} maxLength={600} value={settings.repairPrices} onChange={(e) => onUpdate({ repairPrices: e.target.value })} placeholder={"Ruedos desde $15.000\nConfección a medida: cotización después de la cita"} className="w-full px-4 py-2 bg-[var(--background)] border border-[var(--border-color)] rounded-xl text-sm focus:border-primary focus:ring-1 focus:ring-primary outline-none resize-none" />
        </div>
        <div className="space-y-2">
          <label htmlFor="appointmentInfo" className="text-xs font-medium text-[var(--foreground)]">Cómo agendar una cita</label>
          <textarea id="appointmentInfo" rows={3} maxLength={500} value={settings.appointmentInfo} onChange={(e) => onUpdate({ appointmentInfo: e.target.value })} placeholder="Cuéntanos qué día y hora te queda bien, y una asesora te confirma." className="w-full px-4 py-2 bg-[var(--background)] border border-[var(--border-color)] rounded-xl text-sm focus:border-primary focus:ring-1 focus:ring-primary outline-none resize-none" />
        </div>
        <div className="space-y-2">
          <label htmlFor="advisorWhatsapp" className="text-xs font-medium text-[var(--foreground)]">WhatsApp de la asesora</label>
          <input id="advisorWhatsapp" type="tel" name="advisorWhatsapp" value={settings.advisorWhatsapp} onChange={onChange} placeholder="573001234567" className="w-full px-4 py-2 bg-[var(--background)] border border-[var(--border-color)] rounded-xl text-sm focus:border-primary focus:ring-1 focus:ring-primary outline-none" />
          <p className="text-xs text-[var(--muted)]">
            Cuando el cliente toca <span className="font-medium text-[var(--foreground)]">Hablar con asesora</span>, recibe un botón que abre el chat con este número y un mensaje listo con su pedido. Los clientes verán este número.
            Si lo dejas vacío, el bot se pausa 12 horas y el cliente queda esperando en el número de la tienda.
          </p>
        </div>
      </div>
    </div>
  );
}
