import type { Metadata } from "next";
import { API_URL } from "@/lib/api";
import { SwrFallback } from "@/components/seo/SwrFallback";

const SITE = "https://esperanzalaguna.com";

export const metadata: Metadata = {
  title: "Catálogo de Uniformes e Insignias",
  description:
    "Explora uniformes reglamentarios para Conquistadores, Aventureros y Guías Mayores, insignias bordadas, cintas de nombre y parches en Medellín con envíos a toda Antioquia.",
  alternates: { canonical: "/catalogo" },
  openGraph: {
    title: "Catálogo de Uniformes e Insignias | Esperanza Laguna — Medellín",
    description:
      "Confección y bordado en Medellín con envíos a toda Antioquia y Colombia.",
    url: `${SITE}/catalogo`,
    type: "website",
    locale: "es_CO",
  },
};

async function getCatalogProducts() {
  try {
    const res = await fetch(`${API_URL}/products`, { next: { revalidate: 300 } });
    return res.ok ? await res.json() : undefined;
  } catch {
    return undefined;
  }
}

export default async function CatalogoLayout({ children }: { children: React.ReactNode }) {
  const products = await getCatalogProducts();
  if (!products) return children;
  return <SwrFallback fallback={{ "/products": products }}>{children}</SwrFallback>;
}
