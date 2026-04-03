# My Online Store

![App Preview](https://imgix.cosmicjs.com/3c9f3f00-2f04-11f1-9567-4b9f6ee3049b-autopilot-photo-1609091839311-d5365f9ff1c5-1775183066855.jpeg?w=1200&h=630&fit=crop&auto=format,compress)

A modern, beautifully designed e-commerce storefront powered by [Cosmic](https://www.cosmicjs.com) CMS and built with Next.js 16. Browse products by category, read customer reviews, and enjoy a premium shopping experience with server-side rendering for optimal performance and SEO.

## Features

- 🏠 **Dynamic Homepage** — Hero section, featured products, category showcase, and latest reviews
- 🛍️ **Product Catalog** — Browse all products with category filtering and inventory status
- 🏷️ **Category Browsing** — Organized product categories with images and descriptions
- ⭐ **Customer Reviews** — Star ratings and testimonials linked to products
- 📱 **Fully Responsive** — Optimized for mobile, tablet, and desktop
- 🚀 **Server-Side Rendered** — Fast page loads with Next.js 16 App Router
- 🎨 **Modern Design** — Clean, minimal aesthetic with smooth animations
- 🔍 **SEO Optimized** — Proper metadata and semantic HTML throughout

## Clone this Project

Want to create your own version of this project with all the content and structure? Clone this Cosmic bucket and code repository to get started instantly:

[![Clone this Project](https://img.shields.io/badge/Clone%20this%20Project-29abe2?style=for-the-badge&logo=cosmic&logoColor=white)](https://app.cosmicjs.com/projects/new?clone_bucket=69cf24958dc6505e8fe85e32&clone_repository=69cf25c88dc6505e8fe85e69)

## Prompts

This application was built using the following prompts to generate the content structure and code:

### Content Model Prompt

> "Create content models for an online store with products (including images, pricing, description, and inventory status), product categories, and customer reviews."

### Code Generation Prompt

> "Build a Next.js application for an online business called 'My Online Store'. The content is managed in Cosmic CMS with the following object types: categories, products, reviews. Create a beautiful, modern, responsive design with a homepage and pages for each content type."

The app has been tailored to work with your existing Cosmic content structure and includes all the features requested above.

## Technologies

- [Next.js 16](https://nextjs.org/) — React framework with App Router
- [React 19](https://react.dev/) — UI library
- [Cosmic](https://www.cosmicjs.com) — Headless CMS ([docs](https://www.cosmicjs.com/docs))
- [Tailwind CSS 3](https://tailwindcss.com/) — Utility-first CSS
- [TypeScript 5](https://www.typescriptlang.org/) — Type safety

## Getting Started

### Prerequisites

- [Bun](https://bun.sh/) runtime installed
- A [Cosmic](https://www.cosmicjs.com) account with your bucket configured

### Installation

1. Clone this repository
2. Install dependencies:
   ```bash
   bun install
   ```
3. Set up environment variables:
   ```
   COSMIC_BUCKET_SLUG=your-bucket-slug
   COSMIC_READ_KEY=your-read-key
   COSMIC_WRITE_KEY=your-write-key
   ```
4. Run the development server:
   ```bash
   bun dev
   ```

## Cosmic SDK Examples

### Fetching Products
```typescript
import { cosmic } from '@/lib/cosmic'

const { objects: products } = await cosmic.objects
  .find({ type: 'products' })
  .props(['id', 'title', 'slug', 'metadata'])
  .depth(1)
```

### Fetching a Single Product by Slug
```typescript
const { object: product } = await cosmic.objects
  .findOne({ type: 'products', slug: 'my-product' })
  .props(['id', 'title', 'slug', 'metadata', 'content'])
  .depth(1)
```

## Cosmic CMS Integration

This app uses three content types from your Cosmic bucket:

| Object Type | Fields | Purpose |
|---|---|---|
| **Products** | description, price, sale_price, inventory_status, sku, product_images, category | Product catalog |
| **Categories** | name, description, image | Product organization |
| **Reviews** | rating, review_text, reviewer_name, product | Customer testimonials |

## Deployment Options

### Vercel (Recommended)
1. Push to GitHub
2. Import project in [Vercel](https://vercel.com)
3. Add environment variables
4. Deploy

### Netlify
1. Push to GitHub
2. Import project in [Netlify](https://netlify.com)
3. Set build command: `bun run build`
4. Add environment variables
5. Deploy

<!-- README_END -->