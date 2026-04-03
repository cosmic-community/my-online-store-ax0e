import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-surface-900 text-white mt-20">
      <div className="container-custom py-12 sm:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <span className="text-2xl">🛍️</span>
              <span className="text-lg font-bold">My Online Store</span>
            </Link>
            <p className="text-surface-400 text-sm leading-relaxed">
              Discover amazing products curated just for you. Quality, style, and value in every purchase.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-surface-300 mb-4">
              Shop
            </h3>
            <ul className="space-y-3">
              <li>
                <Link href="/products" className="text-surface-400 hover:text-white text-sm transition-colors">
                  All Products
                </Link>
              </li>
              <li>
                <Link href="/categories" className="text-surface-400 hover:text-white text-sm transition-colors">
                  Categories
                </Link>
              </li>
              <li>
                <Link href="/reviews" className="text-surface-400 hover:text-white text-sm transition-colors">
                  Reviews
                </Link>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-surface-300 mb-4">
              Support
            </h3>
            <ul className="space-y-3">
              <li>
                <span className="text-surface-400 text-sm">Contact Us</span>
              </li>
              <li>
                <span className="text-surface-400 text-sm">Shipping Info</span>
              </li>
              <li>
                <span className="text-surface-400 text-sm">Returns</span>
              </li>
            </ul>
          </div>

          {/* Newsletter Placeholder */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-surface-300 mb-4">
              Stay Updated
            </h3>
            <p className="text-surface-400 text-sm mb-4">
              Get the latest products and offers delivered to your inbox.
            </p>
            <div className="flex gap-2">
              <input
                type="email"
                placeholder="Enter email"
                className="flex-1 px-3 py-2 bg-surface-800 border border-surface-700 rounded-lg text-sm text-white placeholder-surface-500 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent"
              />
              <button className="px-4 py-2 bg-brand-600 hover:bg-brand-700 text-white text-sm font-medium rounded-lg transition-colors">
                Join
              </button>
            </div>
          </div>
        </div>

        <div className="border-t border-surface-800 mt-12 pt-8 text-center">
          <p className="text-surface-500 text-sm">
            &copy; {new Date().getFullYear()} My Online Store. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}