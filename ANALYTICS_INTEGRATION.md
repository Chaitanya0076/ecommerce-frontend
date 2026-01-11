# Analytics Integration Guide

This guide shows you how to integrate your analytics tracker script into this Next.js application.

## Option 1: Add Script to Layout (Recommended)

Add your analytics tracker script directly to the root layout file.

### Steps:

1. Open `app/layout.tsx`
2. Add the script tag inside the `<body>` tag, before the closing `</body>` tag:

```tsx
// app/layout.tsx
export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Navbar />
        <main className="min-h-screen">
          {children}
        </main>
        <Footer />
        {/* Add your analytics tracker script here */}
        <script src="http://localhost:3000/tracker.js" async></script>
      </body>
    </html>
  )
}
```

## Option 2: Create a Custom Analytics Component

Create a reusable component for better organization.

### Steps:

1. Create `components/Analytics.tsx`:

```tsx
'use client'

import { useEffect } from 'react'

export default function Analytics() {
  useEffect(() => {
    // Load your analytics script
    const script = document.createElement('script')
    script.src = 'http://localhost:3000/tracker.js'
    script.async = true
    document.body.appendChild(script)

    return () => {
      // Cleanup if needed
      document.body.removeChild(script)
    }
  }, [])

  return null
}
```

2. Import and use it in `app/layout.tsx`:

```tsx
import Analytics from '@/components/Analytics'

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Analytics />
        <Navbar />
        <main className="min-h-screen">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  )
}
```

## Option 3: Use Next.js Script Component

For better performance and control, use Next.js's built-in Script component.

### Steps:

1. Update `app/layout.tsx`:

```tsx
import Script from 'next/script'

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Navbar />
        <main className="min-h-screen">
          {children}
        </main>
        <Footer />
        <Script
          src="http://localhost:3000/tracker.js"
          strategy="afterInteractive"
        />
      </body>
    </html>
  )
}
```

## Testing Your Integration

1. Start your analytics dashboard server (make sure it's running on port 3000)
2. Start this Next.js app: `npm run dev` (runs on port 3001)
3. Navigate through different pages:
   - Home: `http://localhost:3001`
   - Products: `http://localhost:3001/products`
   - Product Detail: `http://localhost:3001/products/1`
   - Cart: `http://localhost:3001/cart`
   - Checkout: `http://localhost:3001/checkout`
   - About: `http://localhost:3001/about`
   - Contact: `http://localhost:3001/contact`
4. Check your analytics dashboard to see real-time page views and counts

## Available Routes for Testing

- `/` - Home page
- `/products` - Products listing with filters
- `/products/[id]` - Individual product pages (1-16)
- `/cart` - Shopping cart
- `/checkout` - Checkout page
- `/about` - About page
- `/contact` - Contact page

## Notes

- This app runs on port 3001 (to avoid conflict with analytics dashboard on port 3000)
- The tracker script URL is set to `http://localhost:3000/tracker.js` (your analytics dashboard port)
- If your tracker script is on a different port, update the URLs in the examples above
- If your tracker script is on a different domain, make sure CORS is properly configured
- The script will automatically track page views on all routes when added to the layout
- For client-side navigation (Next.js Link components), your tracker should handle route changes

