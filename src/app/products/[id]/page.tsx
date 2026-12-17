"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowLeft, Clock, Gift, Loader2, MessageCircle, Minus, Plus, ShoppingBag, TrendingDown } from "lucide-react";
import { AnimateIn } from "@/components/ui/animate-in";
import { Button } from "@/components/ui/button";
import { whatsappLink } from "@/components/whatsapp-button";
import { ProductCard, relatedProducts, toCardProduct } from "@/components/product-card";
import { ProductVisualSpecs } from "@/components/product/ProductVisualSpecs";
import { ProductGallery } from "@/components/product/ProductGallery";
import { ProductUniformOptions } from "@/components/product/ProductUniformOptions";
import { ProductReviewsSection } from "@/components/product/ProductReviewsSection";
import { LEAD_DAYS, LOT_MIN_UNIFORMS } from "@/store/cart";
import { track } from "@/components/analytics";
import { useProductDetail } from "./useProductDetail";

const money = (n: number) => n.toLocaleString("es-CO", { style: "currency", currency: "COP", maximumFractionDigits: 0 });

export default function ProductDetail() {
  const { id } = useParams() as { id: string };
  const s = useProductDetail(id);

  if (s.isLoading) return <div className="flex justify-center items-center min-h-[60vh]"><Loader2 className="w-8 h-8 animate-spin text-primary" /></div>;
  if (s.error || !s.product) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4">
        <h2 className="text-2xl font-bold">Ocurrió un Error</h2>
        <p className="text-[var(--muted)]">No se pudo cargar el producto. Verifica que el enlace sea correcto.</p>
        <Link href="/" className="px-4 py-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90">Volver al Inicio</Link>
      </div>
    );
  }

  const p = s.product;
  const images = Array.isArray(p.images) && p.images.length > 0 ? p.images : ["https://via.placeholder.com/800x1000?text=Sin+Imagen"];
  const related = relatedProducts(s.allProducts ?? [], [p], [p.id], 4).map(toCardProduct);

  return (
    <main className="container max-w-5xl mx-auto px-4 py-20">
      <Link href="/" className="inline-flex items-center text-sm font-medium text-[var(--muted)] hover:text-[var(--foreground)] transition-colors mb-8 group"><ArrowLeft className="w-4 h-4 mr-2 group-hover:-translate-x-1 transition-transform" /> Volver a la tienda</Link>
      <div className="grid grid-cols-1 md:grid-cols-2 md:grid-rows-[auto_1fr] gap-x-10 lg:gap-x-16 gap-y-8">
        <AnimateIn delay={0.1} className="md:col-start-1 md:row-start-1"><ProductGallery name={p.name} images={images} activeImage={s.activeImage} onSelect={s.setActiveImage} /></AnimateIn>
        <AnimateIn delay={0.2} className="flex flex-col md:col-start-2 md:row-start-1 md:row-span-2">
          <div className="mb-6">
            <div className="inline-block px-2.5 py-1 bg-primary/10 text-primary border border-primary/20 rounded-full text-[10px] font-medium tracking-widest uppercase mb-3">{p.category || "Colección"}</div>
            <h1 className="text-2xl md:text-3xl font-serif text-[var(--foreground)] mb-2">{p.name}</h1>
            <div className="flex items-baseline gap-3">
              <p className="text-xl text-[var(--foreground)] font-medium">{money(s.unitPrice)}</p>
              {s.unitPrice !== Number(p.price) && <p className="text-sm text-[var(--muted)] line-through">{money(Number(p.price))}</p>}
              {s.basePrice < Number(p.price) && <span className="text-xs font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full bg-[#d4af37]/15 text-[#a8862a] dark:text-[#e9cf7a]">{p.promoTitle || "Promoción"}</span>}
            </div>
            {s.isUniform && <p className="text-xs text-[var(--muted)] mt-1">{s.insignias === "NINGUNA" ? "Precio sin insignias" : "Incluye insignias en banda y camisa"}</p>}
            {Number(p.compareAtPrice) > s.basePrice && (
              <p className="mt-2 text-sm text-[var(--foreground)]"><span className="text-[var(--muted)] line-through mr-2">{money(Number(p.compareAtPrice))} por separado</span><span className="font-semibold text-emerald-600 dark:text-emerald-400">Ahorras {money(Number(p.compareAtPrice) - s.basePrice)}</span></p>
            )}
            {Array.isArray(p.bulkTiers) && p.bulkTiers.length > 0 && (
              <div className="mt-4 p-4 rounded-2xl border border-[#d4af37]/40 bg-[#d4af37]/5">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#a8862a] dark:text-[#e9cf7a] mb-2">Beneficios por cantidad</p>
                <ul className="space-y-1.5">
                  {[...p.bulkTiers].sort((a: any, b: any) => a.min - b.min).map((t: any) => (
                    <li key={`${t.type}-${t.min}`} className="flex items-start gap-2 text-sm text-[var(--foreground)]">
                      {t.type === "PRICE" ? <TrendingDown className="w-4 h-4 mt-0.5 text-primary shrink-0" /> : <Gift className="w-4 h-4 mt-0.5 text-[#b8912b] shrink-0" />}
                      <span>Desde <strong>{t.min}</strong> unidades: {t.type === "PRICE" ? <><strong>{money(t.price!)}</strong> c/u</> : <>te regalamos {t.giftQty} {(s.allProducts ?? []).find((x: any) => x.id === t.giftProductId)?.name?.trim() ?? "producto"} por cada {t.every}</>}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            {s.isUniform && <p className="mt-3 text-xs text-[var(--muted)]">Con 10 o más uniformes en tu pedido, el envío nacional por tierra es gratis.</p>}
          </div>
          <ProductUniformOptions {...s} money={money} />
          {!s.showSpecs ? (
            <button type="button" onClick={() => s.setShowSpecs(true)} className="mb-6 self-start inline-flex items-center gap-1.5 text-xs font-medium text-primary hover:underline underline-offset-4"><Plus className="w-3.5 h-3.5" /> Añadir detalles a tu pedido (opcional)</button>
          ) : (
            <div className="mb-6">
              <label htmlFor="product-specs" className="block text-xs font-medium text-[var(--foreground)] mb-2">Detalles <span className="font-normal text-[var(--muted)]">(opcional)</span></label>
              <textarea autoFocus id="product-specs" value={s.specs} onChange={(e) => s.setSpecs(e.target.value)} maxLength={500} rows={2} placeholder="Escribe exactamente lo que necesitas..." className="w-full px-4 py-3 bg-[var(--surface)] border border-[var(--border-color)] rounded-xl text-sm outline-none focus:border-primary transition-colors resize-none" />
            </div>
          )}
          <div className="sticky bottom-4 z-10 flex gap-3 mb-8 p-2 -mx-2 rounded-2xl bg-[var(--background)]/90 backdrop-blur-md">
            {s.options.length === 0 && (
              <div className="flex items-center border border-[var(--border-color)] rounded-xl p-1 bg-[var(--surface)]">
                <button onClick={s.decrement} aria-label="Restar uno" className="p-2 text-[var(--muted)] hover:text-[var(--foreground)] transition-colors"><Minus className="w-4 h-4" /></button>
                <span className="w-8 text-center text-sm font-medium">{s.quantity}</span>
                <button onClick={s.increment} aria-label="Sumar uno" className="p-2 text-[var(--muted)] hover:text-[var(--foreground)] transition-colors"><Plus className="w-4 h-4" /></button>
              </div>
            )}
            <Button onClick={s.handleAddToCart} disabled={s.isUniform && s.madeToOrderLeft !== null && s.quantity > s.madeToOrderLeft} variant="primary" className="flex-1 py-2 flex justify-center items-center gap-2 rounded-xl shadow-lg shadow-primary/20 text-sm">
              <ShoppingBag className="w-4 h-4" />
              <span>{s.options.length > 0 && s.optionUnits > 0 ? `Añadir ${s.optionUnits} a la bolsa · ${money(s.optionUnits * s.unitPrice)}` : "Añadir a la bolsa"}</span>
            </Button>
          </div>
          <a href={whatsappLink(s.settings?.phone, `Hola, me interesa "${p.name}" (${money(s.unitPrice)}). ¿Me ayudan con el pedido?`)} onClick={() => track("generate_lead", [{ id: p.id, name: p.name, price: s.unitPrice }], { method: "whatsapp_producto" })} target="_blank" rel="noopener noreferrer" className="-mt-6 mb-8 flex items-center justify-center gap-2 rounded-xl border border-[#25D366]/50 py-2.5 text-sm font-medium text-[var(--foreground)] hover:bg-[#25D366]/10 transition-colors"><MessageCircle className="w-4 h-4 text-[#25D366]" aria-hidden="true" /> Pedir por WhatsApp</a>
        </AnimateIn>
        <AnimateIn delay={0.25} className="space-y-4 md:col-start-1 md:row-start-2">
          <ProductVisualSpecs description={p.description} />
          {s.isUniform && (
            <div className="flex items-start gap-3 px-4 py-3 rounded-xl bg-[var(--surface)] border border-[var(--border-color)]">
              <Clock className="w-4 h-4 mt-0.5 shrink-0 text-primary" />
              <p className="text-xs text-[var(--muted)] leading-relaxed"><span className="text-[var(--foreground)] font-medium">Confección {s.lotMode ? `en lote: ~${LEAD_DAYS.lot}` : `por unidad: ~${LEAD_DAYS.unit}`} días hábiles</span> desde el pago del anticipo.</p>
            </div>
          )}
        </AnimateIn>
      </div>
      <AnimateIn delay={0.3} className="mt-24 pt-12 border-t border-[var(--border-color)]">
        <ProductReviewsSection ratingAvg={p.ratingAvg} reviewsCount={p.reviewsCount} reviews={p.reviews} isReviewing={s.isReviewing} setIsReviewing={s.setIsReviewing} rating={s.rating} setRating={s.setRating} comment={s.comment} setComment={s.setComment} isSubmittingReview={s.isSubmittingReview} onSubmitReview={s.handleSubmitReview} />
      </AnimateIn>
      {related.length > 0 && (
        <section aria-labelledby="related-title" className="mt-16">
          <h2 id="related-title" className="text-xl md:text-2xl font-serif text-[var(--foreground)] mb-6">Completa tu uniforme</h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">{related.map((item) => <ProductCard key={item.id} product={item} />)}</div>
        </section>
      )}
    </main>
  );
}
