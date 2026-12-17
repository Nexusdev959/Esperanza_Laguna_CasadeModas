import { salePrice } from "@/lib/price";

export interface JsonLdProductInput {
  id: string;
  name: string;
  description?: string;
  price: number;
  promoActive?: boolean;
  promoPrice?: number | null;
  stock?: number;
  images?: string[];
  ratingAvg?: number;
  reviewsCount?: number;
}

const SITE_URL = "https://esperanzalaguna.com";

function serializeJsonLd(data: Record<string, unknown>) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

export function shortSeoText(text = "", max = 155): string {
  const clean = text.replace(/[•|]/g, " ").replace(/\s+/g, " ").trim();
  return clean.length > max ? `${clean.slice(0, max - 1).trimEnd()}…` : clean;
}

export function LocalAtelierJsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": ["ClothingStore", "LocalBusiness"],
    name: "Esperanza Laguna — Casa de Modas",
    url: SITE_URL,
    description:
      "Confección de uniformes reglamentarios, insignias bordadas, cintas de nombre y parches en Medellín con envíos a toda Antioquia y Colombia.",
    priceRange: "$$",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Medellín",
      addressRegion: "Antioquia",
      addressCountry: "CO",
    },
    areaServed: [
      { "@type": "City", name: "Medellín" },
      { "@type": "AdministrativeArea", name: "Valle de Aburrá" },
      { "@type": "AdministrativeArea", name: "Antioquia" },
      { "@type": "Country", name: "Colombia" },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: serializeJsonLd(data) }}
    />
  );
}

export function ProductJsonLd({ product }: { product: JsonLdProductInput }) {
  const data: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    sku: product.id,
    image: product.images,
    description: shortSeoText(product.description, 500),
    brand: { "@type": "Brand", name: "Esperanza Laguna" },
    offers: {
      "@type": "Offer",
      price: salePrice(product),
      priceCurrency: "COP",
      availability:
        product.stock === 0
          ? "https://schema.org/OutOfStock"
          : "https://schema.org/InStock",
      url: `${SITE_URL}/products/${product.id}`,
      areaServed: { "@type": "AdministrativeArea", name: "Antioquia" },
    },
  };

  if (product.reviewsCount) {
    data.aggregateRating = {
      "@type": "AggregateRating",
      ratingValue: product.ratingAvg,
      reviewCount: product.reviewsCount,
    };
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: serializeJsonLd(data) }}
    />
  );
}
