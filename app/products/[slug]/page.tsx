// app/products/[slug]/page.tsx
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getProductBySlug, getReviewsByProduct, getMetafieldValue } from '@/lib/cosmic';
import StarRating from '@/components/StarRating';
import InventoryBadge from '@/components/InventoryBadge';
import ReviewCard from '@/components/ReviewCard';
import SectionHeading from '@/components/SectionHeading';

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) return { title: 'Product Not Found' };
  return {
    title: `${product.title} | My Online Store`,
    description: getMetafieldValue(product.metadata?.description)?.slice(0, 160) || `Shop ${product.title} at My Online Store.`,
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const reviews = await getReviewsByProduct(product.id);

  const price = product.metadata?.price;
  const salePrice = product.metadata?.sale_price;
  const hasSale = salePrice && price && salePrice < price;
  const description = getMetafieldValue(product.metadata?.description);
  const sku = getMetafieldValue(product.metadata?.sku);
  const inventoryStatus = getMetafieldValue(product.metadata?.inventory_status);
  const images = product.metadata?.product_images;
  const category = product.metadata?.category;

  const avgRating =
    reviews.length > 0
      ? reviews.reduce((sum, r) => sum + (r.metadata?.rating ?? 0), 0) / reviews.length
      : 0;

  return (
    <div className="container-custom py-12 sm:py-16">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-sm text-surface-500 mb-8">
        <Link href="/" className="hover:text-brand-600 transition-colors">Home</Link>
        <span>/</span>
        <Link href="/products" className="hover:text-brand-600 transition-colors">Products</Link>
        <span>/</span>
        <span className="text-surface-900 truncate">{product.title}</span>
      </nav>

      {/* Product Detail */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">
        {/* Image Gallery */}
        <div className="space-y-4">
          {images && images.length > 0 ? (
            <>
              <div className="aspect-square bg-surface-100 rounded-2xl overflow-hidden">
                <img
                  src={`${images[0].imgix_url}?w=1200&h=1200&fit=crop&auto=format,compress`}
                  alt={product.title}
                  width={600}
                  height={600}
                  className="w-full h-full object-cover"
                />
              </div>
              {images.length > 1 && (
                <div className="grid grid-cols-4 gap-3">
                  {images.slice(1, 5).map((img, i) => (
                    <div key={i} className="aspect-square bg-surface-100 rounded-xl overflow-hidden">
                      <img
                        src={`${img.imgix_url}?w=400&h=400&fit=crop&auto=format,compress`}
                        alt={`${product.title} ${i + 2}`}
                        width={200}
                        height={200}
                        className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                  ))}
                </div>
              )}
            </>
          ) : (
            <div className="aspect-square bg-surface-100 rounded-2xl flex items-center justify-center text-surface-400">
              <svg className="w-24 h-24" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </div>
          )}
        </div>

        {/* Product Info */}
        <div>
          {category && (
            <Link
              href={`/categories/${category.slug}`}
              className="text-xs font-medium text-brand-600 uppercase tracking-wider hover:text-brand-700 transition-colors"
            >
              {getMetafieldValue(category.metadata?.name) || category.title}
            </Link>
          )}

          <h1 className="text-3xl sm:text-4xl font-bold text-surface-900 mt-2">
            {product.title}
          </h1>

          {/* Rating Summary */}
          {reviews.length > 0 && (
            <div className="flex items-center gap-2 mt-3">
              <StarRating rating={avgRating} size="md" />
              <span className="text-sm text-surface-500">
                {avgRating.toFixed(1)} ({reviews.length} {reviews.length === 1 ? 'review' : 'reviews'})
              </span>
            </div>
          )}

          {/* Price */}
          <div className="flex items-baseline gap-3 mt-6">
            {hasSale ? (
              <>
                <span className="text-3xl font-bold text-red-600">${salePrice.toFixed(2)}</span>
                <span className="text-xl text-surface-400 line-through">${price.toFixed(2)}</span>
                <span className="px-2 py-0.5 bg-red-100 text-red-700 text-xs font-semibold rounded-full">
                  Save ${(price - salePrice).toFixed(2)}
                </span>
              </>
            ) : price ? (
              <span className="text-3xl font-bold text-surface-900">${price.toFixed(2)}</span>
            ) : (
              <span className="text-lg text-surface-400">Price not available</span>
            )}
          </div>

          {/* Inventory & SKU */}
          <div className="flex flex-wrap items-center gap-3 mt-4">
            {inventoryStatus && <InventoryBadge status={inventoryStatus} />}
            {sku && (
              <span className="text-xs text-surface-400">SKU: {sku}</span>
            )}
          </div>

          {/* Description */}
          {description && (
            <div className="mt-8 border-t border-surface-200 pt-8">
              <h2 className="text-lg font-semibold text-surface-900 mb-3">Description</h2>
              <p className="text-surface-600 leading-relaxed whitespace-pre-line">{description}</p>
            </div>
          )}

          {/* CTA Placeholder */}
          <div className="mt-8 flex flex-wrap gap-3">
            <button className="flex-1 min-w-[200px] px-6 py-3.5 bg-brand-600 hover:bg-brand-700 text-white font-semibold rounded-xl transition-colors text-center">
              Add to Cart
            </button>
            <button className="px-4 py-3.5 border border-surface-300 hover:border-surface-400 text-surface-700 rounded-xl transition-colors">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Reviews Section */}
      {reviews.length > 0 && (
        <div className="mt-16 sm:mt-20">
          <SectionHeading
            title="Customer Reviews"
            subtitle={`${reviews.length} ${reviews.length === 1 ? 'review' : 'reviews'} for this product`}
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {reviews.map((review) => (
              <ReviewCard key={review.id} review={review} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}