"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { ChevronLeft, Loader2 } from "lucide-react";
import { api } from "@/lib/api";
import { track } from "@/components/analytics";
import { Button } from "@/components/ui/button";
import { useNotification } from "@/components/ui/notification-provider";
import { CheckoutOrderSummary } from "@/components/checkout/CheckoutOrderSummary";
import { CheckoutPaymentPanel } from "@/components/checkout/CheckoutPaymentPanel";

declare global {
  interface Window { WidgetCheckout: any; }
}

export default function CheckoutPage() {
  const { id: orderId } = useParams() as { id: string };
  const [order, setOrder] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [wompiLoading, setWompiLoading] = useState(false);
  const [paymentType, setPaymentType] = useState<"ADVANCE" | "FULL">("ADVANCE");
  const [paymentMethod, setPaymentMethod] = useState<"WOMPI" | "TRANSFER">("WOMPI");
  const [proofFile, setProofFile] = useState<File | null>(null);
  const [uploadingProof, setUploadingProof] = useState(false);
  const [storeAddress, setStoreAddress] = useState("");
  const [bankTransferInfo, setBankTransferInfo] = useState("");
  const { showNotification } = useNotification();

  useEffect(() => {
    api.get("/settings").then((res) => {
      setStoreAddress(res.data?.address || "");
      setBankTransferInfo(res.data?.bankTransferInfo || "");
    }).catch(() => {});
  }, []);

  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://checkout.wompi.co/widget.js";
    script.async = true;
    document.body.appendChild(script);
    return () => { document.body.removeChild(script); };
  }, []);

  useEffect(() => {
    api.get(`/orders/track/${orderId}`).then((res) => {
      setOrder(res.data);
      setPaymentType((parseFloat(res.data.paidAmount) || 0) > 0 ? "FULL" : "ADVANCE");
    }).catch((err: any) => setError(err.response?.data?.error || "No se pudo cargar el pedido")).finally(() => setLoading(false));
  }, [orderId]);

  const handlePay = async () => {
    if (!window.WidgetCheckout) return showNotification("El widget de Wompi aún no ha cargado.", "error");
    try {
      setWompiLoading(true);
      const { data } = await api.post("/payments/wompi/hash", { orderId: order.id, type: paymentType === "ADVANCE" ? "ADVANCE_50" : "FULL_100" });
      const checkout = new window.WidgetCheckout({
        currency: "COP", amountInCents: data.amountInCents, reference: data.reference, publicKey: data.publicKey,
        signature: { integrity: data.signature }, ...(data.expirationTime && { expirationTime: data.expirationTime }),
        redirectUrl: `${window.location.origin}/track-order?ref=${order.id}`,
      });
      checkout.open((result: any) => {
        const tx = result.transaction;
        if (tx.status === "APPROVED") {
          track("purchase", [], { value: tx.amountInCents / 100, transaction_id: tx.id });
          showNotification("¡Pago aprobado exitosamente!", "success");
          window.location.href = `/track-order?ref=${order.id}`;
        } else if (tx.status === "DECLINED") showNotification("El pago fue rechazado.", "error");
        else if (tx.status === "ERROR") showNotification("Hubo un error al procesar el pago.", "error");
      });
    } catch (err: any) { showNotification(err.response?.data?.error || "Error al conectar con Wompi", "error"); }
    finally { setWompiLoading(false); }
  };

  const handleUploadProof = async () => {
    if (!proofFile) return showNotification("Selecciona el archivo de tu comprobante.", "error");
    try {
      setUploadingProof(true);
      const fd = new FormData();
      fd.append("orderId", order.id);
      fd.append("type", paymentType === "ADVANCE" ? "ADVANCE_50" : "FULL_100");
      fd.append("proof", proofFile);
      await api.post("/payments/wompi/proof", fd, { headers: { "Content-Type": "multipart/form-data" } });
      showNotification("Comprobante recibido. Verificación en 24 a 72 horas hábiles.", "success");
      window.location.href = `/track-order?ref=${order.id}`;
    } catch (err: any) { showNotification(err.response?.data?.error || "Error al subir el comprobante", "error"); }
    finally { setUploadingProof(false); }
  };

  if (loading) return <div className="flex h-screen items-center justify-center bg-[var(--background)]"><Loader2 className="w-10 h-10 animate-spin text-primary" /></div>;
  if (error || !order) {
    return (
      <div className="flex flex-col h-screen items-center justify-center bg-[var(--background)] text-[var(--foreground)]">
        <h2 className="text-2xl font-serif mb-2">Pedido no encontrado</h2>
        <p className="text-[var(--muted)] mb-6">{error}</p>
        <Button onClick={() => (window.location.href = "/track-order")} variant="outline">Regresar</Button>
      </div>
    );
  }

  const totalAmount = parseFloat(order.totalAmount);
  const alreadyPaid = parseFloat(order.paidAmount) || 0;
  const remaining = Math.max(0, totalAmount - alreadyPaid);
  const advanceAmount = Math.min(totalAmount / 2, remaining);
  const amountToPay = paymentType === "ADVANCE" ? advanceAmount : remaining;

  return (
    <main className="min-h-screen bg-[var(--background)] pt-24 pb-12 px-6">
      <div className="max-w-4xl mx-auto">
        <button onClick={() => window.history.back()} className="flex items-center text-sm font-medium text-[var(--muted)] hover:text-[var(--foreground)] mb-8 transition-colors"><ChevronLeft className="w-4 h-4 mr-1" /> Volver</button>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <CheckoutOrderSummary order={order} storeAddress={storeAddress} totalAmount={totalAmount} alreadyPaid={alreadyPaid} remaining={remaining} />
          <CheckoutPaymentPanel orderId={order.id} alreadyPaid={alreadyPaid} remaining={remaining} advanceAmount={advanceAmount} amountToPay={amountToPay} paymentType={paymentType} setPaymentType={setPaymentType} paymentMethod={paymentMethod} setPaymentMethod={setPaymentMethod} bankTransferInfo={bankTransferInfo} wompiLoading={wompiLoading} uploadingProof={uploadingProof} proofFile={proofFile} setProofFile={setProofFile} onPay={handlePay} onUploadProof={handleUploadProof} />
        </div>
      </div>
    </main>
  );
}
