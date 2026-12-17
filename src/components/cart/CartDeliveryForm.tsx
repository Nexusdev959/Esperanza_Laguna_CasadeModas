"use client";

export type DeliveryMethod = "NATIONAL_SHIPPING" | "MEDELLIN_DELIVERY" | "STORE_PICKUP";

const DELIVERY_OPTIONS: { value: DeliveryMethod; label: string; hint: string }[] = [
  { value: "NATIONAL_SHIPPING", label: "Envío fuera de Medellín", hint: "El envío corre por tu cuenta: el flete se le paga a la transportadora y no está incluido en el total." },
  { value: "MEDELLIN_DELIVERY", label: "Domicilio en Medellín", hint: "El domicilio corre por tu cuenta: lo cobra la plataforma de domicilios según la distancia." },
  { value: "STORE_PICKUP", label: "Recoger en tienda", hint: "Sin costo. Presentas el código de tu pedido." },
];

const INPUT_CLS = "w-full p-2 bg-[var(--background)] border border-[var(--border-color)] rounded-xl text-sm outline-none text-[var(--foreground)] focus:border-primary transition-colors";

export function CartDeliveryForm(props: {
  deliveryMethod: DeliveryMethod;
  setDeliveryMethod: (v: DeliveryMethod) => void;
  uniforms: number;
  freeShippingMin: number;
  isLoggedIn: boolean;
  contact: { name: string; phone: string; email: string };
  setContact: (c: { name: string; phone: string; email: string }) => void;
  addresses: any[];
  selectedAddress: string;
  setSelectedAddress: (v: string) => void;
  notes: string;
  setNotes: (v: string) => void;
  onLoginClick: () => void;
}) {
  const { deliveryMethod, setDeliveryMethod, uniforms, freeShippingMin, isLoggedIn, contact, setContact, addresses, selectedAddress, setSelectedAddress, notes, setNotes, onLoginClick } = props;

  return (
    <>
      <fieldset className="space-y-2">
        <legend className="text-sm font-medium text-[var(--foreground)] mb-2">¿Cómo recibes tu pedido?</legend>
        {DELIVERY_OPTIONS.map((opt) => (
          <label key={opt.value} className={`flex items-start gap-3 p-3 rounded-xl border cursor-pointer transition-colors ${deliveryMethod === opt.value ? "border-primary bg-primary/5" : "border-[var(--border-color)] hover:bg-[var(--foreground)]/5"}`}>
            <input type="radio" name="delivery" value={opt.value} checked={deliveryMethod === opt.value} onChange={() => setDeliveryMethod(opt.value)} className="mt-0.5 accent-[#2ec4a6]" />
            <span className="flex flex-col">
              <span className="text-sm text-[var(--foreground)]">{opt.label}</span>
              <span className="text-xs text-[var(--muted)]">{opt.value === "NATIONAL_SHIPPING" && uniforms >= freeShippingMin ? "Gratis por tierra: con 10 o más uniformes el flete lo asume la tienda." : opt.hint}</span>
            </span>
          </label>
        ))}
      </fieldset>

      <div className="space-y-2">
        <span className="block text-sm font-medium text-[var(--foreground)]">Datos de contacto</span>
        {!isLoggedIn && <input type="text" autoComplete="name" placeholder="Tu nombre completo" aria-label="Tu nombre completo" value={contact.name} onChange={(e) => setContact({ ...contact, name: e.target.value })} className={INPUT_CLS} />}
        <input type="tel" autoComplete="tel" placeholder="Teléfono / WhatsApp" aria-label="Teléfono o WhatsApp" value={contact.phone} onChange={(e) => setContact({ ...contact, phone: e.target.value })} className={INPUT_CLS} />
        {!isLoggedIn && (
          <>
            <input type="email" autoComplete="email" placeholder="Correo (opcional, para el recibo)" aria-label="Correo electrónico" value={contact.email} onChange={(e) => setContact({ ...contact, email: e.target.value })} className={INPUT_CLS} />
            <p className="text-xs text-[var(--muted)]">
              Compras sin cuenta: guarda el código del pedido para rastrearlo.{" "}
              <button type="button" onClick={onLoginClick} className="underline underline-offset-2 hover:text-primary">Inicia sesión</button> si ya tienes una.
            </p>
          </>
        )}
      </div>

      {deliveryMethod !== "STORE_PICKUP" && (
        <div className="space-y-2">
          <label className="text-sm font-medium text-[var(--foreground)]">Dirección de entrega</label>
          {addresses.length > 0 && (
            <select value={selectedAddress} onChange={(e) => setSelectedAddress(e.target.value)} aria-label="Seleccionar dirección guardada" className={INPUT_CLS}>
              <option value="">Selecciona una dirección o escríbela</option>
              {addresses.map((a) => <option key={a.id} value={`${a.street}, ${a.city}, ${a.state}`}>{a.name} - {a.street}, {a.city}</option>)}
            </select>
          )}
          <input type="text" autoComplete="street-address" placeholder={deliveryMethod === "MEDELLIN_DELIVERY" ? "Dirección y barrio en Medellín" : "Dirección, ciudad y departamento"} value={selectedAddress} onChange={(e) => setSelectedAddress(e.target.value)} className={INPUT_CLS} />
        </div>
      )}

      <div className="space-y-2">
        <label htmlFor="order-notes" className="text-sm font-medium text-[var(--foreground)]">Detalles de tu pedido <span className="text-[var(--muted)] font-normal">(opcional)</span></label>
        <textarea id="order-notes" value={notes} onChange={(e) => setNotes(e.target.value)} maxLength={1000} rows={2} placeholder="Indicaciones para el taller o la entrega..." className={`${INPUT_CLS} resize-none`} />
      </div>
    </>
  );
}
