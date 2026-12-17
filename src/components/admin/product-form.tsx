"use client";

import { Tag } from "lucide-react";
import { ProductGeneralFields } from "./products/ProductGeneralFields";
import { ProductCategoriesAndOptions } from "./products/ProductCategoriesAndOptions";
import { ProductSizesSection } from "./products/ProductSizesSection";
import { ProductConfigAndMedia } from "./products/ProductConfigAndMedia";

export function ProductForm({ formData, setFormData, handleCreate, onCancel }: any) {
  return (
    <div className="bg-[var(--surface)] p-6 md:p-8 rounded-2xl border border-[var(--border-color)] shadow-sm mb-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-6 gap-4">
        <h2 className="text-2xl font-sans font-semibold tracking-tight text-[var(--foreground)] flex items-center gap-2">
          <Tag className="w-5 h-5 text-primary" /> Detalles del Nuevo Producto
        </h2>

        <label className="flex items-center gap-3 cursor-pointer">
          <span className="text-sm font-medium text-[var(--muted)]">Publicar en Catálogo Público</span>
          <div className="relative">
            <input
              type="checkbox"
              className="sr-only"
              checked={formData.isPublished}
              onChange={(e) => setFormData({ ...formData, isPublished: e.target.checked })}
            />
            <div className={`block w-12 h-6 rounded-full transition-colors ${formData.isPublished ? "bg-primary" : "bg-[var(--border-color)]"}`} />
            <div className={`absolute left-1 top-1 bg-white w-4 h-4 rounded-full transition-transform ${formData.isPublished ? "translate-x-6" : "translate-x-0"}`} />
          </div>
        </label>
      </div>

      <form className="space-y-8" onSubmit={handleCreate}>
        <ProductGeneralFields formData={formData} setFormData={setFormData} />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6 border-t border-[var(--border-color)]">
          <ProductCategoriesAndOptions formData={formData} setFormData={setFormData} />
          <ProductSizesSection formData={formData} setFormData={setFormData} />
          <ProductConfigAndMedia formData={formData} setFormData={setFormData} />
        </div>

        <div className="flex justify-end gap-3 pt-6 border-t border-[var(--border-color)]">
          <button type="button" onClick={onCancel} className="px-6 py-3 border border-[var(--border-color)] text-[var(--foreground)] rounded-xl text-sm font-medium hover:bg-[var(--background)] transition-colors">
            Cancelar
          </button>
          <button type="submit" className="px-6 py-3 bg-primary text-white rounded-xl text-sm font-medium hover:bg-primary/90 transition-transform active:scale-[0.98]">
            Subir Producto a la Web
          </button>
        </div>
      </form>
    </div>
  );
}
