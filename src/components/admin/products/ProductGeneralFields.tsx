"use client";

import { useState } from "react";
import { Eye } from "lucide-react";
import { ProductVisualSpecs } from "@/components/product/ProductVisualSpecs";

const DESCRIPTION_TEMPLATES = [
  { label: "+ Medidas", text: "Medidas exactas: 8 cm de ancho por 2 cm de alto" },
  { label: "+ Material", text: "Material: Tela resistente de alta durabilidad" },
  { label: "+ Borde", text: "Borde: Puntada reforzada en color verde petróleo" },
  { label: "+ Nota", text: "Se entregan dos unidades | Consultar disponibilidad" },
];

export function ProductGeneralFields({ formData, setFormData }: { formData: any; setFormData: (v: any) => void }) {
  const [showSpecsPreview, setShowSpecsPreview] = useState(false);

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <div className="space-y-4 md:col-span-2">
        <div className="space-y-2">
          <label className="text-xs font-bold uppercase tracking-wider text-[var(--muted)]">Nombre del Producto</label>
          <input
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            required
            type="text"
            placeholder="Ej. Pantalón Oficial..."
            className="w-full px-4 py-3 bg-[var(--background)] border border-[var(--border-color)] rounded-xl text-sm focus:border-primary focus:ring-1 focus:ring-primary outline-none"
          />
        </div>
        <div className="space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <label className="text-xs font-bold uppercase tracking-wider text-[var(--muted)]">Descripción y Detalles</label>
            <div className="flex flex-wrap items-center gap-1.5">
              {DESCRIPTION_TEMPLATES.map((tpl) => (
                <button
                  key={tpl.label}
                  type="button"
                  onClick={() =>
                    setFormData({
                      ...formData,
                      description: formData.description?.trim() ? `${formData.description.trim()}\n${tpl.text}` : tpl.text,
                    })
                  }
                  className="px-2 py-0.5 rounded-md bg-[var(--background)] border border-[var(--border-color)] text-[11px] text-[var(--muted)] hover:text-primary hover:border-primary/40 transition"
                >
                  {tpl.label}
                </button>
              ))}
              <button
                type="button"
                onClick={() => setShowSpecsPreview((v) => !v)}
                className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md border text-[11px] transition ${
                  showSpecsPreview
                    ? "bg-primary/15 border-primary/40 text-primary"
                    : "bg-[var(--background)] border-[var(--border-color)] text-[var(--muted)] hover:text-[var(--foreground)]"
                }`}
              >
                <Eye className="w-3 h-3" /> Vista previa
              </button>
            </div>
          </div>
          <textarea
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            rows={4}
            placeholder="Escribe los detalles del producto, o usa Clave: Valor por línea para generar tarjetas visuales..."
            className="w-full px-4 py-3 bg-[var(--background)] border border-[var(--border-color)] rounded-xl text-sm focus:border-primary focus:ring-1 focus:ring-primary outline-none resize-y"
          />
          {showSpecsPreview && formData.description?.trim() && (
            <div className="p-4 rounded-2xl bg-[#0B1412] border border-white/10">
              <p className="text-[10px] font-semibold uppercase tracking-widest text-emerald-300/70 mb-2">
                Vista previa en ficha de producto
              </p>
              <ProductVisualSpecs description={formData.description} />
            </div>
          )}
        </div>
      </div>

      <div className="space-y-4 md:col-span-1">
        <div className="space-y-2">
          <label className="text-xs font-bold uppercase tracking-wider text-[var(--muted)]">Precio (COP)</label>
          <input
            value={formData.price}
            onChange={(e) => setFormData({ ...formData, price: e.target.value })}
            required
            type="number"
            step="0.01"
            placeholder="0.00"
            className="w-full px-4 py-3 bg-[var(--background)] border border-[var(--border-color)] rounded-xl text-sm focus:border-primary focus:ring-1 focus:ring-primary outline-none"
          />
        </div>
        <div className="space-y-2 relative">
          <label className="text-xs font-bold uppercase tracking-wider text-[var(--muted)]">Público / Género</label>
          <div className="flex flex-wrap gap-2 mt-1">
            {["Damas", "Caballeros", "Niñas", "Niños", "Unisex"].map((a) => (
              <label
                key={a}
                className={`cursor-pointer px-3 py-1.5 border rounded-full text-xs font-medium transition-colors ${
                  formData.audience.includes(a)
                    ? "bg-primary text-white border-primary"
                    : "bg-transparent border-[var(--border-color)] text-[var(--foreground)] hover:border-primary/50"
                }`}
              >
                <input
                  type="checkbox"
                  className="hidden"
                  checked={formData.audience.includes(a)}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      audience: e.target.checked
                        ? [...formData.audience, a]
                        : formData.audience.filter((item: string) => item !== a),
                    })
                  }
                />
                {a}
              </label>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
