import Link from 'next/link';
import type { Category } from '@/types';
import { getMetafieldValue } from '@/lib/cosmic';

interface CategoryCardProps {
  category: Category;
  productCount?: number;
}

export default function CategoryCard({ category, productCount }: CategoryCardProps) {
  const image = category.metadata?.image;
  const name = getMetafieldValue(category.metadata?.name) || category.title;
  const description = getMetafieldValue(category.metadata?.description);

  return (
    <Link
      href={`/categories/${category.slug}`}
      className="group relative rounded-2xl overflow-hidden aspect-[4/3] bg-surface-100"
    >
      {image ? (
        <img
          src={`${image.imgix_url}?w=800&h=600&fit=crop&auto=format,compress`}
          alt={name}
          width={400}
          height={300}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
        />
      ) : (
        <div className="w-full h-full bg-gradient-to-br from-brand-500 to-brand-700" />
      )}

      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

      {/* Content */}
      <div className="absolute inset-0 flex flex-col justify-end p-5 sm:p-6">
        <h3 className="text-lg sm:text-xl font-bold text-white group-hover:text-brand-200 transition-colors">
          {name}
        </h3>
        {description && (
          <p className="text-sm text-white/80 mt-1 line-clamp-2">{description}</p>
        )}
        {productCount !== undefined && (
          <span className="text-xs text-white/60 mt-2">
            {productCount} {productCount === 1 ? 'product' : 'products'}
          </span>
        )}
      </div>
    </Link>
  );
}