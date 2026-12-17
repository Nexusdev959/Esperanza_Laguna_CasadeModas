"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import useSWR from "swr";
import { api, fetcher, getSessionUser } from "@/lib/api";
import { relatedProducts } from "@/components/product-card";
import { track } from "@/components/analytics";
import { useNotification } from "@/components/ui/notification-provider";
import { LEAD_DAYS, LOT_MIN_UNIFORMS, uniformUnits, useCartStore } from "@/store/cart";
import { DeliveryMethod } from "./CartDeliveryForm";

export const FREE_SHIPPING_MIN = 10;

export function useCartDrawer() {
  const [isOpen, setIsOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [addresses, setAddresses] = useState<any[]>([]);
  const [selectedAddress, setSelectedAddress] = useState("");
  const [notes, setNotes] = useState("");
  const [deliveryMethod, setDeliveryMethod] = useState<DeliveryMethod>("NATIONAL_SHIPPING");
  const [contact, setContact] = useState({ name: "", phone: "", email: "" });
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [loading, setLoading] = useState(false);
  const [couponInput, setCouponInput] = useState("");
  const [coupon, setCoupon] = useState("");

  const router = useRouter();
  const { showNotification } = useNotification();
  const store = useCartStore();
  const { items, clubName, clearCart, getTotal } = store;

  const { data: allProducts } = useSWR(isOpen ? "/products" : null, fetcher);
  const allList: any[] = allProducts ?? [];
  const inCart = items.map((i) => i.productId);
  const suggestions = relatedProducts(allList, allList.filter((p) => inCart.includes(p.id)), inCart, 3);

  useEffect(() => {
    setMounted(true);
    const open = () => setIsOpen(true);
    window.addEventListener("open-cart", open);
    return () => window.removeEventListener("open-cart", open);
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const hasSession = !!getSessionUser();
    setIsLoggedIn(hasSession);
    if (!hasSession) return;
    api.get("/auth/addresses").then((res) => {
      setAddresses(res.data);
      const def = res.data.find((a: any) => a.isDefault) ?? res.data[0];
      if (def) setSelectedAddress((cur) => cur || `${def.street}, ${def.city}, ${def.state}`);
    }).catch(() => {});
    api.get("/auth/profile").then((res) => {
      if (res.data?.phone) setContact((c) => ({ ...c, phone: c.phone || res.data.phone }));
    }).catch(() => {});
  }, [isOpen]);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "auto";
    return () => { document.body.style.overflow = "auto"; };
  }, [isOpen]);

  const uniforms = uniformUnits(items);
  const isLot = uniforms >= LOT_MIN_UNIFORMS;
  const leadDays = uniforms === 0 ? null : isLot ? LEAD_DAYS.lot : LEAD_DAYS.unit;
  const lotRows = items.filter((i) => i.isUniform).flatMap((i) => (i.members ?? []).map((m) => ({ ...m, needsSize: !i.size && (i.sizes?.length ?? 0) > 0 })));
  const completeRows = lotRows.filter((m) => m.name.trim().length >= 2 && m.rh && (!m.needsSize || m.size)).length;

  const previewBody = JSON.stringify({ items: items.map((i) => ({ productId: i.productId, quantity: i.quantity, insignias: i.insignias })), deliveryMethod, couponCode: coupon || undefined });
  const { data: preview } = useSWR<any>(isOpen && items.length ? ["/orders/preview", previewBody] : null, ([u, b]: [string, string]) => api.post(u, JSON.parse(b)).then((r) => r.data), { keepPreviousData: true });
  const { data: capacity } = useSWR<any>(isOpen && uniforms > 0 ? "/orders/capacity" : null, fetcher);

  const subtotal = getTotal();
  const total = preview?.total ?? subtotal;
  const lineFor = (n: number) => (preview?.lines?.length === items.length ? preview.lines[n] : undefined);

  const handleCheckout = async () => {
    try {
      if (isLot && clubName.trim().length < 2) return showNotification("Escribe el nombre del club para el lote", "error");
      if (completeRows < lotRows.length) return showNotification(isLot ? `Faltan ${lotRows.length - completeRows} integrante(s)` : "Escribe el nombre y el RH de cada uniforme", "error");
      setLoading(true);
      const res = await api.post("/orders/quote", {
        items: items.map((i) => ({ productId: i.productId, quantity: i.quantity, size: i.size, personalization: i.personalization, union: i.union, association: i.association, insignias: i.insignias, details: i.details, option: i.option, members: i.isUniform ? i.members?.map((m) => ({ name: m.name.trim(), rh: m.rh, size: i.size ?? m.size })) : undefined })),
        clubName: isLot ? clubName.trim() : undefined, deliveryMethod, shippingAddress: deliveryMethod === "STORE_PICKUP" ? undefined : selectedAddress,
        contactName: isLoggedIn ? undefined : contact.name, contactPhone: contact.phone, contactEmail: isLoggedIn ? undefined : contact.email,
        notes: notes.trim() || undefined, couponCode: preview?.couponCode ?? undefined,
      });
      track("begin_checkout", items.map((i) => ({ id: i.productId, name: i.name, price: i.price, quantity: i.quantity })));
      showNotification("Pedido generado con éxito. Redirigiendo...", "success");
      clearCart(); setNotes(""); setIsOpen(false);
      if (res.data?.id) router.push(`/checkout/${res.data.id}`);
    } catch (err: any) { showNotification(err.response?.data?.error || "Error al procesar.", "error"); }
    finally { setLoading(false); }
  };

  const generateQuoteDocument = () => {
    const priced = items.map((i, n) => ({ ...i, price: lineFor(n)?.unitPrice ?? i.price }));
    const gifts = (preview?.gifts ?? []).map((g: any) => ({ name: `Regalo: ${g.name.trim()}`, quantity: g.quantity, price: 0, isGift: true }));
    localStorage.setItem("esperanza_laguna_quote_items", JSON.stringify([...priced, ...gifts]));
    setIsOpen(false); router.push("/quotes");
  };

  return {
    ...store, isOpen, setIsOpen, mounted, router, suggestions, addresses, selectedAddress, setSelectedAddress,
    notes, setNotes, deliveryMethod, setDeliveryMethod, contact, setContact, isLoggedIn, loading, couponInput, setCouponInput,
    coupon, setCoupon, uniforms, isLot, leadDays, lotRows, completeRows, preview, capacity, subtotal, total,
    freeShipping: preview?.freeShipping ?? false, missingForFreeShipping: Math.max(0, FREE_SHIPPING_MIN - uniforms),
    totalItems: items.reduce((acc, item) => acc + item.quantity, 0), lineFor, handleCheckout, generateQuoteDocument,
  };
}
