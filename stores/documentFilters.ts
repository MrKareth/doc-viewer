import { defineStore } from 'pinia'

export type SortField = 'title' | 'date'
export type SortDirection = 'asc' | 'desc'
export interface SortOption {
  field: SortField
  direction: SortDirection
}

export const useDocumentFiltersStore = defineStore('documentFilters', {
  state: () => ({
    selectedType: null as string | null,
    searchQuery: '',
    sort: { field: 'title' as SortField, direction: 'asc' as SortDirection }
  }),

  actions: {
    setSelectedType(type: string | null) {
      this.selectedType = type
    },

    setSearchQuery(query: string) {
      this.searchQuery = query
    },

    setSort(field: SortField, direction: SortDirection) {
      this.sort = { field, direction }
    },

    reset() {
      this.selectedType = null
      this.searchQuery = ''
      this.sort = { field: 'title', direction: 'asc' }
    }
  }
})
