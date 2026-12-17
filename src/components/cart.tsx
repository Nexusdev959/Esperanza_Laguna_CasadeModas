"use client";

import Link from "next/link";
import Image from "next/image";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ShoppingBag, X } from "lucide-react";
import { Button } from "./ui/button";
import { cldImage } from "@/lib/cloudinary";
import { CartItemRow } from "./cart/CartItemRow";
import { CartBenefitsPanel } from "./cart/CartBenefitsPanel";
import { CartClubMembersForm } from "./cart/CartClubMembersForm";
import { CartDeliveryForm } from "./cart/CartDeliveryForm";
import { CartSummaryFooter } from "./cart/CartSummaryFooter";
import { FREE_SHIPPING_MIN, useCartDrawer } from "./cart/useCartDrawer";

export function Cart() {
  const c = useCartDrawer();
  if (!c.mounted) return null;

  return (
    <>
      <button aria-label="Ver carrito de compras" onClick={() => c.setIsOpen(true)} className="p-2 text-current hover:text-primary transition-colors relative group">
        <ShoppingBag className="w-5 h-5 group-hover:scale-110 transition-transform" />
        {c.totalItems > 0 && (
          <span className="absolute top-0 right-0 w-4 h-4 bg-primary text-[10px] font-bold text-white rounded-full flex items-center justify-center shadow-md">{c.totalItems}</span>
        )}
      </button>

      {typeof document !== "undefined" && createPortal(
        <AnimatePresence>
          {c.isOpen && (
            <>
              <motion.div key="cart-overlay" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => c.setIsOpen(false)} className="fixed inset-0 z-[100] bg-black/40 backdrop-blur-md" />
              <motion.div key="cart-drawer" initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }} transition={{ type: "spring", damping: 25, stiffness: 200 }} className="fixed inset-y-0 right-0 z-[101] w-full max-w-md bg-[var(--surface)]/95 backdrop-blur-2xl border-l border-[var(--border-color)] shadow-2xl flex flex-col h-[100dvh]">
                <div className="px-6 py-5 border-b border-[var(--border-color)] flex items-center justify-between bg-[var(--background)]/50 shrink-0">
                  <div className="flex items-center gap-3">
                    <ShoppingBag className="w-5 h-5 text-primary" />
                    <h2 className="text-lg font-serif tracking-wide text-[var(--foreground)]">Tu Carrito <span className="text-sm text-[var(--muted)] font-sans">({c.totalItems})</span></h2>
                  </div>
                  <button onClick={() => c.setIsOpen(false)} aria-label="Cerrar carrito" className="p-2 hover:bg-[var(--foreground)]/5 text-[var(--muted)] hover:text-[var(--foreground)] rounded-full transition-colors"><X className="w-5 h-5" /></button>
                </div>

                <div className="flex-1 overflow-y-auto min-h-0 p-6 space-y-6 scrollbar-hide">
                  {c.items.length === 0 ? (
                    <div className="h-full flex flex-col items-center justify-center text-center space-y-4 opacity-50">
                      <ShoppingBag className="w-12 h-12" />
                      <p className="text-sm">Tu carrito está vacío.</p>
                      <Button onClick={() => c.setIsOpen(false)} variant="outline" className="mt-4">Volver a la tienda</Button>
                    </div>
                  ) : (
                    <>
                      {c.items.map((item, n) => <CartItemRow key={item.id} item={item} line={c.lineFor(n)} onRemove={c.removeItem} onUpdateQty={c.updateQuantity} />)}
                      <div className="pt-2 space-y-5">
                        <CartBenefitsPanel uniforms={c.uniforms} freeShippingMin={FREE_SHIPPING_MIN} missingForFreeShipping={c.missingForFreeShipping} deliveryMethod={c.deliveryMethod} hints={c.preview?.hints} gifts={c.preview?.gifts} capacity={c.capacity} />
                        {c.uniforms > 0 && <CartClubMembersForm items={c.items} isLot={c.isLot} clubName={c.clubName} setClubName={c.setClubName} completeRows={c.completeRows} totalRows={c.lotRows.length} updateMember={c.updateMember} />}
                        <CartDeliveryForm deliveryMethod={c.deliveryMethod} setDeliveryMethod={c.setDeliveryMethod} uniforms={c.uniforms} freeShippingMin={FREE_SHIPPING_MIN} isLoggedIn={c.isLoggedIn} contact={c.contact} setContact={c.setContact} addresses={c.addresses} selectedAddress={c.selectedAddress} setSelectedAddress={c.setSelectedAddress} notes={c.notes} setNotes={c.setNotes} onLoginClick={() => { c.setIsOpen(false); c.router.push("/login"); }} />
                        {c.suggestions.length > 0 && (
                          <div className="mt-6">
                            <p className="text-sm font-medium text-[var(--foreground)] mb-3">Completa tu pedido</p>
                            <ul className="space-y-2">
                              {c.suggestions.map((p: any) => (
                                <li key={p.id}>
                                  <Link href={`/products/${p.id}`} onClick={() => c.setIsOpen(false)} className="flex items-center gap-3 p-2 rounded-xl border border-[var(--border-color)] hover:border-primary/50 transition-colors">
                                    <Image src={cldImage(p.image || p.images?.[0], 120) || p.image || p.images?.[0] || "/logos/log1.png"} alt="" width={48} height={48} sizes="48px" className="w-12 h-12 rounded-lg object-cover bg-[var(--surface)]" />
                                    <span className="flex-1 min-w-0"><span className="block text-sm text-[var(--foreground)] truncate">{p.name}</span><span className="block text-xs text-[var(--muted)]">{Number(p.price).toLocaleString("es-CO", { style: "currency", currency: "COP", maximumFractionDigits: 0 })}</span></span>
                                    <span className="text-xs font-medium text-primary shrink-0">Ver</span>
                                  </Link>
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </div>
                    </>
                  )}
                </div>

                {c.items.length > 0 && (
                  <CartSummaryFooter couponInput={c.couponInput} setCouponInput={c.setCouponInput} coupon={c.coupon} setCoupon={c.setCoupon} preview={c.preview} subtotal={c.subtotal} total={c.total} deliveryMethod={c.deliveryMethod} freeShipping={c.freeShipping} leadDays={c.leadDays} isLot={c.isLot} loading={c.loading} onCheckout={c.handleCheckout} onQuote={c.generateQuoteDocument} />
                )}
              </motion.div>
            </>
          )}
        </AnimatePresence>,
        document.body,
      )}
    </>
  );
}
