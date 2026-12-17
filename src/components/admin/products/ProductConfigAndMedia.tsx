"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Box, Clock } from "lucide-react";

export function ProductConfigAndMedia({ formData, setFormData }: { formData: any; setFormData: (v: any) => void }) {
  return (
    <div className="space-y-6">
      <div className="space-y-4">
        <label className="text-xs font-bold uppercase tracking-wider text-[var(--muted)] flex items-center gap-2">
          <Box className="w-4 h-4" /> Configuración de Producto
        </label>

        <label className="flex items-center gap-3 cursor-pointer p-3 border border-[var(--border-color)] rounded-xl hover:bg-[var(--background)] transition-colors">
          <input
            type="checkbox"
            className="w-4 h-4 text-primary rounded border-[var(--border-color)] focus:ring-primary"
            checked={formData.requiresPersonalization}
            onChange={(e) => setFormData({ ...formData, requiresPersonalization: e.target.checked })}
          />
          <div className="flex flex-col">
            <span className="text-sm font-medium text-[var(--foreground)]">Permitir Personalización (Insignias)</span>
            <span className="text-xs text-[var(--muted)]">El cliente deberá escribir el nombre (club, mediaslunas, etc.).</span>
          </div>
        </label>

        <label className="flex items-center gap-3 cursor-pointer p-3 border border-[var(--border-color)] rounded-xl hover:bg-[var(--background)] transition-colors">
          <input
            type="checkbox"
            className="w-4 h-4 text-primary rounded border-[var(--border-color)] focus:ring-primary"
            checked={formData.requiresUnion}
            onChange={(e) => setFormData({ ...formData, requiresUnion: e.target.checked })}
          />
          <div className="flex flex-col">
            <span className="text-sm font-medium text-[var(--foreground)]">Insignia de Unión</span>
            <span className="text-xs text-[var(--muted)]">El cliente elige la unión y su asociación. Solo se fabrican las de la Unión Colombiana del Norte.</span>
          </div>
        </label>

        <div className={`p-3 border rounded-xl transition-colors ${formData.isUniform ? "border-primary/40 bg-primary/5" : "border-[var(--border-color)]"}`}>
          <label className="flex items-center gap-3 cursor-pointer">
            <input
              type="checkbox"
              className="w-4 h-4 text-primary rounded border-[var(--border-color)] focus:ring-primary"
              checked={formData.isUniform}
              onChange={(e) => setFormData({ ...formData, isUniform: e.target.checked })}
            />
            <div className="flex flex-col">
              <span className="text-sm font-medium text-[var(--foreground)]">Uniforme completo</span>
              <span className="text-xs text-[var(--muted)]">Banda y camisa con insignias. Cuenta en el cupo mensual; 10 días hábiles por unidad y 15 en lotes desde 3.</span>
            </div>
          </label>
          {formData.isUniform && (
            <div className="mt-3 pl-7 space-y-1.5">
              <label htmlFor="noInsigniaDiscount" className="text-xs font-medium text-[var(--foreground)]">Rebaja si no lleva ninguna insignia (COP)</label>
              <input
                id="noInsigniaDiscount"
                type="number"
                min="0"
                step="1000"
                value={formData.noInsigniaDiscount}
                onChange={(e) => setFormData({ ...formData, noInsigniaDiscount: e.target.value })}
                placeholder="Ej. 25000"
                className="w-full px-4 py-2 bg-[var(--background)] border border-[var(--border-color)] rounded-xl text-sm outline-none focus:border-primary"
              />
              <p className="text-xs text-[var(--muted)]">Se descuenta solo si quita las insignias de la banda y de la camisa. Quitar una sola pieza no cambia el precio.</p>
            </div>
          )}
        </div>

        <div className="space-y-2">
          <label className="text-xs font-bold uppercase tracking-wider text-[var(--muted)]">Imágenes del Producto</label>
          <div className="border-2 border-dashed border-[var(--border-color)] rounded-xl p-6 text-center hover:bg-[var(--background)] transition-colors">
            <input
              type="file"
              multiple
              accept="image/*"
              className="hidden"
              id="product-images"
              onChange={(e) => {
                if (e.target.files) {
                  setFormData({ ...formData, images: [...formData.images, ...Array.from(e.target.files)] });
                }
              }}
            />
            <label htmlFor="product-images" className="cursor-pointer flex flex-col items-center gap-2">
              <Box className="w-6 h-6 text-[var(--muted)]" />
              <span className="text-sm text-[var(--foreground)] font-medium">Sube fotos o arrástralas aquí</span>
              <span className="text-xs text-[var(--muted)]">Seleccionadas: {formData.images?.length || 0}</span>
            </label>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <label className="text-xs font-bold uppercase tracking-wider text-[var(--muted)] flex items-center gap-2">
          <Box className="w-4 h-4" /> Modelo de Producción
        </label>
        <div className="flex bg-[var(--background)] border border-[var(--border-color)] rounded-xl p-1">
          <button type="button" onClick={() => setFormData({ ...formData, productionType: "stock" })} className={`flex-1 py-2 text-sm font-medium rounded-lg transition-colors ${formData.productionType === "stock" ? "bg-[var(--surface)] text-[var(--foreground)] shadow-sm" : "text-[var(--muted)] hover:text-[var(--foreground)]"}`}>En Stock</button>
          <button type="button" onClick={() => setFormData({ ...formData, productionType: "encargo" })} className={`flex-1 py-2 text-sm font-medium rounded-lg transition-colors ${formData.productionType === "encargo" ? "bg-[var(--surface)] text-amber-600 dark:text-amber-500 shadow-sm" : "text-[var(--muted)] hover:text-[var(--foreground)]"}`}>Bajo Encargo</button>
        </div>
      </div>

      <AnimatePresence mode="wait">
        {formData.productionType === "stock" ? (
          <motion.div key="stock" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="space-y-2">
            <p className="text-xs text-[var(--muted)]">El inventario es la suma de las cantidades de las tallas activas de arriba. Si el producto no tiene tallas, activa «Única» y escribe ahí la cantidad.</p>
          </motion.div>
        ) : (
          <motion.div key="encargo" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="space-y-2">
            <label className="text-xs font-bold uppercase tracking-wider text-[var(--muted)] flex items-center gap-2"><Clock className="w-3 h-3" /> Tiempo de Confección</label>
            <select value={formData.estimatedDays} onChange={(e) => setFormData({ ...formData, estimatedDays: e.target.value })} className="w-full px-4 py-3 bg-amber-500/10 border border-amber-500/30 text-amber-700 dark:text-amber-500 rounded-xl text-sm outline-none font-medium">
              <option value="3">3 Días Hábiles</option>
              <option value="7">1 Semana (7 Días)</option>
              <option value="15">15 Días Hábiles</option>
              <option value="30">Un Mes (30 Días)</option>
            </select>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
