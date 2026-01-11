# E-Commerce Frontend Project

A modern, beautiful e-commerce application built with Next.js, TypeScript, and Tailwind CSS. This project is designed to test analytics tracking with multiple routes and pages.

## Features

- 🏠 **Home Page** - Hero section, featured products, and category showcase
- 🛍️ **Products Page** - Browse all products with filtering and sorting
- 📦 **Product Details** - Individual product pages with related products
- 🛒 **Shopping Cart** - Add, remove, and manage cart items
- 💳 **Checkout** - Complete checkout flow with form validation
- 📖 **About Page** - Company information and values
- 📧 **Contact Page** - Contact form and business information

## Tech Stack

- **Next.js 14** - React framework with App Router
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first CSS framework
- **Lucide React** - Beautiful icon library

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3001](http://localhost:3001) in your browser.

### Build

```bash
npm run build
npm start
```

## Project Structure

```
├── app/
│   ├── layout.tsx          # Root layout with Navbar and Footer
│   ├── page.tsx            # Home page
│   ├── products/
│   │   ├── page.tsx        # Products listing page
│   │   └── [id]/
│   │       └── page.tsx    # Product detail page
│   ├── cart/
│   │   └── page.tsx        # Shopping cart
│   ├── checkout/
│   │   └── page.tsx        # Checkout page
│   ├── about/
│   │   └── page.tsx        # About page
│   └── contact/
│       └── page.tsx        # Contact page
├── components/
│   ├── Navbar.tsx          # Navigation component
│   ├── Footer.tsx          # Footer component
│   └── ProductCard.tsx     # Product card component
└── data/
    └── products.ts         # Scaffolded product data
```

## Analytics Integration

To integrate your analytics tracker, add the tracking script to the root layout (`app/layout.tsx`) or create a custom component that loads the script on all pages.

Example:

```tsx
// In app/layout.tsx
<script src="http://localhost:YOUR_PORT/tracker.js" async></script>
```

## Routes

- `/` - Home page
- `/products` - All products with filters
- `/products/[id]` - Individual product page
- `/cart` - Shopping cart
- `/checkout` - Checkout page
- `/about` - About page
- `/contact` - Contact page

## Product Data

The project includes 16 scaffolded products across multiple categories:
- Electronics
- Fashion
- Home & Living
- Sports
- Books
- Beauty
- Toys

Each product includes:
- Name, description, price
- Images (via Unsplash)
- Category, rating, reviews
- Stock status
- Tags

## Image Optimization

The application includes several image optimizations:

- **Next.js Image Component**: Automatic image optimization and responsive images
- **Lazy Loading**: Images below the fold load lazily for better performance
- **Modern Formats**: Automatic conversion to AVIF and WebP when supported
- **Caching**: Images cached for 1 year with proper cache headers
- **Blur Placeholder**: Low-quality placeholder while images load

## Deployment

### Netlify Deployment

This project is configured for easy deployment to Netlify:

1. **Quick Deploy**: Connect your Git repository to Netlify
2. **Auto-detection**: Netlify will automatically detect Next.js settings
3. **Configuration**: See `DEPLOYMENT.md` for detailed instructions

The project includes:
- `netlify.toml` - Netlify configuration
- `.nvmrc` - Node.js version specification
- Optimized build settings for production

For detailed deployment instructions, see [DEPLOYMENT.md](./DEPLOYMENT.md).

## Customization

- Colors: Modify `tailwind.config.js` to change the primary color scheme
- Products: Edit `data/products.ts` to add/remove products
- Styling: All components use Tailwind CSS classes for easy customization

## License

MIT

