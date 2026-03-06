import type { SortField, SortDirection, SortOption } from '~/stores/documentFilters'

export interface Document {
  title: string
  description: string
  type: string
  path: string
  stem: string
  date?: string
}

export const useDocuments = () => {
  const documents = useState<Document[]>('documents', () => [])
  const documentTypes = useState<DocumentType[]>('documentTypes', () => [])
  const isLoading = useState('documents-loading', () => false)
  const error = useState<string | null>('documents-error', () => null)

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
      // Use server API for both dev and production
      const rawDocs = await $fetch<Document[]>('/api/documents')

      documents.value = rawDocs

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
    searchQuery: string,
    sortOption: SortOption = { field: 'title', direction: 'asc' }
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

    // Apply sorting
    filtered = [...filtered].sort((a, b) => {
      let comparison = 0

      if (sortOption.field === 'title') {
        comparison = a.title.localeCompare(b.title)
      } else if (sortOption.field === 'date') {
        const dateA = a.date ? new Date(a.date).getTime() : 0
        const dateB = b.date ? new Date(b.date).getTime() : 0
        comparison = dateA - dateB
      }

      return sortOption.direction === 'desc' ? -comparison : comparison
    })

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
