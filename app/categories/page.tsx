import type { Metadata } from 'next';
import Link from 'next/link';
import { getCategories, getProducts } from '@/lib/cosmic';
import CategoryCard from '@/components/CategoryCard';
import SectionHeading from '@/components/SectionHeading';

export const metadata: Metadata = {
  title: 'Categories | My Online Store',
  description: 'Browse all product categories at My Online Store.',
};

export default async function CategoriesPage() {
  const [categories, products] = await Promise.all([
    getCategories(),
    getProducts(),
  ]);

  // Count products per category
  const productCountByCategory: Record<string, number> = {};
  for (const product of products) {
    const catId = product.metadata?.category?.id;
    if (!catId) continue;
    productCountByCategory[catId] = (productCountByCategory[catId] ?? 0) + 1;
  }

  return (
    <div className="container-custom py-12 sm:py-16">
      {/* Page Header */}
      <div className="mb-10">
        <nav className="flex items-center gap-2 text-sm text-surface-500 mb-4">
          <Link href="/" className="hover:text-brand-600 transition-colors">Home</Link>
          <span>/</span>
          <span className="text-surface-900">Categories</span>
        </nav>
        <SectionHeading
          title="All Categories"
          subtitle={`${categories.length} ${categories.length === 1 ? 'category' : 'categories'} to explore`}
        />
      </div>

      {/* Categories Grid */}
      {categories.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((category) => {
            const count = productCountByCategory[category.id] ?? 0;
            return (
              <CategoryCard key={category.id} category={category} productCount={count} />
            );
          })}
        </div>
      ) : (
        <div className="text-center py-20">
          <p className="text-surface-500 text-lg">No categories found.</p>
          <Link href="/" className="text-brand-600 hover:text-brand-700 font-medium mt-2 inline-block">
            Go back home
          </Link>
        </div>
      )}
    </div>
  );
}