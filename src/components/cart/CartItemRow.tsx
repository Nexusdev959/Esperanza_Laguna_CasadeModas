"use client";

import Image from "next/image";
import { Minus, Plus, Trash2 } from "lucide-react";
import { CartItem, itemDetails } from "@/store/cart";
import { cldImage } from "@/lib/cloudinary";
import { formatCOP } from "@/lib/price";

export function CartItemRow({
  item,
  line,
  onRemove,
  onUpdateQty,
}: {
  item: CartItem;
  line?: { unitPrice: number; regularPrice: number };
  onRemove: (id: string) => void;
  onUpdateQty: (id: string, qty: number) => void;
}) {
  return (
    <div className="flex gap-4 p-4 rounded-2xl bg-[var(--background)] border border-[var(--border-color)] shadow-sm group">
      <div className="w-20 h-24 rounded-xl overflow-hidden bg-[var(--surface)] shrink-0">
        <Image
          src={cldImage(item.image, 200) || item.image || "/logos/log1.png"}
          alt={`${item.name} — Esperanza Laguna Medellín`}
          width={80}
          height={96}
          sizes="80px"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform"
        />
      </div>

      <div className="flex-1 flex flex-col justify-between">
        <div>
          <div className="flex justify-between items-start">
            <h3 className="text-sm font-medium text-[var(--foreground)] leading-tight">{item.name}</h3>
            <button onClick={() => onRemove(item.id)} aria-label={`Quitar ${item.name}`} className="text-[var(--muted)] hover:text-red-500 transition-colors">
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
          {itemDetails(item) && <p className="text-xs text-[var(--muted)] mt-1">{itemDetails(item)}</p>}
        </div>

        <div className="flex items-end justify-between mt-3">
          <p className="text-sm font-semibold text-[var(--foreground)]">
            {formatCOP(line?.unitPrice ?? item.price)}
            {line && line.unitPrice < line.regularPrice && (
              <span className="ml-1.5 text-xs font-normal text-[var(--muted)] line-through">{formatCOP(line.regularPrice)}</span>
            )}
          </p>
          <div className="flex items-center bg-[var(--surface)] border border-[var(--border-color)] rounded-lg">
            <button onClick={() => onUpdateQty(item.id, Math.max(1, item.quantity - 1))} aria-label="Restar uno" className="p-1.5 text-[var(--muted)] hover:text-[var(--foreground)] transition-colors">
              <Minus className="w-3 h-3" />
            </button>
            <span className="w-6 text-center text-xs font-medium">{item.quantity}</span>
            <button onClick={() => onUpdateQty(item.id, item.quantity + 1)} aria-label="Sumar uno" className="p-1.5 text-[var(--muted)] hover:text-[var(--foreground)] transition-colors">
              <Plus className="w-3 h-3" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
