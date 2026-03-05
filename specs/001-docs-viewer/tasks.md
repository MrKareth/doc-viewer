# Implementation Tasks: Markdown Document Viewer

**Feature**: 001-docs-viewer
**Generated**: 2026-03-04
**Total Tasks**: 14

---

## Phase 0: Project Setup

### Task 001: Initialize Nuxt 4 Project
- [x] **Setup**
- Initialize new Nuxt 4 project with TypeScript
- Install dependencies: `@nuxt/content`, `@nuxtjs/tailwindcss`, `@tailwindcss/typography`
- Configure `nuxt.config.ts` with content sources pointing to `/home/mrdth/Documents/openclaw`
- **Files**: `nuxt.config.ts`, `package.json`, `tsconfig.json`
- **Acceptance**: `pnpm dev` starts successfully and shows Nuxt welcome page

### Task 002: Configure Tailwind Dark Theme
- [x] **Setup**
- Create `tailwind.config.ts` with `darkMode: 'class'`
- Configure typography plugin for prose styling
- Create `assets/css/main.css` with Tailwind directives and dark mode default
- **Files**: `tailwind.config.ts`, `assets/css/main.css`
- **Acceptance**: Dark theme applied by default, prose classes available

### Task 003: Create Base Layout and App Shell
- [x] **Blocked by**: 001, 002
- Create `app.vue` with NuxtLayout
- Create `layouts/default.vue` with header slot, main content area, footer slot
- Create `components/AppHeader.vue` with site title and navigation
- Create `components/AppFooter.vue` with minimal footer content
- **Files**: `app.vue`, `layouts/default.vue`, `components/AppHeader.vue`, `components/AppFooter.vue`
- **Acceptance**: Layout renders with header and footer on all pages

---

## Phase 1: Core Features (P1)

### Task 004: Create Document Composable
- [x] **Blocked by**: 003
- Create `composables/useDocuments.ts`
- Implement `queryContent()` to fetch all documents from content source
- Add document type extraction from path
- Add title derivation from filename (remove `.md`, replace dashes/underscores with spaces)
- Implement sorting by file creation date (oldest first)
- **Files**: `composables/useDocuments.ts`
- **Acceptance**: Composable returns documents grouped by type, sorted by creation date

### Task 005: Create Document Type Filter Component
- [x] **Blocked by**: 004
- Create `components/TypeFilter.vue`
- Display all available document types as clickable filter buttons
- Show "All" option to clear filter
- Emit selected type to parent component
- Highlight active filter visually
- **Files**: `components/TypeFilter.vue`
- **Acceptance**: Clicking a type filters documents, clicking "All" shows all documents

### Task 006: Create Search Bar Component
- [x] **Blocked by**: 003
- Create `components/SearchBar.vue`
- Text input with search icon
- Emit search query to parent on input
- Implement clear button (X icon) when query exists
- Real-time filtering (no debounce needed for <100ms requirement)
- **Files**: `components/SearchBar.vue`
- **Acceptance**: Typing filters documents in real-time, clear button resets search

### Task 007: Create Document Card Component
- [x] **Blocked by**: 004
- Create `components/DocumentCard.vue`
- Display document title
- Display document type as a badge/tag
- Link to document detail page using document path
- Truncate long titles with ellipsis
- **Files**: `components/DocumentCard.vue`
- **Acceptance**: Clicking card navigates to document detail page

### Task 008: Create Document List Component
- [x] **Blocked by**: 005, 006, 007
- Create `components/DocumentList.vue`
- Group documents by type with type headers
- Show document count per type
- Apply type filter and search filter from parent
- Display "No documents found" message when filters return empty
- **Files**: `components/DocumentList.vue`
- **Acceptance**: Documents display grouped by type, filtering works correctly

### Task 009: Build Homepage
- [x] **Blocked by**: 005, 006, 008
- Create `pages/index.vue`
- Integrate TypeFilter, SearchBar, and DocumentList components
- Manage filter state (selectedType, searchQuery)
- Compute filtered documents from composable
- **Files**: `pages/index.vue`
- **Acceptance**: Homepage displays all documents with working filters

### Task 010: Create Document Detail Page
- [x] **Blocked by**: 004
- Create `pages/[...slug].vue` as catch-all route
- Fetch document by path using `queryContent()`
- Handle 404 when document not found (show error with link to homepage)
- Render markdown using `<ContentRenderer>` component from Nuxt Content
- Apply prose typography styling
- Show document title at top
- Include back to homepage link
- **Files**: `pages/[...slug].vue`
- **Acceptance**: Navigating to document URL shows rendered markdown content

---

## Phase 2: Polish & Edge Cases (P1/P2)

### Task 011: Implement Empty State Handling
- [ ] **Blocked by**: 009
- Add empty state to DocumentList when no documents exist
- Add empty state to homepage when documents directory is inaccessible
- Display friendly message with appropriate icon
- **Files**: `components/DocumentList.vue`, `pages/index.vue`
- **Acceptance**: Empty directory or inaccessible path shows friendly message

### Task 012: Implement Error Handling for Document Loading
- [ ] **Blocked by**: 010
- Handle case when markdown file cannot be read
- Handle case when markdown has invalid syntax
- Show error message on document detail page
- Provide link back to homepage
- **Files**: `pages/[...slug].vue`
- **Acceptance**: Invalid documents show error message, not crash

### Task 013: Add Loading States
- [ ] **Blocked by**: 009, 010
- Add loading spinner to homepage while documents load
- Add loading state to document detail page
- Use Nuxt's built-in loading state or custom implementation
- **Files**: `pages/index.vue`, `pages/[...slug].vue`
- **Acceptance**: Loading states display before content appears

### Task 014: Final Integration and Testing
- [ ] **Blocked by**: All previous tasks
- Test all user scenarios from spec:
  - Browse documents by type
  - View document content with markdown rendering
  - Filter documents by type
  - Search documents by title
  - Verify dark theme throughout
- Test edge cases:
  - Empty directory
  - Missing document
  - Long titles
  - Direct URL navigation
- Verify performance:
  - Homepage loads in < 2 seconds
  - Document renders in < 1 second
  - Search responds in < 100ms
- **Files**: All feature files
- **Acceptance**: All acceptance scenarios from spec pass

---

## Dependency Graph

```
001 (Nuxt Init)
  └── 002 (Tailwind Config)
        └── 003 (Base Layout)
              └── 004 (Document Composable)
              │       ├── 005 (TypeFilter)
              │       ├── 006 (SearchBar)
              │       └── 007 (DocumentCard)
              │              └── 008 (DocumentList)
              │                       └── 009 (Homepage)
              └── 010 (Document Detail)
                      ├── 011 (Empty States)
                      ├── 012 (Error Handling)
                      └── 013 (Loading States)
                              └── 014 (Final Integration)
```

## Notes

- Tasks 001-003 are setup tasks that must all other tasks depend on
- Tasks 004-010 implement the core P1 user stories
- Tasks 011-014 handle edge cases and polish
- All tasks include checkbox format for progress tracking
- Dependencies ensure proper build order
