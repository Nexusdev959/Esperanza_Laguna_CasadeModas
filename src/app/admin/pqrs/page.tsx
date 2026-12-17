"use client";

import { useState, useEffect } from "react";
import { Mailbox } from "lucide-react";
import { useNotification } from "@/components/ui/notification-provider";
import { api } from "@/lib/api";
import { PqrsCaseList } from "@/components/admin/pqrs/PqrsCaseList";
import { PqrsCaseDetail } from "@/components/admin/pqrs/PqrsCaseDetail";

export default function AdminPqrsPage() {
  const { showNotification } = useNotification();
  const [cases, setCases] = useState<any[]>([]);
  const [selectedCase, setSelectedCase] = useState<any>(null);
  const [replyText, setReplyText] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [filter, setFilter] = useState("ALL");
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        setIsLoading(true);
        const res = await api.get("/pqrs");
        setCases(res.data);
      } catch (error) {
        console.error("Error fetching PQRS:", error);
        showNotification("No se pudieron cargar los casos PQRS", "error");
      } finally {
        setIsLoading(false);
      }
    })();
  }, [showNotification]);

  const handleReply = async () => {
    if (!replyText.trim()) {
      showNotification("La respuesta no puede estar vacía", "error");
      return;
    }
    setIsSubmitting(true);
    try {
      const res = await api.put(`/pqrs/${selectedCase.id}/reply`, { replyText });
      if (res.data.emailSent) {
        showNotification(`Respuesta enviada a ${res.data.clientEmail} con el PDF adjunto`, "success");
      } else {
        showNotification(
          res.data.clientEmail
            ? `Respuesta guardada, pero el correo a ${res.data.clientEmail} no se pudo enviar. Revisa la configuración de Resend o contacta al cliente por WhatsApp.`
            : "Respuesta guardada. El caso no tiene correo: contacta al cliente por WhatsApp o teléfono.",
          "warning",
        );
      }
      setCases(cases.map((c) => (c.id === selectedCase.id ? res.data : c)));
      setSelectedCase(res.data);
      setReplyText("");
    } catch (error: any) {
      console.error(error);
      showNotification(error.response?.data?.error || "Error al procesar la respuesta", "error");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleResend = async () => {
    setIsSubmitting(true);
    try {
      const { data } = await api.post(`/pqrs/${selectedCase.id}/resend`);
      if (data.emailSent) showNotification(`Respuesta reenviada a ${data.clientEmail}`, "success");
      else showNotification(data.clientEmail ? `No se pudo enviar el correo a ${data.clientEmail}` : "El caso no tiene correo: contacta al cliente por WhatsApp o teléfono.", "warning");
    } catch (error: any) {
      showNotification(error.response?.data?.error || "Error al reenviar la respuesta", "error");
    } finally {
      setIsSubmitting(false);
    }
  };

  const filteredCases = cases.filter((c) => {
    if (filter === "OPEN") return c.status === "OPEN" || c.status === "IN_PROGRESS";
    if (filter === "RESOLVED") return c.status === "RESOLVED" || c.status === "CLOSED";
    return true;
  });

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-700 h-[calc(100vh-2rem)] flex flex-col">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 shrink-0">
        <div>
          <h1 className="text-2xl font-sans font-semibold tracking-tight text-[var(--foreground)] flex items-center gap-2">
            <Mailbox className="w-6 h-6 text-primary" /> Buzón PQRS
          </h1>
          <p className="text-sm text-[var(--muted)]">Gestiona las peticiones, quejas, reclamos y sugerencias de los clientes.</p>
        </div>
      </div>

      <div className="flex-1 grid grid-cols-1 lg:grid-cols-3 gap-6 min-h-0">
        <PqrsCaseList
          cases={filteredCases}
          selectedId={selectedCase?.id}
          filter={filter}
          isLoading={isLoading}
          onFilterChange={setFilter}
          onSelect={setSelectedCase}
        />
        <PqrsCaseDetail
          selectedCase={selectedCase}
          replyText={replyText}
          isSubmitting={isSubmitting}
          onReplyTextChange={setReplyText}
          onReply={handleReply}
          onResend={handleResend}
        />
      </div>
    </div>
  );
}
