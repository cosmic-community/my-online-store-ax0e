import Link from 'next/link';
import { getProducts, getCategories, getReviews } from '@/lib/cosmic';
import ProductCard from '@/components/ProductCard';
import CategoryCard from '@/components/CategoryCard';
import ReviewCard from '@/components/ReviewCard';
import SectionHeading from '@/components/SectionHeading';

export default async function HomePage() {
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

  // Count products per category
  const productCountByCategory: Record<string, number> = {};
  for (const product of products) {
    const catId = product.metadata?.category?.id;
    if (!catId) continue;
    productCountByCategory[catId] = (productCountByCategory[catId] ?? 0) + 1;
  }

  const featuredProducts = products.slice(0, 4);
  const latestReviews = reviews.slice(0, 3);

  return (
    <div>
      {/* Hero Section */}
      <section className="relative bg-surface-950 text-white overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-brand-900/40 via-surface-950 to-surface-950" />
        <div className="relative container-custom py-20 sm:py-28 lg:py-36">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-sm text-brand-200 mb-6">
              ✨ Welcome to our store
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight">
              Discover Products
              <br />
              <span className="text-brand-400">You&apos;ll Love</span>
            </h1>
            <p className="text-lg text-surface-300 mt-6 max-w-lg leading-relaxed">
              Browse our curated collection of amazing products. Quality, style, and value in every purchase.
            </p>
            <div className="flex flex-wrap gap-4 mt-8">
              <Link
                href="/products"
                className="inline-flex items-center gap-2 px-6 py-3 bg-brand-600 hover:bg-brand-700 text-white font-semibold rounded-xl transition-colors"
              >
                Shop Now
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
              <Link
                href="/categories"
                className="inline-flex items-center gap-2 px-6 py-3 bg-white/10 hover:bg-white/20 text-white font-semibold rounded-xl transition-colors"
              >
                Browse Categories
              </Link>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-6 mt-16 max-w-md">
            <div>
              <p className="text-2xl sm:text-3xl font-bold text-white">{products.length}</p>
              <p className="text-sm text-surface-400 mt-1">Products</p>
            </div>
            <div>
              <p className="text-2xl sm:text-3xl font-bold text-white">{categories.length}</p>
              <p className="text-sm text-surface-400 mt-1">Categories</p>
            </div>
            <div>
              <p className="text-2xl sm:text-3xl font-bold text-white">{reviews.length}</p>
              <p className="text-sm text-surface-400 mt-1">Reviews</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      {featuredProducts.length > 0 && (
        <section className="container-custom py-16 sm:py-20">
          <SectionHeading
            title="Featured Products"
            subtitle="Our most popular picks"
            linkHref="/products"
            linkLabel="View all products"
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product) => {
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
          <div className="sm:hidden mt-6 text-center">
            <Link href="/products" className="text-sm font-medium text-brand-600 hover:text-brand-700 transition-colors">
              View all products →
            </Link>
          </div>
        </section>
      )}

      {/* Categories */}
      {categories.length > 0 && (
        <section className="bg-surface-50 py-16 sm:py-20">
          <div className="container-custom">
            <SectionHeading
              title="Shop by Category"
              subtitle="Find exactly what you need"
              linkHref="/categories"
              linkLabel="View all categories"
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {categories.map((category) => {
                const count = productCountByCategory[category.id] ?? 0;
                return (
                  <CategoryCard key={category.id} category={category} productCount={count} />
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* Latest Reviews */}
      {latestReviews.length > 0 && (
        <section className="container-custom py-16 sm:py-20">
          <SectionHeading
            title="Customer Reviews"
            subtitle="What our customers are saying"
            linkHref="/reviews"
            linkLabel="Read all reviews"
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {latestReviews.map((review) => (
              <ReviewCard key={review.id} review={review} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}