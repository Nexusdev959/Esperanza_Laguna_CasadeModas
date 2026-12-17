"use client";

import Image from "next/image";
import { Loader2, Star } from "lucide-react";
import { Button } from "@/components/ui/button";

export function ProductReviewsSection(props: {
  ratingAvg?: number;
  reviewsCount?: number;
  reviews?: any[];
  isReviewing: boolean;
  setIsReviewing: (v: boolean) => void;
  rating: number;
  setRating: (v: number) => void;
  comment: string;
  setComment: (v: string) => void;
  isSubmittingReview: boolean;
  onSubmitReview: () => void;
}) {
  const { ratingAvg, reviewsCount, reviews, isReviewing, setIsReviewing, rating, setRating, comment, setComment, isSubmittingReview, onSubmitReview } = props;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
      <div className="lg:col-span-1 space-y-6">
        <h2 id="resenas" className="scroll-mt-28 text-xl font-serif text-[var(--foreground)]">Calificaciones y reseñas</h2>
        <div className="flex items-center gap-6">
          <div className="text-center">
            <p className="text-5xl font-medium text-[var(--foreground)]">{ratingAvg?.toFixed(1) || "0.0"}</p>
            <div className="flex text-yellow-400 my-2">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star key={star} className={`w-4 h-4 ${star <= (ratingAvg || 0) ? "fill-yellow-400" : "fill-transparent text-[var(--border-color)]"}`} />
              ))}
            </div>
            <p className="text-xs text-[var(--muted)]">{reviewsCount || 0} reseñas</p>
          </div>
        </div>

        <div className="pt-4">
          {!isReviewing ? (
            <Button variant="outline" className="w-full" onClick={() => setIsReviewing(true)}>Escribir una reseña</Button>
          ) : (
            <div className="bg-[var(--surface)] border border-[var(--border-color)] p-4 rounded-xl space-y-4">
              <div className="flex justify-between items-center">
                <h3 className="text-sm font-medium">Tu Calificación</h3>
                <div className="flex gap-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star key={star} onClick={() => setRating(star)} className={`w-5 h-5 cursor-pointer transition-colors ${star <= rating ? "fill-yellow-400 text-yellow-400" : "fill-transparent text-[var(--border-color)]"}`} />
                  ))}
                </div>
              </div>
              <textarea value={comment} onChange={(e) => setComment(e.target.value)} placeholder="¿Qué te pareció el producto?" className="w-full p-3 bg-[var(--background)] border border-[var(--border-color)] rounded-lg text-sm resize-none h-24 outline-none focus:border-primary" />
              <div className="flex gap-2">
                <Button variant="outline" className="flex-1" onClick={() => setIsReviewing(false)}>Cancelar</Button>
                <Button variant="primary" className="flex-1" disabled={isSubmittingReview} onClick={onSubmitReview}>
                  {isSubmittingReview ? <Loader2 className="w-4 h-4 animate-spin" /> : "Publicar"}
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="lg:col-span-2 space-y-8">
        {reviews && reviews.length > 0 ? (
          reviews.map((review: any, i: number) => (
            <div key={i} className="border-b border-[var(--border-color)] pb-6 last:border-0">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-full bg-[var(--surface)] border border-[var(--border-color)] overflow-hidden">
                  <Image
                    src={`https://ui-avatars.com/api/?name=${encodeURIComponent(review.user?.name || "Usuario")}&background=random`}
                    alt={review.user?.name || "Usuario"}
                    width={40}
                    height={40}
                    unoptimized
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <p className="text-sm font-medium text-[var(--foreground)]">{review.user?.name || "Usuario Anónimo"}</p>
                  <p className="text-xs text-[var(--muted)]">{new Date(review.createdAt).toLocaleDateString()}</p>
                </div>
              </div>
              <div className="flex text-yellow-400 mb-2">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star key={star} className={`w-3 h-3 ${star <= review.rating ? "fill-yellow-400" : "fill-transparent text-[var(--border-color)]"}`} />
                ))}
              </div>
              <p className="text-sm text-[var(--muted)] mb-3 leading-relaxed">{review.comment}</p>
            </div>
          ))
        ) : (
          <div className="py-8 text-center text-[var(--muted)]">Aún no hay reseñas para este producto. ¡Sé el primero en calificarlo!</div>
        )}
      </div>
    </div>
  );
}
