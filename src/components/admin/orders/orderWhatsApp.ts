export function buildReviewWhatsAppLines(order: any, origin: string): string[] {
  const productId = order.items?.[0]?.productId || order.items?.[0]?.product?.id;
  return [
    `Hola ${order.user?.name || order.contactName || ""}`,
    "",
    `¿Cómo te llegó tu pedido *#${order.id.slice(0, 8).toUpperCase()}*? Tu opinión ayuda a otros clubes a elegir.`,
    "",
    "Califícanos aquí (inicia sesión con tu cuenta):",
    productId ? `${origin}/products/${productId}` : `${origin}/catalogo`,
    "",
    "Y si nos envías una foto de tu club con los uniformes, nos encantaría compartirla 📸",
    "",
    "_Esperanza Laguna · Casa de Modas_",
  ];
}

export function buildShippingWhatsAppLines(order: any, shippingCarrier: string, trackingNumber: string, origin: string): string[] {
  return [
    `Hola ${order.user?.name || order.contactName || ""}`,
    "",
    "*¡Tu pedido va en camino!*",
    "",
    `*Pedido:* #${order.id.slice(0, 8).toUpperCase()}`,
    `*Transportadora:* ${shippingCarrier}`,
    `*Guía / conductor:* ${trackingNumber}`,
    "",
    "Rastrea tu pedido aquí:",
    `${origin}/track-order`,
    "",
    "_¡Gracias por tu compra! · Esperanza Laguna_",
  ];
}
