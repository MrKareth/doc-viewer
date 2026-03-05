# Quickstart: Markdown Document Viewer

**Feature**: 001-docs-viewer
**Date**: 2026-03-04

## Prerequisites

- Node.js 18.x or higher
- pnpm (recommended) or npm
- Documents directory at `/home/mrdth/Documents/openclaw`

## Initial Setup

### 1. Create Nuxt Project

```bash
npx nuxi@latest init .
```

### 2. Install Dependencies

```bash
pnpm add @nuxt/content @nuxtjs/tailwindcss @tailwindcss/typography
```

### 3. Configure Nuxt

```typescript
// nuxt.config.ts
export default defineNuxtConfig({
  modules: [
    '@nuxt/content',
    '@nuxtjs/tailwindcss'
  ],

  content: {
    sources: [
      {
        name: 'documents',
        prefix: '', // No prefix for clean URLs
        driver: 'fs',
        base: '/home/mrdth/Documents/openclaw'
      }
    ]
  },

  tailwindcss: {
    cssPath: '~/assets/css/main.css',
    configPath: 'tailwind.config.ts'
  }
})
```

### 4. Configure Tailwind

```typescript
// tailwind.config.ts
import type { Config } from 'tailwindcss'

export default {
  darkMode: 'class',
  content: [
    './components/**/*.{js,vue,ts}',
    './layouts/**/*.vue',
    './pages/**/*.vue',
    './plugins/**/*.{js,ts}',
    './app.vue'
  ],
  theme: {
    extend: {
      typography: {
        DEFAULT: {
          css: {
            maxWidth: '75ch'
          }
        }
      }
    }
  },
  plugins: [
    require('@tailwindcss/typography')
  ]
} satisfies Config
```

### 5. Create CSS Entry

```css
/* assets/css/main.css */
@tailwind base;
@tailwind components;
@tailwind utilities;

/* Dark theme as default */
html {
  @apply dark;
}

/* Custom prose dark mode */
.dark .prose {
  @apply prose-invert;
}
```

## Project Structure After Setup

```
/
├── app.vue
├── nuxt.config.ts
├── tailwind.config.ts
├── package.json
├── assets/
│   └── css/
│       └── main.css
├── components/
│   ├── AppHeader.vue
│   ├── DocumentCard.vue
│   ├── DocumentList.vue
│   ├── SearchBar.vue
│   └── TypeFilter.vue
├── composables/
│   └── useDocuments.ts
├── layouts/
│   └── default.vue
├── pages/
│   ├── index.vue
│   └── [...slug].vue
└── types/
    └── document.ts
```

## Development Commands

```bash
# Start development server
pnpm dev

# Build for production
pnpm build

# Preview production build
pnpm preview

# Run tests (when configured)
pnpm test
```

## Environment Variables

Create `.env` for configuration:

```env
# Override documents path (optional)
NUXT_CONTENT_SOURCE_BASE=/home/mrdth/Documents/openclaw
```

## First Run Checklist

- [ ] Install dependencies
- [ ] Configure `nuxt.config.ts` with documents path
- [ ] Create `tailwind.config.ts` with dark mode
- [ ] Create `assets/css/main.css`
- [ ] Create base layout and components
- [ ] Run `pnpm dev` and verify documents load

## Troubleshooting

### Documents not loading
- Verify the path in `nuxt.config.ts` is absolute
- Check file permissions on documents directory
- Ensure markdown files have `.md` extension

### Styling issues
- Verify Tailwind CSS is imported in `main.css`
- Check `darkMode: 'class'` in tailwind.config.ts
- Ensure `html { @apply dark; }` is set in CSS

### Search not working
- Check that documents have `title` in frontmatter or derive correctly
- Verify search query is lowercase for case-insensitive matching
