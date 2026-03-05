import type { ParsedContent } from '@nuxt/content'

export interface Document extends ParsedContent {
  title: string
  description: string
  type: string
  path: string
}

export interface DocumentType {
  name: string
  displayName: string
  count: number
}

export const useDocuments = () => {
  const documents = useState<Document[]>('documents', () => [])
  const documentTypes = useState<DocumentType[]>('documentTypes', () => [])
  const isLoading = useState('documents-loading', () => false)
  const error = useState<string | null>('documents-error', () => null)

  const deriveTitle = (doc: ParsedContent): string => {
    if (doc.title) return doc.title

    const filename = doc.stem || ''
    return filename
      .replace(/\.md$/, '')
      .replace(/[-_]/g, ' ')
      .replace(/\b\w/g, c => c.toUpperCase())
  }

  const deriveType = (path: string): string => {
    const parts = path.split('/').filter(Boolean)
    // Remove the filename (last part) to get the full folder path
    parts.pop()
    return parts.join('/') || 'uncategorized'
  }

  const formatTypeName = (type: string): string => {
    return type
      .split('/')
      .map(part => part
        .replace(/[-_]/g, ' ')
        .replace(/\b\w/g, c => c.toUpperCase())
      )
      .join(' / ')
  }

  const loadDocuments = async () => {
    isLoading.value = true
    error.value = null

    try {
      const rawDocs = await queryCollection('docs').all()

      documents.value = rawDocs
        .filter(doc => doc.stem && doc.path)
        .map(doc => ({
          ...doc,
          title: deriveTitle(doc),
          description: doc.description || '',
          type: deriveType(doc.path),
          path: doc.path
        }))
        .sort((a, b) => {
          const typeA = a.type.toLowerCase()
          const typeB = b.type.toLowerCase()
          if (typeA !== typeB) return typeA.localeCompare(typeB)
          return a.title.localeCompare(b.title)
        })

      const typeMap = new Map<string, number>()
      for (const doc of documents.value) {
        const count = typeMap.get(doc.type) || 0
        typeMap.set(doc.type, count + 1)
      }

      documentTypes.value = Array.from(typeMap.entries())
        .map(([name, count]) => ({
          name,
          displayName: formatTypeName(name),
          count
        }))
        .sort((a, b) => a.name.localeCompare(b.name))

    } catch (e) {
      error.value = e instanceof Error ? e.message : 'Failed to load documents'
      documents.value = []
      documentTypes.value = []
    } finally {
      isLoading.value = false
    }
  }

  const getFilteredDocuments = (
    selectedType: string | null,
    searchQuery: string
  ): Document[] => {
    let filtered = documents.value

    if (selectedType) {
      filtered = filtered.filter(doc => doc.type === selectedType)
    }

    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase().trim()
      filtered = filtered.filter(doc =>
        doc.title.toLowerCase().includes(query)
      )
    }

    return filtered
  }

  const getDocumentsByType = (): Map<string, Document[]> => {
    const grouped = new Map<string, Document[]>()
    for (const doc of documents.value) {
      const docs = grouped.get(doc.type) || []
      docs.push(doc)
      grouped.set(doc.type, docs)
    }
    return grouped
  }

  return {
    documents: readonly(documents),
    documentTypes: readonly(documentTypes),
    isLoading: readonly(isLoading),
    error: readonly(error),
    loadDocuments,
    getFilteredDocuments,
    getDocumentsByType
  }
}
