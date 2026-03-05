<template>
  <div class="space-y-6">
    <header class="flex items-start justify-between gap-4">
      <div>
        <h1 class="text-3xl font-bold text-gray-100 mb-2">Documents</h1>
        <p class="text-gray-400">Browse and search your document collection</p>
      </div>
      <button
        @click="rebuildIndex"
        :disabled="isRebuilding"
        class="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors shrink-0"
      >
        <svg
          v-if="isRebuilding"
          class="animate-spin h-4 w-4"
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
        >
          <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
          <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
        </svg>
        <svg
          v-else
          class="h-4 w-4"
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
        </svg>
        {{ isRebuilding ? 'Rebuilding...' : 'Rebuild Index' }}
      </button>
    </header>

    <div v-if="isLoading" class="flex justify-center py-12">
      <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
    </div>

    <div v-else-if="error" class="text-center py-12">
      <p class="text-red-400">{{ error }}</p>
      <button
        @click="loadDocuments"
        class="mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
      >
        Retry
      </button>
    </div>

    <template v-else>
      <div class="space-y-4">
        <SearchBar v-model="searchQuery" />
        <TypeFilter
          :types="documentTypes"
          :model-value="selectedType"
          @select="selectedType = $event"
        />
      </div>

      <div class="text-sm text-gray-400">
        Showing {{ filteredDocuments.length }} of {{ documents.length }} documents
      </div>

      <DocumentList :documents="filteredDocuments" />
    </template>
  </div>
</template>

<script setup lang="ts">
const {
  documents,
  documentTypes,
  isLoading,
  error,
  loadDocuments,
  getFilteredDocuments
} = useDocuments()

const selectedType = ref<string | null>(null)
const searchQuery = ref('')
const isRebuilding = ref(false)

const filteredDocuments = computed(() =>
  getFilteredDocuments(selectedType.value, searchQuery.value)
)

const rebuildIndex = async () => {
  isRebuilding.value = true
  try {
    // Refresh all Nuxt data caches and reload documents
    await refreshNuxtData()
    await loadDocuments()
  } catch (e) {
    console.error('Failed to rebuild index:', e)
  } finally {
    isRebuilding.value = false
  }
}

onMounted(() => {
  loadDocuments()
})

useHead({
  title: 'Documents - Document Viewer'
})
</script>
