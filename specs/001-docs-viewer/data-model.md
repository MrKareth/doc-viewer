# Data Model: Markdown Document Viewer

**Feature**: 001-docs-viewer
**Date**: 2026-03-04

## Overview

The data model leverages Nuxt Content's built-in document structure with minimal extensions. No database is required - documents are read directly from the file system.

## Entities

### Document

The primary entity representing a markdown file.

| Field | Type | Source | Description |
|-------|------|--------|-------------|
| `_path` | string | Nuxt Content | URL path (e.g., `/research/nutriplan-roadmap`) |
| `_file` | string | Nuxt Content | Relative file path from content source |
| `title` | string | Derived/Frontmatter | Display title for the document |
| `description` | string? | Frontmatter | Optional document description |
| `type` | string | Computed | Document type (folder name: research, content, etc.) |
| `body` | object | Nuxt Content | Parsed markdown content |
| `createdAt` | Date | File system | File creation timestamp |
| `modifiedAt` | Date | Nuxt Content | File modification timestamp (`_file.mtime`) |

**Title Derivation Logic**:
1. If frontmatter `title` exists, use that
2. Otherwise, derive from filename: remove `.md`, replace dashes/underscores with spaces, title case

**Type Derivation Logic**:
- Extract from `_path`: first path segment after content prefix
- Example: `/research/nutriplan-roadmap` → `research`

### DocumentType

Represents a category/folder of documents.

| Field | Type | Source | Description |
|-------|------|--------|-------------|
| `name` | string | Computed | Type name (folder name) |
| `slug` | string | Computed | URL-safe identifier |
| `documentCount` | number | Computed | Number of documents in this type |
| `documents` | Document[] | Query | List of documents (optional, for eager loading) |

**Computed Properties**:
- `displayName`: Human-readable name (e.g., "ideas-from-danny" → "Ideas from Danny")

## Relationships

```
DocumentType (1) ──────< (n) Document
     │                        │
     │                        │
     └── contains ────────────┘
```

- Each Document belongs to exactly one DocumentType
- Each DocumentType contains zero or more Documents

## Query Patterns

### List all documents grouped by type
```typescript
const documents = await queryContent('docs').find()
const grouped = documents.reduce((acc, doc) => {
  const type = doc._path.split('/')[1]
  if (!acc[type]) acc[type] = []
  acc[type].push(doc)
  return acc
}, {})
```

### Filter documents by type
```typescript
const researchDocs = await queryContent('docs/research').find()
```

### Search documents by title
```typescript
const results = await queryContent('docs')
  .where({ title: { $regex: searchQuery, $options: 'i' } })
  .find()
```

### Get single document by path
```typescript
const doc = await queryContent('docs/research/nutriplan-roadmap').findOne()
```

## State Management

### Application State

| State | Type | Description |
|-------|------|-------------|
| `documents` | Document[] | All loaded documents |
| `selectedType` | string? | Active type filter (null = all) |
| `searchQuery` | string | Current search input |
| `isLoading` | boolean | Loading state for async operations |

### Computed State

| Computed | Description |
|----------|-------------|
| `documentTypes` | Unique types extracted from documents |
| `filteredDocuments` | Documents filtered by type and search |
| `groupedDocuments` | Documents grouped by type with counts |

## Data Flow

```
File System
    │
    ▼
Nuxt Content (parsing)
    │
    ▼
queryContent() (queries)
    │
    ▼
Composables (transformation)
    │
    ▼
Components (rendering)
```

## Validation Rules

### Document
- `_path` must be unique
- `title` is required (derived if not in frontmatter)
- `type` must be a valid folder name (non-empty string)

### Search Query
- Case-insensitive matching
- Partial matches allowed
- Empty query returns all documents

## Caching Strategy

- Nuxt Content caches parsed content in memory
- File changes detected in development mode
- Production builds include pre-parsed content
- No additional caching layer needed for this scale
