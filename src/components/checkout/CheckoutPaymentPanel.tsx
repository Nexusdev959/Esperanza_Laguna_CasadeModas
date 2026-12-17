"use client";

import { CheckCircle2, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";

export function CheckoutPaymentPanel(props: {
  orderId: string;
  alreadyPaid: number;
  remaining: number;
  advanceAmount: number;
  amountToPay: number;
  paymentType: "ADVANCE" | "FULL";
  setPaymentType: (v: "ADVANCE" | "FULL") => void;
  paymentMethod: "WOMPI" | "TRANSFER";
  setPaymentMethod: (v: "WOMPI" | "TRANSFER") => void;
  bankTransferInfo: string;
  wompiLoading: boolean;
  uploadingProof: boolean;
  proofFile: File | null;
  setProofFile: (f: File | null) => void;
  onPay: () => void;
  onUploadProof: () => void;
}) {
  const { orderId, alreadyPaid, remaining, advanceAmount, amountToPay, paymentType, setPaymentType, paymentMethod, setPaymentMethod, bankTransferInfo, wompiLoading, uploadingProof, proofFile, setProofFile, onPay, onUploadProof } = props;

  return (
    <div className="bg-[var(--surface)] border-2 border-primary/20 rounded-3xl p-8 shadow-[0_0_30px_rgba(var(--primary-rgb),0.1)]">
      <h3 className="text-xl font-serif text-[var(--foreground)] mb-2">Completar Pago</h3>
      {remaining <= 0 ? (
        <div className="flex items-start gap-3 p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20">
          <CheckCircle2 className="w-5 h-5 mt-0.5 shrink-0 text-emerald-600 dark:text-emerald-400" />
          <p className="text-sm text-[var(--foreground)]">Este pedido ya está pagado en su totalidad. Te avisaremos cuando esté listo.</p>
        </div>
      ) : (
        <>
          <p className="text-sm text-[var(--muted)] mb-6">Selecciona el monto que vas a cancelar ahora mismo para la orden #{orderId.slice(0, 8).toUpperCase()}.</p>
          <div className="space-y-3 mb-8">
            {alreadyPaid <= 0 && (
              <label className={`flex items-center justify-between p-4 rounded-xl border-2 cursor-pointer transition-all ${paymentType === "ADVANCE" ? "border-primary bg-primary/5" : "border-[var(--border-color)] bg-[var(--background)] opacity-70"}`} onClick={() => setPaymentType("ADVANCE")}>
                <div className="flex items-center gap-3">
                  <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${paymentType === "ADVANCE" ? "border-primary" : "border-[var(--muted)]"}`}>{paymentType === "ADVANCE" && <div className="w-2.5 h-2.5 bg-primary rounded-full" />}</div>
                  <div><p className="font-medium text-[var(--foreground)] text-sm">Anticipo (50%)</p><p className="text-xs text-[var(--muted)]">Para iniciar la confección</p></div>
                </div>
                <span className="font-bold text-primary">{advanceAmount.toLocaleString("es-CO", { style: "currency", currency: "COP" })}</span>
              </label>
            )}
            <label className={`flex items-center justify-between p-4 rounded-xl border-2 cursor-pointer transition-all ${paymentType !== "ADVANCE" ? "border-primary bg-primary/5" : "border-[var(--border-color)] bg-[var(--background)] opacity-70"}`} onClick={() => setPaymentType("FULL")}>
              <div className="flex items-center gap-3">
                <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${paymentType !== "ADVANCE" ? "border-primary" : "border-[var(--muted)]"}`}>{paymentType !== "ADVANCE" && <div className="w-2.5 h-2.5 bg-primary rounded-full" />}</div>
                <div><p className="font-medium text-[var(--foreground)] text-sm">{alreadyPaid > 0 ? "Saldo pendiente" : "Pago Total (100%)"}</p><p className="text-xs text-[var(--muted)]">{alreadyPaid > 0 ? "Lo que falta después de tus abonos" : "Pagar todo de una vez"}</p></div>
              </div>
              <span className="font-bold text-primary">{remaining.toLocaleString("es-CO", { style: "currency", currency: "COP" })}</span>
            </label>
          </div>

          <div className="flex gap-2 mb-6">
            <button onClick={() => setPaymentMethod("WOMPI")} className={`flex-1 py-3 px-4 rounded-xl text-sm font-medium border-2 transition-all ${paymentMethod === "WOMPI" ? "border-primary bg-primary/10 text-primary" : "border-[var(--border-color)] text-[var(--muted)] hover:border-primary/50"}`}>Pago Automático (Wompi)</button>
            {bankTransferInfo && <button onClick={() => setPaymentMethod("TRANSFER")} className={`flex-1 py-3 px-4 rounded-xl text-sm font-medium border-2 transition-all ${paymentMethod === "TRANSFER" ? "border-primary bg-primary/10 text-primary" : "border-[var(--border-color)] text-[var(--muted)] hover:border-primary/50"}`}>Transferencia Manual</button>}
          </div>

          {paymentMethod === "WOMPI" ? (
            <>
              <Button onClick={onPay} disabled={wompiLoading} className="w-full bg-[#0047FF] hover:bg-[#003BCC] text-white flex items-center justify-center gap-2 h-14 rounded-xl shadow-[0_4px_20px_rgba(0,71,255,0.3)] text-lg font-bold transition-all">
                {wompiLoading ? <span className="flex items-center gap-2"><Loader2 className="w-5 h-5 animate-spin" /> Conectando...</span> : <>Pagar {amountToPay.toLocaleString("es-CO", { style: "currency", currency: "COP" })}</>}
              </Button>
              <div className="mt-6 flex items-center justify-center gap-4 grayscale opacity-60"><span className="text-sm font-semibold tracking-wide text-[var(--muted)]">Wompi</span><span className="text-xl text-[var(--muted)]">|</span><span className="text-xs text-[var(--muted)] font-medium">Respaldado por Bancolombia</span></div>
            </>
          ) : (
            <div className="space-y-4 animate-in fade-in slide-in-from-top-2">
              <div className="p-4 bg-[var(--background)] border border-[var(--border-color)] rounded-xl">
                <p className="text-sm text-[var(--foreground)] font-medium mb-1">Datos para Transferencia:</p>
                <p className="text-xs text-[var(--muted)] mb-3 whitespace-pre-line">{bankTransferInfo}</p>
                <p className="text-sm text-[var(--foreground)] mb-4">Transfiere exactamente <strong>{amountToPay.toLocaleString("es-CO", { style: "currency", currency: "COP" })}</strong> y adjunta el comprobante.</p>
                <label className="block mb-2 text-sm font-medium text-[var(--foreground)]">Adjuntar Comprobante (Imagen o PDF)</label>
                <input type="file" accept="image/*,.pdf" onChange={(e) => setProofFile(e.target.files?.[0] || null)} className="w-full text-sm text-[var(--muted)] file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-primary/10 file:text-primary hover:file:bg-primary/20 transition-all cursor-pointer" />
              </div>
              <Button onClick={onUploadProof} disabled={uploadingProof || !proofFile} className="w-full h-14 rounded-xl text-lg font-bold transition-all">
                {uploadingProof ? <span className="flex items-center gap-2"><Loader2 className="w-5 h-5 animate-spin" /> Subiendo...</span> : "Enviar Comprobante"}
              </Button>
              <p className="text-xs text-center text-amber-600 dark:text-amber-400">Al enviar el comprobante, tu pago queda PENDIENTE: la verificación con el banco tarda de 24 a 72 horas hábiles.</p>
            </div>
          )}
        </>
      )}
    </div>
  );
}
