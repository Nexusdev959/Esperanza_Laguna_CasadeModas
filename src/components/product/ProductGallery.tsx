"use client";

import Image from "next/image";
import { cldImage } from "@/lib/cloudinary";

export function ProductGallery({
  name,
  images,
  activeImage,
  onSelect,
}: {
  name: string;
  images: string[];
  activeImage: number;
  onSelect: (index: number) => void;
}) {
  const mainImage = images[Math.min(activeImage, images.length - 1)];

  return (
    <div className="space-y-4">
      <div className="relative aspect-[4/5] bg-[var(--surface)] overflow-hidden rounded-2xl border border-[var(--border-color)]">
        <Image
          src={cldImage(mainImage, 1200) || mainImage}
          alt={`${name} en Medellín - Esperanza Laguna`}
          fill
          priority
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover"
        />
      </div>
      {images.length > 1 && (
        <div className="grid grid-cols-5 gap-2">
          {images.map((img, index) => (
            <button
              key={index}
              type="button"
              onClick={() => onSelect(index)}
              aria-label={`Ver foto ${index + 1}`}
              aria-pressed={mainImage === img}
              className={`relative aspect-square bg-[var(--surface)] overflow-hidden rounded-lg border-2 transition-colors ${
                mainImage === img ? "border-primary" : "border-[var(--border-color)] hover:border-primary/50"
              }`}
            >
              <Image src={cldImage(img, 200) || img} alt="" fill sizes="80px" className="object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
