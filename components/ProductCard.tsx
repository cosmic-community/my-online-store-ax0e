import Link from 'next/link';
import type { Product } from '@/types';
import { getMetafieldValue } from '@/lib/cosmic';
import InventoryBadge from '@/components/InventoryBadge';
import StarRating from '@/components/StarRating';

interface ProductCardProps {
  product: Product;
  averageRating?: number;
  reviewCount?: number;
}

export default function ProductCard({ product, averageRating, reviewCount }: ProductCardProps) {
  const price = product.metadata?.price;
  const salePrice = product.metadata?.sale_price;
  const images = product.metadata?.product_images;
  const firstImage = images && images.length > 0 ? images[0] : null;
  const inventoryStatus = getMetafieldValue(product.metadata?.inventory_status);
  const category = product.metadata?.category;
  const hasSale = salePrice && price && salePrice < price;

  return (
    <Link
      href={`/products/${product.slug}`}
      className="group bg-white rounded-2xl border border-surface-200 overflow-hidden hover:shadow-xl hover:shadow-surface-200/50 hover:border-surface-300 transition-all duration-300"
    >
      {/* Image */}
      <div className="relative aspect-square bg-surface-100 overflow-hidden">
        {firstImage ? (
          <img
            src={`${firstImage.imgix_url}?w=800&h=800&fit=crop&auto=format,compress`}
            alt={product.title}
            width={400}
            height={400}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-surface-400">
            <svg className="w-16 h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
          </div>
        )}
        {hasSale && (
          <span className="absolute top-3 left-3 px-2.5 py-1 bg-red-500 text-white text-xs font-semibold rounded-full">
            Sale
          </span>
        )}
        {inventoryStatus && (
          <div className="absolute top-3 right-3">
            <InventoryBadge status={inventoryStatus} />
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-4 sm:p-5">
        {category && (
          <span className="text-xs font-medium text-brand-600 uppercase tracking-wider">
            {getMetafieldValue(category.metadata?.name) || category.title}
          </span>
        )}
        <h3 className="text-base sm:text-lg font-semibold text-surface-900 mt-1 group-hover:text-brand-600 transition-colors line-clamp-2">
          {product.title}
        </h3>

        {/* Rating */}
        {averageRating !== undefined && averageRating > 0 && (
          <div className="flex items-center gap-1.5 mt-2">
            <StarRating rating={averageRating} size="sm" />
            {reviewCount !== undefined && reviewCount > 0 && (
              <span className="text-xs text-surface-500">({reviewCount})</span>
            )}
          </div>
        )}

        {/* Price */}
        <div className="flex items-center gap-2 mt-3">
          {hasSale ? (
            <>
              <span className="text-lg font-bold text-red-600">${salePrice.toFixed(2)}</span>
              <span className="text-sm text-surface-400 line-through">${price.toFixed(2)}</span>
            </>
          ) : price ? (
            <span className="text-lg font-bold text-surface-900">${price.toFixed(2)}</span>
          ) : (
            <span className="text-sm text-surface-400">Price not available</span>
          )}
        </div>
      </div>
    </Link>
  );
}