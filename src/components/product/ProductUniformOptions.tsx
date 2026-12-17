"use client";

import { Check, Users } from "lucide-react";
import { ClubMember, RH_OPTIONS } from "@/store/cart";
import { OTHER_UNION, ProductUnionAndOptions } from "./ProductUnionAndOptions";

export { OTHER_UNION };

export function ProductUniformOptions(props: {
  product: any; sizes: string[]; size: string; setSelectedSize: (s: string) => void;
  isUniform: boolean; lotMode: boolean; quantity: number;
  insigniaBanda: boolean; setInsigniaBanda: (v: boolean) => void;
  insigniaCamisa: boolean; setInsigniaCamisa: (v: boolean) => void;
  insignias: string | undefined; discount: number; money: (n: number) => string;
  wearers: ClubMember[]; setWearers: (w: ClubMember[]) => void;
  personalization: string; setPersonalization: (v: string) => void;
  needsUnion: boolean; isOtherUnion: boolean; union: string; setSelectedUnion: (v: string) => void;
  unions: string[]; selectedAssociation: string; setSelectedAssociation: (v: string) => void;
  associations: string[]; otherUnion: string; setOtherUnion: (v: string) => void;
  options: string[]; optionLabel: string; optionUnits: number;
  optionQty: Record<string, number>; setOption: (o: string, q: number) => void;
}) {
  const { product, sizes, size, setSelectedSize, isUniform, lotMode, quantity, insigniaBanda, setInsigniaBanda, insigniaCamisa, setInsigniaCamisa, insignias, discount, money, wearers, setWearers, personalization, setPersonalization } = props;

  return (
    <>
      {sizes.length > 0 && !lotMode && (
        <div className="mb-6">
          <span className="block text-xs font-medium text-[var(--foreground)] mb-3">Talla</span>
          <div className="grid grid-cols-4 gap-2">
            {sizes.map((s) => (
              <button key={s} onClick={() => setSelectedSize(s)} aria-pressed={size === s} className={`py-2 rounded-lg border text-xs font-medium transition-all ${size === s ? "border-primary bg-primary/5 text-primary" : "border-[var(--border-color)] text-[var(--muted)] hover:border-[var(--foreground)] hover:text-[var(--foreground)]"}`}>{s}</button>
            ))}
          </div>
        </div>
      )}
      {lotMode && (
        <div className="mb-6 flex items-start gap-3 px-4 py-3 rounded-xl border border-primary/30 bg-primary/5">
          <Users className="w-4 h-4 mt-0.5 shrink-0 text-primary" />
          <p className="text-xs text-[var(--foreground)] leading-relaxed"><span className="font-semibold">Pedido por lote.</span> En el carrito anotarás el nombre del club y, por cada integrante, su nombre, RH y talla.</p>
        </div>
      )}
      {isUniform && (
        <fieldset className="mb-6">
          <legend className="block text-xs font-medium text-[var(--foreground)] mb-3">Insignias</legend>
          <div className="grid grid-cols-2 gap-2">
            {([["Banda", insigniaBanda, setInsigniaBanda], ["Camisa", insigniaCamisa, setInsigniaCamisa]] as const).map(([label, on, toggle]) => (
              <button key={label} type="button" onClick={() => toggle(!on)} aria-pressed={on} aria-label={`Insignias en la ${label.toLowerCase()}`} className={`flex items-center gap-2.5 px-3 py-3 rounded-xl border text-left transition-all ${on ? "border-primary bg-primary/5" : "border-[var(--border-color)] hover:border-[var(--foreground)]/40"}`}>
                <span className={`w-5 h-5 rounded-md border flex items-center justify-center shrink-0 transition-colors ${on ? "bg-primary border-primary text-white" : "border-[var(--border-color)]"}`}>{on && <Check className="w-3.5 h-3.5" />}</span>
                <span className="flex flex-col"><span className="text-sm font-medium text-[var(--foreground)]">{label}</span><span className="text-[11px] text-[var(--muted)]">{on ? "Con insignias" : "Sin insignias"}</span></span>
              </button>
            ))}
          </div>
          <p className={`text-[11px] mt-2 ${insignias === "COMPLETAS" ? "text-[var(--muted)]" : "text-amber-700 dark:text-amber-400"}`}>
            {insignias === "COMPLETAS" ? "Las insignias de banda y camisa están incluidas en el precio." : insignias === "NINGUNA" ? (discount > 0 ? `Sin ninguna insignia: ahorras ${money(discount)} por uniforme.` : "Sin ninguna insignia. El precio no cambia para este uniforme.") : "Quitar las insignias de una sola pieza no cambia el precio."}
          </p>
        </fieldset>
      )}
      {isUniform && !lotMode && (
        <fieldset className="mb-6">
          <legend className="block text-xs font-medium text-[var(--foreground)] mb-2">{quantity > 1 ? "¿Quiénes lo usarán?" : "¿Quién lo usará?"} <span className="font-normal text-[var(--muted)]">Va en las insignias de nombre y RH</span></legend>
          <div className="space-y-2">
            {wearers.map((w, n) => (
              <div key={n} className="grid grid-cols-[1fr_5.5rem] gap-2">
                <input value={w.name} onChange={(e) => setWearers(wearers.map((x, k) => (k === n ? { ...x, name: e.target.value } : x)))} maxLength={80} placeholder={quantity > 1 ? `Nombre en la insignia (${n + 1})` : "Nombre en la insignia"} aria-label={`Nombre en la insignia del uniforme ${n + 1}`} className="min-w-0 px-4 py-2.5 bg-[var(--surface)] border border-[var(--border-color)] rounded-xl text-sm outline-none focus:border-primary transition-colors" />
                <select value={w.rh} onChange={(e) => setWearers(wearers.map((x, k) => (k === n ? { ...x, rh: e.target.value } : x)))} aria-label={`RH del uniforme ${n + 1}`} className="px-3 py-2.5 bg-[var(--surface)] border border-[var(--border-color)] rounded-xl text-sm outline-none focus:border-primary transition-colors">
                  <option value="">RH</option>
                  {RH_OPTIONS.map((rh) => <option key={rh} value={rh}>{rh}</option>)}
                </select>
              </div>
            ))}
          </div>
        </fieldset>
      )}
      {product.requiresPersonalization && (
        <div className="mb-6">
          <label htmlFor="personalization" className="block text-xs font-medium text-[var(--foreground)] mb-2">Nombre en la insignia</label>
          <input id="personalization" value={personalization} onChange={(e) => setPersonalization(e.target.value)} maxLength={80} placeholder="Ej: Club Orión" className="w-full px-4 py-3 bg-[var(--surface)] border border-[var(--border-color)] rounded-xl text-sm outline-none focus:border-primary transition-colors" />
          <p className="text-[11px] text-[var(--muted)] mt-1.5">Escríbelo tal como debe bordarse. Para varios nombres, añade cada uno por separado.</p>
        </div>
      )}
      <ProductUnionAndOptions {...props} />
    </>
  );
}
