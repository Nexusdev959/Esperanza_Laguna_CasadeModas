import type { Metadata } from "next";
import { API_URL } from "@/lib/api";
import {
  JsonLdProductInput,
  ProductJsonLd,
  shortSeoText,
} from "@/components/seo/AtelierJsonLd";
import { SwrFallback } from "@/components/seo/SwrFallback";

type Props = { params: Promise<{ id: string }>; children: React.ReactNode };

const getProduct = async (id: string): Promise<JsonLdProductInput | null> => {
  try {
    const res = await fetch(`${API_URL}/products/${encodeURIComponent(id)}`);
    return res.ok ? await res.json() : null;
  } catch {
    return null;
  }
};

export async function generateMetadata({
  params,
}: Omit<Props, "children">): Promise<Metadata> {
  const product = await getProduct((await params).id);
  if (!product) return {};

  const localTail = "Confección y bordado en Medellín con envíos a toda Antioquia.";
  const excerpt = shortSeoText(product.description, 90);
  const description = excerpt
    ? `${product.name}. ${localTail} ${excerpt}`
    : `${product.name}. ${localTail}`;
  const url = `/products/${product.id}`;
  const alt = `${product.name} en Medellín - Esperanza Laguna`;

  return {
    title: product.name,
    description,
    alternates: { canonical: url },
    openGraph: {
      title: `${product.name} | Esperanza Laguna — Medellín`,
      description,
      url,
      type: "website",
      locale: "es_CO",
      images: product.images?.[0] ? [{ url: product.images[0], alt }] : undefined,
    },
  };
}

export default async function ProductLayout({ params, children }: Props) {
  const product = await getProduct((await params).id);
  const content = product ? (
    <SwrFallback fallback={{ [`/products/${product.id}`]: product }}>{children}</SwrFallback>
  ) : (
    children
  );

  return (
    <>
      {product && <ProductJsonLd product={product} />}
      {content}
    </>
  );
}
