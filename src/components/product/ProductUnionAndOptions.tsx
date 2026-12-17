"use client";

import { Minus, Plus } from "lucide-react";

export const OTHER_UNION = "__otra__";
const INPUT_CLS = "w-full px-4 py-3 bg-[var(--surface)] border border-[var(--border-color)] rounded-xl text-sm outline-none focus:border-primary transition-colors";

export function ProductUnionAndOptions(props: {
  isUniform: boolean;
  needsUnion: boolean;
  isOtherUnion: boolean;
  union: string;
  setSelectedUnion: (v: string) => void;
  unions: string[];
  selectedAssociation: string;
  setSelectedAssociation: (v: string) => void;
  associations: string[];
  otherUnion: string;
  setOtherUnion: (v: string) => void;
  options: string[];
  optionLabel: string;
  optionUnits: number;
  optionQty: Record<string, number>;
  setOption: (o: string, q: number) => void;
}) {
  const { isUniform, needsUnion, isOtherUnion, union, setSelectedUnion, unions, selectedAssociation, setSelectedAssociation, associations, otherUnion, setOtherUnion, options, optionLabel, optionUnits, optionQty, setOption } = props;

  return (
    <>
      {needsUnion && (
        <div className={`mb-6 grid gap-3 ${!isOtherUnion ? "sm:grid-cols-[3fr_2fr]" : ""}`}>
          <div>
            <label htmlFor="union" className="block text-xs font-medium text-[var(--foreground)] mb-2">Unión</label>
            <select id="union" value={isOtherUnion ? OTHER_UNION : union} onChange={(e) => setSelectedUnion(e.target.value)} className={INPUT_CLS}>
              {unions.length !== 1 && <option value="">Elige la unión</option>}
              {unions.map((u) => <option key={u} value={u}>{u}</option>)}
              {isUniform && <option value={OTHER_UNION}>Otra unión</option>}
            </select>
          </div>
          {!isOtherUnion ? (
            <div>
              <label htmlFor="association" className="block text-xs font-medium text-[var(--foreground)] mb-2">Asociación o misión</label>
              <input id="association" list="association-suggestions" value={selectedAssociation} onChange={(e) => setSelectedAssociation(e.target.value)} maxLength={120} placeholder="Escríbela" autoComplete="off" className={INPUT_CLS} />
              <datalist id="association-suggestions">{associations.map((a) => <option key={a} value={a} />)}</datalist>
            </div>
          ) : (
            <div>
              <label htmlFor="other-union" className="block text-xs font-medium text-[var(--foreground)] mb-2">¿Cuál es tu unión?</label>
              <input id="other-union" value={otherUnion} onChange={(e) => setOtherUnion(e.target.value)} maxLength={120} placeholder="Ej: Unión Colombiana del Sur" className={INPUT_CLS} />
              <p className="text-[11px] text-amber-700 dark:text-amber-400 mt-1.5">Solo fabricamos insignias de la {unions[0] ?? "Unión Colombiana del Norte"}.</p>
            </div>
          )}
        </div>
      )}
      {options.length > 0 && (
        <fieldset className="mb-6">
          <legend className="flex w-full items-baseline justify-between text-xs font-medium text-[var(--foreground)] mb-2">
            <span>¿Cuántas de cada {optionLabel.toLowerCase()}?</span>
            {optionUnits > 0 && <span className="font-normal text-[var(--muted)]">{optionUnits} en total</span>}
          </legend>
          <ul className="divide-y divide-[var(--border-color)] border border-[var(--border-color)] rounded-xl bg-[var(--surface)] overflow-hidden">
            {options.map((o) => {
              const q = optionQty[o] ?? 0;
              return (
                <li key={o} className={`flex items-center justify-between gap-3 px-4 py-2 transition-colors ${q > 0 ? "bg-primary/5" : ""}`}>
                  <span className={`text-sm ${q > 0 ? "font-medium text-[var(--foreground)]" : "text-[var(--muted)]"}`}>{o}</span>
                  <div className="flex items-center gap-1">
                    <button type="button" onClick={() => setOption(o, q - 1)} disabled={q === 0} aria-label={`Quitar una de ${o}`} className="p-1.5 rounded-lg text-[var(--muted)] hover:text-[var(--foreground)] disabled:opacity-30"><Minus className="w-3.5 h-3.5" /></button>
                    <input type="number" inputMode="numeric" min={0} value={q} onChange={(e) => setOption(o, Number(e.target.value) || 0)} aria-label={`Cantidad de ${o}`} className="w-10 text-center text-sm bg-transparent outline-none [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none" />
                    <button type="button" onClick={() => setOption(o, q + 1)} aria-label={`Agregar una de ${o}`} className="p-1.5 rounded-lg text-[var(--muted)] hover:text-[var(--foreground)]"><Plus className="w-3.5 h-3.5" /></button>
                  </div>
                </li>
              );
            })}
          </ul>
        </fieldset>
      )}
    </>
  );
}
