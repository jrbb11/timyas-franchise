# Timya's Lechon Manok Franchise Website

A modern, mobile-first franchise website built with React, Vite, TypeScript, and Tailwind CSS v4.

## Tech Stack

- **React 18** - UI library
- **Vite** - Build tool and dev server
- **TypeScript** - Type safety
- **Tailwind CSS v4** - Styling with `@tailwindcss/vite` plugin
- **React Router** - Client-side routing

## Features

- 🎨 Modern, responsive design (mobile-first up to xl breakpoints)
- ♿ Semantic HTML and accessibility-ready
- 🎯 Custom Tailwind theme with brand colors
- 📱 Mobile navigation menu
- 🖼️ Gallery with lazy-loaded images
- ❓ Interactive FAQ accordion
- 📝 Contact form with validation
- 🚀 Optimized for Vercel deployment

## Project Structure

```
src/
├── components/
│   ├── Navbar.tsx          # Sticky responsive navigation
│   ├── Footer.tsx          # Footer with links and socials
│   ├── Hero.tsx            # Home hero section
│   ├── FeatureGrid.tsx     # Features showcase
│   ├── Steps.tsx           # Franchise process steps
│   ├── Pricing.tsx         # Package pricing cards
│   ├── Gallery.tsx         # Branch photo gallery
│   ├── FAQ.tsx             # FAQ accordion
│   └── ContactForm.tsx     # Contact/application form
├── pages/
│   ├── Home.tsx            # Landing page
│   ├── OurStory.tsx        # About the company
│   ├── Franchise.tsx       # Franchise details
│   ├── FAQPage.tsx         # Extended FAQ
│   └── Contact.tsx         # Contact page
├── App.tsx                 # Main layout
├── main.tsx               # App entry with routing
└── index.css              # Tailwind imports and theme
```

## Getting Started

### Install Dependencies

```bash
npm install
```

### Development Server

```bash
npm run dev
```

Visit [http://localhost:5173](http://localhost:5173)

### Build for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## Deployment to Vercel

1. Push your code to GitHub
2. Import the project in [Vercel](https://vercel.com)
3. Vercel will auto-detect Vite settings:
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
4. Deploy!

## Custom Theme

The custom theme is defined in `src/index.css`:

```css
@theme {
  --color-brand: #D62828;      /* Primary red */
  --color-accent: #FFD100;     /* Yellow accent */
  --color-secondary: #2A9D8F;  /* Teal secondary */
  --radius-card: 1.25rem;      /* Card border radius */
}
```

## Custom Components

- `.btn` - Primary button style
- `.btn-outline` - Outlined button variant
- `.container` - Responsive container with padding

## License

All rights reserved © 2025 Timya's Lechon Manok
