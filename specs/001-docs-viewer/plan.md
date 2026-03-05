# Implementation Plan: Markdown Document Viewer

**Branch**: `001-docs-viewer` | **Date**: 2026-03-04 | **Spec**: [spec.md](./spec.md)
**Input**: Feature specification from `/specs/001-docs-viewer/spec.md`

## Summary

A personal markdown document viewer web application that reads files from a local directory (`/home/mrdth/Documents/openclaw`), displays them organized by folder type, provides search and filtering capabilities, and renders markdown content with Tailwind prose styling in a dark theme.

**Technical Approach**: Nuxt 4 with Nuxt Content v3 module for file-based content management, Tailwind CSS with @tailwindcss/typography for prose styling, and dark mode configuration.

## Technical Context

**Language/Version**: TypeScript 5.x / Node.js 18+
**Primary Dependencies**: Nuxt 4, Nuxt Content v3, Tailwind CSS, @tailwindcss/typography
**Storage**: File system (Nuxt Content reads from local `content/` directory)
**Testing**: Vitest (Nuxt's default test runner)
**Target Platform**: Web browser (desktop/mobile responsive)
**Project Type**: web-application
**Performance Goals**: Homepage < 2s load, Document render < 1s, Search < 100ms response
**Constraints**: Single user, local deployment, documents in external directory
**Scale/Scope**: Hundreds of markdown documents, single user

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

**Status**: No constitution constraints defined (template only). Proceeding with standard best practices:
- Simple architecture appropriate for personal tool
- No over-engineering
- Standard Nuxt conventions followed

## Project Structure

### Documentation (this feature)

```text
specs/001-docs-viewer/
├── plan.md              # This file
├── research.md          # Phase 0 output
├── data-model.md        # Phase 1 output
├── quickstart.md        # Phase 1 output
└── contracts/           # Phase 1 output (if needed)
```

### Source Code (repository root)

```text
# Nuxt 4 standard structure
.nuxt/                   # Build output (generated)
assets/
├── css/
│   └── main.css         # Tailwind imports and custom styles
components/
├── AppHeader.vue        # Site header with navigation
├── DocumentCard.vue     # Document list item component
├── DocumentList.vue     # Document listing by type
├── SearchBar.vue        # Search input component
├── TypeFilter.vue       # Type filter tabs/buttons
├── ContentRenderer.vue  # Markdown renderer wrapper
└── AppFooter.vue        # Site footer
composables/
├── useDocuments.ts      # Document fetching and filtering logic
└── useSearch.ts         # Search state management
content/
└── [symlink to /home/mrdth/Documents/openclaw or copy]
layouts/
├── default.vue          # Main layout with header/footer
└── document.vue         # Document detail layout
pages/
├── index.vue            # Homepage with document list
└── [...slug].vue        # Catch-all for document detail pages
plugins/
└── [if needed]
server/
└── [if custom API needed]
nuxt.config.ts           # Nuxt configuration
tailwind.config.ts       # Tailwind configuration
tsconfig.json            # TypeScript configuration
package.json             # Dependencies
```

**Structure Decision**: Standard Nuxt 4 single-application structure with Nuxt Content v3. The content directory will be configured to read from the external documents path. Components are organized by UI concern, composables handle business logic.

## Key Technical Decisions

1. **Nuxt Content**: Provides file-based routing, markdown parsing, and query capabilities out of the box
2. **Symlink Strategy**: Use Nuxt Content's `content` directory with configuration to read from external path, or create a symlink
3. **URL Structure**: Leverage Nuxt Content's navigation to create `/[type]/[document]` routes naturally
4. **Sorting**: Query documents with Nuxt Content's `sort()` by file creation date
5. **Search**: Use Nuxt Content's `queryContent().where()` for title matching
6. **Dark Theme**: Configure Tailwind with `darkMode: 'class'` and set dark as default

## Complexity Tracking

> No violations to justify - standard Nuxt application pattern used.
