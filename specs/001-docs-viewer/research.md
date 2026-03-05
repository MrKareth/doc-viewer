# Research: Markdown Document Viewer

**Feature**: 001-docs-viewer
**Date**: 2026-03-04

## Technology Decisions

### 1. Nuxt Content Module

**Decision**: Use Nuxt Content v2 (for Nuxt 3)

**Rationale**:
- Native markdown parsing with frontmatter support
- Built-in query API for filtering and searching documents
- Automatic navigation structure based on directory hierarchy
- MDC syntax for enhanced markdown components
- TypeScript support with type-safe queries

**Alternatives Considered**:
- **Custom markdown parsing**: More control but requires building query/filter logic from scratch
- **MDX**: Better for interactive components, but Nuxt Content provides sufficient features for read-only viewing
- **Static site generation**: Not needed since content is local and can be served dynamically

### 2. External Content Directory Configuration

**Decision**: Use Nuxt Content's `content: { sources: [...] }` configuration

**Rationale**:
- Nuxt Content supports multiple content sources including external directories
- Configuration in `nuxt.config.ts` allows pointing to `/home/mrdth/Documents/openclaw`
- No symlink maintenance required
- Documents remain in their original location

**Configuration**:
```typescript
export default defineNuxtConfig({
  content: {
    sources: [
      {
        name: 'documents',
        prefix: '/docs',
        driver: 'fs',
        base: '/home/mrdth/Documents/openclaw'
      }
    ]
  }
})
```

### 3. Tailwind CSS + Typography Plugin

**Decision**: Use @nuxtjs/tailwindcss with @tailwindcss/typography

**Rationale**:
- Official Nuxt integration for Tailwind
- Typography plugin provides `prose` classes for markdown styling
- Dark mode support built-in
- Customizable through tailwind.config.ts

**Dark Theme Configuration**:
```typescript
// tailwind.config.ts
export default {
  darkMode: 'class',
  theme: {
    extend: {
      typography: {
        invert: {
          css: {
            // Dark mode prose customizations
          }
        }
      }
    }
  }
}
```

### 4. Document Sorting Strategy

**Decision**: Use file system stats (birthtime) for creation date sorting

**Rationale**:
- Nuxt Content provides `file: { mtime, extension }` metadata
- For creation date, need to read file stats server-side
- Use a Nitro server route to fetch file metadata
- Cache results for performance

**Implementation**:
```typescript
// server/api/documents/stats.ts
import { stat } from 'fs/promises'

export default defineEventHandler(async (event) => {
  const documents = await queryCollection('documents').all()
  const stats = await Promise.all(
    documents.map(async (doc) => ({
      ...doc,
      createdAt: (await stat(doc._file)).birthtime
    }))
  )
  return stats.sort((a, b) => a.createdAt - b.createdAt)
})
```

### 5. Search Implementation

**Decision**: Use Nuxt Content's query API with computed filtering

**Rationale**:
- Built-in `queryContent().where()` supports regex and partial matching
- Client-side filtering for real-time updates
- No additional search library needed for hundreds of documents

**Implementation**:
```typescript
const searchQuery = ref('')
const documents = await queryContent('docs').find()

const filteredDocuments = computed(() => {
  if (!searchQuery.value) return documents
  return documents.filter(doc =>
    doc.title?.toLowerCase().includes(searchQuery.value.toLowerCase())
  )
})
```

### 6. URL Structure

**Decision**: Use Nuxt's catch-all route with document path as parameter

**Rationale**:
- Nuxt Content generates `_path` property matching file structure
- Dynamic route `[...slug].vue` captures full path
- Clean URLs like `/research/nutriplan-roadmap` automatically

**Route Structure**:
```
pages/
├── index.vue                    # Homepage
└── [...slug].vue                # Document detail (catches all paths)
```

## Dependencies

| Package | Purpose | Version |
|---------|---------|---------|
| nuxt | Framework | ^4.x |
| @nuxt/content | Markdown content | ^3.x |
| @nuxtjs/tailwindcss | Tailwind integration | ^6.x |
| @tailwindcss/typography | Prose styling | ^0.5.x |
| @nuxt/icon | Icon support (optional) | ^2.x |

## Performance Considerations

1. **Content Caching**: Nuxt Content caches parsed content in production builds
2. **Lazy Loading**: Use `lazy` prefix for non-critical components
3. **Search Debounce**: Implement 100ms debounce on search input
4. **Image Optimization**: Nuxt Image module if local images needed later

## Edge Case Handling

| Scenario | Solution |
|----------|----------|
| Empty directory | Check `documents.length === 0`, show empty state |
| Missing file | Nuxt Content returns null, show 404 page |
| Invalid markdown | Nuxt Content handles gracefully, renders what it can |
| Long titles | CSS truncate with `line-clamp` |
| Direct URL access | Nuxt Content resolves by path, 404 if not found |
