// app/categories/[slug]/page.tsx
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getCategoryBySlug, getProductsByCategory, getReviews, getMetafieldValue } from '@/lib/cosmic';
import ProductCard from '@/components/ProductCard';
import SectionHeading from '@/components/SectionHeading';

interface CategoryPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: CategoryPageProps): Promise<Metadata> {
  const { slug } = await params;
  const category = await getCategoryBySlug(slug);
  if (!category) return { title: 'Category Not Found' };
  const name = getMetafieldValue(category.metadata?.name) || category.title;
  return {
    title: `${name} | My Online Store`,
    description: getMetafieldValue(category.metadata?.description) || `Browse ${name} products at My Online Store.`,
  };
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { slug } = await params;
  const category = await getCategoryBySlug(slug);

  if (!category) {
    notFound();
  }

  const [products, reviews] = await Promise.all([
    getProductsByCategory(category.id),
    getReviews(),
  ]);

  const name = getMetafieldValue(category.metadata?.name) || category.title;
  const description = getMetafieldValue(category.metadata?.description);
  const image = category.metadata?.image;

  // Build review map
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
    <div>
      {/* Category Hero */}
      <section className="relative bg-surface-900 text-white overflow-hidden">
        {image && (
          <img
            src={`${image.imgix_url}?w=1920&h=600&fit=crop&auto=format,compress`}
            alt={name}
            className="absolute inset-0 w-full h-full object-cover opacity-30"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-surface-900 via-surface-900/80 to-surface-900/60" />
        <div className="relative container-custom py-16 sm:py-20">
          <nav className="flex items-center gap-2 text-sm text-surface-400 mb-4">
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <span>/</span>
            <Link href="/categories" className="hover:text-white transition-colors">Categories</Link>
            <span>/</span>
            <span className="text-white">{name}</span>
          </nav>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold">{name}</h1>
          {description && (
            <p className="text-surface-300 mt-3 max-w-2xl leading-relaxed">{description}</p>
          )}
          <p className="text-sm text-surface-400 mt-4">
            {products.length} {products.length === 1 ? 'product' : 'products'}
          </p>
        </div>
      </section>

      {/* Products */}
      <div className="container-custom py-12 sm:py-16">
        {products.length > 0 ? (
          <>
            <SectionHeading
              title={`${name} Products`}
              subtitle={`Showing ${products.length} ${products.length === 1 ? 'product' : 'products'}`}
            />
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
          </>
        ) : (
          <div className="text-center py-20">
            <p className="text-surface-500 text-lg">No products in this category yet.</p>
            <Link href="/products" className="text-brand-600 hover:text-brand-700 font-medium mt-2 inline-block">
              Browse all products
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}