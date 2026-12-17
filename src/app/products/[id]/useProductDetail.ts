"use client";

import { useEffect, useRef, useState } from "react";
import useSWR, { useSWRConfig } from "swr";
import { track } from "@/components/analytics";
import { useNotification } from "@/components/ui/notification-provider";
import { api, fetcher, getSessionUser } from "@/lib/api";
import { salePrice } from "@/lib/price";
import { toCardProduct } from "@/components/product-card";
import { ClubMember, InsigniaOption, LOT_MIN_UNIFORMS, RH_OPTIONS, useCartStore } from "@/store/cart";
import { OTHER_UNION } from "@/components/product/ProductUniformOptions";

export function useProductDetail(id: string) {
  const [quantity, setQuantity] = useState(1);
  const [activeImage, setActiveImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState("");
  const [personalization, setPersonalization] = useState("");
  const [selectedUnion, setSelectedUnion] = useState("");
  const [otherUnion, setOtherUnion] = useState("");
  const [selectedAssociation, setSelectedAssociation] = useState("");
  const [specs, setSpecs] = useState("");
  const [showSpecs, setShowSpecs] = useState(false);
  const [optionQty, setOptionQty] = useState<Record<string, number>>({});
  const [insigniaBanda, setInsigniaBanda] = useState(true);
  const [insigniaCamisa, setInsigniaCamisa] = useState(true);
  const [wearers, setWearers] = useState<ClubMember[]>([{ name: "", rh: "" }]);
  const [isReviewing, setIsReviewing] = useState(false);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [isSubmittingReview, setIsSubmittingReview] = useState(false);

  const { showNotification } = useNotification();
  const { addItem } = useCartStore();
  const { mutate } = useSWRConfig();
  const { data: allProducts } = useSWR("/products", fetcher);
  const { data: product, error, isLoading } = useSWR(`/products/${id}`, async (u) => (await api.get(u)).data);
  const { data: settings } = useSWR("/settings", async (u) => (await api.get(u)).data);

  const viewedRef = useRef<string | null>(null);
  useEffect(() => {
    if (!product || viewedRef.current === product.id) return;
    viewedRef.current = product.id;
    track("view_item", [{ id: product.id, name: product.name, price: Number(product.price) }]);
  }, [product]);

  const unions: string[] = settings?.unions ?? [];
  const associations: string[] = settings?.associations ?? [];
  const madeToOrderLeft: number | null = settings?.madeToOrderRemaining ?? null;
  const sizes = product ? (toCardProduct(product).sizes ?? []) : [];
  const isUniform = !!product?.isUniform;
  const lotMode = isUniform && quantity >= LOT_MIN_UNIFORMS;
  const size = selectedSize || (sizes.length === 1 ? sizes[0] : "");
  const union = selectedUnion || (unions.length === 1 ? unions[0] : "");
  const association = selectedAssociation.trim();
  const isOtherUnion = selectedUnion === OTHER_UNION;

  const insignias: InsigniaOption | undefined = !isUniform ? undefined : insigniaBanda && insigniaCamisa ? "COMPLETAS" : insigniaBanda ? "SOLO_BANDA" : insigniaCamisa ? "SOLO_CAMISA" : "NINGUNA";
  const discount = Number(product?.noInsigniaDiscount) || 0;
  const basePrice = product ? salePrice(product) : 0;
  const unitPrice = insignias === "NINGUNA" ? Math.max(0, basePrice - discount) : basePrice;
  const needsUnion = !!product?.requiresUnion && insignias !== "NINGUNA";
  const options: string[] = product && !isUniform && Array.isArray(product.options) ? product.options : [];
  const optionLabel = product?.optionLabel && product.optionLabel !== "Opción" ? product.optionLabel : "Opción";
  const optionUnits = options.reduce((sum, o) => sum + (optionQty[o] ?? 0), 0);

  const setOption = (o: string, q: number) => setOptionQty((p) => ({ ...p, [o]: Math.max(0, Math.min(999, q)) }));
  const setQty = (q: number) => {
    setQuantity(q);
    setWearers((w) => Array.from({ length: q }, (_, n) => w[n] ?? { name: "", rh: "" }));
  };

  const handleAddToCart = () => {
    if (!product) return;
    if (!lotMode && sizes.length > 0 && !sizes.includes(size)) return showNotification("Elige una talla", "error");
    if (product.requiresPersonalization && !personalization.trim()) return showNotification("Escribe el nombre para la insignia", "error");
    if (isUniform && !lotMode) {
      const missing = wearers.findIndex((w) => w.name.trim().length < 2 || !RH_OPTIONS.includes(w.rh));
      if (missing >= 0) return showNotification(quantity > 1 ? `Completa nombre y RH del uniforme ${missing + 1}` : "Escribe el nombre y el RH para el uniforme", "error");
    }
    if (needsUnion && isOtherUnion && otherUnion.trim().length < 2) return showNotification("Escribe el nombre de tu unión", "error");
    if (needsUnion && !isOtherUnion && !union) return showNotification("Elige la unión", "error");
    if (needsUnion && !isOtherUnion && unions.includes(union) && association.length < 2) return showNotification("Escribe tu asociación o misión", "error");
    if (options.length > 0 && optionUnits === 0) return showNotification(`Indica cuántas de cada ${optionLabel.toLowerCase()} necesitas`, "error");

    const lines = options.length > 0 ? options.filter((o) => (optionQty[o] ?? 0) > 0).map((o) => ({ option: o, qty: optionQty[o] })) : [{ option: undefined, qty: quantity }];
    const details = {
      isUniform, size: sizes.length > 0 && !lotMode ? size : undefined, sizes: sizes.length > 0 ? sizes : undefined,
      personalization: product.requiresPersonalization ? personalization.trim() : undefined,
      union: needsUnion ? (isOtherUnion ? otherUnion.trim() : union) : undefined,
      association: needsUnion && !isOtherUnion && unions.includes(union) ? association : undefined,
      insignias, members: isUniform ? wearers.map((w) => ({ name: w.name.trim(), rh: w.rh })) : undefined, details: specs.trim() || undefined,
    };
    for (const line of lines) addItem({ id: `${product.id}-${line.option || "std"}-${Date.now()}`, productId: product.id, name: product.name, price: unitPrice, image: product.images?.[0] || "", quantity: line.qty, option: line.option, optionLabel: line.option ? optionLabel : undefined, ...details });

    showNotification(lotMode ? `Añadiste ${quantity} uniformes.` : `Añadido al carrito: ${options.length > 0 ? optionUnits : quantity} unidad(es)`, "success");
    track("add_to_cart", lines.map((l) => ({ id: product.id, name: product.name, price: unitPrice, quantity: l.qty })));
    setOptionQty({}); setPersonalization(""); setSpecs("");
    setWearers(Array.from({ length: quantity }, () => ({ name: "", rh: "" })));
  };

  const handleSubmitReview = async () => {
    if (!getSessionUser()) return showNotification("Debes iniciar sesión para calificar", "error");
    if (!comment.trim()) return showNotification("Escribe un comentario", "error");
    try {
      setIsSubmittingReview(true);
      await api.post("/reviews", { productId: product.id, rating, comment, title: "Reseña de Producto" });
      showNotification("¡Reseña publicada con éxito!", "success");
      setIsReviewing(false); setComment(""); setRating(5); mutate(`/products/${id}`);
    } catch (e: any) { showNotification(e?.response?.data?.error || "Error al enviar la reseña", "error"); }
    finally { setIsSubmittingReview(false); }
  };

  return {
    product, error, isLoading, allProducts, settings, unions, associations, madeToOrderLeft,
    sizes, isUniform, lotMode, size, union, isOtherUnion, insignias, discount, basePrice, unitPrice,
    needsUnion, options, optionLabel, optionUnits, quantity, activeImage, setActiveImage,
    setSelectedSize, personalization, setPersonalization, setSelectedUnion, otherUnion, setOtherUnion,
    selectedAssociation, setSelectedAssociation, specs, setSpecs, showSpecs, setShowSpecs,
    optionQty, setOption, insigniaBanda, setInsigniaBanda, insigniaCamisa, setInsigniaCamisa,
    wearers, setWearers, isReviewing, setIsReviewing, rating, setRating, comment, setComment,
    isSubmittingReview, increment: () => setQty(quantity + 1), decrement: () => setQty(Math.max(1, quantity - 1)),
    handleAddToCart, handleSubmitReview,
  };
}
