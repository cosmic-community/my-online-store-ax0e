import type { Metadata } from 'next';
import Link from 'next/link';
import { getReviews } from '@/lib/cosmic';
import ReviewCard from '@/components/ReviewCard';
import SectionHeading from '@/components/SectionHeading';

export const metadata: Metadata = {
  title: 'Customer Reviews | My Online Store',
  description: 'Read customer reviews and testimonials for products at My Online Store.',
};

export default async function ReviewsPage() {
  const reviews = await getReviews();

  // Calculate overall stats
  const totalReviews = reviews.length;
  const avgRating =
    totalReviews > 0
      ? reviews.reduce((sum, r) => sum + (r.metadata?.rating ?? 0), 0) / totalReviews
      : 0;

  // Rating distribution
  const distribution: Record<number, number> = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };
  for (const review of reviews) {
    const rating = Math.round(review.metadata?.rating ?? 0);
    if (rating >= 1 && rating <= 5) {
      distribution[rating] = (distribution[rating] ?? 0) + 1;
    }
  }

  return (
    <div className="container-custom py-12 sm:py-16">
      {/* Page Header */}
      <div className="mb-10">
        <nav className="flex items-center gap-2 text-sm text-surface-500 mb-4">
          <Link href="/" className="hover:text-brand-600 transition-colors">Home</Link>
          <span>/</span>
          <span className="text-surface-900">Reviews</span>
        </nav>
        <SectionHeading
          title="Customer Reviews"
          subtitle={`${totalReviews} ${totalReviews === 1 ? 'review' : 'reviews'} from our customers`}
        />
      </div>

      {totalReviews > 0 && (
        <>
          {/* Stats Summary */}
          <div className="bg-surface-50 rounded-2xl p-6 sm:p-8 mb-10 flex flex-col sm:flex-row items-center gap-6 sm:gap-10">
            <div className="text-center">
              <p className="text-5xl font-bold text-surface-900">{avgRating.toFixed(1)}</p>
              <div className="flex items-center justify-center gap-1 mt-2">
                {Array.from({ length: 5 }, (_, i) => (
                  <svg
                    key={i}
                    className={`w-5 h-5 ${i < Math.round(avgRating) ? 'text-yellow-400' : 'text-surface-300'}`}
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <p className="text-sm text-surface-500 mt-1">{totalReviews} reviews</p>
            </div>

            <div className="flex-1 w-full max-w-md space-y-2">
              {[5, 4, 3, 2, 1].map((star) => {
                const count = distribution[star] ?? 0;
                const percent = totalReviews > 0 ? (count / totalReviews) * 100 : 0;
                return (
                  <div key={star} className="flex items-center gap-3">
                    <span className="text-sm text-surface-600 w-4 text-right">{star}</span>
                    <svg className="w-4 h-4 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                    <div className="flex-1 bg-surface-200 rounded-full h-2.5 overflow-hidden">
                      <div
                        className="bg-yellow-400 h-full rounded-full transition-all duration-500"
                        style={{ width: `${percent}%` }}
                      />
                    </div>
                    <span className="text-sm text-surface-500 w-8">{count}</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Reviews Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {reviews.map((review) => (
              <ReviewCard key={review.id} review={review} />
            ))}
          </div>
        </>
      )}

      {totalReviews === 0 && (
        <div className="text-center py-20">
          <p className="text-surface-500 text-lg">No reviews yet.</p>
          <Link href="/products" className="text-brand-600 hover:text-brand-700 font-medium mt-2 inline-block">
            Browse our products
          </Link>
        </div>
      )}
    </div>
  );
}