"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Ruler } from "lucide-react";

const SIZE_ORDER = ["XS", "S", "M", "L", "XL", "Única"];

export function ProductSizesSection({ formData, setFormData }: { formData: any; setFormData: (v: any) => void }) {
  const handleSizeToggle = (size: string) => {
    setFormData((prev: any) => ({
      ...prev,
      sizes: { ...prev.sizes, [size]: { ...prev.sizes[size], active: !prev.sizes[size].active } },
    }));
  };

  const handleSizeQtyChange = (size: string, qty: string) => {
    setFormData((prev: any) => ({
      ...prev,
      sizes: { ...prev.sizes, [size]: { ...prev.sizes[size], qty } },
    }));
  };

  return (
    <div className="space-y-4">
      <label className="text-xs font-bold uppercase tracking-wider text-[var(--muted)] flex items-center gap-2">
        <Ruler className="w-4 h-4" /> Variaciones de Talla
      </label>
      <div className="grid grid-cols-3 gap-3">
        {SIZE_ORDER.filter((sz) => sz in formData.sizes).map((size) => (
          <button
            key={size}
            type="button"
            onClick={() => handleSizeToggle(size)}
            className={`py-2 px-3 border rounded-lg text-sm font-medium transition-colors ${
              formData.sizes[size].active
                ? "bg-primary text-white border-primary shadow-sm"
                : "bg-[var(--background)] border-[var(--border-color)] text-[var(--muted)] hover:border-primary/50"
            }`}
          >
            {size}
          </button>
        ))}
      </div>

      <div className="mt-4 space-y-2">
        <AnimatePresence>
          {Object.keys(formData.sizes)
            .filter((size) => formData.sizes[size].active)
            .map((size) => (
              <motion.div
                key={`qty-${size}`}
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="flex items-center gap-3 bg-[var(--background)] p-2 rounded-xl border border-[var(--border-color)]"
              >
                <div className="w-12 text-center font-bold text-xs text-[var(--foreground)]">{size}</div>
                <input
                  type="number"
                  placeholder="Cant. disponible"
                  value={formData.sizes[size].qty}
                  onChange={(e) => handleSizeQtyChange(size, e.target.value)}
                  className="flex-1 bg-transparent text-sm outline-none px-2"
                />
              </motion.div>
            ))}
        </AnimatePresence>
      </div>
      <p className="text-xs text-[var(--muted)] leading-relaxed mt-2">
        Agrega el inventario específico para cada talla habilitada.
      </p>
    </div>
  );
}
