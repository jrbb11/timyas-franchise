# Deployment Guide

## Quick Start

### Local Development

```bash
npm run dev
```

Visit: http://localhost:5173

### Production Build

```bash
npm run build
npm run preview
```

## Deploy to Vercel

### Option 1: Vercel CLI (Fastest)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

### Option 2: GitHub Integration

1. Push code to GitHub:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/yourusername/timyas-franchise.git
   git push -u origin main
   ```

2. Go to [vercel.com](https://vercel.com)
3. Click "New Project"
4. Import your GitHub repository
5. Vercel auto-detects settings - click "Deploy"

### Option 3: Drag & Drop

1. Run `npm run build`
2. Go to [vercel.com/new](https://vercel.com/new)
3. Drag and drop the `dist` folder

## Environment Variables

No environment variables needed for this static site.

## Custom Domain

In Vercel dashboard:
1. Go to Project Settings → Domains
2. Add your custom domain
3. Update DNS records as instructed

## Build Settings (Auto-detected by Vercel)

- **Framework Preset**: Vite
- **Build Command**: `npm run build`
- **Output Directory**: `dist`
- **Install Command**: `npm install`

## Performance Optimizations

✅ Already implemented:
- Tree-shaking with Vite
- CSS minification
- Asset optimization
- Route-based code splitting
- Lazy loading for images

## Post-Deployment Checklist

- [ ] Test all routes
- [ ] Verify mobile responsiveness
- [ ] Test contact form
- [ ] Check FAQ accordion
- [ ] Validate navigation links
- [ ] Test on different browsers

## Troubleshooting

**404 on page refresh?**
- The `vercel.json` file handles SPA routing

**Build fails?**
- Check Node version (16+)
- Clear cache: `npm clean-install`

**Styling issues?**
- Ensure Tailwind v4 is installed
- Check `vite.config.ts` has `tailwind()` plugin

