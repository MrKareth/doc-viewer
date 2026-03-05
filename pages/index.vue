<template>
  <div class="space-y-6">
    <header>
      <h1 class="text-3xl font-bold text-gray-100 mb-2">Documents</h1>
      <p class="text-gray-400">Browse and search your document collection</p>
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

const filteredDocuments = computed(() =>
  getFilteredDocuments(selectedType.value, searchQuery.value)
)

onMounted(() => {
  loadDocuments()
})

useHead({
  title: 'Documents - Document Viewer'
})
</script>
