# Feature Specification: Markdown Document Viewer

**Feature Branch**: `001-docs-viewer`
**Created**: 2026-03-04
**Status**: Draft
**Input**: User description: "I have a lot of markdown documents at /home/mrdth/Documents/openclaw. I want a simple web application that allows me to view these documents. The app should have the following features: A homepage that lists all the documents by type, a filter option to show only documents of a certain type, a search bar to filter documents by title, a document detail page that shows the content of the document with markdown rendering using Tailwind prose styles, and a dark theme for the app using Tailwind for styling."

## Clarifications

### Session 2026-03-04

- Q: How should documents be ordered within each type category on the homepage? → A: By file creation date (oldest first)
- Q: How should document detail page URLs be structured? → A: Human-readable using document path (e.g., `/research/nutriplan-roadmap`)

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Browse Documents by Type (Priority: P1)

As a user, I want to see all my markdown documents organized by their type/folder so I can quickly find what I'm looking for.

**Why this priority**: This is the core value proposition - viewing documents organized by their natural categorization (research, content, implemented, ideas).

**Independent Test**: Can be fully tested by loading the application, seeing documents listed under their respective type categories, and verifying all documents from the source directory are displayed.

**Acceptance Scenarios**:

1. **Given** the application is loaded, **When** I view the homepage, **Then** I see all documents grouped by their folder type (research, content, implemented, ideas-from-danny)
2. **Given** documents exist in multiple folders, **When** I view the homepage, **Then** each type section shows the count of documents in that category
3. **Given** a document exists in a folder, **When** I view the homepage, **Then** I see the document title displayed under its type category

---

### User Story 2 - View Document Content (Priority: P1)

As a user, I want to click on a document and see its markdown content rendered with proper formatting so I can read it comfortably.

**Why this priority**: Reading documents is the primary purpose of the viewer - without this, the app has no value.

**Independent Test**: Can be fully tested by clicking any document from the list and viewing the rendered markdown content with proper typography styling.

**Acceptance Scenarios**:

1. **Given** I am on the homepage, **When** I click on a document title, **Then** I am taken to a document detail page
2. **Given** I am on a document detail page, **When** the page loads, **Then** the markdown content is rendered with proper formatting (headings, lists, code blocks, links, etc.)
3. **Given** I am on a document detail page, **When** I view the content, **Then** the prose styling provides comfortable reading with appropriate line height, spacing, and contrast

---

### User Story 3 - Filter Documents by Type (Priority: P2)

As a user, I want to filter documents by their type so I can focus on a specific category of documents.

**Why this priority**: Enhances navigation efficiency when the user knows which category they want to browse.

**Independent Test**: Can be fully tested by selecting a filter option and verifying only documents of that type are displayed.

**Acceptance Scenarios**:

1. **Given** I am on the homepage, **When** I select a document type filter (e.g., "research"), **Then** only documents from the research folder are displayed
2. **Given** a type filter is active, **When** I view the page, **Then** the active filter is visually indicated
3. **Given** a type filter is active, **When** I click to remove the filter or select "All", **Then** all documents are displayed again

---

### User Story 4 - Search Documents by Title (Priority: P2)

As a user, I want to search for documents by their title so I can quickly find a specific document without browsing.

**Why this priority**: Search significantly improves findability, especially as the document collection grows.

**Independent Test**: Can be fully tested by typing in the search bar and verifying matching documents are displayed.

**Acceptance Scenarios**:

1. **Given** I am on the homepage, **When** I type in the search bar, **Then** documents with matching titles are displayed in real-time
2. **Given** I have typed a search query, **When** no documents match, **Then** a "no results" message is displayed
3. **Given** a search query is active, **When** I clear the search bar, **Then** all documents are displayed again
4. **Given** both a type filter and search are active, **When** I view the results, **Then** only documents matching both criteria are shown

---

### User Story 5 - Dark Theme Experience (Priority: P1)

As a user, I want the application to use a dark theme so I can read documents comfortably, especially in low-light environments.

**Why this priority**: Dark theme is part of the core user experience and affects all interactions with the app.

**Independent Test**: Can be fully tested by loading the application and verifying all UI elements use dark colors with appropriate contrast.

**Acceptance Scenarios**:

1. **Given** the application loads, **When** I view any page, **Then** the interface uses a dark color scheme for backgrounds, text, and UI elements
2. **Given** I am viewing a document, **When** the markdown is rendered, **Then** the prose content uses dark-appropriate styling with good readability

---

### Edge Cases

- What happens when the documents directory is empty or inaccessible? Display a friendly message indicating no documents were found.
- What happens when a document file cannot be read (permissions, corrupted)? Display an error message on the detail page.
- What happens when a markdown file has invalid syntax? Render what is possible and gracefully handle the malformed sections.
- What happens with very long document titles? Truncate with ellipsis in the list view while showing the full title on the detail page.
- What happens when navigating directly to a document URL that doesn't exist? Display a "document not found" message with a link back to the homepage.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: System MUST read markdown files from the configured documents directory (`/home/mrdth/Documents/openclaw`)
- **FR-002**: System MUST scan subdirectories and treat each subdirectory name as a document type
- **FR-003**: System MUST display documents grouped by their type on the homepage, sorted by file creation date (oldest first) within each category
- **FR-004**: System MUST provide a filter mechanism to show only documents of a selected type
- **FR-005**: System MUST provide a search input to filter documents by title (case-insensitive partial matching)
- **FR-006**: System MUST display a document detail page when a document is selected, using human-readable URLs based on document path (e.g., `/research/nutriplan-roadmap`)
- **FR-007**: System MUST render markdown content with proper formatting (headings, paragraphs, lists, code blocks, links, images, tables, blockquotes)
- **FR-008**: System MUST apply prose typography styling for comfortable reading
- **FR-009**: System MUST use a dark theme throughout the entire application
- **FR-010**: System MUST display document titles in the list view
- **FR-011**: System MUST allow navigation back to the homepage from any document detail page
- **FR-012**: System MUST handle missing or inaccessible documents gracefully with user-friendly error messages

### Key Entities

- **Document**: Represents a markdown file with a title (derived from filename or frontmatter), type (folder name), file path, and content. Documents belong to exactly one document type.
- **Document Type**: Represents a category/folder containing related documents (e.g., research, content, implemented, ideas-from-danny). A type has a name and contains zero or more documents.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Homepage displays all available documents within 2 seconds of loading
- **SC-002**: Document content renders and displays within 1 second of selection
- **SC-003**: Search results update in real-time as the user types (within 100ms of input)
- **SC-004**: All text maintains a contrast ratio of at least 4.5:1 for accessibility compliance
- **SC-005**: Users can identify and select any document within 3 clicks from the homepage
- **SC-006**: Document list accurately reflects the current state of files in the documents directory
- **SC-007**: Markdown content renders correctly with proper hierarchy (H1-H6), lists, code blocks, and links

## Assumptions

- The documents directory path is configurable and defaults to `/home/mrdth/Documents/openclaw`
- Document titles are derived from the filename (with `.md` extension removed and dashes/underscores converted to spaces)
- The application is for personal use by a single user (no authentication required)
- Documents are primarily in English
- The number of documents is expected to be in the hundreds, not thousands (no pagination required initially)
- Markdown files use standard CommonMark syntax; frontmatter support is optional
- Images in markdown files reference external URLs or are embedded as base64 (local image handling not required initially)
