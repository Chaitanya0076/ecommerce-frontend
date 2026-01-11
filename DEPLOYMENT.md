# Netlify Deployment Guide

This guide will help you deploy this Next.js e-commerce application to Netlify.

## Prerequisites

- A Netlify account (sign up at [netlify.com](https://www.netlify.com))
- Your code pushed to a Git repository (GitHub, GitLab, or Bitbucket)

## Deployment Methods

### Method 1: Deploy via Netlify UI (Recommended)

1. **Push your code to Git**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin <your-repo-url>
   git push -u origin main
   ```

2. **Connect to Netlify**
   - Go to [app.netlify.com](https://app.netlify.com)
   - Click "Add new site" → "Import an existing project"
   - Connect your Git provider and select your repository

3. **Configure Build Settings**
   Netlify will auto-detect Next.js, but verify these settings:
   - **Build command**: `npm run build`
   - **Publish directory**: `.next` (auto-detected by plugin)
   - **Node version**: `20` (set in `.nvmrc`)

4. **Deploy**
   - Click "Deploy site"
   - Netlify will automatically install dependencies and build your site

5. **Configure Environment Variables** (if needed)
   - Go to Site settings → Environment variables
   - Add any required variables

### Method 2: Deploy via Netlify CLI

1. **Install Netlify CLI**
   ```bash
   npm install -g netlify-cli
   ```

2. **Login to Netlify**
   ```bash
   netlify login
   ```

3. **Initialize and Deploy**
   ```bash
   netlify init
   netlify deploy --prod
   ```

   Follow the prompts to:
   - Link to existing site or create new
   - Set build command: `npm run build`
   - Set publish directory: `.next`

## Configuration Files

The project includes the following Netlify configuration:

- **`netlify.toml`**: Contains build settings, plugins, and caching headers
- **`.nvmrc`**: Specifies Node.js version (20)
- **`next.config.js`**: Next.js configuration with image optimization

## Image Optimization

Images are automatically optimized by Next.js:
- Images are served in modern formats (AVIF, WebP) when supported
- Images are cached for 1 year
- Lazy loading is enabled for below-the-fold images
- Next.js Image component handles responsive images

## Post-Deployment

### Custom Domain

1. Go to Site settings → Domain management
2. Click "Add custom domain"
3. Follow the DNS configuration instructions

### Analytics Integration

After deployment, update your analytics tracker script URL in `app/layout.tsx`:

```tsx
<script src="https://your-analytics-domain.com/tracker.js" async></script>
```

Or use environment variables:

```tsx
<script src={process.env.NEXT_PUBLIC_ANALYTICS_URL} async></script>
```

Then add `NEXT_PUBLIC_ANALYTICS_URL` in Netlify's environment variables.

## Performance Optimizations

The following optimizations are already configured:

1. **Image Optimization**
   - Next.js Image component with lazy loading
   - Automatic format conversion (AVIF/WebP)
   - Long-term caching headers

2. **Static Asset Caching**
   - JavaScript and CSS files cached for 1 year
   - Static assets cached with immutable headers

3. **Build Optimizations**
   - Automatic code splitting
   - Tree shaking
   - Minification

## Troubleshooting

### Build Fails

1. Check Node.js version matches `.nvmrc` (version 20)
2. Ensure all dependencies are in `package.json`
3. Check Netlify build logs for specific errors

### Images Not Loading

1. Verify `images.unsplash.com` is in `next.config.js` remotePatterns
2. Check CORS settings if using custom image domains
3. Ensure image URLs are accessible

### Routing Issues

- Next.js App Router is fully supported by Netlify's Next.js plugin
- All routes should work automatically
- 404 pages are handled by `app/not-found.tsx`

## Continuous Deployment

Once connected to Git, Netlify will automatically:
- Deploy on every push to your main branch
- Create preview deployments for pull requests
- Run builds automatically

## Support

For issues specific to:
- **Netlify**: Check [Netlify Docs](https://docs.netlify.com)
- **Next.js**: Check [Next.js Docs](https://nextjs.org/docs)
- **This Project**: Check the README.md

