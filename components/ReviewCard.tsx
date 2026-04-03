import Link from 'next/link';
import type { Review } from '@/types';
import { getMetafieldValue } from '@/lib/cosmic';
import StarRating from '@/components/StarRating';

interface ReviewCardProps {
  review: Review;
}

export default function ReviewCard({ review }: ReviewCardProps) {
  const rating = review.metadata?.rating ?? 0;
  const reviewText = getMetafieldValue(review.metadata?.review_text);
  const reviewerName = getMetafieldValue(review.metadata?.reviewer_name);
  const product = review.metadata?.product;

  return (
    <div className="bg-white rounded-2xl border border-surface-200 p-5 sm:p-6 hover:shadow-lg hover:shadow-surface-100/50 transition-all duration-300">
      {/* Rating and Reviewer */}
      <div className="flex items-start justify-between gap-4">
        <div>
          <StarRating rating={rating} size="md" />
          {reviewerName && (
            <p className="text-sm font-semibold text-surface-900 mt-2">{reviewerName}</p>
          )}
        </div>
        <div className="w-10 h-10 rounded-full bg-brand-100 text-brand-600 flex items-center justify-center text-sm font-bold shrink-0">
          {reviewerName ? reviewerName.charAt(0).toUpperCase() : '?'}
        </div>
      </div>

      {/* Review Text */}
      {reviewText && (
        <p className="text-surface-600 text-sm leading-relaxed mt-4 line-clamp-4">
          &ldquo;{reviewText}&rdquo;
        </p>
      )}

      {/* Product Link */}
      {product && (
        <div className="mt-4 pt-4 border-t border-surface-100">
          <Link
            href={`/products/${product.slug}`}
            className="text-xs font-medium text-brand-600 hover:text-brand-700 transition-colors flex items-center gap-1"
          >
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
            </svg>
            {product.title}
          </Link>
        </div>
      )}
    </div>
  );
}