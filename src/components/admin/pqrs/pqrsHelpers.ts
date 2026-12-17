export const PQRS_STATUS_STYLES: Record<string, { label: string; className: string }> = {
  OPEN: { label: "Abierto", className: "bg-amber-500/10 text-amber-600 border-amber-500/20" },
  IN_PROGRESS: { label: "En Progreso", className: "bg-blue-500/10 text-blue-600 border-blue-500/20" },
  RESOLVED: { label: "Resuelto", className: "bg-emerald-500/10 text-emerald-600 border-emerald-500/20" },
  CLOSED: { label: "Cerrado", className: "bg-gray-500/10 text-gray-600 border-gray-500/20" },
};

export const PQRS_TYPE_LABELS: Record<string, string> = {
  PETITION: "Petición",
  COMPLAINT: "Queja",
  CLAIM: "Reclamo",
  SUGGESTION: "Sugerencia",
};
