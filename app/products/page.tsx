import type { Metadata } from 'next';
import { getProducts, getCategories, getReviews } from '@/lib/cosmic';
import ProductCard from '@/components/ProductCard';
import SectionHeading from '@/components/SectionHeading';
import Link from 'next/link';
import { getMetafieldValue } from '@/lib/cosmic';

export const metadata: Metadata = {
  title: 'Products | My Online Store',
  description: 'Browse our complete collection of products.',
};

export default async function ProductsPage() {
  const [products, categories, reviews] = await Promise.all([
    getProducts(),
    getCategories(),
    getReviews(),
  ]);

  // Build a map of product ID -> average rating and review count
  const reviewsByProduct: Record<string, { total: number; count: number }> = {};
  for (const review of reviews) {
    const prodId = review.metadata?.product?.id;
    if (!prodId) continue;
    if (!reviewsByProduct[prodId]) {
      reviewsByProduct[prodId] = { total: 0, count: 0 };
    }
    reviewsByProduct[prodId].total += review.metadata?.rating ?? 0;
    reviewsByProduct[prodId].count += 1;
  }

  return (
    <div className="container-custom py-12 sm:py-16">
      {/* Page Header */}
      <div className="mb-10">
        <nav className="flex items-center gap-2 text-sm text-surface-500 mb-4">
          <Link href="/" className="hover:text-brand-600 transition-colors">Home</Link>
          <span>/</span>
          <span className="text-surface-900">Products</span>
        </nav>
        <SectionHeading
          title="All Products"
          subtitle={`${products.length} ${products.length === 1 ? 'product' : 'products'} available`}
        />
      </div>

      {/* Category Filter Tags */}
      {categories.length > 0 && (
        <div className="flex flex-wrap gap-2 mb-8">
          <span className="px-4 py-2 bg-surface-900 text-white text-sm font-medium rounded-full">
            All
          </span>
          {categories.map((cat) => (
            <Link
              key={cat.id}
              href={`/categories/${cat.slug}`}
              className="px-4 py-2 bg-surface-100 text-surface-600 hover:bg-brand-50 hover:text-brand-600 text-sm font-medium rounded-full transition-colors"
            >
              {getMetafieldValue(cat.metadata?.name) || cat.title}
            </Link>
          ))}
        </div>
      )}

      {/* Products Grid */}
      {products.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {products.map((product) => {
            const prodReviews = reviewsByProduct[product.id];
            const avgRating = prodReviews ? prodReviews.total / prodReviews.count : 0;
            const count = prodReviews ? prodReviews.count : 0;
            return (
              <ProductCard
                key={product.id}
                product={product}
                averageRating={avgRating}
                reviewCount={count}
              />
            );
          })}
        </div>
      ) : (
        <div className="text-center py-20">
          <p className="text-surface-500 text-lg">No products found.</p>
          <Link href="/" className="text-brand-600 hover:text-brand-700 font-medium mt-2 inline-block">
            Go back home
          </Link>
        </div>
      )}
    </div>
  );
}